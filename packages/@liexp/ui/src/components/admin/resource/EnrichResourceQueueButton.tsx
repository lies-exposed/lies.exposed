import { type QueueResourceNames } from "@liexp/io/lib/http/Queue/index.js";
import { OpenAIEnrichResourceQueueType } from "@liexp/io/lib/http/Queue/resource/EnrichResourceQueue.js";
import type * as React from "react";
import { OpenAIEmbeddingJobButton } from "../media/OpenAIJobButton.js";

const QUEUE_TYPE = OpenAIEnrichResourceQueueType.literals[0];

const DESCRIPTIONS: Record<string, string> = {
  links:
    "AI will read the link's own URL and its events' sources, propose a title, description and publish date, and the keywords still missing. The result is reviewed in the queue before it is applied.",
  actors:
    "AI will read the actor's linked events and their sources, propose a biography, birth and death dates. The result is reviewed in the queue before it is applied.",
  groups:
    "AI will read the group's linked events and their sources, propose a summary and start/end dates. The result is reviewed in the queue before it is applied.",
  media:
    "AI will read the media content, propose a label, description and keywords. The result is reviewed in the queue before it is applied.",
};

const LABELS: Record<string, string> = {
  links: "AI Enrich Link",
  actors: "AI Enrich Actor",
  groups: "AI Enrich Group",
  media: "AI Enrich Media",
};

export interface EnrichResourceQueueButtonProps {
  resource: QueueResourceNames;
}

/**
 * Resource side of the `openai-enrich-resource` queue: one button for link,
 * actor, group and media edits. The payload is only the record id — the agent
 * reads the record itself (see the `resource-enrich` skill) and the proposal
 * lands in the admin queue, where it is reviewed before "process queue job".
 */
export const EnrichResourceQueueButton: React.FC<
  EnrichResourceQueueButtonProps
> = ({ resource }) => {
  return (
    <OpenAIEmbeddingJobButton
      label={LABELS[resource] ?? "AI Enrich"}
      description={DESCRIPTIONS[resource]}
      type={QUEUE_TYPE}
      resource={resource}
      transformValue={(record) => ({ id: record.id })}
    />
  );
};
