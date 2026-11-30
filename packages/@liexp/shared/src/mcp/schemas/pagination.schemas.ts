import { ParseResult, Schema } from "effect";

/**
 * Page index accepted as a JSON number or its string form.
 *
 * MCP clients habitually send either shape (`{"start":0}` or `{"start":"0"}`),
 * so the encoded side is a union and the transformation normalises both into a
 * non-negative integer. Values that cannot be converted ("abc", -1) fail
 * decoding, which surfaces as a tool error instead of a NaN offset.
 */
export const PageIndexSchema = Schema.transformOrFail(
  Schema.Union(Schema.Number, Schema.String),
  Schema.Number,
  {
    strict: true,
    decode: (value, _options, ast) => {
      const index = typeof value === "number" ? value : Number(value);
      return Number.isFinite(index) && index >= 0
        ? ParseResult.succeed(index)
        : ParseResult.fail(
            new ParseResult.Type(
              ast,
              value,
              `Expected a page index (a non-negative number), actual ${JSON.stringify(value)}`,
            ),
          );
    },
    encode: (index) => ParseResult.succeed(String(index)),
  },
);

export type PageIndexSchema = typeof PageIndexSchema.Type;
