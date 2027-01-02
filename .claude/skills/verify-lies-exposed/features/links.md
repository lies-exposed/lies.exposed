# Links

An editor saves a source URL in admin so events can cite it.

## Sub-features

- `link-create` saves a URL with a description.
- `link-web` shows the link's public page.

## How to get to it (user POV)

- Admin sidebar `Links`, then `Create` (`/#/links/create`).
- Public: `http://127.0.0.1:14020/links/<id>`.

## Driving it with verify.mjs

Preconditions: baseline, signed in.

- **Open form.** `v goto admin /#/links/create`, `v wait 'input[name="url"]' 30000`.
- **Save.** `v fill 'input[name="url"]' http://127.0.0.1:14020/about`, `v fill 'input[name="description"], textarea[name="description"]' 'Verification link'`, `v click 'role=button[name="Save"]'`. Expected: `200 POST /v1/links` and a row in `v sql "select id, url from link"`.
- **Public page.** `v goto web /links/<id>`, `v screenshot link-web`.

## Gotchas

- **`link-create` fails at f7d7275** (seen 2026-12-19). `400 POST /v1/links` and a `Request failed with status code 400` toast: the API requires `status`, which the create form does not send.
- The API fetches the URL to read its title. Use a local URL as above so the server does not call the internet.
