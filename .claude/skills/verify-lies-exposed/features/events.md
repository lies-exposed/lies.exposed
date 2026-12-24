# Events

An editor creates a dated event in admin; the public site shows it.

## Sub-features

- `event-create` saves an uncategorized event with a title and date.
- `event-web` shows it on its public page.

## How to get to it (user POV)

- Admin sidebar `Events`, then `Create` (`/#/events/create`).
- Public: `http://127.0.0.1:14020/events/<id>`.

## Driving it with verify.mjs

Preconditions: baseline, signed in.

- **Open form.** `v goto admin /#/events/create`, `v wait 'input[name="payload.title"] >> nth=0' 30000`.
- **Save.** `v fill 'input[name="payload.title"] >> nth=0' 'Verify Event'`, `v screenshot event-filled`, `v click 'role=button[name="Save"]'`. `v url` changes to `/#/events/<id>`.
- **Confirm.** `v network /v1/events` shows `201 POST`. `v sql "select id, type, draft, payload from event"` has the title.
- **Public page.** `v goto web /events/<id>`, `v wait 'text=Verify Event' 15000`, `v screenshot event-web`.

## Gotchas

- The create form renders the payload fields twice, so `input[name="payload.title"]` needs `>> nth=0`.
- Choosing another type needs fields this journey does not cover.
