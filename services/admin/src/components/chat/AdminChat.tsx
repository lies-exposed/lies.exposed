import { getAuthFromLocalStorage } from "@liexp/ui/lib/client/api.js";
import { ChatUI } from "@liexp/ui/lib/components/Chat/ChatUI.js";
import { type AIProvider } from "@liexp/ui/lib/components/Chat/ProviderSelector.js";
import type React from "react";
import { useState, useMemo, useRef, useEffect } from "react";
import { loadSettings, saveSettings } from "../../hooks/chat/chatSettings.js";
import { toConversationItem } from "../../hooks/chat/toConversationItem.js";
import { useChatPageContext } from "../../hooks/chat/useChatPageContext.js";
import {
  useChatConversations,
  useChatConversation,
} from "../../hooks/useChatConversations.js";
import { useStreamingChat } from "../../hooks/useStreamingChat.js";

interface ChatProps {
  className?: string;
  /** Controlled open state for external panel slot rendering */
  chatOpen?: boolean;
  /** Callback to toggle the panel (required if chatOpen is provided) */
  onToggleChat?: () => void;
}

export const AdminChat: React.FC<ChatProps> = ({
  className,
  chatOpen: chatOpenProp,
  onToggleChat: onToggleChatProp,
}) => {
  const isControlled = chatOpenProp !== undefined;
  const [isPanelOpenInternal, setIsPanelOpenInternal] = useState(false);
  const isPanelOpen = isControlled ? chatOpenProp : isPanelOpenInternal;
  const [inputValue, setInputValue] = useState("");
  const [isFullSize, setIsFullSize] = useState(false);
  const [isContextEnabled, setIsContextEnabled] = useState(false);

  const initialSettings = useMemo(loadSettings, []);
  const [selectedProvider, setSelectedProvider] = useState<AIProvider | null>(
    initialSettings.provider,
  );
  const [selectedModel, setSelectedModel] = useState<string | null>(
    initialSettings.model,
  );

  const streamingStartTimeRef = useRef<string | null>(null);

  // Use streaming chat hook
  const {
    messages,
    isLoading,
    error,
    conversationId,
    streamingContent,
    thinkingContent,
    activeToolCalls,
    tokenUsage,
    usedProvider,
    context: contextInfo,
    sendMessage,
    loadConversation,
    clearMessages,
    compact,
    autoCompact,
    toggleAutoCompact,
  } = useStreamingChat({
    initialAutoCompact: initialSettings.autoCompact,
    onAutoCompactChange: (value) => saveSettings({ autoCompact: value }),
  });

  // Track which past conversation is being loaded
  const [pendingConversationId, setPendingConversationId] = useState<
    string | null
  >(null);

  // Get conversations for history
  const {
    conversations: chatConversations,
    refetch: refetchConversations,
    deleteConversation,
    loading: conversationsLoading,
    error: conversationsError,
  } = useChatConversations();

  // Refresh history once a turn completes so new/updated conversations show up
  useEffect(() => {
    if (!isLoading && conversationId) {
      void refetchConversations();
    }
  }, [isLoading, conversationId, refetchConversations]);

  // Fetch the selected conversation's messages
  const { messages: conversationMessages, loading: conversationLoading } =
    useChatConversation(pendingConversationId);

  // Once messages arrive, restore the conversation in the streaming state
  useEffect(() => {
    if (
      pendingConversationId &&
      !conversationLoading &&
      conversationMessages.length > 0
    ) {
      // Filter out system messages — they're internal LangChain prompts
      const visibleMessages = conversationMessages.filter(
        (m) => m.role !== "system",
      );
      loadConversation(pendingConversationId, visibleMessages);
      setPendingConversationId(null);
      if (!isControlled) {
        setIsPanelOpenInternal(true);
      }
    }
  }, [
    pendingConversationId,
    conversationLoading,
    conversationMessages,
    loadConversation,
  ]);

  // Map conversations to ChatUI format
  const mappedConversations = useMemo(
    () => chatConversations.map(toConversationItem()),
    [chatConversations],
  );

  const handleSelectConversation = (id: string) => {
    setPendingConversationId(id);
  };

  const handleNewConversation = () => {
    setPendingConversationId(null);
    setInputValue("");
    clearMessages();
  };

  const handleDeleteConversation = (id: string) => {
    void deleteConversation(id).then((ok) => {
      if (ok && id === conversationId) {
        clearMessages();
      }
      if (ok) {
        void refetchRecordConversations();
      }
    });
  };

  // Always computed: it links the conversation to the record even when
  // context injection into the prompt (isContextEnabled) is off.
  const pageContext = useChatPageContext();

  const context = isContextEnabled ? pageContext : undefined;

  // Conversations linked to the record currently open (any past session)
  const currentRecordId = pageContext?.recordId ?? undefined;
  const {
    conversations: recordChatConversations,
    refetch: refetchRecordConversations,
  } = useChatConversations({
    recordId: currentRecordId,
    enabled: !!currentRecordId,
  });

  useEffect(() => {
    if (!isLoading && conversationId && currentRecordId) {
      void refetchRecordConversations();
    }
  }, [isLoading, conversationId, currentRecordId, refetchRecordConversations]);

  const mappedRecordConversations = useMemo(
    () => recordChatConversations.map(toConversationItem(currentRecordId)),
    [recordChatConversations, currentRecordId],
  );

  const handleToggleChat = () => {
    if (isControlled && onToggleChatProp) {
      onToggleChatProp();
    } else {
      setIsPanelOpenInternal((prev) => {
        if (!prev) {
          setIsFullSize(false);
        }
        return !prev;
      });
    }
  };

  const handleToggleFullSize = () => {
    setIsFullSize(!isFullSize);
  };

  const handleToggleContext = () => {
    setIsContextEnabled(!isContextEnabled);
  };

  // Generate context label for display
  const contextLabel = useMemo(() => {
    if (!context) return undefined;

    const idDisplay = context.recordId
      ? `#${context.recordId.substring(0, 8)}${context.recordId.length > 8 ? "..." : ""}`
      : "";
    return `${context.resource}${idDisplay}`;
  }, [context]);

  const handleSendMessage = async (): Promise<void> => {
    if (!inputValue.trim() || isLoading) return;

    streamingStartTimeRef.current = new Date().toISOString();

    const request = {
      message: inputValue.trim(),
      conversation_id: conversationId,
      resource_context: context,
      resource_link: pageContext,
    };

    // Create aiConfig if provider is selected
    const aiConfig = selectedProvider
      ? {
          provider: selectedProvider,
          ...(selectedModel && { model: selectedModel }),
        }
      : undefined;

    setInputValue("");
    await sendMessage(request, aiConfig);
  };

  // Retry / regenerate: resend the most recent user message
  const handleRetry = async (): Promise<void> => {
    if (isLoading) return;
    const lastUserMessage = [...messages]
      .reverse()
      .find((m) => m.role === "user");
    if (!lastUserMessage) return;

    streamingStartTimeRef.current = new Date().toISOString();

    const aiConfig = selectedProvider
      ? {
          provider: selectedProvider,
          ...(selectedModel && { model: selectedModel }),
        }
      : undefined;

    await sendMessage(
      {
        message: lastUserMessage.content,
        conversation_id: conversationId,
        regenerate: true,
        resource_context: context,
        resource_link: pageContext,
      },
      aiConfig,
    );
  };

  const handleKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void handleSendMessage();
    }
  };

  // Create streaming message object if there's content or thinking
  const streamingMessage = useMemo(() => {
    if (!streamingContent && !thinkingContent) return null;

    // Convert activeToolCalls Map to array of ToolCall objects
    const toolCalls = Array.from(activeToolCalls.entries()).map(
      ([id, { name, args }]) => ({
        id,
        type: "function" as const,
        function: {
          name,
          arguments: args ?? "",
        },
      }),
    );

    // Use the timestamp captured when the message was sent (stable for entire stream)
    return {
      content: streamingContent,
      tool_calls: toolCalls.length > 0 ? toolCalls : undefined,
      timestamp: streamingStartTimeRef.current ?? new Date().toISOString(),
      tokenUsage: tokenUsage,
      thinkingContent: thinkingContent || undefined,
    };
  }, [streamingContent, activeToolCalls, tokenUsage, thinkingContent]);

  return (
    <ChatUI
      className={className}
      isOpen={isPanelOpen}
      mode="panel"
      renderInline={isControlled}
      messages={messages}
      inputValue={inputValue}
      isLoading={isLoading}
      error={error ?? undefined}
      welcomeMessage="Welcome! I'm your AI assistant for the lies.exposed platform. Ask me about actors, events, fact-checking, or anything else you need help with."
      inputPlaceholder="Type your message..."
      title="AI Assistant"
      onToggle={handleToggleChat}
      onInputChange={setInputValue}
      onSendMessage={() => void handleSendMessage()}
      onKeyPress={handleKeyPress}
      onRetry={() => void handleRetry()}
      isFullSize={isFullSize}
      onToggleFullSize={handleToggleFullSize}
      isContextEnabled={isContextEnabled}
      onToggleContext={handleToggleContext}
      contextLabel={contextLabel}
      streamingMessage={streamingMessage}
      onCompact={conversationId ? () => void compact() : undefined}
      isCompacting={isLoading}
      autoCompact={autoCompact}
      onToggleAutoCompact={toggleAutoCompact}
      tokenUsage={tokenUsage}
      context={contextInfo ?? undefined}
      conversations={mappedConversations}
      onSelectConversation={handleSelectConversation}
      activeConversationId={conversationId}
      onNewConversation={handleNewConversation}
      onDeleteConversation={handleDeleteConversation}
      recordConversations={mappedRecordConversations}
      conversationsLoading={conversationsLoading}
      conversationsError={conversationsError}
      onRetryConversations={() => void refetchConversations()}
      providerSelector={{
        selectedProvider,
        onProviderChange: (provider: string) => {
          setSelectedProvider(provider as AIProvider);
          saveSettings({ provider: provider as AIProvider });
        },
        selectedModel,
        onModelChange: (model: string) => {
          setSelectedModel(model);
          saveSettings({ model });
        },
        getAuthToken: getAuthFromLocalStorage,
      }}
      usedProvider={usedProvider}
    />
  );
};
