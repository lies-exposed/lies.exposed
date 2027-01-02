import { HttpAgent, type RunAgentInput } from "@ag-ui/client";
import {
  AssistantRuntimeProvider,
  ExportedMessageRepository,
  useAuiState,
  useAui,
  type ThreadHistoryAdapter,
  type ThreadMessage,
  type ThreadMessageLike,
} from "@assistant-ui/react";
import { useAgUiRuntime } from "@assistant-ui/react-ag-ui";
import {
  type ChatMessage,
  type ChatRequest,
  type ChatStreamEvent,
  type ResourceContext,
} from "@liexp/io/lib/http/Chat.js";
import { getAuthFromLocalStorage } from "@liexp/ui/lib/client/api.js";
import { ChatUI } from "@liexp/ui/lib/components/Chat/ChatUI.js";
import { type AIProvider } from "@liexp/ui/lib/components/Chat/ProviderSelector.js";
import { Button, Icons } from "@liexp/ui/lib/components/mui/index.js";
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
  AUTO_RESUME_BACKOFF_MS,
  MAX_AUTO_RESUME_ATTEMPTS,
  STREAM_LOST_MESSAGE,
  STREAM_TIMEOUT_MESSAGE,
  STREAM_TIMEOUT_MS,
} from "../../hooks/chat/streamMessages.js";
import { toConversationItem } from "../../hooks/chat/toConversationItem.js";
import { callCompactApi } from "../../hooks/chat/useChatCompact.js";
import { useChatPageContext } from "../../hooks/chat/useChatPageContext.js";
import { useChatConversations } from "../../hooks/useChatConversations.js";

type Annotations = NonNullable<
  React.ComponentProps<typeof ChatUI>["annotations"]
>;

/** The thread as the message list ChatUI draws, keeping parts in order */
const toChatMessages = (
  thread: readonly ThreadMessage[],
  isRunning: boolean,
): { messages: ChatMessage[]; annotations: Annotations } => {
  const messages: ChatMessage[] = [];
  const annotations: Annotations = {};

  thread.forEach((m, index) => {
    if (m.role === "system") return;
    const timestamp = m.createdAt.toISOString();
    const role = m.role;
    const before = messages.length;
    let thinking = "";
    const push = (message: ChatMessage, status?: string): void => {
      if (thinking || status) {
        annotations[message.id] = { thinking, status };
        thinking = "";
      }
      messages.push(message);
    };

    m.content.forEach((part, i) => {
      if (part.type === "reasoning") {
        thinking += part.text;
      } else if (part.type === "text" && part.text) {
        push({
          id: `${m.id}-${i}`,
          role,
          content: part.text,
          timestamp,
        });
      } else if (part.type === "tool-call") {
        const running = isRunning && index === thread.length - 1;
        push(
          {
            id: `${m.id}-${part.toolCallId}`,
            role: "tool",
            content: JSON.stringify({
              tool: part.toolName,
              arguments: part.argsText,
              result: part.result,
            }),
            timestamp,
          },
          part.result === undefined
            ? running
              ? "Running…"
              : "Stopped"
            : undefined,
        );
      }
    });

    // thinking with no reply yet, or a reply stopped before it said anything
    if (thinking || messages.length === before) {
      push({ id: m.id, role, content: "", timestamp });
    }
  });

  return { messages, annotations };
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
    }, STREAM_TIMEOUT_MS);
    return () => {
      clearTimeout(timeout);
    };
  }, [isRunning, activity, aui, onStall]);

  return null;
};

/**
 * Lets the parent resume a dropped run: hands Chat a sender that types
 * "continue" into the composer and sends it on the same thread. The
 * agent-side checkpointer keeps the partial turn, so the resumed run
 * continues the conversation instead of starting over.
 */
const AutoResumer: React.FC<{ onReady: (send: () => void) => void }> = ({
  onReady,
}) => {
  const aui = useAui();
  React.useEffect(() => {
    onReady(() => {
      aui.composer().setText("continue");
      aui.composer().send();
    });
  }, [aui, onReady]);
  return null;
};

const THREAD_KEY = "assistant-chat-thread";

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

type HeaderProps = Pick<
  React.ComponentProps<typeof ChatUI>,
  | "title"
  | "onToggle"
  | "activeConversationId"
  | "conversations"
  | "recordConversations"
  | "conversationsLoading"
  | "conversationsError"
  | "onRetryConversations"
  | "onSelectConversation"
  | "onNewConversation"
  | "onDeleteConversation"
>;

interface ChatProps {
  url: string;
  threadId: string;
  header: HeaderProps;
  mode: "page" | "panel";
  notice?: string;
  pageContext: ResourceContext | undefined;
  settings: ChatSettings;
  onSettings: (patch: Partial<ChatSettings>) => void;
  onTurnEnd: () => void;
  onCompact: () => Promise<void>;
}

type ViewProps = Pick<
  ChatProps,
  "header" | "mode" | "notice" | "settings" | "onSettings" | "onTurnEnd"
> & {
  error?: string;
  meta: ChatMeta;
  contextLabel?: string;
  isContextEnabled: boolean;
  onToggleContext: () => void;
  onCompact: () => void;
  isCompacting: boolean;
};

/** Draws the thread of the surrounding runtime with the shared chat UI */
const View: React.FC<ViewProps> = ({
  header,
  mode,
  notice,
  settings,
  onSettings,
  onTurnEnd,
  error,
  meta,
  contextLabel,
  isContextEnabled,
  onToggleContext,
  onCompact,
  isCompacting,
}) => {
  const aui = useAui();
  const thread = useAuiState((s) => s.thread.messages);
  const isRunning = useAuiState((s) => s.thread.isRunning);
  const input = useAuiState((s) => s.composer.text);
  const wasRunning = React.useRef(false);
  const [isFullSize, setIsFullSize] = React.useState(false);

  React.useEffect(() => {
    if (wasRunning.current && !isRunning) onTurnEnd();
    wasRunning.current = isRunning;
  }, [isRunning, onTurnEnd]);

  const { messages, annotations } = React.useMemo(() => {
    const view = toChatMessages(thread, isRunning);
    if (notice) {
      view.messages.unshift({
        id: "notice",
        role: "system",
        content: notice,
        timestamp: new Date().toISOString(),
      });
    }
    return view;
  }, [thread, isRunning, notice]);

  const last = thread.at(-1);
  const runError =
    last?.status?.type === "incomplete" && last.status.reason === "error"
      ? typeof last.status.error === "string"
        ? last.status.error
        : "The agent could not reply"
      : undefined;

  const send = (): void => {
    if (!isRunning && input.trim()) aui.composer().send();
  };

  const usage = meta.usage;

  return (
    <ChatUI
      {...header}
      isOpen
      mode={mode}
      renderInline
      isFullSize={isFullSize}
      onToggleFullSize={() => setIsFullSize((v) => !v)}
      messages={messages}
      annotations={annotations}
      welcomeMessage="Ask me about actors, events, fact-checking, or anything else."
      inputValue={input}
      onInputChange={(text) => {
        aui.composer().setText(text);
      }}
      onSendMessage={send}
      onKeyPress={(event) => {
        if (event.key !== "Enter" || event.shiftKey) return;
        event.preventDefault();
        send();
      }}
      isLoading={isRunning}
      onStop={() => {
        aui.thread().cancelRun();
      }}
      // the server can only replace the latest exchange
      onRetry={
        last?.role === "assistant"
          ? () => {
              aui.thread().message({ id: last.id }).reload();
            }
          : undefined
      }
      error={error ?? runError}
      onCompact={messages.length === 0 || isRunning ? undefined : onCompact}
      isCompacting={isCompacting}
      autoCompact={settings.autoCompact}
      onToggleAutoCompact={() => {
        onSettings({ autoCompact: !settings.autoCompact });
      }}
      contextLabel={contextLabel}
      isContextEnabled={isContextEnabled}
      onToggleContext={contextLabel ? onToggleContext : undefined}
      tokenUsage={
        usage?.total_tokens
          ? {
              promptTokens: usage.prompt_tokens ?? 0,
              completionTokens: usage.completion_tokens ?? 0,
              totalTokens: usage.total_tokens,
              isEstimated: false,
            }
          : null
      }
      providerSelector={{
        selectedProvider: settings.provider,
        selectedModel: settings.model,
        onProviderChange: (provider: AIProvider) => {
          onSettings({ provider });
        },
        onModelChange: (model) => {
          onSettings({ model });
        },
        getAuthToken: getAuthFromLocalStorage,
      }}
      toolsPanel={{
        getAuthToken: getAuthFromLocalStorage,
      }}
      usedProvider={meta.usedProvider}
    />
  );
};

const Chat: React.FC<ChatProps> = ({
  url,
  threadId,
  header,
  mode,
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
  // consecutive dropped runs (closed without RUN_FINISHED) and the pending
  // auto-resume timer; reset when a run ends normally
  const autoResume = React.useRef<{
    attempts: number;
    timer: ReturnType<typeof setTimeout> | undefined;
  }>({ attempts: 0, timer: undefined });
  const resumeSend = React.useRef<() => void>(() => {});
  const registerResume = React.useCallback((send: () => void) => {
    resumeSend.current = send;
  }, []);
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
        autoResume.current.attempts = 0;
      },
      onRunFailed: ({ error }) => {
        if (ended || error.name === "AbortError") return;
        ended = true;
        reportChatClientError(error, reportContext.current);
      },
      onRunFinalized: () => {
        if (ended || agent.abortController.signal.aborted) return;
        ended = true;
        const { attempts } = autoResume.current;
        if (attempts < MAX_AUTO_RESUME_ATTEMPTS) {
          // The connection dropped mid-reply (e.g. a rolling deploy): resume
          // the same thread instead of waiting for the user to type
          // "continue". The agent keeps the partial turn in its checkpointer.
          autoResume.current.attempts = attempts + 1;
          const delay =
            AUTO_RESUME_BACKOFF_MS[
              Math.min(attempts, AUTO_RESUME_BACKOFF_MS.length - 1)
            ];
          autoResume.current.timer = setTimeout(
            () => resumeSend.current(),
            delay,
          );
          return;
        }
        autoResume.current.attempts = 0;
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
      clearTimeout(autoResume.current.timer);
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
      <StallGuard onStall={onStall} />
      <AutoResumer onReady={registerResume} />
      <View
        header={header}
        mode={mode}
        notice={notice}
        settings={settings}
        onSettings={onSettings}
        onTurnEnd={onTurnEnd}
        error={error}
        meta={meta}
        contextLabel={contextLabel}
        isContextEnabled={isContextEnabled}
        onToggleContext={() => {
          setIsContextEnabled((enabled) => !enabled);
        }}
        onCompact={compact}
        isCompacting={isCompacting}
      />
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
    <Chat
      key={thread.id}
      url={url}
      threadId={thread.id}
      notice={thread.notice}
      header={header}
      mode={onClose ? "panel" : "page"}
      pageContext={pageContext}
      settings={settings}
      onSettings={(patch) => {
        saveSettings(patch);
        setSettings((prev) => ({ ...prev, ...patch }));
      }}
      onTurnEnd={onTurnEnd}
      onCompact={onCompact}
    />
  );
};

/** The side-panel chat: a floating button that opens the AssistantChat panel */
export const AssistantChatPanel: React.FC<{
  chatOpen: boolean;
  onToggleChat: () => void;
}> = ({ chatOpen, onToggleChat }) =>
  chatOpen ? (
    <AssistantChat onClose={onToggleChat} />
  ) : (
    <Button
      variant="contained"
      aria-label="Open chat"
      onClick={onToggleChat}
      sx={{
        // FloatingChatButton: 60×60, radius md, elevation 6, primary surface
        position: "fixed",
        bottom: 24,
        right: 24,
        width: 60,
        height: 60,
        minWidth: 60, // overrides the MuiButton min-size theme override
        borderRadius: "8px",
        boxShadow: 6,
      }}
    >
      <Icons.PostAdd />
    </Button>
  );
