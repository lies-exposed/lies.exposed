# Assistant Chat

The admin interface's AI assistant is built on [assistant-ui](https://www.assistant-ui.com)
and the [AG-UI](https://docs.ag-ui.com) protocol. It is the default (and only) chat
implementation — the legacy `AdminChat` component and its hooks were removed.

## Components

- `AssistantChat.tsx`
  - `AssistantChat` — the chat page rendered at `/#/assistant-chat` (no page context).
  - `AssistantChatPanel` — the panel variant embedded in the admin layout; selected
    unconditionally by `AdminPage.tsx`.

Both wrap the shared `ChatUI` component from `@liexp/ui`, which provides the
conversation list, responsive layout (rail at MUI `md` >= 900px, drawer below) and
the accessible listbox (roving tabindex).

## Agent Service Integration

The chat talks to the agent service through the admin proxy
(`src/server/routes/agent-proxy.routes.ts`):

| Proxy route | Purpose |
|-------------|---------|
| `POST /api/proxy/agent/chat/ag-ui` | AG-UI streaming chat (SSE pass-through) |
| `GET /api/proxy/agent/chat/conversations` | List conversations |
| `GET /api/proxy/agent/chat/conversations/:id` | Load a conversation history |
| `DELETE /api/proxy/agent/chat/conversations/:id` | Delete a conversation |
| `POST /api/proxy/agent/chat/compact` | Summarize a conversation into a new one |
| `GET /api/proxy/agent/providers` | List available AI providers and models |

The proxy adds M2M authentication, per-user rate limiting and request auditing with
correlation IDs.

## Supporting hooks (`src/hooks/chat/`)

- `chatSettings.ts` — persisted chat settings (provider/model selection)
- `streamMessages.ts` — message streaming helpers
- `toConversationItem.ts` — maps agent conversations to `ConversationList` items
- `useChatPageContext.ts` — current resource/record context for the chat
- `useChatCompact.ts` — `callCompactApi`, posts to the compact endpoint
- `reportChatError.ts` — user-friendly error reporting

## Dependencies

- React 19, Material-UI
- `@ag-ui/client`, `@assistant-ui/react`, `@assistant-ui/react-ag-ui`
- `@liexp/ui` shared `ChatUI` components
- Agent service (dev: `http://localhost:3003`; prod: `http://agent.liexp.dev`)