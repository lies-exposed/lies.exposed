import { render, screen } from "@testing-library/react";
import * as React from "react";
import {
  type Mock,
  afterEach,
  beforeEach,
  describe,
  expect,
  test,
  vi,
} from "vitest";
import {
  importWithChunkRetry,
  isChunkLoadErrorMessage,
  lazyWithChunkRetry,
  reloadForStaleChunks,
} from "./chunkRetry.js";

const chunkError = () =>
  new TypeError(
    "Failed to fetch dynamically imported module: https://admin.lies.exposed/assets/Editor-CT5ifxh2.js",
  );

let reload: Mock;

beforeEach(() => {
  sessionStorage.clear();
  reload = vi.fn();
  // jsdom's Location methods are non-configurable, so stub the whole global.
  vi.stubGlobal("location", {
    reload,
    href: "https://admin.lies.exposed/",
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("isChunkLoadErrorMessage", () => {
  test("matches Chrome/Edge/Safari chunk fetch failures", () => {
    expect(
      isChunkLoadErrorMessage(
        "Failed to fetch dynamically imported module: https://admin.lies.exposed/assets/Editor-CT5ifxh2.js",
      ),
    ).toBe(true);
  });

  test("matches Firefox chunk load failures", () => {
    expect(
      isChunkLoadErrorMessage("error loading dynamically imported module"),
    ).toBe(true);
  });

  test("does not match unrelated errors", () => {
    expect(isChunkLoadErrorMessage("Network request failed")).toBe(false);
    expect(isChunkLoadErrorMessage("Cannot read properties of undefined")).toBe(
      false,
    );
  });
});

describe("importWithChunkRetry", () => {
  test("resolves without retry when the chunk loads", async () => {
    const loader = vi.fn().mockResolvedValue({ a: 1 });
    await expect(importWithChunkRetry(loader)).resolves.toEqual({ a: 1 });
    expect(loader).toHaveBeenCalledTimes(1);
    expect(reload).not.toHaveBeenCalled();
  });

  test("retries once on a chunk-load failure and resolves", async () => {
    const loader = vi
      .fn()
      .mockRejectedValueOnce(chunkError())
      .mockResolvedValueOnce({ default: "ok" });
    await expect(importWithChunkRetry(loader)).resolves.toEqual({
      default: "ok",
    });
    expect(loader).toHaveBeenCalledTimes(2);
    expect(reload).not.toHaveBeenCalled();
  });

  test("reloads once and rethrows when the chunk stays stale", async () => {
    const error = chunkError();
    const loader = vi.fn().mockRejectedValue(error);
    await expect(importWithChunkRetry(loader)).rejects.toBe(error);
    expect(loader).toHaveBeenCalledTimes(2);
    expect(reload).toHaveBeenCalledTimes(1);
  });

  test("rethrows non-chunk errors without reloading", async () => {
    const error = new Error("Some other failure");
    const loader = vi.fn().mockRejectedValue(error);
    await expect(importWithChunkRetry(loader)).rejects.toBe(error);
    expect(loader).toHaveBeenCalledTimes(1);
    expect(reload).not.toHaveBeenCalled();
  });
});

describe("reloadForStaleChunks", () => {
  test("reloads at most once within the guard window", () => {
    vi.spyOn(Date, "now").mockReturnValue(1_000_000);
    reloadForStaleChunks();
    reloadForStaleChunks();
    expect(reload).toHaveBeenCalledTimes(1);
  });

  test("allows another reload after the guard window passes", () => {
    const now = vi.spyOn(Date, "now").mockReturnValue(1_000_000);
    reloadForStaleChunks();
    now.mockReturnValue(1_000_000 + 16_000);
    reloadForStaleChunks();
    expect(reload).toHaveBeenCalledTimes(2);
  });
});

describe("lazyWithChunkRetry", () => {
  test("renders a lazy component after a retried chunk failure", async () => {
    const loader = vi
      .fn()
      .mockRejectedValueOnce(chunkError())
      .mockResolvedValueOnce({
        default: () => React.createElement("div", null, "Editor loaded"),
      });
    const Component = lazyWithChunkRetry(loader);
    render(
      React.createElement(
        React.Suspense,
        { fallback: React.createElement("div", null, "loading") },
        React.createElement(Component),
      ),
    );
    expect(await screen.findByText("Editor loaded")).toBeTruthy();
    expect(loader).toHaveBeenCalledTimes(2);
  });
});
