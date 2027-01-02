import { type ChatMessage } from "@liexp/io/lib/http/Chat.js";
import type React from "react";
import { useState } from "react";
import { createPortal } from "react-dom";
import { styled } from "../../theme/index.js";
import {
  Box,
  Button,
  Drawer,
  IconButton,
  Paper,
  Icons,
  Switch,
  FormControlLabel,
  Typography,
} from "../mui/index.js";
import { AgentSelector, type AgentType } from "./AgentSelector.js";
import { ChatHeader } from "./ChatHeader.js";
import { ChatInput } from "./ChatInput.js";
import { JumpToLatest, RegenerateButton } from "./ChatTail.js";
import { ContentMessage } from "./ContentMessage.js";
import { ConversationList } from "./ConversationList.js";
import { ErrorDisplay } from "./ErrorDisplay.js";
import { LoadingMessage } from "./LoadingMessage.js";
import { ProviderSelector, type AIProvider } from "./ProviderSelector.js";
import { StreamingMessage } from "./StreamingMessage.js";
import { SystemMessage } from "./SystemMessage.js";
import { ToolMessage } from "./ToolMessage.js";
import { ToolsPanel } from "./ToolsPanel.js";
import { WelcomeMessage } from "./WelcomeMessage.js";
import { useStickToBottom } from "./useStickToBottom.js";

// Styled components
/** Floating chat launcher: 60×60, radius md, elevation 6, primary surface */
export const FloatingButton = styled(Paper)(({ theme }) => ({
  position: "fixed",
  bottom: theme.spacing(3),
  right: theme.spacing(3),
  width: 60,
  height: 60,
  borderRadius: theme.spacing(1), // md radius (8px) per the design system
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
  zIndex: 1300,
  boxShadow: theme.shadows[6],
  "&:hover": {
    backgroundColor: theme.palette.primary.dark,
    transform: "scale(1.05)",
  },
  transition: "all 0.2s ease-in-out",
}));

const ChatModal = styled(Paper, {
  shouldForwardProp: (prop) =>
    prop !== "isFullSize" &&
    prop !== "isPanel" &&
    prop !== "isInline" &&
    prop !== "isPage",
})<{
  isFullSize: boolean;
  isPanel: boolean;
  isInline?: boolean;
  isPage?: boolean;
}>(({ theme, isFullSize, isPanel, isInline, isPage }) =>
  isPage
    ? {
        // fills its PageLayout slot below the host app bar
        flex: 1,
        height: "100%",
        width: "100%",
        maxWidth: 800,
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        border: `1px solid ${theme.palette.divider}`,
      }
    : isInline
      ? {
          // Inline panel rendered inside the host layout slot (e.g.
          // react-admin). Anchored below the host app bar using the same
          // offsets react-admin applies to its own appFrame (marginTop), so
          // it never overlaps the app bar. A viewport-derived definite height
          // is required here: the react-admin layout chain only guarantees
          // `minHeight: 100vh`, so a percentage height would collapse to
          // `auto` and the panel would grow with its content instead of
          // scrolling internally.
          position: "fixed",
          // default MUI Toolbar heights: 64px (sm and up), 56px (xs)
          top: theme.spacing(8),
          right: 0,
          // full-size spans the full width under the app bar (frame D3)
          width: isFullSize ? "100%" : 420,
          maxWidth: "100%",
          height: `calc(100dvh - ${theme.spacing(8)} - env(safe-area-inset-bottom))`,
          zIndex: 1300,
          borderRadius: 0,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          boxShadow: theme.shadows[8],
          [theme.breakpoints.down("sm")]: {
            top: theme.spacing(7),
            height: `calc(100dvh - ${theme.spacing(7)})`,
          },
        }
      : {
          position: "fixed",
          // full-size sits under the host app bar (design frame D3):
          // default MUI Toolbar heights 64px (sm and up), 56px (xs)
          top: isFullSize ? theme.spacing(8) : "auto",
          right: isFullSize || isPanel ? 0 : theme.spacing(3),
          bottom: isFullSize || isPanel ? 0 : "auto",
          left: isFullSize ? 0 : "auto",
          width: isFullSize ? "100%" : isPanel ? 420 : 400,
          height: isFullSize
            ? `calc(100dvh - ${theme.spacing(8)} - env(safe-area-inset-bottom))`
            : isPanel
              ? `calc(100dvh - ${theme.spacing(8)} - env(safe-area-inset-bottom))`
              : 500,
          zIndex: 1300,
          borderRadius: isFullSize || isPanel ? 0 : theme.spacing(2),
          display: "flex",
          flexDirection: "column",
          boxShadow: theme.shadows[8],
          overflow: "hidden",
          transition: "all 0.3s ease-in-out",
          [theme.breakpoints.down("sm")]: {
            ...(isFullSize || isPanel
              ? {
                  top: theme.spacing(7),
                  height: `calc(100dvh - ${theme.spacing(7)} - env(safe-area-inset-bottom))`,
                }
              : {}),
          },
        },
);

const PageLayout = styled(Box)(({ theme }) => ({
  display: "flex",
  width: "100%",
  height: `calc(100dvh - ${theme.spacing(9)})`,
  overflow: "hidden",
}));

const ConversationRail = styled(Box)(({ theme }) => ({
  display: "none",
  [theme.breakpoints.up("md")]: {
    display: "flex",
    flexDirection: "column",
    flexShrink: 0,
    width: 320,
    gap: theme.spacing(1),
    padding: theme.spacing(1),
    borderRight: `1px solid ${theme.palette.divider}`,
    overflowY: "auto",
  },
}));

const MessagesContainer = styled(Box)(({ theme }) => ({
  flex: 1,
  // `minHeight: 0` lets this flex item shrink below its content's intrinsic
  // size so `overflowY: auto` actually scrolls instead of the container
  // growing to fit the messages.
  minHeight: 0,
  padding: theme.spacing(1),
  overflowY: "auto",
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(1),
  backgroundColor: theme.palette.background.default,
}));

interface ToolCall {
  id: string;
  type: "function";
  function: {
    name: string;
    arguments: string; // JSON stringified arguments
  };
}

export interface ChatUIProps {
  /** Whether the chat is open */
  isOpen: boolean;
  /**
   * Display mode: 'modal' for floating chat, 'panel' for right-side panel,
   * 'page' for a chat that is the page content
   */
  mode?: "modal" | "panel" | "page";
  /** When true, render panel inline (no portal) for use in flex containers */
  renderInline?: boolean;
  /** Array of chat messages */
  messages: ChatMessage[];
  /** Current input value */
  inputValue: string;
  /** Whether a message is being sent */
  isLoading: boolean;
  /** Error message to display */
  error?: string | null;
  /** Welcome message to show when no messages */
  welcomeMessage?: string;
  /** Placeholder text for input */
  inputPlaceholder?: string;
  /** Chat title */
  title?: string;
  /** CSS class name */
  className?: string;
  /** Callback when chat is toggled */
  onToggle: () => void;
  /** Callback when input value changes */
  onInputChange: (value: string) => void;
  /** Callback when send button is clicked */
  onSendMessage: () => void;
  /** Callback when key is pressed in input */
  onKeyPress: (event: React.KeyboardEvent) => void;
  /** Function to format timestamp */
  formatTime?: (timestamp: string) => string;
  /** Callback to re-send the last user message (error retry and "Regenerate") */
  onRetry?: () => void;
  /** Whether the chat is in full-size mode */
  isFullSize?: boolean;
  /** Callback when full-size toggle is clicked */
  onToggleFullSize?: () => void;
  /** Whether context is enabled */
  isContextEnabled?: boolean;
  /** Callback when context toggle is clicked */
  onToggleContext?: () => void;
  /** Callback to compact the conversation (summarize and start fresh thread) */
  onCompact?: () => void;
  /** Whether a compact operation is in progress */
  isCompacting?: boolean;
  /** Whether auto-compact is enabled */
  autoCompact?: boolean;
  /** Callback to toggle auto-compact */
  onToggleAutoCompact?: () => void;
  /** Token usage from the last completed message */
  tokenUsage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
    isEstimated: boolean;
  } | null;
  /** Context window info (total and used tokens) */
  context?: {
    total: number;
    used: number;
  } | null;
  /** Label to display for current context (e.g., "actors #123") */
  contextLabel?: string;
  /** Streaming message content (content_delta accumulation) */
  streamingMessage?: {
    content: string;
    tool_calls?: ToolCall[];
    timestamp: string;
    tokenUsage?: {
      promptTokens: number;
      completionTokens: number;
      totalTokens: number;
      isEstimated: boolean;
    } | null;
    thinkingContent?: string;
  } | null;
  /** Agent selector configuration */
  agentSelector?: {
    selectedAgent: AgentType | null;
    onAgentChange: (agent: AgentType) => void;
    getAuthToken?: () => string | null;
  };
  /** Provider selector configuration */
  providerSelector?: {
    selectedProvider: AIProvider | null;
    onProviderChange: (provider: AIProvider) => void;
    selectedModel: string | null;
    onModelChange: (model: string) => void;
    getAuthToken?: () => string | null;
  };
  /** Tools panel configuration (lists every tool the agent has available) */
  toolsPanel?: {
    toolsUrl?: string;
    agent?: AgentType | null;
    getAuthToken?: () => string | null;
    refreshIntervalMs?: number;
  };
  /** Last used provider information */
  usedProvider?: {
    provider: string;
    model: string;
  } | null;
  /** List of past conversations for history */
  conversations?: {
    id: string;
    title: string;
    updatedAt: string;
  }[];
  /** Callback when a conversation is selected */
  onSelectConversation?: (conversationId: string) => void;
  /** Id of the conversation currently shown */
  activeConversationId?: string | null;
  /** Callback to start a fresh conversation */
  onNewConversation?: () => void;
  /** Callback to delete a conversation from history */
  onDeleteConversation?: (conversationId: string) => void;
  /** Conversations linked to the record the user is currently on */
  recordConversations?: {
    id: string;
    title: string;
    updatedAt: string;
    modified?: boolean;
  }[];
  /** History list is being fetched */
  conversationsLoading?: boolean;
  /** Error message if the history list failed to load */
  conversationsError?: string | null;
  /** Retry loading the history list */
  onRetryConversations?: () => void;
  /** Stop the reply in progress */
  onStop?: () => void;
  /** Extra details shown above a message, by message id */
  annotations?: Record<string, { thinking?: string; status?: string }>;
}

const defaultFormatTime = (timestamp: string) => {
  return new Date(timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const ChatUI: React.FC<ChatUIProps> = ({
  isOpen,
  mode = "modal",
  renderInline = false,
  messages,
  inputValue,
  isLoading,
  error,
  welcomeMessage = "Welcome! I'm your AI assistant. How can I help you today?",
  inputPlaceholder = "Type your message...",
  title = "AI Assistant",
  className,
  onToggle,
  onInputChange,
  onSendMessage,
  onKeyPress,
  formatTime = defaultFormatTime,
  onRetry,
  isFullSize = false,
  onToggleFullSize,
  isContextEnabled = false,
  onToggleContext,
  onCompact,
  isCompacting,
  autoCompact,
  onToggleAutoCompact,
  tokenUsage,
  context,
  contextLabel,
  streamingMessage,
  agentSelector,
  providerSelector,
  toolsPanel,
  usedProvider,
  conversations,
  onSelectConversation,
  activeConversationId,
  onNewConversation,
  onDeleteConversation,
  recordConversations,
  conversationsLoading,
  conversationsError,
  onRetryConversations,
  onStop,
  annotations,
}) => {
  const {
    containerRef,
    endRef: messagesEndRef,
    isAtBottom,
    onScroll,
    scrollToBottom,
  } = useStickToBottom([messages, streamingMessage]);

  // Conversation history: side rail on desktop, temporary drawer on mobile
  const hasConversationControls = Boolean(
    conversations ??
    recordConversations ??
    onSelectConversation ??
    onNewConversation ??
    onDeleteConversation ??
    conversationsLoading ??
    conversationsError ??
    false,
  );
  const [mobileConversationsOpen, setMobileConversationsOpen] = useState(false);
  const handleSelectConversation = (id: string): void => {
    setMobileConversationsOpen(false);
    onSelectConversation?.(id);
  };

  // Offer "Regenerate" once the assistant has answered the last user message
  const lastMessage = messages[messages.length - 1];
  const showRegenerate =
    !!onRetry &&
    !error &&
    !isLoading &&
    !streamingMessage &&
    (lastMessage?.role === "assistant" || lastMessage?.role === "tool");

  const messageList = (
    <MessagesContainer
      ref={containerRef}
      onScroll={onScroll}
      role="log"
      aria-live="polite"
      aria-label="Chat messages"
    >
      {messages.length === 0 && <WelcomeMessage message={welcomeMessage} />}

      {messages.flatMap((message) => {
        const messageComponents: React.ReactElement[] = [];

        if (message.role === "tool") {
          // Tool messages are standalone
          messageComponents.push(
            <ToolMessage
              key={message.id}
              message={message}
              formatTime={formatTime}
            />,
          );
        } else if (message.role === "system") {
          // System messages rendered as centered notifications
          messageComponents.push(
            <SystemMessage
              key={message.id}
              message={message}
              formatTime={formatTime}
            />,
          );
        } else {
          // User or assistant messages
          if (message.content) {
            messageComponents.push(
              <ContentMessage
                key={message.id}
                message={message}
                formatTime={formatTime}
              />,
            );
          }

          // Add separate message bubbles for each tool call (only when
          // there are no corresponding role:"tool" messages in the list,
          // i.e. assistant messages loaded from history that include
          // tool_calls but no separate tool result messages)
          if (
            message.role === "assistant" &&
            message.tool_calls &&
            message.tool_calls.length > 0
          ) {
            const toolMessageIds = new Set(
              messages
                .filter((m) => m.role === "tool" && m.tool_call_id)
                .map((m) => m.tool_call_id),
            );
            message.tool_calls.forEach((toolCall, index) => {
              // Skip if there's already a dedicated tool result message
              if (toolMessageIds.has(toolCall.id)) return;
              messageComponents.push(
                <ToolMessage
                  key={`${message.id}-tool-${toolCall.id}-${index}`}
                  message={{
                    id: toolCall.id,
                    role: "tool",
                    content: JSON.stringify({
                      tool: toolCall.function.name,
                      arguments: toolCall.function.arguments,
                    }),
                    timestamp: message.timestamp,
                    tool_calls: [toolCall],
                  }}
                  formatTime={formatTime}
                />,
              );
            });
          }
        }

        const extra = annotations?.[message.id];
        if (extra?.status) {
          messageComponents.unshift(
            <Typography
              key={`${message.id}-status`}
              variant="caption"
              color="text.secondary"
            >
              {extra.status}
            </Typography>,
          );
        }
        if (extra?.thinking) {
          messageComponents.unshift(
            <Box
              key={`${message.id}-thinking`}
              component="details"
              sx={{ opacity: 0.7 }}
            >
              <summary>Thinking</summary>
              <Typography variant="body2" sx={{ whiteSpace: "pre-wrap" }}>
                {extra.thinking}
              </Typography>
            </Box>,
          );
        }

        return messageComponents;
      })}

      {streamingMessage && (
        <StreamingMessage
          streamingMessage={streamingMessage}
          formatTime={formatTime}
        />
      )}

      {isLoading && !streamingMessage?.content && <LoadingMessage />}

      {showRegenerate && <RegenerateButton onClick={() => onRetry?.()} />}

      <div ref={messagesEndRef} />
      {!isAtBottom && <JumpToLatest onClick={scrollToBottom} />}
    </MessagesContainer>
  );

  // Shared panel content (used in both inline and portal rendering)
  const panelContent = (
    <ChatModal
      isFullSize={isFullSize}
      isPanel={true}
      isInline={renderInline}
      isPage={mode === "page"}
    >
      <ChatHeader
        title={title}
        isFullSize={isFullSize}
        onToggle={onToggle}
        onToggleFullSize={onToggleFullSize}
        onCompact={onCompact}
        isCompacting={isCompacting}
        conversations={conversations}
        onSelectConversation={
          hasConversationControls ? handleSelectConversation : undefined
        }
        headerExtra={
          toolsPanel ? (
            <ToolsPanel
              toolsUrl={toolsPanel.toolsUrl}
              agent={toolsPanel.agent}
              getAuthToken={toolsPanel.getAuthToken}
              refreshIntervalMs={toolsPanel.refreshIntervalMs}
            />
          ) : undefined
        }
        activeConversationId={activeConversationId}
        onNewConversation={onNewConversation}
        onDeleteConversation={onDeleteConversation}
        recordConversations={recordConversations}
        conversationsLoading={conversationsLoading}
        conversationsError={conversationsError}
        onRetryConversations={onRetryConversations}
      />

      {mode === "page" && hasConversationControls && (
        <Box
          sx={{
            display: { xs: "flex", md: "none" },
            px: 1.5,
            py: 1,
            borderBottom: (theme) => `1px solid ${theme.palette.divider}`,
          }}
        >
          <Button
            size="small"
            startIcon={<Icons.MenuIcon />}
            onClick={() => setMobileConversationsOpen(true)}
          >
            Conversations
          </Button>
        </Box>
      )}

      {messageList}

      {error && <ErrorDisplay error={error} onRetry={onRetry} />}

      <ChatInput
        inputValue={inputValue}
        inputPlaceholder={inputPlaceholder}
        isLoading={isLoading}
        isContextEnabled={isContextEnabled}
        contextLabel={contextLabel}
        onInputChange={onInputChange}
        onKeyPress={onKeyPress}
        onSendMessage={onSendMessage}
        onToggleContext={onToggleContext}
        onStop={onStop}
      />

      {(agentSelector ??
        providerSelector ??
        onToggleAutoCompact ??
        tokenUsage) && (
        <Box
          sx={{
            px: 1.5,
            pb: 0.75,
            borderTop: (theme) => `1px solid ${theme.palette.divider}`,
            display: "flex",
            flexDirection: "column",
            gap: 0,
          }}
        >
          {agentSelector && (
            <AgentSelector
              selectedAgent={agentSelector.selectedAgent}
              onAgentChange={agentSelector.onAgentChange}
              getAuthToken={agentSelector.getAuthToken}
            />
          )}
          {providerSelector && (
            <ProviderSelector
              selectedProvider={providerSelector.selectedProvider}
              selectedModel={providerSelector.selectedModel}
              onProviderChange={providerSelector.onProviderChange}
              onModelChange={providerSelector.onModelChange}
              getAuthToken={providerSelector.getAuthToken}
              usedProvider={usedProvider}
            />
          )}
          {(onToggleAutoCompact ?? tokenUsage) && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                mt: 0.5,
                flexWrap: "wrap",
                gap: 0.5,
              }}
            >
              <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                {onToggleAutoCompact && (
                  <FormControlLabel
                    control={
                      <Switch
                        size="small"
                        checked={!!autoCompact}
                        onChange={onToggleAutoCompact}
                      />
                    }
                    label={
                      <Typography variant="caption" sx={{ fontSize: "0.7rem" }}>
                        Auto-compact
                      </Typography>
                    }
                    sx={{ m: 0 }}
                  />
                )}
              </Box>
              {tokenUsage && (
                <Typography
                  variant="caption"
                  sx={{ fontSize: "0.65rem", opacity: 0.7 }}
                >
                  {tokenUsage.totalTokens.toLocaleString()} tokens
                  {tokenUsage.isEstimated ? " (est.)" : ""}
                </Typography>
              )}
              {context && context.total > 0 && (
                <Typography
                  variant="caption"
                  sx={{ fontSize: "0.65rem", opacity: 0.7, ml: 1 }}
                >
                  / {context.used.toLocaleString()} /{" "}
                  {context.total.toLocaleString()} (context)
                </Typography>
              )}
            </Box>
          )}
        </Box>
      )}
    </ChatModal>
  );

  return (
    <div className={className}>
      {/* Floating Chat Button (shown when chat is closed in either mode) */}
      {!isOpen && mode !== "page" && (
        <FloatingButton onClick={onToggle} elevation={6} aria-label="Open chat">
          <Icons.PostAdd />
        </FloatingButton>
      )}

      {/* Chat Modal (modal or panel variant) */}
      {isOpen &&
        mode === "panel" &&
        (renderInline
          ? panelContent
          : createPortal(panelContent, document.body))}

      {isOpen && mode === "page" && (
        <PageLayout>
          {hasConversationControls && (
            <ConversationRail>
              <ConversationList
                conversations={conversations}
                recordConversations={recordConversations}
                activeConversationId={activeConversationId}
                conversationsLoading={conversationsLoading}
                conversationsError={conversationsError}
                onSelectConversation={handleSelectConversation}
                onNewConversation={onNewConversation}
                onDeleteConversation={onDeleteConversation}
                onRetryConversations={onRetryConversations}
              />
            </ConversationRail>
          )}
          {panelContent}
          <Drawer
            anchor="left"
            open={mobileConversationsOpen}
            onClose={() => setMobileConversationsOpen(false)}
            ModalProps={{ keepMounted: false }}
            PaperProps={{
              sx: { width: 320, maxWidth: "85vw", p: 1.5 },
              "aria-labelledby": "mobile-conversations-title",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                mb: 1,
              }}
            >
              <Typography variant="subtitle2" id="mobile-conversations-title">
                Conversations
              </Typography>
              <IconButton
                aria-label="Close conversations list"
                onClick={() => setMobileConversationsOpen(false)}
              >
                <Icons.Close />
              </IconButton>
            </Box>
            <ConversationList
              label="Conversations"
              conversations={conversations}
              recordConversations={recordConversations}
              activeConversationId={activeConversationId}
              conversationsLoading={conversationsLoading}
              conversationsError={conversationsError}
              onSelectConversation={handleSelectConversation}
              onNewConversation={onNewConversation}
              onDeleteConversation={onDeleteConversation}
              onRetryConversations={onRetryConversations}
            />
          </Drawer>
        </PageLayout>
      )}

      {/* Chat Modal (modal mode) */}
      {isOpen &&
        mode === "modal" &&
        createPortal(
          <ChatModal isFullSize={isFullSize} isPanel={false}>
            <ChatHeader
              title={title}
              isFullSize={isFullSize}
              onToggle={onToggle}
              onToggleFullSize={onToggleFullSize}
              onCompact={onCompact}
              isCompacting={isCompacting}
              conversations={conversations}
              onSelectConversation={onSelectConversation}
              headerExtra={
                toolsPanel ? (
                  <ToolsPanel
                    toolsUrl={toolsPanel.toolsUrl}
                    agent={toolsPanel.agent}
                    getAuthToken={toolsPanel.getAuthToken}
                    refreshIntervalMs={toolsPanel.refreshIntervalMs}
                  />
                ) : undefined
              }
              activeConversationId={activeConversationId}
              onNewConversation={onNewConversation}
              onDeleteConversation={onDeleteConversation}
              recordConversations={recordConversations}
              conversationsLoading={conversationsLoading}
              conversationsError={conversationsError}
              onRetryConversations={onRetryConversations}
            />

            {messageList}

            {error && <ErrorDisplay error={error} onRetry={onRetry} />}

            <ChatInput
              inputValue={inputValue}
              inputPlaceholder={inputPlaceholder}
              isLoading={isLoading}
              isContextEnabled={isContextEnabled}
              contextLabel={contextLabel}
              onInputChange={onInputChange}
              onKeyPress={onKeyPress}
              onSendMessage={onSendMessage}
              onToggleContext={onToggleContext}
              onStop={onStop}
            />

            {(agentSelector ??
              providerSelector ??
              onToggleAutoCompact ??
              tokenUsage) && (
              <Box
                sx={{
                  px: 1.5,
                  pb: 0.75,
                  borderTop: (theme) => `1px solid ${theme.palette.divider}`,
                  display: "flex",
                  flexDirection: "column",
                  gap: 0,
                }}
              >
                {agentSelector && (
                  <AgentSelector
                    selectedAgent={agentSelector.selectedAgent}
                    onAgentChange={agentSelector.onAgentChange}
                    getAuthToken={agentSelector.getAuthToken}
                  />
                )}
                {providerSelector && (
                  <ProviderSelector
                    selectedProvider={providerSelector.selectedProvider}
                    selectedModel={providerSelector.selectedModel}
                    onProviderChange={providerSelector.onProviderChange}
                    onModelChange={providerSelector.onModelChange}
                    getAuthToken={providerSelector.getAuthToken}
                    usedProvider={usedProvider}
                  />
                )}
                {(onToggleAutoCompact ?? tokenUsage) && (
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      mt: 0.5,
                      flexWrap: "wrap",
                      gap: 0.5,
                    }}
                  >
                    <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                      {onToggleAutoCompact && (
                        <FormControlLabel
                          control={
                            <Switch
                              size="small"
                              checked={!!autoCompact}
                              onChange={onToggleAutoCompact}
                            />
                          }
                          label={
                            <Typography
                              variant="caption"
                              sx={{ fontSize: "0.7rem" }}
                            >
                              Auto-compact
                            </Typography>
                          }
                          sx={{ m: 0 }}
                        />
                      )}
                    </Box>
                    {tokenUsage && (
                      <Typography
                        variant="caption"
                        sx={{ fontSize: "0.65rem", opacity: 0.7 }}
                      >
                        {tokenUsage.totalTokens.toLocaleString()} tokens
                        {tokenUsage.isEstimated ? " (est.)" : ""}
                      </Typography>
                    )}
                    {context && context.total > 0 && (
                      <Typography
                        variant="caption"
                        sx={{ fontSize: "0.65rem", opacity: 0.7, ml: 1 }}
                      >
                        / {context.used.toLocaleString()} /{" "}
                        {context.total.toLocaleString()} (context)
                      </Typography>
                    )}
                  </Box>
                )}
              </Box>
            )}
          </ChatModal>,
          document.body,
        )}
    </div>
  );
};
