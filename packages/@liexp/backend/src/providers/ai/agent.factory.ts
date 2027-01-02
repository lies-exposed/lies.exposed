/**
 * Agent Factory: Creates agents on-demand with custom provider configurations
 *
 * This module provides functionality to create agents dynamically without requiring
 * server restart when switching between AI providers (OpenAI, Anthropic, XAI).
 */

import path from "path";
import {
  type StructuredTool,
  type StructuredToolInterface,
} from "@langchain/core/tools";
import { MemorySaver } from "@langchain/langgraph";
import { type MCPAdapter } from "@langchain/mcp-adapters";
import { fp, pipe } from "@liexp/core/lib/fp/index.js";
import type {
  AgentType,
  AIConfig,
  ToolSource,
  ToolsResponse,
} from "@liexp/io/lib/http/Chat.js";
import { type TaskEither } from "fp-ts/lib/TaskEither.js";
import { createAgent as createReactAgent, type ReactAgent } from "langchain";
import { type BraveProviderContext } from "../../context/brave.context.js";
import { type FSClientContext } from "../../context/fs.context.js";
import { type LangchainContext } from "../../context/langchain.context.js";
import { type LoggerContext } from "../../context/logger.context.js";
import { type PuppeteerProviderContext } from "../../context/puppeteer.context.js";
import { ServerError } from "../../errors/index.js";
import { GetLangchainProvider, type AIProvider } from "./langchain.provider.js";
import { type AgentMCPError, loadMcpTools } from "./mcp.failure.js";
import { repairToolCallsMiddleware } from "./repairToolCalls.js";
import { retryEmptyReplyMiddleware } from "./retryEmptyReply.js";
import { createReadDocumentationTool } from "./tools/readDocumentation.tool.js";
import { createSearchWebTool } from "./tools/searchWeb.tools.js";
import {
  buildSkillsAddendum,
  createLoadSkillTool,
  loadSkills,
  skillsForAgent,
  type Skill,
} from "./tools/skills.js";
import { createWebScrapingTool } from "./tools/webScraping.tools.js";

export type Agent = ReactAgent;

/** Read a tool's origin tag; locally defined tools default to "builtin". */
const toolSource = (tool: StructuredToolInterface): ToolSource => {
  const source = (tool as StructuredTool).metadata?.source;
  return source === "mcp" || source === "hub" ? source : "builtin";
};

/**
 * Configuration override for creating an agent with custom provider settings
 */
export interface ProviderConfigOverride {
  provider?: AIProvider;
  model?: string;
  options?: {
    temperature?: number;
    maxTokens?: number;
    topP?: number;
    frequencyPenalty?: number;
  };
}

/**
 * Merged provider configuration combining defaults with overrides
 */
interface MergedProviderConfig {
  provider: AIProvider;
  model: string;
  options?: Record<string, unknown>;
}

/**
 * Merge request-level provider config with defaults
 * @param defaultOptions Default LangchainProvider options
 * @param override Request-level override configuration
 * @returns Merged configuration
 */
export const mergeProviderConfig = (
  defaultOptions: LangchainContext["langchain"]["options"],
  override?: ProviderConfigOverride,
): MergedProviderConfig => {
  const chatOptions = defaultOptions.options?.chat as
    Record<string, unknown> | undefined;

  const provider = override?.provider ?? defaultOptions.provider;
  const model = override?.model ?? defaultOptions.models?.chat ?? "gpt-4o";
  const mergedOptions = override?.options
    ? { ...chatOptions, ...override.options }
    : chatOptions;

  return { provider, model, options: mergedOptions };
};

/**
 * Helper to convert AIConfig to ProviderConfigOverride
 */
export const aiConfigToProviderOverride = (
  config: AIConfig,
): ProviderConfigOverride => {
  return {
    provider: config.provider,
    model: config.model,
    options: config.options,
  };
};

const toAgentError = (e: unknown) => {
  // eslint-disable-next-line no-console
  console.log(JSON.stringify(e, null, 2));
  return ServerError.fromUnknown(e);
};

export const AGENT_CONFIGS: Record<
  AgentType,
  { label: string; description: string; systemPromptFile: string }
> = {
  auto: {
    label: "Auto",
    description:
      "Full-capability assistant — manages platform resources and researches the web, loading skills on demand",
    systemPromptFile: "AGENTS.md",
  },
  platform: {
    label: "Platform Manager",
    description:
      "Manages platform resources (actors, events, groups, links) via the API MCP tools",
    systemPromptFile: "AGENTS.md",
  },
  researcher: {
    label: "Researcher",
    description:
      "Web research specialist — knows where to look and what to search for",
    systemPromptFile: "RESEARCHER.md",
  },
};

/** Default minimum gap between MCP re-handshake attempts while tools are degraded. */
const DEFAULT_MCP_RETRY_COOLDOWN_MS = 30_000;

interface AgentFactoryOptions {
  mcpClient: MCPAdapter | null;
  /** Extra local tools for the platform agent (e.g. Wikipedia image lookup) */
  extraTools?: StructuredToolInterface[];
  /** Per-provider API keys — used when an override switches to a different provider */
  apiKeys?: Partial<Record<AIProvider, string>>;
  /** Path to the skills directory (defaults to <cwd>/skills) */
  skillsDir?: string;
  /**
   * Notified whenever an MCP tool load fails even after the fresh-session
   * retry, so the caller can report the outage (Bugsink/Sentry fingerprint)
   * while the chat turn itself continues on the non-MCP tools.
   */
  onMcpDegraded?: (failure: AgentMCPError) => void;
  /**
   * Minimum ms between MCP re-handshake attempts while tools are degraded.
   * Keeps a down `/mcp` endpoint from adding the adapter's full reconnect
   * churn (~50s) to every chat request. Default 30_000.
   */
  mcpRetryCooldownMs?: number;
}

/**
 * Create a single-agent React agent with a specific Langchain provider.
 * The checkpointer is shared by every agent of a factory, so a conversation
 * keeps its history when the provider, model or agent type changes.
 */
const createAgentWithProvider = (
  systemPrompt: string,
  chat: LangchainContext["langchain"]["chat"],
  tools: StructuredToolInterface[],
  logger: LoggerContext["logger"],
  checkpointer: MemorySaver,
): Agent => {
  const agent = createReactAgent({
    model: chat,
    tools,
    checkpointer,
    middleware: [repairToolCallsMiddleware, retryEmptyReplyMiddleware],
    systemPrompt,
    description: "A React agent for handling user queries",
  });

  logger.debug.log(
    "Agent created with chat model: %O",
    ("model" in chat ? (chat as { model?: string }).model : undefined) ??
      "unknown",
  );

  return agent;
};

/**
 * Agent Factory: Creates agents on-demand with optional provider overrides
 *
 * Caches MCP tools, system prompts, and compiled agents to avoid re-fetching /
 * rebuilding on every request. Caching the compiled agent is what keeps each
 * agent's MemorySaver checkpointer alive across requests so conversation history
 * persists (keyed by agent type + resolved provider/model/options).
 */
export const GetAgentFactory =
  (opts: AgentFactoryOptions) =>
  <
    C extends LangchainContext &
      LoggerContext &
      PuppeteerProviderContext &
      BraveProviderContext &
      FSClientContext,
  >(
    ctx: C,
  ): ((
    agentType?: AgentType,
    override?: ProviderConfigOverride,
  ) => TaskEither<ServerError, Agent>) & {
    /** List the tools bound to an agent type (default "auto"). */
    listTools: (
      agentType?: AgentType,
    ) => TaskEither<ServerError, ToolsResponse>;
  } => {
    // Per-agent-type caches for tools and system prompts
    const toolsCache = new Map<AgentType, StructuredToolInterface[]>();
    const toolsTaskCache = new Map<
      AgentType,
      TaskEither<ServerError, StructuredToolInterface[]>
    >();
    const promptCache = new Map<AgentType, string>();
    // Compiled-agent cache keyed by type + resolved provider config. Keeps the
    // checkpointer alive across requests so conversation history persists.
    const agentCache = new Map<string, Agent>();
    // Conversation history, shared by every compiled agent above.
    const checkpointer = new MemorySaver();
    // Agent types whose last tool load degraded (MCP unavailable). Their
    // compiled agents are not cached either, so the next request retries MCP
    // with a fresh session instead of reusing an agent compiled without
    // platform tools.
    const degradedToolTypes = new Set<AgentType>();
    // Timestamp until which MCP re-handshakes are skipped while degraded.
    let mcpRetryCooldownUntil = 0;

    /**
     * Load skills from the skills directory (cached).
     */
    const skillsDir = opts.skillsDir ?? path.resolve(process.cwd(), "skills");
    ctx.logger.debug.log("Loading skills from: %s", skillsDir);
    const skillsTask: TaskEither<ServerError, Skill[]> = pipe(
      loadSkills(skillsDir),
      fp.TE.tap((skills) =>
        fp.TE.fromIO(() => {
          ctx.logger.info.log("Loaded %d skills", skills.length);
        }),
      ),
    );

    /**
     * Initialize tools for a specific agent type, cached per type.
     */
    const getOrInitializeTools = (
      type: AgentType,
    ): TaskEither<ServerError, StructuredToolInterface[]> => {
      const cached = toolsCache.get(type);
      if (cached) return fp.TE.right(cached);

      const inFlight = toolsTaskCache.get(type);
      if (inFlight) return inFlight;

      const task: TaskEither<ServerError, StructuredToolInterface[]> = pipe(
        skillsTask,
        fp.TE.chain((skills) =>
          fp.TE.tryCatch(async () => {
            ctx.logger.debug.log("Initializing tools for agent type: %s", type);

            const webScraping = createWebScrapingTool(ctx);
            const searchWeb = createSearchWebTool(ctx);
            const agentSkills = skillsForAgent(skills, type);
            const loadSkill = createLoadSkillTool(agentSkills);

            let tools: StructuredToolInterface[];
            // ok / degraded / cooldown / no_client / not_needed (researcher)
            let mcpLoadState:
              "ok" | "degraded" | "cooldown" | "no_client" | "not_needed" =
              type === "researcher" ? "not_needed" : "no_client";

            if (type === "researcher") {
              // Researcher: web tools + skills only — no MCP
              tools = [searchWeb, webScraping, loadSkill];
            } else {
              // Platform (default): MCP + extra + web tools + skills + documentation reader
              let mcpTools: StructuredToolInterface[] = [];
              if (opts.mcpClient) {
                const cooldownUntil = mcpRetryCooldownUntil;
                if (degradedToolTypes.has(type) && cooldownUntil > Date.now()) {
                  // The MCP endpoint is known-down: serve this request from the
                  // non-MCP tools immediately instead of re-running a handshake
                  // that would spend the adapter's reconnect budget and fail.
                  mcpLoadState = "cooldown";
                  ctx.logger.warn.log(
                    `Skipping MCP re-handshake — degraded, retrying in ${Math.ceil(
                      (cooldownUntil - Date.now()) / 1000,
                    )}s`,
                  );
                } else {
                  // Fresh-session recovery inside loadMcpTools: close the dead
                  // session and re-handshake before giving up. On failure, degrade
                  // to the non-MCP tool set instead of failing the whole chat turn
                  // (HOM-1599); the typed MCP_TOOLS_UNAVAILABLE code is reported via
                  // onMcpDegraded so Bugsink fingerprints the outage separately.
                  const loaded = await loadMcpTools({
                    client: opts.mcpClient,
                    log: ctx.logger,
                  });
                  if (loaded.ok) {
                    mcpTools = loaded.tools;
                    // Tag the origin so the /chat/tools listing can group by source
                    for (const t of mcpTools) {
                      (t as StructuredTool).metadata = {
                        ...(t as StructuredTool).metadata,
                        source: "mcp",
                      };
                    }
                    mcpLoadState = "ok";
                    mcpRetryCooldownUntil = 0;
                    ctx.logger.info.log("Loaded %d MCP tools", mcpTools.length);
                  } else {
                    mcpLoadState = "degraded";
                    mcpRetryCooldownUntil =
                      Date.now() +
                      (opts.mcpRetryCooldownMs ??
                        DEFAULT_MCP_RETRY_COOLDOWN_MS);
                    ctx.logger.warn.log(
                      `MCP tools unavailable (${loaded.error.code}) — degrading to non-MCP tools`,
                      {
                        error_code: loaded.error.code,
                        stack: loaded.error.stack,
                      },
                    );
                    opts.onMcpDegraded?.(loaded.error);
                  }
                }
              } else {
                ctx.logger.warn.log("MCP client not available");
              }
              const readDoc = createReadDocumentationTool(ctx, process.cwd());
              tools = [
                ...(opts.extraTools ?? []),
                readDoc,
                loadSkill,
                ...mcpTools,
                webScraping,
                searchWeb,
              ];
            }

            ctx.logger.debug.log(
              "Tools ready for %s (%d): %O",
              type,
              tools.length,
              tools.reduce(
                (acc, t) => ({ ...acc, [t.name]: t.description }),
                {},
              ),
            );

            // Only a healthy MCP tool load is cached. A degraded (MCP-less) set,
            // and the cooldown path that reuses it, are deliberately NOT cached:
            // the next chat request re-runs this task and retries with a fresh MCP
            // session once the api recovers. Caching them would strand the agent
            // without platform tools until the pod restarts. A missing client is a
            // static config state (nothing to retry), so it is cached as before.
            if (mcpLoadState === "degraded" || mcpLoadState === "cooldown") {
              degradedToolTypes.add(type);
              toolsTaskCache.delete(type);
            } else {
              degradedToolTypes.delete(type);
              toolsCache.set(type, tools);
            }
            return tools;
          }, toAgentError),
        ),
        fp.TE.orElse((error) => {
          toolsTaskCache.delete(type);
          return fp.TE.left(error);
        }),
      );

      toolsTaskCache.set(type, task);
      return task;
    };

    /**
     * Read the system prompt file for a specific agent type, cached per type.
     * Appends skills descriptions (not full content) to the system prompt.
     * Full skill content is loaded on-demand via the load_skill tool.
     */
    const getOrReadSystemPrompt = (
      type: AgentType,
    ): TaskEither<ServerError, string> => {
      const cached = promptCache.get(type);
      if (cached) return fp.TE.right(cached);

      const promptFile = AGENT_CONFIGS[type].systemPromptFile;
      return pipe(
        fp.TE.Do,
        fp.TE.bind("prompt", () =>
          pipe(
            ctx.fs.getObject(path.resolve(process.cwd(), promptFile)),
            fp.TE.mapLeft(ServerError.fromUnknown),
          ),
        ),
        fp.TE.bind("skills", () => skillsTask),
        fp.TE.map(
          ({ prompt, skills }) =>
            prompt + buildSkillsAddendum(skillsForAgent(skills, type)),
        ),
        fp.TE.tap((systemPrompt) =>
          fp.TE.fromIO(() => {
            promptCache.set(type, systemPrompt);
          }),
        ),
      );
    };

    /**
     * Build the resolved LangChain chat model for a given provider override.
     * When the override switches provider, use the matching API key from opts.apiKeys
     * rather than falling back to the default provider's key.
     */
    const resolveChatModel = (override?: ProviderConfigOverride) => {
      const mergedConfig = mergeProviderConfig(ctx.langchain.options, override);
      const apiKey =
        opts.apiKeys?.[mergedConfig.provider] ?? ctx.langchain.options.apiKey;
      return GetLangchainProvider({
        baseURL: ctx.langchain.options.baseURL,
        apiKey,
        maxRetries: ctx.langchain.options.maxRetries,
        provider: mergedConfig.provider,
        models: {
          chat: mergedConfig.model,
          embeddings: ctx.langchain.options.models?.embeddings,
        },
        options: {
          chat: (mergedConfig.options ?? {}) as never,
          embeddings: ctx.langchain.options.options?.embeddings ?? {},
        },
      });
    };

    /** Cache key for a compiled agent — agent type + resolved provider config. */
    const agentCacheKey = (
      type: AgentType,
      override?: ProviderConfigOverride,
    ): string => {
      const m = mergeProviderConfig(ctx.langchain.options, override);
      return `${type}|${m.provider}|${m.model}|${JSON.stringify(m.options ?? {})}`;
    };

    /** Build a single-agent React agent for the given type. */
    const buildSingleAgent = (
      type: AgentType,
      override?: ProviderConfigOverride,
    ): TaskEither<ServerError, Agent> =>
      pipe(
        fp.TE.Do,
        fp.TE.bind("tools", () => getOrInitializeTools(type)),
        fp.TE.bind("systemPrompt", () => getOrReadSystemPrompt(type)),
        fp.TE.chain(({ tools, systemPrompt }) =>
          fp.TE.fromEither(
            fp.E.tryCatch(() => {
              const { chat } = resolveChatModel(override);

              ctx.logger.info.log(
                "Creating %s agent with provider config: %O",
                type,
                {
                  provider: mergeProviderConfig(ctx.langchain.options, override)
                    .provider,
                },
              );

              return createAgentWithProvider(
                systemPrompt,
                chat,
                tools,
                ctx.logger,
                checkpointer,
              );
            }, toAgentError),
          ),
        ),
      );

    /**
     * Create (or return the cached) agent for the given type and provider override.
     *
     * There is a single full-capability agent (tools: MCP + web + docs +
     * skills) used for "auto" and "platform". "researcher" is an optional
     * read-only variant (web + skills, no MCP) selected explicitly by the user.
     * Domain workflows live in skills (loaded on demand), not the base prompt.
     */
    const factory: (
      agentType?: AgentType,
      override?: ProviderConfigOverride,
    ) => TaskEither<ServerError, Agent> = (
      agentType?: AgentType,
      override?: ProviderConfigOverride,
    ) => {
      const type: AgentType = agentType ?? "auto";
      const key = agentCacheKey(type, override);

      // While a type is degraded, bypass the compiled-agent cache too so every
      // request gets a chance to re-handshake with the MCP server.
      if (!degradedToolTypes.has(type)) {
        const cached = agentCache.get(key);
        if (cached) return fp.TE.right(cached);
      }

      return pipe(
        buildSingleAgent(type, override),
        fp.TE.map((agent) => {
          if (!degradedToolTypes.has(type)) agentCache.set(key, agent);
          return agent;
        }),
      );
    };

    /**
     * List the tools bound to an agent type (default "auto"). Reuses the
     * per-type tools cache, so the listing always matches the tool set the
     * compiled agent was built with (MCP tools included when healthy).
     */
    const listTools = (
      agentType?: AgentType,
    ): TaskEither<ServerError, ToolsResponse> => {
      const type: AgentType = agentType ?? "auto";
      if (!(type in AGENT_CONFIGS)) {
        return fp.TE.left(
          ServerError.fromUnknown(
            new Error(
              `Unknown agent type "${type}" — expected one of: ${Object.keys(
                AGENT_CONFIGS,
              ).join(", ")}`,
            ),
          ),
        );
      }
      return pipe(
        getOrInitializeTools(type),
        fp.TE.map((tools) => ({
          tools: tools.map((tool) => ({
            name: tool.name,
            description: tool.description ?? "",
            source: toolSource(tool),
          })),
          count: tools.length,
          mcpDegraded: degradedToolTypes.has(type),
          timestamp: new Date().toISOString(),
        })),
      );
    };

    return Object.assign(factory, { listTools });
  };
