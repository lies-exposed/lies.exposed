# Changelog

## [0.12.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.11.0...@liexp/io@0.12.0) (2027-01-02)


### Features

* **chat:** list every tool the agent has available ([#4401](https://github.com/lies-exposed/lies.exposed/issues/4401)) ([345747a](https://github.com/lies-exposed/lies.exposed/commit/345747a71de1daa080a58fafedd79f1efed0601d))


### Bug Fixes

* **api:** accept plain-string URL filter values on list endpoints ([#4362](https://github.com/lies-exposed/lies.exposed/issues/4362)) ([e9b3ff3](https://github.com/lies-exposed/lies.exposed/commit/e9b3ff365ea39a3e0801572f1603312c122e8f22))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.12.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.12.0

## [0.11.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.10.0...@liexp/io@0.11.0) (2026-12-22)


### Bug Fixes

* **agent,admin:** close the remaining chat recovery gaps ([#4295](https://github.com/lies-exposed/lies.exposed/issues/4295)) ([576a5f7](https://github.com/lies-exposed/lies.exposed/commit/576a5f7c507b4ee2b41044df80313e74b243f88d))
* **agent,admin:** make stopped chats continuable and surface stream failures ([#4294](https://github.com/lies-exposed/lies.exposed/issues/4294)) ([9358d2f](https://github.com/lies-exposed/lies.exposed/commit/9358d2fa7ba0b934ad66915ea17dfd510336fc46))
* **ui:** show excerpt/body editors on the actor create form (HOM-1932) ([#4332](https://github.com/lies-exposed/lies.exposed/issues/4332)) ([56bdd18](https://github.com/lies-exposed/lies.exposed/commit/56bdd185cac4fe560534c8edc179babf873da742))


### Miscellaneous

* **deps:** bump eslint deps to latest patches ([#4292](https://github.com/lies-exposed/lies.exposed/issues/4292)) ([5dc39cc](https://github.com/lies-exposed/lies.exposed/commit/5dc39cc60240a207cc356aa29a0395ca492dbbd7))
* **deps:** bump vitest deps to latest patches ([#4291](https://github.com/lies-exposed/lies.exposed/issues/4291)) ([8836888](https://github.com/lies-exposed/lies.exposed/commit/8836888e6b10ff078a535b7c83275d2d6f27ab86))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.11.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.11.0

## [0.10.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.9.0...@liexp/io@0.10.0) (2026-12-11)


### Features

* **admin:** AI Enrich button for links, actors, groups and media ([#4231](https://github.com/lies-exposed/lies.exposed/issues/4231)) ([dba615d](https://github.com/lies-exposed/lies.exposed/commit/dba615d50f6f68256a421e39deb08846fd1e70a0))
* **agent,admin:** link chat conversations to platform records ([#4249](https://github.com/lies-exposed/lies.exposed/issues/4249)) ([c7a300f](https://github.com/lies-exposed/lies.exposed/commit/c7a300f56013e893eae8812cbf6ae75ecc983e48))
* **api:** GET /networks/temporal endpoint (HOM-1802) ([#4278](https://github.com/lies-exposed/lies.exposed/issues/4278)) ([dc2a5a4](https://github.com/lies-exposed/lies.exposed/commit/dc2a5a48ec6fcefdfa13fc359390203ed81e2978))
* **io,shared:** event extraction output schema and merge helper ([#4221](https://github.com/lies-exposed/lies.exposed/issues/4221)) ([4b9c989](https://github.com/lies-exposed/lies.exposed/commit/4b9c989d10daf1c4ca0dde8157dcb65d9233a32c))
* **worker:** gate openai-update-event jobs behind manual review ([#4222](https://github.com/lies-exposed/lies.exposed/issues/4222)) ([554b57e](https://github.com/lies-exposed/lies.exposed/commit/554b57ea0551c69a0c8746e3d0a29494331f0940))


### Bug Fixes

* **keywords:** allow hyphens and underscores in Tag schema and validate MCP keyword tools ([#4285](https://github.com/lies-exposed/lies.exposed/issues/4285)) ([15ac739](https://github.com/lies-exposed/lies.exposed/commit/15ac73940f2ec587d2dd1a08b6c762888e0b7422))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.10.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.10.0

## [0.9.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.8.0...@liexp/io@0.9.0) (2026-11-23)


### Features

* **agent,admin:** report AI chat errors to Sentry ([#4017](https://github.com/lies-exposed/lies.exposed/issues/4017)) ([3867eb6](https://github.com/lies-exposed/lies.exposed/commit/3867eb6acaec6c3a5f3b350c213b83bfbb564e5f))
* **agent:** target rhino-coder, fix memory scope and reasoning/token handling ([#4151](https://github.com/lies-exposed/lies.exposed/issues/4151)) ([b64f0ca](https://github.com/lies-exposed/lies.exposed/commit/b64f0ca8639e14dd7cac2babecb2056dac4eb0b2))


### Bug Fixes

* **api:** close token-login bypass, rate limit login, scope POST /media, attribute MCP media ([#4114](https://github.com/lies-exposed/lies.exposed/issues/4114)) ([d58b1bb](https://github.com/lies-exposed/lies.exposed/commit/d58b1bb0355ac9349dab05083976b65cbf8dc02d))
* **core,admin,web,worker,ai-bot:** replace any with specific types across 22 files ([#4033](https://github.com/lies-exposed/lies.exposed/issues/4033)) ([fa982da](https://github.com/lies-exposed/lies.exposed/commit/fa982da449f43e23eead3f1d6494b79c748516de))
* **io,core,test,agent:** type remaining any casts (HOM-1578 WS71) ([#4182](https://github.com/lies-exposed/lies.exposed/issues/4182)) ([b341f96](https://github.com/lies-exposed/lies.exposed/commit/b341f96c24f5c52002fd3dcf8eb0f115150d8245))


### Miscellaneous

* **admin:** eliminate remaining any casts in admin package ([#4103](https://github.com/lies-exposed/lies.exposed/issues/4103)) ([8f49cc1](https://github.com/lies-exposed/lies.exposed/commit/8f49cc147aa6bc2fb57fd55ebfe1fea2d26429cf))
* enable vitest fsModuleCache and tune isolation ([#4006](https://github.com/lies-exposed/lies.exposed/issues/4006)) ([06cada1](https://github.com/lies-exposed/lies.exposed/commit/06cada1a3c0e5eaa979e00776e8a967812f604b8))
* update dev dependencies and remove eslint-disable comments ([#4110](https://github.com/lies-exposed/lies.exposed/issues/4110)) ([7beb247](https://github.com/lies-exposed/lies.exposed/commit/7beb2472dc06a4260ce3c474921ee3ed401fdd83))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.9.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.9.0

## [0.8.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.7.0...@liexp/io@0.8.0) (2026-11-07)


### Bug Fixes

* **ai-bot:** make AI queue jobs reliable and stop corrupting entities ([#3987](https://github.com/lies-exposed/lies.exposed/issues/3987)) ([271e036](https://github.com/lies-exposed/lies.exposed/commit/271e036296e24dc35aefc0d732a0f45a24279cd8))


### Miscellaneous

* bump pnpm 12 ([#3981](https://github.com/lies-exposed/lies.exposed/issues/3981)) ([4eb0322](https://github.com/lies-exposed/lies.exposed/commit/4eb0322b7081ee4620ba42ac1217c15cd75ed019))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.8.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.8.0

## [0.7.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.6.1...@liexp/io@0.7.0) (2026-10-28)


### Miscellaneous

* **@liexp/io:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.7.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.7.0

## [0.6.1](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.6.0...@liexp/io@0.6.1) (2026-09-23)


### Bug Fixes

* scrub JWT leak in queue errors, admin queue crash, Docker cache staleness ([#3868](https://github.com/lies-exposed/lies.exposed/issues/3868)) ([cdaf13f](https://github.com/lies-exposed/lies.exposed/commit/cdaf13f9efa8df2861a437ecf27f2ff62db44d86))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.6.1
  * devDependencies
    * @liexp/eslint-config bumped to 0.6.1

## [0.6.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.22...@liexp/io@0.6.0) (2026-09-12)


### Features

* **typeorm:** migrate TypeORM from v0.3 to v1 ([#3847](https://github.com/lies-exposed/lies.exposed/issues/3847)) ([06b671f](https://github.com/lies-exposed/lies.exposed/commit/06b671f842a53b7724b0b0d076c9cc29e8118cd3))


### Miscellaneous

* bump dev deps ([#3846](https://github.com/lies-exposed/lies.exposed/issues/3846)) ([a7b97b4](https://github.com/lies-exposed/lies.exposed/commit/a7b97b4de74bd9a220f1e512d6e9e7e28f8e070c))
* migrate pnpm to v11 and drop corepack ([#3859](https://github.com/lies-exposed/lies.exposed/issues/3859)) ([70b2ba3](https://github.com/lies-exposed/lies.exposed/commit/70b2ba30933f5aba2cb75c2d4cd935deb30e07cb))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.6.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.6.0

## [0.5.22](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.21...@liexp/io@0.5.22) (2026-08-04)


### Miscellaneous

* **@liexp/io:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.22
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.22

## [0.5.21](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.20...@liexp/io@0.5.21) (2026-08-01)


### Bug Fixes

* **ci:** pin checkout ref to PR head SHA on pull_request_target ([#3768](https://github.com/lies-exposed/lies.exposed/issues/3768)) ([672a501](https://github.com/lies-exposed/lies.exposed/commit/672a501ff0408e440602b4b189dfc46e6e91b4a3))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.21
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.21

## [0.5.20](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.19...@liexp/io@0.5.20) (2026-07-18)


### Miscellaneous

* **@liexp/io:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.20
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.20

## [0.5.19](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.18...@liexp/io@0.5.19) (2026-07-13)


### Miscellaneous

* bump @typescript/native-preview to 7.0.0-dev.20260623.1 ([#3701](https://github.com/lies-exposed/lies.exposed/issues/3701)) ([4dcad02](https://github.com/lies-exposed/lies.exposed/commit/4dcad0282789c7dc00eb0cea9d9dbd4e4695a4ca))
* bump tsgo to latest dev tag ([#3724](https://github.com/lies-exposed/lies.exposed/issues/3724)) ([3ae249e](https://github.com/lies-exposed/lies.exposed/commit/3ae249e491a9141651efe3e1ec14edf1eb1947a2))
* migrate to TypeScript 7 and disable eslint-plugin-fp-ts ([#3733](https://github.com/lies-exposed/lies.exposed/issues/3733)) ([28b6f6b](https://github.com/lies-exposed/lies.exposed/commit/28b6f6b097d9c1c4b39cc691992a4ad65e930a2a))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.19
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.19

## [0.5.18](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.17...@liexp/io@0.5.18) (2026-06-11)


### Bug Fixes

* add model override support for queue edit UI ([#3627](https://github.com/lies-exposed/lies.exposed/issues/3627)) ([d17a3b6](https://github.com/lies-exposed/lies.exposed/commit/d17a3b616d596abe50e2fa7edb6d4d2fb07fd503))


### Miscellaneous

* migrate to @typescript/native-preview ([#3583](https://github.com/lies-exposed/lies.exposed/issues/3583)) ([21ec836](https://github.com/lies-exposed/lies.exposed/commit/21ec8365943bd5e8b99a858039799d4eb6985b22))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.18
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.18

## [0.5.17](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.16...@liexp/io@0.5.17) (2026-05-13)


### Miscellaneous

* **@liexp/io:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.17
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.17

## [0.5.16](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.15...@liexp/io@0.5.16) (2026-05-07)


### Bug Fixes

* **agent:** read models from LocalAI api ([#3622](https://github.com/lies-exposed/lies.exposed/issues/3622)) ([a7f0e69](https://github.com/lies-exposed/lies.exposed/commit/a7f0e694dd14920eaace6225f13f39608088070d))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.16
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.16

## [0.5.15](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.14...@liexp/io@0.5.15) (2026-04-30)


### Miscellaneous

* **@liexp/io:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.15
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.15

## [0.5.14](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.13...@liexp/io@0.5.14) (2026-04-30)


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
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.14

## [0.5.13](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.12...@liexp/io@0.5.13) (2026-04-13)


### Bug Fixes

* **admin:** show token usages and conversation history for AI chat ([#3509](https://github.com/lies-exposed/lies.exposed/issues/3509)) ([ce16dd0](https://github.com/lies-exposed/lies.exposed/commit/ce16dd0e963bc2bc9577affb66a9d796ad326a62))
* **agent:** added qwen3.5-9b for openai provider ([#3468](https://github.com/lies-exposed/lies.exposed/issues/3468)) ([1cc8f4c](https://github.com/lies-exposed/lies.exposed/commit/1cc8f4c67b98d4e6a23c6e0a37c51af2aeff999f))
* **agent:** use specific env for api baseUrl and MCP route ([#3506](https://github.com/lies-exposed/lies.exposed/issues/3506)) ([bcdb6bc](https://github.com/lies-exposed/lies.exposed/commit/bcdb6bc3e56e12a4c37ca62e1ad882b8b70f1a11))
* **api:** make description optional in EditLink body schema ([#3447](https://github.com/lies-exposed/lies.exposed/issues/3447)) ([73033f4](https://github.com/lies-exposed/lies.exposed/commit/73033f4f326f27d67fa44d9cadf8d6b1068f3d70))


### Miscellaneous

* removed old models for localai ([#3510](https://github.com/lies-exposed/lies.exposed/issues/3510)) ([57f3898](https://github.com/lies-exposed/lies.exposed/commit/57f38985b98da8d307ca593058d50e31568a127d))
* replace vite-tsconfig-paths plugin and remove esbuild conflicts ([#3477](https://github.com/lies-exposed/lies.exposed/issues/3477)) ([de439af](https://github.com/lies-exposed/lies.exposed/commit/de439afc1b62eda0c7bbc0d32612ff07d0c44490))
* **test:** switch unit tests to vmForks pool with groupOrder fixes ([#3505](https://github.com/lies-exposed/lies.exposed/issues/3505)) ([30709af](https://github.com/lies-exposed/lies.exposed/commit/30709af89801c36ebb004209511101c7f10a7fa4))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.13
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.13

## [0.5.12](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.11...@liexp/io@0.5.12) (2026-03-20)


### Miscellaneous

* **@liexp/io:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.12
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.12

## [0.5.11](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.10...@liexp/io@0.5.11) (2026-03-18)


### Miscellaneous

* bump pnpm to 10.32.1 ([#3439](https://github.com/lies-exposed/lies.exposed/issues/3439)) ([7a15bc4](https://github.com/lies-exposed/lies.exposed/commit/7a15bc435542fe86f4c0ada9e52b43765e19bde7))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.11
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.11

## [0.5.10](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.9...@liexp/io@0.5.10) (2026-03-16)


### Miscellaneous

* **@liexp/io:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.10
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.10

## [0.5.9](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.8...@liexp/io@0.5.9) (2026-03-15)


### Miscellaneous

* **@liexp/io:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.9
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.9

## [0.5.8](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.7...@liexp/io@0.5.8) (2026-03-15)


### Miscellaneous

* **@liexp/io:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.8
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.8

## [0.5.7](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.6...@liexp/io@0.5.7) (2026-03-15)


### Bug Fixes

* **agent:** partial cli edit body ([#3392](https://github.com/lies-exposed/lies.exposed/issues/3392)) ([12efac3](https://github.com/lies-exposed/lies.exposed/commit/12efac3dac9c2dac94ae27b8ec823aa9adca0ef6))
* **api:** drop old 'body' columns and renamed current 'body2' to 'body' ([#3389](https://github.com/lies-exposed/lies.exposed/issues/3389)) ([9ae4881](https://github.com/lies-exposed/lies.exposed/commit/9ae4881c4ca5fdbc30ac3d77568f59d5c001b1ee))
* **api:** handle undefined fields in edit body ([#3391](https://github.com/lies-exposed/lies.exposed/issues/3391)) ([a33d173](https://github.com/lies-exposed/lies.exposed/commit/a33d1738d88a64027f8de379f1923d675d417f6e))
* **io:** handle ISO date strings in jsonb data for validateEither ([#3394](https://github.com/lies-exposed/lies.exposed/issues/3394)) ([b144fe8](https://github.com/lies-exposed/lies.exposed/commit/b144fe840e464f1ac34cc53be6cd93498d9f0814))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.7
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.7

## [0.5.6](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.5...@liexp/io@0.5.6) (2026-03-11)


### Bug Fixes

* **io:** make url optional in EditLink schema ([#3362](https://github.com/lies-exposed/lies.exposed/issues/3362)) ([2fae15a](https://github.com/lies-exposed/lies.exposed/commit/2fae15a6d96945a10ef9654f3bdff5672293339f))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.6
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.6

## [0.5.5](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.4...@liexp/io@0.5.5) (2026-03-08)


### Bug Fixes

* **agent:** add story CLI command group with spec tests ([#3351](https://github.com/lies-exposed/lies.exposed/issues/3351)) ([03aae78](https://github.com/lies-exposed/lies.exposed/commit/03aae782b20021988a19384bc0cd609c7e288e56))


### Miscellaneous

* **shared:** remove Project resource from the codebase ([#3348](https://github.com/lies-exposed/lies.exposed/issues/3348)) ([d781ab3](https://github.com/lies-exposed/lies.exposed/commit/d781ab3d239fbb6ff899f17c78cda900788ec3ab))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.5
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.5

## [0.5.4](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.3...@liexp/io@0.5.4) (2026-03-07)


### Bug Fixes

* **agent:** agent supervisor ([#3344](https://github.com/lies-exposed/lies.exposed/issues/3344)) ([723675e](https://github.com/lies-exposed/lies.exposed/commit/723675e1f5b2e0c5474c40944239cf6b8b9cb9b7))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.4
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.4

## [0.5.3](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.2...@liexp/io@0.5.3) (2026-03-04)


### Miscellaneous

* **@liexp/io:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.3
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.3

## [0.5.2](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.1...@liexp/io@0.5.2) (2026-03-01)


### Miscellaneous

* **@liexp/io:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.2
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.2

## [0.5.1](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.0...@liexp/io@0.5.1) (2026-02-28)


### Miscellaneous

* **@liexp/io:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.1
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.1

## [0.5.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.4...@liexp/io@0.5.0) (2026-02-28)


### Bug Fixes

* **ui:** add link entity registration from BlockNote editor  ([#3264](https://github.com/lies-exposed/lies.exposed/issues/3264)) ([0c6ec5b](https://github.com/lies-exposed/lies.exposed/commit/0c6ec5b53b35cbd0b24f6883ef18b610702eb5a0))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.0

## [0.4.4](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.3...@liexp/io@0.4.4) (2026-02-24)


### Bug Fixes

* **admin:** implement sorting for queue resources ([#3234](https://github.com/lies-exposed/lies.exposed/issues/3234)) ([9e2cb6b](https://github.com/lies-exposed/lies.exposed/commit/9e2cb6b264bf8afad3efef7bdc6ee38a25622429))
* advanced lazy-loading patterns for web bundle optimization ([#3235](https://github.com/lies-exposed/lies.exposed/issues/3235)) ([571c9b8](https://github.com/lies-exposed/lies.exposed/commit/571c9b8fca271601fa9e7d3c08f3c101a965a292))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.4.4
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.4

## [0.4.3](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.2...@liexp/io@0.4.3) (2026-02-22)


### Bug Fixes

* **ai-bot:** flow to update multiple entities from a link ([#3214](https://github.com/lies-exposed/lies.exposed/issues/3214)) ([d36a398](https://github.com/lies-exposed/lies.exposed/commit/d36a3987a390da3e6c482e6f64bcb5f9025440e8))
* **backend:** added status to LinkEntity ([#3156](https://github.com/lies-exposed/lies.exposed/issues/3156)) ([71980bf](https://github.com/lies-exposed/lies.exposed/commit/71980bf2e401423c85cb1722e8cff338792b1864))
* **workspace:** add @liexp/eslint-config to tsconfig references in all packages/services ([#3225](https://github.com/lies-exposed/lies.exposed/issues/3225)) ([6607a57](https://github.com/lies-exposed/lies.exposed/commit/6607a57d4fcc70a2c4910fde55eb5d333aa6f6c0))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.4.3
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.3

## [0.4.2](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.1...@liexp/io@0.4.2) (2026-02-19)


### Miscellaneous

* **@liexp/io:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.4.2
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.2

## [0.4.1](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.0...@liexp/io@0.4.1) (2026-02-18)


### Bug Fixes

* **admin:** added descriptive labels for actor relation type values ([#3198](https://github.com/lies-exposed/lies.exposed/issues/3198)) ([a31d9fa](https://github.com/lies-exposed/lies.exposed/commit/a31d9fa438bae3fe0f3db03134f42a93a9f5fe4e))
* **agent:** multiprovider AI agent configuration ([#3206](https://github.com/lies-exposed/lies.exposed/issues/3206)) ([06920b4](https://github.com/lies-exposed/lies.exposed/commit/06920b4bf246b7c22f5c5acc9f9cd8b4909a1e13))


### Miscellaneous

* errors refactor ([#3207](https://github.com/lies-exposed/lies.exposed/issues/3207)) ([ed74cee](https://github.com/lies-exposed/lies.exposed/commit/ed74ceea7c12764221f40d6f30f76c3a55e20373))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.4.1
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.1

## [0.4.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.3.0...@liexp/io@0.4.0) (2026-02-15)


### Bug Fixes

* mcp tools ([#3188](https://github.com/lies-exposed/lies.exposed/issues/3188)) ([3b9a8ce](https://github.com/lies-exposed/lies.exposed/commit/3b9a8ceefe7ee7510820d039a3fea4de29f58cbd))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.4.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.0

## [0.3.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.2.5...@liexp/io@0.3.0) (2026-02-11)


### Features

* create actor relation ([#3167](https://github.com/lies-exposed/lies.exposed/issues/3167)) ([f251e56](https://github.com/lies-exposed/lies.exposed/commit/f251e56a8b360dae003b88601f5bbe03cdf4216e))


### Miscellaneous

* **workspace:** use cache for eslint ([#3164](https://github.com/lies-exposed/lies.exposed/issues/3164)) ([1584975](https://github.com/lies-exposed/lies.exposed/commit/1584975500ad8e1e916419bcedb4e4629e7c8cc3))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.3.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.3.0

## [0.2.5](https://github.com/lies-exposed/lies.exposed/compare/@liexp/io@0.2.4...@liexp/io@0.2.5) (2026-01-30)


### Miscellaneous

* **@liexp/io:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.2.5
  * devDependencies
    * @liexp/eslint-config bumped to 0.2.5

## [0.2.4](https://github.com/lies-exposed/lies.exposed/compare/@liexp/io@0.2.3...@liexp/io@0.2.4) (2026-01-28)


### Miscellaneous

* moved queue implementation from fs to pg ([#3136](https://github.com/lies-exposed/lies.exposed/issues/3136)) ([5d9efc8](https://github.com/lies-exposed/lies.exposed/commit/5d9efc865751e6468b0e883a87005029f4e32802))
* refactor error logic ([#3129](https://github.com/lies-exposed/lies.exposed/issues/3129)) ([d04b8ff](https://github.com/lies-exposed/lies.exposed/commit/d04b8ffddb517d49feae3a22649e988bdc77658e))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.1.6

## [0.2.3](https://github.com/lies-exposed/lies.exposed/compare/@liexp/io@0.2.2...@liexp/io@0.2.3) (2026-01-24)


### Bug Fixes

* **eslint-config:** created new package with eslint config from @liexp/core ([#3118](https://github.com/lies-exposed/lies.exposed/issues/3118)) ([730d029](https://github.com/lies-exposed/lies.exposed/commit/730d029296f7e539f6db494488e83cf89d8fefd5))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.1.5
  * devDependencies
    * @liexp/eslint-config bumped to 0.1.0

## [0.2.2](https://github.com/lies-exposed/lies.exposed/compare/@liexp/io@0.2.1...@liexp/io@0.2.2) (2026-01-23)


### Bug Fixes

* **ai-bot:** create event from links prompt without json schema ([#3108](https://github.com/lies-exposed/lies.exposed/issues/3108)) ([60f47a7](https://github.com/lies-exposed/lies.exposed/commit/60f47a7bc94e5456843bc110fb9125c276f963ea))

## [0.2.1](https://github.com/lies-exposed/lies.exposed/compare/@liexp/io@0.2.0...@liexp/io@0.2.1) (2026-01-21)


### Bug Fixes

* **ai-bot:** add create event from multiple links feature ([#3098](https://github.com/lies-exposed/lies.exposed/issues/3098)) ([#3099](https://github.com/lies-exposed/lies.exposed/issues/3099)) ([8644ffc](https://github.com/lies-exposed/lies.exposed/commit/8644ffc883fd294e130cbcee3ef6865a9ca28628))


### Miscellaneous

* **deps:** bump uuid from 11.1.0 to 13.0.0 ([#2940](https://github.com/lies-exposed/lies.exposed/issues/2940)) ([45a4e15](https://github.com/lies-exposed/lies.exposed/commit/45a4e15ec0bbfc5f0c8f803b3435c89708a5bb5f))
* **io:** extract io codecs from @liexp/shared to new @liexp/io package ([#3088](https://github.com/lies-exposed/lies.exposed/issues/3088)) ([6be0b5f](https://github.com/lies-exposed/lies.exposed/commit/6be0b5f515a3b169ef9655996d155ce0fde69990))

## Changelog
