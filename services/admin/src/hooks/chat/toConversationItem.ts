import { type ChatConversation } from "@liexp/io/lib/http/Chat.js";

export const toConversationItem =
  (recordId?: string) => (conv: ChatConversation) => {
    const first = conv.messages.find((m) => m.role === "user")?.content;
    return {
      id: conv.id,
      title: !first
        ? "Untitled"
        : first.length > 40
          ? `${first.substring(0, 40)}...`
          : first,
      updatedAt: conv.updated_at,
      modified:
        !!recordId &&
        (conv.resources ?? []).some(
          (r) => r.recordId === recordId && r.relation === "modified",
        ),
    };
  };
