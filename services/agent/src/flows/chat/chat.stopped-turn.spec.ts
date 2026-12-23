import { AIMessage, HumanMessage } from "@langchain/core/messages";
import { MemorySaver } from "@langchain/langgraph";
import { createAgent, fakeModel, tool } from "langchain";
import { describe, expect, test } from "vitest";
import { z } from "zod";
import { closeStoppedTurn } from "./chat.stopped-turn.js";

const thread = { configurable: { thread_id: "t" } };

describe("closeStoppedTurn", () => {
  test("answers a turn stopped during a tool call", async () => {
    const controller = new AbortController();
    const slow = tool(
      async () => {
        controller.abort();
        await new Promise((r) => setTimeout(r, 10));
        return "late";
      },
      { name: "slow", description: "slow", schema: z.object({}) },
    );
    const agent = createAgent({
      model: fakeModel()
        .respondWithTools([{ name: "slow", args: {}, id: "c1" }])
        .respond(new AIMessage("next")),
      tools: [slow],
      checkpointer: new MemorySaver(),
    });

    await expect(
      agent.invoke(
        { messages: [new HumanMessage("first")] },
        { ...thread, signal: controller.signal },
      ),
    ).rejects.toThrow();

    await closeStoppedTurn(agent, "t");

    const result = await agent.invoke(
      { messages: [new HumanMessage("second")] },
      thread,
    );
    expect(result.messages.map((m) => m.type)).toEqual([
      "human",
      "ai",
      "tool",
      "ai",
      "human",
      "ai",
    ]);
  });

  test("leaves an empty thread alone", async () => {
    const agent = createAgent({
      model: fakeModel(),
      tools: [],
      checkpointer: new MemorySaver(),
    });

    await closeStoppedTurn(agent, "t");

    const state = await agent.graph.getState(thread);
    expect(state.values).toEqual({});
  });

  test("writes the given stop message as the closing assistant message", async () => {
    const agent = createAgent({
      model: fakeModel().respond(new AIMessage("answer")),
      tools: [],
      checkpointer: new MemorySaver(),
    });

    await agent.invoke({ messages: [new HumanMessage("first")] }, thread);
    await closeStoppedTurn(agent, "t", "The tool-loop guard stopped the run.");

    const state = await agent.graph.getState(thread);
    const messages = (state.values as { messages: AIMessage[] }).messages;
    expect(messages.at(-1)?.content).toBe(
      "The tool-loop guard stopped the run.",
    );
  });
});
