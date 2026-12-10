import * as O from "effect/Option";

const isOption = <A>(o: unknown): o is O.Option<A> =>
  typeof o === "object" && o !== null && "_tag" in o;

/** Unwraps an effect Option, tolerating plain (non-Option) values. */
export const unwrapOption = <A>(
  o: O.Option<A> | A | null | undefined,
): A | undefined => {
  if (o == null) {
    return undefined;
  }

  if (!isOption<A>(o)) {
    return o;
  }

  return O.isNone(o) ? undefined : o.value;
};

/** Trims, drops empties, de-duplicates and sorts, so ordering is irrelevant. */
export const normaliseList = (values: readonly string[]): string =>
  Array.from(new Set(values.map((v) => v.trim()).filter((v) => v.length > 0)))
    .sort()
    .join(",");

/** Canonical ISO form, so `2024-01-01` and a Date mean the same cache entry. */
export const normaliseDate = (d: string | Date): string => {
  const date = d instanceof Date ? d : new Date(d);
  return Number.isNaN(date.getTime()) ? String(d).trim() : date.toISOString();
};

/** Sorts the keys of a parts map, so the hashed string is key order independent. */
export const sortedParts = (
  parts: Record<string, string>,
): Record<string, string> =>
  Object.fromEntries(
    Object.keys(parts)
      .sort()
      .map((key) => [key, parts[key]] as const),
  );
