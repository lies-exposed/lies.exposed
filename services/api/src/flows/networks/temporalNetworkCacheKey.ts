import { hash } from "@liexp/backend/lib/utils/encode.utils.js";
import { type UUID } from "@liexp/io/lib/http/Common/index.js";
import {
  type EntityEdgeKind,
  type TemporalBucketUnit,
} from "@liexp/io/lib/http/Network/TemporalNetwork.js";
import { type Option } from "effect/Option";
import {
  normaliseDate,
  normaliseList,
  sortedParts,
  unwrapOption,
} from "../cacheKey.utils.js";

export interface TemporalNetworkCacheKeyInput {
  readonly ids:
    Option<readonly UUID[]> | readonly (UUID | string)[] | null | undefined;
  readonly from: Option<string | Date> | string | Date | null | undefined;
  readonly to: Option<string | Date> | string | Date | null | undefined;
  readonly bucket:
    Option<TemporalBucketUnit> | TemporalBucketUnit | null | undefined;
  readonly kinds:
    Option<readonly EntityEdgeKind[]> | readonly string[] | null | undefined;
  readonly depth: Option<number> | number | null | undefined;
  readonly isAdmin: boolean;
}

const normaliseIds = (ids: TemporalNetworkCacheKeyInput["ids"]): string => {
  const value = unwrapOption(ids as Option<readonly UUID[]>);
  return value == null ? "" : normaliseList(value.map((id) => String(id)));
};

const normaliseKinds = (
  kinds: TemporalNetworkCacheKeyInput["kinds"],
): string => {
  const value = unwrapOption(kinds as Option<readonly EntityEdgeKind[]>);
  return value == null ? "" : normaliseList(value.map((k) => String(k)));
};

const normaliseBucket = (
  bucket: TemporalNetworkCacheKeyInput["bucket"],
): string => {
  const value = unwrapOption(bucket as Option<TemporalBucketUnit>);
  return value == null ? "" : String(value).trim();
};

const normaliseDepth = (
  depth: TemporalNetworkCacheKeyInput["depth"],
): string => {
  const value = unwrapOption(depth as Option<number>);
  return value == null ? "" : String(value).trim();
};

const normaliseOptionDate = (
  d: TemporalNetworkCacheKeyInput["from"],
): string => {
  const value = unwrapOption(d as Option<string | Date>);
  return value == null ? "" : normaliseDate(value);
};

/**
 * Canonical, order independent string map of every field that can change the
 * shape of a temporal network response: the full normalised query plus the
 * admin flag (which admits draft edges).
 */
export const normaliseTemporalNetworkCacheKeyParts = (
  input: TemporalNetworkCacheKeyInput,
): Record<string, string> => {
  const parts: Record<string, string> = {
    ids: normaliseIds(input.ids),
    from: normaliseOptionDate(input.from),
    to: normaliseOptionDate(input.to),
    bucket: normaliseBucket(input.bucket),
    kinds: normaliseKinds(input.kinds),
    depth: normaliseDepth(input.depth),
    isAdmin: input.isAdmin ? "true" : "false",
  };

  return sortedParts(parts);
};

/**
 * Stable Redis cache key for a temporal network response: derived from the full
 * normalised query and the admin flag, so public and admin requests never share
 * an entry.
 */
export const temporalNetworkCacheKey = (
  input: TemporalNetworkCacheKeyInput,
): string => {
  const parts = normaliseTemporalNetworkCacheKeyParts(input);
  return hash(parts, Object.keys(parts).sort());
};
