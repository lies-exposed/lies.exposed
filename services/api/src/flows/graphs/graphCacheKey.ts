import { hash } from "@liexp/backend/lib/utils/encode.utils.js";
import { type UUID } from "@liexp/io/lib/http/Common/index.js";
import { type NetworkGroupBy } from "@liexp/io/lib/http/Network/Network.js";
import { type Option } from "effect/Option";
import {
  normaliseDate,
  normaliseList,
  sortedParts,
  unwrapOption,
} from "../cacheKey.utils.js";

export interface GraphCacheKeyInput {
  readonly type: string;
  readonly ids: readonly (UUID | string)[];
  readonly query: {
    readonly actors?: Option<readonly UUID[]> | readonly string[];
    readonly groups?: Option<readonly UUID[]> | readonly string[];
    readonly keywords?: Option<readonly UUID[]> | readonly string[];
    readonly startDate?: Option<string | Date> | string | Date;
    readonly endDate?: Option<string | Date> | string | Date;
    readonly relations?: Option<readonly NetworkGroupBy[]> | readonly string[];
    readonly emptyRelations?: Option<boolean> | boolean;
  };
  readonly isAdmin: boolean;
}

const normaliseIds = (
  ids: Option<readonly UUID[]> | readonly (UUID | string)[] | null | undefined,
): string => {
  const value = unwrapOption(ids as Option<readonly UUID[]>);
  return value == null ? "" : normaliseList(value.map((id) => String(id)));
};

const normaliseOptionDate = (
  d: Option<string | Date> | string | Date | null | undefined,
): string => {
  const value = unwrapOption(d as Option<string | Date>);
  return value == null ? "" : normaliseDate(value);
};

const normaliseBoolean = (
  b: Option<boolean> | boolean | null | undefined,
): string => {
  const value = unwrapOption(b as Option<boolean>);
  return value == null ? "" : value ? "true" : "false";
};

const normaliseRelations = (
  relations:
    Option<readonly NetworkGroupBy[]> | readonly string[] | null | undefined,
): string => {
  const value = unwrapOption(relations as Option<readonly NetworkGroupBy[]>);
  return value == null ? "" : normaliseList(value.map((r) => String(r)));
};

/**
 * Canonical, order independent string map of every field that can change the
 * shape of a graph: the full normalised query plus the admin flag (which adds
 * drafts and deleted events).
 */
export const normaliseGraphCacheKeyParts = (
  input: GraphCacheKeyInput,
): Record<string, string> => {
  const parts: Record<string, string> = {
    type: String(input.type).trim(),
    ids: normaliseIds(input.ids),
    actors: normaliseIds(input.query.actors),
    groups: normaliseIds(input.query.groups),
    keywords: normaliseIds(input.query.keywords),
    startDate: normaliseOptionDate(input.query.startDate),
    endDate: normaliseOptionDate(input.query.endDate),
    relations: normaliseRelations(input.query.relations),
    emptyRelations: normaliseBoolean(input.query.emptyRelations),
    isAdmin: input.isAdmin ? "true" : "false",
  };

  return sortedParts(parts);
};

/**
 * Stable cache key for a graph file: derived from the full normalised query and
 * the admin flag, so public and admin requests never share a file.
 */
export const graphCacheKey = (input: GraphCacheKeyInput): string => {
  const parts = normaliseGraphCacheKeyParts(input);
  return hash(parts, Object.keys(parts).sort());
};
