import type React from "react";
import { useState } from "react";
import {
  Box,
  CardHeader,
  IconButton,
  Typography,
  Icons,
  Menu,
  MenuItem,
  ListItemText,
  ListSubheader,
  Divider,
} from "../mui/index.js";

interface ConversationItem {
  id: string;
  title: string;
  updatedAt: string;
  /** The agent created/edited the record in this conversation */
  modified?: boolean;
}

interface ChatHeaderProps {
  title: string;
  isFullSize: boolean;
  onToggle: () => void;
  onToggleFullSize?: () => void;
  onCompact?: () => void;
  isCompacting?: boolean;
  /** Extra content rendered next to the title (e.g. the tools panel) */
  headerExtra?: React.ReactNode;
  conversations?: ConversationItem[];
  onSelectConversation?: (conversationId: string) => void;
  activeConversationId?: string | null;
  onNewConversation?: () => void;
  onDeleteConversation?: (conversationId: string) => void;
  /** Conversations linked to the record the user is currently on */
  recordConversations?: ConversationItem[];
  conversationsLoading?: boolean;
  conversationsError?: string | null;
  onRetryConversations?: () => void;
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({
  title,
  isFullSize,
  onToggle,
  onToggleFullSize,
  onCompact,
  isCompacting,
  headerExtra,
  conversations = [],
  onSelectConversation,
  activeConversationId,
  onNewConversation,
  onDeleteConversation,
  recordConversations = [],
  conversationsLoading = false,
  conversationsError = null,
  onRetryConversations,
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleOpenMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const handleSelectConversation = (id: string) => {
    handleCloseMenu();
    onSelectConversation?.(id);
  };

  const renderItem = (section: string) => (conv: ConversationItem) => (
    <MenuItem
      key={`${section}-${conv.id}`}
      selected={conv.id === activeConversationId}
      onClick={() => handleSelectConversation(conv.id)}
    >
      <ListItemText
        primary={conv.title || "Untitled"}
        secondary={`${formatDate(conv.updatedAt)}${conv.modified ? " · edited by AI" : ""}`}
        primaryTypographyProps={{ noWrap: true }}
        secondaryTypographyProps={{ noWrap: true }}
      />
      {onDeleteConversation && (
        <IconButton
          size="small"
          title="Delete conversation"
          aria-label={`Delete conversation: ${conv.title || "Untitled"}`}
          onClick={(e) => {
            e.stopPropagation();
            onDeleteConversation(conv.id);
          }}
        >
          <Icons.DeleteIcon fontSize="small" />
        </IconButton>
      )}
    </MenuItem>
  );

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    if (days === 0) return "Today";
    if (days === 1) return "Yesterday";
    if (days < 7) return `${days} days ago`;
    return date.toLocaleDateString();
  };

  return (
    <CardHeader
      title={
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography variant="h6" component="div">
            {title}
          </Typography>
          {headerExtra}
          {onNewConversation && (
            <IconButton
              size="small"
              color="inherit"
              onClick={onNewConversation}
              title="New conversation"
              aria-label="New conversation"
            >
              <Icons.AddIcon />
            </IconButton>
          )}
          {onSelectConversation && (
            <>
              <IconButton
                size="small"
                color="inherit"
                onClick={handleOpenMenu}
                title={
                  conversationsError
                    ? `History unavailable: ${conversationsError}`
                    : "History"
                }
                aria-label={
                  conversationsError
                    ? `History unavailable: ${conversationsError}`
                    : "History"
                }
                sx={{ ml: 1 }}
              >
                <Icons.HistoryIcon
                  color={conversationsError ? "error" : "inherit"}
                />
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleCloseMenu}
                PaperProps={{
                  sx: { maxHeight: 300, width: 250 },
                }}
              >
                {conversationsError && (
                  <MenuItem
                    onClick={() => {
                      handleCloseMenu();
                      onRetryConversations?.();
                    }}
                  >
                    <ListItemText
                      primary="Failed to load history"
                      secondary={`${conversationsError} — click to retry`}
                    />
                  </MenuItem>
                )}
                {!conversationsError && conversations.length === 0 && (
                  <MenuItem disabled>
                    <ListItemText
                      primary={
                        conversationsLoading
                          ? "Loading..."
                          : "No conversations yet"
                      }
                    />
                  </MenuItem>
                )}
                {recordConversations.length > 0 && [
                  <ListSubheader key="record-header">
                    This record
                  </ListSubheader>,
                  ...recordConversations.map(renderItem("record")),
                  <Divider key="record-divider" />,
                  <ListSubheader key="all-header">
                    All conversations
                  </ListSubheader>,
                ]}
                {conversations.map(renderItem("all"))}
              </Menu>
            </>
          )}
        </Box>
      }
      action={
        <Box sx={{ display: "flex", gap: 0.5 }}>
          {onCompact && (
            <IconButton
              color="inherit"
              onClick={onCompact}
              disabled={isCompacting}
              title="Compact conversation (summarize and start fresh thread)"
              aria-label="Compact conversation (summarize and start fresh thread)"
            >
              <Icons.Compress />
            </IconButton>
          )}
          {onToggleFullSize && (
            <IconButton
              color="inherit"
              onClick={onToggleFullSize}
              title={isFullSize ? "Minimize" : "Maximize"}
              aria-label={isFullSize ? "Minimize" : "Maximize"}
            >
              {isFullSize ? (
                <Icons.OpenInFull sx={{ transform: "rotate(180deg)" }} />
              ) : (
                <Icons.OpenInFull />
              )}
            </IconButton>
          )}
          <IconButton
            color="inherit"
            onClick={onToggle}
            title="Close"
            aria-label="Close chat"
          >
            <Icons.Close />
          </IconButton>
        </Box>
      }
      sx={{
        backgroundColor: (theme) => theme.palette.primary.main,
        color: (theme) => theme.palette.primary.contrastText,
        "& .MuiCardHeader-action": {
          color: "inherit",
        },
      }}
    />
  );
};
