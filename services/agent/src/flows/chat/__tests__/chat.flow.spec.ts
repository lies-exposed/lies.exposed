import { pipe } from "@liexp/core/lib/fp/index.js";
import { GetLogger } from "@liexp/core/lib/logger/Logger.js";
import * as O from "fp-ts/lib/Option.js";
import * as TE from "fp-ts/lib/TaskEither.js";
import { AIMessage } from "langchain";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { createFakeDb } from "../../../../test/fakeDb.js";
import { type AgentContext } from "../../../context/context.type.js";
import { buildEnhancedMessage } from "../chat.agent.js";
import {
  deleteChatConversation,
  getChatConversation,
  listChatConversations,
  sendChatMessage,
} from "../chat.flow.js";
import { sendChatMessageStream } from "../chat.stream.flow.js";
import {
  describeModelEnd,
  isSupervisorEvent,
  processStreamEvent,
  totalTokens,
} from "../chat.stream.js";
import {
  emptyThinkState,
  parseThinkContent,
  trailingPartialTag,
} from "../chat.think.js";
import {
  initialWrapUpState,
  nudgeStepThreshold,
  observeWrapUp,
  WRAP_UP_FRACTION,
  WRAP_UP_HINT_MESSAGE,
} from "../chat.tool-loop.js";

vi.mock("@liexp/backend/lib/providers/sentry.provider.js", () => ({
  Sentry: { isInitialized: vi.fn(), captureException: vi.fn() },
  initSentry: vi.fn(),
}));

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Build a minimal on_chat_model_stream event. */
const chatModelEvent = (
  content: string,
  opts: {
    supervisorNode?: boolean;
    usageMeta?: { input_tokens: number; output_tokens: number };
  } = {},
) => ({
  event: "on_chat_model_stream" as const,
  run_id: "run-chat",
  name: "ChatOpenAI",
  data: {
    chunk: {
      content,
      ...(opts.usageMeta ? { usage_metadata: opts.usageMeta } : {}),
    },
  },
  metadata: opts.supervisorNode
    ? { langgraph_node: "supervisor" }
    : { langgraph_node: "platform" },
});

/** Build a minimal on_tool_start event. */
const toolStartEvent = (
  name: string,
  input: Record<string, unknown>,
  runId = "run-tool-1",
) => ({
  event: "on_tool_start" as const,
  run_id: runId,
  name,
  data: { input },
  metadata: {},
});

/** Build a minimal on_tool_end event. */
const toolEndEvent = (name: string, output: unknown, runId = "run-tool-1") => ({
  event: "on_tool_end" as const,
  run_id: runId,
  name,
  data: { output },
  metadata: {},
});

/** Create an async generator from an array of events. */
function* asyncEvents<T>(items: T[]): Generator<T> {
  for (const item of items) yield item;
}

// ---------------------------------------------------------------------------
// Mock context
// ---------------------------------------------------------------------------

const createMockContext = (overrides?: Partial<AgentContext>): AgentContext => {
  const logger = GetLogger("test-chat-flow");

  return {
    env: {} as unknown,
    logger,
    jwt: {} as unknown,
    http: {} as unknown,
    puppeteer: {} as unknown,
    langchain: {} as unknown,
    agentFactory: vi.fn().mockReturnValue(
      TE.right({
        invoke: vi.fn().mockResolvedValue({
          messages: [{ id: "msg-factory", content: "Factory response" }],
        }),
        streamEvents: vi
          .fn()
          .mockImplementation(() =>
            asyncEvents([chatModelEvent("Factory stream response")]),
          ),
      }),
    ),
    fs: {} as unknown,
    db: createFakeDb() as unknown,
    ...overrides,
  };
};

/** recordTurn persists fire-and-forget; let the microtask queue drain. */
const flushPersistence = () => new Promise((r) => setTimeout(r, 0));

// ---------------------------------------------------------------------------
// Pure function unit tests
// ---------------------------------------------------------------------------

describe("buildEnhancedMessage", () => {
  test("returns message unchanged when no resource_context", () => {
    expect(buildEnhancedMessage("hello")).toBe("hello");
  });

  test("appends context block with resource and recordId", () => {
    const result = buildEnhancedMessage("edit this", {
      resource: "actors",
      recordId: "actor-1",
      action: "edit",
    });
    expect(result).toContain("edit this");
    expect(result).toContain("edit actors");
    expect(result).toContain("actor-1");
  });

  test("defaults action to 'viewing' when not provided", () => {
    const result = buildEnhancedMessage("view this", {
      resource: "events",
      recordId: null,
    });
    expect(result).toContain("viewing events");
  });

  test("omits id part when recordId is null", () => {
    const result = buildEnhancedMessage("browse", {
      resource: "groups",
      action: "listing",
      recordId: null,
    });
    expect(result).not.toContain("with ID");
  });
});

describe("trailingPartialTag", () => {
  test("returns 0 for text with no partial <think> suffix", () => {
    expect(trailingPartialTag("hello world")).toBe(0);
  });

  test("returns 1 for text ending with '<'", () => {
    expect(trailingPartialTag("hello<")).toBe(1);
  });

  test("returns 6 for text ending with '<think'", () => {
    expect(trailingPartialTag("hello<think")).toBe(6);
  });

  test("returns 0 for complete <think> tag (no partial)", () => {
    // A complete tag is not a partial — no buffering needed
    expect(trailingPartialTag("hello<think>")).toBe(0);
  });
});

describe("isSupervisorEvent", () => {
  test("returns true when langgraph_node is supervisor", () => {
    expect(
      isSupervisorEvent({ metadata: { langgraph_node: "supervisor" } }),
    ).toBe(true);
  });

  test("returns false for other nodes", () => {
    expect(
      isSupervisorEvent({ metadata: { langgraph_node: "platform" } }),
    ).toBe(false);
  });

  test("returns false when metadata is absent", () => {
    expect(isSupervisorEvent({})).toBe(false);
  });
});

describe("parseThinkContent", () => {
  const id = "msg-1";

  test("emits a regular content_delta for plain text", () => {
    const [events, state] = parseThinkContent("hello", emptyThinkState(), id);
    expect(events).toHaveLength(1);
    expect(events[0]).toMatchObject({
      type: "content_delta",
      content: "hello",
      message_id: id,
    });
    expect((events[0] as { thinking?: unknown }).thinking).toBeUndefined();
    expect(state.inside).toBe(false);
  });

  test("splits text at <think> into regular + thinking deltas", () => {
    const [events] = parseThinkContent(
      "before<think>thought</think>after",
      emptyThinkState(),
      id,
    );
    const regular = events.filter((e) => !e.thinking);
    const thinking = events.filter((e) => e.thinking);
    expect(regular.map((e) => e.content).join("")).toContain("before");
    expect(regular.map((e) => e.content).join("")).toContain("after");
    expect(thinking.map((e) => e.content).join("")).toContain("thought");
  });

  test("buffers content when inside think block spans chunks", () => {
    const [, midState] = parseThinkContent(
      "<think>first",
      emptyThinkState(),
      id,
    );
    expect(midState.inside).toBe(true);

    const [events, finalState] = parseThinkContent(
      " second</think>end",
      midState,
      id,
    );
    const thinking = events.filter((e) => e.thinking);
    const regular = events.filter((e) => !e.thinking);
    expect(thinking.map((e) => e.content).join("")).toContain("first second");
    expect(regular.some((e) => e.content === "end")).toBe(true);
    expect(finalState.inside).toBe(false);
  });

  test("buffers partial <think> tag at chunk boundary", () => {
    const [events1, state1] = parseThinkContent(
      "prefix<thi",
      emptyThinkState(),
      id,
    );
    // "prefix" should be emitted, "<thi" buffered
    expect(events1.some((e) => e.content === "prefix")).toBe(true);
    expect(state1.buffer).toContain("<thi");

    const [events2] = parseThinkContent(
      "nk>thinking</think>suffix",
      state1,
      id,
    );
    const thinking = events2.filter((e) => e.thinking);
    const regular = events2.filter((e) => !e.thinking);
    expect(thinking.some((e) => e.content === "thinking")).toBe(true);
    expect(regular.some((e) => e.content === "suffix")).toBe(true);
  });
});

describe("processStreamEvent", () => {
  const state = () => ({
    contentAccumulator: "",
    reasoningAccumulator: "",
    tokens: { promptTokens: 0, completionTokens: 0 },
    completedTokens: { promptTokens: 0, completionTokens: 0 },
    think: emptyThinkState(),
    sawStreamDelta: false,
  });

  test("reasoning-only chunk is emitted as a thinking delta, not content", () => {
    const event = {
      ...chatModelEvent(""),
      data: { chunk: { content: "", reasoning: "pondering" } },
    };
    const [events, nextState] = processStreamEvent(event, state(), "msg-1");
    expect(events).toHaveLength(1);
    expect(events[0].thinking).toBe(true);
    expect(events[0].content).toBe("pondering");
    expect(nextState.contentAccumulator).toBe("");
    expect(nextState.reasoningAccumulator).toBe("pondering");
  });

  test("on_chat_model_end commits usage so successive model calls add up", () => {
    const end = (input_tokens: number, output_tokens: number) => ({
      event: "on_chat_model_end",
      run_id: "r",
      data: {
        output: {
          content: "",
          usage_metadata: { input_tokens, output_tokens },
        },
      },
      metadata: {},
    });
    const [, s1] = processStreamEvent(end(10, 5), state(), "m");
    const [, s2] = processStreamEvent(end(20, 7), s1, "m");
    expect(totalTokens(s2)).toEqual({ promptTokens: 30, completionTokens: 12 });
  });

  test("on_chat_model_stream emits content_delta for string content", () => {
    const event = chatModelEvent("hello");
    const [events, nextState] = processStreamEvent(event, state(), "msg-1");
    expect(events).toHaveLength(1);
    expect(events[0].type).toBe("content_delta");
    expect(events[0].content).toBe("hello");
    expect(nextState.contentAccumulator).toBe("hello");
  });

  test("on_chat_model_stream skips supervisor events", () => {
    const event = chatModelEvent("platform", { supervisorNode: true });
    const [events] = processStreamEvent(event, state(), "msg-1");
    expect(events).toHaveLength(0);
  });

  test("on_chat_model_stream accumulates token usage", () => {
    const event = chatModelEvent("hi", {
      usageMeta: { input_tokens: 10, output_tokens: 5 },
    });
    const [, nextState] = processStreamEvent(event, state(), "msg-1");
    expect(nextState.tokens.promptTokens).toBe(10);
    expect(nextState.tokens.completionTokens).toBe(5);
  });

  test("on_chat_model_stream ignores empty string content", () => {
    const event = chatModelEvent("");
    const [events] = processStreamEvent(event, state(), "msg-1");
    expect(events).toHaveLength(0);
  });

  test("on_tool_start emits tool_call_start with serialized input", () => {
    const event = toolStartEvent("find_actors", {
      fullName: "Test Actor",
    });
    const [events] = processStreamEvent(event, state(), "msg-1");
    expect(events).toHaveLength(1);
    expect(events[0].type).toBe("tool_call_start");
    expect(events[0].tool_call?.name).toBe("find_actors");
    expect(events[0].tool_call?.id).toBe("run-tool-1");
    expect(events[0].tool_call?.arguments).toContain("Test Actor");
  });

  test("on_tool_end emits tool_call_end with string output", () => {
    const event = toolEndEvent("find_actors", "actor results here");
    const [events] = processStreamEvent(event, state(), "msg-1");
    expect(events).toHaveLength(1);
    expect(events[0].type).toBe("tool_call_end");
    expect(events[0].tool_call?.result).toBe("actor results here");
  });

  test("on_tool_end serializes non-string output", () => {
    const event = toolEndEvent("find_actors", [{ id: "1", name: "Actor A" }]);
    const [events] = processStreamEvent(event, state(), "msg-1");
    expect(typeof events[0].tool_call?.result).toBe("string");
    expect(events[0].tool_call?.result).toContain("Actor A");
  });

  test("unknown events produce no output", () => {
    const event = {
      event: "on_chain_start",
      run_id: "r",
      name: "foo",
      data: {},
      metadata: {},
    };
    const [events] = processStreamEvent(event, state(), "msg-1");
    expect(events).toHaveLength(0);
  });
});

// ---------------------------------------------------------------------------
// Wrap-up nudge (HOM-1780)
// ---------------------------------------------------------------------------

describe("wrap-up nudge", () => {
  test("nudgeStepThreshold: 80% of the budget with a floor of 2", () => {
    expect(WRAP_UP_FRACTION).toBe(0.8);
    expect(nudgeStepThreshold(50)).toBe(40);
    expect(nudgeStepThreshold(10)).toBe(8);
    expect(nudgeStepThreshold(2)).toBe(2);
    expect(nudgeStepThreshold(1)).toBe(2);
  });

  test("observeWrapUp: fires once at the threshold using langgraph_step metadata", () => {
    const stepEvent = (step: number) => ({
      event: "on_chat_model_end",
      metadata: { langgraph_step: step },
    });
    const [s1, due1] = observeWrapUp(initialWrapUpState(), stepEvent(5), 8);
    expect(due1).toBe(false);
    expect(s1.steps).toBe(5);
    const [s2, due2] = observeWrapUp(s1, stepEvent(8), 8);
    expect(due2).toBe(true);
    const [, due3] = observeWrapUp({ ...s2, nudged: true }, stepEvent(12), 8);
    expect(due3).toBe(false);
  });

  test("observeWrapUp: falls back to counting model calls without step metadata", () => {
    const modelEnd = { event: "on_chat_model_end" };
    let state = initialWrapUpState();
    let due = false;
    const events = [
      { event: "on_tool_start" },
      modelEnd,
      modelEnd,
      modelEnd,
      modelEnd,
    ];
    for (const e of events) {
      [state, due] = observeWrapUp(state, e, 8);
    }
    expect(due).toBe(true);
    expect(state.steps).toBe(8);
  });
});

// ---------------------------------------------------------------------------
// Integration tests via sendChatMessage / sendChatMessageStream
// ---------------------------------------------------------------------------

describe("chat.flow", () => {
  let ctx: AgentContext;

  beforeEach(() => {
    ctx = createMockContext();
    vi.clearAllMocks();
  });

  // -------------------------------------------------------------------------
  // sendChatMessage
  // -------------------------------------------------------------------------

  describe("sendChatMessage", () => {
    test("creates a new conversation UUID when conversation_id is null", async () => {
      const result = await pipe(
        sendChatMessage({ message: "Hello", conversation_id: null })(ctx),
      )();

      expect(result._tag).toBe("Right");
      if (result._tag === "Right") {
        expect(result.right.conversationId).toHaveLength(36);
        expect(result.right.message.role).toBe("assistant");
        expect(result.right.message.content).toBe("Factory response");
      }
    });

    test("preserves provided conversation_id", async () => {
      const result = await pipe(
        sendChatMessage({ message: "Continue", conversation_id: "conv-abc" })(
          ctx,
        ),
      )();

      expect(result._tag).toBe("Right");
      if (result._tag === "Right") {
        expect(result.right.conversationId).toBe("conv-abc");
      }
    });

    test("calls invoke with the agent as receiver", async () => {
      // Like langchain's ReactAgent, invoke depends on private members, which
      // a plain vi.fn() mock cannot catch.
      class PrivateStateAgent {
        #content = "Private response";
        invoke() {
          return Promise.resolve({
            messages: [{ id: "msg-private", content: this.#content }],
          });
        }
      }
      ctx = createMockContext({
        agentFactory: vi
          .fn()
          .mockReturnValue(TE.right(new PrivateStateAgent())),
      });

      const result = await pipe(
        sendChatMessage({ message: "test", conversation_id: null })(ctx),
      )();

      expect(result._tag).toBe("Right");
      if (result._tag === "Right") {
        expect(result.right.message.content).toBe("Private response");
      }
    });

    test("returns Left when agent invoke fails", async () => {
      ctx = createMockContext({
        agentFactory: vi.fn().mockReturnValue(
          TE.right({
            invoke: vi.fn().mockRejectedValue(new Error("Agent error")),
            streamEvents: vi.fn(),
          }),
        ),
      });

      const result = await pipe(
        sendChatMessage({ message: "test", conversation_id: null })(ctx),
      )();
      expect(result._tag).toBe("Left");
    });

    test("stores user + assistant message in conversation", async () => {
      const sendResult = await pipe(
        sendChatMessage({
          message: "First message",
          conversation_id: null,
          userId: "u1",
        })(ctx),
      )();

      expect(sendResult._tag).toBe("Right");
      if (sendResult._tag === "Right") {
        await flushPersistence();
        const convResult = await pipe(
          getChatConversation("u1", sendResult.right.conversationId)(ctx),
        )();
        expect(convResult._tag).toBe("Right");
        if (convResult._tag === "Right" && O.isSome(convResult.right)) {
          const { messages } = convResult.right.value;
          expect(messages).toHaveLength(2);
          expect(messages[0].role).toBe("user");
          expect(messages[0].content).toBe("First message");
          expect(messages[1].role).toBe("assistant");
        } else {
          throw new Error("conversation not persisted");
        }
      }
    });

    test("includes usedProvider when aiConfig is provided", async () => {
      ctx = createMockContext({
        agentFactory: vi.fn().mockReturnValue(
          TE.right({
            invoke: vi.fn().mockResolvedValue({
              messages: [{ id: "msg-456", content: "AI response" }],
            }),
            streamEvents: vi.fn(),
          }),
        ),
      });

      const result = await pipe(
        sendChatMessage({
          message: "Hello",
          conversation_id: null,
          aiConfig: { provider: "openai", model: "gpt-4o" },
        })(ctx),
      )();

      expect(result._tag).toBe("Right");
      if (result._tag === "Right") {
        expect(result.right.usedProvider?.provider).toBe("openai");
        expect(result.right.usedProvider?.model).toBe("gpt-4o");
      }
    });

    test("defaults model to the configured LOCALAI_MODEL when aiConfig.model is missing", async () => {
      ctx = createMockContext({
        env: { LOCALAI_MODEL: "rhino-coder" } as unknown as AgentContext["env"],
        agentFactory: vi.fn().mockReturnValue(
          TE.right({
            invoke: vi
              .fn()
              .mockResolvedValue({ messages: [{ id: "m", content: "ok" }] }),
            streamEvents: vi.fn(),
          }),
        ),
      });

      const result = await pipe(
        sendChatMessage({
          message: "test",
          conversation_id: null,
          aiConfig: { provider: "openai" } as Record<string, unknown>,
        })(ctx),
      )();

      expect(result._tag).toBe("Right");
      if (result._tag === "Right") {
        expect(result.right.usedProvider?.model).toBe("rhino-coder");
      }
    });

    test("retries and succeeds when agent.invoke hits the empty-choices crash", async () => {
      const emptyChoicesError = new TypeError(
        "Cannot read properties of undefined (reading 'message')",
      );
      const invoke = vi
        .fn()
        .mockRejectedValueOnce(emptyChoicesError)
        .mockRejectedValueOnce(emptyChoicesError)
        .mockResolvedValueOnce({
          messages: [{ id: "msg-retry", content: "Recovered response" }],
        });
      ctx = createMockContext({
        agentFactory: vi
          .fn()
          .mockReturnValue(TE.right({ invoke, streamEvents: vi.fn() })),
      });

      const result = await pipe(
        sendChatMessage({ message: "test", conversation_id: null })(ctx),
      )();

      expect(invoke).toHaveBeenCalledTimes(3);
      expect(result._tag).toBe("Right");
      if (result._tag === "Right") {
        expect(result.right.message.content).toBe("Recovered response");
      }
    });

    test("retries when the error is re-wrapped and no longer instanceof TypeError", async () => {
      // langgraph's _runWithRetry/PregelRunner layers between the crash site
      // and agent.invoke() can re-wrap the original TypeError, dropping the
      // exact class while preserving the message — reproduces the prod case
      // where matching on `instanceof TypeError` silently stopped retrying.
      class WrappedError extends Error {}
      const wrapped = new WrappedError(
        "Cannot read properties of undefined (reading 'message')",
      );
      const invoke = vi
        .fn()
        .mockRejectedValueOnce(wrapped)
        .mockResolvedValueOnce({
          messages: [{ id: "msg-retry-2", content: "Recovered response 2" }],
        });
      ctx = createMockContext({
        agentFactory: vi
          .fn()
          .mockReturnValue(TE.right({ invoke, streamEvents: vi.fn() })),
      });

      const result = await pipe(
        sendChatMessage({ message: "test", conversation_id: null })(ctx),
      )();

      expect(invoke).toHaveBeenCalledTimes(2);
      expect(result._tag).toBe("Right");
      if (result._tag === "Right") {
        expect(result.right.message.content).toBe("Recovered response 2");
      }
    });

    test("gives up after exhausting retries on the empty-choices crash", async () => {
      const emptyChoicesError = new TypeError(
        "Cannot read properties of undefined (reading 'message')",
      );
      const invoke = vi.fn().mockRejectedValue(emptyChoicesError);
      ctx = createMockContext({
        agentFactory: vi
          .fn()
          .mockReturnValue(TE.right({ invoke, streamEvents: vi.fn() })),
      });

      const result = await pipe(
        sendChatMessage({ message: "test", conversation_id: null })(ctx),
      )();

      expect(invoke).toHaveBeenCalledTimes(3);
      expect(result._tag).toBe("Left");
    });

    test("does not retry other errors from agent.invoke", async () => {
      const invoke = vi.fn().mockRejectedValue(new Error("Agent error"));
      ctx = createMockContext({
        agentFactory: vi
          .fn()
          .mockReturnValue(TE.right({ invoke, streamEvents: vi.fn() })),
      });

      const result = await pipe(
        sendChatMessage({ message: "test", conversation_id: null })(ctx),
      )();

      expect(invoke).toHaveBeenCalledTimes(1);
      expect(result._tag).toBe("Left");
    });
  });

  // -------------------------------------------------------------------------
  // getChatConversation / listChatConversations / deleteChatConversation
  // -------------------------------------------------------------------------

  describe("conversation persistence", () => {
    const send = async (message: string, userId: string, id?: string) => {
      const r = await pipe(
        sendChatMessage({
          message,
          conversation_id: id ?? null,
          userId,
        })(ctx),
      )();
      if (r._tag === "Left") throw new Error("send failed");
      await flushPersistence();
      return r.right.conversationId;
    };

    test("get returns none for unknown conversation", async () => {
      const result = await getChatConversation("u1", "nonexistent")(ctx)();
      expect(result).toEqual({ _tag: "Right", right: O.none });
    });

    test("appends later turns to the same conversation", async () => {
      const id = await send("one", "u1");
      await send("two", "u1", id);
      const got = await getChatConversation("u1", id)(ctx)();
      if (got._tag !== "Right" || O.isNone(got.right)) throw new Error("none");
      expect(got.right.value.messages).toHaveLength(4);
    });

    test("conversations are scoped to their owner", async () => {
      const id = await send("private", "u1");

      const other = await getChatConversation("u2", id)(ctx)();
      expect(other).toEqual({ _tag: "Right", right: O.none });

      const listOther = await listChatConversations("u2", {})(ctx)();
      if (listOther._tag !== "Right") throw new Error("list failed");
      expect(listOther.right.total).toBe(0);

      const listOwner = await listChatConversations("u1", {})(ctx)();
      if (listOwner._tag !== "Right") throw new Error("list failed");
      expect(listOwner.right.total).toBe(1);
      expect(listOwner.right.data[0]).toMatchObject({ id });
      expect(listOwner.right.data[0]).toHaveProperty("created_at");
      expect(listOwner.right.data[0]).toHaveProperty("updated_at");

      const delOther = await deleteChatConversation("u2", id)(ctx)();
      expect(delOther).toEqual({ _tag: "Right", right: false });
    });

    test("delete removes the conversation", async () => {
      const id = await send("to delete", "u1");
      const del = await deleteChatConversation("u1", id)(ctx)();
      expect(del).toEqual({ _tag: "Right", right: true });
      const got = await getChatConversation("u1", id)(ctx)();
      expect(got).toEqual({ _tag: "Right", right: O.none });
    });

    test("rehydrates agent thread from stored history after restart", async () => {
      const seed = createFakeDb();
      seed.rows.set("11111111-1111-4111-8111-111111111111", {
        id: "11111111-1111-4111-8111-111111111111",
        userId: "u1",
        createdAt: new Date(),
        updatedAt: new Date(),
        messages: [
          { id: "1", role: "user", content: "my name is Ada", timestamp: "t" },
          { id: "2", role: "assistant", content: "hi Ada", timestamp: "t" },
        ],
      });
      const invoke = vi.fn().mockResolvedValue({
        messages: [{ id: "m", content: "ok" }],
      });
      const rctx = createMockContext({
        db: seed as unknown as AgentContext["db"],
        agentFactory: vi
          .fn()
          .mockReturnValue(TE.right({ invoke, streamEvents: vi.fn() })),
      });

      await sendChatMessage({
        message: "what is my name?",
        conversation_id: "11111111-1111-4111-8111-111111111111",
        userId: "u1",
      })(rctx)();

      const input = invoke.mock.calls[0][0] as { messages: unknown[] };
      expect(input.messages).toHaveLength(3);
      expect(input.messages[0]).toMatchObject({
        type: "human",
        content: "my name is Ada",
      });

      // second turn: thread is warm, no re-injection
      await sendChatMessage({
        message: "and now?",
        conversation_id: "11111111-1111-4111-8111-111111111111",
        userId: "u1",
      })(rctx)();
      const second = invoke.mock.calls[1][0] as { messages: unknown[] };
      expect(second.messages).toHaveLength(1);
    });

    test("keeps a failed blocking turn in history", async () => {
      const id = "11111111-1111-4111-8111-666666666666";
      const fctx = createMockContext({
        agentFactory: vi.fn().mockReturnValue(
          TE.right({
            invoke: vi.fn().mockRejectedValue(new Error("remote down")),
            streamEvents: vi.fn(),
          }),
        ),
      });

      const result = await sendChatMessage({
        message: "hello",
        conversation_id: id,
        userId: "u1",
      })(fctx)();
      await flushPersistence();

      expect(result._tag).toBe("Left");
      const get = await getChatConversation("u1", id)(fctx)();
      const stored =
        get._tag === "Right" && O.isSome(get.right) ? get.right.value : null;
      expect(stored?.messages[1].content).toContain("remote down");
    });

    test("persistence failure does not fail the reply", async () => {
      const bad = createFakeDb();
      bad.save.mockReturnValue(TE.left(new Error("db down")));
      const bctx = createMockContext({
        db: bad as unknown as AgentContext["db"],
      });
      const r = await sendChatMessage({
        message: "hi",
        conversation_id: null,
        userId: "u1",
      })(bctx)();
      expect(r._tag).toBe("Right");
    });
  });

  // -------------------------------------------------------------------------
  // sendChatMessageStream
  // -------------------------------------------------------------------------

  describe("sendChatMessageStream", () => {
    const collect = async (
      ctx: AgentContext,
      msg = "test",
      conversationId: string | null = null,
    ) => {
      const events: unknown[] = [];
      for await (const e of sendChatMessageStream({
        userId: "u1",
        message: msg,
        conversation_id: conversationId,
      })(ctx)) {
        events.push(e);
      }
      return events;
    };

    test("first event is message_start with role assistant", async () => {
      const events = await collect(ctx);
      expect(events[0].type).toBe("message_start");
      expect(events[0].role).toBe("assistant");
      expect(events[0].message_id).toBeDefined();
    });

    test("last event is message_end with content", async () => {
      const events = await collect(ctx);
      const last = events[events.length - 1];
      expect(last.type).toBe("message_end");
      expect(last.message_id).toBeDefined();
      expect(last.content).toBeDefined();
    });

    test("sends the new conversation id and saves a failed turn under it", async () => {
      const addMemory = vi.fn().mockReturnValue(TE.right(undefined));
      ctx = createMockContext({
        memoryClient: {
          addMemory,
          searchMemories: vi.fn().mockReturnValue(TE.right([])),
        },
        agentFactory: vi.fn().mockReturnValue(
          TE.right({
            invoke: vi.fn(),
            streamEvents: vi.fn().mockImplementation(function* () {
              yield chatModelEvent("partial answer");
              throw new Error("remote down");
            }),
          }),
        ),
      });

      const events = (await collect(ctx, "hello")) as {
        type: string;
        conversation_id?: string;
      }[];
      await flushPersistence();

      const id = events[0].conversation_id!;
      expect(id).toBeDefined();
      expect(events.at(-1)).toMatchObject({
        type: "error",
        conversation_id: id,
      });
      const get = await getChatConversation("u1", id)(ctx)();
      const stored =
        get._tag === "Right" && O.isSome(get.right) ? get.right.value : null;
      expect(stored?.messages[1].content).toContain("partial answer");
      expect(stored?.messages[1].content).toContain("remote down");
      expect(addMemory).not.toHaveBeenCalled();
    });

    test("separates the text written before and after a tool call", async () => {
      ctx = createMockContext({
        agentFactory: vi.fn().mockReturnValue(
          TE.right({
            invoke: vi.fn(),
            streamEvents: vi.fn().mockImplementation(function* () {
              yield chatModelEvent("Searching.");
              yield toolStartEvent("find_actors", {});
              yield toolEndEvent("find_actors", "none");
              yield chatModelEvent("Found none.");
            }),
          }),
        ),
      });

      const events = (await collect(ctx)) as { content?: string }[];

      expect(events.at(-1)?.content).toBe("Searching.\n\nFound none.");
    });

    test("saves the turn when the consumer disconnects mid-stream", async () => {
      const id = "11111111-1111-4111-8111-444444444444";
      const stream = sendChatMessageStream({
        userId: "u1",
        message: "hello",
        conversation_id: id,
      })(ctx);
      await stream.next(); // message_start
      await stream.return(undefined);
      await flushPersistence();

      const get = await getChatConversation("u1", id)(ctx)();
      expect(get._tag === "Right" && O.isSome(get.right)).toBe(true);
    });

    test("replaces the exchange on retry and restores tool calls", async () => {
      const id = "11111111-1111-4111-8111-555555555555";
      const streamEvents = vi.fn().mockImplementation(function* () {
        yield toolStartEvent("find_actors", { query: "x" });
        yield toolEndEvent("find_actors", "found x");
        yield chatModelEvent("reply");
      });
      const deleteThread = vi.fn().mockResolvedValue(undefined);
      ctx = createMockContext({
        agentFactory: vi.fn().mockReturnValue(
          TE.right({
            invoke: vi.fn(),
            streamEvents,
            checkpointer: { deleteThread },
          }),
        ),
      });
      const send = async (message: string, regenerate?: boolean) => {
        for await (const _ of sendChatMessageStream({
          userId: "u1",
          message,
          conversation_id: id,
          regenerate,
        })(ctx)) {
          // drain
        }
        await flushPersistence();
      };

      await send("first");
      await send("second");
      await send("second", true);

      expect(deleteThread).toHaveBeenCalledWith(id);
      const input = streamEvents.mock.calls[2][0] as {
        messages: { type?: string }[];
      };
      expect(input.messages.slice(0, -1).map((m) => m.type)).toEqual([
        "human",
        "ai",
        "tool",
        "ai",
      ]);
      const get = await getChatConversation("u1", id)(ctx)();
      const stored =
        get._tag === "Right" && O.isSome(get.right) ? get.right.value : null;
      expect(
        stored?.messages.filter((m) => m.role === "user").map((m) => m.content),
      ).toEqual(["first", "second"]);
      expect(stored?.messages.at(-1)?.tool_calls?.[0].result).toContain(
        "found x",
      );
    });

    test("emits content_delta for on_chat_model_stream events", async () => {
      ctx = createMockContext({
        agentFactory: vi.fn().mockReturnValue(
          TE.right({
            invoke: vi.fn(),
            streamEvents: vi
              .fn()
              .mockImplementation(() =>
                asyncEvents([
                  chatModelEvent("Hello "),
                  chatModelEvent("world"),
                ]),
              ),
          }),
        ),
      });

      const events = await collect(ctx);
      const deltas = events.filter((e) => e.type === "content_delta");
      expect(deltas.some((e) => e.content === "Hello ")).toBe(true);
      expect(deltas.some((e) => e.content === "world")).toBe(true);
    });

    test("supervisor node events are not emitted as content_delta", async () => {
      ctx = createMockContext({
        agentFactory: vi.fn().mockReturnValue(
          TE.right({
            invoke: vi.fn(),
            streamEvents: vi
              .fn()
              .mockImplementation(() =>
                asyncEvents([
                  chatModelEvent("platform", { supervisorNode: true }),
                  chatModelEvent("Real answer"),
                ]),
              ),
          }),
        ),
      });

      const events = await collect(ctx);
      const deltas = events.filter((e) => e.type === "content_delta");
      expect(deltas.every((e) => e.content !== "platform")).toBe(true);
      expect(deltas.some((e) => e.content === "Real answer")).toBe(true);
    });

    test("on_tool_start emits tool_call_start with arguments", async () => {
      ctx = createMockContext({
        agentFactory: vi.fn().mockReturnValue(
          TE.right({
            invoke: vi.fn(),
            streamEvents: vi.fn().mockImplementation(() =>
              asyncEvents([
                toolStartEvent("find_actors", {
                  fullName: "Test Actor",
                }),
                chatModelEvent("Here are the actors."),
              ]),
            ),
          }),
        ),
      });

      const events = await collect(ctx);
      const toolStart = events.find((e) => e.type === "tool_call_start");
      expect(toolStart).toBeDefined();
      expect(toolStart.tool_call.name).toBe("find_actors");
      expect(toolStart.tool_call.arguments).toContain("Test Actor");
    });

    test("on_tool_end emits tool_call_end with result", async () => {
      ctx = createMockContext({
        agentFactory: vi.fn().mockReturnValue(
          TE.right({
            invoke: vi.fn(),
            streamEvents: vi
              .fn()
              .mockImplementation(() =>
                asyncEvents([
                  toolStartEvent("find_actors", { ids: ["123"] }),
                  toolEndEvent(
                    "find_actors",
                    JSON.stringify({ id: "123", fullName: "Test" }),
                  ),
                  chatModelEvent("Found the actor."),
                ]),
              ),
          }),
        ),
      });

      const events = await collect(ctx);
      const toolEnd = events.find((e) => e.type === "tool_call_end");
      expect(toolEnd).toBeDefined();
      expect(toolEnd.tool_call.name).toBe("find_actors");
      expect(toolEnd.tool_call.result).toContain("Test");
    });

    test("think tags produce thinking content_delta events", async () => {
      ctx = createMockContext({
        agentFactory: vi.fn().mockReturnValue(
          TE.right({
            invoke: vi.fn(),
            streamEvents: vi
              .fn()
              .mockImplementation(() =>
                asyncEvents([
                  chatModelEvent(
                    "<think>internal reasoning</think>actual answer",
                  ),
                ]),
              ),
          }),
        ),
      });

      const events = await collect(ctx);
      const thinking = events.filter(
        (e) => e.type === "content_delta" && e.thinking,
      );
      const regular = events.filter(
        (e) => e.type === "content_delta" && !e.thinking,
      );
      expect(thinking.some((e) => e.content === "internal reasoning")).toBe(
        true,
      );
      expect(regular.some((e) => e.content === "actual answer")).toBe(true);
    });

    test("think tags spanning chunks are parsed correctly", async () => {
      ctx = createMockContext({
        agentFactory: vi.fn().mockReturnValue(
          TE.right({
            invoke: vi.fn(),
            streamEvents: vi
              .fn()
              .mockImplementation(() =>
                asyncEvents([
                  chatModelEvent("<think>first chunk"),
                  chatModelEvent(" second chunk</think>conclusion"),
                ]),
              ),
          }),
        ),
      });

      const events = await collect(ctx);
      const thinking = events.filter(
        (e) => e.type === "content_delta" && e.thinking,
      );
      const regular = events.filter(
        (e) => e.type === "content_delta" && !e.thinking,
      );
      const thinkText = thinking
        .map((e: unknown) => (e as { content: string }).content)
        .join("");
      expect(thinkText).toContain("first chunk");
      expect(thinkText).toContain("second chunk");
      expect(
        regular.some(
          (e: unknown) => (e as { content: string }).content === "conclusion",
        ),
      ).toBe(true);
    });

    test("token usage from usage_metadata is reflected in message_end", async () => {
      ctx = createMockContext({
        agentFactory: vi.fn().mockReturnValue(
          TE.right({
            invoke: vi.fn(),
            streamEvents: vi.fn().mockImplementation(() =>
              asyncEvents([
                chatModelEvent("response", {
                  usageMeta: { input_tokens: 20, output_tokens: 10 },
                }),
              ]),
            ),
          }),
        ),
      });

      const events = await collect(ctx);
      const end = events.find((e) => e.type === "message_end");
      expect(end?.usage?.prompt_tokens).toBe(20);
      expect(end?.usage?.completion_tokens).toBe(10);
      expect(end?.usage?.total_tokens).toBe(30);
    });

    test("yields error event when agent factory fails", async () => {
      ctx = createMockContext({
        agentFactory: vi
          .fn()
          .mockReturnValue(TE.left(new Error("Provider unavailable"))),
      });

      const events: unknown[] = [];
      for await (const e of sendChatMessageStream({
        message: "test",
        conversation_id: null,
        agent_type: "platform",
      })(ctx)) {
        events.push(e);
      }

      expect(events[0].type).toBe("error");
      expect(events[0].error).toBe(
        "Failed to create agent with requested provider",
      );
    });

    test("a stop cancels the run and saves the turn without an error", async () => {
      const controller = new AbortController();
      const streamEvents = vi.fn().mockImplementation(async function* (
        _input: unknown,
        config: { signal: AbortSignal },
      ) {
        await Promise.resolve();
        yield chatModelEvent("partial ");
        controller.abort();
        config.signal.throwIfAborted();
      });
      ctx = createMockContext({
        agentFactory: vi
          .fn()
          .mockReturnValue(TE.right({ invoke: vi.fn(), streamEvents })),
      });
      const id = "11111111-1111-4111-8111-666666666666";

      const events = [];
      for await (const e of sendChatMessageStream({
        userId: "u1",
        message: "hello",
        conversation_id: id,
        signal: controller.signal,
        userMessageId: "client-1",
      })(ctx)) {
        events.push(e);
      }
      await flushPersistence();

      expect(events.map((e) => e.type)).not.toContain("error");
      const get = await getChatConversation("u1", id)(ctx)();
      const stored =
        get._tag === "Right" && O.isSome(get.right) ? get.right.value : null;
      expect(stored?.messages.at(-1)?.content).toContain("stopped by the user");
      expect(stored?.messages.at(-2)?.id).toBe("client-1");
    });

    test("an unexpected abort stops the turn cleanly instead of surfacing a raw error", async () => {
      // ADMIN-9: the provider cancels the model call mid-stream and the abort
      // surfaces as an error (not as the stopped payload signal) — a plain
      // Error carrying the DOMException abort message. The turn must end
      // gracefully with the content produced so far, not as an error event.
      const streamEvents = vi.fn().mockImplementation(function* () {
        yield chatModelEvent("partial ");
        throw new Error("The operation was aborted.");
      });
      ctx = createMockContext({
        agentFactory: vi
          .fn()
          .mockReturnValue(TE.right({ invoke: vi.fn(), streamEvents })),
      });
      const id = "11111111-1111-4111-8111-777777777777";

      const events = [];
      for await (const e of sendChatMessageStream({
        userId: "u1",
        message: "hello",
        conversation_id: id,
      })(ctx)) {
        events.push(e);
      }
      await flushPersistence();

      expect(events.map((e) => e.type)).not.toContain("error");
      const get = await getChatConversation("u1", id)(ctx)();
      const stored =
        get._tag === "Right" && O.isSome(get.right) ? get.right.value : null;
      expect(stored?.messages.at(-1)?.content).toContain("partial");
      expect(stored?.messages.at(-1)?.content).toContain(
        "the reply was interrupted before it finished",
      );
    });

    test("yields error event when streamEvents throws", async () => {
      ctx = createMockContext({
        agentFactory: vi.fn().mockReturnValue(
          TE.right({
            invoke: vi.fn(),
            streamEvents: vi.fn().mockImplementation(function* () {
              yield;
              throw new Error("Stream error");
            }),
          }),
        ),
      });

      const events = await collect(ctx);
      const errorEvent = events.find((e) => e.type === "error");
      expect(errorEvent).toBeDefined();
      expect(errorEvent.error).toContain("Stream error");
    });

    test("an AGENT_TOOL_LOOP guard error ends the turn cleanly and the thread stays resumable", async () => {
      // HOM-2031: the gateway's loop guard aborts the model call mid-turn. The
      // error event carries the loop-guard code and resume guidance, and the
      // stopped turn is kept in history so a follow-up "continue" resumes it.
      const id = "11111111-1111-4111-8111-777777777777";
      const streamEvents = vi
        .fn()
        .mockImplementationOnce(function* () {
          yield toolStartEvent("find_actors", { query: "patent" });
          yield toolEndEvent("find_actors", "found a patent");
          throw Object.assign(
            new Error("Tool loop detected: repeated identical tool calls"),
            {
              lc_error_code: "AGENT_TOOL_LOOP",
            },
          );
        })
        .mockImplementationOnce(function* () {
          yield chatModelEvent(
            "Resumed after the loop guard stopped the turn.",
          );
        });
      ctx = createMockContext({
        agentFactory: vi
          .fn()
          .mockReturnValue(TE.right({ invoke: vi.fn(), streamEvents })),
      });

      const first = await collectTyped(ctx, "test", id);
      const errorEvent = first.find((e) => e.type === "error");
      expect(errorEvent?.error_code).toBe("AGENT_TOOL_LOOP");
      expect(errorEvent?.error).toMatch(/continue/);
      expect(first.find((e) => e.type === "message_end")).toBeUndefined();

      await flushPersistence();
      const get = await getChatConversation("u1", id)(ctx)();
      const stored =
        get._tag === "Right" && O.isSome(get.right) ? get.right.value : null;
      expect(stored?.messages.map((m) => m.role)).toEqual([
        "user",
        "assistant",
      ]);

      // the follow-up turn resumes the same conversation and completes
      const second = await collectTyped(ctx, "continue", id);
      expect(second.find((e) => e.type === "error")).toBeUndefined();
      const end = second.find((e) => e.type === "message_end");
      expect(end?.content).toContain("Resumed after the loop guard");
      expect(streamEvents).toHaveBeenCalledTimes(2);
    });

    test("uses provided conversation_id and stores messages", async () => {
      const events = await collect(
        ctx,
        "stream msg",
        "11111111-1111-4111-8111-222222222222",
      );

      expect(events[0].type).toBe("message_start");

      await flushPersistence();
      const get = await getChatConversation(
        "u1",
        "11111111-1111-4111-8111-222222222222",
      )(ctx)();
      expect(get._tag).toBe("Right");
      if (get._tag === "Right" && O.isSome(get.right))
        expect(get.right.value.messages.length).toBeGreaterThan(0);
      else throw new Error("stream turn not persisted");
    });

    test("passes a resolved string (not a Promise) to streamEvents when memory is configured", async () => {
      const streamEvents = vi
        .fn()
        .mockImplementation(() => asyncEvents([chatModelEvent("ok")]));
      ctx = createMockContext({
        memoryClient: {
          addMemory: vi.fn().mockReturnValue(TE.right(undefined)),
          searchMemories: vi
            .fn()
            .mockReturnValue(
              TE.right([{ id: "m1", memory: "user likes tests", score: 0.9 }]),
            ),
        },
        agentFactory: vi
          .fn()
          .mockReturnValue(TE.right({ invoke: vi.fn(), streamEvents })),
      });

      const events = await collect(ctx, "hello");

      expect(events.filter((e) => e.type === "error")).toEqual([]);
      const input = streamEvents.mock.calls[0][0] as { messages: unknown[] };
      expect(typeof input.messages[0]).toBe("string");
      expect(input.messages[0]).toContain("hello");
    });

    test("searches and stores memories under the researcher scope for researcher runs", async () => {
      const searchMemories = vi.fn().mockReturnValue(TE.right([]));
      const addMemory = vi.fn().mockReturnValue(TE.right(undefined));
      ctx = createMockContext({ memoryClient: { addMemory, searchMemories } });

      for await (const _ of sendChatMessageStream({
        message: "hi",
        conversation_id: null,
        agent_type: "researcher",
      })(ctx)) {
        // drain
      }

      expect(searchMemories.mock.calls[0][1]).toBe("lies-exposed-researcher");
      expect(addMemory.mock.calls[0][1]).toBe("lies-exposed-researcher");
    });

    test("message_start and message_end include usedProvider when aiConfig is given", async () => {
      const events: unknown[] = [];
      for await (const e of sendChatMessageStream({
        message: "test",
        conversation_id: null,
        aiConfig: { provider: "anthropic", model: "claude-sonnet-4-20250514" },
      })(ctx)) {
        events.push(e);
      }

      const start = events.find((e) => e.type === "message_start");
      const end = events.find((e) => e.type === "message_end");
      expect(start?.usedProvider?.provider).toBe("anthropic");
      expect(start?.usedProvider?.model).toBe("claude-sonnet-4-20250514");
      expect(end?.usedProvider?.provider).toBe("anthropic");
    });

    // -------------------------------------------------------------------------
    // Tool-loop early stop & wrap-up nudge (HOM-1780)
    // -------------------------------------------------------------------------

    interface CollectedEvent {
      type?: string;
      error?: string;
      error_code?: string;
      content?: string;
    }

    const collectTyped = async (
      c: AgentContext,
      msg = "test",
      conversationId: string | null = null,
    ): Promise<CollectedEvent[]> => {
      const events: CollectedEvent[] = [];
      for await (const e of sendChatMessageStream({
        userId: "u1",
        message: msg,
        conversation_id: conversationId,
      })(c)) {
        events.push(e);
      }
      return events;
    };

    const loopAgent = (streamEvents: ReturnType<typeof vi.fn>) =>
      createMockContext({
        agentFactory: vi
          .fn()
          .mockReturnValue(TE.right({ invoke: vi.fn(), streamEvents })),
      });

    test("repeated near-identical tool calls no longer stop the turn early", async () => {
      // Loop detection lives in localai-gateway now; the agent runs the
      // stream to completion instead of stopping the turn on repeated calls.
      const streamEvents = vi.fn().mockImplementation(function* () {
        yield toolStartEvent("webSearch", {
          query: "patent US7001234 abstract",
        });
        yield toolStartEvent("webSearch", {
          query: "patent US7001234  abstract",
        });
        yield toolStartEvent("webSearch", {
          query: "patent US7001234 abstract!",
        });
        yield chatModelEvent("Done — the patent covers the claimed method.");
      });
      ctx = loopAgent(streamEvents);

      const events = await collectTyped(
        ctx,
        "test",
        "11111111-1111-4111-8111-333333333333",
      );

      expect(events.find((e) => e.type === "error")).toBeUndefined();
      const end = events.find((e) => e.type === "message_end");
      expect(end?.content).toContain("Done");
      expect(streamEvents).toHaveBeenCalledTimes(1);

      // the completed turn is kept in history
      await flushPersistence();
      const get = await getChatConversation(
        "u1",
        "11111111-1111-4111-8111-333333333333",
      )(ctx)();
      const stored =
        get._tag === "Right" && O.isSome(get.right) ? get.right.value : null;
      expect(stored?.messages.map((m) => m.role)).toEqual([
        "user",
        "assistant",
      ]);
    });

    test("nudges at 80% of the step budget and resumes the thread with the wrap-up hint", async () => {
      const streamEvents = vi
        .fn()
        .mockImplementationOnce(function* () {
          yield {
            event: "on_chat_model_stream",
            run_id: "r1",
            name: "ChatOpenAI",
            data: { chunk: { content: "Researching " } },
            metadata: { langgraph_step: 0 },
          };
          // AGENT_RECURSION_LIMIT=4 → the nudge threshold is floor(4*0.8)=3
          yield {
            event: "on_chat_model_end",
            run_id: "r1",
            name: "ChatOpenAI",
            data: {
              output: { content: "", tool_calls: [], response_metadata: {} },
            },
            metadata: { langgraph_step: 3 },
          };
        })
        .mockImplementationOnce(function* () {
          yield chatModelEvent("Final answer with what I have.");
        });
      ctx = createMockContext({
        env: { AGENT_RECURSION_LIMIT: 4 } as unknown as AgentContext["env"],
        agentFactory: vi
          .fn()
          .mockReturnValue(TE.right({ invoke: vi.fn(), streamEvents })),
      });

      const events = await collectTyped(
        ctx,
        "test",
        "11111111-1111-4111-8111-444444444444",
      );

      expect(streamEvents).toHaveBeenCalledTimes(2);
      const firstCfg = streamEvents.mock.calls[0][1] as {
        configurable: { thread_id: string };
        recursionLimit: number;
      };
      const secondCfg = streamEvents.mock.calls[1][1] as {
        configurable: { thread_id: string };
        recursionLimit: number;
      };
      expect(firstCfg.recursionLimit).toBe(4);
      expect(secondCfg.recursionLimit).toBe(4);
      expect(secondCfg.configurable.thread_id).toBe(
        "11111111-1111-4111-8111-444444444444",
      );
      // the continuation resumes the same thread with only the wrap-up hint
      const secondInput = streamEvents.mock.calls[1][0] as {
        messages: { role: string; content: string }[];
      };
      expect(secondInput.messages).toHaveLength(1);
      expect(secondInput.messages[0]).toEqual({
        role: "user",
        content: WRAP_UP_HINT_MESSAGE,
      });

      expect(events.find((e) => e.type === "error")).toBeUndefined();
      expect(events.filter((e) => e.type === "message_end")).toHaveLength(1);
      const end = events.find((e) => e.type === "message_end");
      expect(end?.content).toContain("Final answer with what I have.");
    });

    test("swallows LangGraph abort noise after an intentional stop", async () => {
      // Breaking out of the stream cancels the underlying LangGraph run; its
      // teardown surfaces this abort error on purpose (HOM-1780). The mock
      // iterator throws from return(), exactly where a generator's finally
      // would when the consumer breaks after the wrap-up nudge fires.
      let closeCalled = false;
      const streamEvents = vi.fn().mockImplementation(() => {
        const events = [
          {
            event: "on_chat_model_stream",
            run_id: "r1",
            name: "ChatOpenAI",
            data: { chunk: { content: "Researching " } },
            metadata: { langgraph_step: 0 },
          },
          {
            event: "on_chat_model_end",
            run_id: "r1",
            name: "ChatOpenAI",
            data: {
              output: { content: "", tool_calls: [], response_metadata: {} },
            },
            metadata: { langgraph_step: 3 },
          },
        ];
        let i = 0;
        return {
          [Symbol.asyncIterator]: () => ({
            next: () =>
              i < events.length
                ? { done: false as const, value: events[i++] }
                : { done: true as const, value: undefined },
            return: () => {
              if (closeCalled) return undefined;
              closeCalled = true;
              throw Object.assign(new Error("Abort"), { name: "AbortError" });
            },
          }),
        };
      });
      ctx = createMockContext({
        env: { AGENT_RECURSION_LIMIT: 4 } as unknown as AgentContext["env"],
        agentFactory: vi
          .fn()
          .mockReturnValue(TE.right({ invoke: vi.fn(), streamEvents })),
      });

      const events = await collectTyped(ctx);

      expect(events.find((e) => e.type === "error")).toBeUndefined();
      expect(events.filter((e) => e.type === "message_end")).toHaveLength(1);
    });

    test("loop-guard errors end the turn cleanly and close the thread resumable", async () => {
      // The gateway's loop guard aborts the model call with AGENT_TOOL_LOOP
      // (HOM-2029): the client gets a structured, actionable error, the
      // pending tool call is answered and the thread ends on a complete
      // assistant message so the next turn can continue it.
      const updateState = vi.fn().mockResolvedValue(undefined);
      const getState = vi.fn().mockResolvedValue({
        values: {
          messages: [
            new AIMessage({
              content: "",
              tool_calls: [
                { id: "c1", name: "findActors", args: { query: "birds" } },
              ],
            }),
          ],
        },
      });
      const streamEvents = vi.fn().mockImplementation(function* () {
        yield chatModelEvent("Researching the actors…");
        throw Object.assign(new Error("AGENT_TOOL_LOOP: repeated calls"), {
          error_code: "AGENT_TOOL_LOOP",
        });
      });
      ctx = createMockContext({
        agentFactory: vi.fn().mockReturnValue(
          TE.right({
            invoke: vi.fn(),
            streamEvents,
            graph: { getState, updateState },
          }),
        ),
      });

      const events = await collectTyped(
        ctx,
        "test",
        "11111111-1111-4111-8111-555555555555",
      );

      const err = events.find((e) => e.type === "error");
      expect(err?.error_code).toBe("AGENT_TOOL_LOOP");
      expect(err?.error).toMatch(/continue/);

      // the thread was closed: pending tool call answered, turn completed
      expect(updateState).toHaveBeenCalledTimes(1);
      const [cfg, patch, asNode] = updateState.mock.calls[0] as [
        { configurable: { thread_id: string } },
        {
          messages: {
            type?: string;
            tool_call_id?: string;
            content?: string;
          }[];
        },
        string,
      ];
      expect(cfg.configurable.thread_id).toBe(
        "11111111-1111-4111-8111-555555555555",
      );
      expect(asNode).toBe("model_request");
      expect(patch.messages).toHaveLength(2);
      expect(patch.messages[0]).toMatchObject({ tool_call_id: "c1" });
      expect(patch.messages[1]).toMatchObject({ type: "ai" });

      // the failed turn is kept in history (skipMemory)
      await flushPersistence();
      const get = await getChatConversation(
        "u1",
        "11111111-1111-4111-8111-555555555555",
      )(ctx)();
      const stored =
        get._tag === "Right" && O.isSome(get.right) ? get.right.value : null;
      expect(stored?.messages.map((m) => m.role)).toEqual([
        "user",
        "assistant",
      ]);
    });

    test('"continue" after a loop-guard error resumes the same thread', async () => {
      const streamEvents = vi
        .fn()
        .mockImplementationOnce(function* () {
          yield chatModelEvent("Researching the actors…");
          throw Object.assign(new Error("AGENT_TOOL_LOOP: repeated calls"), {
            error_code: "AGENT_TOOL_LOOP",
          });
        })
        .mockImplementation(function* () {
          yield chatModelEvent("Continued: final answer.");
        });
      ctx = createMockContext({
        agentFactory: vi
          .fn()
          .mockReturnValue(TE.right({ invoke: vi.fn(), streamEvents })),
      });

      const convId = "11111111-1111-4111-8111-666666666666";
      const first = await collectTyped(ctx, "test", convId);
      expect(first.find((e) => e.type === "error")?.error_code).toBe(
        "AGENT_TOOL_LOOP",
      );

      // the user replies "continue" on the same conversation
      const second = await collectTyped(ctx, "continue", convId);
      expect(second.find((e) => e.type === "error")).toBeUndefined();
      expect(second.find((e) => e.type === "message_end")?.content).toContain(
        "Continued: final answer.",
      );

      expect(streamEvents).toHaveBeenCalledTimes(2);
      // the resumed turn feeds only the new message: the checkpointer thread
      // holds the earlier progress, so history is not re-sent
      const secondInput = streamEvents.mock.calls[1][0] as {
        messages: unknown[];
      };
      expect(secondInput.messages).toHaveLength(1);
      expect(secondInput.messages[0]).toContain("continue");
    });

    test("passes the default recursion limit to streamEvents", async () => {
      const streamEvents = vi
        .fn()
        .mockImplementation(() => asyncEvents([chatModelEvent("ok")]));
      ctx = loopAgent(streamEvents);

      await collectTyped(ctx);

      const cfg = streamEvents.mock.calls[0][1] as {
        configurable: { thread_id: string };
        recursionLimit: number;
      };
      expect(cfg.recursionLimit).toBe(100);
    });
  });
});

describe("describeModelEnd", () => {
  test("reports finish reason, tool calls and content tail", () => {
    const out = describeModelEnd({
      output: {
        content: "Now I will create the actor",
        tool_calls: [],
        response_metadata: { finish_reason: "length" },
        usage_metadata: { input_tokens: 1, output_tokens: 2 },
      },
    });
    expect(out).toEqual({
      finishReason: "length",
      toolCalls: 0,
      contentLength: 27,
      contentTail: "Now I will create the actor",
    });
  });

  test("returns null for non-message output", () => {
    expect(describeModelEnd({ output: null })).toBeNull();
    expect(describeModelEnd(undefined)).toBeNull();
  });
});
