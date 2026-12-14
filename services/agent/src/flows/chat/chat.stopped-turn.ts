import {
  AIMessage,
  type BaseMessage,
  ToolMessage,
} from "@langchain/core/messages";
import { type createAgent } from "langchain";

const STOPPED = "Stopped by the user before the reply finished.";

/**
 * A cancelled run leaves the thread on an unanswered question, possibly with
 * tool calls that have no result. Close it, or the next turn answers the
 * stopped request too.
 */
export const closeStoppedTurn = async (
  agent: Pick<ReturnType<typeof createAgent>, "graph">,
  threadId: string,
): Promise<void> => {
  const config = { configurable: { thread_id: threadId } };
  const state = await agent.graph.getState(config);
  const messages =
    (state.values as { messages?: BaseMessage[] }).messages ?? [];
  if (messages.length === 0) return;

  const answered = new Set(
    messages.flatMap((m) =>
      ToolMessage.isInstance(m) ? [m.tool_call_id] : [],
    ),
  );
  const pending = (
    messages.findLast((m) => AIMessage.isInstance(m))?.tool_calls ?? []
  ).flatMap(({ id }) => (id && !answered.has(id) ? [id] : []));

  await agent.graph.updateState(
    config,
    {
      messages: [
        ...pending.map(
          (id) => new ToolMessage({ content: STOPPED, tool_call_id: id }),
        ),
        new AIMessage(STOPPED),
      ],
    },
    // written as the model's own reply, so the graph has nothing left to run
    "model_request",
  );
};
