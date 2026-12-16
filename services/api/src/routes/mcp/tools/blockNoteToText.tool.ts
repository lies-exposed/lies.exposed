import { BLOCK_NOTE_TO_TEXT } from "@liexp/backend/lib/providers/ai/toolNames.constants.js";
import { BlockNoteDocument } from "@liexp/io/lib/http/Common/BlockNoteDocument.js";
import { getTextContents } from "@liexp/shared/lib/providers/blocknote/getTextContents.js";
import { isValidValue } from "@liexp/shared/lib/providers/blocknote/isValidValue.js";
import { type McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { Schema } from "effect";
import { defineMcpTool } from "./helpers.js";

export const registerBlockNoteTools = (server: McpServer) => {
  const blockNoteToTextTool = defineMcpTool(
    Schema.Struct({
      blocknote: BlockNoteDocument.annotations({
        description:
          "BlockNote JSON document to convert to plain text (usually from 'excerpt' or 'body' fields)",
      }),
    }),
    ({ blocknote }) => {
      if (!isValidValue(blocknote)) {
        throw new Error("Invalid BlockNote document");
      }
      return Promise.resolve({
        content: [
          {
            text: getTextContents(blocknote),
            type: "text" as const,
          },
        ],
      });
    },
  );

  server.registerTool(
    BLOCK_NOTE_TO_TEXT,
    {
      description: "Convert BlockNote JSON to plain text.",
      annotations: { readOnlyHint: true },
      inputSchema: blockNoteToTextTool.inputSchema,
    },
    blockNoteToTextTool.handler,
  );
};
