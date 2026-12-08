import { describe, expect, it } from "vitest";
import { getFlowEdgeId } from "./EventsFlowGraph.js";

describe("getFlowEdgeId", () => {
  const link = { source: "a", target: "b", sourceType: "actors" };

  it("is unique for edges sharing a source", () => {
    const ids = [
      getFlowEdgeId("actor", link),
      getFlowEdgeId("actor", { ...link, target: "c" }),
      getFlowEdgeId("actor", { ...link, sourceType: "groups" }),
    ];
    expect(new Set(ids).size).toBe(3);
  });

  it("differs across link kinds", () => {
    expect(getFlowEdgeId("actor", link)).not.toBe(getFlowEdgeId("group", link));
  });
});
