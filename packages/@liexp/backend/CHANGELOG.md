# Changelog

## [0.12.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.11.0...@liexp/backend@0.12.0) (2027-01-02)


### Features

* **chat:** list every tool the agent has available ([#4401](https://github.com/lies-exposed/lies.exposed/issues/4401)) ([345747a](https://github.com/lies-exposed/lies.exposed/commit/345747a71de1daa080a58fafedd79f1efed0601d))


### Bug Fixes

* **admin:** durable recovery for stale dynamic import chunks (HOM-2028) ([#4372](https://github.com/lies-exposed/lies.exposed/issues/4372)) ([6953027](https://github.com/lies-exposed/lies.exposed/commit/69530270bb6559193e2f566b4473cf5486dcbcaf))
* **api:** graphene patent content convention docs and link handling fixes ([#4389](https://github.com/lies-exposed/lies.exposed/issues/4389)) ([3379527](https://github.com/lies-exposed/lies.exposed/commit/337952791c1a0cd6e79fd8dd85e6012c8eea9228))
* **backend:** handle missing nodes gracefully in actor relation tree (HOM-2027) ([#4371](https://github.com/lies-exposed/lies.exposed/issues/4371)) ([40e5d95](https://github.com/lies-exposed/lies.exposed/commit/40e5d958933c1521b68ef4975498ef504864ef9a))
* **backend:** normalize malformed keyword rows for GET /v1/keywords ([#4366](https://github.com/lies-exposed/lies.exposed/issues/4366)) ([b073b9a](https://github.com/lies-exposed/lies.exposed/commit/b073b9a425a0f9c334f8f577444aca2c63acad69))
* **backend:** retry transient DB auth failures with exponential backoff ([#4365](https://github.com/lies-exposed/lies.exposed/issues/4365)) ([4a0b892](https://github.com/lies-exposed/lies.exposed/commit/4a0b8927d0dcc9c9fb36408d6203888a2279a224))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.12.0
    * @liexp/io bumped to 0.12.0
    * @liexp/shared bumped to 0.12.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.12.0
    * @liexp/test bumped to 0.12.0

## [0.11.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.10.0...@liexp/backend@0.11.0) (2026-12-22)


### Features

* **agent:** optional CF Access headers for MCP_URL (HOM-1811) ([#4298](https://github.com/lies-exposed/lies.exposed/issues/4298)) ([c85257c](https://github.com/lies-exposed/lies.exposed/commit/c85257c44f4f0560b643193b0a6ceabfcf0c5dc0))
* **api:** delete_media MCP tool for retiring duplicate media ([#4297](https://github.com/lies-exposed/lies.exposed/issues/4297)) ([ddc9b94](https://github.com/lies-exposed/lies.exposed/commit/ddc9b9414115cc9abc846002b2ba7ca54f20f55a))
* **worker:** add IG_ENABLED flag to make the Instagram integration disable-able ([#4339](https://github.com/lies-exposed/lies.exposed/issues/4339)) ([7273969](https://github.com/lies-exposed/lies.exposed/commit/7273969aae1cb216bf19ee50bc4aeb91f19319ee))


### Bug Fixes

* **agent,admin:** close the remaining chat recovery gaps ([#4295](https://github.com/lies-exposed/lies.exposed/issues/4295)) ([576a5f7](https://github.com/lies-exposed/lies.exposed/commit/576a5f7c507b4ee2b41044df80313e74b243f88d))
* **agent,admin:** make stopped chats continuable and surface stream failures ([#4294](https://github.com/lies-exposed/lies.exposed/issues/4294)) ([9358d2f](https://github.com/lies-exposed/lies.exposed/commit/9358d2fa7ba0b934ad66915ea17dfd510336fc46))
* **api:** persist links created via MCP create_link and surface real edit_event errors (HOM-1915) ([#4325](https://github.com/lies-exposed/lies.exposed/issues/4325)) ([f7d7275](https://github.com/lies-exposed/lies.exposed/commit/f7d7275ede429a31826812b55664ed02c268e3e3))


### Miscellaneous

* **deps:** bump eslint deps to latest patches ([#4292](https://github.com/lies-exposed/lies.exposed/issues/4292)) ([5dc39cc](https://github.com/lies-exposed/lies.exposed/commit/5dc39cc60240a207cc356aa29a0395ca492dbbd7))
* **deps:** bump vitest deps to latest patches ([#4291](https://github.com/lies-exposed/lies.exposed/issues/4291)) ([8836888](https://github.com/lies-exposed/lies.exposed/commit/8836888e6b10ff078a535b7c83275d2d6f27ab86))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.11.0
    * @liexp/io bumped to 0.11.0
    * @liexp/shared bumped to 0.11.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.11.0
    * @liexp/test bumped to 0.11.0

## [0.10.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.9.0...@liexp/backend@0.10.0) (2026-12-11)


### Features

* **agent,admin:** link chat conversations to platform records ([#4249](https://github.com/lies-exposed/lies.exposed/issues/4249)) ([c7a300f](https://github.com/lies-exposed/lies.exposed/commit/c7a300f56013e893eae8812cbf6ae75ecc983e48))
* **api:** GET /networks/temporal endpoint (HOM-1802) ([#4278](https://github.com/lies-exposed/lies.exposed/issues/4278)) ([dc2a5a4](https://github.com/lies-exposed/lies.exposed/commit/dc2a5a48ec6fcefdfa13fc359390203ed81e2978))
* **api:** server-side startDate/endDate for networks and flow graphs ([#4269](https://github.com/lies-exposed/lies.exposed/issues/4269)) ([cf7f618](https://github.com/lies-exposed/lies.exposed/commit/cf7f618587224013b8d0638b6fadd91e4d2dab53))
* **edges:** materialise entity_edge temporal edge model (HOM-1801) ([#4268](https://github.com/lies-exposed/lies.exposed/issues/4268)) ([107d951](https://github.com/lies-exposed/lies.exposed/commit/107d951c63c39a4918192c3a1e10ee6b7869a015))


### Bug Fixes

* **ai-bot:** make zeroclaw config optional and fix its spelling ([#4214](https://github.com/lies-exposed/lies.exposed/issues/4214)) ([7cfb025](https://github.com/lies-exposed/lies.exposed/commit/7cfb025ea18e27b7541601aa3dfd286894986cf4))
* **workspace:** clean up leftover test config issues ([#4220](https://github.com/lies-exposed/lies.exposed/issues/4220)) ([151ffde](https://github.com/lies-exposed/lies.exposed/commit/151ffde87dc283a5b2b89feec758f14e361208e0))
* **workspace:** stabilise e2e vite cache and fix blocknote test imports ([#4218](https://github.com/lies-exposed/lies.exposed/issues/4218)) ([911fb4c](https://github.com/lies-exposed/lies.exposed/commit/911fb4c8cc6448a0d1c58052d19d4de0460536f4))


### Miscellaneous

* **workspace:** use localai-gateway aliases and drop graphify ([#4216](https://github.com/lies-exposed/lies.exposed/issues/4216)) ([ede081d](https://github.com/lies-exposed/lies.exposed/commit/ede081d26582f6ef4effa787cc9597787ff6fe4d))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.10.0
    * @liexp/io bumped to 0.10.0
    * @liexp/shared bumped to 0.10.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.10.0
    * @liexp/test bumped to 0.10.0

## [0.9.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.8.0...@liexp/backend@0.9.0) (2026-11-23)


### Features

* **agent,admin:** report AI chat errors to Sentry ([#4017](https://github.com/lies-exposed/lies.exposed/issues/4017)) ([3867eb6](https://github.com/lies-exposed/lies.exposed/commit/3867eb6acaec6c3a5f3b350c213b83bfbb564e5f))
* **agent:** persist admin chat conversations in Postgres ([#4185](https://github.com/lies-exposed/lies.exposed/issues/4185)) ([5182e84](https://github.com/lies-exposed/lies.exposed/commit/5182e84576f634ab659a4ef36d739350d1b557bf))
* **agent:** use API MCP tools, drop liexp_cli; chat UI sticky scroll + regenerate ([#4154](https://github.com/lies-exposed/lies.exposed/issues/4154)) ([f2e81dd](https://github.com/lies-exposed/lies.exposed/commit/f2e81dd4a9a704cd59412adfd8a954463fce76e1))
* **api:** add createGroupMember MCP tool ([#4180](https://github.com/lies-exposed/lies.exposed/issues/4180)) ([9a014d1](https://github.com/lies-exposed/lies.exposed/commit/9a014d1bd4899e8e2692680db5c37fe85de3fa7f))
* **api:** add Event MCP tools (find, create, edit) ([#4003](https://github.com/lies-exposed/lies.exposed/issues/4003)) ([19717dc](https://github.com/lies-exposed/lies.exposed/commit/19717dc47f1056151d91c0fdf87d641951f1baf1))
* **api:** add Keyword MCP CRUD tools (findKeywords, createKeyword, editKeyword) ([#4041](https://github.com/lies-exposed/lies.exposed/issues/4041)) ([414eca8](https://github.com/lies-exposed/lies.exposed/commit/414eca88e9951e512f3d44e4409954422f30227e))
* **api:** add MCP tools for link CRUD operations ([#4002](https://github.com/lies-exposed/lies.exposed/issues/4002)) ([196eab9](https://github.com/lies-exposed/lies.exposed/commit/196eab94920ff19285e679bf3f26a8cbe29275e1))
* **api:** add Media MCP CRUD tools (findMedia, createMedia, editMedia) ([#4026](https://github.com/lies-exposed/lies.exposed/issues/4026)) ([fadc053](https://github.com/lies-exposed/lies.exposed/commit/fadc0536e73b6f0a72cdd9cf312c4a3e671e91ac))
* **api:** add Setting MCP CRUD tools (findSettings, createSetting, editSetting) ([#4018](https://github.com/lies-exposed/lies.exposed/issues/4018)) ([412583d](https://github.com/lies-exposed/lies.exposed/commit/412583dcf28c71d65b173766bb0f5242e59a5605))
* **api:** add Story MCP CRUD tools (findStories, createStory, editStory) ([#4027](https://github.com/lies-exposed/lies.exposed/issues/4027)) ([f6a3736](https://github.com/lies-exposed/lies.exposed/commit/f6a3736f0a1c1b3a708f4a527e2b6070146be5a8))
* **api:** wire up all MCP tool registration and constants ([#4011](https://github.com/lies-exposed/lies.exposed/issues/4011)) ([a1f699f](https://github.com/lies-exposed/lies.exposed/commit/a1f699f7b9ecc6e51d72a96ccffd252097b189d1))
* **mcp:** add actor CRUD tools (find, create, edit) ([#4004](https://github.com/lies-exposed/lies.exposed/issues/4004)) ([6bb0aba](https://github.com/lies-exposed/lies.exposed/commit/6bb0aba9ccb2158ac17e8cbe42eda4fc83d0b213))
* **mcp:** add Area CRUD tools (findAreas, createArea, editArea) ([#4023](https://github.com/lies-exposed/lies.exposed/issues/4023)) ([3b0240e](https://github.com/lies-exposed/lies.exposed/commit/3b0240e2d1aa3e3ec423e34b9713c691f3ec6175))
* **react:** migrate monorepo to React 19 ([#4183](https://github.com/lies-exposed/lies.exposed/issues/4183)) ([b00e204](https://github.com/lies-exposed/lies.exposed/commit/b00e2042d4215efb07872a444754cb14764fa711))


### Bug Fixes

* **agent,backend:** replace any casts with typed generics and type guards ([#4029](https://github.com/lies-exposed/lies.exposed/issues/4029)) ([2cde5a5](https://github.com/lies-exposed/lies.exposed/commit/2cde5a5f4ed8fd6830cafd8846490c6196667205))
* **agent:** recover MCP sessions & degrade chat turns instead of UNKNOWN errors (HOM-1599) ([#4192](https://github.com/lies-exposed/lies.exposed/issues/4192)) ([a959bb5](https://github.com/lies-exposed/lies.exposed/commit/a959bb56fe2970af8c83772d1853e1cd2d98f496))
* **api:** close token-login bypass, rate limit login, scope POST /media, attribute MCP media ([#4114](https://github.com/lies-exposed/lies.exposed/issues/4114)) ([d58b1bb](https://github.com/lies-exposed/lies.exposed/commit/d58b1bb0355ac9349dab05083976b65cbf8dc02d))
* **api:** remove as any[] casts in media/links controllers ([#4022](https://github.com/lies-exposed/lies.exposed/issues/4022)) ([3e23277](https://github.com/lies-exposed/lies.exposed/commit/3e23277bd35972c0ff48d343bdbe7a6e506353eb))
* **backend:** date-safe ISO helpers for media IO decode/encode (HOM-1597 API-4) ([#4190](https://github.com/lies-exposed/lies.exposed/issues/4190)) ([2618a2d](https://github.com/lies-exposed/lies.exposed/commit/2618a2daba0b9058d59e7715fd50dcc831919a12))
* **backend:** decode media keywords as ids and retry 429 in accessibility check ([#4170](https://github.com/lies-exposed/lies.exposed/issues/4170)) ([25ed17b](https://github.com/lies-exposed/lies.exposed/commit/25ed17b21deeeec1442e41e804c4b7ccae350be7))
* **backend:** handle string bornOn/diedOn in actor relation tree ([#4172](https://github.com/lies-exposed/lies.exposed/issues/4172)) ([86cf413](https://github.com/lies-exposed/lies.exposed/commit/86cf4132e8f36ca0a390ee45bba68ba6427d5042))
* **backend:** pass Telegram API root as Bot constructor option ([#3989](https://github.com/lies-exposed/lies.exposed/issues/3989)) ([212981c](https://github.com/lies-exposed/lies.exposed/commit/212981c2134621fcd50371890bd373353a4278af))
* **backend:** remove remaining production any casts (tail B) ([#4159](https://github.com/lies-exposed/lies.exposed/issues/4159)) ([f5aebb1](https://github.com/lies-exposed/lies.exposed/commit/f5aebb156fea5a40e640ce46c2706b0b74b3bc1c))
* **backend:** type AI/social provider casts (HOM-1567 WS60) ([#4168](https://github.com/lies-exposed/lies.exposed/issues/4168)) ([b7bbd04](https://github.com/lies-exposed/lies.exposed/commit/b7bbd047b24aa39f6e087d2d60bc95a9c5c82978))
* **backend:** type prod flows & utils casts (HOM-1568 WS61A) ([#4193](https://github.com/lies-exposed/lies.exposed/issues/4193)) ([1eb1da8](https://github.com/lies-exposed/lies.exposed/commit/1eb1da80483dfff64b97603e54a128ed1177fa95))
* **backend:** type prod middleware/utils/test-context B (HOM-1569 WS62) ([#4171](https://github.com/lies-exposed/lies.exposed/issues/4171)) ([b370f48](https://github.com/lies-exposed/lies.exposed/commit/b370f4846c44482b07e5a1dcedffc110c2baa717))
* **backend:** type URLMetadata options, puppeteer onEval&lt;T&gt;, ORM casts ([#4031](https://github.com/lies-exposed/lies.exposed/issues/4031)) ([8b1f71f](https://github.com/lies-exposed/lies.exposed/commit/8b1f71f27431f9a965fda59806545ce921712c92))


### Miscellaneous

* **admin:** eliminate remaining any casts in admin package ([#4103](https://github.com/lies-exposed/lies.exposed/issues/4103)) ([8f49cc1](https://github.com/lies-exposed/lies.exposed/commit/8f49cc147aa6bc2fb57fd55ebfe1fea2d26429cf))
* **backend:** added missing spec tests ([#3656](https://github.com/lies-exposed/lies.exposed/issues/3656)) ([7278063](https://github.com/lies-exposed/lies.exposed/commit/7278063b2be9dd02472257f0a7d199816cf45aed))
* **backend:** linting errors ([#4035](https://github.com/lies-exposed/lies.exposed/issues/4035)) ([5efaaf3](https://github.com/lies-exposed/lies.exposed/commit/5efaaf3256cb9257153a2b854f775462349b7a3a))
* **backend:** remove any casts in express/io/providers/services (HOM-1435) ([#4119](https://github.com/lies-exposed/lies.exposed/issues/4119)) ([f8bf784](https://github.com/lies-exposed/lies.exposed/commit/f8bf7842b4893d1705dc9f570f8febb8f5e5571f))
* **deps:** update msw from v2 to v3 ([#4007](https://github.com/lies-exposed/lies.exposed/issues/4007)) ([164e025](https://github.com/lies-exposed/lies.exposed/commit/164e02570ff4f7f609eb64bf189421e63643deb7))
* fix build and lint errors from [#4032](https://github.com/lies-exposed/lies.exposed/issues/4032)/[#4033](https://github.com/lies-exposed/lies.exposed/issues/4033) ([#4059](https://github.com/lies-exposed/lies.exposed/issues/4059)) ([ae56e7d](https://github.com/lies-exposed/lies.exposed/commit/ae56e7d85cf545d523109c6885d942345d464594))
* solved 'as any' errors ([#4105](https://github.com/lies-exposed/lies.exposed/issues/4105)) ([6cba6f3](https://github.com/lies-exposed/lies.exposed/commit/6cba6f31fbe74ea1569f956051d807674485a10a))
* update dev dependencies and remove eslint-disable comments ([#4110](https://github.com/lies-exposed/lies.exposed/issues/4110)) ([7beb247](https://github.com/lies-exposed/lies.exposed/commit/7beb2472dc06a4260ce3c474921ee3ed401fdd83))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.9.0
    * @liexp/io bumped to 0.9.0
    * @liexp/shared bumped to 0.9.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.9.0
    * @liexp/test bumped to 0.9.0

## [0.8.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.7.0...@liexp/backend@0.8.0) (2026-11-07)


### Bug Fixes

* add explicit Axios type annotation for axios 1.20.0 compatibility ([#3968](https://github.com/lies-exposed/lies.exposed/issues/3968)) ([6649b78](https://github.com/lies-exposed/lies.exposed/commit/6649b788250bfd0ff47e552c5646ea40ca588564))
* add no-cache headers for index.html in SPA static serving ([#3965](https://github.com/lies-exposed/lies.exposed/issues/3965)) ([3327169](https://github.com/lies-exposed/lies.exposed/commit/3327169ceae90d6aa3689e2e79a67a4e4043316c))
* **ai-bot:** make AI queue jobs reliable and stop corrupting entities ([#3987](https://github.com/lies-exposed/lies.exposed/issues/3987)) ([271e036](https://github.com/lies-exposed/lies.exposed/commit/271e036296e24dc35aefc0d732a0f45a24279cd8))


### Miscellaneous

* **admin:** add readiness probe to helm deployment template ([#3984](https://github.com/lies-exposed/lies.exposed/issues/3984)) ([f34a5cf](https://github.com/lies-exposed/lies.exposed/commit/f34a5cf8aa1555b8faabff696062f69954c10ed4))
* bump pnpm 12 ([#3981](https://github.com/lies-exposed/lies.exposed/issues/3981)) ([4eb0322](https://github.com/lies-exposed/lies.exposed/commit/4eb0322b7081ee4620ba42ac1217c15cd75ed019))
* **deps:** migrate node-telegram-bot-api to v2.1.0 ([#3977](https://github.com/lies-exposed/lies.exposed/issues/3977)) ([24f9659](https://github.com/lies-exposed/lies.exposed/commit/24f9659486123640e6c5da0c1f9a6f65b8457ef1))
* migrate @langchain/mcp-adapters from 1.1.4 to ^2.0.1 ([#3983](https://github.com/lies-exposed/lies.exposed/issues/3983)) ([5f2937d](https://github.com/lies-exposed/lies.exposed/commit/5f2937d0d563b3d698dc49b3242360f3883842bd))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.8.0
    * @liexp/io bumped to 0.8.0
    * @liexp/shared bumped to 0.8.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.8.0
    * @liexp/test bumped to 0.8.0

## [0.7.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.6.1...@liexp/backend@0.7.0) (2026-10-28)


### Bug Fixes

* **puppeteer:** increase protocolTimeout from 30s to 120s ([#3928](https://github.com/lies-exposed/lies.exposed/issues/3928)) ([007d91d](https://github.com/lies-exposed/lies.exposed/commit/007d91dba5ca9fd00e4e7bcc50f849b2212b3f58))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.7.0
    * @liexp/io bumped to 0.7.0
    * @liexp/shared bumped to 0.7.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.7.0
    * @liexp/test bumped to 0.7.0

## [0.6.1](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.6.0...@liexp/backend@0.6.1) (2026-09-23)


### Bug Fixes

* **agent:** skill search in load_skill and runtime skill catalog ([#3904](https://github.com/lies-exposed/lies.exposed/issues/3904)) ([fac1995](https://github.com/lies-exposed/lies.exposed/commit/fac1995aef49174a369987d5a6e2488dd8b7be94))
* **ai-bot:** bound agent chat requests and cap scrape retries on dead URLs ([#3876](https://github.com/lies-exposed/lies.exposed/issues/3876)) ([2f1e8be](https://github.com/lies-exposed/lies.exposed/commit/2f1e8bed44ea2e207a0e8fa3e5116e6983d45ac3))
* **ai-bot:** puppeteer link scraping bot-blocked and CLI __name crash ([#3866](https://github.com/lies-exposed/lies.exposed/issues/3866)) ([c7ce4eb](https://github.com/lies-exposed/lies.exposed/commit/c7ce4eb3c4d48bf988da88a2c009e1dddd2e2d16))
* **backend,web:** restore default Sentry integrations ([#3873](https://github.com/lies-exposed/lies.exposed/issues/3873)) ([922dba6](https://github.com/lies-exposed/lies.exposed/commit/922dba6eeddd1385717b778c1aecbacd97b30a99))
* **backend:** add X-Client-Id header to all localai-gateway callers ([#3869](https://github.com/lies-exposed/lies.exposed/issues/3869)) ([2d935bd](https://github.com/lies-exposed/lies.exposed/commit/2d935bd3139d907068e29960c6df9459abb20a46))
* **backend:** normalize OPENAI_BASE_URL to always include /v1 ([#3874](https://github.com/lies-exposed/lies.exposed/issues/3874)) ([85bcafe](https://github.com/lies-exposed/lies.exposed/commit/85bcafea932a599f4ab308473365f3c458d8e39b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.6.1
    * @liexp/io bumped to 0.6.1
    * @liexp/shared bumped to 0.6.1
  * devDependencies
    * @liexp/eslint-config bumped to 0.6.1
    * @liexp/test bumped to 0.6.1

## [0.6.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.22...@liexp/backend@0.6.0) (2026-09-12)


### Features

* **typeorm:** migrate TypeORM from v0.3 to v1 ([#3847](https://github.com/lies-exposed/lies.exposed/issues/3847)) ([06b671f](https://github.com/lies-exposed/lies.exposed/commit/06b671f842a53b7724b0b0d076c9cc29e8118cd3))


### Miscellaneous

* bump dev deps ([#3846](https://github.com/lies-exposed/lies.exposed/issues/3846)) ([a7b97b4](https://github.com/lies-exposed/lies.exposed/commit/a7b97b4de74bd9a220f1e512d6e9e7e28f8e070c))
* migrate pnpm to v11 and drop corepack ([#3859](https://github.com/lies-exposed/lies.exposed/issues/3859)) ([70b2ba3](https://github.com/lies-exposed/lies.exposed/commit/70b2ba30933f5aba2cb75c2d4cd935deb30e07cb))
* use one instance of msw server for the whole e2e tests suite ([#3860](https://github.com/lies-exposed/lies.exposed/issues/3860)) ([fa8808f](https://github.com/lies-exposed/lies.exposed/commit/fa8808fb7b4be3d519911562873515bfb1b991a4))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.6.0
    * @liexp/io bumped to 0.6.0
    * @liexp/shared bumped to 0.6.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.6.0
    * @liexp/test bumped to 0.6.0

## [0.5.22](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.21...@liexp/backend@0.5.22) (2026-08-04)


### Bug Fixes

* **agent:** send Cloudflare Access service token to LocalAI backend ([#3804](https://github.com/lies-exposed/lies.exposed/issues/3804)) ([312b77a](https://github.com/lies-exposed/lies.exposed/commit/312b77a3c5dd15ffa6e08ad6579c1ef1e07c2a80))
* **backend:** recognize Debian bookworm's /usr/bin/chromium path ([#3812](https://github.com/lies-exposed/lies.exposed/issues/3812)) ([9b7ed60](https://github.com/lies-exposed/lies.exposed/commit/9b7ed600debdb04002cb63210bddc6d96e507bc8))
* **backend:** retry empty-choices LLM responses at the fetch layer ([#3800](https://github.com/lies-exposed/lies.exposed/issues/3800)) ([9c38f15](https://github.com/lies-exposed/lies.exposed/commit/9c38f15289040c5805a1b4d5cc50baa6364b410a))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.22
    * @liexp/io bumped to 0.5.22
    * @liexp/shared bumped to 0.5.22
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.22
    * @liexp/test bumped to 0.5.22

## [0.5.21](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.20...@liexp/backend@0.5.21) (2026-08-01)


### Bug Fixes

* **ci:** pin checkout ref to PR head SHA on pull_request_target ([#3768](https://github.com/lies-exposed/lies.exposed/issues/3768)) ([672a501](https://github.com/lies-exposed/lies.exposed/commit/672a501ff0408e440602b4b189dfc46e6e91b4a3))
* retry empty-choices LLM responses; rebuild+push liexp-base in CI ([#3786](https://github.com/lies-exposed/lies.exposed/issues/3786)) ([5dc3678](https://github.com/lies-exposed/lies.exposed/commit/5dc3678c20262542ec9530d27baf5edde32e410c))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.21
    * @liexp/io bumped to 0.5.21
    * @liexp/shared bumped to 0.5.21
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.21
    * @liexp/test bumped to 0.5.21

## [0.5.20](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.19...@liexp/backend@0.5.20) (2026-07-18)


### Bug Fixes

* **ai-bot:** fail link-scrape jobs on bot-block instead of returning empty metadata ([#3748](https://github.com/lies-exposed/lies.exposed/issues/3748)) ([20fa18c](https://github.com/lies-exposed/lies.exposed/commit/20fa18cbc536756828f69291b500f6383d9bc409))


### Miscellaneous

* update [@types](https://github.com/types) dev deps ([#3754](https://github.com/lies-exposed/lies.exposed/issues/3754)) ([3b90a8a](https://github.com/lies-exposed/lies.exposed/commit/3b90a8a377bff2d81b5e9526274d955315e90fbc))
* upgrade Node.js from v24 to v26 ([#3756](https://github.com/lies-exposed/lies.exposed/issues/3756)) ([5ee4dba](https://github.com/lies-exposed/lies.exposed/commit/5ee4dba5b4a77a14864ac8670d76ab1bd0695769))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.20
    * @liexp/io bumped to 0.5.20
    * @liexp/shared bumped to 0.5.20
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.20
    * @liexp/test bumped to 0.5.20

## [0.5.19](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.18...@liexp/backend@0.5.19) (2026-07-13)


### Bug Fixes

* **agent:** eval tests refactor and link-to-event round trip ([#3734](https://github.com/lies-exposed/lies.exposed/issues/3734)) ([6c76139](https://github.com/lies-exposed/lies.exposed/commit/6c76139f3dc60d752d61ef65e3c7c0d5c7cb07d6))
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
    * @liexp/shared bumped to 0.5.19
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.19
    * @liexp/test bumped to 0.5.19

## [0.5.18](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.17...@liexp/backend@0.5.18) (2026-06-11)


### Bug Fixes

* add model override support for queue edit UI ([#3627](https://github.com/lies-exposed/lies.exposed/issues/3627)) ([d17a3b6](https://github.com/lies-exposed/lies.exposed/commit/d17a3b616d596abe50e2fa7edb6d4d2fb07fd503))


### Miscellaneous

* migrate to @typescript/native-preview ([#3583](https://github.com/lies-exposed/lies.exposed/issues/3583)) ([21ec836](https://github.com/lies-exposed/lies.exposed/commit/21ec8365943bd5e8b99a858039799d4eb6985b22))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.18
    * @liexp/io bumped to 0.5.18
    * @liexp/shared bumped to 0.5.18
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.18
    * @liexp/test bumped to 0.5.18

## [0.5.17](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.16...@liexp/backend@0.5.17) (2026-05-13)


### Miscellaneous

* **@liexp/backend:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.17
    * @liexp/io bumped to 0.5.17
    * @liexp/shared bumped to 0.5.17
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.17
    * @liexp/test bumped to 0.5.17

## [0.5.16](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.15...@liexp/backend@0.5.16) (2026-05-07)


### Bug Fixes

* **agent:** read models from LocalAI api ([#3622](https://github.com/lies-exposed/lies.exposed/issues/3622)) ([a7f0e69](https://github.com/lies-exposed/lies.exposed/commit/a7f0e694dd14920eaace6225f13f39608088070d))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.16
    * @liexp/io bumped to 0.5.16
    * @liexp/shared bumped to 0.5.16
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.16
    * @liexp/test bumped to 0.5.16

## [0.5.15](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.14...@liexp/backend@0.5.15) (2026-04-30)


### Miscellaneous

* **@liexp/backend:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.15
    * @liexp/io bumped to 0.5.15
    * @liexp/shared bumped to 0.5.15
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.15
    * @liexp/test bumped to 0.5.15

## [0.5.14](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.13...@liexp/backend@0.5.14) (2026-04-30)


### Bug Fixes

* **io:** video extra includes image extra ([#3557](https://github.com/lies-exposed/lies.exposed/issues/3557)) ([039cd7f](https://github.com/lies-exposed/lies.exposed/commit/039cd7facf96ee8f1bf35a2edc5cb645b9120ff1))


### Miscellaneous

* **backend:** augment typings of express-serve-static-core instead express ([#3556](https://github.com/lies-exposed/lies.exposed/issues/3556)) ([a8ca309](https://github.com/lies-exposed/lies.exposed/commit/a8ca309ea829fb39f53a203de798f410636c2761))
* bump eslint to 10.2.1, prettier to 3.8.3 and typescript-eslint to 8.59.0 ([#3576](https://github.com/lies-exposed/lies.exposed/issues/3576)) ([4f39ac5](https://github.com/lies-exposed/lies.exposed/commit/4f39ac53113d22fef6c3076d8e659f94e4b2c605))
* migrate to typescript 6 ([#3599](https://github.com/lies-exposed/lies.exposed/issues/3599)) ([9391d22](https://github.com/lies-exposed/lies.exposed/commit/9391d225cda12ada602cf80b4b7592150cff15ac))
* typescript v6 compatibility steps ([#3555](https://github.com/lies-exposed/lies.exposed/issues/3555)) ([d52a4e8](https://github.com/lies-exposed/lies.exposed/commit/d52a4e8080f1b33aee2cc74f26c286c790a78e3d))
* update pnpm from 10.32.1 to 10.33.0 ([#3534](https://github.com/lies-exposed/lies.exposed/issues/3534)) ([c7b1438](https://github.com/lies-exposed/lies.exposed/commit/c7b1438a4045d8ba222bec8a1103f96986b00817))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.14
    * @liexp/io bumped to 0.5.14
    * @liexp/shared bumped to 0.5.14
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.14
    * @liexp/test bumped to 0.5.14

## [0.5.13](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.12...@liexp/backend@0.5.13) (2026-04-13)


### Bug Fixes

* **agent:** added cli tools to read the docs ([#3508](https://github.com/lies-exposed/lies.exposed/issues/3508)) ([b2534df](https://github.com/lies-exposed/lies.exposed/commit/b2534df339b365008ef40cfe65dac822e6cf71f5))
* **agent:** tool call parsing ([#3513](https://github.com/lies-exposed/lies.exposed/issues/3513)) ([9737d4e](https://github.com/lies-exposed/lies.exposed/commit/9737d4ee6fc5e5020f81bc2a1e24f79e8725b0dd))


### Miscellaneous

* replace vite-tsconfig-paths plugin and remove esbuild conflicts ([#3477](https://github.com/lies-exposed/lies.exposed/issues/3477)) ([de439af](https://github.com/lies-exposed/lies.exposed/commit/de439afc1b62eda0c7bbc0d32612ff07d0c44490))
* **test:** switch unit tests to vmForks pool with groupOrder fixes ([#3505](https://github.com/lies-exposed/lies.exposed/issues/3505)) ([30709af](https://github.com/lies-exposed/lies.exposed/commit/30709af89801c36ebb004209511101c7f10a7fa4))
* use rolldown-vite as pre-step to migrate to v8 ([#3472](https://github.com/lies-exposed/lies.exposed/issues/3472)) ([898d12f](https://github.com/lies-exposed/lies.exposed/commit/898d12fb050ed3b0358ef2c544479eebda31d3b8))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.13
    * @liexp/io bumped to 0.5.13
    * @liexp/shared bumped to 0.5.13
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.13
    * @liexp/test bumped to 0.5.13

## [0.5.12](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.11...@liexp/backend@0.5.12) (2026-03-20)


### Bug Fixes

* **backend:** preserve IOError status in ServerError.fromUnknown ([#3443](https://github.com/lies-exposed/lies.exposed/issues/3443)) ([7d45b2f](https://github.com/lies-exposed/lies.exposed/commit/7d45b2f04b5744a1c3cdd045decee99a32cd7a68))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.12
    * @liexp/io bumped to 0.5.12
    * @liexp/shared bumped to 0.5.12
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.12
    * @liexp/test bumped to 0.5.12

## [0.5.11](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.10...@liexp/backend@0.5.11) (2026-03-18)


### Miscellaneous

* bump pnpm to 10.32.1 ([#3439](https://github.com/lies-exposed/lies.exposed/issues/3439)) ([7a15bc4](https://github.com/lies-exposed/lies.exposed/commit/7a15bc435542fe86f4c0ada9e52b43765e19bde7))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.11
    * @liexp/io bumped to 0.5.11
    * @liexp/shared bumped to 0.5.11
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.11
    * @liexp/test bumped to 0.5.11

## [0.5.10](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.9...@liexp/backend@0.5.10) (2026-03-16)


### Bug Fixes

* integrate Sentry SDK for api, agent, worker, admin and web services ([#3410](https://github.com/lies-exposed/lies.exposed/issues/3410)) ([6d1ac72](https://github.com/lies-exposed/lies.exposed/commit/6d1ac723f5051878a90cb15dea7f3f3108e149db))
* replace ?? with firstNonEmpty() for string fields that may be empty ([#3409](https://github.com/lies-exposed/lies.exposed/issues/3409)) ([4c30f20](https://github.com/lies-exposed/lies.exposed/commit/4c30f20f7a4a227ee13dad6ba5cec0d27c438989))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.10
    * @liexp/io bumped to 0.5.10
    * @liexp/shared bumped to 0.5.10
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.10
    * @liexp/test bumped to 0.5.10

## [0.5.9](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.8...@liexp/backend@0.5.9) (2026-03-15)


### Miscellaneous

* **agent:** rename tool find_platform_data → liexp_cli ([#3404](https://github.com/lies-exposed/lies.exposed/issues/3404)) ([f37b0aa](https://github.com/lies-exposed/lies.exposed/commit/f37b0aa7548d6bf515d12f655d6d6fd5af42dbbf))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.9
    * @liexp/io bumped to 0.5.9
    * @liexp/shared bumped to 0.5.9
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.9
    * @liexp/test bumped to 0.5.9

## [0.5.8](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.7...@liexp/backend@0.5.8) (2026-03-15)


### Miscellaneous

* **@liexp/backend:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.8
    * @liexp/io bumped to 0.5.8
    * @liexp/shared bumped to 0.5.8
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.8
    * @liexp/test bumped to 0.5.8

## [0.5.7](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.6...@liexp/backend@0.5.7) (2026-03-15)


### Bug Fixes

* **api:** drop old 'body' columns and renamed current 'body2' to 'body' ([#3389](https://github.com/lies-exposed/lies.exposed/issues/3389)) ([9ae4881](https://github.com/lies-exposed/lies.exposed/commit/9ae4881c4ca5fdbc30ac3d77568f59d5c001b1ee))
* **api:** handle undefined fields in edit body ([#3391](https://github.com/lies-exposed/lies.exposed/issues/3391)) ([a33d173](https://github.com/lies-exposed/lies.exposed/commit/a33d1738d88a64027f8de379f1923d675d417f6e))
* **backend:** improve publish date extraction for links ([#3396](https://github.com/lies-exposed/lies.exposed/issues/3396)) ([5c2f81e](https://github.com/lies-exposed/lies.exposed/commit/5c2f81e5ba17f3f219d73a8b77c686166b699b02))
* **io:** handle ISO date strings in jsonb data for validateEither ([#3394](https://github.com/lies-exposed/lies.exposed/issues/3394)) ([b144fe8](https://github.com/lies-exposed/lies.exposed/commit/b144fe840e464f1ac34cc53be6cd93498d9f0814))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.7
    * @liexp/io bumped to 0.5.7
    * @liexp/shared bumped to 0.5.7
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.7
    * @liexp/test bumped to 0.5.7

## [0.5.6](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.5...@liexp/backend@0.5.6) (2026-03-11)


### Miscellaneous

* **@liexp/backend:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.6
    * @liexp/io bumped to 0.5.6
    * @liexp/shared bumped to 0.5.6
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.6
    * @liexp/test bumped to 0.5.6

## [0.5.5](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.4...@liexp/backend@0.5.5) (2026-03-08)


### Bug Fixes

* **agent:** add story CLI command group with spec tests ([#3351](https://github.com/lies-exposed/lies.exposed/issues/3351)) ([03aae78](https://github.com/lies-exposed/lies.exposed/commit/03aae782b20021988a19384bc0cd609c7e288e56))


### Miscellaneous

* **api:** drop orphan tables and rename event_v2 to event ([0b53cef](https://github.com/lies-exposed/lies.exposed/commit/0b53cefee01a0183a5783326b4473166f7314fbd)), closes [#3352](https://github.com/lies-exposed/lies.exposed/issues/3352)
* **shared:** remove Project resource from the codebase ([#3348](https://github.com/lies-exposed/lies.exposed/issues/3348)) ([d781ab3](https://github.com/lies-exposed/lies.exposed/commit/d781ab3d239fbb6ff899f17c78cda900788ec3ab))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.5
    * @liexp/io bumped to 0.5.5
    * @liexp/shared bumped to 0.5.5
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.5
    * @liexp/test bumped to 0.5.5

## [0.5.4](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.3...@liexp/backend@0.5.4) (2026-03-07)


### Bug Fixes

* **agent:** agent supervisor ([#3344](https://github.com/lies-exposed/lies.exposed/issues/3344)) ([723675e](https://github.com/lies-exposed/lies.exposed/commit/723675e1f5b2e0c5474c40944239cf6b8b9cb9b7))
* **agent:** provide cli tools to access platform resources ([#3332](https://github.com/lies-exposed/lies.exposed/issues/3332)) ([6ba161f](https://github.com/lies-exposed/lies.exposed/commit/6ba161fcc9dc132fdedc9d3b81a8b3432325dfc6))
* **backend:** use root option in res.sendFile for SPA fallback ([#3342](https://github.com/lies-exposed/lies.exposed/issues/3342)) ([b73bff5](https://github.com/lies-exposed/lies.exposed/commit/b73bff584ac99d250ae6f3fea8332ceb9ecc9b40))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.4
    * @liexp/io bumped to 0.5.4
    * @liexp/shared bumped to 0.5.4
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.4
    * @liexp/test bumped to 0.5.4

## [0.5.3](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.2...@liexp/backend@0.5.3) (2026-03-04)


### Bug Fixes

* **worker:** add backfill-link-publish-dates command ([#3317](https://github.com/lies-exposed/lies.exposed/issues/3317)) ([e33e26d](https://github.com/lies-exposed/lies.exposed/commit/e33e26d17560e2b544811822a0a540328a97f138))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.3
    * @liexp/io bumped to 0.5.3
    * @liexp/shared bumped to 0.5.3
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.3
    * @liexp/test bumped to 0.5.3

## [0.5.2](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.1...@liexp/backend@0.5.2) (2026-03-01)


### Bug Fixes

* **api:** search improvements ([#3281](https://github.com/lies-exposed/lies.exposed/issues/3281)) ([9960c92](https://github.com/lies-exposed/lies.exposed/commit/9960c924c16ea78ed03e4c23b7268039b6889e89))
* **backend:** reject PDF URLs as links and create media instead ([#3277](https://github.com/lies-exposed/lies.exposed/issues/3277)) ([dc7680c](https://github.com/lies-exposed/lies.exposed/commit/dc7680c8229b9288bd172ed88590217e46aba16a))
* **worker:** remove premature UpdateEntitiesFromURL pub/sub and let ai-bot scheduler handle the job ([#3279](https://github.com/lies-exposed/lies.exposed/issues/3279)) ([508e19d](https://github.com/lies-exposed/lies.exposed/commit/508e19dbc35a5cc5c17d870750af44b4571d1c8b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.2
    * @liexp/io bumped to 0.5.2
    * @liexp/shared bumped to 0.5.2
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.2
    * @liexp/test bumped to 0.5.2

## [0.5.1](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.0...@liexp/backend@0.5.1) (2026-02-28)


### Miscellaneous

* **@liexp/backend:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.1
    * @liexp/io bumped to 0.5.1
    * @liexp/shared bumped to 0.5.1
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.1
    * @liexp/test bumped to 0.5.1

## [0.5.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.4...@liexp/backend@0.5.0) (2026-02-28)


### Bug Fixes

* **ai-bot:** link metadata extraction and status filtering for admin  ([#3242](https://github.com/lies-exposed/lies.exposed/issues/3242)) ([8b2ce40](https://github.com/lies-exposed/lies.exposed/commit/8b2ce40aaf32c1c6798f282e49ff8e9e7335e015))
* **api:** add Redis response cache with HTTP Cache-Control headers ([#3241](https://github.com/lies-exposed/lies.exposed/issues/3241)) ([8bc2c0b](https://github.com/lies-exposed/lies.exposed/commit/8bc2c0b3e9a614d264aeb727a2422edad0b5f174))
* **api:** don't apply cache to authenticated requests ([#3255](https://github.com/lies-exposed/lies.exposed/issues/3255)) ([7cea4ae](https://github.com/lies-exposed/lies.exposed/commit/7cea4ae0569452df643b52efd8e302a0f7990322))
* **api:** stories validation ([#3270](https://github.com/lies-exposed/lies.exposed/issues/3270)) ([57dc553](https://github.com/lies-exposed/lies.exposed/commit/57dc553ede1a3f120d4dc3824aaf4a4b176f7f71))
* **ui:** add link entity registration from BlockNote editor  ([#3264](https://github.com/lies-exposed/lies.exposed/issues/3264)) ([0c6ec5b](https://github.com/lies-exposed/lies.exposed/commit/0c6ec5b53b35cbd0b24f6883ef18b610702eb5a0))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.0
    * @liexp/io bumped to 0.5.0
    * @liexp/shared bumped to 0.5.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.0
    * @liexp/test bumped to 0.5.0

## [0.4.4](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.3...@liexp/backend@0.4.4) (2026-02-24)


### Bug Fixes

* **admin:** implement sorting for queue resources ([#3234](https://github.com/lies-exposed/lies.exposed/issues/3234)) ([9e2cb6b](https://github.com/lies-exposed/lies.exposed/commit/9e2cb6b264bf8afad3efef7bdc6ee38a25622429))
* advanced lazy-loading patterns for web bundle optimization ([#3235](https://github.com/lies-exposed/lies.exposed/issues/3235)) ([571c9b8](https://github.com/lies-exposed/lies.exposed/commit/571c9b8fca271601fa9e7d3c08f3c101a965a292))
* web request errors — stats, event payloads, pub/sub, and AI job result handling ([#3228](https://github.com/lies-exposed/lies.exposed/issues/3228)) ([f724796](https://github.com/lies-exposed/lies.exposed/commit/f7247962b33bdd04811fcf23863cbba3320e9caf))
* **worker:** save links even on screenshot failure and always reply to user ([#3232](https://github.com/lies-exposed/lies.exposed/issues/3232)) ([c07a0d3](https://github.com/lies-exposed/lies.exposed/commit/c07a0d392273a1dd0bdf11ff2ad5b65da46b815d))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.4.4
    * @liexp/io bumped to 0.4.4
    * @liexp/shared bumped to 0.4.4
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.4
    * @liexp/test bumped to 0.4.4

## [0.4.3](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.2...@liexp/backend@0.4.3) (2026-02-22)


### Bug Fixes

* **backend:** added status to LinkEntity ([#3156](https://github.com/lies-exposed/lies.exposed/issues/3156)) ([71980bf](https://github.com/lies-exposed/lies.exposed/commit/71980bf2e401423c85cb1722e8cff338792b1864))
* io namespace imports ([#3216](https://github.com/lies-exposed/lies.exposed/issues/3216)) ([0efdfc6](https://github.com/lies-exposed/lies.exposed/commit/0efdfc67a6b43d34a874a3b6fda8169d10486948))
* **workspace:** add @liexp/eslint-config to tsconfig references in all packages/services ([#3225](https://github.com/lies-exposed/lies.exposed/issues/3225)) ([6607a57](https://github.com/lies-exposed/lies.exposed/commit/6607a57d4fcc70a2c4910fde55eb5d333aa6f6c0))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.4.3
    * @liexp/io bumped to 0.4.3
    * @liexp/shared bumped to 0.4.3
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.3
    * @liexp/test bumped to 0.4.3

## [0.4.2](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.1...@liexp/backend@0.4.2) (2026-02-19)


### Bug Fixes

* **api:** actor and group avatar find tools ([#3213](https://github.com/lies-exposed/lies.exposed/issues/3213)) ([0f87695](https://github.com/lies-exposed/lies.exposed/commit/0f87695676d0beabbc2ed843e2515361b10155a2))
* **api:** prevent circular PARENT_CHILD relations crashing admin UI ([#3211](https://github.com/lies-exposed/lies.exposed/issues/3211)) ([7cad842](https://github.com/lies-exposed/lies.exposed/commit/7cad842a7d4c3560cdbb5427a9da261292dd320c))
* **ui:** improve actor family tree graph ([#3212](https://github.com/lies-exposed/lies.exposed/issues/3212)) ([513fc06](https://github.com/lies-exposed/lies.exposed/commit/513fc06dc3faa4a2ba7d00ff9a4be0b6f0bfd595))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.4.2
    * @liexp/io bumped to 0.4.2
    * @liexp/shared bumped to 0.4.2
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.2
    * @liexp/test bumped to 0.4.2

## [0.4.1](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.0...@liexp/backend@0.4.1) (2026-02-18)


### Bug Fixes

* **agent:** multiprovider AI agent configuration ([#3206](https://github.com/lies-exposed/lies.exposed/issues/3206)) ([06920b4](https://github.com/lies-exposed/lies.exposed/commit/06920b4bf246b7c22f5c5acc9f9cd8b4909a1e13))


### Miscellaneous

* errors refactor ([#3207](https://github.com/lies-exposed/lies.exposed/issues/3207)) ([ed74cee](https://github.com/lies-exposed/lies.exposed/commit/ed74ceea7c12764221f40d6f30f76c3a55e20373))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.4.1
    * @liexp/io bumped to 0.4.1
    * @liexp/shared bumped to 0.4.1
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.1
    * @liexp/test bumped to 0.4.1

## [0.4.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.3.0...@liexp/backend@0.4.0) (2026-02-15)


### Bug Fixes

* **worker:** wikipedia api ([#3187](https://github.com/lies-exposed/lies.exposed/issues/3187)) ([f463543](https://github.com/lies-exposed/lies.exposed/commit/f463543e9406640d8f04d8acdf17836068263872))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.4.0
    * @liexp/io bumped to 0.4.0
    * @liexp/shared bumped to 0.4.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.0
    * @liexp/test bumped to 0.4.0

## [0.3.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.2.5...@liexp/backend@0.3.0) (2026-02-11)


### Features

* create actor relation ([#3167](https://github.com/lies-exposed/lies.exposed/issues/3167)) ([f251e56](https://github.com/lies-exposed/lies.exposed/commit/f251e56a8b360dae003b88601f5bbe03cdf4216e))


### Miscellaneous

* **backend:** added flow spec tests ([#3154](https://github.com/lies-exposed/lies.exposed/issues/3154)) ([bf69946](https://github.com/lies-exposed/lies.exposed/commit/bf699467455dd34bfe6614e5e57bbf5f3fc0c564))
* **backend:** run database migrations on test global setup ([#3169](https://github.com/lies-exposed/lies.exposed/issues/3169)) ([d8d4e97](https://github.com/lies-exposed/lies.exposed/commit/d8d4e975e5161d6e0e53e17fcd8fffb7b769fd10))
* **workspace:** use cache for eslint ([#3164](https://github.com/lies-exposed/lies.exposed/issues/3164)) ([1584975](https://github.com/lies-exposed/lies.exposed/commit/1584975500ad8e1e916419bcedb4e4629e7c8cc3))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.3.0
    * @liexp/io bumped to 0.3.0
    * @liexp/shared bumped to 0.3.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.3.0
    * @liexp/test bumped to 0.3.0

## [0.2.5](https://github.com/lies-exposed/lies.exposed/compare/@liexp/backend@0.1.12...@liexp/backend@0.2.5) (2026-01-30)


### Miscellaneous

* **api:** removed puppeteer and puppeteer-extra deps and dead code ([#3149](https://github.com/lies-exposed/lies.exposed/issues/3149)) ([1a6ddab](https://github.com/lies-exposed/lies.exposed/commit/1a6ddabb6a28d42727b94954035f197b4f3646e5))
* **workspace:** removed fs direct import in flows ([#3150](https://github.com/lies-exposed/lies.exposed/issues/3150)) ([0aa2bcf](https://github.com/lies-exposed/lies.exposed/commit/0aa2bcf479cbce4efe87912e93171b473166d84b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.2.5
    * @liexp/io bumped to 0.2.5
    * @liexp/shared bumped to 0.2.5
  * devDependencies
    * @liexp/eslint-config bumped to 0.2.5
    * @liexp/test bumped to 0.2.5

## [0.1.12](https://github.com/lies-exposed/lies.exposed/compare/@liexp/backend@0.1.11...@liexp/backend@0.1.12) (2026-01-28)


### Miscellaneous

* moved queue implementation from fs to pg ([#3136](https://github.com/lies-exposed/lies.exposed/issues/3136)) ([5d9efc8](https://github.com/lies-exposed/lies.exposed/commit/5d9efc865751e6468b0e883a87005029f4e32802))
* refactor error logic ([#3129](https://github.com/lies-exposed/lies.exposed/issues/3129)) ([d04b8ff](https://github.com/lies-exposed/lies.exposed/commit/d04b8ffddb517d49feae3a22649e988bdc77658e))
* **shared:** merge task utils in fp utils ([#3127](https://github.com/lies-exposed/lies.exposed/issues/3127)) ([dd4f906](https://github.com/lies-exposed/lies.exposed/commit/dd4f90624ef87b5864bfb009cc356f8df683470a))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.1.6
    * @liexp/io bumped to 0.2.4
    * @liexp/shared bumped to 0.2.4
  * devDependencies
    * @liexp/test bumped to 0.1.12

## [0.1.11](https://github.com/lies-exposed/lies.exposed/compare/@liexp/backend@0.1.10...@liexp/backend@0.1.11) (2026-01-24)


### Bug Fixes

* **eslint-config:** created new package with eslint config from @liexp/core ([#3118](https://github.com/lies-exposed/lies.exposed/issues/3118)) ([730d029](https://github.com/lies-exposed/lies.exposed/commit/730d029296f7e539f6db494488e83cf89d8fefd5))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.1.5
    * @liexp/io bumped to 0.2.3
    * @liexp/shared bumped to 0.2.3
  * devDependencies
    * @liexp/eslint-config bumped to 0.1.0
    * @liexp/test bumped to 0.1.11

## [0.1.10](https://github.com/lies-exposed/lies.exposed/compare/@liexp/backend@0.1.9...@liexp/backend@0.1.10) (2026-01-23)


### Bug Fixes

* **agent:** support Anthropic AI provider ([#3115](https://github.com/lies-exposed/lies.exposed/issues/3115)) ([2952200](https://github.com/lies-exposed/lies.exposed/commit/29522002dc161e57dbac13af0e9c317a839cb4c5))


### Miscellaneous

* **shared:** moved ai prompts from io package ([#3111](https://github.com/lies-exposed/lies.exposed/issues/3111)) ([3619422](https://github.com/lies-exposed/lies.exposed/commit/3619422b1c3d65cee35ca81a1e67a8afca91ac6f))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/io bumped to 0.2.2
    * @liexp/shared bumped to 0.2.2
  * devDependencies
    * @liexp/test bumped to 0.1.10

## [0.1.9](https://github.com/lies-exposed/lies.exposed/compare/@liexp/backend@0.1.8...@liexp/backend@0.1.9) (2026-01-21)


### Miscellaneous

* **io:** extract io codecs from @liexp/shared to new @liexp/io package ([#3088](https://github.com/lies-exposed/lies.exposed/issues/3088)) ([6be0b5f](https://github.com/lies-exposed/lies.exposed/commit/6be0b5f515a3b169ef9655996d155ce0fde69990))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/io bumped to 0.2.1
    * @liexp/shared bumped to 0.2.1
  * devDependencies
    * @liexp/test bumped to 0.1.9

## [0.1.8](https://github.com/lies-exposed/lies.exposed/compare/@liexp/backend@0.1.7...@liexp/backend@0.1.8) (2026-01-19)


### Bug Fixes

* **ai-bot:** remove loadDocs flow in favor of agent tools ([#3048](https://github.com/lies-exposed/lies.exposed/issues/3048)) ([144bb66](https://github.com/lies-exposed/lies.exposed/commit/144bb6671520d893e6f1975f995e589412f00838))
* **api:** merge events flow ([#3073](https://github.com/lies-exposed/lies.exposed/issues/3073)) ([03669c1](https://github.com/lies-exposed/lies.exposed/commit/03669c1fea5a2be404b531e00c1713c84fe137a2))
* **shared:** renamed Endpoints for agent to AgentEndpoints ([#3063](https://github.com/lies-exposed/lies.exposed/issues/3063)) ([5366305](https://github.com/lies-exposed/lies.exposed/commit/53663056c564a92b4ca01805f61edd849b000a26))


### Miscellaneous

* **admin:** setup custom HMR port for server ([#3051](https://github.com/lies-exposed/lies.exposed/issues/3051)) ([99ef38c](https://github.com/lies-exposed/lies.exposed/commit/99ef38c1d3f8b299341ed2df4dc9197eda0ef4be))
* bump pnpm from 10.28.0 to 10.28.1 ([#3074](https://github.com/lies-exposed/lies.exposed/issues/3074)) ([449492d](https://github.com/lies-exposed/lies.exposed/commit/449492de5d2088b42f5297a52fb2da38fb5cc429))
* **core:** fp module utils ([#3068](https://github.com/lies-exposed/lies.exposed/issues/3068)) ([1937350](https://github.com/lies-exposed/lies.exposed/commit/19373509798471fb3303c05af721479f71fa023b))
* **shared:** refactor event helpers ([#3067](https://github.com/lies-exposed/lies.exposed/issues/3067)) ([d9c5980](https://github.com/lies-exposed/lies.exposed/commit/d9c5980b68af7ca62f95b09922041613ac1e1677))
* **workspace:** bump dev dependencies ([#3070](https://github.com/lies-exposed/lies.exposed/issues/3070)) ([e49cb92](https://github.com/lies-exposed/lies.exposed/commit/e49cb9211fca3e425d804eb4891efddec88752b5))
* **workspace:** bump pnpm from 10.26.0 to 10.28.0 ([#3052](https://github.com/lies-exposed/lies.exposed/issues/3052)) ([8b1b474](https://github.com/lies-exposed/lies.exposed/commit/8b1b4740e2978b495d11f4d05320481abf4fefe0))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.1.4
    * @liexp/shared bumped to 0.2.0
  * devDependencies
    * @liexp/test bumped to 0.1.8

## [0.1.7](https://github.com/lies-exposed/lies.exposed/compare/@liexp/backend@0.1.6...@liexp/backend@0.1.7) (2026-01-11)


### Bug Fixes

* **agent:** provide searchWebTools in agent service ([#3045](https://github.com/lies-exposed/lies.exposed/issues/3045)) ([1191a71](https://github.com/lies-exposed/lies.exposed/commit/1191a713da3eb66fa59f4ce275fc7f6e88a47693))
* **backend:** added brave provider for web searches ([#3044](https://github.com/lies-exposed/lies.exposed/issues/3044)) ([e1723b5](https://github.com/lies-exposed/lies.exposed/commit/e1723b5869cc4745cb885f0b3cab463863adc0f4))


### Miscellaneous

* **admin:** implement HMR for development server ([#3034](https://github.com/lies-exposed/lies.exposed/issues/3034)) ([13f4b42](https://github.com/lies-exposed/lies.exposed/commit/13f4b4256065f256272575d27892e6bcf9b310c9))
* **deps:** update dev dependencies ([#3036](https://github.com/lies-exposed/lies.exposed/issues/3036)) ([f2a56cc](https://github.com/lies-exposed/lies.exposed/commit/f2a56cc94fc740e7e60868997273d91401545839))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.1.3
    * @liexp/shared bumped to 0.1.7
  * devDependencies
    * @liexp/test bumped to 0.1.7

## [0.1.6](https://github.com/lies-exposed/lies.exposed/compare/@liexp/backend@0.1.5...@liexp/backend@0.1.6) (2026-01-07)


### Bug Fixes

* **ai-bot:** create event from url queue job ([#3015](https://github.com/lies-exposed/lies.exposed/issues/3015)) ([b5bf5f2](https://github.com/lies-exposed/lies.exposed/commit/b5bf5f25761d3326bf1e93d375192eea2858f72b))
* **api:** get event with deleted items for admins ([#3020](https://github.com/lies-exposed/lies.exposed/issues/3020)) ([0d10219](https://github.com/lies-exposed/lies.exposed/commit/0d102194a77d17278b31c44ff4b1fa9445e10390))


### Miscellaneous

* **worker:** proper mocks initialization for e2e tests ([#2998](https://github.com/lies-exposed/lies.exposed/issues/2998)) ([4619599](https://github.com/lies-exposed/lies.exposed/commit/4619599251bb8eca66c3a35ad17d10e0f9c3d2a9))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/shared bumped to 0.1.6
  * devDependencies
    * @liexp/test bumped to 0.1.6

## [0.1.5](https://github.com/lies-exposed/lies.exposed/compare/@liexp/backend@0.1.4...@liexp/backend@0.1.5) (2026-01-05)


### Bug Fixes

* **backend:** account for timer imprecision in audit middleware test ([#2988](https://github.com/lies-exposed/lies.exposed/issues/2988)) ([1db46c6](https://github.com/lies-exposed/lies.exposed/commit/1db46c6066d318e8fc26bf3dfab7605527eb327d))
* **backend:** handle space TLS connection via env variable ([#2986](https://github.com/lies-exposed/lies.exposed/issues/2986)) ([ccfa27e](https://github.com/lies-exposed/lies.exposed/commit/ccfa27ed47281a7d7975c0d0506d342f3ba2468b))


### Miscellaneous

* **api:** solved typecheck errors in test files ([#2991](https://github.com/lies-exposed/lies.exposed/issues/2991)) ([1bbc8e2](https://github.com/lies-exposed/lies.exposed/commit/1bbc8e2bc031d857eec2c13b340c9a4ce9493116))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/shared bumped to 0.1.5
  * devDependencies
    * @liexp/test bumped to 0.1.5

## [0.1.4](https://github.com/lies-exposed/lies.exposed/compare/@liexp/backend@0.1.3...@liexp/backend@0.1.4) (2026-01-05)


### Bug Fixes

* **admin:** chat  tools and messages stream and UI adjustments ([#2981](https://github.com/lies-exposed/lies.exposed/issues/2981)) ([faa9068](https://github.com/lies-exposed/lies.exposed/commit/faa9068fdac40812d72d7c3661e6fa16aa8e2d5a))
* **admin:** filter links by events count ([#2978](https://github.com/lies-exposed/lies.exposed/issues/2978)) ([2baee88](https://github.com/lies-exposed/lies.exposed/commit/2baee882c054639ecc76437aaf7fd9589d6fa43a))
* **api:** added tools to find and get nation entities ([#2983](https://github.com/lies-exposed/lies.exposed/issues/2983)) ([3e6de57](https://github.com/lies-exposed/lies.exposed/commit/3e6de57e4f0456a4892fc9facc010989540ecf81))
* **backend:** fix SPA fallback route not matching root path in Express 5 ([#2974](https://github.com/lies-exposed/lies.exposed/issues/2974)) ([ce813ed](https://github.com/lies-exposed/lies.exposed/commit/ce813ed96b603325b85cbd1684796f4dc370aab9))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/shared bumped to 0.1.4
  * devDependencies
    * @liexp/test bumped to 0.1.4

## [0.1.3](https://github.com/lies-exposed/lies.exposed/compare/@liexp/backend@0.1.2...@liexp/backend@0.1.3) (2026-01-03)


### Bug Fixes

* **backend:** vite server helper catch-all path ([#2965](https://github.com/lies-exposed/lies.exposed/issues/2965)) ([20d2f06](https://github.com/lies-exposed/lies.exposed/commit/20d2f06410c4e38e36675b542707fc27416a9995))
* **backend:** vite server helper logic with unit tests ([#2966](https://github.com/lies-exposed/lies.exposed/issues/2966)) ([2a26a0d](https://github.com/lies-exposed/lies.exposed/commit/2a26a0da947a617698d5e8663f107477b65a5442))
* **ui:** use react-hook-form hooks to keep TextWithSlugInput values in syn ([#2971](https://github.com/lies-exposed/lies.exposed/issues/2971)) ([88f3f2d](https://github.com/lies-exposed/lies.exposed/commit/88f3f2d4a06e8b3a5a13574ee8b3686486247df2))


### Miscellaneous

* **backend:** moved node SSR logic from @liexp/ui ([#2967](https://github.com/lies-exposed/lies.exposed/issues/2967)) ([a6ed9f0](https://github.com/lies-exposed/lies.exposed/commit/a6ed9f0579033fbf556e805ea1ed4dda46cef899))
* deploy of admin-web service ([#2963](https://github.com/lies-exposed/lies.exposed/issues/2963)) ([956f071](https://github.com/lies-exposed/lies.exposed/commit/956f0713d15f65b3c2ab3ca9ec16eb1457c00900))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.1.2
    * @liexp/shared bumped to 0.1.3
  * devDependencies
    * @liexp/test bumped to 0.1.3

## [0.1.2](https://github.com/lies-exposed/lies.exposed/compare/@liexp/backend@0.1.1...@liexp/backend@0.1.2) (2026-01-01)


### Miscellaneous

* **deps:** bump pdfjs-dist from 5.4.149 to 5.4.530 ([#2941](https://github.com/lies-exposed/lies.exposed/issues/2941)) ([3b64984](https://github.com/lies-exposed/lies.exposed/commit/3b64984ce77017e64481035ce98ef3411980cbc7))
* **deps:** bump typeorm from 0.3.27 to 0.3.28 ([#2937](https://github.com/lies-exposed/lies.exposed/issues/2937)) ([d4fb0d8](https://github.com/lies-exposed/lies.exposed/commit/d4fb0d80a1222e8c25942fac4e229b57bfa00576))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/shared bumped to 0.1.2
  * devDependencies
    * @liexp/test bumped to 0.1.2

## [0.1.1](https://github.com/lies-exposed/lies.exposed/compare/@liexp/backend@0.1.0...@liexp/backend@0.1.1) (2025-12-30)


### Miscellaneous

* **workspace:** bump the vite group across 8 directories with 2 updates ([#2894](https://github.com/lies-exposed/lies.exposed/issues/2894)) ([9b335af](https://github.com/lies-exposed/lies.exposed/commit/9b335afd53d543e8225464c7cb93d62986bb8b9b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.1.1
    * @liexp/shared bumped to 0.1.1
  * devDependencies
    * @liexp/test bumped to 0.1.1
