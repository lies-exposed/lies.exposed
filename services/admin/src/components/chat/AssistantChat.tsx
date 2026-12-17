import { HttpAgent, type RunAgentInput } from "@ag-ui/client";
import {
  ActionBarPrimitive,
  AssistantRuntimeProvider,
  ComposerPrimitive,
  ErrorPrimitive,
  ExportedMessageRepository,
  MessagePrimitive,
  ThreadPrimitive,
  useAuiState,
  useAui,
  type ReasoningMessagePartComponent,
  type TextMessagePartComponent,
  type ThreadHistoryAdapter,
  type ThreadMessageLike,
  type ToolCallMessagePartComponent,
} from "@assistant-ui/react";
import { useAgUiRuntime } from "@assistant-ui/react-ag-ui";
import {
  type ChatMessage,
  type ChatRequest,
  type ChatStreamEvent,
  type ResourceContext,
} from "@liexp/io/lib/http/Chat.js";
import { getAuthFromLocalStorage } from "@liexp/ui/lib/client/api.js";
import { ChatHeader } from "@liexp/ui/lib/components/Chat/ChatHeader.js";
import { ErrorDisplay } from "@liexp/ui/lib/components/Chat/ErrorDisplay.js";
import { MessageBubble } from "@liexp/ui/lib/components/Chat/MessageBubble.js";
import {
  ProviderSelector,
  type AIProvider,
} from "@liexp/ui/lib/components/Chat/ProviderSelector.js";
import { ToolMessageDisplay } from "@liexp/ui/lib/components/Chat/ToolMessageDisplay.js";
import { MarkdownContent } from "@liexp/ui/lib/components/Common/Markdown/MarkdownContent.js";
import {
  Box,
  Button,
  FormControlLabel,
  IconButton,
  Icons,
  Stack,
  Switch,
  Typography,
} from "@liexp/ui/lib/components/mui/index.js";
import { styled } from "@liexp/ui/lib/theme/index.js";
import * as React from "react";
import { useNavigate } from "react-router";
import {
  loadSettings,
  saveSettings,
  type ChatSettings,
} from "../../hooks/chat/chatSettings.js";
import {
  reportChatClientError,
  reportChatStreamError,
} from "../../hooks/chat/reportChatError.js";
import {
  STREAM_LOST_MESSAGE,
  STREAM_TIMEOUT_MESSAGE,
} from "../../hooks/chat/streamMessages.js";
import { toConversationItem } from "../../hooks/chat/toConversationItem.js";
import { callCompactApi } from "../../hooks/chat/useChatCompact.js";
import { useChatPageContext } from "../../hooks/chat/useChatPageContext.js";
import { useChatConversations } from "../../hooks/useChatConversations.js";

const ToolCall: ToolCallMessagePartComponent = ({
  toolCallId,
  toolName,
  argsText,
  result,
  status,
}) => (
  <Box sx={{ my: 1 }}>
    {result === undefined ? (
      <Typography variant="caption">
        {status.type === "running" ? "Running…" : "Stopped"}
      </Typography>
    ) : null}
    <ToolMessageDisplay
      message={{
        id: toolCallId,
        role: "tool",
        content: JSON.stringify({
          tool: toolName,
          arguments: argsText,
          result,
        }),
        timestamp: "",
      }}
    />
  </Box>
);

const Text: TextMessagePartComponent = ({ text }) => (
  <MarkdownContent content={text} />
);

const Thinking: ReasoningMessagePartComponent = ({ text }) => (
  <Box component="details" sx={{ my: 1, opacity: 0.7 }}>
    <summary>Thinking</summary>
    <Typography variant="body2" sx={{ whiteSpace: "pre-wrap" }}>
      {text}
    </Typography>
  </Box>
);

/** A message saved or started at a given time */
const Time: React.FC = () => {
  const createdAt = useAuiState((s) => s.message.createdAt);
  return (
    <Typography
      variant="caption"
      sx={{ display: "block", opacity: 0.7, fontSize: "0.7rem" }}
    >
      {createdAt?.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })}
    </Typography>
  );
};

/** Gives up on a run that stays silent for too long */
const StallGuard: React.FC<{ onStall: () => void }> = ({ onStall }) => {
  const aui = useAui();
  const isRunning = useAuiState((s) => s.thread.isRunning);
  // changes with every delta and tool result
  const activity = useAuiState((s) => s.thread.messages.at(-1)?.content);

  React.useEffect(() => {
    if (!isRunning) return;
    const timeout = setTimeout(() => {
      aui.thread().cancelRun();
      onStall();
    }, STALL_TIMEOUT_MS);
    return () => {
      clearTimeout(timeout);
    };
  }, [isRunning, activity, aui, onStall]);

  return null;
};

const MessageBody: React.FC = () => (
  <>
    <MessagePrimitive.Parts
      components={{
        Text,
        Reasoning: Thinking,
        tools: { Fallback: ToolCall },
      }}
    />
    <MessagePrimitive.Error>
      <ErrorPrimitive.Root>
        <Typography variant="body2" color="error">
          <ErrorPrimitive.Message />
        </Typography>
      </ErrorPrimitive.Root>
    </MessagePrimitive.Error>
    <Time />
  </>
);

const Message: React.FC = () => {
  const isUser = useAuiState((s) => s.message.role === "user");
  return (
    <MessagePrimitive.Root>
      <Stack
        direction="column"
        alignItems={isUser ? "flex-end" : "flex-start"}
        sx={{ mb: 1 }}
      >
        <MessageBubble
          isUser={isUser}
          // tool cards need more room than plain text
          sx={{ maxWidth: isUser ? "80%" : "95%" }}
        >
          <MessageBody />
        </MessageBubble>
        {/* the server can only replace the latest exchange */}
        <MessagePrimitive.If assistant last>
          <ThreadPrimitive.If running={false}>
            <ActionBarPrimitive.Root>
              <ActionBarPrimitive.Reload asChild>
                <Button
                  size="small"
                  startIcon={<Icons.Refresh fontSize="small" />}
                >
                  Retry
                </Button>
              </ActionBarPrimitive.Reload>
            </ActionBarPrimitive.Root>
          </ThreadPrimitive.If>
        </MessagePrimitive.If>
      </Stack>
    </MessagePrimitive.Root>
  );
};

const MessageInput = styled(ComposerPrimitive.Input)(({ theme }) => ({
  ...theme.typography.body2,
  flex: 1,
  minWidth: 0,
  resize: "none",
  padding: theme.spacing(1, 1.5),
  color: theme.palette.text.primary,
  backgroundColor: "transparent",
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: theme.shape.borderRadius,
  outline: "none",
  "&:focus": { borderColor: theme.palette.primary.main },
}));

const THREAD_KEY = "assistant-chat-thread";
const STALL_TIMEOUT_MS = 60_000;

const toThreadMessage = (m: ChatMessage): ThreadMessageLike => ({
  id: m.id,
  role: m.role === "user" ? "user" : "assistant",
  createdAt: new Date(m.timestamp),
  content: [
    ...(m.tool_calls ?? []).map((c) => ({
      type: "tool-call" as const,
      toolCallId: c.id,
      toolName: c.function.name,
      argsText: c.function.arguments,
      result: c.result,
    })),
    { type: "text" as const, text: m.content },
  ],
});

/** Reads the conversation the agent service saved; it is the one writing it. */
const serverHistory = (
  url: string,
  headers: Record<string, string>,
  onError: (message: string) => void,
): ThreadHistoryAdapter => ({
  load: async () => {
    const response = await fetch(url, { headers });
    if (!response.ok) {
      const message = `Could not load the conversation (${response.status})`;
      onError(message);
      throw new Error(message);
    }
    const { data } = (await response.json()) as {
      data: { messages: ChatMessage[] };
    };
    return ExportedMessageRepository.fromArray(
      data.messages.filter((m) => m.role !== "system").map(toThreadMessage),
    );
  },
  append: () => Promise.resolve(),
});

type RunOptions = Pick<
  ChatRequest,
  "aiConfig" | "resource_context" | "resource_link"
>;

/** Sends the chat options of the moment along with each run */
class ChatAgent extends HttpAgent {
  options: () => RunOptions = () => ({});

  protected override requestInit(input: RunAgentInput): RequestInit {
    return super.requestInit({
      ...input,
      forwardedProps: { ...input.forwardedProps, ...this.options() },
    });
  }
}

type ChatMeta = Pick<ChatStreamEvent, "usedProvider" | "usage">;

type HeaderProps = Omit<
  React.ComponentProps<typeof ChatHeader>,
  "isFullSize" | "onCompact" | "isCompacting"
>;

interface ChatProps {
  url: string;
  threadId: string;
  header: HeaderProps;
  notice?: string;
  pageContext: ResourceContext | undefined;
  settings: ChatSettings;
  onSettings: (patch: Partial<ChatSettings>) => void;
  onTurnEnd: () => void;
  onCompact: () => Promise<void>;
}

/** Header actions that depend on the thread state */
const Header: React.FC<
  HeaderProps & {
    onCompact: () => void;
    isCompacting: boolean;
    onTurnEnd: () => void;
  }
> = ({ onCompact, onTurnEnd, ...props }) => {
  const isRunning = useAuiState((s) => s.thread.isRunning);
  const isEmpty = useAuiState((s) => s.thread.messages.length === 0);
  const wasRunning = React.useRef(false);

  React.useEffect(() => {
    if (wasRunning.current && !isRunning) onTurnEnd();
    wasRunning.current = isRunning;
  }, [isRunning, onTurnEnd]);

  return (
    <ChatHeader
      {...props}
      isFullSize={false}
      onCompact={isEmpty || isRunning ? undefined : onCompact}
    />
  );
};

const Chat: React.FC<ChatProps> = ({
  url,
  threadId,
  header,
  notice,
  pageContext,
  settings,
  onSettings,
  onTurnEnd,
  onCompact,
}) => {
  const [error, setError] = React.useState<string>();
  const [meta, setMeta] = React.useState<ChatMeta>({});
  const [isContextEnabled, setIsContextEnabled] = React.useState(false);
  const [isCompacting, setIsCompacting] = React.useState(false);
  const { agent, history } = React.useMemo(() => {
    const token = getAuthFromLocalStorage();
    const headers: Record<string, string> = token
      ? { Authorization: token }
      : {};
    return {
      agent: new ChatAgent({ url, threadId, headers }),
      history: serverHistory(
        url.replace(/ag-ui$/, `conversations/${threadId}`),
        headers,
        setError,
      ),
    };
  }, [url, threadId]);

  agent.options = () => ({
    aiConfig: settings.provider
      ? {
          provider: settings.provider,
          ...(settings.model ? { model: settings.model } : {}),
        }
      : undefined,
    resource_context: isContextEnabled ? pageContext : undefined,
    // links the conversation to the record even with context off
    resource_link: pageContext,
  });

  const compact = React.useCallback(() => {
    setError(undefined);
    setIsCompacting(true);
    onCompact()
      .catch((e: unknown) => {
        setError(e instanceof Error ? e.message : "Compact failed");
      })
      .finally(() => {
        setIsCompacting(false);
      });
  }, [onCompact]);

  const reportContext = React.useRef({});
  reportContext.current = {
    conversationId: threadId,
    provider: settings.provider,
    model: settings.model,
  };

  const onStall = React.useCallback(() => {
    setError(STREAM_TIMEOUT_MESSAGE);
    reportChatClientError(
      new Error(STREAM_TIMEOUT_MESSAGE),
      reportContext.current,
    );
  }, []);

  React.useEffect(() => {
    // a run that closes without saying how it ended lost its connection
    let ended = true;
    const subscription = agent.subscribe({
      onRunInitialized: () => {
        ended = false;
        setError(undefined);
      },
      onRunFinishedEvent: () => {
        ended = true;
      },
      onRunFailed: ({ error }) => {
        if (ended || error.name === "AbortError") return;
        ended = true;
        reportChatClientError(error, reportContext.current);
      },
      onRunFinalized: () => {
        if (ended || agent.abortController.signal.aborted) return;
        ended = true;
        setError(STREAM_LOST_MESSAGE);
        reportChatClientError(
          new Error(STREAM_LOST_MESSAGE),
          reportContext.current,
        );
      },
      onCustomEvent: ({ event }) => {
        if (event.name !== "chat-meta") return;
        const value = event.value as ChatMeta;
        setMeta((prev) => ({
          usedProvider: value.usedProvider ?? prev.usedProvider,
          usage: value.usage ?? prev.usage,
        }));
      },
      onRunErrorEvent: ({ event }) => {
        ended = true;
        reportChatStreamError(
          {
            type: "error",
            timestamp: new Date().toISOString(),
            error: event.message,
            error_code: event.code,
          },
          reportContext.current,
        );
        if (
          settings.autoCompact &&
          /token|context|limit|exceed/i.test(event.message)
        ) {
          compact();
        }
      },
    });
    return () => {
      subscription.unsubscribe();
    };
  }, [agent, settings.autoCompact, compact]);

  const runtime = useAgUiRuntime({
    agent,
    joinStrategy: "concat-content",
    adapters: { history },
  });

  const contextLabel = pageContext
    ? `${pageContext.resource}${pageContext.recordId ? ` #${pageContext.recordId.slice(0, 8)}` : ""}`
    : undefined;

  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <Header
        {...header}
        onCompact={compact}
        isCompacting={isCompacting}
        onTurnEnd={onTurnEnd}
      />
      <StallGuard onStall={onStall} />
      <ThreadPrimitive.Root
        style={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          minHeight: 0,
        }}
      >
        <ThreadPrimitive.Viewport
          style={{ flex: 1, minHeight: 0, overflowY: "auto" }}
        >
          <Box
            sx={{
              p: 1,
              minHeight: "100%",
              display: "flex",
              flexDirection: "column",
              backgroundColor: "background.default",
            }}
          >
            {notice ? (
              <Typography variant="body2" sx={{ whiteSpace: "pre-wrap" }}>
                {notice}
              </Typography>
            ) : (
              <ThreadPrimitive.Empty>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ textAlign: "center", my: 4 }}
                >
                  Ask me about actors, events, fact-checking, or anything else.
                </Typography>
              </ThreadPrimitive.Empty>
            )}
            <ThreadPrimitive.Messages components={{ Message }} />
            {/* replies can arrive in one block, so show the run is alive */}
            <ThreadPrimitive.If running>
              <Typography variant="caption" sx={{ fontStyle: "italic" }}>
                Working…
              </Typography>
            </ThreadPrimitive.If>
            <ThreadPrimitive.ScrollToBottom asChild>
              <Button
                size="small"
                variant="contained"
                startIcon={<Icons.ArrowDown fontSize="small" />}
                sx={{
                  position: "sticky",
                  bottom: 8,
                  mt: "auto",
                  alignSelf: "center",
                  // disabled means already at the bottom
                  "&:disabled": { display: "none" },
                }}
              >
                Jump to latest
              </Button>
            </ThreadPrimitive.ScrollToBottom>
          </Box>
        </ThreadPrimitive.Viewport>
        {error ? <ErrorDisplay error={error} /> : null}
        <Box
          sx={{
            px: 1.5,
            py: 1,
            borderTop: (theme) => `1px solid ${theme.palette.divider}`,
            "& .MuiFormControlLabel-label": { fontSize: "0.75rem" },
          }}
        >
          {isCompacting ? (
            <Typography variant="caption">Compacting…</Typography>
          ) : null}
          <ComposerPrimitive.Root
            style={{ display: "flex", alignItems: "flex-end", gap: 8 }}
          >
            <MessageInput
              aria-label="Message"
              placeholder="Type your message..."
              maxRows={4}
            />
            <ThreadPrimitive.If running={false}>
              <ComposerPrimitive.Send asChild>
                <IconButton color="primary" aria-label="Send">
                  <Icons.ArrowUp />
                </IconButton>
              </ComposerPrimitive.Send>
            </ThreadPrimitive.If>
            <ThreadPrimitive.If running>
              <ComposerPrimitive.Cancel asChild>
                <Button size="small" variant="outlined">
                  Stop
                </Button>
              </ComposerPrimitive.Cancel>
            </ThreadPrimitive.If>
          </ComposerPrimitive.Root>
          {contextLabel ? (
            <FormControlLabel
              control={
                <Switch
                  size="small"
                  checked={isContextEnabled}
                  onChange={(e) => {
                    setIsContextEnabled(e.target.checked);
                  }}
                />
              }
              label={`Page context: ${contextLabel}`}
            />
          ) : null}
          <ProviderSelector
            selectedProvider={settings.provider}
            selectedModel={settings.model}
            onProviderChange={(provider: AIProvider) => {
              onSettings({ provider });
            }}
            onModelChange={(model) => {
              onSettings({ model });
            }}
            getAuthToken={getAuthFromLocalStorage}
            usedProvider={meta.usedProvider}
          />
          <FormControlLabel
            control={
              <Switch
                size="small"
                checked={settings.autoCompact}
                onChange={(e) => {
                  onSettings({ autoCompact: e.target.checked });
                }}
              />
            }
            label="Auto-compact"
          />
          {meta.usage?.total_tokens ? (
            <Typography variant="caption">
              {meta.usage.total_tokens.toLocaleString()} tokens
            </Typography>
          ) : null}
        </Box>
      </ThreadPrimitive.Root>
    </AssistantRuntimeProvider>
  );
};

const openThread = (id: string = crypto.randomUUID()): string => {
  localStorage.setItem(THREAD_KEY, id);
  return id;
};

/** AG-UI + assistant-ui chat, at /assistant-chat or in the side panel */
export const AssistantChat: React.FC<{
  url?: string;
  onClose?: () => void;
}> = ({ url = "/api/proxy/agent/chat/ag-ui", onClose }) => {
  const navigate = useNavigate();
  const [thread, setThread] = React.useState<{ id: string; notice?: string }>(
    () => ({
      id: openThread(localStorage.getItem(THREAD_KEY) ?? undefined),
    }),
  );
  const [settings, setSettings] = React.useState(loadSettings);

  const location = useChatPageContext();
  // the chat's own page is not something to give context about
  const pageContext =
    location?.resource === "assistant-chat" ? undefined : location;
  const recordId = pageContext?.recordId ?? undefined;

  const all = useChatConversations();
  const linked = useChatConversations({ recordId, enabled: !!recordId });
  const refetchAll = all.refetch;
  const refetchLinked = linked.refetch;

  const onTurnEnd = React.useCallback(() => {
    void refetchAll();
    if (recordId) void refetchLinked();
  }, [refetchAll, refetchLinked, recordId]);

  const select = (id?: string, notice?: string): void => {
    setThread({ id: openThread(id), notice });
  };

  const onCompact = React.useCallback(async () => {
    const { new_conversation_id, summary } = await callCompactApi(
      thread.id,
      "",
    );
    setThread({
      id: openThread(new_conversation_id),
      notice: `Conversation compacted. Summary:\n\n${summary}`,
    });
  }, [thread.id]);

  const header: HeaderProps = {
    title: "AI Assistant",
    onToggle: onClose ?? (() => void navigate("/")),
    activeConversationId: thread.id,
    conversations: all.conversations.map(toConversationItem()),
    recordConversations: linked.conversations.map(toConversationItem(recordId)),
    conversationsLoading: all.loading,
    conversationsError: all.error,
    onRetryConversations: () => void refetchAll(),
    onSelectConversation: (id) => {
      select(id);
    },
    onNewConversation: () => {
      select();
    },
    onDeleteConversation: (id) => {
      void all.deleteConversation(id).then((ok) => {
        if (!ok) return;
        if (recordId) void refetchLinked();
        if (id === thread.id) select();
      });
    },
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        // as a page it fills the window below the app bar
        height: onClose ? "100%" : "calc(100dvh - 72px)",
        width: "100%",
        maxWidth: onClose ? undefined : 800,
        mx: "auto",
        overflow: "hidden",
        backgroundColor: "background.paper",
        border: onClose ? 0 : 1,
        borderColor: "divider",
      }}
    >
      <Chat
        key={thread.id}
        url={url}
        threadId={thread.id}
        notice={thread.notice}
        header={header}
        pageContext={pageContext}
        settings={settings}
        onSettings={(patch) => {
          saveSettings(patch);
          setSettings((prev) => ({ ...prev, ...patch }));
        }}
        onTurnEnd={onTurnEnd}
        onCompact={onCompact}
      />
    </Box>
  );
};

/** Set to "1" in localStorage to use this chat as the side panel */
export const ASSISTANT_UI_FLAG = "chat:assistant-ui";

export const AssistantChatPanel: React.FC<{
  chatOpen: boolean;
  onToggleChat: () => void;
}> = ({ chatOpen, onToggleChat }) =>
  chatOpen ? (
    <Box
      sx={{
        position: "fixed",
        top: (theme) => theme.spacing(6),
        right: 0,
        width: 420,
        maxWidth: "100%",
        height: (theme) => `calc(100dvh - ${theme.spacing(6)})`,
        zIndex: 1300,
        boxShadow: 8,
        backgroundColor: "background.paper",
      }}
    >
      <AssistantChat onClose={onToggleChat} />
    </Box>
  ) : (
    <Button
      variant="contained"
      aria-label="Open chat"
      onClick={onToggleChat}
      sx={{ position: "fixed", bottom: 24, right: 24 }}
    >
      <Icons.PostAdd />
    </Button>
  );
