# Changelog

## [0.12.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.11.0...@liexp/ui@0.12.0) (2027-01-02)


### Features

* **chat:** list every tool the agent has available ([#4401](https://github.com/lies-exposed/lies.exposed/issues/4401)) ([345747a](https://github.com/lies-exposed/lies.exposed/commit/345747a71de1daa080a58fafedd79f1efed0601d))
* phase 6 — stories and collections pages (HOM-2101) ([#4385](https://github.com/lies-exposed/lies.exposed/issues/4385)) ([b7e4efd](https://github.com/lies-exposed/lies.exposed/commit/b7e4efd1067db345a06e27271882d5579b9ca1f4))
* **ui:** home foundations — DS token convergence, light variant, header heights, data states (HOM-2000 phase 1) ([#4377](https://github.com/lies-exposed/lies.exposed/issues/4377)) ([319befe](https://github.com/lies-exposed/lies.exposed/commit/319befeb77e8fd0ffeadcc0db90f8daffc684004))
* **ui:** phase 3 actor and group detail pages on SplitPageTemplate ([#4379](https://github.com/lies-exposed/lies.exposed/issues/4379)) ([38c3a60](https://github.com/lies-exposed/lies.exposed/commit/38c3a60adea765538ef566293ae5bf04e98eeea5))
* **ui:** phase 4 browse-list pages for actors, groups, keywords, areas ([#4381](https://github.com/lies-exposed/lies.exposed/issues/4381)) ([94abe06](https://github.com/lies-exposed/lies.exposed/commit/94abe06ccec00f28a55686cb6be175a4a9980604))
* **ui:** phase 5 sources — media and links browse and detail pages ([#4383](https://github.com/lies-exposed/lies.exposed/issues/4383)) ([4f5fdbf](https://github.com/lies-exposed/lies.exposed/commit/4f5fdbf18085515e23e0dfc0ed212fe8ae7f1932))
* **ui:** phase 8 wrap-up — semantic event card links, accessible EventsTabs, Penpot alignment spec ([#4400](https://github.com/lies-exposed/lies.exposed/issues/4400)) ([301369c](https://github.com/lies-exposed/lies.exposed/commit/301369c98f4e79dd254042244d6cfa9a71f024f7))
* **web:** phase 2 (Events) — events explorer + event detail redesign ([#4378](https://github.com/lies-exposed/lies.exposed/issues/4378)) ([d95f38c](https://github.com/lies-exposed/lies.exposed/commit/d95f38cf6360f595bcbb178a425d99aaf39c36a9))
* **web:** phase 7 signed-in screens (HOM-2103) ([#4386](https://github.com/lies-exposed/lies.exposed/issues/4386)) ([361decd](https://github.com/lies-exposed/lies.exposed/commit/361decd827e909e7d73b5212afa8ff7bd4447c99))


### Bug Fixes

* **ui:** normalize BlockNote initialContent block shapes ([#4367](https://github.com/lies-exposed/lies.exposed/issues/4367)) ([5b8928e](https://github.com/lies-exposed/lies.exposed/commit/5b8928e6002efdbfe4ead7f1c84295e5b54e86b1))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.12.0
    * @liexp/io bumped to 0.12.0
    * @liexp/shared bumped to 0.12.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.12.0

## [0.11.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.10.0...@liexp/ui@0.11.0) (2026-12-22)


### Features

* **admin,ui:** use the shared ChatUI for the AG-UI chat ([#4323](https://github.com/lies-exposed/lies.exposed/issues/4323)) ([77cec66](https://github.com/lies-exposed/lies.exposed/commit/77cec664f8da198a09ba2779ca6104a8c3edd061))
* **chat:** admin chat management UI — panel geometry, floating button, a11y ([#4331](https://github.com/lies-exposed/lies.exposed/issues/4331)) ([36615b3](https://github.com/lies-exposed/lies.exposed/commit/36615b39b7d01d7faa514c553f65ef20194ee500))
* **home:** design tokens → MUI theme + CSS variables (HOM-1958) ([#4343](https://github.com/lies-exposed/lies.exposed/issues/4343)) ([3bd6383](https://github.com/lies-exposed/lies.exposed/commit/3bd6383057a672854ee7eafea173bfebc67d9402))
* **home:** home shell components — SiteHeader + HomeFooter (HOM-1959) ([#4344](https://github.com/lies-exposed/lies.exposed/issues/4344)) ([8f3b520](https://github.com/lies-exposed/lies.exposed/commit/8f3b520c9db37d8d4ba5577750bc6b9935476100))
* **home:** implement lies.exposed home page design (HOM-1957) ([#4342](https://github.com/lies-exposed/lies.exposed/issues/4342)) ([169f1f7](https://github.com/lies-exposed/lies.exposed/commit/169f1f7590548ddeff403de22d9950f7268812e2))
* **home:** wire homepage content sections to live data and fix dead links ([#4345](https://github.com/lies-exposed/lies.exposed/issues/4345)) ([313dc74](https://github.com/lies-exposed/lies.exposed/commit/313dc74504037dc5d64f0996c640a9c5fc0419f2))
* **ui:** responsive admin chat conversation UI (HOM-1929) ([#4329](https://github.com/lies-exposed/lies.exposed/issues/4329)) ([0bc5343](https://github.com/lies-exposed/lies.exposed/commit/0bc534373ceb874756d7267c5ffc06965e61c908))


### Bug Fixes

* **api:** hide draft stories from public reads ([#4359](https://github.com/lies-exposed/lies.exposed/issues/4359)) ([d1eb938](https://github.com/lies-exposed/lies.exposed/commit/d1eb9383477341dea78868669e9d4bbf8c6d62b2))
* **ui:** send status from the link create form (HOM-1934) ([#4333](https://github.com/lies-exposed/lies.exposed/issues/4333)) ([374754d](https://github.com/lies-exposed/lies.exposed/commit/374754de3ba4c079434f59251fc74a805751706f))
* **ui:** show excerpt/body editors on the actor create form (HOM-1932) ([#4332](https://github.com/lies-exposed/lies.exposed/issues/4332)) ([56bdd18](https://github.com/lies-exposed/lies.exposed/commit/56bdd185cac4fe560534c8edc179babf873da742))
* **web:** restore header on home, fix tablet header cut-off and /project page ([#4360](https://github.com/lies-exposed/lies.exposed/issues/4360)) ([201f0c8](https://github.com/lies-exposed/lies.exposed/commit/201f0c8747b633255772ba60dd9b914100f40823))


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

## [0.10.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.9.0...@liexp/ui@0.10.0) (2026-12-11)


### Features

* **admin,ui:** single AI Enrich Event button with JSON result review ([#4225](https://github.com/lies-exposed/lies.exposed/issues/4225)) ([e1c66dc](https://github.com/lies-exposed/lies.exposed/commit/e1c66dcf586db9618bce3d32170289c4ffd132a5))
* **admin:** AI Enrich button for links, actors, groups and media ([#4231](https://github.com/lies-exposed/lies.exposed/issues/4231)) ([dba615d](https://github.com/lies-exposed/lies.exposed/commit/dba615d50f6f68256a421e39deb08846fd1e70a0))
* **agent,admin:** link chat conversations to platform records ([#4249](https://github.com/lies-exposed/lies.exposed/issues/4249)) ([c7a300f](https://github.com/lies-exposed/lies.exposed/commit/c7a300f56013e893eae8812cbf6ae75ecc983e48))
* **api:** GET /networks/temporal endpoint (HOM-1802) ([#4278](https://github.com/lies-exposed/lies.exposed/issues/4278)) ([dc2a5a4](https://github.com/lies-exposed/lies.exposed/commit/dc2a5a48ec6fcefdfa13fc359390203ed81e2978))
* **chat:** list only localai-gateway aliases in model picker and refresh it ([#4266](https://github.com/lies-exposed/lies.exposed/issues/4266)) ([c0e4c7c](https://github.com/lies-exposed/lies.exposed/commit/c0e4c7cef47b5d83c0043f1387e258a350c228cb))
* **ui:** storyline (swimlane) view replacing the xyflow events flow graph (HOM-1804) ([#4287](https://github.com/lies-exposed/lies.exposed/issues/4287)) ([9dc37ef](https://github.com/lies-exposed/lies.exposed/commit/9dc37ef8e87b5e81024ca14cac3459f06587f23b))
* **ui:** time scrubbed force network with playback (HOM-1847) ([#4288](https://github.com/lies-exposed/lies.exposed/issues/4288)) ([23e0d70](https://github.com/lies-exposed/lies.exposed/commit/23e0d70a58b84241f7822079cb2fc169c04644bf))


### Bug Fixes

* **admin:** keep chat panel under app bar and always show history button ([#4248](https://github.com/lies-exposed/lies.exposed/issues/4248)) ([e6e4dce](https://github.com/lies-exposed/lies.exposed/commit/e6e4dce6e6100d289b50aaf48d418141f67c6178))
* **ui:** anchor inline chat panel below app bar with definite height ([#4254](https://github.com/lies-exposed/lies.exposed/issues/4254)) ([eb35ce7](https://github.com/lies-exposed/lies.exposed/commit/eb35ce755c9dcca71978350d7987973078cb356e))
* **ui:** give xyflow edges unique ids in EventsFlowGraph ([#4263](https://github.com/lies-exposed/lies.exposed/issues/4263)) ([8a1d080](https://github.com/lies-exposed/lies.exposed/commit/8a1d0805b8e6f29f26c6f5c897cf8a70146143e8))
* **ui:** replace broken thumbnail picker modal with a MUI dialog ([#4253](https://github.com/lies-exposed/lies.exposed/issues/4253)) ([8d801be](https://github.com/lies-exposed/lies.exposed/commit/8d801be1f3d17a2695a8c6dced61d16141fb9ab4))
* **ui:** show the editor in BlockNoteInput for empty values ([#4228](https://github.com/lies-exposed/lies.exposed/issues/4228)) ([9129540](https://github.com/lies-exposed/lies.exposed/commit/912954042241110139c9d840ffdfd2dafb1ef483))


### Miscellaneous

* **ui:** import named clsx ([#4196](https://github.com/lies-exposed/lies.exposed/issues/4196)) ([e61d49a](https://github.com/lies-exposed/lies.exposed/commit/e61d49a453df7889fe7b160e1acf42f46dc71370))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.10.0
    * @liexp/io bumped to 0.10.0
    * @liexp/shared bumped to 0.10.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.10.0

## [0.9.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.8.0...@liexp/ui@0.9.0) (2026-11-23)


### Features

* **admin:** add chat history UI ([#4189](https://github.com/lies-exposed/lies.exposed/issues/4189)) ([eb4ada7](https://github.com/lies-exposed/lies.exposed/commit/eb4ada70bf632de8ed9c04a4a6dd6530b1079d6e))
* **admin:** add chat toggle button to CustomAppBar ([#4093](https://github.com/lies-exposed/lies.exposed/issues/4093)) ([5009425](https://github.com/lies-exposed/lies.exposed/commit/5009425f496428111e58cc534188dff0c7672f4a))
* **agent:** use API MCP tools, drop liexp_cli; chat UI sticky scroll + regenerate ([#4154](https://github.com/lies-exposed/lies.exposed/issues/4154)) ([f2e81dd](https://github.com/lies-exposed/lies.exposed/commit/f2e81dd4a9a704cd59412adfd8a954463fce76e1))
* **react:** migrate monorepo to React 19 ([#4183](https://github.com/lies-exposed/lies.exposed/issues/4183)) ([b00e204](https://github.com/lies-exposed/lies.exposed/commit/b00e2042d4215efb07872a444754cb14764fa711))
* **ui,admin:** add panel mode to AdminChat and ChatUI ([#4094](https://github.com/lies-exposed/lies.exposed/issues/4094)) ([85eb7e9](https://github.com/lies-exposed/lies.exposed/commit/85eb7e9ac0673d2aa698eaf88c41e65500348645))
* **ui:** replace any casts with proper d3 types in graph components ([#4024](https://github.com/lies-exposed/lies.exposed/issues/4024)) ([f5113ad](https://github.com/lies-exposed/lies.exposed/commit/f5113ad8ac464821c66b9774646db018b22c9698))


### Bug Fixes

* **core,admin,web,worker,ai-bot:** replace any with specific types across 22 files ([#4033](https://github.com/lies-exposed/lies.exposed/issues/4033)) ([fa982da](https://github.com/lies-exposed/lies.exposed/commit/fa982da449f43e23eead3f1d6494b79c748516de))
* **ui,agent:** stop sending undefined network type/id and double-encoded member arrays (HOM-1598) ([#4194](https://github.com/lies-exposed/lies.exposed/issues/4194)) ([d34d3d4](https://github.com/lies-exposed/lies.exposed/commit/d34d3d484ca5546d0dec9b1ef2456a40c777ae0e))
* **ui:** add eslint-disable comments for BlockNote plugin any casts ([#4072](https://github.com/lies-exposed/lies.exposed/issues/4072)) ([09e0d5b](https://github.com/lies-exposed/lies.exposed/commit/09e0d5bc7a8a1a99f53e6b334306faed6f46131a))
* **ui:** remove any casts from BlockNote plugin layer (HOM-1541) ([#4162](https://github.com/lies-exposed/lies.exposed/issues/4162)) ([1a48da7](https://github.com/lies-exposed/lies.exposed/commit/1a48da77fa6c6fb1827c05e36f3d3c48d4e462e3))
* **ui:** remove any casts from container components ([#4067](https://github.com/lies-exposed/lies.exposed/issues/4067)) ([e21154a](https://github.com/lies-exposed/lies.exposed/commit/e21154aa947a5dbf50cb826bc820d83c4c747af0))
* **ui:** remove any casts in events/admin/Graph components A (HOM-1513) ([#4140](https://github.com/lies-exposed/lies.exposed/issues/4140)) ([27164cf](https://github.com/lies-exposed/lies.exposed/commit/27164cf260b765166ec0ca84054cc4d7da7422b4))
* **ui:** remove remaining any casts in UI containers ([#4061](https://github.com/lies-exposed/lies.exposed/issues/4061)) ([7b24412](https://github.com/lies-exposed/lies.exposed/commit/7b24412c0eb5836dbcbd6409a1e321dbbad1f72d))
* **ui:** replace any casts in Chat components ([#4099](https://github.com/lies-exposed/lies.exposed/issues/4099)) ([98229d2](https://github.com/lies-exposed/lies.exposed/commit/98229d2bc4b1e85c0a1c1b1a21f9f38c5e308e77))
* **ui:** replace any casts in Common components with proper types ([#4100](https://github.com/lies-exposed/lies.exposed/issues/4100)) ([c938fce](https://github.com/lies-exposed/lies.exposed/commit/c938fceb376a0e40fed53eac22eca5946527a8c8))
* **ui:** replace any casts in graph components with proper types ([#4098](https://github.com/lies-exposed/lies.exposed/issues/4098)) ([fbb2417](https://github.com/lies-exposed/lies.exposed/commit/fbb2417a6333aa5e12be5a54e796542fed989643))
* **ui:** replace any casts in WealthDistributionGraph and HeaderMenu types ([#4101](https://github.com/lies-exposed/lies.exposed/issues/4101)) ([d8a19b1](https://github.com/lies-exposed/lies.exposed/commit/d8a19b1d52056ce8f44fb96a5e58f74ed8a844a0))
* **ui:** replace any casts with proper types in containers, utils, templates, theme ([#4075](https://github.com/lies-exposed/lies.exposed/issues/4075)) ([6f34fae](https://github.com/lies-exposed/lies.exposed/commit/6f34fae83e900b9fb81e0c559e231bb8c2a49bf0))
* **ui:** resolve ScientificStudy url to a Link id in transformEvent ([#4090](https://github.com/lies-exposed/lies.exposed/issues/4090)) ([85476a6](https://github.com/lies-exposed/lies.exposed/commit/85476a65512edc8890791448f0e001695db01c0b))
* **ui:** restore @liexp/ui build ([#4039](https://github.com/lies-exposed/lies.exposed/issues/4039)) ([4e94193](https://github.com/lies-exposed/lies.exposed/commit/4e94193d49cb7e1ab01d6e5ac49c4b5b7a749aa3))
* **ui:** send null instead of empty body in transformEvent ([#4089](https://github.com/lies-exposed/lies.exposed/issues/4089)) ([6214333](https://github.com/lies-exposed/lies.exposed/commit/6214333c88a95fe48186febd8310d7369c6867b1))
* **ui:** type admin button casts (HOM-1574 WS67) ([#4177](https://github.com/lies-exposed/lies.exposed/issues/4177)) ([c4814a1](https://github.com/lies-exposed/lies.exposed/commit/c4814a1ab7fe9295f46833a8f4d8d81b5f029cb5))
* **ui:** type admin media & form spec casts (HOM-1575 WS68) ([#4179](https://github.com/lies-exposed/lies.exposed/issues/4179)) ([0966424](https://github.com/lies-exposed/lies.exposed/commit/09664248441a0cd52f7068974f5eff26e7a290d6))
* **ui:** type admin previews & social casts (HOM-1576 WS69) ([#4181](https://github.com/lies-exposed/lies.exposed/issues/4181)) ([e853d7c](https://github.com/lies-exposed/lies.exposed/commit/e853d7c56423b00e6539215de736b4acc040a1d8))
* **ui:** type admin/events component props (WS51) ([#4164](https://github.com/lies-exposed/lies.exposed/issues/4164)) ([1a4ccc3](https://github.com/lies-exposed/lies.exposed/commit/1a4ccc3a7ccb709b6fcf1443082d7a014a20cb57))
* **ui:** type BlockNote plugins, editor, and admin media components ([#4030](https://github.com/lies-exposed/lies.exposed/issues/4030)) ([1ff105c](https://github.com/lies-exposed/lies.exposed/commit/1ff105ceee06c5f51aceb436953cb13a43db1b96))
* **ui:** type Common components casts A (HOM-1573 WS66) ([#4176](https://github.com/lies-exposed/lies.exposed/issues/4176)) ([6ca1886](https://github.com/lies-exposed/lies.exposed/commit/6ca18865089354606db396d97b9944f4b71133fd))
* **ui:** type EventList items & cards casts (HOM-1571 WS64) ([#4174](https://github.com/lies-exposed/lies.exposed/issues/4174)) ([56c0d58](https://github.com/lies-exposed/lies.exposed/commit/56c0d58a754e89eb3c0a5ec504f88a263fe562ee))
* **ui:** type Graph/D3 long tail A (HOM-1540) ([#4153](https://github.com/lies-exposed/lies.exposed/issues/4153)) ([ac1d755](https://github.com/lies-exposed/lies.exposed/commit/ac1d7559f2ade853fb12b8adc37bedba2d05fc8c))
* **ui:** type list containers & query casts (HOM-1570 WS63) ([#4173](https://github.com/lies-exposed/lies.exposed/issues/4173)) ([3a5eaa4](https://github.com/lies-exposed/lies.exposed/commit/3a5eaa4fb98ede35dff33b686076bd2909db2651))
* **ui:** type misc list & common component any casts (HOM-1572 WS65) ([#4175](https://github.com/lies-exposed/lies.exposed/issues/4175)) ([e1fae0f](https://github.com/lies-exposed/lies.exposed/commit/e1fae0fc16d71e404f208382f495926722bb7483))
* **ui:** type SEO/navigation/graph tail casts (HOM-1579 WS72) ([#4187](https://github.com/lies-exposed/lies.exposed/issues/4187)) ([65225d1](https://github.com/lies-exposed/lies.exposed/commit/65225d1a45941287ca542a4f4eb579bd60ac7d6c))
* **worker:** send User-Agent on media fetch and add admin button feedback ([#4188](https://github.com/lies-exposed/lies.exposed/issues/4188)) ([835723e](https://github.com/lies-exposed/lies.exposed/commit/835723ebe94549423ab68b3d30476648a17b300f))


### Miscellaneous

* addressed errors reported by 'pnpm peers check' ([#4166](https://github.com/lies-exposed/lies.exposed/issues/4166)) ([b97fc8e](https://github.com/lies-exposed/lies.exposed/commit/b97fc8eb1529d79602c6e376ccdfcf40fc4d5153))
* enable vitest fsModuleCache and tune isolation ([#4006](https://github.com/lies-exposed/lies.exposed/issues/4006)) ([06cada1](https://github.com/lies-exposed/lies.exposed/commit/06cada1a3c0e5eaa979e00776e8a967812f604b8))
* **eslint-config:** enable no-explicit-any as error (no suppressions) ([#4165](https://github.com/lies-exposed/lies.exposed/issues/4165)) ([20106a5](https://github.com/lies-exposed/lies.exposed/commit/20106a5c946e2745f1089e9510a4cc1e06dc877e))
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

## [0.8.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.7.0...@liexp/ui@0.8.0) (2026-11-07)


### Bug Fixes

* **ai-bot:** make AI queue jobs reliable and stop corrupting entities ([#3987](https://github.com/lies-exposed/lies.exposed/issues/3987)) ([271e036](https://github.com/lies-exposed/lies.exposed/commit/271e036296e24dc35aefc0d732a0f45a24279cd8))


### Miscellaneous

* bump pnpm 12 ([#3981](https://github.com/lies-exposed/lies.exposed/issues/3981)) ([4eb0322](https://github.com/lies-exposed/lies.exposed/commit/4eb0322b7081ee4620ba42ac1217c15cd75ed019))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.8.0
    * @liexp/io bumped to 0.8.0
    * @liexp/shared bumped to 0.8.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.8.0

## [0.7.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.6.1...@liexp/ui@0.7.0) (2026-10-28)


### Bug Fixes

* **ui:** guard BlockNoteInput against null field values ([#3957](https://github.com/lies-exposed/lies.exposed/issues/3957)) ([f2a64ca](https://github.com/lies-exposed/lies.exposed/commit/f2a64ca5ca8ed3f89dc7146a9dd98cd4576e28fb))
* **ui:** guard BlockNoteInput render and add key to prevent TypeError ([#3919](https://github.com/lies-exposed/lies.exposed/issues/3919)) ([4d42ee9](https://github.com/lies-exposed/lies.exposed/commit/4d42ee970563097ab526f61225295801a84dd3e9))
* **web:** pin Mantine 8 for React 18 and report boundary errors to Sentry ([#3933](https://github.com/lies-exposed/lies.exposed/issues/3933)) ([fdfa65d](https://github.com/lies-exposed/lies.exposed/commit/fdfa65d67bca8a512d30274e525836687349ed66))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.7.0
    * @liexp/io bumped to 0.7.0
    * @liexp/shared bumped to 0.7.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.7.0

## [0.6.1](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.6.0...@liexp/ui@0.6.1) (2026-09-23)


### Miscellaneous

* **@liexp/ui:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.6.1
    * @liexp/io bumped to 0.6.1
    * @liexp/shared bumped to 0.6.1
  * devDependencies
    * @liexp/eslint-config bumped to 0.6.1

## [0.6.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.22...@liexp/ui@0.6.0) (2026-09-12)


### Features

* **admin:** localStorage autosave for story edit/create forms ([#3864](https://github.com/lies-exposed/lies.exposed/issues/3864)) ([de1e392](https://github.com/lies-exposed/lies.exposed/commit/de1e39297fa262d0d756dfe95c491b9775af9a22))
* **typeorm:** migrate TypeORM from v0.3 to v1 ([#3847](https://github.com/lies-exposed/lies.exposed/issues/3847)) ([06b671f](https://github.com/lies-exposed/lies.exposed/commit/06b671f842a53b7724b0b0d076c9cc29e8118cd3))


### Miscellaneous

* bump dev deps ([#3846](https://github.com/lies-exposed/lies.exposed/issues/3846)) ([a7b97b4](https://github.com/lies-exposed/lies.exposed/commit/a7b97b4de74bd9a220f1e512d6e9e7e28f8e070c))
* migrate pnpm to v11 and drop corepack ([#3859](https://github.com/lies-exposed/lies.exposed/issues/3859)) ([70b2ba3](https://github.com/lies-exposed/lies.exposed/commit/70b2ba30933f5aba2cb75c2d4cd935deb30e07cb))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.6.0
    * @liexp/io bumped to 0.6.0
    * @liexp/shared bumped to 0.6.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.6.0

## [0.5.22](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.21...@liexp/ui@0.5.22) (2026-08-04)


### Miscellaneous

* **@liexp/ui:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.22
    * @liexp/io bumped to 0.5.22
    * @liexp/shared bumped to 0.5.22
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.22

## [0.5.21](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.20...@liexp/ui@0.5.21) (2026-08-01)


### Bug Fixes

* **ci:** pin checkout ref to PR head SHA on pull_request_target ([#3768](https://github.com/lies-exposed/lies.exposed/issues/3768)) ([672a501](https://github.com/lies-exposed/lies.exposed/commit/672a501ff0408e440602b4b189dfc46e6e91b4a3))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.21
    * @liexp/io bumped to 0.5.21
    * @liexp/shared bumped to 0.5.21
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.21

## [0.5.20](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.19...@liexp/ui@0.5.20) (2026-07-18)


### Miscellaneous

* **deps:** revert MUI v9 bump that broke the build ([#3749](https://github.com/lies-exposed/lies.exposed/issues/3749)) ([ae0d7ca](https://github.com/lies-exposed/lies.exposed/commit/ae0d7ca372c2c24e8e637b6ca399ed0f5a61f59d))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.20
    * @liexp/io bumped to 0.5.20
    * @liexp/shared bumped to 0.5.20
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.20

## [0.5.19](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.18...@liexp/ui@0.5.19) (2026-07-13)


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

## [0.5.18](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.17...@liexp/ui@0.5.18) (2026-06-11)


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

## [0.5.17](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.16...@liexp/ui@0.5.17) (2026-05-13)


### Miscellaneous

* **@liexp/ui:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.17
    * @liexp/io bumped to 0.5.17
    * @liexp/shared bumped to 0.5.17
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.17

## [0.5.16](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.15...@liexp/ui@0.5.16) (2026-05-07)


### Bug Fixes

* **ui:** handle SlickSlider default import ([#3605](https://github.com/lies-exposed/lies.exposed/issues/3605)) ([d8da8f7](https://github.com/lies-exposed/lies.exposed/commit/d8da8f7ea01dd6d54b6bf2c4e9a695964490e5f3))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.16
    * @liexp/io bumped to 0.5.16
    * @liexp/shared bumped to 0.5.16
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.16

## [0.5.15](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.14...@liexp/ui@0.5.15) (2026-04-30)


### Miscellaneous

* **@liexp/ui:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.15
    * @liexp/io bumped to 0.5.15
    * @liexp/shared bumped to 0.5.15
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.15

## [0.5.14](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.13...@liexp/ui@0.5.14) (2026-04-30)


### Bug Fixes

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
    * @liexp/shared bumped to 0.5.14
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.14

## [0.5.13](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.12...@liexp/ui@0.5.13) (2026-04-13)


### Bug Fixes

* **admin:** chat compact conversation and settings from local storage ([#3469](https://github.com/lies-exposed/lies.exposed/issues/3469)) ([2a44f04](https://github.com/lies-exposed/lies.exposed/commit/2a44f0480a11e3893824f2214f2fa7d7356343a7))
* **admin:** show token usages and conversation history for AI chat ([#3509](https://github.com/lies-exposed/lies.exposed/issues/3509)) ([ce16dd0](https://github.com/lies-exposed/lies.exposed/commit/ce16dd0e963bc2bc9577affb66a9d796ad326a62))
* **agent:** tool call parsing ([#3513](https://github.com/lies-exposed/lies.exposed/issues/3513)) ([9737d4e](https://github.com/lies-exposed/lies.exposed/commit/9737d4ee6fc5e5020f81bc2a1e24f79e8725b0dd))
* **ui:** use flowGraph data in keyword, actor and group template ([#3467](https://github.com/lies-exposed/lies.exposed/issues/3467)) ([7d60f12](https://github.com/lies-exposed/lies.exposed/commit/7d60f127a8406420ea01461f5400c3a7a169539a))


### Miscellaneous

* replace vite-tsconfig-paths plugin and remove esbuild conflicts ([#3477](https://github.com/lies-exposed/lies.exposed/issues/3477)) ([de439af](https://github.com/lies-exposed/lies.exposed/commit/de439afc1b62eda0c7bbc0d32612ff07d0c44490))
* **test:** switch unit tests to vmForks pool with groupOrder fixes ([#3505](https://github.com/lies-exposed/lies.exposed/issues/3505)) ([30709af](https://github.com/lies-exposed/lies.exposed/commit/30709af89801c36ebb004209511101c7f10a7fa4))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.13
    * @liexp/io bumped to 0.5.13
    * @liexp/shared bumped to 0.5.13
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.13

## [0.5.12](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.11...@liexp/ui@0.5.12) (2026-03-20)


### Bug Fixes

* **ui:** add required validation to MediaInput location and type fields ([#3444](https://github.com/lies-exposed/lies.exposed/issues/3444)) ([a9caf0d](https://github.com/lies-exposed/lies.exposed/commit/a9caf0d334bd392bc63dc8d564a029f7c3b2b783))
* **ui:** use text field instead of url for image media NLP extraction ([#3445](https://github.com/lies-exposed/lies.exposed/issues/3445)) ([92f4eaa](https://github.com/lies-exposed/lies.exposed/commit/92f4eaa065293c1acee211e28cdaea20547062eb))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.12
    * @liexp/io bumped to 0.5.12
    * @liexp/shared bumped to 0.5.12
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.12

## [0.5.11](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.10...@liexp/ui@0.5.11) (2026-03-18)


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

## [0.5.10](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.9...@liexp/ui@0.5.10) (2026-03-16)


### Bug Fixes

* **workspace:** fix version display showing empty in prod builds ([#3407](https://github.com/lies-exposed/lies.exposed/issues/3407)) ([e1ea157](https://github.com/lies-exposed/lies.exposed/commit/e1ea15781d07add291db158688b1c8cb0b09eaaa))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.10
    * @liexp/io bumped to 0.5.10
    * @liexp/shared bumped to 0.5.10
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.10

## [0.5.9](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.8...@liexp/ui@0.5.9) (2026-03-15)


### Bug Fixes

* **worker:** cache GitHub repo stats in Redis, serve via API endpoint ([#3406](https://github.com/lies-exposed/lies.exposed/issues/3406)) ([31b9802](https://github.com/lies-exposed/lies.exposed/commit/31b98023fb99967892abfd5da7a5ae0277a6ce3f))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.9
    * @liexp/io bumped to 0.5.9
    * @liexp/shared bumped to 0.5.9
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.9

## [0.5.8](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.7...@liexp/ui@0.5.8) (2026-03-15)


### Miscellaneous

* **@liexp/ui:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.8
    * @liexp/io bumped to 0.5.8
    * @liexp/shared bumped to 0.5.8
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.8

## [0.5.7](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.6...@liexp/ui@0.5.7) (2026-03-15)


### Bug Fixes

* **agent:** partial cli edit body ([#3392](https://github.com/lies-exposed/lies.exposed/issues/3392)) ([12efac3](https://github.com/lies-exposed/lies.exposed/commit/12efac3dac9c2dac94ae27b8ec823aa9adca0ef6))
* **api:** drop old 'body' columns and renamed current 'body2' to 'body' ([#3389](https://github.com/lies-exposed/lies.exposed/issues/3389)) ([9ae4881](https://github.com/lies-exposed/lies.exposed/commit/9ae4881c4ca5fdbc30ac3d77568f59d5c001b1ee))
* **io:** handle ISO date strings in jsonb data for validateEither ([#3394](https://github.com/lies-exposed/lies.exposed/issues/3394)) ([b144fe8](https://github.com/lies-exposed/lies.exposed/commit/b144fe840e464f1ac34cc53be6cd93498d9f0814))


### Miscellaneous

* **admin:** added spec tests ([#3358](https://github.com/lies-exposed/lies.exposed/issues/3358)) ([6d7d0dd](https://github.com/lies-exposed/lies.exposed/commit/6d7d0ddcec527046a077b30f8aa5a58f3ee8a5e9))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.7
    * @liexp/io bumped to 0.5.7
    * @liexp/shared bumped to 0.5.7
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.7

## [0.5.6](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.5...@liexp/ui@0.5.6) (2026-03-11)


### Miscellaneous

* **@liexp/ui:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.6
    * @liexp/io bumped to 0.5.6
    * @liexp/shared bumped to 0.5.6
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.6

## [0.5.5](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.4...@liexp/ui@0.5.5) (2026-03-08)


### Bug Fixes

* **admin:** fix ids[] array limit and excerpt empty string ([#3357](https://github.com/lies-exposed/lies.exposed/issues/3357)) ([4e5bb94](https://github.com/lies-exposed/lies.exposed/commit/4e5bb94a564fe173ae05cffe8da0496fc91063a9))
* **agent:** add story CLI command group with spec tests ([#3351](https://github.com/lies-exposed/lies.exposed/issues/3351)) ([03aae78](https://github.com/lies-exposed/lies.exposed/commit/03aae782b20021988a19384bc0cd609c7e288e56))


### Miscellaneous

* **shared:** remove Project resource from the codebase ([#3348](https://github.com/lies-exposed/lies.exposed/issues/3348)) ([d781ab3](https://github.com/lies-exposed/lies.exposed/commit/d781ab3d239fbb6ff899f17c78cda900788ec3ab))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.5
    * @liexp/io bumped to 0.5.5
    * @liexp/shared bumped to 0.5.5
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.5

## [0.5.4](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.3...@liexp/ui@0.5.4) (2026-03-07)


### Bug Fixes

* **admin:** fix link list media alignment ([#3319](https://github.com/lies-exposed/lies.exposed/issues/3319)) ([e98c135](https://github.com/lies-exposed/lies.exposed/commit/e98c135f873e6a9bcafa69de5f276cc68f25d571))
* **admin:** preserve link image in all direct useUpdate calls  ([#3323](https://github.com/lies-exposed/lies.exposed/issues/3323)) ([049e554](https://github.com/lies-exposed/lies.exposed/commit/049e554a9e7dfb0856c085cb1c467c95353b4dab))
* **agent:** agent supervisor ([#3344](https://github.com/lies-exposed/lies.exposed/issues/3344)) ([723675e](https://github.com/lies-exposed/lies.exposed/commit/723675e1f5b2e0c5474c40944239cf6b8b9cb9b7))
* **core:** fix dotenv v17 ESM resolution in Vite config bundler ([#3327](https://github.com/lies-exposed/lies.exposed/issues/3327)) ([84843e1](https://github.com/lies-exposed/lies.exposed/commit/84843e112e774248d294a2afd85704258bd39d51))
* **ui:** chat compatibility with dark theme ([#3331](https://github.com/lies-exposed/lies.exposed/issues/3331)) ([22fe9a3](https://github.com/lies-exposed/lies.exposed/commit/22fe9a3f2ed4dac904f645e40918fb3f242a9db5))
* **ui:** global search command palette (Ctrl+K) ([#3324](https://github.com/lies-exposed/lies.exposed/issues/3324)) ([24ab24a](https://github.com/lies-exposed/lies.exposed/commit/24ab24a9628bcd258784a08381e0bbab7473465e))
* **web:** improve media page layout and home page media grid ([#3325](https://github.com/lies-exposed/lies.exposed/issues/3325)) ([52b440d](https://github.com/lies-exposed/lies.exposed/commit/52b440d303e60591cb2ddb1c14c9c8f936a40e03))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.4
    * @liexp/io bumped to 0.5.4
    * @liexp/shared bumped to 0.5.4
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.4

## [0.5.3](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.2...@liexp/ui@0.5.3) (2026-03-04)


### Bug Fixes

* **admin:** add cretor to link approval rules and a set-me-as author button ([#3300](https://github.com/lies-exposed/lies.exposed/issues/3300)) ([292fc2c](https://github.com/lies-exposed/lies.exposed/commit/292fc2cdc7cdd368c75554792772cce4478e7f05))
* **admin:** auto-populate publishDate from date embedded in link URL ([#3282](https://github.com/lies-exposed/lies.exposed/issues/3282)) ([3f74659](https://github.com/lies-exposed/lies.exposed/commit/3f74659a190e9226a09d9ea7292f19d75cb2bcfa))
* **worker:** add backfill-link-publish-dates command ([#3317](https://github.com/lies-exposed/lies.exposed/issues/3317)) ([e33e26d](https://github.com/lies-exposed/lies.exposed/commit/e33e26d17560e2b544811822a0a540328a97f138))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.3
    * @liexp/io bumped to 0.5.3
    * @liexp/shared bumped to 0.5.3
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.3

## [0.5.2](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.1...@liexp/ui@0.5.2) (2026-03-01)


### Bug Fixes

* **admin:** add relationship palette to admin theme to fix EntitreeGraph crash ([#3280](https://github.com/lies-exposed/lies.exposed/issues/3280)) ([0e9f651](https://github.com/lies-exposed/lies.exposed/commit/0e9f651c3624895f707732609bca0dcfd5f2ad64))
* **ui:** link edit approve button ([#3274](https://github.com/lies-exposed/lies.exposed/issues/3274)) ([c5abc9f](https://github.com/lies-exposed/lies.exposed/commit/c5abc9f5d831b0a772c0758aa1854c6eb79b5e22))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.2
    * @liexp/io bumped to 0.5.2
    * @liexp/shared bumped to 0.5.2
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.2

## [0.5.1](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.0...@liexp/ui@0.5.1) (2026-02-28)


### Miscellaneous

* **@liexp/ui:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.5.1
    * @liexp/io bumped to 0.5.1
    * @liexp/shared bumped to 0.5.1
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.1

## [0.5.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.4...@liexp/ui@0.5.0) (2026-02-28)


### Bug Fixes

* **ai-bot:** link metadata extraction and status filtering for admin  ([#3242](https://github.com/lies-exposed/lies.exposed/issues/3242)) ([8b2ce40](https://github.com/lies-exposed/lies.exposed/commit/8b2ce40aaf32c1c6798f282e49ff8e9e7335e015))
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

## [0.4.4](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.3...@liexp/ui@0.4.4) (2026-02-24)


### Bug Fixes

* advanced lazy-loading patterns for web bundle optimization ([#3235](https://github.com/lies-exposed/lies.exposed/issues/3235)) ([571c9b8](https://github.com/lies-exposed/lies.exposed/commit/571c9b8fca271601fa9e7d3c08f3c101a965a292))
* **web:** actor page layout ([#3233](https://github.com/lies-exposed/lies.exposed/issues/3233)) ([17de206](https://github.com/lies-exposed/lies.exposed/commit/17de206df17e9de318b741bfd22c3a39f626e0a4))
* **web:** mobile layout refactor ([#3229](https://github.com/lies-exposed/lies.exposed/issues/3229)) ([1d5125f](https://github.com/lies-exposed/lies.exposed/commit/1d5125fb841c4b33f856c8d86b52066f991cc49c))
* **web:** mobile responsiveness ([#3231](https://github.com/lies-exposed/lies.exposed/issues/3231)) ([df71064](https://github.com/lies-exposed/lies.exposed/commit/df710640c2322f69dc2620161dae7eb43bad37ea))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.4.4
    * @liexp/io bumped to 0.4.4
    * @liexp/shared bumped to 0.4.4
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.4

## [0.4.3](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.2...@liexp/ui@0.4.3) (2026-02-22)


### Bug Fixes

* admin links page mobile responsiveness ([#3218](https://github.com/lies-exposed/lies.exposed/issues/3218)) ([b62d6b6](https://github.com/lies-exposed/lies.exposed/commit/b62d6b6cd5b1a06efc345a732942355bb03ebaba))
* **backend:** added status to LinkEntity ([#3156](https://github.com/lies-exposed/lies.exposed/issues/3156)) ([71980bf](https://github.com/lies-exposed/lies.exposed/commit/71980bf2e401423c85cb1722e8cff338792b1864))
* **web:** mobile layout responsiveness ([#3221](https://github.com/lies-exposed/lies.exposed/issues/3221)) ([55bbb04](https://github.com/lies-exposed/lies.exposed/commit/55bbb046a4e5ee397516c6c324233d504ed16655))
* **web:** route matching order ([#3226](https://github.com/lies-exposed/lies.exposed/issues/3226)) ([4521a0e](https://github.com/lies-exposed/lies.exposed/commit/4521a0e01f42de0c79909b3fd9a894e382f7d2c6))
* **workspace:** add @liexp/eslint-config to tsconfig references in all packages/services ([#3225](https://github.com/lies-exposed/lies.exposed/issues/3225)) ([6607a57](https://github.com/lies-exposed/lies.exposed/commit/6607a57d4fcc70a2c4910fde55eb5d333aa6f6c0))


### Miscellaneous

* **workspace:** added design system definition and documentation ([#3220](https://github.com/lies-exposed/lies.exposed/issues/3220)) ([0399f5c](https://github.com/lies-exposed/lies.exposed/commit/0399f5ce1961a6e944a140eedff05f69dd165524))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.4.3
    * @liexp/io bumped to 0.4.3
    * @liexp/shared bumped to 0.4.3
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.3

## [0.4.2](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.1...@liexp/ui@0.4.2) (2026-02-19)


### Bug Fixes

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

## [0.4.1](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.0...@liexp/ui@0.4.1) (2026-02-18)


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
    * @liexp/shared bumped to 0.4.1
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.1

## [0.4.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.3.0...@liexp/ui@0.4.0) (2026-02-15)


### Bug Fixes

* **admin:** unauthorized errors redirect ([#3193](https://github.com/lies-exposed/lies.exposed/issues/3193)) ([6aaffc6](https://github.com/lies-exposed/lies.exposed/commit/6aaffc6b17aba36c99a825c0ee0741caaf7d08a1))
* mcp tools ([#3188](https://github.com/lies-exposed/lies.exposed/issues/3188)) ([3b9a8ce](https://github.com/lies-exposed/lies.exposed/commit/3b9a8ceefe7ee7510820d039a3fea4de29f58cbd))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.4.0
    * @liexp/io bumped to 0.4.0
    * @liexp/shared bumped to 0.4.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.4.0

## [0.3.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.2.5...@liexp/ui@0.3.0) (2026-02-11)


### Features

* create actor relation ([#3167](https://github.com/lies-exposed/lies.exposed/issues/3167)) ([f251e56](https://github.com/lies-exposed/lies.exposed/commit/f251e56a8b360dae003b88601f5bbe03cdf4216e))


### Bug Fixes

* **ui:** handle empty event relations in EventRelations component ([#3152](https://github.com/lies-exposed/lies.exposed/issues/3152)) ([95a7638](https://github.com/lies-exposed/lies.exposed/commit/95a7638c84a478d82a0b94d6532e4d3fc0b08d19))
* **workspace:** expose current version info ([#3166](https://github.com/lies-exposed/lies.exposed/issues/3166)) ([a2230f7](https://github.com/lies-exposed/lies.exposed/commit/a2230f7c37f90f0ced8dc272ccb861cd749e08bf))


### Miscellaneous

* **workspace:** knip issues with vitest configs ([#3183](https://github.com/lies-exposed/lies.exposed/issues/3183)) ([01180b8](https://github.com/lies-exposed/lies.exposed/commit/01180b83ada8d50165fce59869fcef49a632aa48))
* **workspace:** use cache for eslint ([#3164](https://github.com/lies-exposed/lies.exposed/issues/3164)) ([1584975](https://github.com/lies-exposed/lies.exposed/commit/1584975500ad8e1e916419bcedb4e4629e7c8cc3))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.3.0
    * @liexp/io bumped to 0.3.0
    * @liexp/shared bumped to 0.3.0
  * devDependencies
    * @liexp/eslint-config bumped to 0.3.0

## [0.2.5](https://github.com/lies-exposed/lies.exposed/compare/@liexp/ui@0.2.4...@liexp/ui@0.2.5) (2026-01-30)


### Miscellaneous

* **@liexp/ui:** Synchronize monorepo versions


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.2.5
    * @liexp/io bumped to 0.2.5
    * @liexp/shared bumped to 0.2.5
  * devDependencies
    * @liexp/eslint-config bumped to 0.2.5

## [0.2.4](https://github.com/lies-exposed/lies.exposed/compare/@liexp/ui@0.2.3...@liexp/ui@0.2.4) (2026-01-28)


### Bug Fixes

* **admin:** missing sidebar pages icons and fixed colors ([#3135](https://github.com/lies-exposed/lies.exposed/issues/3135)) ([96f7d18](https://github.com/lies-exposed/lies.exposed/commit/96f7d18d2ae7d1187eaa17a5f872372cd4438590))


### Miscellaneous

* refactor error logic ([#3129](https://github.com/lies-exposed/lies.exposed/issues/3129)) ([d04b8ff](https://github.com/lies-exposed/lies.exposed/commit/d04b8ffddb517d49feae3a22649e988bdc77658e))
* **shared:** merge task utils in fp utils ([#3127](https://github.com/lies-exposed/lies.exposed/issues/3127)) ([dd4f906](https://github.com/lies-exposed/lies.exposed/commit/dd4f90624ef87b5864bfb009cc356f8df683470a))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.1.6
    * @liexp/io bumped to 0.2.4
    * @liexp/shared bumped to 0.2.4

## [0.2.3](https://github.com/lies-exposed/lies.exposed/compare/@liexp/ui@0.2.2...@liexp/ui@0.2.3) (2026-01-24)


### Bug Fixes

* **eslint-config:** created new package with eslint config from @liexp/core ([#3118](https://github.com/lies-exposed/lies.exposed/issues/3118)) ([730d029](https://github.com/lies-exposed/lies.exposed/commit/730d029296f7e539f6db494488e83cf89d8fefd5))


### Miscellaneous

* **ui:** admin form component environment setup ([#3121](https://github.com/lies-exposed/lies.exposed/issues/3121)) ([60d4dd8](https://github.com/lies-exposed/lies.exposed/commit/60d4dd85d37ed553b9debfd73b017ccb62d7f754))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.1.5
    * @liexp/io bumped to 0.2.3
    * @liexp/shared bumped to 0.2.3
  * devDependencies
    * @liexp/eslint-config bumped to 0.1.0

## [0.2.2](https://github.com/lies-exposed/lies.exposed/compare/@liexp/ui@0.2.1...@liexp/ui@0.2.2) (2026-01-23)


### Bug Fixes

* **ui:** set min width for link datagrid function field ([#3117](https://github.com/lies-exposed/lies.exposed/issues/3117)) ([c25387b](https://github.com/lies-exposed/lies.exposed/commit/c25387b6bbf40289c1514a77698dfc1a73de46ee))
* **ui:** use form control in TextWithSlugInput ([#3114](https://github.com/lies-exposed/lies.exposed/issues/3114)) ([91044ca](https://github.com/lies-exposed/lies.exposed/commit/91044ca972a55f69000b367a8f5cf493b3a0a142))


### Miscellaneous

* **agent:** use [@ts-endpoint](https://github.com/ts-endpoint) stream endpoint definition ([#3112](https://github.com/lies-exposed/lies.exposed/issues/3112)) ([52c265d](https://github.com/lies-exposed/lies.exposed/commit/52c265d95ac581d7f61a17da19ed9cdf71833ae7))
* **shared:** moved ai prompts from io package ([#3111](https://github.com/lies-exposed/lies.exposed/issues/3111)) ([3619422](https://github.com/lies-exposed/lies.exposed/commit/3619422b1c3d65cee35ca81a1e67a8afca91ac6f))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/io bumped to 0.2.2
    * @liexp/shared bumped to 0.2.2

## [0.2.1](https://github.com/lies-exposed/lies.exposed/compare/@liexp/ui@0.2.0...@liexp/ui@0.2.1) (2026-01-21)


### Bug Fixes

* **ai-bot:** add create event from multiple links feature ([#3098](https://github.com/lies-exposed/lies.exposed/issues/3098)) ([#3099](https://github.com/lies-exposed/lies.exposed/issues/3099)) ([8644ffc](https://github.com/lies-exposed/lies.exposed/commit/8644ffc883fd294e130cbcee3ef6865a9ca28628))


### Miscellaneous

* **io:** extract io codecs from @liexp/shared to new @liexp/io package ([#3088](https://github.com/lies-exposed/lies.exposed/issues/3088)) ([6be0b5f](https://github.com/lies-exposed/lies.exposed/commit/6be0b5f515a3b169ef9655996d155ce0fde69990))
* **storybook:** added stories for ErrorBox component ([#3101](https://github.com/lies-exposed/lies.exposed/issues/3101)) ([2f68ced](https://github.com/lies-exposed/lies.exposed/commit/2f68ced04151d8dfabb2ce046998a35b1b85ec8e))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/io bumped to 0.2.1
    * @liexp/shared bumped to 0.2.1

## [0.2.0](https://github.com/lies-exposed/lies.exposed/compare/@liexp/ui@0.1.8...@liexp/ui@0.2.0) (2026-01-19)


### Features

* added endpoint to merge events ([#3055](https://github.com/lies-exposed/lies.exposed/issues/3055)) ([46da181](https://github.com/lies-exposed/lies.exposed/commit/46da1812e13deae9b8d1736e7c2295372660a43b))


### Bug Fixes

* **api:** endpoints to link actors to events ([#3053](https://github.com/lies-exposed/lies.exposed/issues/3053)) ([78e9925](https://github.com/lies-exposed/lies.exposed/commit/78e9925c90d0fdde7d39a41db96d7a0642e5d135))
* **ui:** add AIInstructionButton component ([#3062](https://github.com/lies-exposed/lies.exposed/issues/3062)) ([a09c400](https://github.com/lies-exposed/lies.exposed/commit/a09c400c966298f45f1cb663eb9ca5027f44351e))
* **ui:** defined EventTypeSelect component ([#3071](https://github.com/lies-exposed/lies.exposed/issues/3071)) ([a75baad](https://github.com/lies-exposed/lies.exposed/commit/a75baad174b9b4f9ba9ba75a2cb2831abebc3bee))
* **ui:** openai job button with icons instead of text ([#3046](https://github.com/lies-exposed/lies.exposed/issues/3046)) ([2b657ee](https://github.com/lies-exposed/lies.exposed/commit/2b657ee5fe2c6e9541f8502eee10d35f798b8ea3))


### Miscellaneous

* **admin:** moved hooks and context to @liexp/ui ([#3064](https://github.com/lies-exposed/lies.exposed/issues/3064)) ([3f9d3b5](https://github.com/lies-exposed/lies.exposed/commit/3f9d3b54e186a476216161624f50069d4a5835c5))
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

## [0.1.8](https://github.com/lies-exposed/lies.exposed/compare/@liexp/ui@0.1.7...@liexp/ui@0.1.8) (2026-01-11)


### Bug Fixes

* **api:** include relations in listed events when requested via query params ([#3032](https://github.com/lies-exposed/lies.exposed/issues/3032)) ([e9d85a7](https://github.com/lies-exposed/lies.exposed/commit/e9d85a796367ef7410b02ed0039fcdd26710e2fd))
* **ui:** created UpdateEventQueueButton component ([#3030](https://github.com/lies-exposed/lies.exposed/issues/3030)) ([d23f7eb](https://github.com/lies-exposed/lies.exposed/commit/d23f7ebab3efbb2c32d65fe37d9af72624cf4645))
* **ui:** show event media relation in autocomplete input component ([#3031](https://github.com/lies-exposed/lies.exposed/issues/3031)) ([5f2257b](https://github.com/lies-exposed/lies.exposed/commit/5f2257b7e20ac1ad24069b264d8838a1715ed1fb))


### Miscellaneous

* **admin:** implement HMR for development server ([#3034](https://github.com/lies-exposed/lies.exposed/issues/3034)) ([13f4b42](https://github.com/lies-exposed/lies.exposed/commit/13f4b4256065f256272575d27892e6bcf9b310c9))
* **deps:** update dev dependencies ([#3036](https://github.com/lies-exposed/lies.exposed/issues/3036)) ([f2a56cc](https://github.com/lies-exposed/lies.exposed/commit/f2a56cc94fc740e7e60868997273d91401545839))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.1.3
    * @liexp/shared bumped to 0.1.7

## [0.1.7](https://github.com/lies-exposed/lies.exposed/compare/@liexp/ui@0.1.6...@liexp/ui@0.1.7) (2026-01-07)


### Bug Fixes

* **ui:** create event from link with AI button ([#3017](https://github.com/lies-exposed/lies.exposed/issues/3017)) ([8bf695e](https://github.com/lies-exposed/lies.exposed/commit/8bf695e2b24e7f4812ce46ffc476fd30f959b79b))
* **ui:** create event from link with redirect to new event ([#3001](https://github.com/lies-exposed/lies.exposed/issues/3001)) ([d097d0d](https://github.com/lies-exposed/lies.exposed/commit/d097d0df035aba3d05939463e5cdbd8d873bc4fc))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/shared bumped to 0.1.6

## [0.1.6](https://github.com/lies-exposed/lies.exposed/compare/@liexp/ui@0.1.5...@liexp/ui@0.1.6) (2026-01-05)


### Bug Fixes

* **admin:** create entities with either new media or existing one ([#2985](https://github.com/lies-exposed/lies.exposed/issues/2985)) ([63302bf](https://github.com/lies-exposed/lies.exposed/commit/63302bf638482501b5d13d02bedb1a87cc833877))
* **admin:** description with Tooltip for AI jobs ([#2994](https://github.com/lies-exposed/lies.exposed/issues/2994)) ([6b4847a](https://github.com/lies-exposed/lies.exposed/commit/6b4847a8f6383755e2d7bee57306db5b0287dc5a))
* **ui:** remove isLoading from OpenAIJobUtton ([#2997](https://github.com/lies-exposed/lies.exposed/issues/2997)) ([d873e4d](https://github.com/lies-exposed/lies.exposed/commit/d873e4d652d6b7194b5d94508c24cca503e50d71))


### Miscellaneous

* **workspace:** only lint and build changed packages on pre-push ([#2993](https://github.com/lies-exposed/lies.exposed/issues/2993)) ([6702c26](https://github.com/lies-exposed/lies.exposed/commit/6702c264806f60b79b52454ad9a0b1bee9261c08))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/shared bumped to 0.1.5

## [0.1.5](https://github.com/lies-exposed/lies.exposed/compare/@liexp/ui@0.1.4...@liexp/ui@0.1.5) (2026-01-05)


### Bug Fixes

* **admin:** chat  tools and messages stream and UI adjustments ([#2981](https://github.com/lies-exposed/lies.exposed/issues/2981)) ([faa9068](https://github.com/lies-exposed/lies.exposed/commit/faa9068fdac40812d72d7c3661e6fa16aa8e2d5a))
* **admin:** filter links by events count ([#2978](https://github.com/lies-exposed/lies.exposed/issues/2978)) ([2baee88](https://github.com/lies-exposed/lies.exposed/commit/2baee882c054639ecc76437aaf7fd9589d6fa43a))
* **api:** added endpoint to merge actors ([#2984](https://github.com/lies-exposed/lies.exposed/issues/2984)) ([459df12](https://github.com/lies-exposed/lies.exposed/commit/459df124dbb2c7d73c3eb1e5418d00d11bfa6352))
* **api:** added tools to find and get nation entities ([#2983](https://github.com/lies-exposed/lies.exposed/issues/2983)) ([3e6de57](https://github.com/lies-exposed/lies.exposed/commit/3e6de57e4f0456a4892fc9facc010989540ecf81))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/shared bumped to 0.1.4

## [0.1.4](https://github.com/lies-exposed/lies.exposed/compare/@liexp/ui@0.1.3...@liexp/ui@0.1.4) (2026-01-03)


### Bug Fixes

* **ui:** use react-hook-form hooks to keep TextWithSlugInput values in syn ([#2971](https://github.com/lies-exposed/lies.exposed/issues/2971)) ([88f3f2d](https://github.com/lies-exposed/lies.exposed/commit/88f3f2d4a06e8b3a5a13574ee8b3686486247df2))


### Miscellaneous

* **backend:** moved node SSR logic from @liexp/ui ([#2967](https://github.com/lies-exposed/lies.exposed/issues/2967)) ([a6ed9f0](https://github.com/lies-exposed/lies.exposed/commit/a6ed9f0579033fbf556e805ea1ed4dda46cef899))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.1.2
    * @liexp/shared bumped to 0.1.3

## [0.1.3](https://github.com/lies-exposed/lies.exposed/compare/@liexp/ui@0.1.2...@liexp/ui@0.1.3) (2026-01-01)


### Bug Fixes

* **web:** keep only one fixed dimension for react-virutalized CellMeasurerCache ([#2961](https://github.com/lies-exposed/lies.exposed/issues/2961)) ([b5ae7aa](https://github.com/lies-exposed/lies.exposed/commit/b5ae7aab2a0994a289c1d789c1bceb83299d2f73))

## [0.1.2](https://github.com/lies-exposed/lies.exposed/compare/@liexp/ui@0.1.1...@liexp/ui@0.1.2) (2026-01-01)


### Miscellaneous

* **deps-dev:** bump @types/d3-sankey from 0.12.4 to 0.12.5 ([#2938](https://github.com/lies-exposed/lies.exposed/issues/2938)) ([07de970](https://github.com/lies-exposed/lies.exposed/commit/07de97005cfc29b05b869d7eb048aa25945c0553))
* **deps-dev:** bump @types/lodash from 4.17.20 to 4.17.21 ([#2939](https://github.com/lies-exposed/lies.exposed/issues/2939)) ([d027f03](https://github.com/lies-exposed/lies.exposed/commit/d027f033cf9a7c631e1434a23851d3cdc99dd3a4))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/shared bumped to 0.1.2

## [0.1.1](https://github.com/lies-exposed/lies.exposed/compare/@liexp/ui@0.1.0...@liexp/ui@0.1.1) (2025-12-30)


### Miscellaneous

* **workspace:** bump the vite group across 8 directories with 2 updates ([#2894](https://github.com/lies-exposed/lies.exposed/issues/2894)) ([9b335af](https://github.com/lies-exposed/lies.exposed/commit/9b335afd53d543e8225464c7cb93d62986bb8b9b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/core bumped to 0.1.1
    * @liexp/shared bumped to 0.1.1
