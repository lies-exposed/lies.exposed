import { pipe } from "@liexp/core/lib/fp/index.js";
import { DecodeError } from "@liexp/io/lib/http/Error/DecodeError.js";
import * as io from "@liexp/io/lib/index.js";
import { toColor } from "@liexp/shared/lib/utils/colors.js";
import { IOError } from "@ts-endpoint/core";
import { Schema } from "effect";
import * as E from "fp-ts/lib/Either.js";
import { type KeywordEntity } from "../entities/Keyword.entity.js";
import { IOCodec } from "./DomainCodec.js";

// The Keyword schema requires tags to match /^[A-Za-z0-9][A-Za-z0-9_-]*$/i.
// Rows written before that rule (or through looser import paths) can contain
// spaces, punctuation or emoji; normalise them into a valid tag instead of
// failing to decode the whole row.
const normalizeTag = (tag: string | null | undefined): string => {
  const normalized = String(tag ?? "")
    .trim()
    .replace(/[^A-Za-z0-9_-]+/g, "_")
    .replace(/^[^A-Za-z0-9]+/, "")
    .replace(/[^A-Za-z0-9]+$/, "");
  return normalized.length > 0 ? normalized : "keyword";
};

// The Color schema requires exactly 6 characters without a leading "#".
// Normalise other shapes ("#ff0000", "f00", "abcdef0") into that form.
const normalizeColor = (color: string): string => {
  const withoutHash = color.replace(/^#/, "");
  if (withoutHash.length === 6) return withoutHash;
  return (withoutHash + "000000").slice(0, 6);
};

const toKeywordIO = (
  keyword: KeywordEntity,
): E.Either<DecodeError, io.http.Keyword.Keyword> => {
  return pipe(
    {
      ...keyword,
      tag: normalizeTag(keyword.tag),
      socialPosts: keyword.socialPosts ?? [],
      color: keyword.color ? normalizeColor(toColor(keyword.color)) : "000000",
      createdAt: keyword.createdAt.toISOString(),
      updatedAt: keyword.updatedAt.toISOString(),
      deletedAt: keyword.deletedAt?.toISOString() ?? undefined,
    },
    Schema.decodeUnknownEither(io.http.Keyword.Keyword),
    E.mapLeft((e) =>
      DecodeError.of(`Failed to decode keyword (${keyword.id})`, e),
    ),
  );
};

export const KeywordIO = IOCodec(
  io.http.Keyword.Keyword,
  {
    decode: toKeywordIO,
    encode: () =>
      E.left(
        new IOError("Not implemented", {
          kind: "DecodingError",
          errors: [],
        }),
      ),
  },
  "keyword",
);
