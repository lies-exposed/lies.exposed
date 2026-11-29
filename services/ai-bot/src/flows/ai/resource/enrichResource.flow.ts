import { AgentChatService } from "@liexp/backend/lib/services/agent-chat/agent-chat.service.js";
import { fp, pipe } from "@liexp/core/lib/fp/index.js";
import { ACTORS } from "@liexp/io/lib/http/Actor.js";
import { GROUPS } from "@liexp/io/lib/http/Group.js";
import { LINKS } from "@liexp/io/lib/http/Link.js";
import { MEDIA } from "@liexp/io/lib/http/Media/Media.js";
import {
  UpdateActorAgentOutput,
  UpdateGroupAgentOutput,
  UpdateLinkAgentOutput,
  UpdateMediaAgentOutput,
} from "@liexp/io/lib/http/Queue/index.js";
import { type EnrichResourceTypeData } from "@liexp/io/lib/http/Queue/index.js";
import {
  ENRICH_RESOURCE_PROMPT,
  type EnrichResourceKind,
} from "@liexp/shared/lib/providers/openai/prompts/resource.prompts.js";
import { toAIBotError } from "../../../common/error/index.js";
import { type ClientContext } from "../../../context.js";
import { type JobProcessRTE } from "#services/job-processor/job-processor.service.js";

/**
 * Resource key of the enrich proposal: which output schema to ask the agent
 * for, and therefore which fields the worker is allowed to fill. Derived from
 * the queue resource so one queue type covers link/actor/group/media.
 */
const resourceKeyOf = (resource: string): EnrichResourceKind | undefined => {
  if (resource === LINKS.literals[0]) return "link";
  if (resource === ACTORS.literals[0]) return "actor";
  if (resource === GROUPS.literals[0]) return "group";
  if (resource === MEDIA.literals[0]) return "media";
  return undefined;
};

const OUTPUT_SCHEMAS = {
  link: UpdateLinkAgentOutput,
  actor: UpdateActorAgentOutput,
  group: UpdateGroupAgentOutput,
  media: UpdateMediaAgentOutput,
} as const;

export const enrichResourceFlow: JobProcessRTE<EnrichResourceTypeData, unknown> =
  (job) => {
    const key = resourceKeyOf(job.resource);
    if (!key) {
      return fp.RTE.left(
        toAIBotError(
          new Error(
            `openai-enrich-resource does not support the "${job.resource}" resource`,
          ),
        ),
      );
    }

    const message = job.prompt
      ? `${job.prompt}${job.question ? `\n\n${job.question}` : ""}`
      : `${ENRICH_RESOURCE_PROMPT({
          vars: { resource: key, id: job.data.id },
        })}${job.question ? `\n\n${job.question}` : ""}`;

    return pipe(
      AgentChatService.getStructuredOutput<ClientContext, unknown>({
        message,
        conversationId: null,
        model: job.model ?? undefined,
        schema: OUTPUT_SCHEMAS[key],
      }),
      fp.RTE.mapLeft(toAIBotError),
    );
  };
