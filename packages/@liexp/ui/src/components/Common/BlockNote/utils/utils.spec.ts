import { describe, expect, it } from "vitest";
import { normalizeBlocks, toInitialContent } from "./utils.js";

describe("normalizeBlocks", () => {
  it("turns an empty array into a single paragraph (the create-form default)", () => {
    const doc = normalizeBlocks([]);

    expect(doc).toHaveLength(1);
    expect(doc[0].type).toBe("paragraph");
    expect(doc[0].id).toBeTruthy();
    expect(doc[0].children).toEqual([]);
  });

  it("maps block types unknown to the editor schema to paragraphs", () => {
    // "image" is removed from defaultBlockSpecs in EditorSchema, so a document
    // carrying it would otherwise make BlockNoteEditor throw.
    const doc = normalizeBlocks([
      { type: "image", id: "1", props: {}, content: [], children: [] },
      {
        type: "some-custom-type",
        id: "2",
        props: {},
        content: [],
        children: [],
      },
    ]);

    expect(doc.map((b) => b.type)).toEqual(["paragraph", "paragraph"]);
  });

  it("fills in missing id, props, content and children", () => {
    const doc = normalizeBlocks([{ type: "heading" }]);

    expect(doc).toHaveLength(1);
    expect(doc[0].type).toBe("heading");
    expect(typeof doc[0].id).toBe("string");
    expect(doc[0].id.length).toBeGreaterThan(0);
    expect(doc[0].props).toEqual({});
    expect(doc[0].content).toEqual([]);
    expect(doc[0].children).toEqual([]);
  });

  it("keeps known block types and normalizes nested children recursively", () => {
    const doc = normalizeBlocks([
      {
        type: "paragraph",
        id: "parent",
        props: { textColor: "default" },
        content: [{ type: "text", text: "hello", styles: {} }],
        children: [
          { type: "nested-unknown-type", id: 42, props: "nope" },
          "a bare string block",
        ],
      },
    ]);

    const parent = doc[0];
    expect(parent.type).toBe("paragraph");
    expect(parent.id).toBe("parent");
    expect(parent.props).toEqual({ textColor: "default" });
    expect(parent.children).toHaveLength(2);
    expect(parent.children[0].type).toBe("paragraph");
    expect(typeof parent.children[0].id).toBe("string");
    expect(parent.children[0].props).toEqual({});
    expect(parent.children[1].type).toBe("paragraph");
  });

  it("normalizes inline content items", () => {
    const doc = normalizeBlocks([
      {
        type: "paragraph",
        id: "1",
        content: [
          "plain string",
          { type: "text", text: "styled", styles: {} },
          42,
        ],
      },
    ]);

    const content = doc[0].content as unknown[];
    expect(content).toHaveLength(3);
    expect(content[0]).toBe("plain string");
    expect(content[1]).toEqual({ type: "text", text: "styled", styles: {} });
    expect(content[2]).toEqual({ type: "text", text: "42", styles: {} });
  });

  it("keeps string and typed-object block content", () => {
    const doc = normalizeBlocks([
      { type: "paragraph", id: "a", content: "hello" },
      {
        type: "paragraph",
        id: "b",
        content: { type: "tableContent", rows: [] },
      },
    ]);

    expect(doc[0].content).toBe("hello");
    expect(doc[1].content).toEqual({ type: "tableContent", rows: [] });
  });
});

describe("toInitialContent", () => {
  it("returns a valid document for an empty array", () => {
    const { initialContent } = toInitialContent([]);

    expect(initialContent).toBeDefined();
    expect(initialContent).toHaveLength(1);
    expect(initialContent?.[0].type).toBe("paragraph");
  });

  it("converts a plain string into one paragraph per line", () => {
    const { initialContent } = toInitialContent("Hello\nWorld");

    expect(initialContent).toHaveLength(2);
    expect(initialContent?.map((b) => b.type)).toEqual([
      "paragraph",
      "paragraph",
    ]);
  });

  it("returns no initial content for values that are not documents", () => {
    expect(toInitialContent(123)).toEqual({});
    expect(toInitialContent(null)).toEqual({});
  });
});
