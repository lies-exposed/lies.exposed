# Changelog

## [0.12.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.11.0...admin@0.12.0) (2027-01-02)


### Features

* **chat:** list every tool the agent has available ([#4401](https://github.com/lies-exposed/lies.exposed/issues/4401)) ([345747a](https://github.com/lies-exposed/lies.exposed/commit/345747a71de1daa080a58fafedd79f1efed0601d))


### Bug Fixes

* **admin:** auto-resume chat runs that drop mid-reply ([#4364](https://github.com/lies-exposed/lies.exposed/issues/4364)) ([1306839](https://github.com/lies-exposed/lies.exposed/commit/1306839a59690a3fbb6243a3872ec56829a560a3))
* **admin:** durable recovery for stale dynamic import chunks (HOM-2028) ([#4372](https://github.com/lies-exposed/lies.exposed/issues/4372)) ([6953027](https://github.com/lies-exposed/lies.exposed/commit/69530270bb6559193e2f566b4473cf5486dcbcaf))
* **admin:** self-heal stale dynamic-import chunks after deploy (ADMIN-7) ([#4370](https://github.com/lies-exposed/lies.exposed/issues/4370)) ([eb63c56](https://github.com/lies-exposed/lies.exposed/commit/eb63c56e8db5ef63ddb468ce271371fcdc97b732))
* **agent:** steer api_find_actors toward varied, productive calls ([#4368](https://github.com/lies-exposed/lies.exposed/issues/4368)) ([e595413](https://github.com/lies-exposed/lies.exposed/commit/e59541392d7eb4fe55328f25f80d50b13f1c3579))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.12.0
    * @liexp/core bumped to 0.12.0
    * @liexp/io bumped to 0.12.0
    * @liexp/shared bumped to 0.12.0
    * @liexp/ui bumped to 0.12.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.12.0
    * @liexp/test bumped to 0.12.0

## [0.11.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.10.0...admin@0.11.0) (2026-12-22)


### Features

* **admin,ui:** use the shared ChatUI for the AG-UI chat ([#4323](https://github.com/lies-exposed/lies.exposed/issues/4323)) ([77cec66](https://github.com/lies-exposed/lies.exposed/commit/77cec664f8da198a09ba2779ca6104a8c3edd061))
* **agent,admin:** assistant-ui chat over AG-UI, opt-in beside the current one ([#4300](https://github.com/lies-exposed/lies.exposed/issues/4300)) ([c341e7e](https://github.com/lies-exposed/lies.exposed/commit/c341e7e68a39e7beae677df9652bb01d98e984de))
* **chat:** admin chat management UI — panel geometry, floating button, a11y ([#4331](https://github.com/lies-exposed/lies.exposed/issues/4331)) ([36615b3](https://github.com/lies-exposed/lies.exposed/commit/36615b39b7d01d7faa514c553f65ef20194ee500))
* **home:** design tokens → MUI theme + CSS variables (HOM-1958) ([#4343](https://github.com/lies-exposed/lies.exposed/issues/4343)) ([3bd6383](https://github.com/lies-exposed/lies.exposed/commit/3bd6383057a672854ee7eafea173bfebc67d9402))
* **ui:** responsive admin chat conversation UI (HOM-1929) ([#4329](https://github.com/lies-exposed/lies.exposed/issues/4329)) ([0bc5343](https://github.com/lies-exposed/lies.exposed/commit/0bc534373ceb874756d7267c5ffc06965e61c908))


### Bug Fixes

* **admin:** style the assistant-ui chat ([#4322](https://github.com/lies-exposed/lies.exposed/issues/4322)) ([50a7673](https://github.com/lies-exposed/lies.exposed/commit/50a76737fe42f14a0d0778d86f4a0e496f56a5d3))
* **admin:** update actor without avatar (HOM-1933) ([#4334](https://github.com/lies-exposed/lies.exposed/issues/4334)) ([c8c95ab](https://github.com/lies-exposed/lies.exposed/commit/c8c95abef054b880c3c2ba791b1ae28ba922a226))
* **admin:** wait longer for a silent agent in the chat ([#4324](https://github.com/lies-exposed/lies.exposed/issues/4324)) ([4ece475](https://github.com/lies-exposed/lies.exposed/commit/4ece4754c013ed4edae396dd6e80aa759cbe3981))
* **agent,admin:** close the remaining chat recovery gaps ([#4295](https://github.com/lies-exposed/lies.exposed/issues/4295)) ([576a5f7](https://github.com/lies-exposed/lies.exposed/commit/576a5f7c507b4ee2b41044df80313e74b243f88d))
* **agent,admin:** make Stop cancel the model call and close the stopped turn ([#4299](https://github.com/lies-exposed/lies.exposed/issues/4299)) ([5f53902](https://github.com/lies-exposed/lies.exposed/commit/5f5390220b602fbaa6f870e85ba16fb3e373201c))
* **agent,admin:** make stopped chats continuable and surface stream failures ([#4294](https://github.com/lies-exposed/lies.exposed/issues/4294)) ([9358d2f](https://github.com/lies-exposed/lies.exposed/commit/9358d2fa7ba0b934ad66915ea17dfd510336fc46))
* **ui:** send status from the link create form (HOM-1934) ([#4333](https://github.com/lies-exposed/lies.exposed/issues/4333)) ([374754d](https://github.com/lies-exposed/lies.exposed/commit/374754de3ba4c079434f59251fc74a805751706f))


### Miscellaneous

* **deps:** bump eslint deps to latest patches ([#4292](https://github.com/lies-exposed/lies.exposed/issues/4292)) ([5dc39cc](https://github.com/lies-exposed/lies.exposed/commit/5dc39cc60240a207cc356aa29a0395ca492dbbd7))
* **deps:** bump vitest deps to latest patches ([#4291](https://github.com/lies-exposed/lies.exposed/issues/4291)) ([8836888](https://github.com/lies-exposed/lies.exposed/commit/8836888e6b10ff078a535b7c83275d2d6f27ab86))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.11.0
    * @liexp/core bumped to 0.11.0
    * @liexp/io bumped to 0.11.0
    * @liexp/shared bumped to 0.11.0
    * @liexp/ui bumped to 0.11.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.11.0
    * @liexp/test bumped to 0.11.0

## [0.10.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.9.0...admin@0.10.0) (2026-12-11)


### Features

* **admin,ui:** single AI Enrich Event button with JSON result review ([#4225](https://github.com/lies-exposed/lies.exposed/issues/4225)) ([e1c66dc](https://github.com/lies-exposed/lies.exposed/commit/e1c66dcf586db9618bce3d32170289c4ffd132a5))
* **admin:** AI Enrich button for links, actors, groups and media ([#4231](https://github.com/lies-exposed/lies.exposed/issues/4231)) ([dba615d](https://github.com/lies-exposed/lies.exposed/commit/dba615d50f6f68256a421e39deb08846fd1e70a0))
* **agent,admin:** link chat conversations to platform records ([#4249](https://github.com/lies-exposed/lies.exposed/issues/4249)) ([c7a300f](https://github.com/lies-exposed/lies.exposed/commit/c7a300f56013e893eae8812cbf6ae75ecc983e48))


### Bug Fixes

* **admin:** keep chat panel under app bar and always show history button ([#4248](https://github.com/lies-exposed/lies.exposed/issues/4248)) ([e6e4dce](https://github.com/lies-exposed/lies.exposed/commit/e6e4dce6e6100d289b50aaf48d418141f67c6178))
* **admin:** make the ZeroClaw chat adapter usable ([#4219](https://github.com/lies-exposed/lies.exposed/issues/4219)) ([8cab83a](https://github.com/lies-exposed/lies.exposed/commit/8cab83af603ab27ccb5e41dbf962ee0dac88375d))
* **ai-bot:** make zeroclaw config optional and fix its spelling ([#4214](https://github.com/lies-exposed/lies.exposed/issues/4214)) ([7cfb025](https://github.com/lies-exposed/lies.exposed/commit/7cfb025ea18e27b7541601aa3dfd286894986cf4))
* **workspace:** clean up leftover test config issues ([#4220](https://github.com/lies-exposed/lies.exposed/issues/4220)) ([151ffde](https://github.com/lies-exposed/lies.exposed/commit/151ffde87dc283a5b2b89feec758f14e361208e0))
* **workspace:** stabilise e2e vite cache and fix blocknote test imports ([#4218](https://github.com/lies-exposed/lies.exposed/issues/4218)) ([911fb4c](https://github.com/lies-exposed/lies.exposed/commit/911fb4c8cc6448a0d1c58052d19d4de0460536f4))


### Miscellaneous

* **admin,ai-bot:** drop the zeroclaw agent integration ([#4271](https://github.com/lies-exposed/lies.exposed/issues/4271)) ([347c2c8](https://github.com/lies-exposed/lies.exposed/commit/347c2c8b94e3cd7e5f1dabe061e9a250dfe2ec5d))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.10.0
    * @liexp/core bumped to 0.10.0
    * @liexp/io bumped to 0.10.0
    * @liexp/shared bumped to 0.10.0
    * @liexp/ui bumped to 0.10.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.10.0
    * @liexp/test bumped to 0.10.0

## [0.9.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.8.0...admin@0.9.0) (2026-11-23)


### Features

* **admin, ai-bot:** add ZeroClaw adapter for agent-proxy (WS7) ([#4032](https://github.com/lies-exposed/lies.exposed/issues/4032)) ([7e745e2](https://github.com/lies-exposed/lies.exposed/commit/7e745e247ba36b7b836c33a8864f8708ad4964b8))
* **admin:** add chat history UI ([#4189](https://github.com/lies-exposed/lies.exposed/issues/4189)) ([eb4ada7](https://github.com/lies-exposed/lies.exposed/commit/eb4ada70bf632de8ed9c04a4a6dd6530b1079d6e))
* **admin:** add chat toggle button to CustomAppBar ([#4093](https://github.com/lies-exposed/lies.exposed/issues/4093)) ([5009425](https://github.com/lies-exposed/lies.exposed/commit/5009425f496428111e58cc534188dff0c7672f4a))
* **agent,admin:** report AI chat errors to Sentry ([#4017](https://github.com/lies-exposed/lies.exposed/issues/4017)) ([3867eb6](https://github.com/lies-exposed/lies.exposed/commit/3867eb6acaec6c3a5f3b350c213b83bfbb564e5f))
* **agent:** use API MCP tools, drop liexp_cli; chat UI sticky scroll + regenerate ([#4154](https://github.com/lies-exposed/lies.exposed/issues/4154)) ([f2e81dd](https://github.com/lies-exposed/lies.exposed/commit/f2e81dd4a9a704cd59412adfd8a954463fce76e1))
* **react:** migrate monorepo to React 19 ([#4183](https://github.com/lies-exposed/lies.exposed/issues/4183)) ([b00e204](https://github.com/lies-exposed/lies.exposed/commit/b00e2042d4215efb07872a444754cb14764fa711))
* **ui,admin:** add panel mode to AdminChat and ChatUI ([#4094](https://github.com/lies-exposed/lies.exposed/issues/4094)) ([85eb7e9](https://github.com/lies-exposed/lies.exposed/commit/85eb7e9ac0673d2aa698eaf88c41e65500348645))


### Bug Fixes

* **admin:** reduce any casts in admin test files (11 -&gt; 0) ([#4077](https://github.com/lies-exposed/lies.exposed/issues/4077)) ([30c3af5](https://github.com/lies-exposed/lies.exposed/commit/30c3af5e41de8a172ad3a0faeff53d1004944fcc))
* **core,admin,web,worker,ai-bot:** replace any with specific types across 22 files ([#4033](https://github.com/lies-exposed/lies.exposed/issues/4033)) ([fa982da](https://github.com/lies-exposed/lies.exposed/commit/fa982da449f43e23eead3f1d6494b79c748516de))
* **services:** remove any casts in web/agent/admin/worker tail (HOM-1547) ([#4161](https://github.com/lies-exposed/lies.exposed/issues/4161)) ([857f27d](https://github.com/lies-exposed/lies.exposed/commit/857f27d51af9901520725caa6ae1bd6ab85e5ffe))
* **ui,agent:** stop sending undefined network type/id and double-encoded member arrays (HOM-1598) ([#4194](https://github.com/lies-exposed/lies.exposed/issues/4194)) ([d34d3d4](https://github.com/lies-exposed/lies.exposed/commit/d34d3d484ca5546d0dec9b1ef2456a40c777ae0e))
* **ui:** remove any casts in events/admin/Graph components A (HOM-1513) ([#4140](https://github.com/lies-exposed/lies.exposed/issues/4140)) ([27164cf](https://github.com/lies-exposed/lies.exposed/commit/27164cf260b765166ec0ca84054cc4d7da7422b4))


### Miscellaneous

* **admin:** eliminate remaining any casts in admin package ([#4102](https://github.com/lies-exposed/lies.exposed/issues/4102)) ([f85fb3c](https://github.com/lies-exposed/lies.exposed/commit/f85fb3cbc8d46eadeb3faa7f45cf6994c631b8f0))
* **admin:** eliminate remaining any casts in admin package ([#4103](https://github.com/lies-exposed/lies.exposed/issues/4103)) ([8f49cc1](https://github.com/lies-exposed/lies.exposed/commit/8f49cc147aa6bc2fb57fd55ebfe1fea2d26429cf))
* **deps:** update msw from v2 to v3 ([#4007](https://github.com/lies-exposed/lies.exposed/issues/4007)) ([164e025](https://github.com/lies-exposed/lies.exposed/commit/164e02570ff4f7f609eb64bf189421e63643deb7))
* enable vitest fsModuleCache and tune isolation ([#4006](https://github.com/lies-exposed/lies.exposed/issues/4006)) ([06cada1](https://github.com/lies-exposed/lies.exposed/commit/06cada1a3c0e5eaa979e00776e8a967812f604b8))
* fix build and lint errors from [#4032](https://github.com/lies-exposed/lies.exposed/issues/4032)/[#4033](https://github.com/lies-exposed/lies.exposed/issues/4033) ([#4059](https://github.com/lies-exposed/lies.exposed/issues/4059)) ([ae56e7d](https://github.com/lies-exposed/lies.exposed/commit/ae56e7d85cf545d523109c6885d942345d464594))
* update dev dependencies and remove eslint-disable comments ([#4110](https://github.com/lies-exposed/lies.exposed/issues/4110)) ([7beb247](https://github.com/lies-exposed/lies.exposed/commit/7beb2472dc06a4260ce3c474921ee3ed401fdd83))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.9.0
    * @liexp/core bumped to 0.9.0
    * @liexp/io bumped to 0.9.0
    * @liexp/shared bumped to 0.9.0
    * @liexp/ui bumped to 0.9.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.9.0
    * @liexp/test bumped to 0.9.0

## [0.8.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.7.0...admin@0.8.0) (2026-11-07)


### Bug Fixes

* **web:** add standard mobile-web-app-capable meta tag ([#3934](https://github.com/lies-exposed/lies.exposed/issues/3934)) ([da96ae4](https://github.com/lies-exposed/lies.exposed/commit/da96ae41806ffe30dbd29dcfdca1b392042a3a2c))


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
    * @liexp/ui bumped to 0.8.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.8.0
    * @liexp/test bumped to 0.8.0

## [0.7.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.6.1...admin@0.7.0) (2026-10-28)


### Bug Fixes

* **web:** pin Mantine 8 for React 18 and report boundary errors to Sentry ([#3933](https://github.com/lies-exposed/lies.exposed/issues/3933)) ([fdfa65d](https://github.com/lies-exposed/lies.exposed/commit/fdfa65d67bca8a512d30274e525836687349ed66))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.7.0
    * @liexp/core bumped to 0.7.0
    * @liexp/io bumped to 0.7.0
    * @liexp/shared bumped to 0.7.0
    * @liexp/ui bumped to 0.7.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.7.0
    * @liexp/test bumped to 0.7.0

## [0.6.1](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.6.0...admin@0.6.1) (2026-09-23)


### Bug Fixes

* **admin:** restore default Sentry integrations for Bugsink capture ([#3872](https://github.com/lies-exposed/lies.exposed/issues/3872)) ([02ad3ea](https://github.com/lies-exposed/lies.exposed/commit/02ad3ea2ea5d7378d20e9b8e22a762b226ca94a9))
* scrub JWT leak in queue errors, admin queue crash, Docker cache staleness ([#3868](https://github.com/lies-exposed/lies.exposed/issues/3868)) ([cdaf13f](https://github.com/lies-exposed/lies.exposed/commit/cdaf13f9efa8df2861a437ecf27f2ff62db44d86))


### Miscellaneous

* **admin:** update Sentry DSN ([#3871](https://github.com/lies-exposed/lies.exposed/issues/3871)) ([b6b7529](https://github.com/lies-exposed/lies.exposed/commit/b6b7529c2b65e959d79ade768cd5e97162762c35))
* removed bugsink.lies.exposed deploy ([#3906](https://github.com/lies-exposed/lies.exposed/issues/3906)) ([6fdea12](https://github.com/lies-exposed/lies.exposed/commit/6fdea127198e5487415955f553bf8cc484560b4c))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.6.1
    * @liexp/core bumped to 0.6.1
    * @liexp/io bumped to 0.6.1
    * @liexp/shared bumped to 0.6.1
    * @liexp/ui bumped to 0.6.1
  * devDependencies
    * @liexp/eslint-config bumped to 0.6.1
    * @liexp/test bumped to 0.6.1

## [0.6.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.22...admin@0.6.0) (2026-09-12)


### Features

* **typeorm:** migrate TypeORM from v0.3 to v1 ([#3847](https://github.com/lies-exposed/lies.exposed/issues/3847)) ([06b671f](https://github.com/lies-exposed/lies.exposed/commit/06b671f842a53b7724b0b0d076c9cc29e8118cd3))


### Bug Fixes

* **admin:** guard streaming proxy error handler against write-after-end crash ([#3816](https://github.com/lies-exposed/lies.exposed/issues/3816)) ([f5ff812](https://github.com/lies-exposed/lies.exposed/commit/f5ff812a3f01c3e62073091064fcab229f7da9da))


### Miscellaneous

* bump dev deps ([#3846](https://github.com/lies-exposed/lies.exposed/issues/3846)) ([a7b97b4](https://github.com/lies-exposed/lies.exposed/commit/a7b97b4de74bd9a220f1e512d6e9e7e28f8e070c))
* migrate pnpm to v11 and drop corepack ([#3859](https://github.com/lies-exposed/lies.exposed/issues/3859)) ([70b2ba3](https://github.com/lies-exposed/lies.exposed/commit/70b2ba30933f5aba2cb75c2d4cd935deb30e07cb))
* use one instance of msw server for the whole e2e tests suite ([#3860](https://github.com/lies-exposed/lies.exposed/issues/3860)) ([fa8808f](https://github.com/lies-exposed/lies.exposed/commit/fa8808fb7b4be3d519911562873515bfb1b991a4))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.6.0
    * @liexp/core bumped to 0.6.0
    * @liexp/io bumped to 0.6.0
    * @liexp/shared bumped to 0.6.0
    * @liexp/ui bumped to 0.6.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.6.0
    * @liexp/test bumped to 0.6.0

## [0.5.22](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.21...admin@0.5.22) (2026-08-04)


### Miscellaneous

* **admin:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.22
    * @liexp/core bumped to 0.5.22
    * @liexp/io bumped to 0.5.22
    * @liexp/shared bumped to 0.5.22
    * @liexp/ui bumped to 0.5.22
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.22
    * @liexp/test bumped to 0.5.22

## [0.5.21](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.20...admin@0.5.21) (2026-08-01)


### Bug Fixes

* **api:** update queue job in place instead of delete-then-recreate ([#3785](https://github.com/lies-exposed/lies.exposed/issues/3785)) ([6625c89](https://github.com/lies-exposed/lies.exposed/commit/6625c89d70d6df60c8c6207492a7d5a85e2a44a6))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.21
    * @liexp/core bumped to 0.5.21
    * @liexp/io bumped to 0.5.21
    * @liexp/shared bumped to 0.5.21
    * @liexp/ui bumped to 0.5.21
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.21
    * @liexp/test bumped to 0.5.21

## [0.5.20](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.19...admin@0.5.20) (2026-07-18)


### Bug Fixes

* **admin:** auto-logout on 401 errors via axios interceptor ([#3757](https://github.com/lies-exposed/lies.exposed/issues/3757)) ([3c63eff](https://github.com/lies-exposed/lies.exposed/commit/3c63effd34ef104fd6ca4fc3e596e7d88db3cf1d))
* **deps:** switch from Alpine to Debian Bookworm for rolldown compatibility ([#3758](https://github.com/lies-exposed/lies.exposed/issues/3758)) ([59a9a2b](https://github.com/lies-exposed/lies.exposed/commit/59a9a2b8d10bdd4c091f9d1cdef901d02650c9db))


### Miscellaneous

* update [@types](https://github.com/types) dev deps ([#3754](https://github.com/lies-exposed/lies.exposed/issues/3754)) ([3b90a8a](https://github.com/lies-exposed/lies.exposed/commit/3b90a8a377bff2d81b5e9526274d955315e90fbc))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.20
    * @liexp/core bumped to 0.5.20
    * @liexp/io bumped to 0.5.20
    * @liexp/shared bumped to 0.5.20
    * @liexp/ui bumped to 0.5.20
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.20
    * @liexp/test bumped to 0.5.20

## [0.5.19](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.18...admin@0.5.19) (2026-07-13)


### Bug Fixes

* **api:** added model to Queue entity ([#3683](https://github.com/lies-exposed/lies.exposed/issues/3683)) ([43800ab](https://github.com/lies-exposed/lies.exposed/commit/43800ab64e5e6cb5119a4fc87cbf49cd54276cbd))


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
    * @liexp/ui bumped to 0.5.19
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.19
    * @liexp/test bumped to 0.5.19

## [0.5.18](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.17...admin@0.5.18) (2026-06-11)


### Bug Fixes

* add model override support for queue edit UI ([#3627](https://github.com/lies-exposed/lies.exposed/issues/3627)) ([d17a3b6](https://github.com/lies-exposed/lies.exposed/commit/d17a3b616d596abe50e2fa7edb6d4d2fb07fd503))
* **ui:** give model selector react-admin style ([#3680](https://github.com/lies-exposed/lies.exposed/issues/3680)) ([2c40a65](https://github.com/lies-exposed/lies.exposed/commit/2c40a65cf9c2df8cfe31fe2332fd10f947303a38))


### Miscellaneous

* migrate to @typescript/native-preview ([#3583](https://github.com/lies-exposed/lies.exposed/issues/3583)) ([21ec836](https://github.com/lies-exposed/lies.exposed/commit/21ec8365943bd5e8b99a858039799d4eb6985b22))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.18
    * @liexp/core bumped to 0.5.18
    * @liexp/io bumped to 0.5.18
    * @liexp/shared bumped to 0.5.18
    * @liexp/ui bumped to 0.5.18
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.18
    * @liexp/test bumped to 0.5.18

## [0.5.17](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.16...admin@0.5.17) (2026-05-13)


### Bug Fixes

* **admin:** fix 5 bugs in admin service ([#3625](https://github.com/lies-exposed/lies.exposed/issues/3625)) ([430af2a](https://github.com/lies-exposed/lies.exposed/commit/430af2a841a74926cb3de66f09f8ff71f03ca433))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.17
    * @liexp/core bumped to 0.5.17
    * @liexp/io bumped to 0.5.17
    * @liexp/shared bumped to 0.5.17
    * @liexp/ui bumped to 0.5.17
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.17
    * @liexp/test bumped to 0.5.17

## [0.5.16](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.15...admin@0.5.16) (2026-05-07)


### Miscellaneous

* **admin:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.16
    * @liexp/core bumped to 0.5.16
    * @liexp/io bumped to 0.5.16
    * @liexp/shared bumped to 0.5.16
    * @liexp/ui bumped to 0.5.16
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.16
    * @liexp/test bumped to 0.5.16

## [0.5.15](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.14...admin@0.5.15) (2026-04-30)


### Miscellaneous

* **admin:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.15
    * @liexp/core bumped to 0.5.15
    * @liexp/io bumped to 0.5.15
    * @liexp/shared bumped to 0.5.15
    * @liexp/ui bumped to 0.5.15
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.15
    * @liexp/test bumped to 0.5.15

## [0.5.14](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.13...admin@0.5.14) (2026-04-30)


### Bug Fixes

* **admin:** remove qs dep, inline bracket params serializer ([#3533](https://github.com/lies-exposed/lies.exposed/issues/3533)) ([75b36b6](https://github.com/lies-exposed/lies.exposed/commit/75b36b61d09ed5d6cd143abccc1d311c60312a57))
* replaced outdated react-virtualized with @tanstack/react-virtual ([#3584](https://github.com/lies-exposed/lies.exposed/issues/3584)) ([faea031](https://github.com/lies-exposed/lies.exposed/commit/faea0318d4b18cdffb01404161367042333b4205))


### Miscellaneous

* bump eslint to 10.2.1, prettier to 3.8.3 and typescript-eslint to 8.59.0 ([#3576](https://github.com/lies-exposed/lies.exposed/issues/3576)) ([4f39ac5](https://github.com/lies-exposed/lies.exposed/commit/4f39ac53113d22fef6c3076d8e659f94e4b2c605))
* migrate to typescript 6 ([#3599](https://github.com/lies-exposed/lies.exposed/issues/3599)) ([9391d22](https://github.com/lies-exposed/lies.exposed/commit/9391d225cda12ada602cf80b4b7592150cff15ac))
* remove localai service ([#3560](https://github.com/lies-exposed/lies.exposed/issues/3560)) ([bfa4bae](https://github.com/lies-exposed/lies.exposed/commit/bfa4bae9cbcd4f0ed58a4405687b4e8ff2355d63))
* typescript v6 compatibility steps ([#3555](https://github.com/lies-exposed/lies.exposed/issues/3555)) ([d52a4e8](https://github.com/lies-exposed/lies.exposed/commit/d52a4e8080f1b33aee2cc74f26c286c790a78e3d))
* update pnpm from 10.32.1 to 10.33.0 ([#3534](https://github.com/lies-exposed/lies.exposed/issues/3534)) ([c7b1438](https://github.com/lies-exposed/lies.exposed/commit/c7b1438a4045d8ba222bec8a1103f96986b00817))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.14
    * @liexp/core bumped to 0.5.14
    * @liexp/io bumped to 0.5.14
    * @liexp/shared bumped to 0.5.14
    * @liexp/ui bumped to 0.5.14
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.14
    * @liexp/test bumped to 0.5.14

## [0.5.13](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.12...admin@0.5.13) (2026-04-13)


### Bug Fixes

* **admin:** chat compact conversation and settings from local storage ([#3469](https://github.com/lies-exposed/lies.exposed/issues/3469)) ([2a44f04](https://github.com/lies-exposed/lies.exposed/commit/2a44f0480a11e3893824f2214f2fa7d7356343a7))
* **admin:** show token usages and conversation history for AI chat ([#3509](https://github.com/lies-exposed/lies.exposed/issues/3509)) ([ce16dd0](https://github.com/lies-exposed/lies.exposed/commit/ce16dd0e963bc2bc9577affb66a9d796ad326a62))
* **agent:** tool call parsing ([#3513](https://github.com/lies-exposed/lies.exposed/issues/3513)) ([9737d4e](https://github.com/lies-exposed/lies.exposed/commit/9737d4ee6fc5e5020f81bc2a1e24f79e8725b0dd))


### Miscellaneous

* **admin:** added 'admin:edit' permission to jwt token for agent ([#3470](https://github.com/lies-exposed/lies.exposed/issues/3470)) ([0bbee38](https://github.com/lies-exposed/lies.exposed/commit/0bbee389e1ae19c1a583f2a96b1fbe42e62f76d1))
* replace vite-tsconfig-paths plugin and remove esbuild conflicts ([#3477](https://github.com/lies-exposed/lies.exposed/issues/3477)) ([de439af](https://github.com/lies-exposed/lies.exposed/commit/de439afc1b62eda0c7bbc0d32612ff07d0c44490))
* **test:** switch unit tests to vmForks pool with groupOrder fixes ([#3505](https://github.com/lies-exposed/lies.exposed/issues/3505)) ([30709af](https://github.com/lies-exposed/lies.exposed/commit/30709af89801c36ebb004209511101c7f10a7fa4))
* use rolldown-vite as pre-step to migrate to v8 ([#3472](https://github.com/lies-exposed/lies.exposed/issues/3472)) ([898d12f](https://github.com/lies-exposed/lies.exposed/commit/898d12fb050ed3b0358ef2c544479eebda31d3b8))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.13
    * @liexp/core bumped to 0.5.13
    * @liexp/io bumped to 0.5.13
    * @liexp/shared bumped to 0.5.13
    * @liexp/ui bumped to 0.5.13
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.13
    * @liexp/test bumped to 0.5.13

## [0.5.12](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.11...admin@0.5.12) (2026-03-20)


### Miscellaneous

* **admin:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.12
    * @liexp/core bumped to 0.5.12
    * @liexp/io bumped to 0.5.12
    * @liexp/shared bumped to 0.5.12
    * @liexp/ui bumped to 0.5.12
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.12
    * @liexp/test bumped to 0.5.12

## [0.5.11](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.10...admin@0.5.11) (2026-03-18)


### Miscellaneous

* bump pnpm to 10.32.1 ([#3439](https://github.com/lies-exposed/lies.exposed/issues/3439)) ([7a15bc4](https://github.com/lies-exposed/lies.exposed/commit/7a15bc435542fe86f4c0ada9e52b43765e19bde7))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.11
    * @liexp/core bumped to 0.5.11
    * @liexp/io bumped to 0.5.11
    * @liexp/shared bumped to 0.5.11
    * @liexp/ui bumped to 0.5.11
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.11
    * @liexp/test bumped to 0.5.11

## [0.5.10](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.9...admin@0.5.10) (2026-03-16)


### Bug Fixes

* integrate Sentry SDK for api, agent, worker, admin and web services ([#3410](https://github.com/lies-exposed/lies.exposed/issues/3410)) ([6d1ac72](https://github.com/lies-exposed/lies.exposed/commit/6d1ac723f5051878a90cb15dea7f3f3108e149db))
* **workspace:** fix version display showing empty in prod builds ([#3407](https://github.com/lies-exposed/lies.exposed/issues/3407)) ([e1ea157](https://github.com/lies-exposed/lies.exposed/commit/e1ea15781d07add291db158688b1c8cb0b09eaaa))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.10
    * @liexp/core bumped to 0.5.10
    * @liexp/io bumped to 0.5.10
    * @liexp/shared bumped to 0.5.10
    * @liexp/ui bumped to 0.5.10
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.10
    * @liexp/test bumped to 0.5.10

## [0.5.9](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.8...admin@0.5.9) (2026-03-15)


### Miscellaneous

* **admin:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.9
    * @liexp/core bumped to 0.5.9
    * @liexp/io bumped to 0.5.9
    * @liexp/shared bumped to 0.5.9
    * @liexp/ui bumped to 0.5.9
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.9
    * @liexp/test bumped to 0.5.9

## [0.5.8](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.7...admin@0.5.8) (2026-03-15)


### Bug Fixes

* **admin:** change test file suffix from 'spec' to 'test' ([#3399](https://github.com/lies-exposed/lies.exposed/issues/3399)) ([4ad9d8b](https://github.com/lies-exposed/lies.exposed/commit/4ad9d8b8a83e4119500f3ceca4d040919dd12f2c))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.8
    * @liexp/core bumped to 0.5.8
    * @liexp/io bumped to 0.5.8
    * @liexp/shared bumped to 0.5.8
    * @liexp/ui bumped to 0.5.8
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.8
    * @liexp/test bumped to 0.5.8

## [0.5.7](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.6...admin@0.5.7) (2026-03-15)


### Bug Fixes

* **api:** drop old 'body' columns and renamed current 'body2' to 'body' ([#3389](https://github.com/lies-exposed/lies.exposed/issues/3389)) ([9ae4881](https://github.com/lies-exposed/lies.exposed/commit/9ae4881c4ca5fdbc30ac3d77568f59d5c001b1ee))


### Miscellaneous

* **admin:** added spec tests ([#3358](https://github.com/lies-exposed/lies.exposed/issues/3358)) ([6d7d0dd](https://github.com/lies-exposed/lies.exposed/commit/6d7d0ddcec527046a077b30f8aa5a58f3ee8a5e9))
* **admin:** spec tests setup ([#3393](https://github.com/lies-exposed/lies.exposed/issues/3393)) ([5ae330d](https://github.com/lies-exposed/lies.exposed/commit/5ae330d90d2b3f797ca69f679b59a99eeaff5aa3))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.7
    * @liexp/core bumped to 0.5.7
    * @liexp/io bumped to 0.5.7
    * @liexp/shared bumped to 0.5.7
    * @liexp/ui bumped to 0.5.7
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.7
    * @liexp/test bumped to 0.5.7

## [0.5.6](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.5...admin@0.5.6) (2026-03-11)


### Miscellaneous

* **admin:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.6
    * @liexp/core bumped to 0.5.6
    * @liexp/io bumped to 0.5.6
    * @liexp/shared bumped to 0.5.6
    * @liexp/ui bumped to 0.5.6
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.6
    * @liexp/test bumped to 0.5.6

## [0.5.5](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.4...admin@0.5.5) (2026-03-08)


### Bug Fixes

* **admin:** fix ids[] array limit and excerpt empty string ([#3357](https://github.com/lies-exposed/lies.exposed/issues/3357)) ([4e5bb94](https://github.com/lies-exposed/lies.exposed/commit/4e5bb94a564fe173ae05cffe8da0496fc91063a9))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.5
    * @liexp/core bumped to 0.5.5
    * @liexp/io bumped to 0.5.5
    * @liexp/shared bumped to 0.5.5
    * @liexp/ui bumped to 0.5.5
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.5
    * @liexp/test bumped to 0.5.5

## [0.5.4](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.3...admin@0.5.4) (2026-03-07)


### Bug Fixes

* **agent:** agent supervisor ([#3344](https://github.com/lies-exposed/lies.exposed/issues/3344)) ([723675e](https://github.com/lies-exposed/lies.exposed/commit/723675e1f5b2e0c5474c40944239cf6b8b9cb9b7))
* **agent:** provide cli tools to access platform resources ([#3332](https://github.com/lies-exposed/lies.exposed/issues/3332)) ([6ba161f](https://github.com/lies-exposed/lies.exposed/commit/6ba161fcc9dc132fdedc9d3b81a8b3432325dfc6))
* **core:** fix dotenv v17 ESM resolution in Vite config bundler ([#3327](https://github.com/lies-exposed/lies.exposed/issues/3327)) ([84843e1](https://github.com/lies-exposed/lies.exposed/commit/84843e112e774248d294a2afd85704258bd39d51))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.4
    * @liexp/core bumped to 0.5.4
    * @liexp/io bumped to 0.5.4
    * @liexp/shared bumped to 0.5.4
    * @liexp/ui bumped to 0.5.4
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.4
    * @liexp/test bumped to 0.5.4

## [0.5.3](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.2...admin@0.5.3) (2026-03-04)


### Miscellaneous

* **admin:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.3
    * @liexp/core bumped to 0.5.3
    * @liexp/io bumped to 0.5.3
    * @liexp/shared bumped to 0.5.3
    * @liexp/ui bumped to 0.5.3
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.3
    * @liexp/test bumped to 0.5.3

## [0.5.2](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.1...admin@0.5.2) (2026-03-01)


### Bug Fixes

* **admin:** add relationship palette to admin theme to fix EntitreeGraph crash ([#3280](https://github.com/lies-exposed/lies.exposed/issues/3280)) ([0e9f651](https://github.com/lies-exposed/lies.exposed/commit/0e9f651c3624895f707732609bca0dcfd5f2ad64))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.2
    * @liexp/core bumped to 0.5.2
    * @liexp/io bumped to 0.5.2
    * @liexp/shared bumped to 0.5.2
    * @liexp/ui bumped to 0.5.2
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.2
    * @liexp/test bumped to 0.5.2

## [0.5.1](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.0...admin@0.5.1) (2026-02-28)


### Miscellaneous

* **admin:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.1
    * @liexp/core bumped to 0.5.1
    * @liexp/io bumped to 0.5.1
    * @liexp/shared bumped to 0.5.1
    * @liexp/ui bumped to 0.5.1
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.1
    * @liexp/test bumped to 0.5.1

## [0.5.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.4...admin@0.5.0) (2026-02-28)


### Miscellaneous

* **admin:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.0
    * @liexp/core bumped to 0.5.0
    * @liexp/io bumped to 0.5.0
    * @liexp/shared bumped to 0.5.0
    * @liexp/ui bumped to 0.5.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.0
    * @liexp/test bumped to 0.5.0

## [0.4.4](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.3...admin@0.4.4) (2026-02-24)


### Bug Fixes

* **admin:** implement sorting for queue resources ([#3234](https://github.com/lies-exposed/lies.exposed/issues/3234)) ([9e2cb6b](https://github.com/lies-exposed/lies.exposed/commit/9e2cb6b264bf8afad3efef7bdc6ee38a25622429))
* advanced lazy-loading patterns for web bundle optimization ([#3235](https://github.com/lies-exposed/lies.exposed/issues/3235)) ([571c9b8](https://github.com/lies-exposed/lies.exposed/commit/571c9b8fca271601fa9e7d3c08f3c101a965a292))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.4.4
    * @liexp/core bumped to 0.4.4
    * @liexp/io bumped to 0.4.4
    * @liexp/shared bumped to 0.4.4
    * @liexp/ui bumped to 0.4.4
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.4
    * @liexp/test bumped to 0.4.4

## [0.4.3](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.2...admin@0.4.3) (2026-02-22)


### Bug Fixes

* admin links page mobile responsiveness ([#3218](https://github.com/lies-exposed/lies.exposed/issues/3218)) ([b62d6b6](https://github.com/lies-exposed/lies.exposed/commit/b62d6b6cd5b1a06efc345a732942355bb03ebaba))
* **admin:** add queue stats card to dashboard ([#3223](https://github.com/lies-exposed/lies.exposed/issues/3223)) ([d533022](https://github.com/lies-exposed/lies.exposed/commit/d533022076cb1120c8842af589d1a6022e5472d8))
* **admin:** dark theme palette ([#3222](https://github.com/lies-exposed/lies.exposed/issues/3222)) ([a000065](https://github.com/lies-exposed/lies.exposed/commit/a00006513826e557a5b2a81a0f67fb38cfbaf2a5))
* io namespace imports ([#3216](https://github.com/lies-exposed/lies.exposed/issues/3216)) ([0efdfc6](https://github.com/lies-exposed/lies.exposed/commit/0efdfc67a6b43d34a874a3b6fda8169d10486948))
* **workspace:** add @liexp/eslint-config to tsconfig references in all packages/services ([#3225](https://github.com/lies-exposed/lies.exposed/issues/3225)) ([6607a57](https://github.com/lies-exposed/lies.exposed/commit/6607a57d4fcc70a2c4910fde55eb5d333aa6f6c0))


### Miscellaneous

* **workspace:** added design system definition and documentation ([#3220](https://github.com/lies-exposed/lies.exposed/issues/3220)) ([0399f5c](https://github.com/lies-exposed/lies.exposed/commit/0399f5ce1961a6e944a140eedff05f69dd165524))
* **workspace:** local https certificate ([#3219](https://github.com/lies-exposed/lies.exposed/issues/3219)) ([b7b597a](https://github.com/lies-exposed/lies.exposed/commit/b7b597ab4fbde0d977e9d1674be78364539d9b0e))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.4.3
    * @liexp/core bumped to 0.4.3
    * @liexp/io bumped to 0.4.3
    * @liexp/shared bumped to 0.4.3
    * @liexp/ui bumped to 0.4.3
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.3
    * @liexp/test bumped to 0.4.3

## [0.4.2](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.1...admin@0.4.2) (2026-02-19)


### Bug Fixes

* **api:** prevent circular PARENT_CHILD relations crashing admin UI ([#3211](https://github.com/lies-exposed/lies.exposed/issues/3211)) ([7cad842](https://github.com/lies-exposed/lies.exposed/commit/7cad842a7d4c3560cdbb5427a9da261292dd320c))
* **ui:** improve actor family tree graph ([#3212](https://github.com/lies-exposed/lies.exposed/issues/3212)) ([513fc06](https://github.com/lies-exposed/lies.exposed/commit/513fc06dc3faa4a2ba7d00ff9a4be0b6f0bfd595))


### Miscellaneous

* typeorm pglite transaction isolation for e2e tests ([#2995](https://github.com/lies-exposed/lies.exposed/issues/2995)) ([0d4b307](https://github.com/lies-exposed/lies.exposed/commit/0d4b307089f1cc11b7741b2d4b4b5e8325d69119))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.4.2
    * @liexp/core bumped to 0.4.2
    * @liexp/io bumped to 0.4.2
    * @liexp/shared bumped to 0.4.2
    * @liexp/ui bumped to 0.4.2
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.2
    * @liexp/test bumped to 0.4.2

## [0.4.1](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.0...admin@0.4.1) (2026-02-18)


### Bug Fixes

* **admin:** added descriptive labels for actor relation type values ([#3198](https://github.com/lies-exposed/lies.exposed/issues/3198)) ([a31d9fa](https://github.com/lies-exposed/lies.exposed/commit/a31d9fa438bae3fe0f3db03134f42a93a9f5fe4e))
* **agent:** multiprovider AI agent configuration ([#3206](https://github.com/lies-exposed/lies.exposed/issues/3206)) ([06920b4](https://github.com/lies-exposed/lies.exposed/commit/06920b4bf246b7c22f5c5acc9f9cd8b4909a1e13))
* chat providers and prompts ([#3208](https://github.com/lies-exposed/lies.exposed/issues/3208)) ([db9dbde](https://github.com/lies-exposed/lies.exposed/commit/db9dbdee889a3de0f8a358cb42d3090a305de07b))


### Miscellaneous

* **workspace:** enable PWA installation for web and admin services ([#3200](https://github.com/lies-exposed/lies.exposed/issues/3200)) ([830cb5e](https://github.com/lies-exposed/lies.exposed/commit/830cb5e31865964a937f1a632e5250e9c64796e2))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.4.1
    * @liexp/core bumped to 0.4.1
    * @liexp/io bumped to 0.4.1
    * @liexp/shared bumped to 0.4.1
    * @liexp/ui bumped to 0.4.1
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.1
    * @liexp/test bumped to 0.4.1

## [0.4.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.3.0...admin@0.4.0) (2026-02-15)


### Bug Fixes

* **admin:** unauthorized errors redirect ([#3193](https://github.com/lies-exposed/lies.exposed/issues/3193)) ([6aaffc6](https://github.com/lies-exposed/lies.exposed/commit/6aaffc6b17aba36c99a825c0ee0741caaf7d08a1))
* mcp tools ([#3188](https://github.com/lies-exposed/lies.exposed/issues/3188)) ([3b9a8ce](https://github.com/lies-exposed/lies.exposed/commit/3b9a8ceefe7ee7510820d039a3fea4de29f58cbd))


### Miscellaneous

* increase agent chat timeout to 3min ([#3195](https://github.com/lies-exposed/lies.exposed/issues/3195)) ([0bf8c1a](https://github.com/lies-exposed/lies.exposed/commit/0bf8c1ade90c17654a9d4d8fd0229439287102f2))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.4.0
    * @liexp/core bumped to 0.4.0
    * @liexp/io bumped to 0.4.0
    * @liexp/shared bumped to 0.4.0
    * @liexp/ui bumped to 0.4.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.0
    * @liexp/test bumped to 0.4.0

## [0.3.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.2.5...admin@0.3.0) (2026-02-11)


### Features

* create actor relation ([#3167](https://github.com/lies-exposed/lies.exposed/issues/3167)) ([f251e56](https://github.com/lies-exposed/lies.exposed/commit/f251e56a8b360dae003b88601f5bbe03cdf4216e))


### Bug Fixes

* **workspace:** expose current version info ([#3166](https://github.com/lies-exposed/lies.exposed/issues/3166)) ([a2230f7](https://github.com/lies-exposed/lies.exposed/commit/a2230f7c37f90f0ced8dc272ccb861cd749e08bf))


### Miscellaneous

* **workspace:** knip issues with vitest configs ([#3183](https://github.com/lies-exposed/lies.exposed/issues/3183)) ([01180b8](https://github.com/lies-exposed/lies.exposed/commit/01180b83ada8d50165fce59869fcef49a632aa48))
* **workspace:** use cache for eslint ([#3164](https://github.com/lies-exposed/lies.exposed/issues/3164)) ([1584975](https://github.com/lies-exposed/lies.exposed/commit/1584975500ad8e1e916419bcedb4e4629e7c8cc3))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.3.0
    * @liexp/core bumped to 0.3.0
    * @liexp/io bumped to 0.3.0
    * @liexp/shared bumped to 0.3.0
    * @liexp/ui bumped to 0.3.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.3.0
    * @liexp/test bumped to 0.3.0

## [0.2.5](https://github.com/lies-exposed/lies.exposed/compare/admin@0.2.4...admin@0.2.5) (2026-01-30)


### Miscellaneous

* **admin:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.2.5
    * @liexp/core bumped to 0.2.5
    * @liexp/io bumped to 0.2.5
    * @liexp/shared bumped to 0.2.5
    * @liexp/ui bumped to 0.2.5
  * devDependencies
    * @liexp/eslint-config bumped to 0.2.5
    * @liexp/test bumped to 0.2.5

## [0.2.4](https://github.com/lies-exposed/lies.exposed/compare/admin@0.2.3...admin@0.2.4) (2026-01-28)


### Bug Fixes

* **admin:** missing sidebar pages icons and fixed colors ([#3135](https://github.com/lies-exposed/lies.exposed/issues/3135)) ([96f7d18](https://github.com/lies-exposed/lies.exposed/commit/96f7d18d2ae7d1187eaa17a5f872372cd4438590))
* **shared:** make merge events helper function only accept NonEmptyArray ([#3134](https://github.com/lies-exposed/lies.exposed/issues/3134)) ([a8ae137](https://github.com/lies-exposed/lies.exposed/commit/a8ae1376345311c25f47b2e14cd9ca69fc11babd))


### Miscellaneous

* refactor error logic ([#3129](https://github.com/lies-exposed/lies.exposed/issues/3129)) ([d04b8ff](https://github.com/lies-exposed/lies.exposed/commit/d04b8ffddb517d49feae3a22649e988bdc77658e))
* **shared:** merge task utils in fp utils ([#3127](https://github.com/lies-exposed/lies.exposed/issues/3127)) ([dd4f906](https://github.com/lies-exposed/lies.exposed/commit/dd4f90624ef87b5864bfb009cc356f8df683470a))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.12
    * @liexp/core bumped to 0.1.6
    * @liexp/io bumped to 0.2.4
    * @liexp/shared bumped to 0.2.4
    * @liexp/ui bumped to 0.2.4
  * devDependencies
    * @liexp/test bumped to 0.1.12

## [0.2.3](https://github.com/lies-exposed/lies.exposed/compare/admin@0.2.2...admin@0.2.3) (2026-01-24)


### Bug Fixes

* **eslint-config:** created new package with eslint config from @liexp/core ([#3118](https://github.com/lies-exposed/lies.exposed/issues/3118)) ([730d029](https://github.com/lies-exposed/lies.exposed/commit/730d029296f7e539f6db494488e83cf89d8fefd5))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.11
    * @liexp/core bumped to 0.1.5
    * @liexp/io bumped to 0.2.3
    * @liexp/shared bumped to 0.2.3
    * @liexp/ui bumped to 0.2.3
  * devDependencies
    * @liexp/eslint-config bumped to 0.1.0
    * @liexp/test bumped to 0.1.11

## [0.2.2](https://github.com/lies-exposed/lies.exposed/compare/admin@0.2.1...admin@0.2.2) (2026-01-23)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.10
    * @liexp/io bumped to 0.2.2
    * @liexp/shared bumped to 0.2.2
    * @liexp/ui bumped to 0.2.2
  * devDependencies
    * @liexp/test bumped to 0.1.10

## [0.2.1](https://github.com/lies-exposed/lies.exposed/compare/admin@0.2.0...admin@0.2.1) (2026-01-21)


### Miscellaneous

* **io:** extract io codecs from @liexp/shared to new @liexp/io package ([#3088](https://github.com/lies-exposed/lies.exposed/issues/3088)) ([6be0b5f](https://github.com/lies-exposed/lies.exposed/commit/6be0b5f515a3b169ef9655996d155ce0fde69990))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.9
    * @liexp/io bumped to 0.2.1
    * @liexp/shared bumped to 0.2.1
    * @liexp/ui bumped to 0.2.1
  * devDependencies
    * @liexp/test bumped to 0.1.9

## [0.2.0](https://github.com/lies-exposed/lies.exposed/compare/admin@0.1.8...admin@0.2.0) (2026-01-19)


### Features

* added endpoint to merge events ([#3055](https://github.com/lies-exposed/lies.exposed/issues/3055)) ([46da181](https://github.com/lies-exposed/lies.exposed/commit/46da1812e13deae9b8d1736e7c2295372660a43b))


### Bug Fixes

* **api:** endpoints to link actors to events ([#3053](https://github.com/lies-exposed/lies.exposed/issues/3053)) ([78e9925](https://github.com/lies-exposed/lies.exposed/commit/78e9925c90d0fdde7d39a41db96d7a0642e5d135))
* **shared:** renamed Endpoints for agent to AgentEndpoints ([#3063](https://github.com/lies-exposed/lies.exposed/issues/3063)) ([5366305](https://github.com/lies-exposed/lies.exposed/commit/53663056c564a92b4ca01805f61edd849b000a26))


### Miscellaneous

* **admin:** moved hooks and context to @liexp/ui ([#3064](https://github.com/lies-exposed/lies.exposed/issues/3064)) ([3f9d3b5](https://github.com/lies-exposed/lies.exposed/commit/3f9d3b54e186a476216161624f50069d4a5835c5))
* **admin:** setup custom HMR port for server ([#3051](https://github.com/lies-exposed/lies.exposed/issues/3051)) ([99ef38c](https://github.com/lies-exposed/lies.exposed/commit/99ef38c1d3f8b299341ed2df4dc9197eda0ef4be))
* bump pnpm from 10.28.0 to 10.28.1 ([#3074](https://github.com/lies-exposed/lies.exposed/issues/3074)) ([449492d](https://github.com/lies-exposed/lies.exposed/commit/449492de5d2088b42f5297a52fb2da38fb5cc429))
* **workspace:** bump dev dependencies ([#3070](https://github.com/lies-exposed/lies.exposed/issues/3070)) ([e49cb92](https://github.com/lies-exposed/lies.exposed/commit/e49cb9211fca3e425d804eb4891efddec88752b5))
* **workspace:** bump pnpm from 10.26.0 to 10.28.0 ([#3052](https://github.com/lies-exposed/lies.exposed/issues/3052)) ([8b1b474](https://github.com/lies-exposed/lies.exposed/commit/8b1b4740e2978b495d11f4d05320481abf4fefe0))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.8
    * @liexp/core bumped to 0.1.4
    * @liexp/shared bumped to 0.2.0
    * @liexp/ui bumped to 0.2.0
  * devDependencies
    * @liexp/test bumped to 0.1.8

## [0.1.8](https://github.com/lies-exposed/lies.exposed/compare/admin@0.1.7...admin@0.1.8) (2026-01-11)


### Miscellaneous

* **admin:** renamed service to 'admin' ([#3035](https://github.com/lies-exposed/lies.exposed/issues/3035)) ([b88833a](https://github.com/lies-exposed/lies.exposed/commit/b88833a6a915bd0d9e0da639b034642b614a01eb))
* **deps:** update dev dependencies ([#3036](https://github.com/lies-exposed/lies.exposed/issues/3036)) ([f2a56cc](https://github.com/lies-exposed/lies.exposed/commit/f2a56cc94fc740e7e60868997273d91401545839))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.7
    * @liexp/core bumped to 0.1.3
    * @liexp/shared bumped to 0.1.7
    * @liexp/ui bumped to 0.1.8
  * devDependencies
    * @liexp/test bumped to 0.1.7

## [0.1.7](https://github.com/lies-exposed/lies.exposed/compare/admin-web@0.1.6...admin-web@0.1.7) (2026-01-07)


### Miscellaneous

* **admin:** removed unused export of AdminWebConfigApp type ([#3014](https://github.com/lies-exposed/lies.exposed/issues/3014)) ([e6fc2dc](https://github.com/lies-exposed/lies.exposed/commit/e6fc2dc379281e68c6830b8c9e473f38beb0f85e))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.6
    * @liexp/shared bumped to 0.1.6
    * @liexp/ui bumped to 0.1.7
  * devDependencies
    * @liexp/test bumped to 0.1.6

## [0.1.6](https://github.com/lies-exposed/lies.exposed/compare/admin-web@0.1.5...admin-web@0.1.6) (2026-01-05)


### Bug Fixes

* **admin:** create entities with either new media or existing one ([#2985](https://github.com/lies-exposed/lies.exposed/issues/2985)) ([63302bf](https://github.com/lies-exposed/lies.exposed/commit/63302bf638482501b5d13d02bedb1a87cc833877))
* **admin:** description with Tooltip for AI jobs ([#2994](https://github.com/lies-exposed/lies.exposed/issues/2994)) ([6b4847a](https://github.com/lies-exposed/lies.exposed/commit/6b4847a8f6383755e2d7bee57306db5b0287dc5a))


### Miscellaneous

* **api:** solved typecheck errors in test files ([#2991](https://github.com/lies-exposed/lies.exposed/issues/2991)) ([1bbc8e2](https://github.com/lies-exposed/lies.exposed/commit/1bbc8e2bc031d857eec2c13b340c9a4ce9493116))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.5
    * @liexp/shared bumped to 0.1.5
    * @liexp/ui bumped to 0.1.6
  * devDependencies
    * @liexp/test bumped to 0.1.5

## [0.1.5](https://github.com/lies-exposed/lies.exposed/compare/admin-web@0.1.4...admin-web@0.1.5) (2026-01-05)


### Bug Fixes

* **admin:** chat  tools and messages stream and UI adjustments ([#2981](https://github.com/lies-exposed/lies.exposed/issues/2981)) ([faa9068](https://github.com/lies-exposed/lies.exposed/commit/faa9068fdac40812d72d7c3661e6fa16aa8e2d5a))
* **api:** added endpoint to merge actors ([#2984](https://github.com/lies-exposed/lies.exposed/issues/2984)) ([459df12](https://github.com/lies-exposed/lies.exposed/commit/459df124dbb2c7d73c3eb1e5418d00d11bfa6352))
* **backend:** fix SPA fallback route not matching root path in Express 5 ([#2974](https://github.com/lies-exposed/lies.exposed/issues/2974)) ([ce813ed](https://github.com/lies-exposed/lies.exposed/commit/ce813ed96b603325b85cbd1684796f4dc370aab9))


### Miscellaneous

* **workspace:** disabled watch as default for running tests ([#2982](https://github.com/lies-exposed/lies.exposed/issues/2982)) ([abc2ea9](https://github.com/lies-exposed/lies.exposed/commit/abc2ea983764205742b91dfffaa5f404ad138e81))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.4
    * @liexp/shared bumped to 0.1.4
    * @liexp/ui bumped to 0.1.5
  * devDependencies
    * @liexp/test bumped to 0.1.4

## [0.1.4](https://github.com/lies-exposed/lies.exposed/compare/admin-web@0.1.3...admin-web@0.1.4) (2026-01-03)


### Bug Fixes

* **backend:** vite server helper catch-all path ([#2965](https://github.com/lies-exposed/lies.exposed/issues/2965)) ([20d2f06](https://github.com/lies-exposed/lies.exposed/commit/20d2f06410c4e38e36675b542707fc27416a9995))
* **ui:** use react-hook-form hooks to keep TextWithSlugInput values in syn ([#2971](https://github.com/lies-exposed/lies.exposed/issues/2971)) ([88f3f2d](https://github.com/lies-exposed/lies.exposed/commit/88f3f2d4a06e8b3a5a13574ee8b3686486247df2))


### Miscellaneous

* **admin:** added vitest configuration for e2e tests ([#2968](https://github.com/lies-exposed/lies.exposed/issues/2968)) ([6f6dd39](https://github.com/lies-exposed/lies.exposed/commit/6f6dd39b909dd637f501d3d8030deecd0fbc8dfd))
* **admin:** vitest configuration with projects ([#2972](https://github.com/lies-exposed/lies.exposed/issues/2972)) ([cf48122](https://github.com/lies-exposed/lies.exposed/commit/cf4812263124dc690ac94b267b77772a1c0f4ade))
* deploy of admin-web service ([#2963](https://github.com/lies-exposed/lies.exposed/issues/2963)) ([956f071](https://github.com/lies-exposed/lies.exposed/commit/956f0713d15f65b3c2ab3ca9ec16eb1457c00900))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.3
    * @liexp/core bumped to 0.1.2
    * @liexp/shared bumped to 0.1.3
    * @liexp/ui bumped to 0.1.4
  * devDependencies
    * @liexp/test bumped to 0.1.3

## [0.1.3](https://github.com/lies-exposed/lies.exposed/compare/admin-web@0.1.2...admin-web@0.1.3) (2026-01-01)


### Miscellaneous

* **admin:** kubernetes deploy configuration ([#2960](https://github.com/lies-exposed/lies.exposed/issues/2960)) ([3397b37](https://github.com/lies-exposed/lies.exposed/commit/3397b37c356e71d01d3173125b34365de1e7c2d3))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/ui bumped to 0.1.3

## [0.1.2](https://github.com/lies-exposed/lies.exposed/compare/admin-web@0.1.1...admin-web@0.1.2) (2026-01-01)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.2
    * @liexp/shared bumped to 0.1.2
    * @liexp/ui bumped to 0.1.2

## [0.1.1](https://github.com/lies-exposed/lies.exposed/compare/admin-web@0.1.0...admin-web@0.1.1) (2025-12-30)


### Miscellaneous

* **workspace:** bump the vite group across 8 directories with 2 updates ([#2894](https://github.com/lies-exposed/lies.exposed/issues/2894)) ([9b335af](https://github.com/lies-exposed/lies.exposed/commit/9b335afd53d543e8225464c7cb93d62986bb8b9b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.1
    * @liexp/core bumped to 0.1.1
    * @liexp/shared bumped to 0.1.1
    * @liexp/ui bumped to 0.1.1
