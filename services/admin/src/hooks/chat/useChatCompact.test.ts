import { http, HttpResponse } from "msw/http";
import { type SetupServer, setupServer } from "msw/node";
import {
  describe,
  expect,
  it,
  vi,
  beforeAll,
  afterAll,
  afterEach,
} from "vitest";
import { callCompactApi } from "./useChatCompact.js";

// Mock getAuthFromLocalStorage
vi.mock("@liexp/ui/lib/client/api.js", () => ({
  getAuthFromLocalStorage: vi.fn(() => "mock-token"),
}));

const BASE_URL = "http://localhost";
const COMPACT_URL = `${BASE_URL}/api/proxy/agent/chat/compact`;

describe("callCompactApi", () => {
  let mswServer: SetupServer;

  beforeAll(() => {
    mswServer = setupServer();
    mswServer.listen({ onUnhandledFrame: "error" });
  });

  afterEach(() => {
    vi.resetAllMocks();
    mswServer.resetHandlers();
  });

  afterAll(() => {
    mswServer.close();
  });

  it("returns new_conversation_id and summary on success", async () => {
    mswServer.use(
      http.post(COMPACT_URL, () =>
        HttpResponse.json({
          data: {
            new_conversation_id: "new-conv",
            summary: "A concise summary.",
          },
        }),
      ),
    );

    const result = await callCompactApi("conv-123", BASE_URL);

    expect(result.new_conversation_id).toBe("new-conv");
    expect(result.summary).toBe("A concise summary.");
  });

  it("throws when endpoint returns non-ok status", async () => {
    mswServer.use(
      http.post(COMPACT_URL, () => HttpResponse.json({}, { status: 500 })),
    );

    await expect(callCompactApi("conv-123", BASE_URL)).rejects.toThrow(
      "Compact failed: 500",
    );
  });
});
