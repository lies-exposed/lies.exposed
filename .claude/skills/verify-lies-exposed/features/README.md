# lies.exposed verification map

Read this before driving the app, then use the matching feature file. Commands use the `v` function from [`../SKILL.md`](../SKILL.md).

## Baseline preconditions

- `v start` printed `ready` and `v doctor` passes, on a stack this run started.
- The database is empty apart from the `verify` user. Each journey creates what it needs.
- For admin journeys, run `v login` once.

## Proof and reporting

- Follow the proof standards in `../SKILL.md` (Evidence).
- Name the feature and sub-feature ID with each artifact.
- Report a broken or unreachable path with the command tried and what happened. Another entry point passing does not make it pass.

## Features

| Feature                         | Status at f7d7275                   |
| ------------------------------- | ----------------------------------- |
| [Admin login](./admin-login.md) | works                               |
| [Keywords](./keywords.md)       | create works                        |
| [Events](./events.md)           | create works                        |
| [Actors](./actors.md)           | **create and edit broken in admin** |
| [Links](./links.md)             | **create broken in admin**          |
| [Media upload](./media.md)      | **file upload broken in admin**     |

The status is a dated observation. Re-run the journey instead of trusting it.
