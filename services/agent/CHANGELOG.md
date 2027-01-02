# Changelog

## [0.12.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.11.0...agent@0.12.0) (2027-01-02)


### Features

* **chat:** list every tool the agent has available ([#4401](https://github.com/lies-exposed/lies.exposed/issues/4401)) ([345747a](https://github.com/lies-exposed/lies.exposed/commit/345747a71de1daa080a58fafedd79f1efed0601d))


### Bug Fixes

* **agent:** classify gateway tool-loop stops as clean resumable terminations (HOM-2030) ([#4374](https://github.com/lies-exposed/lies.exposed/issues/4374)) ([c1964d4](https://github.com/lies-exposed/lies.exposed/commit/c1964d4fabfc6f30e339189c62a34613dff1162b))
* **agent:** handle chat stream aborts gracefully instead of raw errors ([#4369](https://github.com/lies-exposed/lies.exposed/issues/4369)) ([9fa50ed](https://github.com/lies-exposed/lies.exposed/commit/9fa50ed199aec89db729036a0704cc5c1609cf90))
* **agent:** make loop-guard stops end resumable and close failed turns (HOM-2029) ([#4373](https://github.com/lies-exposed/lies.exposed/issues/4373)) ([f68c9b9](https://github.com/lies-exposed/lies.exposed/commit/f68c9b99330770c3cc79111d18da16f744f36fdd))
* **agent:** map gateway tool-loop guard errors to resumable chat errors (HOM-2031) ([#4375](https://github.com/lies-exposed/lies.exposed/issues/4375)) ([d55f678](https://github.com/lies-exposed/lies.exposed/commit/d55f678e4df5f2fbda1f4a48e7f05727515b757b))
* **agent:** steer api_find_actors toward varied, productive calls ([#4368](https://github.com/lies-exposed/lies.exposed/issues/4368)) ([e595413](https://github.com/lies-exposed/lies.exposed/commit/e59541392d7eb4fe55328f25f80d50b13f1c3579))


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

## [0.11.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.10.0...agent@0.11.0) (2026-12-22)


### Features

* **agent,admin:** assistant-ui chat over AG-UI, opt-in beside the current one ([#4300](https://github.com/lies-exposed/lies.exposed/issues/4300)) ([c341e7e](https://github.com/lies-exposed/lies.exposed/commit/c341e7e68a39e7beae677df9652bb01d98e984de))
* **agent:** optional CF Access headers for MCP_URL (HOM-1811) ([#4298](https://github.com/lies-exposed/lies.exposed/issues/4298)) ([c85257c](https://github.com/lies-exposed/lies.exposed/commit/c85257c44f4f0560b643193b0a6ceabfcf0c5dc0))
* **agent:** raise chat step budget to 100 and drop agent-side tool-loop detection ([#4336](https://github.com/lies-exposed/lies.exposed/issues/4336)) ([56800a2](https://github.com/lies-exposed/lies.exposed/commit/56800a2917144e66d690cdbcdab771cdefa53c3d))


### Bug Fixes

* **agent,admin:** close the remaining chat recovery gaps ([#4295](https://github.com/lies-exposed/lies.exposed/issues/4295)) ([576a5f7](https://github.com/lies-exposed/lies.exposed/commit/576a5f7c507b4ee2b41044df80313e74b243f88d))
* **agent,admin:** make Stop cancel the model call and close the stopped turn ([#4299](https://github.com/lies-exposed/lies.exposed/issues/4299)) ([5f53902](https://github.com/lies-exposed/lies.exposed/commit/5f5390220b602fbaa6f870e85ba16fb3e373201c))
* **agent,admin:** make stopped chats continuable and surface stream failures ([#4294](https://github.com/lies-exposed/lies.exposed/issues/4294)) ([9358d2f](https://github.com/lies-exposed/lies.exposed/commit/9358d2fa7ba0b934ad66915ea17dfd510336fc46))
* **agent:** enable report_tool_failure with project scoping and signature dedup (HOM-1810) ([#4313](https://github.com/lies-exposed/lies.exposed/issues/4313)) ([2a57da6](https://github.com/lies-exposed/lies.exposed/commit/2a57da687bf4f9e43ac9bce7625f52a68c6eb9df))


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
  * devDependencies
    * @liexp/eslint-config bumped to 0.11.0
    * @liexp/test bumped to 0.11.0

## [0.10.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.9.0...agent@0.10.0) (2026-12-11)


### Features

* **admin:** AI Enrich button for links, actors, groups and media ([#4231](https://github.com/lies-exposed/lies.exposed/issues/4231)) ([dba615d](https://github.com/lies-exposed/lies.exposed/commit/dba615d50f6f68256a421e39deb08846fd1e70a0))
* **agent,admin:** link chat conversations to platform records ([#4249](https://github.com/lies-exposed/lies.exposed/issues/4249)) ([c7a300f](https://github.com/lies-exposed/lies.exposed/commit/c7a300f56013e893eae8812cbf6ae75ecc983e48))
* **agent:** add read-only event-enrich skill ([#4223](https://github.com/lies-exposed/lies.exposed/issues/4223)) ([79973af](https://github.com/lies-exposed/lies.exposed/commit/79973af1ea45332f70ff690d70c34046fe941153))
* **agent:** report broken platform tools as Paperclip tasks via MCPHub ([#4267](https://github.com/lies-exposed/lies.exposed/issues/4267)) ([260ff31](https://github.com/lies-exposed/lies.exposed/commit/260ff31343ae6fb06a53bf176d1f86007f7085f8))
* **chat:** list only localai-gateway aliases in model picker and refresh it ([#4266](https://github.com/lies-exposed/lies.exposed/issues/4266)) ([c0e4c7c](https://github.com/lies-exposed/lies.exposed/commit/c0e4c7cef47b5d83c0043f1387e258a350c228cb))


### Bug Fixes

* **agent:** call invoke on the agent so non-stream chat works ([#4226](https://github.com/lies-exposed/lies.exposed/issues/4226)) ([70be52e](https://github.com/lies-exposed/lies.exposed/commit/70be52ebc3fbf8484e408dbf3fcb1136bb546d34))
* **agent:** scope skills, surface step-limit stops, log tool calls ([#4210](https://github.com/lies-exposed/lies.exposed/issues/4210)) ([2895921](https://github.com/lies-exposed/lies.exposed/commit/2895921273965ab42694010386414217c1b4fbd0))
* **agent:** stop chat tool-loops early and nudge wrap-up near the step budget ([#4252](https://github.com/lies-exposed/lies.exposed/issues/4252)) ([6443ab0](https://github.com/lies-exposed/lies.exposed/commit/6443ab049fe951a0da749857df6f201d07698eed))
* **workspace:** clean up leftover test config issues ([#4220](https://github.com/lies-exposed/lies.exposed/issues/4220)) ([151ffde](https://github.com/lies-exposed/lies.exposed/commit/151ffde87dc283a5b2b89feec758f14e361208e0))


### Miscellaneous

* **agent:** remove stale CF Access settings from ai-bot ([#4215](https://github.com/lies-exposed/lies.exposed/issues/4215)) ([944e94b](https://github.com/lies-exposed/lies.exposed/commit/944e94ba87315ebad12970590a64ab4854d658d6))
* **workspace:** use localai-gateway aliases and drop graphify ([#4216](https://github.com/lies-exposed/lies.exposed/issues/4216)) ([ede081d](https://github.com/lies-exposed/lies.exposed/commit/ede081d26582f6ef4effa787cc9597787ff6fe4d))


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

## [0.9.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.8.0...agent@0.9.0) (2026-11-23)


### Features

* **agent,admin:** report AI chat errors to Sentry ([#4017](https://github.com/lies-exposed/lies.exposed/issues/4017)) ([3867eb6](https://github.com/lies-exposed/lies.exposed/commit/3867eb6acaec6c3a5f3b350c213b83bfbb564e5f))
* **agent:** persist admin chat conversations in Postgres ([#4185](https://github.com/lies-exposed/lies.exposed/issues/4185)) ([5182e84](https://github.com/lies-exposed/lies.exposed/commit/5182e84576f634ab659a4ef36d739350d1b557bf))
* **agent:** target rhino-coder, fix memory scope and reasoning/token handling ([#4151](https://github.com/lies-exposed/lies.exposed/issues/4151)) ([b64f0ca](https://github.com/lies-exposed/lies.exposed/commit/b64f0ca8639e14dd7cac2babecb2056dac4eb0b2))
* **agent:** use API MCP tools, drop liexp_cli; chat UI sticky scroll + regenerate ([#4154](https://github.com/lies-exposed/lies.exposed/issues/4154)) ([f2e81dd](https://github.com/lies-exposed/lies.exposed/commit/f2e81dd4a9a704cd59412adfd8a954463fce76e1))
* **api:** add createGroupMember MCP tool ([#4180](https://github.com/lies-exposed/lies.exposed/issues/4180)) ([9a014d1](https://github.com/lies-exposed/lies.exposed/commit/9a014d1bd4899e8e2692680db5c37fe85de3fa7f))


### Bug Fixes

* **agent,backend:** replace any casts with typed generics and type guards ([#4029](https://github.com/lies-exposed/lies.exposed/issues/4029)) ([2cde5a5](https://github.com/lies-exposed/lies.exposed/commit/2cde5a5f4ed8fd6830cafd8846490c6196667205))
* **agent:** await injectMemories in streaming chat flow ([#4015](https://github.com/lies-exposed/lies.exposed/issues/4015)) ([4205257](https://github.com/lies-exposed/lies.exposed/commit/4205257bc724d9893992984ee5cb7950dd5ee547))
* **agent:** log model finish reason, tell model to finish turn ([#4158](https://github.com/lies-exposed/lies.exposed/issues/4158)) ([1471d44](https://github.com/lies-exposed/lies.exposed/commit/1471d4452aac9ac432ce4910c58a6afe6570fc95))
* **agent:** recover MCP sessions & degrade chat turns instead of UNKNOWN errors (HOM-1599) ([#4192](https://github.com/lies-exposed/lies.exposed/issues/4192)) ([a959bb5](https://github.com/lies-exposed/lies.exposed/commit/a959bb56fe2970af8c83772d1853e1cd2d98f496))
* **agent:** replace any casts with proper types in chat flows and CLI executor ([#4109](https://github.com/lies-exposed/lies.exposed/issues/4109)) ([85ba490](https://github.com/lies-exposed/lies.exposed/commit/85ba49079c2756bb22a302ae36cc25ff076958a6))
* **agent:** teach media upload/avatar flow ([#4087](https://github.com/lies-exposed/lies.exposed/issues/4087)) ([be15d00](https://github.com/lies-exposed/lies.exposed/commit/be15d008416ad085127a7e1ec0a8d48ca4ecfe91))
* **api:** close MCP tool gaps; make pre-push docker-optional ([#4155](https://github.com/lies-exposed/lies.exposed/issues/4155)) ([ba79b50](https://github.com/lies-exposed/lies.exposed/commit/ba79b50383eb098eba158330c1e8e1fc5a54ccc7))
* **api:** decode editMedia/editGroup MCP input via flow schemas ([#4178](https://github.com/lies-exposed/lies.exposed/issues/4178)) ([6590a51](https://github.com/lies-exposed/lies.exposed/commit/6590a516f3d8373a9b59b623fe79ae34d3edce30))
* **io,core,test,agent:** type remaining any casts (HOM-1578 WS71) ([#4182](https://github.com/lies-exposed/lies.exposed/issues/4182)) ([b341f96](https://github.com/lies-exposed/lies.exposed/commit/b341f96c24f5c52002fd3dcf8eb0f115150d8245))
* **services:** remove any casts in web/agent/admin/worker tail (HOM-1547) ([#4161](https://github.com/lies-exposed/lies.exposed/issues/4161)) ([857f27d](https://github.com/lies-exposed/lies.exposed/commit/857f27d51af9901520725caa6ae1bd6ab85e5ffe))
* **ui,agent:** stop sending undefined network type/id and double-encoded member arrays (HOM-1598) ([#4194](https://github.com/lies-exposed/lies.exposed/issues/4194)) ([d34d3d4](https://github.com/lies-exposed/lies.exposed/commit/d34d3d484ca5546d0dec9b1ef2456a40c777ae0e))


### Miscellaneous

* **agent:** track services/agent/.env dev defaults ([#4074](https://github.com/lies-exposed/lies.exposed/issues/4074)) ([570c2b8](https://github.com/lies-exposed/lies.exposed/commit/570c2b8498743c863a2a0664f3a62f09435d6aaf))
* **deps:** update msw from v2 to v3 ([#4007](https://github.com/lies-exposed/lies.exposed/issues/4007)) ([164e025](https://github.com/lies-exposed/lies.exposed/commit/164e02570ff4f7f609eb64bf189421e63643deb7))
* enable vitest fsModuleCache and tune isolation ([#4006](https://github.com/lies-exposed/lies.exposed/issues/4006)) ([06cada1](https://github.com/lies-exposed/lies.exposed/commit/06cada1a3c0e5eaa979e00776e8a967812f604b8))
* update dev dependencies and remove eslint-disable comments ([#4110](https://github.com/lies-exposed/lies.exposed/issues/4110)) ([7beb247](https://github.com/lies-exposed/lies.exposed/commit/7beb2472dc06a4260ce3c474921ee3ed401fdd83))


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

## [0.8.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.7.0...agent@0.8.0) (2026-11-07)


### Bug Fixes

* **ai-bot:** make AI queue jobs reliable and stop corrupting entities ([#3987](https://github.com/lies-exposed/lies.exposed/issues/3987)) ([271e036](https://github.com/lies-exposed/lies.exposed/commit/271e036296e24dc35aefc0d732a0f45a24279cd8))


### Miscellaneous

* bump pnpm 12 ([#3981](https://github.com/lies-exposed/lies.exposed/issues/3981)) ([4eb0322](https://github.com/lies-exposed/lies.exposed/commit/4eb0322b7081ee4620ba42ac1217c15cd75ed019))
* migrate @langchain/mcp-adapters from 1.1.4 to ^2.0.1 ([#3983](https://github.com/lies-exposed/lies.exposed/issues/3983)) ([5f2937d](https://github.com/lies-exposed/lies.exposed/commit/5f2937d0d563b3d698dc49b3242360f3883842bd))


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

## [0.7.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.6.1...agent@0.7.0) (2026-10-28)


### Features

* **agent:** add CLI commands for SocialPost, Graph, Keyword, and Setting ([#3929](https://github.com/lies-exposed/lies.exposed/issues/3929)) ([872d506](https://github.com/lies-exposed/lies.exposed/commit/872d506c1c139e0a6154d8be1fb4b6a5b8a3dab5))
* **agent:** add persistent memory (mem0) integration ([#3930](https://github.com/lies-exposed/lies.exposed/issues/3930)) ([69bd7ba](https://github.com/lies-exposed/lies.exposed/commit/69bd7ba43de14354076bf4c3b4e165e5cc849d33))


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

## [0.6.1](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.6.0...agent@0.6.1) (2026-09-23)


### Bug Fixes

* **agent,ai-bot:** make LocalAI/agent request timeouts env-configurable ([#3878](https://github.com/lies-exposed/lies.exposed/issues/3878)) ([c4b0e4f](https://github.com/lies-exposed/lies.exposed/commit/c4b0e4f51313cd4ac7105d465169173211abb901))
* **agent:** skill search in load_skill and runtime skill catalog ([#3904](https://github.com/lies-exposed/lies.exposed/issues/3904)) ([fac1995](https://github.com/lies-exposed/lies.exposed/commit/fac1995aef49174a369987d5a6e2488dd8b7be94))
* **agent:** sync stale model list and fix LocalAI dynamic fetch URL ([#3870](https://github.com/lies-exposed/lies.exposed/issues/3870)) ([ce9a8b4](https://github.com/lies-exposed/lies.exposed/commit/ce9a8b4efe2280901a0ea45633ab62e01f4543cd))
* **backend:** add X-Client-Id header to all localai-gateway callers ([#3869](https://github.com/lies-exposed/lies.exposed/issues/3869)) ([2d935bd](https://github.com/lies-exposed/lies.exposed/commit/2d935bd3139d907068e29960c6df9459abb20a46))
* scrub JWT leak in queue errors, admin queue crash, Docker cache staleness ([#3868](https://github.com/lies-exposed/lies.exposed/issues/3868)) ([cdaf13f](https://github.com/lies-exposed/lies.exposed/commit/cdaf13f9efa8df2861a437ecf27f2ff62db44d86))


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

## [0.6.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.22...agent@0.6.0) (2026-09-12)


### Features

* **typeorm:** migrate TypeORM from v0.3 to v1 ([#3847](https://github.com/lies-exposed/lies.exposed/issues/3847)) ([06b671f](https://github.com/lies-exposed/lies.exposed/commit/06b671f842a53b7724b0b0d076c9cc29e8118cd3))


### Miscellaneous

* bump dev deps ([#3846](https://github.com/lies-exposed/lies.exposed/issues/3846)) ([a7b97b4](https://github.com/lies-exposed/lies.exposed/commit/a7b97b4de74bd9a220f1e512d6e9e7e28f8e070c))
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

## [0.5.22](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.21...agent@0.5.22) (2026-08-04)


### Bug Fixes

* **agent:** match empty-choices retry on message, not instanceof TypeError ([#3803](https://github.com/lies-exposed/lies.exposed/issues/3803)) ([9b1026b](https://github.com/lies-exposed/lies.exposed/commit/9b1026b3e57594f683c178401b10bb3af04f6401))
* **agent:** retry whole agent turn on empty-choices crash ([#3801](https://github.com/lies-exposed/lies.exposed/issues/3801)) ([ce1031e](https://github.com/lies-exposed/lies.exposed/commit/ce1031e05d5f80eb638c86620808cd8e7b3317ae))
* **agent:** send Cloudflare Access service token to LocalAI backend ([#3804](https://github.com/lies-exposed/lies.exposed/issues/3804)) ([312b77a](https://github.com/lies-exposed/lies.exposed/commit/312b77a3c5dd15ffa6e08ad6579c1ef1e07c2a80))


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

## [0.5.21](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.20...agent@0.5.21) (2026-08-01)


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

## [0.5.20](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.19...agent@0.5.20) (2026-07-18)


### Bug Fixes

* **agent:** generate CLI tool description from command schemas ([#3751](https://github.com/lies-exposed/lies.exposed/issues/3751)) ([cd0f1e2](https://github.com/lies-exposed/lies.exposed/commit/cd0f1e219bb0ecf985ec856557bb8a503f26b3c0))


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

## [0.5.19](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.18...agent@0.5.19) (2026-07-13)


### Bug Fixes

* **agent:** eval tests refactor and link-to-event round trip ([#3734](https://github.com/lies-exposed/lies.exposed/issues/3734)) ([6c76139](https://github.com/lies-exposed/lies.exposed/commit/6c76139f3dc60d752d61ef65e3c7c0d5c7cb07d6))
* optimize agent prompts and tools ([#3698](https://github.com/lies-exposed/lies.exposed/issues/3698)) ([54d739e](https://github.com/lies-exposed/lies.exposed/commit/54d739e1f9769708cda68f213174d2f68d8fe1b7))


### Miscellaneous

* bump @typescript/native-preview to 7.0.0-dev.20260623.1 ([#3701](https://github.com/lies-exposed/lies.exposed/issues/3701)) ([4dcad02](https://github.com/lies-exposed/lies.exposed/commit/4dcad0282789c7dc00eb0cea9d9dbd4e4695a4ca))
* bump tsgo to latest dev tag ([#3724](https://github.com/lies-exposed/lies.exposed/issues/3724)) ([3ae249e](https://github.com/lies-exposed/lies.exposed/commit/3ae249e491a9141651efe3e1ec14edf1eb1947a2))
* migrate to TypeScript 7 and disable eslint-plugin-fp-ts ([#3733](https://github.com/lies-exposed/lies.exposed/issues/3733)) ([28b6f6b](https://github.com/lies-exposed/lies.exposed/commit/28b6f6b097d9c1c4b39cc691992a4ad65e930a2a))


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

## [0.5.18](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.17...agent@0.5.18) (2026-06-11)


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

## [0.5.17](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.16...agent@0.5.17) (2026-05-13)


### Miscellaneous

* **agent:** Synchronize monorepo versions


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

## [0.5.16](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.15...agent@0.5.16) (2026-05-07)


### Bug Fixes

* **agent:** read models from LocalAI api ([#3622](https://github.com/lies-exposed/lies.exposed/issues/3622)) ([a7f0e69](https://github.com/lies-exposed/lies.exposed/commit/a7f0e694dd14920eaace6225f13f39608088070d))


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

## [0.5.15](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.14...agent@0.5.15) (2026-04-30)


### Miscellaneous

* **agent:** Synchronize monorepo versions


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

## [0.5.14](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.13...agent@0.5.14) (2026-04-30)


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
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.14
    * @liexp/test bumped to 0.5.14

## [0.5.13](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.12...agent@0.5.13) (2026-04-13)


### Bug Fixes

* **admin:** chat compact conversation and settings from local storage ([#3469](https://github.com/lies-exposed/lies.exposed/issues/3469)) ([2a44f04](https://github.com/lies-exposed/lies.exposed/commit/2a44f0480a11e3893824f2214f2fa7d7356343a7))
* **agent:** added cli tools to read the docs ([#3508](https://github.com/lies-exposed/lies.exposed/issues/3508)) ([b2534df](https://github.com/lies-exposed/lies.exposed/commit/b2534df339b365008ef40cfe65dac822e6cf71f5))
* **agent:** added qwen3.5-9b for openai provider ([#3468](https://github.com/lies-exposed/lies.exposed/issues/3468)) ([1cc8f4c](https://github.com/lies-exposed/lies.exposed/commit/1cc8f4c67b98d4e6a23c6e0a37c51af2aeff999f))
* **agent:** set proper User-Agent for Wikipedia API calls ([#3471](https://github.com/lies-exposed/lies.exposed/issues/3471)) ([061c143](https://github.com/lies-exposed/lies.exposed/commit/061c143de6949d43f684b70e0d143153a2f97583))
* **agent:** tool call parsing ([#3513](https://github.com/lies-exposed/lies.exposed/issues/3513)) ([9737d4e](https://github.com/lies-exposed/lies.exposed/commit/9737d4ee6fc5e5020f81bc2a1e24f79e8725b0dd))
* **agent:** use specific env for api baseUrl and MCP route ([#3506](https://github.com/lies-exposed/lies.exposed/issues/3506)) ([bcdb6bc](https://github.com/lies-exposed/lies.exposed/commit/bcdb6bc3e56e12a4c37ca62e1ad882b8b70f1a11))


### Miscellaneous

* **agent:** setup test eval pipeline with record and replay ([#3511](https://github.com/lies-exposed/lies.exposed/issues/3511)) ([616b444](https://github.com/lies-exposed/lies.exposed/commit/616b444f47504bd67fc1dab19f18074c4d504f3b))
* removed old models for localai ([#3510](https://github.com/lies-exposed/lies.exposed/issues/3510)) ([57f3898](https://github.com/lies-exposed/lies.exposed/commit/57f38985b98da8d307ca593058d50e31568a127d))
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

## [0.5.12](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.11...agent@0.5.12) (2026-03-20)


### Miscellaneous

* **agent:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.12
    * @liexp/core bumped to 0.5.12
    * @liexp/io bumped to 0.5.12
    * @liexp/shared bumped to 0.5.12
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.12
    * @liexp/test bumped to 0.5.12

## [0.5.11](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.10...agent@0.5.11) (2026-03-18)


### Miscellaneous

* bump pnpm to 10.32.1 ([#3439](https://github.com/lies-exposed/lies.exposed/issues/3439)) ([7a15bc4](https://github.com/lies-exposed/lies.exposed/commit/7a15bc435542fe86f4c0ada9e52b43765e19bde7))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.11
    * @liexp/core bumped to 0.5.11
    * @liexp/io bumped to 0.5.11
    * @liexp/shared bumped to 0.5.11
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.11
    * @liexp/test bumped to 0.5.11

## [0.5.10](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.9...agent@0.5.10) (2026-03-16)


### Bug Fixes

* integrate Sentry SDK for api, agent, worker, admin and web services ([#3410](https://github.com/lies-exposed/lies.exposed/issues/3410)) ([6d1ac72](https://github.com/lies-exposed/lies.exposed/commit/6d1ac723f5051878a90cb15dea7f3f3108e149db))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.10
    * @liexp/core bumped to 0.5.10
    * @liexp/io bumped to 0.5.10
    * @liexp/shared bumped to 0.5.10
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.10
    * @liexp/test bumped to 0.5.10

## [0.5.9](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.8...agent@0.5.9) (2026-03-15)


### Miscellaneous

* **agent:** rename tool find_platform_data → liexp_cli ([#3404](https://github.com/lies-exposed/lies.exposed/issues/3404)) ([f37b0aa](https://github.com/lies-exposed/lies.exposed/commit/f37b0aa7548d6bf515d12f655d6d6fd5af42dbbf))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.9
    * @liexp/core bumped to 0.5.9
    * @liexp/io bumped to 0.5.9
    * @liexp/shared bumped to 0.5.9
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.9
    * @liexp/test bumped to 0.5.9

## [0.5.8](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.7...agent@0.5.8) (2026-03-15)


### Miscellaneous

* **agent:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.8
    * @liexp/core bumped to 0.5.8
    * @liexp/io bumped to 0.5.8
    * @liexp/shared bumped to 0.5.8
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.8
    * @liexp/test bumped to 0.5.8

## [0.5.7](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.6...agent@0.5.7) (2026-03-15)


### Bug Fixes

* **agent:** partial cli edit body ([#3392](https://github.com/lies-exposed/lies.exposed/issues/3392)) ([12efac3](https://github.com/lies-exposed/lies.exposed/commit/12efac3dac9c2dac94ae27b8ec823aa9adca0ef6))
* **api:** drop old 'body' columns and renamed current 'body2' to 'body' ([#3389](https://github.com/lies-exposed/lies.exposed/issues/3389)) ([9ae4881](https://github.com/lies-exposed/lies.exposed/commit/9ae4881c4ca5fdbc30ac3d77568f59d5c001b1ee))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.7
    * @liexp/core bumped to 0.5.7
    * @liexp/io bumped to 0.5.7
    * @liexp/shared bumped to 0.5.7
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.7
    * @liexp/test bumped to 0.5.7

## [0.5.6](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.5...agent@0.5.6) (2026-03-11)


### Bug Fixes

* **agent:** cli events sub-command ([#3370](https://github.com/lies-exposed/lies.exposed/issues/3370)) ([c615dc8](https://github.com/lies-exposed/lies.exposed/commit/c615dc8dbcbfde9cb8671f1c763eceda01472bb2))
* **agent:** improve CLI error visibility and IOError formatting ([#3366](https://github.com/lies-exposed/lies.exposed/issues/3366)) ([98b0cf4](https://github.com/lies-exposed/lies.exposed/commit/98b0cf430403f39d80216edb78c913999f49a2a9))
* **agent:** include RESEARCHER.md in Docker image ([#3359](https://github.com/lies-exposed/lies.exposed/issues/3359)) ([f8469df](https://github.com/lies-exposed/lies.exposed/commit/f8469df06c14b63c65f3fa795cc562582f0f3875))
* **agent:** increase chat stream recursion limit from 25 to 50 ([#3363](https://github.com/lies-exposed/lies.exposed/issues/3363)) ([4cf3cb2](https://github.com/lies-exposed/lies.exposed/commit/4cf3cb2d8a479c9949cabdb04d442676c2553e07))
* **io:** make url optional in EditLink schema ([#3362](https://github.com/lies-exposed/lies.exposed/issues/3362)) ([2fae15a](https://github.com/lies-exposed/lies.exposed/commit/2fae15a6d96945a10ef9654f3bdff5672293339f))
* **shared:** use proper common codecs for CLI schemas ([#3371](https://github.com/lies-exposed/lies.exposed/issues/3371)) ([e237ee5](https://github.com/lies-exposed/lies.exposed/commit/e237ee5d6acae99f49117459e4f23ce63ce913d0))
* **shared:** use proper UUID codec for relation ids in MCP schemas ([#3369](https://github.com/lies-exposed/lies.exposed/issues/3369)) ([e5f02c6](https://github.com/lies-exposed/lies.exposed/commit/e5f02c64de8c23611ba9269d66a34ecd3c3779a4))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.6
    * @liexp/core bumped to 0.5.6
    * @liexp/io bumped to 0.5.6
    * @liexp/shared bumped to 0.5.6
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.6
    * @liexp/test bumped to 0.5.6

## [0.5.5](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.4...agent@0.5.5) (2026-03-08)


### Bug Fixes

* **agent:** add story CLI command group with spec tests ([#3351](https://github.com/lies-exposed/lies.exposed/issues/3351)) ([03aae78](https://github.com/lies-exposed/lies.exposed/commit/03aae782b20021988a19384bc0cd609c7e288e56))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.5
    * @liexp/core bumped to 0.5.5
    * @liexp/io bumped to 0.5.5
    * @liexp/shared bumped to 0.5.5
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.5
    * @liexp/test bumped to 0.5.5

## [0.5.4](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.3...agent@0.5.4) (2026-03-07)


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
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.4
    * @liexp/test bumped to 0.5.4

## [0.5.3](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.2...agent@0.5.3) (2026-03-04)


### Miscellaneous

* **agent:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.3
    * @liexp/core bumped to 0.5.3
    * @liexp/io bumped to 0.5.3
    * @liexp/shared bumped to 0.5.3
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.3

## [0.5.2](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.1...agent@0.5.2) (2026-03-01)


### Miscellaneous

* **agent:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.2
    * @liexp/core bumped to 0.5.2
    * @liexp/io bumped to 0.5.2
    * @liexp/shared bumped to 0.5.2
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.2

## [0.5.1](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.0...agent@0.5.1) (2026-02-28)


### Miscellaneous

* **agent:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.1
    * @liexp/core bumped to 0.5.1
    * @liexp/io bumped to 0.5.1
    * @liexp/shared bumped to 0.5.1
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.1

## [0.5.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.4...agent@0.5.0) (2026-02-28)


### Miscellaneous

* **agent:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.0
    * @liexp/core bumped to 0.5.0
    * @liexp/io bumped to 0.5.0
    * @liexp/shared bumped to 0.5.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.0

## [0.4.4](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.3...agent@0.4.4) (2026-02-24)


### Miscellaneous

* **agent:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.4.4
    * @liexp/core bumped to 0.4.4
    * @liexp/io bumped to 0.4.4
    * @liexp/shared bumped to 0.4.4
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.4

## [0.4.3](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.2...agent@0.4.3) (2026-02-22)


### Bug Fixes

* **workspace:** add @liexp/eslint-config to tsconfig references in all packages/services ([#3225](https://github.com/lies-exposed/lies.exposed/issues/3225)) ([6607a57](https://github.com/lies-exposed/lies.exposed/commit/6607a57d4fcc70a2c4910fde55eb5d333aa6f6c0))


### Miscellaneous

* **workspace:** disable type generation for services build ([#3224](https://github.com/lies-exposed/lies.exposed/issues/3224)) ([4dc573f](https://github.com/lies-exposed/lies.exposed/commit/4dc573f90a5963d2784ecfc460647ad260828194))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.4.3
    * @liexp/core bumped to 0.4.3
    * @liexp/io bumped to 0.4.3
    * @liexp/shared bumped to 0.4.3
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.3

## [0.4.2](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.1...agent@0.4.2) (2026-02-19)


### Bug Fixes

* **api:** actor tools schema 'memberId' and 'nationalities' possibly undefined ([#3209](https://github.com/lies-exposed/lies.exposed/issues/3209)) ([03dd92a](https://github.com/lies-exposed/lies.exposed/commit/03dd92ae28f31a17248feba550ca6365eae68083))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.4.2
    * @liexp/core bumped to 0.4.2
    * @liexp/io bumped to 0.4.2
    * @liexp/shared bumped to 0.4.2
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.2

## [0.4.1](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.0...agent@0.4.1) (2026-02-18)


### Bug Fixes

* **agent:** multiprovider AI agent configuration ([#3206](https://github.com/lies-exposed/lies.exposed/issues/3206)) ([06920b4](https://github.com/lies-exposed/lies.exposed/commit/06920b4bf246b7c22f5c5acc9f9cd8b4909a1e13))
* chat providers and prompts ([#3208](https://github.com/lies-exposed/lies.exposed/issues/3208)) ([db9dbde](https://github.com/lies-exposed/lies.exposed/commit/db9dbdee889a3de0f8a358cb42d3090a305de07b))


### Miscellaneous

* errors refactor ([#3207](https://github.com/lies-exposed/lies.exposed/issues/3207)) ([ed74cee](https://github.com/lies-exposed/lies.exposed/commit/ed74ceea7c12764221f40d6f30f76c3a55e20373))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.4.1
    * @liexp/core bumped to 0.4.1
    * @liexp/io bumped to 0.4.1
    * @liexp/shared bumped to 0.4.1
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.1

## [0.4.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.3.0...agent@0.4.0) (2026-02-15)


### Features

* **agent:** retry MCP initializeConnections on startup failure ([#3189](https://github.com/lies-exposed/lies.exposed/issues/3189)) ([23e1510](https://github.com/lies-exposed/lies.exposed/commit/23e151065c2b51034ea4d9df3bca058685ca09af))


### Bug Fixes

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
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.0

## [0.3.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.2.5...agent@0.3.0) (2026-02-11)


### Miscellaneous

* **workspace:** use cache for eslint ([#3164](https://github.com/lies-exposed/lies.exposed/issues/3164)) ([1584975](https://github.com/lies-exposed/lies.exposed/commit/1584975500ad8e1e916419bcedb4e4629e7c8cc3))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.3.0
    * @liexp/core bumped to 0.3.0
    * @liexp/io bumped to 0.3.0
    * @liexp/shared bumped to 0.3.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.3.0

## [0.2.5](https://github.com/lies-exposed/lies.exposed/compare/agent@0.1.12...agent@0.2.5) (2026-01-30)


### Miscellaneous

* **api:** removed puppeteer and puppeteer-extra deps and dead code ([#3149](https://github.com/lies-exposed/lies.exposed/issues/3149)) ([1a6ddab](https://github.com/lies-exposed/lies.exposed/commit/1a6ddabb6a28d42727b94954035f197b4f3646e5))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.2.5
    * @liexp/core bumped to 0.2.5
    * @liexp/io bumped to 0.2.5
    * @liexp/shared bumped to 0.2.5
  * devDependencies
    * @liexp/eslint-config bumped to 0.2.5

## [0.1.12](https://github.com/lies-exposed/lies.exposed/compare/agent@0.1.11...agent@0.1.12) (2026-01-28)


### Miscellaneous

* **shared:** merge task utils in fp utils ([#3127](https://github.com/lies-exposed/lies.exposed/issues/3127)) ([dd4f906](https://github.com/lies-exposed/lies.exposed/commit/dd4f90624ef87b5864bfb009cc356f8df683470a))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.12
    * @liexp/core bumped to 0.1.6
    * @liexp/io bumped to 0.2.4
    * @liexp/shared bumped to 0.2.4

## [0.1.11](https://github.com/lies-exposed/lies.exposed/compare/agent@0.1.10...agent@0.1.11) (2026-01-24)


### Bug Fixes

* **eslint-config:** created new package with eslint config from @liexp/core ([#3118](https://github.com/lies-exposed/lies.exposed/issues/3118)) ([730d029](https://github.com/lies-exposed/lies.exposed/commit/730d029296f7e539f6db494488e83cf89d8fefd5))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.11
    * @liexp/core bumped to 0.1.5
    * @liexp/io bumped to 0.2.3
    * @liexp/shared bumped to 0.2.3
  * devDependencies
    * @liexp/eslint-config bumped to 0.1.0

## [0.1.10](https://github.com/lies-exposed/lies.exposed/compare/agent@0.1.9...agent@0.1.10) (2026-01-23)


### Bug Fixes

* **agent:** support Anthropic AI provider ([#3115](https://github.com/lies-exposed/lies.exposed/issues/3115)) ([2952200](https://github.com/lies-exposed/lies.exposed/commit/29522002dc161e57dbac13af0e9c317a839cb4c5))


### Miscellaneous

* **agent:** added e2e test for chat stream endpoint ([#3109](https://github.com/lies-exposed/lies.exposed/issues/3109)) ([ec1ea38](https://github.com/lies-exposed/lies.exposed/commit/ec1ea3807265b573f4677733bbdf0ebf022c9ba5))
* **agent:** use [@ts-endpoint](https://github.com/ts-endpoint) stream endpoint definition ([#3112](https://github.com/lies-exposed/lies.exposed/issues/3112)) ([52c265d](https://github.com/lies-exposed/lies.exposed/commit/52c265d95ac581d7f61a17da19ed9cdf71833ae7))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.10
    * @liexp/io bumped to 0.2.2
    * @liexp/shared bumped to 0.2.2

## [0.1.9](https://github.com/lies-exposed/lies.exposed/compare/agent@0.1.8...agent@0.1.9) (2026-01-21)


### Miscellaneous

* **io:** extract io codecs from @liexp/shared to new @liexp/io package ([#3088](https://github.com/lies-exposed/lies.exposed/issues/3088)) ([6be0b5f](https://github.com/lies-exposed/lies.exposed/commit/6be0b5f515a3b169ef9655996d155ce0fde69990))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.9
    * @liexp/io bumped to 0.2.1
    * @liexp/shared bumped to 0.2.1

## [0.1.8](https://github.com/lies-exposed/lies.exposed/compare/agent@0.1.7...agent@0.1.8) (2026-01-19)


### Bug Fixes

* **shared:** renamed Endpoints for agent to AgentEndpoints ([#3063](https://github.com/lies-exposed/lies.exposed/issues/3063)) ([5366305](https://github.com/lies-exposed/lies.exposed/commit/53663056c564a92b4ca01805f61edd849b000a26))


### Miscellaneous

* bump pnpm from 10.28.0 to 10.28.1 ([#3074](https://github.com/lies-exposed/lies.exposed/issues/3074)) ([449492d](https://github.com/lies-exposed/lies.exposed/commit/449492de5d2088b42f5297a52fb2da38fb5cc429))
* **workspace:** bump dev dependencies ([#3070](https://github.com/lies-exposed/lies.exposed/issues/3070)) ([e49cb92](https://github.com/lies-exposed/lies.exposed/commit/e49cb9211fca3e425d804eb4891efddec88752b5))
* **workspace:** bump pnpm from 10.26.0 to 10.28.0 ([#3052](https://github.com/lies-exposed/lies.exposed/issues/3052)) ([8b1b474](https://github.com/lies-exposed/lies.exposed/commit/8b1b4740e2978b495d11f4d05320481abf4fefe0))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.8
    * @liexp/core bumped to 0.1.4
    * @liexp/shared bumped to 0.2.0

## [0.1.7](https://github.com/lies-exposed/lies.exposed/compare/agent@0.1.6...agent@0.1.7) (2026-01-11)


### Bug Fixes

* **agent:** provide searchWebTools in agent service ([#3045](https://github.com/lies-exposed/lies.exposed/issues/3045)) ([1191a71](https://github.com/lies-exposed/lies.exposed/commit/1191a713da3eb66fa59f4ce275fc7f6e88a47693))
* **backend:** added brave provider for web searches ([#3044](https://github.com/lies-exposed/lies.exposed/issues/3044)) ([e1723b5](https://github.com/lies-exposed/lies.exposed/commit/e1723b5869cc4745cb885f0b3cab463863adc0f4))


### Miscellaneous

* **deps:** update dev dependencies ([#3036](https://github.com/lies-exposed/lies.exposed/issues/3036)) ([f2a56cc](https://github.com/lies-exposed/lies.exposed/commit/f2a56cc94fc740e7e60868997273d91401545839))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.7
    * @liexp/core bumped to 0.1.3
    * @liexp/shared bumped to 0.1.7

## [0.1.6](https://github.com/lies-exposed/lies.exposed/compare/agent@0.1.5...agent@0.1.6) (2026-01-07)


### Bug Fixes

* **agent:** reconnect to api MCP server automatically on fail ([#3002](https://github.com/lies-exposed/lies.exposed/issues/3002)) ([343d2cc](https://github.com/lies-exposed/lies.exposed/commit/343d2ccc6e219294b1da61473c57b48794a475d7))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.6
    * @liexp/shared bumped to 0.1.6

## [0.1.5](https://github.com/lies-exposed/lies.exposed/compare/agent@0.1.4...agent@0.1.5) (2026-01-05)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.5
    * @liexp/shared bumped to 0.1.5

## [0.1.4](https://github.com/lies-exposed/lies.exposed/compare/agent@0.1.3...agent@0.1.4) (2026-01-05)


### Bug Fixes

* **admin:** chat  tools and messages stream and UI adjustments ([#2981](https://github.com/lies-exposed/lies.exposed/issues/2981)) ([faa9068](https://github.com/lies-exposed/lies.exposed/commit/faa9068fdac40812d72d7c3661e6fa16aa8e2d5a))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.4
    * @liexp/shared bumped to 0.1.4

## [0.1.3](https://github.com/lies-exposed/lies.exposed/compare/agent@0.1.2...agent@0.1.3) (2026-01-03)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.3
    * @liexp/core bumped to 0.1.2
    * @liexp/shared bumped to 0.1.3

## [0.1.2](https://github.com/lies-exposed/lies.exposed/compare/agent@0.1.1...agent@0.1.2) (2026-01-01)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.2
    * @liexp/shared bumped to 0.1.2

## [0.1.1](https://github.com/lies-exposed/lies.exposed/compare/agent@0.1.0...agent@0.1.1) (2025-12-30)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.1
    * @liexp/core bumped to 0.1.1
    * @liexp/shared bumped to 0.1.1
