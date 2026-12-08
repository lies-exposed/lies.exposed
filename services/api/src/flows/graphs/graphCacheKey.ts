import { hash } from "@liexp/backend/lib/utils/encode.utils.js";
import { type UUID } from "@liexp/io/lib/http/Common/index.js";
import { type NetworkGroupBy } from "@liexp/io/lib/http/Network/Network.js";
import * as O from "effect/Option";

export interface GraphCacheKeyInput {
  readonly type: string;
  readonly ids: readonly (UUID | string)[];
  readonly query: {
    readonly actors?: O.Option<readonly UUID[]> | readonly string[];
    readonly groups?: O.Option<readonly UUID[]> | readonly string[];
    readonly keywords?: O.Option<readonly UUID[]> | readonly string[];
    readonly startDate?: O.Option<string | Date> | string | Date;
    readonly endDate?: O.Option<string | Date> | string | Date;
    readonly relations?:
      O.Option<readonly NetworkGroupBy[]> | readonly string[];
    readonly emptyRelations?: O.Option<boolean> | boolean;
  };
  readonly isAdmin: boolean;
}

const isOption = <A>(o: unknown): o is O.Option<A> =>
  typeof o === "object" && o !== null && "_tag" in o;

/** Unwraps an effect Option, tolerating plain (non-Option) values. */
const unwrap = <A>(o: O.Option<A> | A | null | undefined): A | undefined => {
  if (o == null) {
    return undefined;
  }

  if (!isOption<A>(o)) {
    return o;
  }

  return O.isNone(o) ? undefined : o.value;
};

/** Trims, drops empties, de-duplicates and sorts, so ordering is irrelevant. */
const normaliseList = (values: readonly string[]): string =>
  Array.from(new Set(values.map((v) => v.trim()).filter((v) => v.length > 0)))
    .sort()
    .join(",");

const normaliseIds = (
  ids:
    O.Option<readonly UUID[]> | readonly (UUID | string)[] | null | undefined,
): string => {
  const value = unwrap(ids as O.Option<readonly UUID[]>);
  return value == null ? "" : normaliseList(value.map((id) => String(id)));
};

const normaliseDate = (d: string | Date): string => {
  const date = d instanceof Date ? d : new Date(d);
  return Number.isNaN(date.getTime()) ? String(d).trim() : date.toISOString();
};

const normaliseOptionDate = (
  d: O.Option<string | Date> | string | Date | null | undefined,
): string => {
  const value = unwrap(d as O.Option<string | Date>);
  return value == null ? "" : normaliseDate(value);
};

const normaliseBoolean = (
  b: O.Option<boolean> | boolean | null | undefined,
): string => {
  const value = unwrap(b as O.Option<boolean>);
  return value == null ? "" : value ? "true" : "false";
};

const normaliseRelations = (
  relations:
    O.Option<readonly NetworkGroupBy[]> | readonly string[] | null | undefined,
): string => {
  const value = unwrap(relations as O.Option<readonly NetworkGroupBy[]>);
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

  return Object.keys(parts)
    .sort()
    .reduce<Record<string, string>>((acc, key) => {
      acc[key] = parts[key];
      return acc;
    }, {});
};

/**
 * Stable cache key for a graph file: derived from the full normalised query and
 * the admin flag, so public and admin requests never share a file.
 */
export const graphCacheKey = (input: GraphCacheKeyInput): string => {
  const parts = normaliseGraphCacheKeyParts(input);
  return hash(parts, Object.keys(parts).sort());
};
