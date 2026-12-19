import { Schema } from "effect";

export const BlockNoteBlock = Schema.Struct({
  type: Schema.Any,
  id: Schema.String,
  props: Schema.Any,
  content: Schema.Any,
  children: Schema.mutable(Schema.Array(Schema.Any)),
}).annotations({ identifier: "BlockNoteBlock" });

export type BlockNoteBlock = typeof BlockNoteBlock.Type;

export const BlockNoteDocument = Schema.mutable(Schema.Array(BlockNoteBlock))
  .pipe(
    Schema.filter(
      // An empty array is a valid (empty) document; a non-empty one must have a
      // block whose `type` is a string.
      (s) => s.length === 0 || typeof s[0].type === "string",
    ),
  )
  .pipe(Schema.brand("BlockNoteDocument"))
  .annotations({
    title: "BlockNoteDocument",
    identifier: "BlockNoteDocument",
  });

export type BlockNoteDocument = typeof BlockNoteDocument.Type;
