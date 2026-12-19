import { getAuthFromLocalStorage } from "@liexp/ui/lib/client/api.js";

/** Compact a conversation: summarize it and start a fresh thread. */
export const callCompactApi = async (
  conversationId: string,
  baseUrl: string,
): Promise<{ new_conversation_id: string; summary: string }> => {
  const authToken = getAuthFromLocalStorage();
  const headers: HeadersInit = { "Content-Type": "application/json" };
  if (authToken) headers.Authorization = authToken;

  const response = await fetch(`${baseUrl}/api/proxy/agent/chat/compact`, {
    method: "POST",
    headers,
    body: JSON.stringify({ conversation_id: conversationId }),
  });

  if (!response.ok) throw new Error(`Compact failed: ${response.status}`);

  const json = await response.json();
  return json.data as { new_conversation_id: string; summary: string };
};
