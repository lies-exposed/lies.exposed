# Actors

An editor creates and edits a person in admin; the public site shows their profile.

## Sub-features

- `actor-create` saves a new actor from the admin form.
- `actor-edit` changes an existing actor's name.
- `actor-web` shows the profile page.

## How to get to it (user POV)

- Admin sidebar `Actors`, then `Create` (`/#/actors/create`) or a list row (`/#/actors/<id>`).
- Public: `http://127.0.0.1:14020/actors/<id>`.

## Driving it with verify.mjs

Preconditions: baseline, signed in.

- **Create.** `v goto admin /#/actors/create`, `v wait 'input[name="fullName"]' 30000`, `v fill 'input[name="fullName"]' 'Verify Person'`, `v click 'role=button[name="Save"]'`. Expected: the edit page and `201 POST /v1/actors` in `v network /v1/actors`.
- **Fixture for edit.** `v api POST /v1/actors '{"username":"verify-fixture","fullName":"Verify Fixture","color":"a3862d","nationalities":[],"excerpt":[{"id":"a","type":"paragraph","props":{},"content":[{"type":"text","text":"Seeded excerpt.","styles":{}}],"children":[]}]}'`. This is setup, not proof of `actor-create`.
- **Edit.** `v goto admin /#/actors/<id>`, `v wait 'input[name="fullName"]' 30000`, `v fill 'input[name="fullName"]' 'Verify Edited'`, `v click 'role=button[name="Save"]'`. Expected: `200 PUT /v1/actors/<id>` and the new name in `v sql "select \"fullName\" from actor"`.
- **Public page.** `v goto web /actors/<id>`, `v wait 'text=Verify Fixture' 15000`, `v screenshot actor-web`.

## Gotchas

- **`actor-create` fails at f7d7275** (seen 2026-12-19). The form shows no `excerpt` or `body` editor (`BlockNoteInput` renders nothing without a record), sends `"excerpt":[]`, and the API rejects it: `400 POST /v1/actors` and a `Request failed with status code 400` toast.
- **`actor-edit` fails at f7d7275** for an actor without an avatar (seen 2026-12-19). Save first sends `400 POST /v1/media` with no URL or type, and no `PUT` follows. The seeded database has no media, so the fixture above has no avatar.
- `color` is sent without `#`.
