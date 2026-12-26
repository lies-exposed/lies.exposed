# Changelog

## [0.12.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.11.0...worker@0.12.0) (2026-12-26)


### Miscellaneous

* **worker:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.12.0
    * @liexp/core bumped to 0.12.0
    * @liexp/io bumped to 0.12.0
    * @liexp/shared bumped to 0.12.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.12.0
    * @liexp/test bumped to 0.12.0

## [0.11.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.10.0...worker@0.11.0) (2026-12-22)


### Features

* **worker:** add IG_ENABLED flag to make the Instagram integration disable-able ([#4339](https://github.com/lies-exposed/lies.exposed/issues/4339)) ([7273969](https://github.com/lies-exposed/lies.exposed/commit/7273969aae1cb216bf19ee50bc4aeb91f19319ee))


### Miscellaneous

* **deps:** bump vitest deps to latest patches ([#4291](https://github.com/lies-exposed/lies.exposed/issues/4291)) ([8836888](https://github.com/lies-exposed/lies.exposed/commit/8836888e6b10ff078a535b7c83275d2d6f27ab86))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.11.0
    * @liexp/core bumped to 0.11.0
    * @liexp/io bumped to 0.11.0
    * @liexp/shared bumped to 0.11.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.11.0
    * @liexp/test bumped to 0.11.0

## [0.10.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.9.0...worker@0.10.0) (2026-12-11)


### Features

* **admin:** AI Enrich button for links, actors, groups and media ([#4231](https://github.com/lies-exposed/lies.exposed/issues/4231)) ([dba615d](https://github.com/lies-exposed/lies.exposed/commit/dba615d50f6f68256a421e39deb08846fd1e70a0))
* **edges:** materialise entity_edge temporal edge model (HOM-1801) ([#4268](https://github.com/lies-exposed/lies.exposed/issues/4268)) ([107d951](https://github.com/lies-exposed/lies.exposed/commit/107d951c63c39a4918192c3a1e10ee6b7869a015))
* **shared,worker:** migrate slate excerpts and bodies to blocknote ([#4227](https://github.com/lies-exposed/lies.exposed/issues/4227)) ([903928f](https://github.com/lies-exposed/lies.exposed/commit/903928f3cec6477eee385621acb6c2cdfbaea859))
* **worker:** gate openai-update-event jobs behind manual review ([#4222](https://github.com/lies-exposed/lies.exposed/issues/4222)) ([554b57e](https://github.com/lies-exposed/lies.exposed/commit/554b57ea0551c69a0c8746e3d0a29494331f0940))


### Bug Fixes

* **workspace:** clean up leftover test config issues ([#4220](https://github.com/lies-exposed/lies.exposed/issues/4220)) ([151ffde](https://github.com/lies-exposed/lies.exposed/commit/151ffde87dc283a5b2b89feec758f14e361208e0))


### Miscellaneous

* **hooks:** drop docker from pre/post-push, run agent+worker tests on pre-push ([#4270](https://github.com/lies-exposed/lies.exposed/issues/4270)) ([a9d1462](https://github.com/lies-exposed/lies.exposed/commit/a9d14625a7549523d0c27a838580c9d53b34fedb))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.10.0
    * @liexp/core bumped to 0.10.0
    * @liexp/io bumped to 0.10.0
    * @liexp/shared bumped to 0.10.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.10.0
    * @liexp/test bumped to 0.10.0

## [0.9.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.8.0...worker@0.9.0) (2026-11-23)


### Bug Fixes

* **api,worker:** require auth on write routes and restrict TG message handler ([#4113](https://github.com/lies-exposed/lies.exposed/issues/4113)) ([569dd8b](https://github.com/lies-exposed/lies.exposed/commit/569dd8b14e8344ff2f2062fa207b7df123db89f0))
* **backend:** pass Telegram API root as Bot constructor option ([#3989](https://github.com/lies-exposed/lies.exposed/issues/3989)) ([212981c](https://github.com/lies-exposed/lies.exposed/commit/212981c2134621fcd50371890bd373353a4278af))
* **backend:** type AI/social provider casts (HOM-1567 WS60) ([#4168](https://github.com/lies-exposed/lies.exposed/issues/4168)) ([b7bbd04](https://github.com/lies-exposed/lies.exposed/commit/b7bbd047b24aa39f6e087d2d60bc95a9c5c82978))
* **core,admin,web,worker,ai-bot:** replace any with specific types across 22 files ([#4033](https://github.com/lies-exposed/lies.exposed/issues/4033)) ([fa982da](https://github.com/lies-exposed/lies.exposed/commit/fa982da449f43e23eead3f1d6494b79c748516de))
* **services:** remove any casts in web/agent/admin/worker tail (HOM-1547) ([#4161](https://github.com/lies-exposed/lies.exposed/issues/4161)) ([857f27d](https://github.com/lies-exposed/lies.exposed/commit/857f27d51af9901520725caa6ae1bd6ab85e5ffe))
* **worker:** replace unsafe any casts in test files with proper types ([#4078](https://github.com/lies-exposed/lies.exposed/issues/4078)) ([8266b41](https://github.com/lies-exposed/lies.exposed/commit/8266b410f1205370ae349b26c43017dd3057d157))
* **worker:** send User-Agent on media fetch and add admin button feedback ([#4188](https://github.com/lies-exposed/lies.exposed/issues/4188)) ([835723e](https://github.com/lies-exposed/lies.exposed/commit/835723ebe94549423ab68b3d30476648a17b300f))


### Miscellaneous

* enable vitest fsModuleCache and tune isolation ([#4006](https://github.com/lies-exposed/lies.exposed/issues/4006)) ([06cada1](https://github.com/lies-exposed/lies.exposed/commit/06cada1a3c0e5eaa979e00776e8a967812f604b8))
* fix build and lint errors from [#4032](https://github.com/lies-exposed/lies.exposed/issues/4032)/[#4033](https://github.com/lies-exposed/lies.exposed/issues/4033) ([#4059](https://github.com/lies-exposed/lies.exposed/issues/4059)) ([ae56e7d](https://github.com/lies-exposed/lies.exposed/commit/ae56e7d85cf545d523109c6885d942345d464594))
* update dev dependencies and remove eslint-disable comments ([#4110](https://github.com/lies-exposed/lies.exposed/issues/4110)) ([7beb247](https://github.com/lies-exposed/lies.exposed/commit/7beb2472dc06a4260ce3c474921ee3ed401fdd83))
* **worker:** eliminate any casts in worker service (HOM-1438 / WS26) ([#4118](https://github.com/lies-exposed/lies.exposed/issues/4118)) ([b7ffaa4](https://github.com/lies-exposed/lies.exposed/commit/b7ffaa43c7e9f500160e7c9857211c874b98c7e2))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.9.0
    * @liexp/core bumped to 0.9.0
    * @liexp/io bumped to 0.9.0
    * @liexp/shared bumped to 0.9.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.9.0
    * @liexp/test bumped to 0.9.0

## [0.8.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.7.0...worker@0.8.0) (2026-11-07)


### Bug Fixes

* **ai-bot:** make AI queue jobs reliable and stop corrupting entities ([#3987](https://github.com/lies-exposed/lies.exposed/issues/3987)) ([271e036](https://github.com/lies-exposed/lies.exposed/commit/271e036296e24dc35aefc0d732a0f45a24279cd8))


### Miscellaneous

* bump pnpm 12 ([#3981](https://github.com/lies-exposed/lies.exposed/issues/3981)) ([4eb0322](https://github.com/lies-exposed/lies.exposed/commit/4eb0322b7081ee4620ba42ac1217c15cd75ed019))
* **deps:** migrate node-telegram-bot-api to v2.1.0 ([#3977](https://github.com/lies-exposed/lies.exposed/issues/3977)) ([24f9659](https://github.com/lies-exposed/lies.exposed/commit/24f9659486123640e6c5da0c1f9a6f65b8457ef1))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.8.0
    * @liexp/core bumped to 0.8.0
    * @liexp/io bumped to 0.8.0
    * @liexp/shared bumped to 0.8.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.8.0
    * @liexp/test bumped to 0.8.0

## [0.7.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.6.1...worker@0.7.0) (2026-10-28)


### Bug Fixes

* **worker:** preserve link image and fields when AI link job completes ([#3907](https://github.com/lies-exposed/lies.exposed/issues/3907)) ([60106ab](https://github.com/lies-exposed/lies.exposed/commit/60106ab68fcb7a7a35f3e62b8e64492ee33810b1))
* **worker:** remove reply_to_message_id from Telegram error replies ([#3922](https://github.com/lies-exposed/lies.exposed/issues/3922)) ([c718fed](https://github.com/lies-exposed/lies.exposed/commit/c718fed66534fbd97f12e8a49afb3c65b4e4cd41))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.7.0
    * @liexp/core bumped to 0.7.0
    * @liexp/io bumped to 0.7.0
    * @liexp/shared bumped to 0.7.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.7.0
    * @liexp/test bumped to 0.7.0

## [0.6.1](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.6.0...worker@0.6.1) (2026-09-23)


### Miscellaneous

* **worker:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.6.1
    * @liexp/core bumped to 0.6.1
    * @liexp/io bumped to 0.6.1
    * @liexp/shared bumped to 0.6.1
  * devDependencies
    * @liexp/eslint-config bumped to 0.6.1
    * @liexp/test bumped to 0.6.1

## [0.6.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.22...worker@0.6.0) (2026-09-12)


### Features

* **typeorm:** migrate TypeORM from v0.3 to v1 ([#3847](https://github.com/lies-exposed/lies.exposed/issues/3847)) ([06b671f](https://github.com/lies-exposed/lies.exposed/commit/06b671f842a53b7724b0b0d076c9cc29e8118cd3))


### Bug Fixes

* **worker:** resolve ScientificStudy authors/publisher names to UUIDs ([#3814](https://github.com/lies-exposed/lies.exposed/issues/3814)) ([45bafe9](https://github.com/lies-exposed/lies.exposed/commit/45bafe9db62cdf227fd6dfeeedb461e04a2fb17f))


### Miscellaneous

* migrate pnpm to v11 and drop corepack ([#3859](https://github.com/lies-exposed/lies.exposed/issues/3859)) ([70b2ba3](https://github.com/lies-exposed/lies.exposed/commit/70b2ba30933f5aba2cb75c2d4cd935deb30e07cb))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.6.0
    * @liexp/core bumped to 0.6.0
    * @liexp/io bumped to 0.6.0
    * @liexp/shared bumped to 0.6.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.6.0
    * @liexp/test bumped to 0.6.0

## [0.5.22](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.21...worker@0.5.22) (2026-08-04)


### Miscellaneous

* **worker:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.22
    * @liexp/core bumped to 0.5.22
    * @liexp/io bumped to 0.5.22
    * @liexp/shared bumped to 0.5.22
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.22
    * @liexp/test bumped to 0.5.22

## [0.5.21](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.20...worker@0.5.21) (2026-08-01)


### Bug Fixes

* **ci:** pin checkout ref to PR head SHA on pull_request_target ([#3768](https://github.com/lies-exposed/lies.exposed/issues/3768)) ([672a501](https://github.com/lies-exposed/lies.exposed/commit/672a501ff0408e440602b4b189dfc46e6e91b4a3))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.21
    * @liexp/core bumped to 0.5.21
    * @liexp/io bumped to 0.5.21
    * @liexp/shared bumped to 0.5.21
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.21
    * @liexp/test bumped to 0.5.21

## [0.5.20](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.19...worker@0.5.20) (2026-07-18)


### Miscellaneous

* update [@types](https://github.com/types) dev deps ([#3754](https://github.com/lies-exposed/lies.exposed/issues/3754)) ([3b90a8a](https://github.com/lies-exposed/lies.exposed/commit/3b90a8a377bff2d81b5e9526274d955315e90fbc))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.20
    * @liexp/core bumped to 0.5.20
    * @liexp/io bumped to 0.5.20
    * @liexp/shared bumped to 0.5.20
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.20
    * @liexp/test bumped to 0.5.20

## [0.5.19](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.18...worker@0.5.19) (2026-07-13)


### Miscellaneous

* bump @typescript/native-preview to 7.0.0-dev.20260623.1 ([#3701](https://github.com/lies-exposed/lies.exposed/issues/3701)) ([4dcad02](https://github.com/lies-exposed/lies.exposed/commit/4dcad0282789c7dc00eb0cea9d9dbd4e4695a4ca))
* bump tsgo to latest dev tag ([#3724](https://github.com/lies-exposed/lies.exposed/issues/3724)) ([3ae249e](https://github.com/lies-exposed/lies.exposed/commit/3ae249e491a9141651efe3e1ec14edf1eb1947a2))
* migrate to TypeScript 7 and disable eslint-plugin-fp-ts ([#3733](https://github.com/lies-exposed/lies.exposed/issues/3733)) ([28b6f6b](https://github.com/lies-exposed/lies.exposed/commit/28b6f6b097d9c1c4b39cc691992a4ad65e930a2a))
* opencode sub agents ([#3704](https://github.com/lies-exposed/lies.exposed/issues/3704)) ([631e3fb](https://github.com/lies-exposed/lies.exposed/commit/631e3fb95f8d48a7a0d080b5ad85ab14f9d51c42))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.19
    * @liexp/core bumped to 0.5.19
    * @liexp/io bumped to 0.5.19
    * @liexp/shared bumped to 0.5.19
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.19
    * @liexp/test bumped to 0.5.19

## [0.5.18](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.17...worker@0.5.18) (2026-06-11)


### Miscellaneous

* migrate to @typescript/native-preview ([#3583](https://github.com/lies-exposed/lies.exposed/issues/3583)) ([21ec836](https://github.com/lies-exposed/lies.exposed/commit/21ec8365943bd5e8b99a858039799d4eb6985b22))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.18
    * @liexp/core bumped to 0.5.18
    * @liexp/io bumped to 0.5.18
    * @liexp/shared bumped to 0.5.18
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.18
    * @liexp/test bumped to 0.5.18

## [0.5.17](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.16...worker@0.5.17) (2026-05-13)


### Miscellaneous

* **worker:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.17
    * @liexp/core bumped to 0.5.17
    * @liexp/io bumped to 0.5.17
    * @liexp/shared bumped to 0.5.17
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.17
    * @liexp/test bumped to 0.5.17

## [0.5.16](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.15...worker@0.5.16) (2026-05-07)


### Miscellaneous

* **worker:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.16
    * @liexp/core bumped to 0.5.16
    * @liexp/io bumped to 0.5.16
    * @liexp/shared bumped to 0.5.16
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.16
    * @liexp/test bumped to 0.5.16

## [0.5.15](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.14...worker@0.5.15) (2026-04-30)


### Miscellaneous

* **worker:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.15
    * @liexp/core bumped to 0.5.15
    * @liexp/io bumped to 0.5.15
    * @liexp/shared bumped to 0.5.15
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.15
    * @liexp/test bumped to 0.5.15

## [0.5.14](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.13...worker@0.5.14) (2026-04-30)


### Miscellaneous

* bump eslint to 10.2.1, prettier to 3.8.3 and typescript-eslint to 8.59.0 ([#3576](https://github.com/lies-exposed/lies.exposed/issues/3576)) ([4f39ac5](https://github.com/lies-exposed/lies.exposed/commit/4f39ac53113d22fef6c3076d8e659f94e4b2c605))
* migrate to typescript 6 ([#3599](https://github.com/lies-exposed/lies.exposed/issues/3599)) ([9391d22](https://github.com/lies-exposed/lies.exposed/commit/9391d225cda12ada602cf80b4b7592150cff15ac))
* typescript v6 compatibility steps ([#3555](https://github.com/lies-exposed/lies.exposed/issues/3555)) ([d52a4e8](https://github.com/lies-exposed/lies.exposed/commit/d52a4e8080f1b33aee2cc74f26c286c790a78e3d))
* update pnpm from 10.32.1 to 10.33.0 ([#3534](https://github.com/lies-exposed/lies.exposed/issues/3534)) ([c7b1438](https://github.com/lies-exposed/lies.exposed/commit/c7b1438a4045d8ba222bec8a1103f96986b00817))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.14
    * @liexp/core bumped to 0.5.14
    * @liexp/io bumped to 0.5.14
    * @liexp/shared bumped to 0.5.14
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.14
    * @liexp/test bumped to 0.5.14

## [0.5.13](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.12...worker@0.5.13) (2026-04-13)


### Bug Fixes

* **worker:** add /ask command to Telegram bot for AI agent integration ([#3476](https://github.com/lies-exposed/lies.exposed/issues/3476)) ([1125261](https://github.com/lies-exposed/lies.exposed/commit/1125261e75aa3ab59ec72168bd1bbbcfea9e591e))


### Miscellaneous

* replace vite-tsconfig-paths plugin and remove esbuild conflicts ([#3477](https://github.com/lies-exposed/lies.exposed/issues/3477)) ([de439af](https://github.com/lies-exposed/lies.exposed/commit/de439afc1b62eda0c7bbc0d32612ff07d0c44490))
* **test:** switch unit tests to vmForks pool with groupOrder fixes ([#3505](https://github.com/lies-exposed/lies.exposed/issues/3505)) ([30709af](https://github.com/lies-exposed/lies.exposed/commit/30709af89801c36ebb004209511101c7f10a7fa4))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.13
    * @liexp/core bumped to 0.5.13
    * @liexp/io bumped to 0.5.13
    * @liexp/shared bumped to 0.5.13
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.13
    * @liexp/test bumped to 0.5.13

## [0.5.12](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.11...worker@0.5.12) (2026-03-20)


### Miscellaneous

* **worker:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.12
    * @liexp/io bumped to 0.5.12
    * @liexp/core bumped to 0.5.12
    * @liexp/shared bumped to 0.5.12
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.12
    * @liexp/test bumped to 0.5.12

## [0.5.11](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.10...worker@0.5.11) (2026-03-18)


### Bug Fixes

* **worker:** run GitHub repo stats job on bootstrap ([#3440](https://github.com/lies-exposed/lies.exposed/issues/3440)) ([b228acb](https://github.com/lies-exposed/lies.exposed/commit/b228acba22a769d80d1f53af64ae70d38f5f4b27))


### Miscellaneous

* bump pnpm to 10.32.1 ([#3439](https://github.com/lies-exposed/lies.exposed/issues/3439)) ([7a15bc4](https://github.com/lies-exposed/lies.exposed/commit/7a15bc435542fe86f4c0ada9e52b43765e19bde7))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.11
    * @liexp/io bumped to 0.5.11
    * @liexp/core bumped to 0.5.11
    * @liexp/shared bumped to 0.5.11
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.11
    * @liexp/test bumped to 0.5.11

## [0.5.10](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.9...worker@0.5.10) (2026-03-16)


### Bug Fixes

* integrate Sentry SDK for api, agent, worker, admin and web services ([#3410](https://github.com/lies-exposed/lies.exposed/issues/3410)) ([6d1ac72](https://github.com/lies-exposed/lies.exposed/commit/6d1ac723f5051878a90cb15dea7f3f3108e149db))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.10
    * @liexp/io bumped to 0.5.10
    * @liexp/core bumped to 0.5.10
    * @liexp/shared bumped to 0.5.10
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.10
    * @liexp/test bumped to 0.5.10

## [0.5.9](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.8...worker@0.5.9) (2026-03-15)


### Bug Fixes

* **worker:** cache GitHub repo stats in Redis, serve via API endpoint ([#3406](https://github.com/lies-exposed/lies.exposed/issues/3406)) ([31b9802](https://github.com/lies-exposed/lies.exposed/commit/31b98023fb99967892abfd5da7a5ae0277a6ce3f))
* **worker:** resolve actor/group names in event payload and isolate per-job errors ([#3405](https://github.com/lies-exposed/lies.exposed/issues/3405)) ([1ff8e9b](https://github.com/lies-exposed/lies.exposed/commit/1ff8e9b727550bedac54fcfe493348cc236e3220))
* **worker:** upsert image by location to avoid duplicate key errors ([#3401](https://github.com/lies-exposed/lies.exposed/issues/3401)) ([7ced0cd](https://github.com/lies-exposed/lies.exposed/commit/7ced0cd59e7c67f17d343ef9f04a8e173bf2cd59))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.9
    * @liexp/io bumped to 0.5.9
    * @liexp/core bumped to 0.5.9
    * @liexp/shared bumped to 0.5.9
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.9
    * @liexp/test bumped to 0.5.9

## [0.5.8](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.7...worker@0.5.8) (2026-03-15)


### Miscellaneous

* **worker:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.8
    * @liexp/io bumped to 0.5.8
    * @liexp/core bumped to 0.5.8
    * @liexp/shared bumped to 0.5.8
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.8
    * @liexp/test bumped to 0.5.8

## [0.5.7](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.6...worker@0.5.7) (2026-03-15)


### Bug Fixes

* **backend:** improve publish date extraction for links ([#3396](https://github.com/lies-exposed/lies.exposed/issues/3396)) ([5c2f81e](https://github.com/lies-exposed/lies.exposed/commit/5c2f81e5ba17f3f219d73a8b77c686166b699b02))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.7
    * @liexp/io bumped to 0.5.7
    * @liexp/core bumped to 0.5.7
    * @liexp/shared bumped to 0.5.7
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.7
    * @liexp/test bumped to 0.5.7

## [0.5.6](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.5...worker@0.5.6) (2026-03-11)


### Miscellaneous

* **worker:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.6
    * @liexp/io bumped to 0.5.6
    * @liexp/core bumped to 0.5.6
    * @liexp/shared bumped to 0.5.6
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.6
    * @liexp/test bumped to 0.5.6

## [0.5.5](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.4...worker@0.5.5) (2026-03-08)


### Miscellaneous

* **worker:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.5
    * @liexp/io bumped to 0.5.5
    * @liexp/core bumped to 0.5.5
    * @liexp/shared bumped to 0.5.5
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.5
    * @liexp/test bumped to 0.5.5

## [0.5.4](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.3...worker@0.5.4) (2026-03-07)


### Bug Fixes

* **core:** fix dotenv v17 ESM resolution in Vite config bundler ([#3327](https://github.com/lies-exposed/lies.exposed/issues/3327)) ([84843e1](https://github.com/lies-exposed/lies.exposed/commit/84843e112e774248d294a2afd85704258bd39d51))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.4
    * @liexp/io bumped to 0.5.4
    * @liexp/core bumped to 0.5.4
    * @liexp/shared bumped to 0.5.4
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.4
    * @liexp/test bumped to 0.5.4

## [0.5.3](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.2...worker@0.5.3) (2026-03-04)


### Bug Fixes

* **worker:** add backfill-link-publish-dates command ([#3317](https://github.com/lies-exposed/lies.exposed/issues/3317)) ([e33e26d](https://github.com/lies-exposed/lies.exposed/commit/e33e26d17560e2b544811822a0a540328a97f138))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.3
    * @liexp/io bumped to 0.5.3
    * @liexp/core bumped to 0.5.3
    * @liexp/shared bumped to 0.5.3
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.3
    * @liexp/test bumped to 0.5.3

## [0.5.2](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.1...worker@0.5.2) (2026-03-01)


### Bug Fixes

* **worker:** remove premature UpdateEntitiesFromURL pub/sub and let ai-bot scheduler handle the job ([#3279](https://github.com/lies-exposed/lies.exposed/issues/3279)) ([508e19d](https://github.com/lies-exposed/lies.exposed/commit/508e19dbc35a5cc5c17d870750af44b4571d1c8b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.2
    * @liexp/io bumped to 0.5.2
    * @liexp/core bumped to 0.5.2
    * @liexp/shared bumped to 0.5.2
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.2
    * @liexp/test bumped to 0.5.2

## [0.5.1](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.0...worker@0.5.1) (2026-02-28)


### Miscellaneous

* **worker:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.1
    * @liexp/io bumped to 0.5.1
    * @liexp/core bumped to 0.5.1
    * @liexp/shared bumped to 0.5.1
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.1
    * @liexp/test bumped to 0.5.1

## [0.5.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.4...worker@0.5.0) (2026-02-28)


### Features

* **ai-bot:** extract thumbnailUrl from link metadata and create media on job completion ([#3245](https://github.com/lies-exposed/lies.exposed/issues/3245)) ([fe15601](https://github.com/lies-exposed/lies.exposed/commit/fe15601b9909fbf9e9f069f6ff59ba7679263e8e))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.0
    * @liexp/io bumped to 0.5.0
    * @liexp/core bumped to 0.5.0
    * @liexp/shared bumped to 0.5.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.0
    * @liexp/test bumped to 0.5.0

## [0.4.4](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.3...worker@0.4.4) (2026-02-24)


### Bug Fixes

* web request errors — stats, event payloads, pub/sub, and AI job result handling ([#3228](https://github.com/lies-exposed/lies.exposed/issues/3228)) ([f724796](https://github.com/lies-exposed/lies.exposed/commit/f7247962b33bdd04811fcf23863cbba3320e9caf))
* **worker:** save links even on screenshot failure and always reply to user ([#3232](https://github.com/lies-exposed/lies.exposed/issues/3232)) ([c07a0d3](https://github.com/lies-exposed/lies.exposed/commit/c07a0d392273a1dd0bdf11ff2ad5b65da46b815d))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.4.4
    * @liexp/io bumped to 0.4.4
    * @liexp/core bumped to 0.4.4
    * @liexp/shared bumped to 0.4.4
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.4
    * @liexp/test bumped to 0.4.4

## [0.4.3](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.2...worker@0.4.3) (2026-02-22)


### Bug Fixes

* **ai-bot:** flow to update multiple entities from a link ([#3214](https://github.com/lies-exposed/lies.exposed/issues/3214)) ([d36a398](https://github.com/lies-exposed/lies.exposed/commit/d36a3987a390da3e6c482e6f64bcb5f9025440e8))
* **backend:** added status to LinkEntity ([#3156](https://github.com/lies-exposed/lies.exposed/issues/3156)) ([71980bf](https://github.com/lies-exposed/lies.exposed/commit/71980bf2e401423c85cb1722e8cff338792b1864))
* io namespace imports ([#3216](https://github.com/lies-exposed/lies.exposed/issues/3216)) ([0efdfc6](https://github.com/lies-exposed/lies.exposed/commit/0efdfc67a6b43d34a874a3b6fda8169d10486948))
* **workspace:** add @liexp/eslint-config to tsconfig references in all packages/services ([#3225](https://github.com/lies-exposed/lies.exposed/issues/3225)) ([6607a57](https://github.com/lies-exposed/lies.exposed/commit/6607a57d4fcc70a2c4910fde55eb5d333aa6f6c0))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.4.3
    * @liexp/io bumped to 0.4.3
    * @liexp/core bumped to 0.4.3
    * @liexp/shared bumped to 0.4.3
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.3
    * @liexp/test bumped to 0.4.3

## [0.4.2](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.1...worker@0.4.2) (2026-02-19)


### Miscellaneous

* **worker:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.4.2
    * @liexp/io bumped to 0.4.2
    * @liexp/core bumped to 0.4.2
    * @liexp/shared bumped to 0.4.2
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.2
    * @liexp/test bumped to 0.4.2

## [0.4.1](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.0...worker@0.4.1) (2026-02-18)


### Miscellaneous

* **worker:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.4.1
    * @liexp/io bumped to 0.4.1
    * @liexp/core bumped to 0.4.1
    * @liexp/shared bumped to 0.4.1
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.1
    * @liexp/test bumped to 0.4.1

## [0.4.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.3.0...worker@0.4.0) (2026-02-15)


### Bug Fixes

* **worker:** wikipedia api ([#3187](https://github.com/lies-exposed/lies.exposed/issues/3187)) ([f463543](https://github.com/lies-exposed/lies.exposed/commit/f463543e9406640d8f04d8acdf17836068263872))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.4.0
    * @liexp/io bumped to 0.4.0
    * @liexp/core bumped to 0.4.0
    * @liexp/shared bumped to 0.4.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.0
    * @liexp/test bumped to 0.4.0

## [0.3.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.2.5...worker@0.3.0) (2026-02-11)


### Features

* create actor relation ([#3167](https://github.com/lies-exposed/lies.exposed/issues/3167)) ([f251e56](https://github.com/lies-exposed/lies.exposed/commit/f251e56a8b360dae003b88601f5bbe03cdf4216e))


### Miscellaneous

* **workspace:** use cache for eslint ([#3164](https://github.com/lies-exposed/lies.exposed/issues/3164)) ([1584975](https://github.com/lies-exposed/lies.exposed/commit/1584975500ad8e1e916419bcedb4e4629e7c8cc3))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.3.0
    * @liexp/io bumped to 0.3.0
    * @liexp/core bumped to 0.3.0
    * @liexp/shared bumped to 0.3.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.3.0
    * @liexp/test bumped to 0.3.0

## [0.2.5](https://github.com/lies-exposed/lies.exposed/compare/worker@0.1.12...worker@0.2.5) (2026-01-30)


### Miscellaneous

* **api:** removed puppeteer and puppeteer-extra deps and dead code ([#3149](https://github.com/lies-exposed/lies.exposed/issues/3149)) ([1a6ddab](https://github.com/lies-exposed/lies.exposed/commit/1a6ddabb6a28d42727b94954035f197b4f3646e5))
* **workspace:** removed fs direct import in flows ([#3150](https://github.com/lies-exposed/lies.exposed/issues/3150)) ([0aa2bcf](https://github.com/lies-exposed/lies.exposed/commit/0aa2bcf479cbce4efe87912e93171b473166d84b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.2.5
    * @liexp/io bumped to 0.2.5
    * @liexp/core bumped to 0.2.5
    * @liexp/shared bumped to 0.2.5
  * devDependencies
    * @liexp/eslint-config bumped to 0.2.5
    * @liexp/test bumped to 0.2.5

## [0.1.12](https://github.com/lies-exposed/lies.exposed/compare/worker@0.1.11...worker@0.1.12) (2026-01-28)


### Miscellaneous

* moved queue implementation from fs to pg ([#3136](https://github.com/lies-exposed/lies.exposed/issues/3136)) ([5d9efc8](https://github.com/lies-exposed/lies.exposed/commit/5d9efc865751e6468b0e883a87005029f4e32802))
* refactor error logic ([#3129](https://github.com/lies-exposed/lies.exposed/issues/3129)) ([d04b8ff](https://github.com/lies-exposed/lies.exposed/commit/d04b8ffddb517d49feae3a22649e988bdc77658e))
* **shared:** merge task utils in fp utils ([#3127](https://github.com/lies-exposed/lies.exposed/issues/3127)) ([dd4f906](https://github.com/lies-exposed/lies.exposed/commit/dd4f90624ef87b5864bfb009cc356f8df683470a))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.12
    * @liexp/io bumped to 0.2.4
    * @liexp/core bumped to 0.1.6
    * @liexp/shared bumped to 0.2.4
  * devDependencies
    * @liexp/test bumped to 0.1.12

## [0.1.11](https://github.com/lies-exposed/lies.exposed/compare/worker@0.1.10...worker@0.1.11) (2026-01-24)


### Bug Fixes

* **eslint-config:** created new package with eslint config from @liexp/core ([#3118](https://github.com/lies-exposed/lies.exposed/issues/3118)) ([730d029](https://github.com/lies-exposed/lies.exposed/commit/730d029296f7e539f6db494488e83cf89d8fefd5))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.11
    * @liexp/io bumped to 0.2.3
    * @liexp/core bumped to 0.1.5
    * @liexp/shared bumped to 0.2.3
  * devDependencies
    * @liexp/eslint-config bumped to 0.1.0
    * @liexp/test bumped to 0.1.11

## [0.1.10](https://github.com/lies-exposed/lies.exposed/compare/worker@0.1.9...worker@0.1.10) (2026-01-23)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.10
    * @liexp/io bumped to 0.2.2
    * @liexp/shared bumped to 0.2.2
  * devDependencies
    * @liexp/test bumped to 0.1.10

## [0.1.9](https://github.com/lies-exposed/lies.exposed/compare/worker@0.1.8...worker@0.1.9) (2026-01-21)


### Miscellaneous

* **io:** extract io codecs from @liexp/shared to new @liexp/io package ([#3088](https://github.com/lies-exposed/lies.exposed/issues/3088)) ([6be0b5f](https://github.com/lies-exposed/lies.exposed/commit/6be0b5f515a3b169ef9655996d155ce0fde69990))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.9
    * @liexp/io bumped to 0.2.1
    * @liexp/shared bumped to 0.2.1
  * devDependencies
    * @liexp/test bumped to 0.1.9

## [0.1.8](https://github.com/lies-exposed/lies.exposed/compare/worker@0.1.7...worker@0.1.8) (2026-01-19)


### Miscellaneous

* bump pnpm from 10.28.0 to 10.28.1 ([#3074](https://github.com/lies-exposed/lies.exposed/issues/3074)) ([449492d](https://github.com/lies-exposed/lies.exposed/commit/449492de5d2088b42f5297a52fb2da38fb5cc429))
* **shared:** refactor event helpers ([#3067](https://github.com/lies-exposed/lies.exposed/issues/3067)) ([d9c5980](https://github.com/lies-exposed/lies.exposed/commit/d9c5980b68af7ca62f95b09922041613ac1e1677))
* **workspace:** bump dev dependencies ([#3070](https://github.com/lies-exposed/lies.exposed/issues/3070)) ([e49cb92](https://github.com/lies-exposed/lies.exposed/commit/e49cb9211fca3e425d804eb4891efddec88752b5))
* **workspace:** bump pnpm from 10.26.0 to 10.28.0 ([#3052](https://github.com/lies-exposed/lies.exposed/issues/3052)) ([8b1b474](https://github.com/lies-exposed/lies.exposed/commit/8b1b4740e2978b495d11f4d05320481abf4fefe0))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.8
    * @liexp/core bumped to 0.1.4
    * @liexp/shared bumped to 0.2.0
  * devDependencies
    * @liexp/test bumped to 0.1.8

## [0.1.7](https://github.com/lies-exposed/lies.exposed/compare/worker@0.1.6...worker@0.1.7) (2026-01-11)


### Miscellaneous

* **admin:** renamed service to 'admin' ([#3035](https://github.com/lies-exposed/lies.exposed/issues/3035)) ([b88833a](https://github.com/lies-exposed/lies.exposed/commit/b88833a6a915bd0d9e0da639b034642b614a01eb))
* **deps:** update dev dependencies ([#3036](https://github.com/lies-exposed/lies.exposed/issues/3036)) ([f2a56cc](https://github.com/lies-exposed/lies.exposed/commit/f2a56cc94fc740e7e60868997273d91401545839))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.7
    * @liexp/core bumped to 0.1.3
    * @liexp/shared bumped to 0.1.7
  * devDependencies
    * @liexp/test bumped to 0.1.7

## [0.1.6](https://github.com/lies-exposed/lies.exposed/compare/worker@0.1.5...worker@0.1.6) (2026-01-07)


### Miscellaneous

* **worker:** proper mocks initialization for e2e tests ([#2998](https://github.com/lies-exposed/lies.exposed/issues/2998)) ([4619599](https://github.com/lies-exposed/lies.exposed/commit/4619599251bb8eca66c3a35ad17d10e0f9c3d2a9))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.6
    * @liexp/shared bumped to 0.1.6
  * devDependencies
    * @liexp/test bumped to 0.1.6

## [0.1.5](https://github.com/lies-exposed/lies.exposed/compare/worker@0.1.4...worker@0.1.5) (2026-01-05)


### Bug Fixes

* **backend:** handle space TLS connection via env variable ([#2986](https://github.com/lies-exposed/lies.exposed/issues/2986)) ([ccfa27e](https://github.com/lies-exposed/lies.exposed/commit/ccfa27ed47281a7d7975c0d0506d342f3ba2468b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.5
    * @liexp/shared bumped to 0.1.5

## [0.1.4](https://github.com/lies-exposed/lies.exposed/compare/worker@0.1.3...worker@0.1.4) (2026-01-05)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.4
    * @liexp/shared bumped to 0.1.4

## [0.1.3](https://github.com/lies-exposed/lies.exposed/compare/worker@0.1.2...worker@0.1.3) (2026-01-03)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.3
    * @liexp/core bumped to 0.1.2
    * @liexp/shared bumped to 0.1.3

## [0.1.2](https://github.com/lies-exposed/lies.exposed/compare/worker@0.1.1...worker@0.1.2) (2026-01-01)


### Miscellaneous

* **deps-dev:** bump @types/lodash from 4.17.20 to 4.17.21 ([#2939](https://github.com/lies-exposed/lies.exposed/issues/2939)) ([d027f03](https://github.com/lies-exposed/lies.exposed/commit/d027f033cf9a7c631e1434a23851d3cdc99dd3a4))
* **deps:** bump pdfjs-dist from 5.4.149 to 5.4.530 ([#2941](https://github.com/lies-exposed/lies.exposed/issues/2941)) ([3b64984](https://github.com/lies-exposed/lies.exposed/commit/3b64984ce77017e64481035ce98ef3411980cbc7))
* **deps:** bump typeorm from 0.3.27 to 0.3.28 ([#2937](https://github.com/lies-exposed/lies.exposed/issues/2937)) ([d4fb0d8](https://github.com/lies-exposed/lies.exposed/commit/d4fb0d80a1222e8c25942fac4e229b57bfa00576))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.2
    * @liexp/shared bumped to 0.1.2

## [0.1.1](https://github.com/lies-exposed/lies.exposed/compare/worker@0.1.0...worker@0.1.1) (2025-12-30)


### Miscellaneous

* **worker:** replace "as any" with proper types ([#2917](https://github.com/lies-exposed/lies.exposed/issues/2917)) ([2ba28dd](https://github.com/lies-exposed/lies.exposed/commit/2ba28dd988c7d88aec95c7f88bf36e0e904ed480))
* **workspace:** bump the vite group across 8 directories with 2 updates ([#2894](https://github.com/lies-exposed/lies.exposed/issues/2894)) ([9b335af](https://github.com/lies-exposed/lies.exposed/commit/9b335afd53d543e8225464c7cb93d62986bb8b9b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.1
    * @liexp/core bumped to 0.1.1
    * @liexp/shared bumped to 0.1.1
