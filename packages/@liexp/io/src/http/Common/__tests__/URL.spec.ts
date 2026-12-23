import { Schema } from "effect";
import * as E from "fp-ts/lib/Either.js";
import { describe, expect, test } from "vitest";
import { MaybeURL, URL } from "../URL.js";

describe("URL codec", () => {
  const decode = Schema.decodeUnknownEither(URL);

  test("Should decode a valid http URL", () => {
    expect(E.isRight(decode("http://example.com"))).toBe(true);
  });

  test("Should decode a valid https URL", () => {
    expect(E.isRight(decode("https://example.com"))).toBe(true);
  });

  test("Should decode a URL with path and query", () => {
    expect(
      E.isRight(decode("https://example.com/path?query=value&other=1")),
    ).toBe(true);
  });

  test("Should decode a malformed plain-string URL", () => {
    expect(
      E.isRight(
        decode(
          "https:///publilc/actors/b53c56b1-c91a-44dd-91eb-f02d117438f7/ec9b6e60-457a-4b6c-b213-6a440e619967.jpg",
        ),
      ),
    ).toBe(true);
  });

  test("Should accept a plain-string URL value without a protocol", () => {
    expect(E.isRight(decode("example.com/path"))).toBe(true);
  });

  test("Should normalise surrounding whitespace", () => {
    const result = decode("  https://example.com  ");
    expect(E.isRight(result)).toBe(true);
    if (E.isRight(result)) {
      expect(result.right).toBe("https://example.com");
    }
  });

  test("Should fail to decode an empty string", () => {
    expect(E.isLeft(decode(""))).toBe(true);
  });

  describe("MaybeURL codec", () => {
    const decodeMaybe = Schema.decodeUnknownEither(MaybeURL);

    test("Should decode a valid URL", () => {
      expect(E.isRight(decodeMaybe("https://example.com"))).toBe(true);
    });

    test("Should decode any string as MaybeURL", () => {
      expect(E.isRight(decodeMaybe("not-a-url"))).toBe(true);
    });
  });
});
