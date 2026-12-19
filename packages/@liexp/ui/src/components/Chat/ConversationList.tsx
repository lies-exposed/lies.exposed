import type React from "react";
import { useMemo, useRef, useState } from "react";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  ListSubheader,
  Typography,
  Icons,
} from "../mui/index.js";

export interface ConversationItem {
  id: string;
  title: string;
  updatedAt: string;
  /** The agent created/edited the record in this conversation */
  modified?: boolean;
}

export interface ConversationListProps {
  /** All past conversations, newest first */
  conversations?: ConversationItem[];
  /** Conversations linked to the record the user is currently on */
  recordConversations?: ConversationItem[];
  /** Id of the conversation currently shown */
  activeConversationId?: string | null;
  /** History list is being fetched */
  conversationsLoading?: boolean;
  /** Error message if the history list failed to load */
  conversationsError?: string | null;
  /** Callback when a conversation is selected */
  onSelectConversation?: (conversationId: string) => void;
  /** Callback to start a fresh conversation */
  onNewConversation?: () => void;
  /** Callback to delete a conversation from history */
  onDeleteConversation?: (conversationId: string) => void;
  /** Retry loading the history list */
  onRetryConversations?: () => void;
  /** Accessible name for the list box */
  label?: string;
}

/** Relative date used in the history list ("Today", "Yesterday", ...) */
export const formatConversationDate = (timestamp: string): string => {
  const date = new Date(timestamp);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  return date.toLocaleDateString();
};

interface Section {
  key: string;
  label: string;
  items: ConversationItem[];
}

/**
 * Conversation history as an accessible list box: roving tabindex with
 * ArrowUp/ArrowDown/Home/End navigation, Enter/Space to open, and a labelled
 * delete action per item. Used by ChatUI (page mode rail + mobile drawer).
 */
export const ConversationList: React.FC<ConversationListProps> = ({
  conversations = [],
  recordConversations = [],
  activeConversationId = null,
  conversationsLoading = false,
  conversationsError = null,
  onSelectConversation,
  onNewConversation,
  onDeleteConversation,
  onRetryConversations,
  label = "Conversations",
}) => {
  const sections = useMemo<Section[]>(() => {
    const result: Section[] = [];
    if (recordConversations.length > 0) {
      result.push({
        key: "record",
        label: "This record",
        items: recordConversations,
      });
    }
    result.push({
      key: "all",
      label: "All conversations",
      items: conversations,
    });
    return result;
  }, [recordConversations, conversations]);

  const flatItems = useMemo(
    () => sections.flatMap((section) => section.items),
    [sections],
  );

  const activeIndex = useMemo(() => {
    const index = flatItems.findIndex(
      (item) => item.id === activeConversationId,
    );
    return index >= 0 ? index : 0;
  }, [flatItems, activeConversationId]);

  const [focusedIndex, setFocusedIndex] = useState(activeIndex);
  const optionRefs = useRef<(HTMLElement | null)[]>([]);

  const focusOption = (index: number): void => {
    const clamped = Math.max(0, Math.min(index, flatItems.length - 1));
    setFocusedIndex(clamped);
    optionRefs.current[clamped]?.focus();
  };

  const handleKeyDown = (event: React.KeyboardEvent): void => {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        focusOption(focusedIndex + 1);
        break;
      case "ArrowUp":
        event.preventDefault();
        focusOption(focusedIndex - 1);
        break;
      case "Home":
        event.preventDefault();
        focusOption(0);
        break;
      case "End":
        event.preventDefault();
        focusOption(flatItems.length - 1);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        {
          const item = flatItems[focusedIndex];
          if (item) onSelectConversation?.(item.id);
        }
        break;
      default:
        break;
    }
  };

  const handleSelect = (id: string): void => {
    const index = flatItems.findIndex((item) => item.id === id);
    if (index >= 0) setFocusedIndex(index);
    onSelectConversation?.(id);
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 1, minWidth: 0 }}>
      {onNewConversation && (
        <Button
          fullWidth
          variant="outlined"
          startIcon={<Icons.AddIcon />}
          onClick={onNewConversation}
        >
          New conversation
        </Button>
      )}

      {conversationsError && (
        <Alert
          severity="error"
          action={
            onRetryConversations && (
              <Button
                color="inherit"
                size="small"
                onClick={onRetryConversations}
              >
                Retry
              </Button>
            )
          }
        >
          Failed to load history: {conversationsError}
        </Alert>
      )}

      {conversationsLoading && (
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <CircularProgress size={16} aria-label="Loading conversations" />
          <Typography variant="caption" color="text.secondary">
            Loading conversations…
          </Typography>
        </Box>
      )}

      {!conversationsLoading &&
        flatItems.length === 0 &&
        !conversationsError && (
          <Typography variant="body2" color="text.secondary">
            No conversations yet
          </Typography>
        )}

      <List
        role="listbox"
        aria-label={label}
        onKeyDown={handleKeyDown}
        sx={{ minWidth: 0 }}
      >
        {sections.map((section) => (
          <Box
            component="li"
            role="group"
            aria-labelledby={`conversation-section-${section.key}`}
            key={section.key}
            sx={{ listStyle: "none" }}
          >
            <ListSubheader
              component="div"
              id={`conversation-section-${section.key}`}
            >
              {section.label}
            </ListSubheader>
            {section.items.map((conversation) => {
              const index = flatItems.indexOf(conversation);
              const selected = conversation.id === activeConversationId;
              return (
                <ListItemButton
                  key={conversation.id}
                  role="option"
                  ref={(el: HTMLElement | null) => {
                    optionRefs.current[index] = el;
                  }}
                  aria-selected={selected}
                  tabIndex={index === focusedIndex ? 0 : -1}
                  onClick={() => handleSelect(conversation.id)}
                  onFocus={() => setFocusedIndex(index)}
                  selected={selected}
                  sx={{ borderRadius: 1 }}
                >
                  <ListItemText
                    primary={conversation.title || "Untitled"}
                    secondary={`${formatConversationDate(conversation.updatedAt)}${conversation.modified ? " · edited by AI" : ""}`}
                    primaryTypographyProps={{ noWrap: true }}
                    secondaryTypographyProps={{ noWrap: true }}
                  />
                  {onDeleteConversation && (
                    <IconButton
                      size="small"
                      aria-label={`Delete conversation ${conversation.title || "Untitled"}`}
                      title="Delete conversation"
                      onClick={(event) => {
                        event.stopPropagation();
                        onDeleteConversation(conversation.id);
                      }}
                    >
                      <Icons.DeleteIcon fontSize="small" />
                    </IconButton>
                  )}
                </ListItemButton>
              );
            })}
          </Box>
        ))}
      </List>
    </Box>
  );
};
