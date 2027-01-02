import { type DatabaseContext } from "@liexp/backend/lib/context/db.context.js";
import { type FSClientContext } from "@liexp/backend/lib/context/fs.context.js";
import { type JWTProviderContext } from "@liexp/backend/lib/context/jwt.context.js";
import { type LangchainContext } from "@liexp/backend/lib/context/langchain.context.js";
import { type LoggerContext } from "@liexp/backend/lib/context/logger.context.js";
import { type PuppeteerProviderContext } from "@liexp/backend/lib/context/puppeteer.context.js";
import { type ServerError } from "@liexp/backend/lib/errors/ServerError.js";
import {
  type Agent,
  type ProviderConfigOverride,
} from "@liexp/backend/lib/providers/ai/agent.factory.js";
import { type AgentType, type ToolsResponse } from "@liexp/io/lib/http/Chat.js";
import { type HTTPProvider } from "@liexp/shared/lib/providers/http/http.provider.js";
import { type TaskEither } from "fp-ts/lib/TaskEither.js";
import { type SERVER_ENV } from "#io/ENV.js";
import { type MemoryClient } from "#memory/client.js";

interface ENVContext {
  env: SERVER_ENV;
}

interface HTTPProviderContext {
  http: HTTPProvider;
}

/**
 * Agent factory for creating agents on-demand with type + provider overrides.
 * The factory caches compiled agents (and their checkpointers) per type +
 * provider config, so it is the single source for both default chat ("auto")
 * and provider-overridden requests.
 */
/**
 * Agent factory: creates agents on-demand with type + provider overrides and
 * exposes the bound tool listing (GetAgentFactory in @liexp/backend).
 */
export type AgentFactory = ((
  agentType?: AgentType,
  override?: ProviderConfigOverride,
) => TaskEither<ServerError, Agent>) & {
  /** List the tools bound to an agent type (default "auto"). */
  listTools: (agentType?: AgentType) => TaskEither<ServerError, ToolsResponse>;
};

interface AgentFactoryContext {
  agentFactory: AgentFactory;
}

/**
 * Optional persistent memory client (mem0). When configured, memories are
 * automatically retrieved before each request and stored after each response.
 */
interface MemoryClientContext {
  memoryClient?: MemoryClient;
}

export type AgentContext = ENVContext &
  DatabaseContext &
  LoggerContext &
  JWTProviderContext &
  HTTPProviderContext &
  LangchainContext &
  PuppeteerProviderContext &
  FSClientContext &
  AgentFactoryContext &
  MemoryClientContext;
