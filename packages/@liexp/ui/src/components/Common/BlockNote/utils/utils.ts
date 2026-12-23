import { BlockNoteEditor } from "@blocknote/core";
import { fp } from "@liexp/core/lib/fp/index.js";
// import {
//   type BNBlock,
//   type BNEditorDocument,
//   type BNESchemaEditor,
// } from "@liexp/shared/lib/providers/blocknote/index.js";
import { type BlockNoteDocument } from "@liexp/io/lib/http/Common/BlockNoteDocument.js";
import { uuid } from "@liexp/io/lib/http/Common/UUID.js";
import {
  toInitialValue,
  toParagraph,
} from "@liexp/shared/lib/providers/blocknote/utils.js";
import { type TaskEither } from "fp-ts/lib/TaskEither.js";
import { schema } from "../EditorSchema.js";

/**
 * BlockNote's editor constructor fails (and reports "Error creating document
 * from blocks passed as `initialContent`") for block shapes our loose
 * `BlockNoteDocument` validation accepts but the editor schema doesn't know:
 *
 * - an empty array (the create form default) — BlockNote requires a non-empty
 *   array of blocks;
 * - blocks whose `type` is not in the editor schema (e.g. the removed
 *   "image" block, or any custom type);
 * - blocks with missing/invalid `id`, `props`, `content` or `children`.
 *
 * `normalizeBlocks` accepts any of those shapes and returns a document the
 * editor schema understands: unknown block types fall back to "paragraph",
 * missing fields get sane defaults, and children are normalized recursively.
 */
export const normalizeBlocks = (v: unknown): BlockNoteDocument => {
  const knownTypes = new Set(Object.keys(schema.blockSpecs));

  const normalizeInlineContent = (item: unknown): unknown => {
    if (typeof item === "string") {
      return item;
    }
    if (
      item &&
      typeof item === "object" &&
      typeof (item as { type?: unknown }).type === "string"
    ) {
      return item;
    }
    const text =
      item === null || item === undefined
        ? ""
        : typeof item === "number" ||
            typeof item === "boolean" ||
            typeof item === "bigint"
          ? String(item)
          : (JSON.stringify(item) ?? "");
    return { type: "text", text, styles: {} };
  };

  const normalizeContent = (content: unknown): unknown => {
    if (typeof content === "string") {
      return content;
    }
    if (Array.isArray(content)) {
      return content.map(normalizeInlineContent);
    }
    if (
      content &&
      typeof content === "object" &&
      typeof (content as { type?: unknown }).type === "string"
    ) {
      return content;
    }
    return [];
  };

  const normalizeBlock = (block: unknown): BlockNoteDocument[number] => {
    if (!block || typeof block !== "object" || Array.isArray(block)) {
      return toParagraph("") as BlockNoteDocument[number];
    }
    const b = block as Record<string, unknown>;
    return {
      type:
        typeof b.type === "string" && knownTypes.has(b.type)
          ? b.type
          : "paragraph",
      id: typeof b.id === "string" && b.id.length > 0 ? b.id : uuid(),
      props:
        b.props && typeof b.props === "object" && !Array.isArray(b.props)
          ? b.props
          : {},
      content: normalizeContent(b.content),
      children: Array.isArray(b.children) ? b.children.map(normalizeBlock) : [],
    } as BlockNoteDocument[number];
  };

  const blocks = (Array.isArray(v) ? v : [v]).map(normalizeBlock);
  return (blocks.length > 0 ? blocks : [toParagraph("")]) as BlockNoteDocument;
};

export const toInitialContent = (
  v: unknown,
): { initialContent?: BlockNoteDocument } => {
  const initialValue = toInitialValue(v);
  if (initialValue) {
    return { initialContent: normalizeBlocks(initialValue) };
  }
  return {};
};

export const toBNDocument = async (
  v: unknown,
): Promise<BlockNoteDocument | null> => {
  const editor = BlockNoteEditor.create({ schema });

  if (typeof v === "string") {
    const result = editor.tryParseHTMLToBlocks(v);
    return result as unknown as BlockNoteDocument;
  } else {
    const initialValue = toInitialValue(v);
    if (initialValue) {
      return normalizeBlocks(initialValue);
    }
  }
  return Promise.resolve(null);
};

export const toBNDocumentTE = (
  v: unknown,
): TaskEither<Error, BlockNoteDocument | null> =>
  fp.TE.tryCatch(() => toBNDocument(v), fp.E.toError);
