import { AIMessage, HumanMessage, ToolMessage } from "langchain";
import { describe, expect, it } from "vitest";
import { repairDanglingToolCalls } from "./repairToolCalls.js";

const call = (id: string) => ({ id, name: "find_actors", args: {} });

describe("repairDanglingToolCalls", () => {
  it("answers unanswered tool calls right after the message that made them", () => {
    const messages = [
      new HumanMessage("hi"),
      new AIMessage({ content: "", tool_calls: [call("c1")] }),
      new HumanMessage("continue"),
    ];

    const repaired = repairDanglingToolCalls(messages);

    expect(repaired.map((m) => m.type)).toEqual([
      "human",
      "ai",
      "tool",
      "human",
    ]);
    expect((repaired[2] as ToolMessage).tool_call_id).toBe("c1");
  });

  it("leaves a complete history untouched", () => {
    const messages = [
      new AIMessage({ content: "", tool_calls: [call("c1")] }),
      new ToolMessage({ tool_call_id: "c1", content: "ok" }),
    ];

    expect(repairDanglingToolCalls(messages)).toEqual(messages);
  });
});
