# Keywords

An editor creates a tag in admin; the public site has a page for it.

## Sub-features

- `keyword-create` saves a tag and color.
- `keyword-web` shows the tag on its public page.

## How to get to it (user POV)

- Admin sidebar `Keywords`, then `Create` (`/#/keywords/create`).
- Public: `http://127.0.0.1:14020/keywords/<id>`.

## Driving it with verify.mjs

Preconditions: baseline, signed in, no keyword `verifykeyword`.

- **Open form.** `v goto admin /#/keywords/create`, `v wait 'input[name="tag"]' 30000`, `v screenshot keyword-empty`. `Save` is disabled.
- **Save.** `v fill 'input[name="tag"]' verifykeyword`, `v click 'role=button[name="Save"]'`, `v wait 'role=button[name="Delete"]' 15000`. `v url` changes to `/#/keywords/<id>`.
- **Confirm.** `v network /v1/keywords` shows `201 POST` with the tag in the body. `v sql "select id, tag, color from keyword"` has one row.
- **Public page.** `v goto web /keywords/<id>`, `v wait 'text=#verifykeyword' 15000`, `v screenshot keyword-web`.

## Gotchas

- The tag must be one word of letters and digits to stay as typed.
- The color is pre-filled at random; do not assert a particular one.
