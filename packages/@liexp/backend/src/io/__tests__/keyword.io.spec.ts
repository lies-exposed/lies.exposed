import type { Color } from "@liexp/io/lib/http/Common/Color.js";
import type { Tag } from "@liexp/io/lib/http/Common/Tag.js";
import { uuid } from "@liexp/io/lib/http/Common/UUID.js";
import { KeywordArb } from "@liexp/test/lib/arbitrary/Keyword.arbitrary.js";
import fc from "fast-check";
import * as E from "fp-ts/lib/Either.js";
import { describe, expect, it } from "vitest";
import { toKeywordEntity } from "../../test/utils/entities/index.js";
import { KeywordIO } from "../keyword.io.js";

describe("KeywordIO", () => {
  describe("decodeSingle", () => {
    it("should decode a keyword entity to Keyword HTTP type", () => {
      const keyword = fc.sample(KeywordArb, 1)[0];
      const entity = toKeywordEntity(keyword);
      const result = KeywordIO.decodeSingle(entity);
      expect(E.isRight(result)).toBe(true);
    });

    it("should decode with null color falling back to 000000", () => {
      const keyword = fc.sample(KeywordArb, 1)[0];
      const entity = {
        ...toKeywordEntity(keyword),
        color: null,
      };
      const result = KeywordIO.decodeSingle(entity);
      expect(E.isRight(result)).toBe(true);
    });

    it("should decode a manually constructed keyword entity", () => {
      const entity = {
        id: uuid(),
        tag: "testkeyword" as Tag,
        color: "ff0000" as Color,
        socialPosts: [],
        events: [],
        links: [],
        stories: [],
        media: [],
        eventCount: 0,
        linkCount: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
        deletedAt: null,
      };
      const result = KeywordIO.decodeSingle(entity);
      expect(E.isRight(result)).toBe(true);
    });

    it("should decode multiple keywords via decodeMany", () => {
      const keywords = fc.sample(KeywordArb, 3).map(toKeywordEntity);
      const result = KeywordIO.decodeMany(keywords);
      expect(E.isRight(result)).toBe(true);
      if (E.isRight(result)) {
        expect(result.right.length).toBe(3);
      }
    });

    it("should include the tag in the decoded keyword", () => {
      const keyword = fc.sample(KeywordArb, 1)[0];
      const entity = toKeywordEntity(keyword);
      const result = KeywordIO.decodeSingle(entity);
      expect(E.isRight(result)).toBe(true);
      if (E.isRight(result)) {
        expect(result.right.tag).toBe(keyword.tag);
      }
    });

    // Regression tests for HOM-2020: a malformed keyword row (9aa97416-...)
    // failed to decode on GET /v1/keywords because its tag/color violated the
    // Keyword schema constraints. The decoder now normalises malformed shapes.
    describe("malformed shapes (HOM-2020 regression)", () => {
      const baseEntity = (overrides: Record<string, unknown>) => ({
        id: uuid(),
        tag: "testkeyword" as Tag,
        color: "ff0000" as Color,
        socialPosts: [],
        events: [],
        links: [],
        stories: [],
        media: [],
        eventCount: 0,
        linkCount: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
        deletedAt: null,
        ...overrides,
      });

      it("should decode a tag with spaces and punctuation", () => {
        const result = KeywordIO.decodeSingle(baseEntity({ tag: "AI & ML" }));
        expect(E.isRight(result)).toBe(true);
        if (E.isRight(result)) {
          expect(result.right.tag).toBe("AI_ML");
        }
      });

      it("should decode a tag with leading punctuation or emoji", () => {
        const cases: [string, string][] = [
          ["-leading-hyphen!", "leading-hyphen"],
          ["🔥 trends", "trends"],
          ["  spaced  out  ", "spaced_out"],
        ];
        for (const [tag, expected] of cases) {
          const result = KeywordIO.decodeSingle(baseEntity({ tag: tag }));
          expect(E.isRight(result)).toBe(true);
          if (E.isRight(result)) {
            expect(result.right.tag).toBe(expected);
          }
        }
      });

      it("should decode colors that are not 6 hex chars without #", () => {
        const cases: [string, string][] = [
          ["#ff0000", "ff0000"],
          ["f00", "f00000"],
          ["abcdef0", "abcdef"],
        ];
        for (const [color, expected] of cases) {
          const result = KeywordIO.decodeSingle(baseEntity({ color }));
          expect(E.isRight(result)).toBe(true);
          if (E.isRight(result)) {
            expect(result.right.color).toBe(expected);
          }
        }
      });

      it("should decode a fully malformed row", () => {
        const result = KeywordIO.decodeSingle(
          baseEntity({ tag: "c++ & friends!", color: null }),
        );
        expect(E.isRight(result)).toBe(true);
        if (E.isRight(result)) {
          expect(result.right.tag).toBe("c_friends");
          expect(result.right.color).toBe("000000");
        }
      });

      it("should decode a row with null tag", () => {
        const result = KeywordIO.decodeSingle(baseEntity({ tag: null }));
        expect(E.isRight(result)).toBe(true);
        if (E.isRight(result)) {
          expect(result.right.tag).toBe("keyword");
        }
      });
    });
  });

  describe("encodeSingle", () => {
    it("should return Left since encode is not implemented", () => {
      const keyword = fc.sample(KeywordArb, 1)[0];
      const entity = toKeywordEntity(keyword);
      const result = KeywordIO.encodeSingle(entity);
      expect(E.isLeft(result)).toBe(true);
    });
  });
});
