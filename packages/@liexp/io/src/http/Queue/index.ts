import { Schema } from "effect";
import { OptionFromNullishToNull } from "../Common/OptionFromNullishToNull.js";
import { URL } from "../Common/URL.js";
import { UUID } from "../Common/UUID.js";
import { PaginationQuery } from "../Query/PaginationQuery.js";
import { SortQuery } from "../Query/SortQuery.js";
import { ResourcesNames } from "../ResourcesNames.js";
import {
  OpenAIUpdateEntitiesFromURLType,
  UpdateEntitiesFromURLQueueData,
} from "./UpdateEntitiesFromURLQueue.js";
import {
  CreateEventFromLinksQueueData,
  OpenAICreateEventFromLinksType,
} from "./event/CreateEventFromLinksQueue.js";
import {
  CreateEventFromTextQueueData,
  OpenAICreateEventFromTextType,
} from "./event/CreateEventFromTextQueueData.js";
import {
  CreateEventFromURLQueueData,
  OpenAICreateEventFromURLType,
} from "./event/CreateEventFromURLQueue.js";
import {
  OpenAIUpdateEventQueueType,
  UpdateEventQueueData,
} from "./event/UpdateEventQueue.js";
import { EventQueue } from "./event/index.js";
import {
  EnrichResourceQueueData,
  OpenAIEnrichResourceQueueType,
} from "./resource/EnrichResourceQueue.js";
import { EnrichResourceTypeData } from "./resource/index.js";

export {
  OpenAIUpdateEntitiesFromURLType,
  UpdateEntitiesFromURLQueueData,
} from "./UpdateEntitiesFromURLQueue.js";

export {
  OpenAIUpdateEventQueueType,
  UpdateEventAgentOutput,
  UpdateEventAgentOutputChange,
  UpdateEventAgentOutputMissing,
  UpdateEventQueueData,
} from "./event/UpdateEventQueue.js";

export {
  EnrichResourceQueueData,
  EnrichResourceQueueResources,
  OpenAIEnrichResourceQueueType,
  UpdateActorAgentOutput,
  UpdateGroupAgentOutput,
  UpdateLinkAgentOutput,
  UpdateMediaAgentOutput,
} from "./resource/EnrichResourceQueue.js";

export type { EnrichResourceTypeData } from "./resource/index.js";

export const QueueResourceNames = ResourcesNames;
export type QueueResourceNames = typeof QueueResourceNames.Type;

export const OpenAIEmbeddingQueueType = Schema.Literal("openai-embedding");
export type OpenAIEmbeddingQueueType = typeof OpenAIEmbeddingQueueType.Type;

export const OpenAISummarizeQueueType = Schema.Literal("openai-summarize");
export type OpenAISummarizeQueueType = typeof OpenAISummarizeQueueType.Type;

export const QueueTypes = Schema.Union(
  OpenAIEmbeddingQueueType,
  OpenAISummarizeQueueType,
  OpenAICreateEventFromURLType,
  OpenAICreateEventFromTextType,
  OpenAICreateEventFromLinksType,
  OpenAIUpdateEventQueueType,
  OpenAIUpdateEntitiesFromURLType,
  OpenAIEnrichResourceQueueType,
).annotations({
  title: "QueueTypes",
});

export type QueueTypes = typeof QueueTypes.Type;

export const PendingStatus = Schema.Literal("pending");
export type PendingStatus = typeof PendingStatus.Type;

export const ProcessingStatus = Schema.Literal("processing");
export type ProcessingStatus = typeof ProcessingStatus.Type;

export const DoneStatus = Schema.Literal("done");
export type DoneStatus = typeof DoneStatus.Type;

export const CompletedStatus = Schema.Literal("completed");
export type CompletedStatus = typeof CompletedStatus.Type;

export const FailedStatus = Schema.Literal("failed");
export type FailedStatus = typeof FailedStatus.Type;

export const Status = Schema.Union(
  PendingStatus,
  ProcessingStatus,
  DoneStatus,
  CompletedStatus,
  FailedStatus,
);
export type Status = typeof Status.Type;

export const GetQueueParams = Schema.Struct({
  resource: QueueResourceNames,
  type: QueueTypes,
  id: UUID,
}).annotations({
  title: "GetQueueParams",
});
export type GetQueueParams = typeof GetQueueParams.Type;

export const GetQueueListQuery = Schema.Struct({
  ...SortQuery.fields,
  ...PaginationQuery.fields,
  resource: OptionFromNullishToNull(QueueResourceNames),
  type: OptionFromNullishToNull(QueueTypes),
  status: OptionFromNullishToNull(Schema.Array(Status)),
}).annotations({
  title: "GetQueueListQuery",
});
export type GetQueueListQuery = typeof GetQueueListQuery.Type;

export const CreateQueueURLData = Schema.Struct({
  url: URL,
  type: Schema.Union(
    Schema.Literal("link"),
    Schema.Literal("pdf"),
    Schema.Undefined,
  ),
}).annotations({
  title: "CreateQueueURLData",
});
export type CreateQueueURLData = typeof CreateQueueURLData.Type;

export const CreateQueueTextData = Schema.Struct({
  text: Schema.String,
}).annotations({
  title: "CreateQueueTextData",
});
export type CreateQueueTextData = typeof CreateQueueTextData.Type;

export const CreateQueueEmbeddingTypeData = Schema.Struct({
  type: OpenAIEmbeddingQueueType,
  data: Schema.Union(CreateQueueURLData, CreateQueueTextData),
}).annotations({
  title: "CreateQueueURLTypeData",
});

export type CreateQueueEmbeddingTypeData =
  typeof CreateQueueEmbeddingTypeData.Type;

export const CreateQueueTextTypeData = Schema.Struct({
  type: OpenAISummarizeQueueType,
  data: CreateQueueTextData,
}).annotations({
  title: "CreateQueueText",
});
export type CreateQueueTextTypeData = typeof CreateQueueTextTypeData.Type;

const CreateQueueData = Schema.Union(
  CreateEventFromTextQueueData,
  CreateQueueTextData,
  CreateQueueURLData,
  CreateEventFromURLQueueData,
  CreateEventFromLinksQueueData,
  UpdateEventQueueData,
  UpdateEntitiesFromURLQueueData,
  EnrichResourceQueueData,
).annotations({
  title: "CreateQueueData",
});

export const CreateQueue = Schema.Struct({
  id: UUID,
  result: OptionFromNullishToNull(Schema.String),
  prompt: OptionFromNullishToNull(Schema.String),
  data: CreateQueueData,
}).annotations({
  title: "CreateQueue",
});

export type CreateQueue = typeof CreateQueue.Type;

export const UpdateEntitiesFromURLTypeData = Schema.Struct({
  type: OpenAIUpdateEntitiesFromURLType,
  data: UpdateEntitiesFromURLQueueData,
}).annotations({ title: "UpdateEntitiesFromURLTypeData" });

export type UpdateEntitiesFromURLTypeData =
  typeof UpdateEntitiesFromURLTypeData.Type;

export const CreateQueueTypeData = Schema.Union(
  ...EventQueue.members,
  CreateQueueEmbeddingTypeData,
  CreateQueueTextTypeData,
  UpdateEntitiesFromURLTypeData,
  EnrichResourceTypeData,
);
export type CreateQueueTypeData = typeof CreateQueueTypeData.Type;

export const Queue = Schema.extend(
  Schema.Struct({
    id: UUID,
    result: Schema.Union(Schema.String, Schema.Null, Schema.Any),
    prompt: Schema.Union(Schema.String, Schema.Null),
    model: Schema.optional(Schema.Union(Schema.String, Schema.Null)),
    resource: QueueResourceNames,
    status: Status,
    error: Schema.Union(Schema.Object, Schema.Null),
    createdAt: Schema.DateFromString,
    updatedAt: Schema.DateFromString,
    deletedAt: Schema.NullOr(Schema.DateFromString),
  }),
  CreateQueueTypeData,
).annotations({ title: "Queue" });

export type Queue = typeof Queue.Type;
