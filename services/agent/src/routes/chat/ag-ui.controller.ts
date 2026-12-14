import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { RunAgentInputSchema } from "@ag-ui/core/schemas";
import { EventEncoder } from "@ag-ui/encoder";
import { authenticationHandler } from "@liexp/backend/lib/express/middleware/auth.middleware.js";
import { ChatRequest } from "@liexp/io/lib/http/Chat.js";
import { type AuthUser } from "@liexp/io/lib/http/auth/AuthUser.js";
import { AdminRead } from "@liexp/io/lib/http/auth/permissions/index.js";
import { Schema } from "effect";
import express from "express";
import * as O from "fp-ts/lib/Option.js";
import { toAgUiEvents } from "#flows/chat/chat.ag-ui.js";
import { getChatConversation } from "#flows/chat/chat.flow.js";
import { sendChatMessageStream } from "#flows/chat/chat.stream.flow.js";
import { abortOnDisconnect } from "#routes/chat/abortOnDisconnect.js";
import { type Route } from "#routes/route.types.js";

/** The `ChatRequest` options AG-UI carries in `forwardedProps` */
const decodeChatOptions = Schema.decodeUnknownEither(
  Schema.Struct({
    agent_type: ChatRequest.fields.agent_type,
    aiConfig: ChatRequest.fields.aiConfig,
    resource_context: ChatRequest.fields.resource_context,
    resource_link: ChatRequest.fields.resource_link,
  }),
);

/** AG-UI endpoint for the assistant-ui chat. A user message already stored is a retry. */
export const MakeAgUiRoute: Route = (r, ctx) => {
  r.post(
    "/chat/ag-ui",
    express.json({ limit: "5mb" }),
    authenticationHandler([AdminRead.literals[0]])(ctx),
    async (req, res, next) => {
      const input = RunAgentInputSchema.safeParse(req.body);
      const last = input.data?.messages.findLast((m) => m.role === "user");
      const options = decodeChatOptions(input.data?.forwardedProps ?? {});
      if (
        !input.success ||
        typeof last?.content !== "string" ||
        options._tag === "Left"
      ) {
        res.status(400).json({ error: "Invalid AG-UI run input" });
        return;
      }

      const { threadId, runId } = input.data;
      const userId =
        (req as express.Request & { user?: AuthUser }).user?.id ?? null;
      // before any await, so a disconnect in the meantime is not missed
      const signal = abortOnDisconnect(res);
      const stored = await getChatConversation(userId, threadId)(ctx)();
      if (stored._tag === "Left") {
        next(stored.left);
        return;
      }
      const regenerate =
        O.isSome(stored.right) &&
        stored.right.value.messages.some(
          (m) => m.role === "user" && m.id === last.id,
        );

      const events = sendChatMessageStream({
        ...options.right,
        message: last.content,
        conversation_id: threadId,
        userMessageId: last.id,
        regenerate,
        userId,
        signal,
      })(ctx);

      const encoder = new EventEncoder();
      res.setHeader("Content-Type", "text/event-stream");
      pipeline(
        Readable.from(
          (async function* () {
            for await (const event of toAgUiEvents(events, {
              threadId,
              runId,
            })) {
              yield encoder.encode(event);
            }
          })(),
        ),
        res,
      ).catch((error) => {
        ctx.logger.warn.log("AG-UI stream closed early: %O", error);
        if (!res.headersSent) next(error);
      });
    },
  );
};
