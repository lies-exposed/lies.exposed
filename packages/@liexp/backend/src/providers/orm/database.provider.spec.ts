import { GetLogger } from "@liexp/core/lib/logger/index.js";
import * as TE from "fp-ts/lib/TaskEither.js";
import { describe, expect, it, vi } from "vitest";
import {
  DBError,
  isRetryableDBError,
  toDBError,
  withDBRetry,
} from "./database.provider.js";

describe("database.provider", () => {
  describe("DBError", () => {
    it("should be an instance of Error", () => {
      const error = toDBError()(new Error("Test"));
      expect(error).toBeInstanceOf(Error);
    });
  });

  describe("toDBError", () => {
    it("should convert Error to DBError with message", () => {
      const error = new Error("Database error");
      const result = toDBError()(error);

      expect(result).toBeInstanceOf(DBError);
      expect(result.name).toBe("DBError");
      expect(result.message).toBe("Database error");
    });

    it("should include meta with error name and stack", () => {
      const error = new Error("Test error");
      const result = toDBError()(error);

      expect(result.details).toBeDefined();
      if (result.details.kind !== "DecodingError") {
        expect(result.details.meta).toEqual([error.name, error.stack]);
      }
    });

    it("should use custom status from override", () => {
      const error = new Error("Not found");
      const result = toDBError({ status: 404 })(error);

      expect(result.status).toBe(404);
    });

    it("should handle IOError by returning as DBError", () => {
      const ioError = new DBError("IO error", {
        kind: "ClientError",
        status: "400",
      });

      const result = toDBError()(ioError);
      expect(result).toBe(ioError);
    });

    it("should handle non-Error values", () => {
      const result = toDBError()("Unknown database error");

      expect(result).toBeInstanceOf(DBError);
      expect(result.message).toBe("An error occurred");
    });

    it("should handle null value", () => {
      const result = toDBError()(null);

      expect(result).toBeInstanceOf(DBError);
      expect(result.message).toBe("An error occurred");
    });

    it("should handle undefined value", () => {
      const result = toDBError()(undefined);

      expect(result).toBeInstanceOf(DBError);
      expect(result.message).toBe("An error occurred");
    });

    it("should handle number value", () => {
      const result = toDBError()(123);

      expect(result).toBeInstanceOf(DBError);
      expect(result.message).toBe("An error occurred");
    });

    it("should handle object value", () => {
      const result = toDBError()({ code: "ECONNREFUSED" });

      expect(result).toBeInstanceOf(DBError);
      expect(result.message).toBe("An error occurred");
    });

    it("should handle boolean false value", () => {
      const result = toDBError()(false);

      expect(result).toBeInstanceOf(DBError);
      expect(result.message).toBe("An error occurred");
    });

    it("should handle array value", () => {
      const result = toDBError()(["error1", "error2"]);

      expect(result).toBeInstanceOf(DBError);
      expect(result.message).toBe("An error occurred");
    });

    it("should convert numeric override status to string", () => {
      const error = new Error("Test");
      const result = toDBError({ status: 500 })(error);

      expect(result.status).toBe(500);
    });

    it("should handle object with custom status", () => {
      const error = new Error("Test");
      const result = toDBError({ status: 404 })(error);

      expect(result.status).toBe(404);
    });
  });

  describe("withDBRetry", () => {
    const logger = GetLogger("test");

    it("should retry retryable errors and eventually succeed", async () => {
      const op = vi
        .fn<() => Promise<string>>()
        .mockRejectedValueOnce(
          new Error('password authentication failed for user "doadmin"'),
        )
        .mockRejectedValueOnce(new Error("Connection terminated unexpectedly"))
        .mockResolvedValueOnce("ok");

      const result = await withDBRetry(
        logger,
        "test",
        TE.tryCatch(op, toDBError()),
      )();

      expect(result).toEqual({ _tag: "Right", right: "ok" });
      expect(op).toHaveBeenCalledTimes(3);
    });

    it("should not retry non-retryable errors", async () => {
      const op = vi
        .fn<() => Promise<string>>()
        .mockRejectedValue(
          new Error("duplicate key value violates unique constraint"),
        );

      const result = await withDBRetry(
        logger,
        "test",
        TE.tryCatch(op, toDBError()),
      )();

      expect(result).toEqual({
        _tag: "Left",
        left: expect.objectContaining({ name: "DBError" }),
      });
      expect(op).toHaveBeenCalledTimes(1);
    });

    it("should give up after the configured attempts", async () => {
      const op = vi
        .fn<() => Promise<string>>()
        .mockRejectedValue(
          new Error('password authentication failed for user "doadmin"'),
        );

      const result = await withDBRetry(
        logger,
        "test",
        TE.tryCatch(op, toDBError()),
      )();

      expect(result).toEqual({
        _tag: "Left",
        left: expect.objectContaining({ name: "DBError" }),
      });
      // DB_RETRY_ATTEMPTS = 4
      expect(op).toHaveBeenCalledTimes(4);
    }, 15000);
  });

  describe("isRetryableDBError", () => {
    it("should mark auth failures as retryable", () => {
      expect(
        isRetryableDBError(
          toDBError()(
            new Error('password authentication failed for user "doadmin"'),
          ),
        ),
      ).toBe(true);
    });

    it("should mark connection drops as retryable", () => {
      expect(
        isRetryableDBError(
          toDBError()(new Error("Connection terminated unexpectedly")),
        ),
      ).toBe(true);
      expect(
        isRetryableDBError(
          toDBError()(new Error("server closed the connection unexpectedly")),
        ),
      ).toBe(true);
      expect(isRetryableDBError(toDBError()(new Error("ECONNRESET")))).toBe(
        true,
      );
    });

    it("should mark query errors as non-retryable", () => {
      expect(
        isRetryableDBError(
          toDBError()(
            new Error("duplicate key value violates unique constraint"),
          ),
        ),
      ).toBe(false);
    });
  });
});
