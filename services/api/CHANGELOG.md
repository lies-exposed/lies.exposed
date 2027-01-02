# Changelog

## [0.12.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.11.0...api@0.12.0) (2027-01-02)


### Bug Fixes

* **agent:** steer api_find_actors toward varied, productive calls ([#4368](https://github.com/lies-exposed/lies.exposed/issues/4368)) ([e595413](https://github.com/lies-exposed/lies.exposed/commit/e59541392d7eb4fe55328f25f80d50b13f1c3579))
* **api:** accept plain-string URL filter values on list endpoints ([#4362](https://github.com/lies-exposed/lies.exposed/issues/4362)) ([e9b3ff3](https://github.com/lies-exposed/lies.exposed/commit/e9b3ff365ea39a3e0801572f1603312c122e8f22))
* **api:** graphene patent content convention docs and link handling fixes ([#4389](https://github.com/lies-exposed/lies.exposed/issues/4389)) ([3379527](https://github.com/lies-exposed/lies.exposed/commit/337952791c1a0cd6e79fd8dd85e6012c8eea9228))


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

## [0.11.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.10.0...api@0.11.0) (2026-12-22)


### Features

* **api:** delete_media MCP tool for retiring duplicate media ([#4297](https://github.com/lies-exposed/lies.exposed/issues/4297)) ([ddc9b94](https://github.com/lies-exposed/lies.exposed/commit/ddc9b9414115cc9abc846002b2ba7ca54f20f55a))


### Bug Fixes

* **api:** decode areas MCP tool input via flow schemas (HOM-1890) ([#4314](https://github.com/lies-exposed/lies.exposed/issues/4314)) ([f7bfcd5](https://github.com/lies-exposed/lies.exposed/commit/f7bfcd5f3fa5d7b4abe26dc4a869a234209a5c18))
* **api:** hide draft stories from public reads ([#4359](https://github.com/lies-exposed/lies.exposed/issues/4359)) ([d1eb938](https://github.com/lies-exposed/lies.exposed/commit/d1eb9383477341dea78868669e9d4bbf8c6d62b2))
* **api:** keep a picked thumbnail when a media edit asks for regeneration ([#4328](https://github.com/lies-exposed/lies.exposed/issues/4328)) ([7e8120a](https://github.com/lies-exposed/lies.exposed/commit/7e8120adb99a6894242f75aa2bbe5c161cc64406))
* **api:** persist links created via MCP create_link and surface real edit_event errors (HOM-1915) ([#4325](https://github.com/lies-exposed/lies.exposed/issues/4325)) ([f7d7275](https://github.com/lies-exposed/lies.exposed/commit/f7d7275ede429a31826812b55664ed02c268e3e3))
* **mcp:** pass decoded area query options ([#4340](https://github.com/lies-exposed/lies.exposed/issues/4340)) ([89d395e](https://github.com/lies-exposed/lies.exposed/commit/89d395ebf1dbecccc0e4dd42aef98dad7eda0819))
* **mcp:** persist actor on minimal create_actor input (HOM-1913) ([#4335](https://github.com/lies-exposed/lies.exposed/issues/4335)) ([2512da8](https://github.com/lies-exposed/lies.exposed/commit/2512da863579e9679b897d47da3dd226d72af069))
* **ui:** show excerpt/body editors on the actor create form (HOM-1932) ([#4332](https://github.com/lies-exposed/lies.exposed/issues/4332)) ([56bdd18](https://github.com/lies-exposed/lies.exposed/commit/56bdd185cac4fe560534c8edc179babf873da742))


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

## [0.10.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.9.0...api@0.10.0) (2026-12-11)


### Features

* **admin:** AI Enrich button for links, actors, groups and media ([#4231](https://github.com/lies-exposed/lies.exposed/issues/4231)) ([dba615d](https://github.com/lies-exposed/lies.exposed/commit/dba615d50f6f68256a421e39deb08846fd1e70a0))
* **agent,admin:** link chat conversations to platform records ([#4249](https://github.com/lies-exposed/lies.exposed/issues/4249)) ([c7a300f](https://github.com/lies-exposed/lies.exposed/commit/c7a300f56013e893eae8812cbf6ae75ecc983e48))
* **api:** GET /networks/temporal endpoint (HOM-1802) ([#4278](https://github.com/lies-exposed/lies.exposed/issues/4278)) ([dc2a5a4](https://github.com/lies-exposed/lies.exposed/commit/dc2a5a48ec6fcefdfa13fc359390203ed81e2978))
* **api:** server-side startDate/endDate for networks and flow graphs ([#4269](https://github.com/lies-exposed/lies.exposed/issues/4269)) ([cf7f618](https://github.com/lies-exposed/lies.exposed/commit/cf7f618587224013b8d0638b6fadd91e4d2dab53))
* **edges:** materialise entity_edge temporal edge model (HOM-1801) ([#4268](https://github.com/lies-exposed/lies.exposed/issues/4268)) ([107d951](https://github.com/lies-exposed/lies.exposed/commit/107d951c63c39a4918192c3a1e10ee6b7869a015))


### Bug Fixes

* **api:** honour regenerate flag on network edit ([#4264](https://github.com/lies-exposed/lies.exposed/issues/4264)) ([6236a01](https://github.com/lies-exposed/lies.exposed/commit/6236a014d101ae7e719ecc3a5879dbc0746e144c))
* **api:** remove implicit 20-event cap from flow graph ([#4265](https://github.com/lies-exposed/lies.exposed/issues/4265)) ([ee0291a](https://github.com/lies-exposed/lies.exposed/commit/ee0291ad103a23771fa49f177cf0658560b540b3))
* **keywords:** allow hyphens and underscores in Tag schema and validate MCP keyword tools ([#4285](https://github.com/lies-exposed/lies.exposed/issues/4285)) ([15ac739](https://github.com/lies-exposed/lies.exposed/commit/15ac73940f2ec587d2dd1a08b6c762888e0b7422))
* **shared,api:** make MCP paging accept start/end as number or string ([#4232](https://github.com/lies-exposed/lies.exposed/issues/4232)) ([fbaf5fd](https://github.com/lies-exposed/lies.exposed/commit/fbaf5fd3157fd74fd9f2cef156c3c8b691a65f08))
* **workspace:** clean up leftover test config issues ([#4220](https://github.com/lies-exposed/lies.exposed/issues/4220)) ([151ffde](https://github.com/lies-exposed/lies.exposed/commit/151ffde87dc283a5b2b89feec758f14e361208e0))


### Miscellaneous

* **api:** restore local dev DB from prod via kubectl ([#4251](https://github.com/lies-exposed/lies.exposed/issues/4251)) ([ade2de8](https://github.com/lies-exposed/lies.exposed/commit/ade2de87a6420df081b3bd8961cb5d409a661e4b))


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

## [0.9.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.8.0...api@0.9.0) (2026-11-23)


### Features

* **agent:** persist admin chat conversations in Postgres ([#4185](https://github.com/lies-exposed/lies.exposed/issues/4185)) ([5182e84](https://github.com/lies-exposed/lies.exposed/commit/5182e84576f634ab659a4ef36d739350d1b557bf))
* **agent:** use API MCP tools, drop liexp_cli; chat UI sticky scroll + regenerate ([#4154](https://github.com/lies-exposed/lies.exposed/issues/4154)) ([f2e81dd](https://github.com/lies-exposed/lies.exposed/commit/f2e81dd4a9a704cd59412adfd8a954463fce76e1))
* **api:** add createGroupMember MCP tool ([#4180](https://github.com/lies-exposed/lies.exposed/issues/4180)) ([9a014d1](https://github.com/lies-exposed/lies.exposed/commit/9a014d1bd4899e8e2692680db5c37fe85de3fa7f))
* **api:** add Event MCP tools (find, create, edit) ([#4003](https://github.com/lies-exposed/lies.exposed/issues/4003)) ([19717dc](https://github.com/lies-exposed/lies.exposed/commit/19717dc47f1056151d91c0fdf87d641951f1baf1))
* **api:** add Graph MCP CRUD tools (findGraphs, createGraph, editGraph) ([#4066](https://github.com/lies-exposed/lies.exposed/issues/4066)) ([77e0740](https://github.com/lies-exposed/lies.exposed/commit/77e0740cb889223bef595ddfad9aaaaf7e17fd3f))
* **api:** add groups MCP tools (find, create, edit) ([#4005](https://github.com/lies-exposed/lies.exposed/issues/4005)) ([8ac1f12](https://github.com/lies-exposed/lies.exposed/commit/8ac1f12a9fe3363d0827600485211232ff719f76))
* **api:** add Keyword MCP CRUD tools (findKeywords, createKeyword, editKeyword) ([#4041](https://github.com/lies-exposed/lies.exposed/issues/4041)) ([414eca8](https://github.com/lies-exposed/lies.exposed/commit/414eca88e9951e512f3d44e4409954422f30227e))
* **api:** add MCP tools for link CRUD operations ([#4002](https://github.com/lies-exposed/lies.exposed/issues/4002)) ([196eab9](https://github.com/lies-exposed/lies.exposed/commit/196eab94920ff19285e679bf3f26a8cbe29275e1))
* **api:** add Media MCP CRUD tools (findMedia, createMedia, editMedia) ([#4026](https://github.com/lies-exposed/lies.exposed/issues/4026)) ([fadc053](https://github.com/lies-exposed/lies.exposed/commit/fadc0536e73b6f0a72cdd9cf312c4a3e671e91ac))
* **api:** add Nation MCP find tool (findNations) ([#4028](https://github.com/lies-exposed/lies.exposed/issues/4028)) ([5847f5f](https://github.com/lies-exposed/lies.exposed/commit/5847f5f231eb706e6fc8d437947807df2085e1e5))
* **api:** add Setting MCP CRUD tools (findSettings, createSetting, editSetting) ([#4018](https://github.com/lies-exposed/lies.exposed/issues/4018)) ([412583d](https://github.com/lies-exposed/lies.exposed/commit/412583dcf28c71d65b173766bb0f5242e59a5605))
* **api:** add SocialPost MCP CRUD tools ([#4042](https://github.com/lies-exposed/lies.exposed/issues/4042)) ([ab1c791](https://github.com/lies-exposed/lies.exposed/commit/ab1c7916581aa5bcf2b184bfb6b3dc3b54f58e11))
* **api:** add Story MCP CRUD tools (findStories, createStory, editStory) ([#4027](https://github.com/lies-exposed/lies.exposed/issues/4027)) ([f6a3736](https://github.com/lies-exposed/lies.exposed/commit/f6a3736f0a1c1b3a708f4a527e2b6070146be5a8))
* **api:** migrate MCP tools to use typed defineMcpTool helper ([#4019](https://github.com/lies-exposed/lies.exposed/issues/4019)) ([5317b46](https://github.com/lies-exposed/lies.exposed/commit/5317b46b30940b1bfd1f620dfa42deb79ba79a67))
* **api:** wire up all MCP tool registration and constants ([#4011](https://github.com/lies-exposed/lies.exposed/issues/4011)) ([a1f699f](https://github.com/lies-exposed/lies.exposed/commit/a1f699f7b9ecc6e51d72a96ccffd252097b189d1))
* **mcp:** add actor CRUD tools (find, create, edit) ([#4004](https://github.com/lies-exposed/lies.exposed/issues/4004)) ([6bb0aba](https://github.com/lies-exposed/lies.exposed/commit/6bb0aba9ccb2158ac17e8cbe42eda4fc83d0b213))
* **mcp:** add Area CRUD tools (findAreas, createArea, editArea) ([#4023](https://github.com/lies-exposed/lies.exposed/issues/4023)) ([3b0240e](https://github.com/lies-exposed/lies.exposed/commit/3b0240e2d1aa3e3ec423e34b9713c691f3ec6175))
* **mcp:** add E2E tests for CRUD tools and fix schema defaults ([#4016](https://github.com/lies-exposed/lies.exposed/issues/4016)) ([d0f5e69](https://github.com/lies-exposed/lies.exposed/commit/d0f5e69a29f39e4747552b693f0d6f4e2e7e7dc7))
* **mcp:** add read-only and destructive hints to MCP tool annotations ([#4010](https://github.com/lies-exposed/lies.exposed/issues/4010)) ([21238f8](https://github.com/lies-exposed/lies.exposed/commit/21238f8d806bdf3d0c8511e847ac7d65d191fe2e))
* **react:** migrate monorepo to React 19 ([#4183](https://github.com/lies-exposed/lies.exposed/issues/4183)) ([b00e204](https://github.com/lies-exposed/lies.exposed/commit/b00e2042d4215efb07872a444754cb14764fa711))


### Bug Fixes

* **api,worker:** require auth on write routes and restrict TG message handler ([#4113](https://github.com/lies-exposed/lies.exposed/issues/4113)) ([569dd8b](https://github.com/lies-exposed/lies.exposed/commit/569dd8b14e8344ff2f2062fa207b7df123db89f0))
* **api:** close MCP tool gaps; make pre-push docker-optional ([#4155](https://github.com/lies-exposed/lies.exposed/issues/4155)) ([ba79b50](https://github.com/lies-exposed/lies.exposed/commit/ba79b50383eb098eba158330c1e8e1fc5a54ccc7))
* **api:** close token-login bypass, rate limit login, scope POST /media, attribute MCP media ([#4114](https://github.com/lies-exposed/lies.exposed/issues/4114)) ([d58b1bb](https://github.com/lies-exposed/lies.exposed/commit/d58b1bb0355ac9349dab05083976b65cbf8dc02d))
* **api:** decode editMedia/editGroup MCP input via flow schemas ([#4178](https://github.com/lies-exposed/lies.exposed/issues/4178)) ([6590a51](https://github.com/lies-exposed/lies.exposed/commit/6590a516f3d8373a9b59b623fe79ae34d3edce30))
* **api:** findActors MCP tool ([#4012](https://github.com/lies-exposed/lies.exposed/issues/4012)) ([daabada](https://github.com/lies-exposed/lies.exposed/commit/daabada66da838c15837fc849571a53ef61fa5bb))
* **api:** format settings MCP tool ([#4020](https://github.com/lies-exposed/lies.exposed/issues/4020)) ([9a72e00](https://github.com/lies-exposed/lies.exposed/commit/9a72e00b846cb1f809afa8be92720bfe450c139c))
* **api:** make MCP endpoint stateless ([#4157](https://github.com/lies-exposed/lies.exposed/issues/4157)) ([b5a2af3](https://github.com/lies-exposed/lies.exposed/commit/b5a2af384b87394ebd495ac094ca58ccadc5fe0b))
* **api:** reduce any casts in API test files (HOM-1388) ([#4079](https://github.com/lies-exposed/lies.exposed/issues/4079)) ([2bf55c9](https://github.com/lies-exposed/lies.exposed/commit/2bf55c910320742cea51f809b433ee624a50fcca))
* **api:** remove any casts in controllers/flows/utils long tail (HOM-1510) ([#4147](https://github.com/lies-exposed/lies.exposed/issues/4147)) ([535efb8](https://github.com/lies-exposed/lies.exposed/commit/535efb87ebe6f163e29470f0da6252ed5afc9dd5))
* **api:** remove as any[] casts in media/links controllers ([#4022](https://github.com/lies-exposed/lies.exposed/issues/4022)) ([3e23277](https://github.com/lies-exposed/lies.exposed/commit/3e23277bd35972c0ff48d343bdbe7a6e506353eb))
* **api:** remove remaining any casts in MCP tool handlers (HOM-1543) ([#4156](https://github.com/lies-exposed/lies.exposed/issues/4156)) ([c2fc240](https://github.com/lies-exposed/lies.exposed/commit/c2fc2402a18589b9f9f8e6b1f1b2c63e870e14c8))
* **api:** report MCP errors to Sentry ([#4091](https://github.com/lies-exposed/lies.exposed/issues/4091)) ([6b02794](https://github.com/lies-exposed/lies.exposed/commit/6b0279458b56b4cd32f9b50c2f9a823d4b8d92a3))
* **api:** type mcp tool & route casts (HOM-1577 WS70) ([#4184](https://github.com/lies-exposed/lies.exposed/issues/4184)) ([d7ea85f](https://github.com/lies-exposed/lies.exposed/commit/d7ea85fc20b36f7a81f18e08fab46f7d7cc1797f))
* **backend:** decode media keywords as ids and retry 429 in accessibility check ([#4170](https://github.com/lies-exposed/lies.exposed/issues/4170)) ([25ed17b](https://github.com/lies-exposed/lies.exposed/commit/25ed17b21deeeec1442e41e804c4b7ccae350be7))


### Miscellaneous

* **admin:** eliminate remaining any casts in admin package ([#4103](https://github.com/lies-exposed/lies.exposed/issues/4103)) ([8f49cc1](https://github.com/lies-exposed/lies.exposed/commit/8f49cc147aa6bc2fb57fd55ebfe1fea2d26429cf))
* **api:** add E2E tests for MCP CRUD tools ([#4021](https://github.com/lies-exposed/lies.exposed/issues/4021)) ([4971a44](https://github.com/lies-exposed/lies.exposed/commit/4971a44a7755dae272cd332c7f3c0da1eedad504))
* **api:** eliminate any casts in app, flows, and migrations ([#4108](https://github.com/lies-exposed/lies.exposed/issues/4108)) ([88c3d4a](https://github.com/lies-exposed/lies.exposed/commit/88c3d4afe1eb7e3d65d5d154edcebef734b3a2f0))
* **api:** remove any casts from getActor, eventSuggestion.io, getGroups (HOM-1439, WS24) ([#4120](https://github.com/lies-exposed/lies.exposed/issues/4120)) ([f8b8b22](https://github.com/lies-exposed/lies.exposed/commit/f8b8b228cc02de309288a349e424137e370a7afa))
* **api:** solved some 'as any' errors ([#4104](https://github.com/lies-exposed/lies.exposed/issues/4104)) ([767b21c](https://github.com/lies-exposed/lies.exposed/commit/767b21c917cc67fb7159720a7c1499a0da285b8b))
* enable vitest fsModuleCache and tune isolation ([#4006](https://github.com/lies-exposed/lies.exposed/issues/4006)) ([06cada1](https://github.com/lies-exposed/lies.exposed/commit/06cada1a3c0e5eaa979e00776e8a967812f604b8))
* fix build and lint errors from [#4032](https://github.com/lies-exposed/lies.exposed/issues/4032)/[#4033](https://github.com/lies-exposed/lies.exposed/issues/4033) ([#4059](https://github.com/lies-exposed/lies.exposed/issues/4059)) ([ae56e7d](https://github.com/lies-exposed/lies.exposed/commit/ae56e7d85cf545d523109c6885d942345d464594))
* solved 'as any' errors ([#4105](https://github.com/lies-exposed/lies.exposed/issues/4105)) ([6cba6f3](https://github.com/lies-exposed/lies.exposed/commit/6cba6f31fbe74ea1569f956051d807674485a10a))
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

## [0.8.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.7.0...api@0.8.0) (2026-11-07)


### Miscellaneous

* bump pnpm 12 ([#3981](https://github.com/lies-exposed/lies.exposed/issues/3981)) ([4eb0322](https://github.com/lies-exposed/lies.exposed/commit/4eb0322b7081ee4620ba42ac1217c15cd75ed019))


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

## [0.7.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.6.1...api@0.7.0) (2026-10-28)


### Miscellaneous

* **api:** Synchronize monorepo versions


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

## [0.6.1](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.6.0...api@0.6.1) (2026-09-23)


### Miscellaneous

* **api:** Synchronize monorepo versions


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

## [0.6.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.22...api@0.6.0) (2026-09-12)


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

## [0.5.22](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.21...api@0.5.22) (2026-08-04)


### Miscellaneous

* **api:** Synchronize monorepo versions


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

## [0.5.21](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.20...api@0.5.21) (2026-08-01)


### Bug Fixes

* **api:** update queue job in place instead of delete-then-recreate ([#3785](https://github.com/lies-exposed/lies.exposed/issues/3785)) ([6625c89](https://github.com/lies-exposed/lies.exposed/commit/6625c89d70d6df60c8c6207492a7d5a85e2a44a6))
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

## [0.5.20](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.19...api@0.5.20) (2026-07-18)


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

## [0.5.19](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.18...api@0.5.19) (2026-07-13)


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
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.19
    * @liexp/test bumped to 0.5.19

## [0.5.18](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.17...api@0.5.18) (2026-06-11)


### Bug Fixes

* **api:** regenerate media thumbnails on edit ([#3629](https://github.com/lies-exposed/lies.exposed/issues/3629)) ([691ec5b](https://github.com/lies-exposed/lies.exposed/commit/691ec5b6e7c1022bedd8200744dd39a587cce978))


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

## [0.5.17](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.16...api@0.5.17) (2026-05-13)


### Miscellaneous

* **api:** Synchronize monorepo versions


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

## [0.5.16](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.15...api@0.5.16) (2026-05-07)


### Miscellaneous

* **api:** Synchronize monorepo versions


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

## [0.5.15](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.14...api@0.5.15) (2026-04-30)


### Miscellaneous

* **api:** Synchronize monorepo versions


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

## [0.5.14](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.13...api@0.5.14) (2026-04-30)


### Bug Fixes

* **io:** video extra includes image extra ([#3557](https://github.com/lies-exposed/lies.exposed/issues/3557)) ([039cd7f](https://github.com/lies-exposed/lies.exposed/commit/039cd7facf96ee8f1bf35a2edc5cb645b9120ff1))
* replaced outdated react-virtualized with @tanstack/react-virtual ([#3584](https://github.com/lies-exposed/lies.exposed/issues/3584)) ([faea031](https://github.com/lies-exposed/lies.exposed/commit/faea0318d4b18cdffb01404161367042333b4205))
* use .bin/typeorm for robust path resolution in pnpm monorepo ([#3559](https://github.com/lies-exposed/lies.exposed/issues/3559)) ([0ec6233](https://github.com/lies-exposed/lies.exposed/commit/0ec62336107d8ca71cdbaadec2119dc72e0b754c))


### Miscellaneous

* **backend:** augment typings of express-serve-static-core instead express ([#3556](https://github.com/lies-exposed/lies.exposed/issues/3556)) ([a8ca309](https://github.com/lies-exposed/lies.exposed/commit/a8ca309ea829fb39f53a203de798f410636c2761))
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

## [0.5.13](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.12...api@0.5.13) (2026-04-13)


### Bug Fixes

* **agent:** use specific env for api baseUrl and MCP route ([#3506](https://github.com/lies-exposed/lies.exposed/issues/3506)) ([bcdb6bc](https://github.com/lies-exposed/lies.exposed/commit/bcdb6bc3e56e12a4c37ca62e1ad882b8b70f1a11))
* **api:** make description optional in EditLink body schema ([#3447](https://github.com/lies-exposed/lies.exposed/issues/3447)) ([73033f4](https://github.com/lies-exposed/lies.exposed/commit/73033f4f326f27d67fa44d9cadf8d6b1068f3d70))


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

## [0.5.12](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.11...api@0.5.12) (2026-03-20)


### Bug Fixes

* **api:** load existing GroupMember entities before cascade save in editGroup ([#3441](https://github.com/lies-exposed/lies.exposed/issues/3441)) ([20e604f](https://github.com/lies-exposed/lies.exposed/commit/20e604feadd4992371ec5ec92be9bc6d7b266f65))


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

## [0.5.11](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.10...api@0.5.11) (2026-03-18)


### Bug Fixes

* **api:** use getOrUndefined for members in editGroup to prevent cascade nullify ([#3432](https://github.com/lies-exposed/lies.exposed/issues/3432)) ([9ce11ad](https://github.com/lies-exposed/lies.exposed/commit/9ce11ad8d0afae3c63c9a97e173a5b42dfe830f2))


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

## [0.5.10](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.9...api@0.5.10) (2026-03-16)


### Bug Fixes

* integrate Sentry SDK for api, agent, worker, admin and web services ([#3410](https://github.com/lies-exposed/lies.exposed/issues/3410)) ([6d1ac72](https://github.com/lies-exposed/lies.exposed/commit/6d1ac723f5051878a90cb15dea7f3f3108e149db))
* replace ?? with firstNonEmpty() for string fields that may be empty ([#3409](https://github.com/lies-exposed/lies.exposed/issues/3409)) ([4c30f20](https://github.com/lies-exposed/lies.exposed/commit/4c30f20f7a4a227ee13dad6ba5cec0d27c438989))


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

## [0.5.9](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.8...api@0.5.9) (2026-03-15)


### Bug Fixes

* **worker:** cache GitHub repo stats in Redis, serve via API endpoint ([#3406](https://github.com/lies-exposed/lies.exposed/issues/3406)) ([31b9802](https://github.com/lies-exposed/lies.exposed/commit/31b98023fb99967892abfd5da7a5ae0277a6ce3f))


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

## [0.5.8](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.7...api@0.5.8) (2026-03-15)


### Miscellaneous

* **api:** Synchronize monorepo versions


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

## [0.5.7](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.6...api@0.5.7) (2026-03-15)


### Bug Fixes

* **api:** drop old 'body' columns and renamed current 'body2' to 'body' ([#3389](https://github.com/lies-exposed/lies.exposed/issues/3389)) ([9ae4881](https://github.com/lies-exposed/lies.exposed/commit/9ae4881c4ca5fdbc30ac3d77568f59d5c001b1ee))
* **api:** handle undefined fields in edit body ([#3391](https://github.com/lies-exposed/lies.exposed/issues/3391)) ([a33d173](https://github.com/lies-exposed/lies.exposed/commit/a33d1738d88a64027f8de379f1923d675d417f6e))
* **backend:** improve publish date extraction for links ([#3396](https://github.com/lies-exposed/lies.exposed/issues/3396)) ([5c2f81e](https://github.com/lies-exposed/lies.exposed/commit/5c2f81e5ba17f3f219d73a8b77c686166b699b02))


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

## [0.5.6](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.5...api@0.5.6) (2026-03-11)


### Bug Fixes

* **api:** allow service client to create media without a DB user row ([#3361](https://github.com/lies-exposed/lies.exposed/issues/3361)) ([aacb8ec](https://github.com/lies-exposed/lies.exposed/commit/aacb8ece77af25f6afe4cf20afcc03d9088a39cb))
* **api:** prevent unintended null writes in media and link edit flows ([#3368](https://github.com/lies-exposed/lies.exposed/issues/3368)) ([8be31f6](https://github.com/lies-exposed/lies.exposed/commit/8be31f69409fb27e63fcedb37cc51f91a9b308d7))
* **io:** make url optional in EditLink schema ([#3362](https://github.com/lies-exposed/lies.exposed/issues/3362)) ([2fae15a](https://github.com/lies-exposed/lies.exposed/commit/2fae15a6d96945a10ef9654f3bdff5672293339f))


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

## [0.5.5](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.4...api@0.5.5) (2026-03-08)


### Bug Fixes

* **agent:** add story CLI command group with spec tests ([#3351](https://github.com/lies-exposed/lies.exposed/issues/3351)) ([03aae78](https://github.com/lies-exposed/lies.exposed/commit/03aae782b20021988a19384bc0cd609c7e288e56))
* **api:** allow query param array length up to 200 ([#3356](https://github.com/lies-exposed/lies.exposed/issues/3356)) ([7761de3](https://github.com/lies-exposed/lies.exposed/commit/7761de3337bc9beed72ee7e7e31dca3825742a54))


### Miscellaneous

* **api:** drop orphan tables and rename event_v2 to event ([0b53cef](https://github.com/lies-exposed/lies.exposed/commit/0b53cefee01a0183a5783326b4473166f7314fbd)), closes [#3352](https://github.com/lies-exposed/lies.exposed/issues/3352)
* **shared:** remove Project resource from the codebase ([#3348](https://github.com/lies-exposed/lies.exposed/issues/3348)) ([d781ab3](https://github.com/lies-exposed/lies.exposed/commit/d781ab3d239fbb6ff899f17c78cda900788ec3ab))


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

## [0.5.4](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.3...api@0.5.4) (2026-03-07)


### Bug Fixes

* **agent:** provide cli tools to access platform resources ([#3332](https://github.com/lies-exposed/lies.exposed/issues/3332)) ([6ba161f](https://github.com/lies-exposed/lies.exposed/commit/6ba161fcc9dc132fdedc9d3b81a8b3432325dfc6))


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

## [0.5.3](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.2...api@0.5.3) (2026-03-04)


### Miscellaneous

* **api:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.3
    * @liexp/core bumped to 0.5.3
    * @liexp/io bumped to 0.5.3
    * @liexp/shared bumped to 0.5.3
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.3
    * @liexp/test bumped to 0.5.3

## [0.5.2](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.1...api@0.5.2) (2026-03-01)


### Bug Fixes

* **worker:** remove premature UpdateEntitiesFromURL pub/sub and let ai-bot scheduler handle the job ([#3279](https://github.com/lies-exposed/lies.exposed/issues/3279)) ([508e19d](https://github.com/lies-exposed/lies.exposed/commit/508e19dbc35a5cc5c17d870750af44b4571d1c8b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.2
    * @liexp/core bumped to 0.5.2
    * @liexp/io bumped to 0.5.2
    * @liexp/shared bumped to 0.5.2
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.2
    * @liexp/test bumped to 0.5.2

## [0.5.1](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.0...api@0.5.1) (2026-02-28)


### Bug Fixes

* **api:** added migration for new 'openai-update-entities-from-url' queue type ([#3271](https://github.com/lies-exposed/lies.exposed/issues/3271)) ([1bb0265](https://github.com/lies-exposed/lies.exposed/commit/1bb02651981a4b956a8a68ae003b774830ac1537))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.1
    * @liexp/core bumped to 0.5.1
    * @liexp/io bumped to 0.5.1
    * @liexp/shared bumped to 0.5.1
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.1
    * @liexp/test bumped to 0.5.1

## [0.5.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.4...api@0.5.0) (2026-02-28)


### Bug Fixes

* **ai-bot:** link metadata extraction and status filtering for admin  ([#3242](https://github.com/lies-exposed/lies.exposed/issues/3242)) ([8b2ce40](https://github.com/lies-exposed/lies.exposed/commit/8b2ce40aaf32c1c6798f282e49ff8e9e7335e015))
* **api:** add Redis response cache with HTTP Cache-Control headers ([#3241](https://github.com/lies-exposed/lies.exposed/issues/3241)) ([8bc2c0b](https://github.com/lies-exposed/lies.exposed/commit/8bc2c0b3e9a614d264aeb727a2422edad0b5f174))
* **api:** stories validation ([#3270](https://github.com/lies-exposed/lies.exposed/issues/3270)) ([57dc553](https://github.com/lies-exposed/lies.exposed/commit/57dc553ede1a3f120d4dc3824aaf4a4b176f7f71))
* **ui:** add link entity registration from BlockNote editor  ([#3264](https://github.com/lies-exposed/lies.exposed/issues/3264)) ([0c6ec5b](https://github.com/lies-exposed/lies.exposed/commit/0c6ec5b53b35cbd0b24f6883ef18b610702eb5a0))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.5.0
    * @liexp/core bumped to 0.5.0
    * @liexp/io bumped to 0.5.0
    * @liexp/shared bumped to 0.5.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.0
    * @liexp/test bumped to 0.5.0

## [0.4.4](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.3...api@0.4.4) (2026-02-24)


### Bug Fixes

* **admin:** implement sorting for queue resources ([#3234](https://github.com/lies-exposed/lies.exposed/issues/3234)) ([9e2cb6b](https://github.com/lies-exposed/lies.exposed/commit/9e2cb6b264bf8afad3efef7bdc6ee38a25622429))
* web request errors — stats, event payloads, pub/sub, and AI job result handling ([#3228](https://github.com/lies-exposed/lies.exposed/issues/3228)) ([f724796](https://github.com/lies-exposed/lies.exposed/commit/f7247962b33bdd04811fcf23863cbba3320e9caf))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.4.4
    * @liexp/core bumped to 0.4.4
    * @liexp/io bumped to 0.4.4
    * @liexp/shared bumped to 0.4.4
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.4
    * @liexp/test bumped to 0.4.4

## [0.4.3](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.2...api@0.4.3) (2026-02-22)


### Bug Fixes

* **admin:** add queue stats card to dashboard ([#3223](https://github.com/lies-exposed/lies.exposed/issues/3223)) ([d533022](https://github.com/lies-exposed/lies.exposed/commit/d533022076cb1120c8842af589d1a6022e5472d8))
* **backend:** added status to LinkEntity ([#3156](https://github.com/lies-exposed/lies.exposed/issues/3156)) ([71980bf](https://github.com/lies-exposed/lies.exposed/commit/71980bf2e401423c85cb1722e8cff338792b1864))
* io namespace imports ([#3216](https://github.com/lies-exposed/lies.exposed/issues/3216)) ([0efdfc6](https://github.com/lies-exposed/lies.exposed/commit/0efdfc67a6b43d34a874a3b6fda8169d10486948))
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
    * @liexp/test bumped to 0.4.3

## [0.4.2](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.1...api@0.4.2) (2026-02-19)


### Bug Fixes

* **api:** actor and group avatar find tools ([#3213](https://github.com/lies-exposed/lies.exposed/issues/3213)) ([0f87695](https://github.com/lies-exposed/lies.exposed/commit/0f87695676d0beabbc2ed843e2515361b10155a2))
* **api:** actor tools schema 'memberId' and 'nationalities' possibly undefined ([#3209](https://github.com/lies-exposed/lies.exposed/issues/3209)) ([03dd92a](https://github.com/lies-exposed/lies.exposed/commit/03dd92ae28f31a17248feba550ca6365eae68083))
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
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.2
    * @liexp/test bumped to 0.4.2

## [0.4.1](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.0...api@0.4.1) (2026-02-18)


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
    * @liexp/test bumped to 0.4.1

## [0.4.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.3.0...api@0.4.0) (2026-02-15)


### Bug Fixes

* enable CORS credentials for authenticated requests between admin and api services ([#3192](https://github.com/lies-exposed/lies.exposed/issues/3192)) ([b7963d3](https://github.com/lies-exposed/lies.exposed/commit/b7963d3aa546bf2e56c41442134725791fb3af8d))
* mcp tools ([#3188](https://github.com/lies-exposed/lies.exposed/issues/3188)) ([3b9a8ce](https://github.com/lies-exposed/lies.exposed/commit/3b9a8ceefe7ee7510820d039a3fea4de29f58cbd))
* **worker:** wikipedia api ([#3187](https://github.com/lies-exposed/lies.exposed/issues/3187)) ([f463543](https://github.com/lies-exposed/lies.exposed/commit/f463543e9406640d8f04d8acdf17836068263872))


### Miscellaneous

* updated localai models and use GPU Intel v3 image ([#3196](https://github.com/lies-exposed/lies.exposed/issues/3196)) ([46a3dd6](https://github.com/lies-exposed/lies.exposed/commit/46a3dd686187c0f158436bf3fce971179b58dff8))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.4.0
    * @liexp/core bumped to 0.4.0
    * @liexp/io bumped to 0.4.0
    * @liexp/shared bumped to 0.4.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.0
    * @liexp/test bumped to 0.4.0

## [0.3.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.2.5...api@0.3.0) (2026-02-11)


### Features

* create actor relation ([#3167](https://github.com/lies-exposed/lies.exposed/issues/3167)) ([f251e56](https://github.com/lies-exposed/lies.exposed/commit/f251e56a8b360dae003b88601f5bbe03cdf4216e))


### Bug Fixes

* **workspace:** expose current version info ([#3166](https://github.com/lies-exposed/lies.exposed/issues/3166)) ([a2230f7](https://github.com/lies-exposed/lies.exposed/commit/a2230f7c37f90f0ced8dc272ccb861cd749e08bf))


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
    * @liexp/test bumped to 0.3.0

## [0.2.5](https://github.com/lies-exposed/lies.exposed/compare/api@0.2.4...api@0.2.5) (2026-01-30)


### Miscellaneous

* **api:** removed puppeteer and puppeteer-extra deps and dead code ([#3149](https://github.com/lies-exposed/lies.exposed/issues/3149)) ([1a6ddab](https://github.com/lies-exposed/lies.exposed/commit/1a6ddabb6a28d42727b94954035f197b4f3646e5))
* **workspace:** removed fs direct import in flows ([#3150](https://github.com/lies-exposed/lies.exposed/issues/3150)) ([0aa2bcf](https://github.com/lies-exposed/lies.exposed/commit/0aa2bcf479cbce4efe87912e93171b473166d84b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.2.5
    * @liexp/core bumped to 0.2.5
    * @liexp/io bumped to 0.2.5
    * @liexp/shared bumped to 0.2.5
  * devDependencies
    * @liexp/eslint-config bumped to 0.2.5
    * @liexp/test bumped to 0.2.5

## [0.2.4](https://github.com/lies-exposed/lies.exposed/compare/api@0.2.3...api@0.2.4) (2026-01-28)


### Bug Fixes

* **shared:** make merge events helper function only accept NonEmptyArray ([#3134](https://github.com/lies-exposed/lies.exposed/issues/3134)) ([a8ae137](https://github.com/lies-exposed/lies.exposed/commit/a8ae1376345311c25f47b2e14cd9ca69fc11babd))


### Miscellaneous

* **api:** move config folder creation to proper method ([#3146](https://github.com/lies-exposed/lies.exposed/issues/3146)) ([4bd8375](https://github.com/lies-exposed/lies.exposed/commit/4bd8375f6f7a0161a7d4e9b949da7b6fc1ed4de7))
* moved queue implementation from fs to pg ([#3136](https://github.com/lies-exposed/lies.exposed/issues/3136)) ([5d9efc8](https://github.com/lies-exposed/lies.exposed/commit/5d9efc865751e6468b0e883a87005029f4e32802))
* refactor error logic ([#3129](https://github.com/lies-exposed/lies.exposed/issues/3129)) ([d04b8ff](https://github.com/lies-exposed/lies.exposed/commit/d04b8ffddb517d49feae3a22649e988bdc77658e))
* **shared:** merge task utils in fp utils ([#3127](https://github.com/lies-exposed/lies.exposed/issues/3127)) ([dd4f906](https://github.com/lies-exposed/lies.exposed/commit/dd4f90624ef87b5864bfb009cc356f8df683470a))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.12
    * @liexp/core bumped to 0.1.6
    * @liexp/io bumped to 0.2.4
    * @liexp/shared bumped to 0.2.4
  * devDependencies
    * @liexp/test bumped to 0.1.12

## [0.2.3](https://github.com/lies-exposed/lies.exposed/compare/api@0.2.2...api@0.2.3) (2026-01-24)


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
    * @liexp/test bumped to 0.1.11

## [0.2.2](https://github.com/lies-exposed/lies.exposed/compare/api@0.2.1...api@0.2.2) (2026-01-23)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.10
    * @liexp/io bumped to 0.2.2
    * @liexp/shared bumped to 0.2.2
  * devDependencies
    * @liexp/test bumped to 0.1.10

## [0.2.1](https://github.com/lies-exposed/lies.exposed/compare/api@0.2.0...api@0.2.1) (2026-01-21)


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

## [0.2.0](https://github.com/lies-exposed/lies.exposed/compare/api@0.1.7...api@0.2.0) (2026-01-19)


### Features

* added endpoint to merge events ([#3055](https://github.com/lies-exposed/lies.exposed/issues/3055)) ([46da181](https://github.com/lies-exposed/lies.exposed/commit/46da1812e13deae9b8d1736e7c2295372660a43b))


### Bug Fixes

* **api:** endpoints to link actors to events ([#3053](https://github.com/lies-exposed/lies.exposed/issues/3053)) ([78e9925](https://github.com/lies-exposed/lies.exposed/commit/78e9925c90d0fdde7d39a41db96d7a0642e5d135))
* **api:** merge events flow ([#3073](https://github.com/lies-exposed/lies.exposed/issues/3073)) ([03669c1](https://github.com/lies-exposed/lies.exposed/commit/03669c1fea5a2be404b531e00c1713c84fe137a2))


### Miscellaneous

* bump pnpm from 10.28.0 to 10.28.1 ([#3074](https://github.com/lies-exposed/lies.exposed/issues/3074)) ([449492d](https://github.com/lies-exposed/lies.exposed/commit/449492de5d2088b42f5297a52fb2da38fb5cc429))
* **core:** fp module utils ([#3068](https://github.com/lies-exposed/lies.exposed/issues/3068)) ([1937350](https://github.com/lies-exposed/lies.exposed/commit/19373509798471fb3303c05af721479f71fa023b))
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

## [0.1.7](https://github.com/lies-exposed/lies.exposed/compare/api@0.1.6...api@0.1.7) (2026-01-11)


### Bug Fixes

* **agent:** provide searchWebTools in agent service ([#3045](https://github.com/lies-exposed/lies.exposed/issues/3045)) ([1191a71](https://github.com/lies-exposed/lies.exposed/commit/1191a713da3eb66fa59f4ce275fc7f6e88a47693))
* **api:** actors and groups events linking routes ([#3041](https://github.com/lies-exposed/lies.exposed/issues/3041)) ([4d31bcb](https://github.com/lies-exposed/lies.exposed/commit/4d31bcb720288d516fc98de679883a61b79bafea))
* **api:** event hard delete ([#3024](https://github.com/lies-exposed/lies.exposed/issues/3024)) ([c27656f](https://github.com/lies-exposed/lies.exposed/commit/c27656f01331e1bfcbc7c2ffca37960796b54c5d))
* **api:** include relations in listed events when requested via query params ([#3032](https://github.com/lies-exposed/lies.exposed/issues/3032)) ([e9d85a7](https://github.com/lies-exposed/lies.exposed/commit/e9d85a796367ef7410b02ed0039fcdd26710e2fd))


### Miscellaneous

* **deps:** update dev dependencies ([#3036](https://github.com/lies-exposed/lies.exposed/issues/3036)) ([f2a56cc](https://github.com/lies-exposed/lies.exposed/commit/f2a56cc94fc740e7e60868997273d91401545839))
* **workspace:** bump supertest from 7.1.0 to 7.2.2 ([#3027](https://github.com/lies-exposed/lies.exposed/issues/3027)) ([7b7ece9](https://github.com/lies-exposed/lies.exposed/commit/7b7ece9e22aa502a13b44d2c3e5171803b32e0c1))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.7
    * @liexp/core bumped to 0.1.3
    * @liexp/shared bumped to 0.1.7
  * devDependencies
    * @liexp/test bumped to 0.1.7

## [0.1.6](https://github.com/lies-exposed/lies.exposed/compare/api@0.1.5...api@0.1.6) (2026-01-07)


### Bug Fixes

* **ai-bot:** create event from url queue job ([#3015](https://github.com/lies-exposed/lies.exposed/issues/3015)) ([b5bf5f2](https://github.com/lies-exposed/lies.exposed/commit/b5bf5f25761d3326bf1e93d375192eea2858f72b))
* **api:** added missing description to getGroup MCP tool ([#3016](https://github.com/lies-exposed/lies.exposed/issues/3016)) ([42bf2c8](https://github.com/lies-exposed/lies.exposed/commit/42bf2c82e8367a83858882a639c785d8d52bfd51))
* **api:** get event with deleted items for admins ([#3020](https://github.com/lies-exposed/lies.exposed/issues/3020)) ([0d10219](https://github.com/lies-exposed/lies.exposed/commit/0d102194a77d17278b31c44ff4b1fa9445e10390))
* **api:** set timeout to 30s for get metadata client ([#3003](https://github.com/lies-exposed/lies.exposed/issues/3003)) ([21037df](https://github.com/lies-exposed/lies.exposed/commit/21037dffdb4db88b6c48e88f79b5e1083831f803))


### Miscellaneous

* **worker:** proper mocks initialization for e2e tests ([#2998](https://github.com/lies-exposed/lies.exposed/issues/2998)) ([4619599](https://github.com/lies-exposed/lies.exposed/commit/4619599251bb8eca66c3a35ad17d10e0f9c3d2a9))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.6
    * @liexp/shared bumped to 0.1.6
  * devDependencies
    * @liexp/test bumped to 0.1.6

## [0.1.5](https://github.com/lies-exposed/lies.exposed/compare/api@0.1.4...api@0.1.5) (2026-01-05)


### Bug Fixes

* **backend:** handle space TLS connection via env variable ([#2986](https://github.com/lies-exposed/lies.exposed/issues/2986)) ([ccfa27e](https://github.com/lies-exposed/lies.exposed/commit/ccfa27ed47281a7d7975c0d0506d342f3ba2468b))


### Miscellaneous

* **api:** solved typecheck errors in test files ([#2991](https://github.com/lies-exposed/lies.exposed/issues/2991)) ([1bbc8e2](https://github.com/lies-exposed/lies.exposed/commit/1bbc8e2bc031d857eec2c13b340c9a4ce9493116))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.5
    * @liexp/shared bumped to 0.1.5
  * devDependencies
    * @liexp/test bumped to 0.1.5

## [0.1.4](https://github.com/lies-exposed/lies.exposed/compare/api@0.1.3...api@0.1.4) (2026-01-05)


### Bug Fixes

* **admin:** filter links by events count ([#2978](https://github.com/lies-exposed/lies.exposed/issues/2978)) ([2baee88](https://github.com/lies-exposed/lies.exposed/commit/2baee882c054639ecc76437aaf7fd9589d6fa43a))
* **api:** added endpoint to merge actors ([#2984](https://github.com/lies-exposed/lies.exposed/issues/2984)) ([459df12](https://github.com/lies-exposed/lies.exposed/commit/459df124dbb2c7d73c3eb1e5418d00d11bfa6352))
* **api:** added tools to find and get nation entities ([#2983](https://github.com/lies-exposed/lies.exposed/issues/2983)) ([3e6de57](https://github.com/lies-exposed/lies.exposed/commit/3e6de57e4f0456a4892fc9facc010989540ecf81))


### Miscellaneous

* **workspace:** disabled watch as default for running tests ([#2982](https://github.com/lies-exposed/lies.exposed/issues/2982)) ([abc2ea9](https://github.com/lies-exposed/lies.exposed/commit/abc2ea983764205742b91dfffaa5f404ad138e81))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.4
    * @liexp/shared bumped to 0.1.4
  * devDependencies
    * @liexp/test bumped to 0.1.4

## [0.1.3](https://github.com/lies-exposed/lies.exposed/compare/api@0.1.2...api@0.1.3) (2026-01-03)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.3
    * @liexp/core bumped to 0.1.2
    * @liexp/shared bumped to 0.1.3
  * devDependencies
    * @liexp/test bumped to 0.1.3

## [0.1.2](https://github.com/lies-exposed/lies.exposed/compare/api@0.1.1...api@0.1.2) (2026-01-01)


### Miscellaneous

* **deps:** bump typeorm from 0.3.27 to 0.3.28 ([#2937](https://github.com/lies-exposed/lies.exposed/issues/2937)) ([d4fb0d8](https://github.com/lies-exposed/lies.exposed/commit/d4fb0d80a1222e8c25942fac4e229b57bfa00576))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.2
    * @liexp/shared bumped to 0.1.2
  * devDependencies
    * @liexp/test bumped to 0.1.2

## [0.1.1](https://github.com/lies-exposed/lies.exposed/compare/api@0.1.0...api@0.1.1) (2025-12-30)


### Miscellaneous

* **workspace:** bump the vite group across 8 directories with 2 updates ([#2894](https://github.com/lies-exposed/lies.exposed/issues/2894)) ([9b335af](https://github.com/lies-exposed/lies.exposed/commit/9b335afd53d543e8225464c7cb93d62986bb8b9b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.1
    * @liexp/core bumped to 0.1.1
    * @liexp/shared bumped to 0.1.1
  * devDependencies
    * @liexp/test bumped to 0.1.1
