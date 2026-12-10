---
name: resource-enrich
description: Propose what should change on an existing link, actor, group or media record — read its own fields, scrape the sources already attached to it, diff every field, resolve keyword names to identifiers, answer with the proposed values; writes nothing
triggers: [enrich link, enrich actor, enrich group, enrich media, enrich resource, fill missing fields, complete this record, what is missing from this link]
agents: [auto, platform]
---

# Resource Enrich

**Read-only.** No `create*` / `edit*` call in this workflow — not on the record, not on a keyword. You produce a proposal; a human applies it (via "process queue job" in the admin). Writing an existing record from a new source is a different task: use `event-update-from-source`.

## 1. Read the record

Use the lookup for your resource type:

```
find_links({ "ids": ["<uuid>"] })       // url, title, description, publishDate, keywords
find_actors({ "ids": ["<uuid>"] })      // fullName, bornOn, diedOn, excerpt, memberIn
find_groups({ "ids": ["<uuid>"] })      // name, kind, startDate, endDate, excerpt, members
find_media({ "ids": ["<uuid>"] })       // label, description, type, location
```

`excerpt` comes back as a rich-text document: convert it with `block_note_to_text({ "blocknote": ... })` before comparing text; do not guess from the JSON.

## 2. Read the sources already attached to this record

- **link** → its own `url`: `webScraping({ "url": "<url>" })`.
- **actor / group** → the events it is attached to: `find_events({ "actors": ["<uuid>"], "end": 50 })` for an actor, `find_events({ "groups": ["<uuid>"], "end": 50 })` for a group. Then `find_links({ "ids": [...] })` for those events' `links` and one `webScraping` per link url.
- **media** → its `location` (a PDF or page is readable with `webScraping`; an image/video you cannot read, so rely on the existing label and description).

Use only sources the record already has. If it has none, say so and stop — do not search the web for a better source, do not add one. Never put a URL inside a proposed value.

## 3. Diff field by field

Compare the sources against what is stored:

- **link**: `title`, `description`, `publishDate`, keywords.
- **actor**: `bornOn`, `diedOn` (and the biography text for `description`).
- **group**: `startDate`, `endDate` (and the summary text for `description`).
- **media**: `label`, `description`, keywords.

Rules, identical to `event-enrich`:

- Empty in the record, stated in a source → propose it.
- Filled and contradicted → propose the new value only when the source is stronger (primary document, court record, official filing, first-hand statement). Otherwise keep the current value and report the conflict in prose.
- A date is when it happened (or was published), not when it was reported; a source giving a tighter date counts.
- Never propose removing an existing keyword or relation because one source does not mention it. Relations are additive.
- A fact no source supports stays null: never invent values, dates or identifiers.

## 4. Resolve keywords to identifiers (link and media only)

Actors and groups have no keyword relation — leave keywords out of their answer entirely.

```
find_keywords({ "q": "<term>" })
```

Return the `id` each lookup gave you; never a name, never an invented or example UUID. One lookup per term; several close matches → keep the one whose other usage agrees, and if you cannot tell them apart report it as ambiguous. Not found → do not invent one and do not create it: omit it and say in prose that the keyword does not exist yet.

## 5. Answer

The final message is the output: write out every proposed value and every identifier in full, because nothing else survives this run. No tool call, no "see above", no abbreviations. Use exactly these keys for your resource:

```
// link
title: <proposed title or null>
description: <proposed description or null>
publishDate: <YYYY-MM-DD or null>
keywords: [<keyword UUIDs to add>]

// actor
description: <biography text in plain text, or null>
bornOn: <YYYY-MM-DD or null>
diedOn: <YYYY-MM-DD or null>

// group
description: <summary text in plain text, or null>
startDate: <YYYY-MM-DD or null>
endDate: <YYYY-MM-DD or null>

// media
label: <proposed label or null>
description: <proposed description or null>
keywords: [<keyword UUIDs to add>]
```

A value you did not extract is `null` — that means "leave it alone", not "clear it". An empty list means nothing to add. Conflicts you decided not to apply are listed in prose after the block, with the stronger source named.
