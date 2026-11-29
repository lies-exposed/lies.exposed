import { Schema } from "effect";
import {
  EnrichResourceQueueData,
  OpenAIEnrichResourceQueueType,
} from "./EnrichResourceQueue.js";

export const EnrichResourceTypeData = Schema.Struct({
  type: OpenAIEnrichResourceQueueType,
  data: EnrichResourceQueueData,
}).annotations({ title: "EnrichResourceTypeData" });

export type EnrichResourceTypeData = typeof EnrichResourceTypeData.Type;
