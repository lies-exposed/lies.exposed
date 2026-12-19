# Admin login

An editor signs in to the admin app with username and password and lands on the dashboard.

## Sub-features

- `login-ok` signs in and opens the dashboard.
- `login-bad` refuses a wrong password.

## How to get to it (user POV)

- Open `http://127.0.0.1:14030/#/login`, or any admin page while signed out.

## Driving it with verify.mjs

Preconditions: baseline, not yet signed in.

- **Wrong password.** `v goto admin /#/login`, `v fill 'input[name="username"]' verify`, `v fill 'input[name="password"]' wrong-password`, `v click 'role=button[name="Sign in"]'`. `v network /users/login` shows a 4xx and `v url` still ends in `/#/login`.
- **Sign in.** `v login` fills the same form with the seeded user. `v url` ends in `/#/`.
- **Proof.** `v wait 'role=menuitem[name="Actors"]' 15000`, `v screenshot admin-dashboard`, `v network /users/login` shows `201`.

## Gotchas

- Login is limited to 10 attempts per username per 15 minutes. `doctor` and `api` log in too. A fresh stack resets the count.
- The token lives in `localStorage` key `auth`, so it survives `goto`. There is no signed-out state again without a new stack.
