# Changelog

## [0.12.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.11.0...@liexp/shared@0.12.0) (2027-01-02)


### Features

* **chat:** list every tool the agent has available ([#4401](https://github.com/lies-exposed/lies.exposed/issues/4401)) ([345747a](https://github.com/lies-exposed/lies.exposed/commit/345747a71de1daa080a58fafedd79f1efed0601d))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.12.0
    * @liexp/io bumped to 0.12.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.12.0
    * @liexp/test bumped to 0.12.0

## [0.11.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.10.0...@liexp/shared@0.11.0) (2026-12-22)


### Bug Fixes

* **ui:** show excerpt/body editors on the actor create form (HOM-1932) ([#4332](https://github.com/lies-exposed/lies.exposed/issues/4332)) ([56bdd18](https://github.com/lies-exposed/lies.exposed/commit/56bdd185cac4fe560534c8edc179babf873da742))


### Miscellaneous

* **deps:** bump eslint deps to latest patches ([#4292](https://github.com/lies-exposed/lies.exposed/issues/4292)) ([5dc39cc](https://github.com/lies-exposed/lies.exposed/commit/5dc39cc60240a207cc356aa29a0395ca492dbbd7))
* **deps:** bump vitest deps to latest patches ([#4291](https://github.com/lies-exposed/lies.exposed/issues/4291)) ([8836888](https://github.com/lies-exposed/lies.exposed/commit/8836888e6b10ff078a535b7c83275d2d6f27ab86))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.11.0
    * @liexp/io bumped to 0.11.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.11.0
    * @liexp/test bumped to 0.11.0

## [0.10.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.9.0...@liexp/shared@0.10.0) (2026-12-11)


### Features

* **admin:** AI Enrich button for links, actors, groups and media ([#4231](https://github.com/lies-exposed/lies.exposed/issues/4231)) ([dba615d](https://github.com/lies-exposed/lies.exposed/commit/dba615d50f6f68256a421e39deb08846fd1e70a0))
* **agent,admin:** link chat conversations to platform records ([#4249](https://github.com/lies-exposed/lies.exposed/issues/4249)) ([c7a300f](https://github.com/lies-exposed/lies.exposed/commit/c7a300f56013e893eae8812cbf6ae75ecc983e48))
* **ai-bot,shared:** update-event flow uses the event-enrich skill and schema ([#4224](https://github.com/lies-exposed/lies.exposed/issues/4224)) ([2ba05ca](https://github.com/lies-exposed/lies.exposed/commit/2ba05ca4a4858bbe586b9f7e8c18253f2623dd51))
* **api:** GET /networks/temporal endpoint (HOM-1802) ([#4278](https://github.com/lies-exposed/lies.exposed/issues/4278)) ([dc2a5a4](https://github.com/lies-exposed/lies.exposed/commit/dc2a5a48ec6fcefdfa13fc359390203ed81e2978))
* **io,shared:** event extraction output schema and merge helper ([#4221](https://github.com/lies-exposed/lies.exposed/issues/4221)) ([4b9c989](https://github.com/lies-exposed/lies.exposed/commit/4b9c989d10daf1c4ca0dde8157dcb65d9233a32c))
* **shared,worker:** migrate slate excerpts and bodies to blocknote ([#4227](https://github.com/lies-exposed/lies.exposed/issues/4227)) ([903928f](https://github.com/lies-exposed/lies.exposed/commit/903928f3cec6477eee385621acb6c2cdfbaea859))


### Bug Fixes

* **shared,api:** make MCP paging accept start/end as number or string ([#4232](https://github.com/lies-exposed/lies.exposed/issues/4232)) ([fbaf5fd](https://github.com/lies-exposed/lies.exposed/commit/fbaf5fd3157fd74fd9f2cef156c3c8b691a65f08))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.10.0
    * @liexp/io bumped to 0.10.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.10.0
    * @liexp/test bumped to 0.10.0

## [0.9.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.8.0...@liexp/shared@0.9.0) (2026-11-23)


### Features

* **react:** migrate monorepo to React 19 ([#4183](https://github.com/lies-exposed/lies.exposed/issues/4183)) ([b00e204](https://github.com/lies-exposed/lies.exposed/commit/b00e2042d4215efb07872a444754cb14764fa711))


### Bug Fixes

* **shared:** replace any casts with proper types ([#4069](https://github.com/lies-exposed/lies.exposed/issues/4069)) ([75799f5](https://github.com/lies-exposed/lies.exposed/commit/75799f59c413dc1ecc0961743c85f62234c836bc))
* **shared:** replace remaining any casts in test files with proper types (HOM-1393) ([#4081](https://github.com/lies-exposed/lies.exposed/issues/4081)) ([5b4901b](https://github.com/lies-exposed/lies.exposed/commit/5b4901b107f04724eb7d5c26826f03febc702139))
* **ui:** type BlockNote plugins, editor, and admin media components ([#4030](https://github.com/lies-exposed/lies.exposed/issues/4030)) ([1ff105c](https://github.com/lies-exposed/lies.exposed/commit/1ff105ceee06c5f51aceb436953cb13a43db1b96))


### Miscellaneous

* addressed errors reported by 'pnpm peers check' ([#4166](https://github.com/lies-exposed/lies.exposed/issues/4166)) ([b97fc8e](https://github.com/lies-exposed/lies.exposed/commit/b97fc8eb1529d79602c6e376ccdfcf40fc4d5153))
* enable vitest fsModuleCache and tune isolation ([#4006](https://github.com/lies-exposed/lies.exposed/issues/4006)) ([06cada1](https://github.com/lies-exposed/lies.exposed/commit/06cada1a3c0e5eaa979e00776e8a967812f604b8))
* **shared:** add comprehensive tests for provider modules ([#3991](https://github.com/lies-exposed/lies.exposed/issues/3991)) ([b8f367f](https://github.com/lies-exposed/lies.exposed/commit/b8f367f08ae85820dfcb5064e6d36d8670bd1a67))
* **shared:** expand helper test coverage for event and social-post modules ([#3996](https://github.com/lies-exposed/lies.exposed/issues/3996)) ([8367c06](https://github.com/lies-exposed/lies.exposed/commit/8367c065bd1d4707b822b9c9bf1cfb04b1f9668a))
* update dev dependencies and remove eslint-disable comments ([#4110](https://github.com/lies-exposed/lies.exposed/issues/4110)) ([7beb247](https://github.com/lies-exposed/lies.exposed/commit/7beb2472dc06a4260ce3c474921ee3ed401fdd83))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.9.0
    * @liexp/io bumped to 0.9.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.9.0
    * @liexp/test bumped to 0.9.0

## [0.8.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.7.0...@liexp/shared@0.8.0) (2026-11-07)


### Bug Fixes

* **ai-bot:** make AI queue jobs reliable and stop corrupting entities ([#3987](https://github.com/lies-exposed/lies.exposed/issues/3987)) ([271e036](https://github.com/lies-exposed/lies.exposed/commit/271e036296e24dc35aefc0d732a0f45a24279cd8))


### Miscellaneous

* bump pnpm 12 ([#3981](https://github.com/lies-exposed/lies.exposed/issues/3981)) ([4eb0322](https://github.com/lies-exposed/lies.exposed/commit/4eb0322b7081ee4620ba42ac1217c15cd75ed019))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.8.0
    * @liexp/io bumped to 0.8.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.8.0
    * @liexp/test bumped to 0.8.0

## [0.7.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.6.1...@liexp/shared@0.7.0) (2026-10-28)


### Features

* **agent:** add CLI commands for SocialPost, Graph, Keyword, and Setting ([#3929](https://github.com/lies-exposed/lies.exposed/issues/3929)) ([872d506](https://github.com/lies-exposed/lies.exposed/commit/872d506c1c139e0a6154d8be1fb4b6a5b8a3dab5))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.7.0
    * @liexp/io bumped to 0.7.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.7.0
    * @liexp/test bumped to 0.7.0

## [0.6.1](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.6.0...@liexp/shared@0.6.1) (2026-09-23)


### Bug Fixes

* **shared:** treat empty string as valid BlockNote content ([#3877](https://github.com/lies-exposed/lies.exposed/issues/3877)) ([18f2484](https://github.com/lies-exposed/lies.exposed/commit/18f2484686053a31b6b1b2bbec18e411292bbb7c))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.6.1
    * @liexp/io bumped to 0.6.1
  * devDependencies
    * @liexp/eslint-config bumped to 0.6.1
    * @liexp/test bumped to 0.6.1

## [0.6.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.22...@liexp/shared@0.6.0) (2026-09-12)


### Features

* **typeorm:** migrate TypeORM from v0.3 to v1 ([#3847](https://github.com/lies-exposed/lies.exposed/issues/3847)) ([06b671f](https://github.com/lies-exposed/lies.exposed/commit/06b671f842a53b7724b0b0d076c9cc29e8118cd3))


### Miscellaneous

* bump dev deps ([#3846](https://github.com/lies-exposed/lies.exposed/issues/3846)) ([a7b97b4](https://github.com/lies-exposed/lies.exposed/commit/a7b97b4de74bd9a220f1e512d6e9e7e28f8e070c))
* migrate pnpm to v11 and drop corepack ([#3859](https://github.com/lies-exposed/lies.exposed/issues/3859)) ([70b2ba3](https://github.com/lies-exposed/lies.exposed/commit/70b2ba30933f5aba2cb75c2d4cd935deb30e07cb))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.6.0
    * @liexp/io bumped to 0.6.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.6.0
    * @liexp/test bumped to 0.6.0

## [0.5.22](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.21...@liexp/shared@0.5.22) (2026-08-04)


### Bug Fixes

* **shared:** declare y-prosemirror/yjs as real deps for worker prod deploy ([#3787](https://github.com/lies-exposed/lies.exposed/issues/3787)) ([6ff4970](https://github.com/lies-exposed/lies.exposed/commit/6ff4970280f26dd93a9954ec1af7abd18faee96c))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.22
    * @liexp/io bumped to 0.5.22
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.22
    * @liexp/test bumped to 0.5.22

## [0.5.21](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.20...@liexp/shared@0.5.21) (2026-08-01)


### Bug Fixes

* **ci:** pin checkout ref to PR head SHA on pull_request_target ([#3768](https://github.com/lies-exposed/lies.exposed/issues/3768)) ([672a501](https://github.com/lies-exposed/lies.exposed/commit/672a501ff0408e440602b4b189dfc46e6e91b4a3))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.21
    * @liexp/io bumped to 0.5.21
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.21
    * @liexp/test bumped to 0.5.21

## [0.5.20](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.19...@liexp/shared@0.5.20) (2026-07-18)


### Miscellaneous

* **@liexp/shared:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.20
    * @liexp/io bumped to 0.5.20
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.20
    * @liexp/test bumped to 0.5.20

## [0.5.19](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.18...@liexp/shared@0.5.19) (2026-07-13)


### Bug Fixes

* **api:** added model to Queue entity ([#3683](https://github.com/lies-exposed/lies.exposed/issues/3683)) ([43800ab](https://github.com/lies-exposed/lies.exposed/commit/43800ab64e5e6cb5119a4fc87cbf49cd54276cbd))
* optimize agent prompts and tools ([#3698](https://github.com/lies-exposed/lies.exposed/issues/3698)) ([54d739e](https://github.com/lies-exposed/lies.exposed/commit/54d739e1f9769708cda68f213174d2f68d8fe1b7))


### Miscellaneous

* bump @typescript/native-preview to 7.0.0-dev.20260623.1 ([#3701](https://github.com/lies-exposed/lies.exposed/issues/3701)) ([4dcad02](https://github.com/lies-exposed/lies.exposed/commit/4dcad0282789c7dc00eb0cea9d9dbd4e4695a4ca))
* bump tsgo to latest dev tag ([#3724](https://github.com/lies-exposed/lies.exposed/issues/3724)) ([3ae249e](https://github.com/lies-exposed/lies.exposed/commit/3ae249e491a9141651efe3e1ec14edf1eb1947a2))
* migrate to TypeScript 7 and disable eslint-plugin-fp-ts ([#3733](https://github.com/lies-exposed/lies.exposed/issues/3733)) ([28b6f6b](https://github.com/lies-exposed/lies.exposed/commit/28b6f6b097d9c1c4b39cc691992a4ad65e930a2a))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.19
    * @liexp/io bumped to 0.5.19
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.19
    * @liexp/test bumped to 0.5.19

## [0.5.18](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.17...@liexp/shared@0.5.18) (2026-06-11)


### Miscellaneous

* migrate to @typescript/native-preview ([#3583](https://github.com/lies-exposed/lies.exposed/issues/3583)) ([21ec836](https://github.com/lies-exposed/lies.exposed/commit/21ec8365943bd5e8b99a858039799d4eb6985b22))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.18
    * @liexp/io bumped to 0.5.18
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.18
    * @liexp/test bumped to 0.5.18

## [0.5.17](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.16...@liexp/shared@0.5.17) (2026-05-13)


### Miscellaneous

* **@liexp/shared:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.17
    * @liexp/io bumped to 0.5.17
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.17
    * @liexp/test bumped to 0.5.17

## [0.5.16](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.15...@liexp/shared@0.5.16) (2026-05-07)


### Miscellaneous

* **@liexp/shared:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.16
    * @liexp/io bumped to 0.5.16
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.16
    * @liexp/test bumped to 0.5.16

## [0.5.15](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.14...@liexp/shared@0.5.15) (2026-04-30)


### Miscellaneous

* **@liexp/shared:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.15
    * @liexp/io bumped to 0.5.15
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.15
    * @liexp/test bumped to 0.5.15

## [0.5.14](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.13...@liexp/shared@0.5.14) (2026-04-30)


### Bug Fixes

* **io:** video extra includes image extra ([#3557](https://github.com/lies-exposed/lies.exposed/issues/3557)) ([039cd7f](https://github.com/lies-exposed/lies.exposed/commit/039cd7facf96ee8f1bf35a2edc5cb645b9120ff1))
* replaced outdated react-virtualized with @tanstack/react-virtual ([#3584](https://github.com/lies-exposed/lies.exposed/issues/3584)) ([faea031](https://github.com/lies-exposed/lies.exposed/commit/faea0318d4b18cdffb01404161367042333b4205))


### Miscellaneous

* bump eslint to 10.2.1, prettier to 3.8.3 and typescript-eslint to 8.59.0 ([#3576](https://github.com/lies-exposed/lies.exposed/issues/3576)) ([4f39ac5](https://github.com/lies-exposed/lies.exposed/commit/4f39ac53113d22fef6c3076d8e659f94e4b2c605))
* **io:** optimized SocialPostMedia type ([#3558](https://github.com/lies-exposed/lies.exposed/issues/3558)) ([2495049](https://github.com/lies-exposed/lies.exposed/commit/24950491cf1fd6aef31ad1ae9dfc61d33fafe2b2))
* migrate to typescript 6 ([#3599](https://github.com/lies-exposed/lies.exposed/issues/3599)) ([9391d22](https://github.com/lies-exposed/lies.exposed/commit/9391d225cda12ada602cf80b4b7592150cff15ac))
* typescript v6 compatibility steps ([#3555](https://github.com/lies-exposed/lies.exposed/issues/3555)) ([d52a4e8](https://github.com/lies-exposed/lies.exposed/commit/d52a4e8080f1b33aee2cc74f26c286c790a78e3d))
* update pnpm from 10.32.1 to 10.33.0 ([#3534](https://github.com/lies-exposed/lies.exposed/issues/3534)) ([c7b1438](https://github.com/lies-exposed/lies.exposed/commit/c7b1438a4045d8ba222bec8a1103f96986b00817))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.14
    * @liexp/io bumped to 0.5.14
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.14
    * @liexp/test bumped to 0.5.14

## [0.5.13](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.12...@liexp/shared@0.5.13) (2026-04-13)


### Bug Fixes

* **admin:** chat compact conversation and settings from local storage ([#3469](https://github.com/lies-exposed/lies.exposed/issues/3469)) ([2a44f04](https://github.com/lies-exposed/lies.exposed/commit/2a44f0480a11e3893824f2214f2fa7d7356343a7))


### Miscellaneous

* replace vite-tsconfig-paths plugin and remove esbuild conflicts ([#3477](https://github.com/lies-exposed/lies.exposed/issues/3477)) ([de439af](https://github.com/lies-exposed/lies.exposed/commit/de439afc1b62eda0c7bbc0d32612ff07d0c44490))
* **test:** switch unit tests to vmForks pool with groupOrder fixes ([#3505](https://github.com/lies-exposed/lies.exposed/issues/3505)) ([30709af](https://github.com/lies-exposed/lies.exposed/commit/30709af89801c36ebb004209511101c7f10a7fa4))
* use rolldown-vite as pre-step to migrate to v8 ([#3472](https://github.com/lies-exposed/lies.exposed/issues/3472)) ([898d12f](https://github.com/lies-exposed/lies.exposed/commit/898d12fb050ed3b0358ef2c544479eebda31d3b8))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.13
    * @liexp/io bumped to 0.5.13
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.13
    * @liexp/test bumped to 0.5.13

## [0.5.12](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.11...@liexp/shared@0.5.12) (2026-03-20)


### Miscellaneous

* **@liexp/shared:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.12
    * @liexp/io bumped to 0.5.12
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.12
    * @liexp/test bumped to 0.5.12

## [0.5.11](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.10...@liexp/shared@0.5.11) (2026-03-18)


### Miscellaneous

* bump pnpm to 10.32.1 ([#3439](https://github.com/lies-exposed/lies.exposed/issues/3439)) ([7a15bc4](https://github.com/lies-exposed/lies.exposed/commit/7a15bc435542fe86f4c0ada9e52b43765e19bde7))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.11
    * @liexp/io bumped to 0.5.11
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.11
    * @liexp/test bumped to 0.5.11

## [0.5.10](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.9...@liexp/shared@0.5.10) (2026-03-16)


### Bug Fixes

* replace ?? with firstNonEmpty() for string fields that may be empty ([#3409](https://github.com/lies-exposed/lies.exposed/issues/3409)) ([4c30f20](https://github.com/lies-exposed/lies.exposed/commit/4c30f20f7a4a227ee13dad6ba5cec0d27c438989))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.10
    * @liexp/io bumped to 0.5.10
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.10
    * @liexp/test bumped to 0.5.10

## [0.5.9](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.8...@liexp/shared@0.5.9) (2026-03-15)


### Bug Fixes

* **worker:** cache GitHub repo stats in Redis, serve via API endpoint ([#3406](https://github.com/lies-exposed/lies.exposed/issues/3406)) ([31b9802](https://github.com/lies-exposed/lies.exposed/commit/31b98023fb99967892abfd5da7a5ae0277a6ce3f))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.9
    * @liexp/io bumped to 0.5.9
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.9
    * @liexp/test bumped to 0.5.9

## [0.5.8](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.7...@liexp/shared@0.5.8) (2026-03-15)


### Miscellaneous

* **@liexp/shared:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.8
    * @liexp/io bumped to 0.5.8
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.8
    * @liexp/test bumped to 0.5.8

## [0.5.7](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.6...@liexp/shared@0.5.7) (2026-03-15)


### Bug Fixes

* **agent:** partial cli edit body ([#3392](https://github.com/lies-exposed/lies.exposed/issues/3392)) ([12efac3](https://github.com/lies-exposed/lies.exposed/commit/12efac3dac9c2dac94ae27b8ec823aa9adca0ef6))
* **api:** drop old 'body' columns and renamed current 'body2' to 'body' ([#3389](https://github.com/lies-exposed/lies.exposed/issues/3389)) ([9ae4881](https://github.com/lies-exposed/lies.exposed/commit/9ae4881c4ca5fdbc30ac3d77568f59d5c001b1ee))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.7
    * @liexp/io bumped to 0.5.7
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.7
    * @liexp/test bumped to 0.5.7

## [0.5.6](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.5...@liexp/shared@0.5.6) (2026-03-11)


### Bug Fixes

* **agent:** cli events sub-command ([#3370](https://github.com/lies-exposed/lies.exposed/issues/3370)) ([c615dc8](https://github.com/lies-exposed/lies.exposed/commit/c615dc8dbcbfde9cb8671f1c763eceda01472bb2))
* **shared:** use proper common codecs for CLI schemas ([#3371](https://github.com/lies-exposed/lies.exposed/issues/3371)) ([e237ee5](https://github.com/lies-exposed/lies.exposed/commit/e237ee5d6acae99f49117459e4f23ce63ce913d0))
* **shared:** use proper UUID codec for relation ids in MCP schemas ([#3369](https://github.com/lies-exposed/lies.exposed/issues/3369)) ([e5f02c6](https://github.com/lies-exposed/lies.exposed/commit/e5f02c64de8c23611ba9269d66a34ecd3c3779a4))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.6
    * @liexp/io bumped to 0.5.6
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.6
    * @liexp/test bumped to 0.5.6

## [0.5.5](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.4...@liexp/shared@0.5.5) (2026-03-08)


### Bug Fixes

* **agent:** add story CLI command group with spec tests ([#3351](https://github.com/lies-exposed/lies.exposed/issues/3351)) ([03aae78](https://github.com/lies-exposed/lies.exposed/commit/03aae782b20021988a19384bc0cd609c7e288e56))
* **api:** allow query param array length up to 200 ([#3356](https://github.com/lies-exposed/lies.exposed/issues/3356)) ([7761de3](https://github.com/lies-exposed/lies.exposed/commit/7761de3337bc9beed72ee7e7e31dca3825742a54))


### Miscellaneous

* **shared:** remove Project resource from the codebase ([#3348](https://github.com/lies-exposed/lies.exposed/issues/3348)) ([d781ab3](https://github.com/lies-exposed/lies.exposed/commit/d781ab3d239fbb6ff899f17c78cda900788ec3ab))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.5
    * @liexp/io bumped to 0.5.5
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.5
    * @liexp/test bumped to 0.5.5

## [0.5.4](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.3...@liexp/shared@0.5.4) (2026-03-07)


### Bug Fixes

* **agent:** agent supervisor ([#3344](https://github.com/lies-exposed/lies.exposed/issues/3344)) ([723675e](https://github.com/lies-exposed/lies.exposed/commit/723675e1f5b2e0c5474c40944239cf6b8b9cb9b7))
* **agent:** provide cli tools to access platform resources ([#3332](https://github.com/lies-exposed/lies.exposed/issues/3332)) ([6ba161f](https://github.com/lies-exposed/lies.exposed/commit/6ba161fcc9dc132fdedc9d3b81a8b3432325dfc6))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.4
    * @liexp/io bumped to 0.5.4
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.4
    * @liexp/test bumped to 0.5.4

## [0.5.3](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.2...@liexp/shared@0.5.3) (2026-03-04)


### Bug Fixes

* **worker:** add backfill-link-publish-dates command ([#3317](https://github.com/lies-exposed/lies.exposed/issues/3317)) ([e33e26d](https://github.com/lies-exposed/lies.exposed/commit/e33e26d17560e2b544811822a0a540328a97f138))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.3
    * @liexp/io bumped to 0.5.3
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.3
    * @liexp/test bumped to 0.5.3

## [0.5.2](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.1...@liexp/shared@0.5.2) (2026-03-01)


### Bug Fixes

* **backend:** reject PDF URLs as links and create media instead ([#3277](https://github.com/lies-exposed/lies.exposed/issues/3277)) ([dc7680c](https://github.com/lies-exposed/lies.exposed/commit/dc7680c8229b9288bd172ed88590217e46aba16a))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.2
    * @liexp/io bumped to 0.5.2
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.2
    * @liexp/test bumped to 0.5.2

## [0.5.1](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.0...@liexp/shared@0.5.1) (2026-02-28)


### Miscellaneous

* **@liexp/shared:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.1
    * @liexp/io bumped to 0.5.1
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.1
    * @liexp/test bumped to 0.5.1

## [0.5.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.4...@liexp/shared@0.5.0) (2026-02-28)


### Features

* **ai-bot:** extract thumbnailUrl from link metadata and create media on job completion ([#3245](https://github.com/lies-exposed/lies.exposed/issues/3245)) ([fe15601](https://github.com/lies-exposed/lies.exposed/commit/fe15601b9909fbf9e9f069f6ff59ba7679263e8e))


### Bug Fixes

* **ai-bot:** link metadata extraction and status filtering for admin  ([#3242](https://github.com/lies-exposed/lies.exposed/issues/3242)) ([8b2ce40](https://github.com/lies-exposed/lies.exposed/commit/8b2ce40aaf32c1c6798f282e49ff8e9e7335e015))
* **api:** stories validation ([#3270](https://github.com/lies-exposed/lies.exposed/issues/3270)) ([57dc553](https://github.com/lies-exposed/lies.exposed/commit/57dc553ede1a3f120d4dc3824aaf4a4b176f7f71))
* **ui:** add link entity registration from BlockNote editor  ([#3264](https://github.com/lies-exposed/lies.exposed/issues/3264)) ([0c6ec5b](https://github.com/lies-exposed/lies.exposed/commit/0c6ec5b53b35cbd0b24f6883ef18b610702eb5a0))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.0
    * @liexp/io bumped to 0.5.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.0
    * @liexp/test bumped to 0.5.0

## [0.4.4](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.3...@liexp/shared@0.4.4) (2026-02-24)


### Miscellaneous

* **@liexp/shared:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.4.4
    * @liexp/io bumped to 0.4.4
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.4
    * @liexp/test bumped to 0.4.4

## [0.4.3](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.2...@liexp/shared@0.4.3) (2026-02-22)


### Bug Fixes

* **admin:** add queue stats card to dashboard ([#3223](https://github.com/lies-exposed/lies.exposed/issues/3223)) ([d533022](https://github.com/lies-exposed/lies.exposed/commit/d533022076cb1120c8842af589d1a6022e5472d8))
* io namespace imports ([#3216](https://github.com/lies-exposed/lies.exposed/issues/3216)) ([0efdfc6](https://github.com/lies-exposed/lies.exposed/commit/0efdfc67a6b43d34a874a3b6fda8169d10486948))
* **workspace:** add @liexp/eslint-config to tsconfig references in all packages/services ([#3225](https://github.com/lies-exposed/lies.exposed/issues/3225)) ([6607a57](https://github.com/lies-exposed/lies.exposed/commit/6607a57d4fcc70a2c4910fde55eb5d333aa6f6c0))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.4.3
    * @liexp/io bumped to 0.4.3
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.3
    * @liexp/test bumped to 0.4.3

## [0.4.2](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.1...@liexp/shared@0.4.2) (2026-02-19)


### Bug Fixes

* **api:** prevent circular PARENT_CHILD relations crashing admin UI ([#3211](https://github.com/lies-exposed/lies.exposed/issues/3211)) ([7cad842](https://github.com/lies-exposed/lies.exposed/commit/7cad842a7d4c3560cdbb5427a9da261292dd320c))


### Miscellaneous

* typeorm pglite transaction isolation for e2e tests ([#2995](https://github.com/lies-exposed/lies.exposed/issues/2995)) ([0d4b307](https://github.com/lies-exposed/lies.exposed/commit/0d4b307089f1cc11b7741b2d4b4b5e8325d69119))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.4.2
    * @liexp/io bumped to 0.4.2
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.2
    * @liexp/test bumped to 0.4.2

## [0.4.1](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.0...@liexp/shared@0.4.1) (2026-02-18)


### Bug Fixes

* **agent:** multiprovider AI agent configuration ([#3206](https://github.com/lies-exposed/lies.exposed/issues/3206)) ([06920b4](https://github.com/lies-exposed/lies.exposed/commit/06920b4bf246b7c22f5c5acc9f9cd8b4909a1e13))
* chat providers and prompts ([#3208](https://github.com/lies-exposed/lies.exposed/issues/3208)) ([db9dbde](https://github.com/lies-exposed/lies.exposed/commit/db9dbdee889a3de0f8a358cb42d3090a305de07b))


### Miscellaneous

* errors refactor ([#3207](https://github.com/lies-exposed/lies.exposed/issues/3207)) ([ed74cee](https://github.com/lies-exposed/lies.exposed/commit/ed74ceea7c12764221f40d6f30f76c3a55e20373))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.4.1
    * @liexp/io bumped to 0.4.1
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.1
    * @liexp/test bumped to 0.4.1

## [0.4.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.3.0...@liexp/shared@0.4.0) (2026-02-15)


### Bug Fixes

* propertyindexsignature type conversion ([#3191](https://github.com/lies-exposed/lies.exposed/issues/3191)) ([9475d30](https://github.com/lies-exposed/lies.exposed/commit/9475d30312e4940235fc6edce7eb167d41d4006d))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.4.0
    * @liexp/io bumped to 0.4.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.0
    * @liexp/test bumped to 0.4.0

## [0.3.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.2.5...@liexp/shared@0.3.0) (2026-02-11)


### Features

* create actor relation ([#3167](https://github.com/lies-exposed/lies.exposed/issues/3167)) ([f251e56](https://github.com/lies-exposed/lies.exposed/commit/f251e56a8b360dae003b88601f5bbe03cdf4216e))


### Miscellaneous

* **workspace:** use cache for eslint ([#3164](https://github.com/lies-exposed/lies.exposed/issues/3164)) ([1584975](https://github.com/lies-exposed/lies.exposed/commit/1584975500ad8e1e916419bcedb4e4629e7c8cc3))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.3.0
    * @liexp/io bumped to 0.3.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.3.0
    * @liexp/test bumped to 0.3.0

## [0.2.5](https://github.com/lies-exposed/lies.exposed/compare/@liexp/shared@0.2.4...@liexp/shared@0.2.5) (2026-01-30)


### Miscellaneous

* **@liexp/shared:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.2.5
    * @liexp/io bumped to 0.2.5
  * devDependencies
    * @liexp/eslint-config bumped to 0.2.5
    * @liexp/test bumped to 0.2.5

## [0.2.4](https://github.com/lies-exposed/lies.exposed/compare/@liexp/shared@0.2.3...@liexp/shared@0.2.4) (2026-01-28)


### Bug Fixes

* **api:** added extension to import ([#3133](https://github.com/lies-exposed/lies.exposed/issues/3133)) ([7666ccf](https://github.com/lies-exposed/lies.exposed/commit/7666ccfaec68b1f405a7c98ae4d56fa0d4dfaa0a))
* **shared:** make merge events helper function only accept NonEmptyArray ([#3134](https://github.com/lies-exposed/lies.exposed/issues/3134)) ([a8ae137](https://github.com/lies-exposed/lies.exposed/commit/a8ae1376345311c25f47b2e14cd9ca69fc11babd))


### Miscellaneous

* moved queue implementation from fs to pg ([#3136](https://github.com/lies-exposed/lies.exposed/issues/3136)) ([5d9efc8](https://github.com/lies-exposed/lies.exposed/commit/5d9efc865751e6468b0e883a87005029f4e32802))
* refactor error logic ([#3129](https://github.com/lies-exposed/lies.exposed/issues/3129)) ([d04b8ff](https://github.com/lies-exposed/lies.exposed/commit/d04b8ffddb517d49feae3a22649e988bdc77658e))
* **shared:** merge task utils in fp utils ([#3127](https://github.com/lies-exposed/lies.exposed/issues/3127)) ([dd4f906](https://github.com/lies-exposed/lies.exposed/commit/dd4f90624ef87b5864bfb009cc356f8df683470a))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.1.6
    * @liexp/io bumped to 0.2.4
  * devDependencies
    * @liexp/test bumped to 0.1.12

## [0.2.3](https://github.com/lies-exposed/lies.exposed/compare/@liexp/shared@0.2.2...@liexp/shared@0.2.3) (2026-01-24)


### Bug Fixes

* **ai-bot:** create event from links with json schema ([#3123](https://github.com/lies-exposed/lies.exposed/issues/3123)) ([6a90c81](https://github.com/lies-exposed/lies.exposed/commit/6a90c81da9d860589f336f3d930d011273a32e23))
* **eslint-config:** created new package with eslint config from @liexp/core ([#3118](https://github.com/lies-exposed/lies.exposed/issues/3118)) ([730d029](https://github.com/lies-exposed/lies.exposed/commit/730d029296f7e539f6db494488e83cf89d8fefd5))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.1.5
    * @liexp/io bumped to 0.2.3
  * devDependencies
    * @liexp/eslint-config bumped to 0.1.0
    * @liexp/test bumped to 0.1.11

## [0.2.2](https://github.com/lies-exposed/lies.exposed/compare/@liexp/shared@0.2.1...@liexp/shared@0.2.2) (2026-01-23)


### Miscellaneous

* **agent:** use [@ts-endpoint](https://github.com/ts-endpoint) stream endpoint definition ([#3112](https://github.com/lies-exposed/lies.exposed/issues/3112)) ([52c265d](https://github.com/lies-exposed/lies.exposed/commit/52c265d95ac581d7f61a17da19ed9cdf71833ae7))
* **shared:** moved ai prompts from io package ([#3111](https://github.com/lies-exposed/lies.exposed/issues/3111)) ([3619422](https://github.com/lies-exposed/lies.exposed/commit/3619422b1c3d65cee35ca81a1e67a8afca91ac6f))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/io bumped to 0.2.2
  * devDependencies
    * @liexp/test bumped to 0.1.10

## [0.2.1](https://github.com/lies-exposed/lies.exposed/compare/@liexp/shared@0.2.0...@liexp/shared@0.2.1) (2026-01-21)


### Miscellaneous

* **io:** extract io codecs from @liexp/shared to new @liexp/io package ([#3088](https://github.com/lies-exposed/lies.exposed/issues/3088)) ([6be0b5f](https://github.com/lies-exposed/lies.exposed/commit/6be0b5f515a3b169ef9655996d155ce0fde69990))
* **shared:** added unit tests for helpers and utils ([#3090](https://github.com/lies-exposed/lies.exposed/issues/3090)) ([f1a6f7a](https://github.com/lies-exposed/lies.exposed/commit/f1a6f7aad7c86906d293a4f9ee6d7e92bc1d71d9))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/io bumped to 0.2.1
  * devDependencies
    * @liexp/test bumped to 0.1.9

## [0.2.0](https://github.com/lies-exposed/lies.exposed/compare/@liexp/shared@0.1.7...@liexp/shared@0.2.0) (2026-01-19)


### Features

* added endpoint to merge events ([#3055](https://github.com/lies-exposed/lies.exposed/issues/3055)) ([46da181](https://github.com/lies-exposed/lies.exposed/commit/46da1812e13deae9b8d1736e7c2295372660a43b))


### Bug Fixes

* **api:** endpoints to link actors to events ([#3053](https://github.com/lies-exposed/lies.exposed/issues/3053)) ([78e9925](https://github.com/lies-exposed/lies.exposed/commit/78e9925c90d0fdde7d39a41db96d7a0642e5d135))
* **shared:** added merge events helper ([#3072](https://github.com/lies-exposed/lies.exposed/issues/3072)) ([395e45b](https://github.com/lies-exposed/lies.exposed/commit/395e45be885a25a5a897d7dd21867f37362d7fe8))
* **shared:** renamed Endpoints for agent to AgentEndpoints ([#3063](https://github.com/lies-exposed/lies.exposed/issues/3063)) ([5366305](https://github.com/lies-exposed/lies.exposed/commit/53663056c564a92b4ca01805f61edd849b000a26))
* **shared:** use UUID for scientific study payload image ([#3066](https://github.com/lies-exposed/lies.exposed/issues/3066)) ([e069dee](https://github.com/lies-exposed/lies.exposed/commit/e069deefbe953c44ab94593dd6bdaf3bfe4a9543))


### Miscellaneous

* bump pnpm from 10.28.0 to 10.28.1 ([#3074](https://github.com/lies-exposed/lies.exposed/issues/3074)) ([449492d](https://github.com/lies-exposed/lies.exposed/commit/449492de5d2088b42f5297a52fb2da38fb5cc429))
* **core:** fp module utils ([#3068](https://github.com/lies-exposed/lies.exposed/issues/3068)) ([1937350](https://github.com/lies-exposed/lies.exposed/commit/19373509798471fb3303c05af721479f71fa023b))
* **shared:** added spec tests for event helpers ([#3069](https://github.com/lies-exposed/lies.exposed/issues/3069)) ([9fa9f27](https://github.com/lies-exposed/lies.exposed/commit/9fa9f272f1ca0bbbdbff4b0289c84ac9fc4b92cc))
* **shared:** refactor event helpers ([#3067](https://github.com/lies-exposed/lies.exposed/issues/3067)) ([d9c5980](https://github.com/lies-exposed/lies.exposed/commit/d9c5980b68af7ca62f95b09922041613ac1e1677))
* **workspace:** bump dev dependencies ([#3070](https://github.com/lies-exposed/lies.exposed/issues/3070)) ([e49cb92](https://github.com/lies-exposed/lies.exposed/commit/e49cb9211fca3e425d804eb4891efddec88752b5))
* **workspace:** bump pnpm from 10.26.0 to 10.28.0 ([#3052](https://github.com/lies-exposed/lies.exposed/issues/3052)) ([8b1b474](https://github.com/lies-exposed/lies.exposed/commit/8b1b4740e2978b495d11f4d05320481abf4fefe0))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.1.4

## [0.1.7](https://github.com/lies-exposed/lies.exposed/compare/@liexp/shared@0.1.6...@liexp/shared@0.1.7) (2026-01-11)


### Bug Fixes

* **ai-bot:** update event flow with proper types and prompts ([#3025](https://github.com/lies-exposed/lies.exposed/issues/3025)) ([ba42afe](https://github.com/lies-exposed/lies.exposed/commit/ba42afef414865c5b70c902fb052e515a2d3ef6a))
* **api:** actors and groups events linking routes ([#3041](https://github.com/lies-exposed/lies.exposed/issues/3041)) ([4d31bcb](https://github.com/lies-exposed/lies.exposed/commit/4d31bcb720288d516fc98de679883a61b79bafea))
* **api:** include relations in listed events when requested via query params ([#3032](https://github.com/lies-exposed/lies.exposed/issues/3032)) ([e9d85a7](https://github.com/lies-exposed/lies.exposed/commit/e9d85a796367ef7410b02ed0039fcdd26710e2fd))
* **ui:** created UpdateEventQueueButton component ([#3030](https://github.com/lies-exposed/lies.exposed/issues/3030)) ([d23f7eb](https://github.com/lies-exposed/lies.exposed/commit/d23f7ebab3efbb2c32d65fe37d9af72624cf4645))
* **ui:** show event media relation in autocomplete input component ([#3031](https://github.com/lies-exposed/lies.exposed/issues/3031)) ([5f2257b](https://github.com/lies-exposed/lies.exposed/commit/5f2257b7e20ac1ad24069b264d8838a1715ed1fb))


### Miscellaneous

* **deps:** update dev dependencies ([#3036](https://github.com/lies-exposed/lies.exposed/issues/3036)) ([f2a56cc](https://github.com/lies-exposed/lies.exposed/commit/f2a56cc94fc740e7e60868997273d91401545839))
* **workspace:** pnpm overrides for zod@^4 ([#3042](https://github.com/lies-exposed/lies.exposed/issues/3042)) ([334ef1d](https://github.com/lies-exposed/lies.exposed/commit/334ef1d9ab455ba643a561e39daed4f1a8eda60e))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.1.3

## [0.1.6](https://github.com/lies-exposed/lies.exposed/compare/@liexp/shared@0.1.5...@liexp/shared@0.1.6) (2026-01-07)


### Bug Fixes

* **ai-bot:** create event from url queue job ([#3015](https://github.com/lies-exposed/lies.exposed/issues/3015)) ([b5bf5f2](https://github.com/lies-exposed/lies.exposed/commit/b5bf5f25761d3326bf1e93d375192eea2858f72b))
* **api:** get event with deleted items for admins ([#3020](https://github.com/lies-exposed/lies.exposed/issues/3020)) ([0d10219](https://github.com/lies-exposed/lies.exposed/commit/0d102194a77d17278b31c44ff4b1fa9445e10390))
* **ui:** create event from link with AI button ([#3017](https://github.com/lies-exposed/lies.exposed/issues/3017)) ([8bf695e](https://github.com/lies-exposed/lies.exposed/commit/8bf695e2b24e7f4812ce46ffc476fd30f959b79b))

## [0.1.5](https://github.com/lies-exposed/lies.exposed/compare/@liexp/shared@0.1.4...@liexp/shared@0.1.5) (2026-01-05)


### Bug Fixes

* **admin:** description with Tooltip for AI jobs ([#2994](https://github.com/lies-exposed/lies.exposed/issues/2994)) ([6b4847a](https://github.com/lies-exposed/lies.exposed/commit/6b4847a8f6383755e2d7bee57306db5b0287dc5a))
* **ui:** remove isLoading from OpenAIJobUtton ([#2997](https://github.com/lies-exposed/lies.exposed/issues/2997)) ([d873e4d](https://github.com/lies-exposed/lies.exposed/commit/d873e4d652d6b7194b5d94508c24cca503e50d71))

## [0.1.4](https://github.com/lies-exposed/lies.exposed/compare/@liexp/shared@0.1.3...@liexp/shared@0.1.4) (2026-01-05)


### Bug Fixes

* **admin:** filter links by events count ([#2978](https://github.com/lies-exposed/lies.exposed/issues/2978)) ([2baee88](https://github.com/lies-exposed/lies.exposed/commit/2baee882c054639ecc76437aaf7fd9589d6fa43a))
* **api:** added endpoint to merge actors ([#2984](https://github.com/lies-exposed/lies.exposed/issues/2984)) ([459df12](https://github.com/lies-exposed/lies.exposed/commit/459df124dbb2c7d73c3eb1e5418d00d11bfa6352))

## [0.1.3](https://github.com/lies-exposed/lies.exposed/compare/@liexp/shared@0.1.2...@liexp/shared@0.1.3) (2026-01-03)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.1.2

## [0.1.2](https://github.com/lies-exposed/lies.exposed/compare/@liexp/shared@0.1.1...@liexp/shared@0.1.2) (2026-01-01)


### Miscellaneous

* **deps-dev:** bump @types/lodash from 4.17.20 to 4.17.21 ([#2939](https://github.com/lies-exposed/lies.exposed/issues/2939)) ([d027f03](https://github.com/lies-exposed/lies.exposed/commit/d027f033cf9a7c631e1434a23851d3cdc99dd3a4))
* **deps:** bump pdfjs-dist from 5.4.149 to 5.4.530 ([#2941](https://github.com/lies-exposed/lies.exposed/issues/2941)) ([3b64984](https://github.com/lies-exposed/lies.exposed/commit/3b64984ce77017e64481035ce98ef3411980cbc7))

## [0.1.1](https://github.com/lies-exposed/lies.exposed/compare/@liexp/shared@0.1.0...@liexp/shared@0.1.1) (2025-12-30)


### Miscellaneous

* **workspace:** bump the vite group across 8 directories with 2 updates ([#2894](https://github.com/lies-exposed/lies.exposed/issues/2894)) ([9b335af](https://github.com/lies-exposed/lies.exposed/commit/9b335afd53d543e8225464c7cb93d62986bb8b9b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.1.1
