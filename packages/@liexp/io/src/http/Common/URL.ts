import { Schema } from "effect";

export interface URLBrand {
  readonly URL: unique symbol;
}

/**
 * Accepts any plain-string URL value — including malformed ones such as
 * `https:///publilc/actors/...jpg` — and normalises it by trimming
 * surrounding whitespace.
 *
 * The previous strict regex refinement rejected perfectly usable
 * plain-string URLs (e.g. triple-slash URLs or URLs without a TLD),
 * surfacing as unhandled Effect ParseErrors on list endpoints.
 */
export const URL = Schema.String.pipe(
  Schema.transform(Schema.String, {
    decode: (url: string) => url.trim(),
    encode: (url: string) => url,
  }),
  Schema.filter((url) => url.length > 0, {
    description: "URL must be a non-empty string",
  }),
  Schema.brand("URL"),
);

export type URL = typeof URL.Type;

export const MaybeURL = Schema.Union(URL, Schema.String).annotations({
  title: "MaybeURL",
});
export type MaybeURL = typeof MaybeURL.Type;
