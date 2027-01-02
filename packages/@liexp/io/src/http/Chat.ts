import { Schema } from "effect";

// Agent type selection
export const AgentType = Schema.Literal(
  "auto", // Multi-agent orchestrator — supervisor routes to platform or researcher
  "platform", // CLI-based agent for managing platform resources
  "researcher", // Web-search-focused agent
).annotations({
  title: "AgentType",
  description: "Which specialized agent to use",
});

export type AgentType = typeof AgentType.Type;

// Agent info for discovery
export const AgentInfo = Schema.Struct({
  name: AgentType,
  label: Schema.String,
  description: Schema.String,
}).annotations({
  title: "AgentInfo",
  description: "Information about an available agent",
});

export type AgentInfo = typeof AgentInfo.Type;

export const AgentsResponse = Schema.Struct({
  agents: Schema.Array(AgentInfo),
  count: Schema.Number,
  timestamp: Schema.String,
}).annotations({
  title: "AgentsResponse",
  description: "Response containing available agents",
});

export type AgentsResponse = typeof AgentsResponse.Type;

// AI Provider types
export const AIProvider = Schema.Literal(
  "openai",
  "anthropic",
  "xai",
).annotations({
  title: "AIProvider",
  description: "Supported AI provider",
});

export type AIProvider = typeof AIProvider.Type;

// localai-gateway role aliases (home-lab services/localai-gateway/config/models.yaml
// `aliases`). Never hardcode concrete model names: the gateway repoints them.
const LocalAIModels = Schema.Union(
  Schema.Literal("localai/fast"),
  Schema.Literal("localai/reasoning"),
  Schema.Literal("localai/small"),
  Schema.Literal("localai/embed"),
  Schema.Literal("coder"),
  // thinking-on coder model, swap-guest
  Schema.Literal("rhino-coder"),
  Schema.Literal("fast-coder"),
);

// Available model names per provider
export const AvailableModels = Schema.Union(
  // OpenAI models
  ...LocalAIModels.members,
  // Local AI models
  LocalAIModels,
  // XAI models
  Schema.Literal("grok-4-fast"),
  // // Anthropic Claude models
  // Schema.Literal("claude-sonnet-4-20250514"),
  // Schema.Literal("claude-3-7-sonnet-latest"),
  // Schema.Literal("claude-3-5-haiku-latest"),
).annotations({
  title: "AvailableModels",
  description: "Available model identifiers",
});

export type AvailableModels = typeof AvailableModels.Type;

// AI Configuration override for per-request provider selection
export const AIConfig = Schema.Struct({
  provider: AIProvider,
  model: Schema.optional(Schema.String),
  options: Schema.optional(
    Schema.Struct({
      temperature: Schema.optional(Schema.Number),
      maxTokens: Schema.optional(Schema.Number),
      topP: Schema.optional(Schema.Number),
      frequencyPenalty: Schema.optional(Schema.Number),
    }),
  ),
}).annotations({
  title: "AIConfig",
  description:
    "AI provider configuration override for per-request customization",
});

export type AIConfig = typeof AIConfig.Type;

// Chat message types
export const ChatRole = Schema.Literal(
  "user",
  "assistant",
  "system",
  "tool",
).annotations({
  title: "ChatRole",
  description: "Role of the message sender",
});

export type ChatRole = typeof ChatRole.Type;

// Tool call structure (for assistant messages that call tools)
export const ToolCall = Schema.Struct({
  id: Schema.String,
  type: Schema.Literal("function"),
  function: Schema.Struct({
    name: Schema.String,
    arguments: Schema.String, // JSON stringified arguments
  }),
  // Truncated result, kept in stored conversations to restore agent context
  result: Schema.optional(Schema.String),
}).annotations({
  title: "ToolCall",
  description: "A tool call made by the assistant",
});

export type ToolCall = typeof ToolCall.Type;

// Tool response structure (for tool messages responding to tool calls)
export const ToolResponse = Schema.Struct({
  tool_call_id: Schema.String,
  content: Schema.String, // Can be JSON stringified structured data
}).annotations({
  title: "ToolResponse",
  description: "Response from a tool execution",
});

export type ToolResponse = typeof ToolResponse.Type;

// Resource context for react-admin integration
export const ResourceContext = Schema.Struct({
  resource: Schema.String, // e.g., "actors", "events", "links"
  recordId: Schema.NullOr(Schema.String), // ID of the current record being edited
  action: Schema.optional(Schema.String), // e.g., "edit", "create", "list", "show"
}).annotations({
  title: "ResourceContext",
  description: "React-admin resource context for context-aware assistance",
});

export type ResourceContext = typeof ResourceContext.Type;

export const ChatMessage = Schema.Struct({
  id: Schema.String,
  role: ChatRole,
  content: Schema.String,
  timestamp: Schema.String, // ISO date string
  // Optional fields for structured responses (mimicking LangChain's AIMessage)
  tool_calls: Schema.optional(Schema.Array(ToolCall)),
  tool_call_id: Schema.optional(Schema.String), // For tool response messages
  // Record the user was on when sending this message (user messages only)
  resource_context: Schema.optional(ResourceContext),
  // Structured response data when using function calling / structured output
  structured_output: Schema.optional(Schema.Unknown),
  // Additional metadata
  response_metadata: Schema.optional(
    Schema.Struct({
      model: Schema.optional(Schema.String),
      finish_reason: Schema.optional(Schema.String),
      usage: Schema.optional(
        Schema.Struct({
          prompt_tokens: Schema.optional(Schema.Number),
          completion_tokens: Schema.optional(Schema.Number),
          total_tokens: Schema.optional(Schema.Number),
        }),
      ),
    }),
  ),
}).annotations({
  title: "ChatMessage",
  description: "A single chat message with optional structured output support",
});

export type ChatMessage = typeof ChatMessage.Type;

// Chat request/response types
export const ChatRequest = Schema.Struct({
  message: Schema.String,
  conversation_id: Schema.NullOr(Schema.String),
  // Retry `message`: replace its previous exchange instead of adding another
  regenerate: Schema.optional(Schema.Boolean),
  model: Schema.optional(Schema.String),
  resource_context: Schema.optional(ResourceContext),
  // Page the user is on, sent even when context injection is off: only used to
  // link the conversation to the record, never added to the prompt.
  resource_link: Schema.optional(ResourceContext),
  // AI provider configuration override
  aiConfig: Schema.optional(AIConfig),
  // Which specialized agent to use
  agent_type: Schema.optional(AgentType),
  // JSON schema the final answer must conform to. When set, the agent runs a
  // final structured-output step and returns the result in
  // `message.structured_output`.
  output_schema: Schema.optional(
    Schema.Record({ key: Schema.String, value: Schema.Unknown }),
  ),
}).annotations({
  title: "ChatRequest",
  description:
    "Request to send a chat message with optional AI provider configuration",
});

export type ChatRequest = typeof ChatRequest.Type;

export const ChatResponse = Schema.Struct({
  message: ChatMessage,
  conversationId: Schema.String,
  // Provider information about which provider was used
  usedProvider: Schema.optional(
    Schema.Struct({
      provider: AIProvider,
      model: Schema.String,
    }),
  ),
}).annotations({
  title: "ChatResponse",
  description: "Response from chat service with provider information",
});

export type ChatResponse = typeof ChatResponse.Type;

// Chat conversation types
// A platform record a conversation is linked to: either the record the user
// was on while chatting ("context") or one the agent created/edited through
// an MCP tool ("modified").
export const ConversationResourceRelation = Schema.Literal(
  "context",
  "modified",
);
export type ConversationResourceRelation =
  typeof ConversationResourceRelation.Type;

export const ConversationResource = Schema.Struct({
  resource: Schema.String, // react-admin resource name, e.g. "events"
  recordId: Schema.String,
  relation: ConversationResourceRelation,
  lastSeenAt: Schema.String, // ISO date string
}).annotations({
  title: "ConversationResource",
  description: "A platform record linked to a chat conversation",
});

export type ConversationResource = typeof ConversationResource.Type;

export const ChatConversation = Schema.Struct({
  id: Schema.String,
  messages: Schema.Array(ChatMessage),
  resources: Schema.optional(Schema.Array(ConversationResource)),
  created_at: Schema.String,
  updated_at: Schema.String,
}).annotations({
  title: "ChatConversation",
  description: "A chat conversation with messages",
});

export type ChatConversation = typeof ChatConversation.Type;

export const ListChatConversationsQuery = Schema.partial(
  Schema.Struct({
    limit: Schema.Number,
    offset: Schema.Number,
  }),
).annotations({
  title: "ListChatConversationsQuery",
  description: "Query parameters for listing conversations",
});

export type ListChatConversationsQuery = typeof ListChatConversationsQuery.Type;

// Streaming event types for Server-Sent Events
export const StreamEventType = Schema.Literal(
  "content_delta", // Incremental content from assistant
  "tool_call_start", // Tool invocation started
  "tool_call_end", // Tool invocation completed
  "message_start", // New message starting
  "message_end", // Message completed
  "error", // Error occurred
).annotations({
  title: "StreamEventType",
  description: "Type of streaming event",
});

export type StreamEventType = typeof StreamEventType.Type;

// Streaming event payload
export const ChatStreamEvent = Schema.Struct({
  type: StreamEventType,
  timestamp: Schema.String,
  // Content delta for incremental text
  content: Schema.optional(Schema.String),
  // Tool call information
  tool_call: Schema.optional(
    Schema.Struct({
      id: Schema.String,
      name: Schema.String,
      arguments: Schema.optional(Schema.String), // JSON stringified
      result: Schema.optional(Schema.String), // JSON stringified result
    }),
  ),
  // Message metadata
  message_id: Schema.optional(Schema.String),
  // Server-side conversation id (sent with `message_start` and `error`), so
  // the client can continue a conversation the server just created.
  conversation_id: Schema.optional(Schema.String),
  role: Schema.optional(ChatRole),
  // Error information
  error: Schema.optional(Schema.String),
  // Machine-readable error code (e.g. LangChain `lc_error_code`), `UNKNOWN` otherwise
  error_code: Schema.optional(Schema.String),
  // Error class name (e.g. `TypeError`)
  error_name: Schema.optional(Schema.String),
  // Token usage information (provided at message_end or estimated during streaming)
  usage: Schema.optional(
    Schema.Struct({
      prompt_tokens: Schema.optional(Schema.Number),
      completion_tokens: Schema.optional(Schema.Number),
      total_tokens: Schema.optional(Schema.Number),
    }),
  ),
  // Thinking/debug content from LLM (e.g., OpenAI extended thinking)
  thinking: Schema.optional(Schema.Boolean),
  // Provider information (sent at stream start)
  usedProvider: Schema.optional(
    Schema.Struct({
      provider: AIProvider,
      model: Schema.String,
    }),
  ),
  // Context information (sent at stream start)
  context: Schema.optional(
    Schema.Struct({
      // Total context window size in tokens (e.g., 32768, 128000)
      total: Schema.optional(Schema.Number),
      // Current usage within the context window
      used: Schema.optional(Schema.Number),
    }),
  ),
}).annotations({
  title: "ChatStreamEvent",
  description: "Server-sent event for chat streaming",
});

export type ChatStreamEvent = typeof ChatStreamEvent.Type;

// Provider information schema
export const ProviderInfo = Schema.Struct({
  name: AIProvider,
  description: Schema.String,
  available: Schema.Boolean,
  models: Schema.Array(Schema.String),
  defaultModel: Schema.String,
}).annotations({
  title: "ProviderInfo",
  description: "Information about an AI provider and its available models",
});

export type ProviderInfo = typeof ProviderInfo.Type;

// Provider list response
export const ProvidersResponse = Schema.Struct({
  providers: Schema.Array(ProviderInfo),
  count: Schema.Number,
  timestamp: Schema.String,
}).annotations({
  title: "ProvidersResponse",
  description: "Response containing available AI providers",
});

export type ProvidersResponse = typeof ProvidersResponse.Type;

// Tool source: where a bound agent tool originates
export const ToolSource = Schema.Literal("mcp", "hub", "builtin").annotations({
  title: "ToolSource",
  description:
    "Origin of an agent tool: an MCP server, the MCPHub group connection, or a locally defined tool",
});

export type ToolSource = typeof ToolSource.Type;

// Single tool bound to an agent
export const ToolInfo = Schema.Struct({
  name: Schema.String,
  description: Schema.String,
  source: ToolSource,
}).annotations({
  title: "ToolInfo",
  description: "A tool the agent factory binds to an agent",
});

export type ToolInfo = typeof ToolInfo.Type;

// Tool list response (GET /chat/tools)
export const ToolsResponse = Schema.Struct({
  tools: Schema.Array(ToolInfo),
  count: Schema.Number,
  /** True while the MCP tool load is degraded (MCP tools omitted from the set) */
  mcpDegraded: Schema.Boolean,
  timestamp: Schema.String,
}).annotations({
  title: "ToolsResponse",
  description: "Response containing the tools bound to an agent",
});

export type ToolsResponse = typeof ToolsResponse.Type;
