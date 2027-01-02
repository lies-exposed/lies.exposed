# Changelog

## [0.12.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.11.0...lies.exposed@0.12.0) (2027-01-02)


### Features

* **deploy:** adopt helmfile for the lies-exposed deploy (phase 1) ([#4402](https://github.com/lies-exposed/lies.exposed/issues/4402)) ([ea88bee](https://github.com/lies-exposed/lies.exposed/commit/ea88beec7228142f0279458d94c4e18f0aad2c06))
* **ui:** phase 8 wrap-up — semantic event card links, accessible EventsTabs, Penpot alignment spec ([#4400](https://github.com/lies-exposed/lies.exposed/issues/4400)) ([301369c](https://github.com/lies-exposed/lies.exposed/commit/301369c98f4e79dd254042244d6cfa9a71f024f7))


### Bug Fixes

* **admin:** auto-resume chat runs that drop mid-reply ([#4364](https://github.com/lies-exposed/lies.exposed/issues/4364)) ([1306839](https://github.com/lies-exposed/lies.exposed/commit/1306839a59690a3fbb6243a3872ec56829a560a3))
* **agent:** map gateway tool-loop guard errors to resumable chat errors (HOM-2031) ([#4375](https://github.com/lies-exposed/lies.exposed/issues/4375)) ([d55f678](https://github.com/lies-exposed/lies.exposed/commit/d55f678e4df5f2fbda1f4a48e7f05727515b757b))
* **api:** graphene patent content convention docs and link handling fixes ([#4389](https://github.com/lies-exposed/lies.exposed/issues/4389)) ([3379527](https://github.com/lies-exposed/lies.exposed/commit/337952791c1a0cd6e79fd8dd85e6012c8eea9228))


### Miscellaneous

* **workspace:** right-size k8s services resources ([#4382](https://github.com/lies-exposed/lies.exposed/issues/4382)) ([d86ce4e](https://github.com/lies-exposed/lies.exposed/commit/d86ce4e02ec5f10e381c4327d6a3f68fe6a22bc8))

## [0.11.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.10.0...lies.exposed@0.11.0) (2026-12-22)


### Features

* **agent,admin:** assistant-ui chat over AG-UI, opt-in beside the current one ([#4300](https://github.com/lies-exposed/lies.exposed/issues/4300)) ([c341e7e](https://github.com/lies-exposed/lies.exposed/commit/c341e7e68a39e7beae677df9652bb01d98e984de))
* **agent:** raise chat step budget to 100 and drop agent-side tool-loop detection ([#4336](https://github.com/lies-exposed/lies.exposed/issues/4336)) ([56800a2](https://github.com/lies-exposed/lies.exposed/commit/56800a2917144e66d690cdbcdab771cdefa53c3d))
* **api:** delete_media MCP tool for retiring duplicate media ([#4297](https://github.com/lies-exposed/lies.exposed/issues/4297)) ([ddc9b94](https://github.com/lies-exposed/lies.exposed/commit/ddc9b9414115cc9abc846002b2ba7ca54f20f55a))
* **worker:** add IG_ENABLED flag to make the Instagram integration disable-able ([#4339](https://github.com/lies-exposed/lies.exposed/issues/4339)) ([7273969](https://github.com/lies-exposed/lies.exposed/commit/7273969aae1cb216bf19ee50bc4aeb91f19319ee))


### Bug Fixes

* **agent,admin:** close the remaining chat recovery gaps ([#4295](https://github.com/lies-exposed/lies.exposed/issues/4295)) ([576a5f7](https://github.com/lies-exposed/lies.exposed/commit/576a5f7c507b4ee2b41044df80313e74b243f88d))
* **agent,admin:** make Stop cancel the model call and close the stopped turn ([#4299](https://github.com/lies-exposed/lies.exposed/issues/4299)) ([5f53902](https://github.com/lies-exposed/lies.exposed/commit/5f5390220b602fbaa6f870e85ba16fb3e373201c))
* **agent,admin:** make stopped chats continuable and surface stream failures ([#4294](https://github.com/lies-exposed/lies.exposed/issues/4294)) ([9358d2f](https://github.com/lies-exposed/lies.exposed/commit/9358d2fa7ba0b934ad66915ea17dfd510336fc46))
* **agent:** enable report_tool_failure with project scoping and signature dedup (HOM-1810) ([#4313](https://github.com/lies-exposed/lies.exposed/issues/4313)) ([2a57da6](https://github.com/lies-exposed/lies.exposed/commit/2a57da687bf4f9e43ac9bce7625f52a68c6eb9df))
* **api:** decode areas MCP tool input via flow schemas (HOM-1890) ([#4314](https://github.com/lies-exposed/lies.exposed/issues/4314)) ([f7bfcd5](https://github.com/lies-exposed/lies.exposed/commit/f7bfcd5f3fa5d7b4abe26dc4a869a234209a5c18))
* **api:** hide draft stories from public reads ([#4359](https://github.com/lies-exposed/lies.exposed/issues/4359)) ([d1eb938](https://github.com/lies-exposed/lies.exposed/commit/d1eb9383477341dea78868669e9d4bbf8c6d62b2))
* **deps:** repair duplicate zustand entries in the lockfile ([#4321](https://github.com/lies-exposed/lies.exposed/issues/4321)) ([5566093](https://github.com/lies-exposed/lies.exposed/commit/5566093278a7829ce8f1af4e4f7d94b9811ae382))
* **helm:** render secret env values into Secrets, not ConfigMaps ([#4296](https://github.com/lies-exposed/lies.exposed/issues/4296)) ([0ef9cbf](https://github.com/lies-exposed/lies.exposed/commit/0ef9cbf8e3b72d401acb38ae9281c214e89f5e5a))


### Miscellaneous

* **deps:** bump eslint deps to latest patches ([#4292](https://github.com/lies-exposed/lies.exposed/issues/4292)) ([5dc39cc](https://github.com/lies-exposed/lies.exposed/commit/5dc39cc60240a207cc356aa29a0395ca492dbbd7))
* **deps:** bump vitest deps to latest patches ([#4291](https://github.com/lies-exposed/lies.exposed/issues/4291)) ([8836888](https://github.com/lies-exposed/lies.exposed/commit/8836888e6b10ff078a535b7c83275d2d6f27ab86))
* dev deps audit ([#4318](https://github.com/lies-exposed/lies.exposed/issues/4318)) ([ac40692](https://github.com/lies-exposed/lies.exposed/commit/ac40692bb4a77a303cd8f3b86cb402fa057e80e9))
* **helm:** use local-path storage class for k3s (do not merge before cutover) ([#4319](https://github.com/lies-exposed/lies.exposed/issues/4319)) ([627b1b7](https://github.com/lies-exposed/lies.exposed/commit/627b1b7819cab2c92dc41a5f3fdc278323047e50))
* **workspace:** headersHelper for hub-lies-exposed MCP, geocode accepted risk ([#4341](https://github.com/lies-exposed/lies.exposed/issues/4341)) ([e9edef6](https://github.com/lies-exposed/lies.exposed/commit/e9edef65ce0c0c96b77b2e8695e7651de3c80d87))
* **workspace:** replace MinIO with Silo in the dev compose stack ([#4326](https://github.com/lies-exposed/lies.exposed/issues/4326)) ([4d8121a](https://github.com/lies-exposed/lies.exposed/commit/4d8121ab336f24ad002db364fa43ee7cee88a83e))

## [0.10.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.9.0...lies.exposed@0.10.0) (2026-12-11)


### Features

* **agent,admin:** link chat conversations to platform records ([#4249](https://github.com/lies-exposed/lies.exposed/issues/4249)) ([c7a300f](https://github.com/lies-exposed/lies.exposed/commit/c7a300f56013e893eae8812cbf6ae75ecc983e48))
* **agent:** report broken platform tools as Paperclip tasks via MCPHub ([#4267](https://github.com/lies-exposed/lies.exposed/issues/4267)) ([260ff31](https://github.com/lies-exposed/lies.exposed/commit/260ff31343ae6fb06a53bf176d1f86007f7085f8))
* **shared,worker:** migrate slate excerpts and bodies to blocknote ([#4227](https://github.com/lies-exposed/lies.exposed/issues/4227)) ([903928f](https://github.com/lies-exposed/lies.exposed/commit/903928f3cec6477eee385621acb6c2cdfbaea859))


### Bug Fixes

* **admin:** make the ZeroClaw chat adapter usable ([#4219](https://github.com/lies-exposed/lies.exposed/issues/4219)) ([8cab83a](https://github.com/lies-exposed/lies.exposed/commit/8cab83af603ab27ccb5e41dbf962ee0dac88375d))
* **agent,ai-bot:** put the Reloader auto annotation on Deployment metadata ([#4230](https://github.com/lies-exposed/lies.exposed/issues/4230)) ([18077eb](https://github.com/lies-exposed/lies.exposed/commit/18077eba50f23385bdaeb43a3368af2dd0c82055))
* **agent:** call invoke on the agent so non-stream chat works ([#4226](https://github.com/lies-exposed/lies.exposed/issues/4226)) ([70be52e](https://github.com/lies-exposed/lies.exposed/commit/70be52ebc3fbf8484e408dbf3fcb1136bb546d34))
* **ai-bot:** make zeroclaw config optional and fix its spelling ([#4214](https://github.com/lies-exposed/lies.exposed/issues/4214)) ([7cfb025](https://github.com/lies-exposed/lies.exposed/commit/7cfb025ea18e27b7541601aa3dfd286894986cf4))
* **eslint-config:** declare eslint-config-prettier as a direct dependency ([#4275](https://github.com/lies-exposed/lies.exposed/issues/4275)) ([7d65dca](https://github.com/lies-exposed/lies.exposed/commit/7d65dca73c7a3842619c7ca730de852324de617d))
* **keywords:** allow hyphens and underscores in Tag schema and validate MCP keyword tools ([#4285](https://github.com/lies-exposed/lies.exposed/issues/4285)) ([15ac739](https://github.com/lies-exposed/lies.exposed/commit/15ac73940f2ec587d2dd1a08b6c762888e0b7422))
* **ui:** anchor inline chat panel below app bar with definite height ([#4254](https://github.com/lies-exposed/lies.exposed/issues/4254)) ([eb35ce7](https://github.com/lies-exposed/lies.exposed/commit/eb35ce755c9dcca71978350d7987973078cb356e))
* **ui:** show the editor in BlockNoteInput for empty values ([#4228](https://github.com/lies-exposed/lies.exposed/issues/4228)) ([9129540](https://github.com/lies-exposed/lies.exposed/commit/912954042241110139c9d840ffdfd2dafb1ef483))
* **workspace:** clean up leftover test config issues ([#4220](https://github.com/lies-exposed/lies.exposed/issues/4220)) ([151ffde](https://github.com/lies-exposed/lies.exposed/commit/151ffde87dc283a5b2b89feec758f14e361208e0))
* **workspace:** stabilise e2e vite cache and fix blocknote test imports ([#4218](https://github.com/lies-exposed/lies.exposed/issues/4218)) ([911fb4c](https://github.com/lies-exposed/lies.exposed/commit/911fb4c8cc6448a0d1c58052d19d4de0460536f4))


### Miscellaneous

* **agent:** remove stale CF Access settings from ai-bot ([#4215](https://github.com/lies-exposed/lies.exposed/issues/4215)) ([944e94b](https://github.com/lies-exposed/lies.exposed/commit/944e94ba87315ebad12970590a64ab4854d658d6))
* **agents:** rename mem0 project-wide scope __shared__ to lies-exposed-shared ([#4283](https://github.com/lies-exposed/lies.exposed/issues/4283)) ([938a3fa](https://github.com/lies-exposed/lies.exposed/commit/938a3fa4685b80f353524ab4a7d98370ade5423a))
* **api:** restore local dev DB from prod via kubectl ([#4251](https://github.com/lies-exposed/lies.exposed/issues/4251)) ([ade2de8](https://github.com/lies-exposed/lies.exposed/commit/ade2de87a6420df081b3bd8961cb5d409a661e4b))
* **hooks:** drop docker from pre/post-push, run agent+worker tests on pre-push ([#4270](https://github.com/lies-exposed/lies.exposed/issues/4270)) ([a9d1462](https://github.com/lies-exposed/lies.exposed/commit/a9d14625a7549523d0c27a838580c9d53b34fedb))
* migrate MCP servers to hub-coding/hub-ops ([#4250](https://github.com/lies-exposed/lies.exposed/issues/4250)) ([561ce1a](https://github.com/lies-exposed/lies.exposed/commit/561ce1ad0c47eeaaf8203df1151be9b65a8e91ed))
* **workspace:** remove graphify-out ignore rule ([#4217](https://github.com/lies-exposed/lies.exposed/issues/4217)) ([02d4b75](https://github.com/lies-exposed/lies.exposed/commit/02d4b751b28bf7cd7d79db4bda65cc08c63894c4))
* **workspace:** switch S3 in-cluster names to silo.silo.svc ([#4284](https://github.com/lies-exposed/lies.exposed/issues/4284)) ([124b907](https://github.com/lies-exposed/lies.exposed/commit/124b9077e32040207380322b0ae0bf152343de9f))
* **workspace:** use localai-gateway aliases and drop graphify ([#4216](https://github.com/lies-exposed/lies.exposed/issues/4216)) ([ede081d](https://github.com/lies-exposed/lies.exposed/commit/ede081d26582f6ef4effa787cc9597787ff6fe4d))

## [0.9.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.8.0...lies.exposed@0.9.0) (2026-11-23)


### Features

* **admin, ai-bot:** add ZeroClaw adapter for agent-proxy (WS7) ([#4032](https://github.com/lies-exposed/lies.exposed/issues/4032)) ([7e745e2](https://github.com/lies-exposed/lies.exposed/commit/7e745e247ba36b7b836c33a8864f8708ad4964b8))
* **agent:** persist admin chat conversations in Postgres ([#4185](https://github.com/lies-exposed/lies.exposed/issues/4185)) ([5182e84](https://github.com/lies-exposed/lies.exposed/commit/5182e84576f634ab659a4ef36d739350d1b557bf))
* **agent:** target rhino-coder, fix memory scope and reasoning/token handling ([#4151](https://github.com/lies-exposed/lies.exposed/issues/4151)) ([b64f0ca](https://github.com/lies-exposed/lies.exposed/commit/b64f0ca8639e14dd7cac2babecb2056dac4eb0b2))
* **agent:** use API MCP tools, drop liexp_cli; chat UI sticky scroll + regenerate ([#4154](https://github.com/lies-exposed/lies.exposed/issues/4154)) ([f2e81dd](https://github.com/lies-exposed/lies.exposed/commit/f2e81dd4a9a704cd59412adfd8a954463fce76e1))
* **api:** add createGroupMember MCP tool ([#4180](https://github.com/lies-exposed/lies.exposed/issues/4180)) ([9a014d1](https://github.com/lies-exposed/lies.exposed/commit/9a014d1bd4899e8e2692680db5c37fe85de3fa7f))
* **api:** migrate MCP tools to use typed defineMcpTool helper ([#4019](https://github.com/lies-exposed/lies.exposed/issues/4019)) ([5317b46](https://github.com/lies-exposed/lies.exposed/commit/5317b46b30940b1bfd1f620dfa42deb79ba79a67))
* **mcp:** add actor CRUD tools (find, create, edit) ([#4004](https://github.com/lies-exposed/lies.exposed/issues/4004)) ([6bb0aba](https://github.com/lies-exposed/lies.exposed/commit/6bb0aba9ccb2158ac17e8cbe42eda4fc83d0b213))
* **react:** migrate monorepo to React 19 ([#4183](https://github.com/lies-exposed/lies.exposed/issues/4183)) ([b00e204](https://github.com/lies-exposed/lies.exposed/commit/b00e2042d4215efb07872a444754cb14764fa711))
* **ui:** replace any casts with proper d3 types in graph components ([#4024](https://github.com/lies-exposed/lies.exposed/issues/4024)) ([f5113ad](https://github.com/lies-exposed/lies.exposed/commit/f5113ad8ac464821c66b9774646db018b22c9698))


### Bug Fixes

* **agent,backend:** replace any casts with typed generics and type guards ([#4029](https://github.com/lies-exposed/lies.exposed/issues/4029)) ([2cde5a5](https://github.com/lies-exposed/lies.exposed/commit/2cde5a5f4ed8fd6830cafd8846490c6196667205))
* **agent:** allow agent pods to reach postgres ([#4186](https://github.com/lies-exposed/lies.exposed/issues/4186)) ([e66da63](https://github.com/lies-exposed/lies.exposed/commit/e66da637a4e777e260e642a0665b6e8da40c53a0))
* **api:** close MCP tool gaps; make pre-push docker-optional ([#4155](https://github.com/lies-exposed/lies.exposed/issues/4155)) ([ba79b50](https://github.com/lies-exposed/lies.exposed/commit/ba79b50383eb098eba158330c1e8e1fc5a54ccc7))
* **api:** make MCP endpoint stateless ([#4157](https://github.com/lies-exposed/lies.exposed/issues/4157)) ([b5a2af3](https://github.com/lies-exposed/lies.exposed/commit/b5a2af384b87394ebd495ac094ca58ccadc5fe0b))
* **shared:** replace any casts with proper types ([#4069](https://github.com/lies-exposed/lies.exposed/issues/4069)) ([75799f5](https://github.com/lies-exposed/lies.exposed/commit/75799f59c413dc1ecc0961743c85f62234c836bc))
* **ui:** replace any casts with proper types in containers, utils, templates, theme ([#4075](https://github.com/lies-exposed/lies.exposed/issues/4075)) ([6f34fae](https://github.com/lies-exposed/lies.exposed/commit/6f34fae83e900b9fb81e0c559e231bb8c2a49bf0))
* **ui:** restore @liexp/ui build ([#4039](https://github.com/lies-exposed/lies.exposed/issues/4039)) ([4e94193](https://github.com/lies-exposed/lies.exposed/commit/4e94193d49cb7e1ab01d6e5ac49c4b5b7a749aa3))
* **ui:** type BlockNote plugins, editor, and admin media components ([#4030](https://github.com/lies-exposed/lies.exposed/issues/4030)) ([1ff105c](https://github.com/lies-exposed/lies.exposed/commit/1ff105ceee06c5f51aceb436953cb13a43db1b96))
* **workspace:** build before knip and lint in pre-push hook ([#3994](https://github.com/lies-exposed/lies.exposed/issues/3994)) ([d8fbad5](https://github.com/lies-exposed/lies.exposed/commit/d8fbad5e61bf5c4ede1a5d0994e70dde6913955f))
* **workspace:** restore chromium base image for agent, ai-bot and worker ([#3993](https://github.com/lies-exposed/lies.exposed/issues/3993)) ([4d1d4aa](https://github.com/lies-exposed/lies.exposed/commit/4d1d4aa9dfa6ac5ee8750bcdcca421e772088cab))


### Miscellaneous

* add lies-exposed-local MCP server ([#4013](https://github.com/lies-exposed/lies.exposed/issues/4013)) ([dc715ba](https://github.com/lies-exposed/lies.exposed/commit/dc715babe124967b1a3a1354a96ef18bfa61c3a9))
* addressed errors reported by 'pnpm peers check' ([#4166](https://github.com/lies-exposed/lies.exposed/issues/4166)) ([b97fc8e](https://github.com/lies-exposed/lies.exposed/commit/b97fc8eb1529d79602c6e376ccdfcf40fc4d5153))
* **agent:** increase agent deployment memory limit to 1Gi ([#4092](https://github.com/lies-exposed/lies.exposed/issues/4092)) ([4cd607f](https://github.com/lies-exposed/lies.exposed/commit/4cd607ffb80e2aba797c1508ed9a6bef787759f1))
* **agent:** track services/agent/.env dev defaults ([#4074](https://github.com/lies-exposed/lies.exposed/issues/4074)) ([570c2b8](https://github.com/lies-exposed/lies.exposed/commit/570c2b8498743c863a2a0664f3a62f09435d6aaf))
* **compose:** make service .env.local files optional ([#4073](https://github.com/lies-exposed/lies.exposed/issues/4073)) ([3ddf1dd](https://github.com/lies-exposed/lies.exposed/commit/3ddf1ddbb2077fec5a61e0221d4aad466698da7b))
* **deps:** update msw from v2 to v3 ([#4007](https://github.com/lies-exposed/lies.exposed/issues/4007)) ([164e025](https://github.com/lies-exposed/lies.exposed/commit/164e02570ff4f7f609eb64bf189421e63643deb7))
* drop project mem0 mcp ([#4001](https://github.com/lies-exposed/lies.exposed/issues/4001)) ([244b9fd](https://github.com/lies-exposed/lies.exposed/commit/244b9fd3245549b4489d1364c932bf3c7a147626))
* enable vitest fsModuleCache and tune isolation ([#4006](https://github.com/lies-exposed/lies.exposed/issues/4006)) ([06cada1](https://github.com/lies-exposed/lies.exposed/commit/06cada1a3c0e5eaa979e00776e8a967812f604b8))
* make deploy.sh build/push opt-in ([#4088](https://github.com/lies-exposed/lies.exposed/issues/4088)) ([ebcd2df](https://github.com/lies-exposed/lies.exposed/commit/ebcd2dfea7800451425dece90bb745a129a9551f))
* reorganize docker scripts and add deploy.sh ([#3124](https://github.com/lies-exposed/lies.exposed/issues/3124)) ([a89136b](https://github.com/lies-exposed/lies.exposed/commit/a89136ba10fabf0758730d0fdec7749d8e48c93f))
* share project skills between Claude Code and OpenCode ([#3992](https://github.com/lies-exposed/lies.exposed/issues/3992)) ([6768242](https://github.com/lies-exposed/lies.exposed/commit/6768242992db3fdc791c2f36bc11d9ebf5eb1152))
* solved 'as any' errors ([#4105](https://github.com/lies-exposed/lies.exposed/issues/4105)) ([6cba6f3](https://github.com/lies-exposed/lies.exposed/commit/6cba6f31fbe74ea1569f956051d807674485a10a))
* update dev dependencies and remove eslint-disable comments ([#4110](https://github.com/lies-exposed/lies.exposed/issues/4110)) ([7beb247](https://github.com/lies-exposed/lies.exposed/commit/7beb2472dc06a4260ce3c474921ee3ed401fdd83))
* **workspace:** update to latest pnpm and enabled auto dedupe ([#4139](https://github.com/lies-exposed/lies.exposed/issues/4139)) ([41ed54a](https://github.com/lies-exposed/lies.exposed/commit/41ed54a136133d3a5fb84178a8bf6bfc9de51ad5))

## [0.8.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.7.0...lies.exposed@0.8.0) (2026-11-07)


### Bug Fixes

* **ai-bot:** make AI queue jobs reliable and stop corrupting entities ([#3987](https://github.com/lies-exposed/lies.exposed/issues/3987)) ([271e036](https://github.com/lies-exposed/lies.exposed/commit/271e036296e24dc35aefc0d732a0f45a24279cd8))


### Miscellaneous

* **admin:** add readiness probe to helm deployment template ([#3984](https://github.com/lies-exposed/lies.exposed/issues/3984)) ([f34a5cf](https://github.com/lies-exposed/lies.exposed/commit/f34a5cf8aa1555b8faabff696062f69954c10ed4))
* bump pnpm 12 ([#3981](https://github.com/lies-exposed/lies.exposed/issues/3981)) ([4eb0322](https://github.com/lies-exposed/lies.exposed/commit/4eb0322b7081ee4620ba42ac1217c15cd75ed019))
* **deps:** migrate node-telegram-bot-api to v2.1.0 ([#3977](https://github.com/lies-exposed/lies.exposed/issues/3977)) ([24f9659](https://github.com/lies-exposed/lies.exposed/commit/24f9659486123640e6c5da0c1f9a6f65b8457ef1))
* migrate @langchain/mcp-adapters from 1.1.4 to ^2.0.1 ([#3983](https://github.com/lies-exposed/lies.exposed/issues/3983)) ([5f2937d](https://github.com/lies-exposed/lies.exposed/commit/5f2937d0d563b3d698dc49b3242360f3883842bd))

## [0.7.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.6.1...lies.exposed@0.7.0) (2026-10-28)


### Bug Fixes

* **knip:** add includeEntryExports false to agent workspace ([#3947](https://github.com/lies-exposed/lies.exposed/issues/3947)) ([196ebce](https://github.com/lies-exposed/lies.exposed/commit/196ebcedae8a699d93b0b9b768c41b0d7f5accb6))
* **puppeteer:** increase protocolTimeout from 30s to 120s ([#3928](https://github.com/lies-exposed/lies.exposed/issues/3928)) ([007d91d](https://github.com/lies-exposed/lies.exposed/commit/007d91dba5ca9fd00e4e7bcc50f849b2212b3f58))
* **web:** pin Mantine 8 for React 18 and report boundary errors to Sentry ([#3933](https://github.com/lies-exposed/lies.exposed/issues/3933)) ([fdfa65d](https://github.com/lies-exposed/lies.exposed/commit/fdfa65d67bca8a512d30274e525836687349ed66))


### Miscellaneous

* removed helm ingress config for bugsink ([#3909](https://github.com/lies-exposed/lies.exposed/issues/3909)) ([cd2ee9e](https://github.com/lies-exposed/lies.exposed/commit/cd2ee9e92ed5e757dfef3acebf7144df3419a275))

## [0.6.1](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.6.0...lies.exposed@0.6.1) (2026-09-23)


### Bug Fixes

* **agent:** skill search in load_skill and runtime skill catalog ([#3904](https://github.com/lies-exposed/lies.exposed/issues/3904)) ([fac1995](https://github.com/lies-exposed/lies.exposed/commit/fac1995aef49174a369987d5a6e2488dd8b7be94))
* **ai-bot:** bound agent chat requests and cap scrape retries on dead URLs ([#3876](https://github.com/lies-exposed/lies.exposed/issues/3876)) ([2f1e8be](https://github.com/lies-exposed/lies.exposed/commit/2f1e8bed44ea2e207a0e8fa3e5116e6983d45ac3))
* scrub JWT leak in queue errors, admin queue crash, Docker cache staleness ([#3868](https://github.com/lies-exposed/lies.exposed/issues/3868)) ([cdaf13f](https://github.com/lies-exposed/lies.exposed/commit/cdaf13f9efa8df2861a437ecf27f2ff62db44d86))


### Miscellaneous

* add .codegraph to ignored dirs ([#3875](https://github.com/lies-exposed/lies.exposed/issues/3875)) ([a9e694f](https://github.com/lies-exposed/lies.exposed/commit/a9e694f5cefbfe149e87f2dc83063ffe326948ed))
* removed bugsink.lies.exposed deploy ([#3906](https://github.com/lies-exposed/lies.exposed/issues/3906)) ([6fdea12](https://github.com/lies-exposed/lies.exposed/commit/6fdea127198e5487415955f553bf8cc484560b4c))

## [0.6.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.22...lies.exposed@0.6.0) (2026-09-12)


### Features

* **admin:** localStorage autosave for story edit/create forms ([#3864](https://github.com/lies-exposed/lies.exposed/issues/3864)) ([de1e392](https://github.com/lies-exposed/lies.exposed/commit/de1e39297fa262d0d756dfe95c491b9775af9a22))
* **typeorm:** migrate TypeORM from v0.3 to v1 ([#3847](https://github.com/lies-exposed/lies.exposed/issues/3847)) ([06b671f](https://github.com/lies-exposed/lies.exposed/commit/06b671f842a53b7724b0b0d076c9cc29e8118cd3))


### Bug Fixes

* **workspace:** bump api pod memory limit from 512Mi to 1Gi ([#3817](https://github.com/lies-exposed/lies.exposed/issues/3817)) ([e9aa97b](https://github.com/lies-exposed/lies.exposed/commit/e9aa97be78c185ab6deacaf24635c1b6f127ed1e))


### Miscellaneous

* admin base node image correct tag ([#3863](https://github.com/lies-exposed/lies.exposed/issues/3863)) ([db9aaac](https://github.com/lies-exposed/lies.exposed/commit/db9aaace2a0b4765a15bf56325da37c5a88dc111))
* bump dev deps ([#3846](https://github.com/lies-exposed/lies.exposed/issues/3846)) ([a7b97b4](https://github.com/lies-exposed/lies.exposed/commit/a7b97b4de74bd9a220f1e512d6e9e7e28f8e070c))
* drop base docker image build on release-please ([#3861](https://github.com/lies-exposed/lies.exposed/issues/3861)) ([7dfef6a](https://github.com/lies-exposed/lies.exposed/commit/7dfef6a8e4101502eb153a8774256a7770a852ce))
* drop base docker image build on release-please ([#3862](https://github.com/lies-exposed/lies.exposed/issues/3862)) ([98dd517](https://github.com/lies-exposed/lies.exposed/commit/98dd517ecc458bdbb12a334872c6a2dcec7d8608))
* migrate pnpm to v11 and drop corepack ([#3859](https://github.com/lies-exposed/lies.exposed/issues/3859)) ([70b2ba3](https://github.com/lies-exposed/lies.exposed/commit/70b2ba30933f5aba2cb75c2d4cd935deb30e07cb))
* use one instance of msw server for the whole e2e tests suite ([#3860](https://github.com/lies-exposed/lies.exposed/issues/3860)) ([fa8808f](https://github.com/lies-exposed/lies.exposed/commit/fa8808fb7b4be3d519911562873515bfb1b991a4))

## [0.5.22](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.21...lies.exposed@0.5.22) (2026-08-04)


### Bug Fixes

* **shared:** declare y-prosemirror/yjs as real deps for worker prod deploy ([#3787](https://github.com/lies-exposed/lies.exposed/issues/3787)) ([6ff4970](https://github.com/lies-exposed/lies.exposed/commit/6ff4970280f26dd93a9954ec1af7abd18faee96c))


### Miscellaneous

* **deps:** group [@fortawesome](https://github.com/fortawesome), [@emotion](https://github.com/emotion), [@databases](https://github.com/databases), [@commitlint](https://github.com/commitlint), [@vitest](https://github.com/vitest) scoped updates ([#3789](https://github.com/lies-exposed/lies.exposed/issues/3789)) ([a035179](https://github.com/lies-exposed/lies.exposed/commit/a0351797d52d64c5c619b8c7a7c88c5f63e069d4))

## [0.5.21](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.20...lies.exposed@0.5.21) (2026-08-01)


### Bug Fixes

* **ai-bot:** drop SEA packaging, rebuild+push liexp-base in CI ([#3763](https://github.com/lies-exposed/lies.exposed/issues/3763)) ([fab30a4](https://github.com/lies-exposed/lies.exposed/commit/fab30a4815087574a3666e42bdf9b0aa27a5344d))
* **ci:** build services before lint, enumerate resolver tsconfigs ([#3769](https://github.com/lies-exposed/lies.exposed/issues/3769)) ([f25bedd](https://github.com/lies-exposed/lies.exposed/commit/f25bedd2f2149763d454c5fbf582e47c55dac437))
* **ci:** pin checkout ref to PR head SHA on pull_request_target ([#3768](https://github.com/lies-exposed/lies.exposed/issues/3768)) ([672a501](https://github.com/lies-exposed/lies.exposed/commit/672a501ff0408e440602b4b189dfc46e6e91b4a3))
* retry empty-choices LLM responses; rebuild+push liexp-base in CI ([#3786](https://github.com/lies-exposed/lies.exposed/issues/3786)) ([5dc3678](https://github.com/lies-exposed/lies.exposed/commit/5dc3678c20262542ec9530d27baf5edde32e410c))
* use createTypeScriptImportResolver for path alias resolution ([#3766](https://github.com/lies-exposed/lies.exposed/issues/3766)) ([29da395](https://github.com/lies-exposed/lies.exposed/commit/29da39528d3c26368119842f630fa4b4bbdd67cb))
* **workspace:** use pull_request_target to avoid approval prompt ([#3760](https://github.com/lies-exposed/lies.exposed/issues/3760)) ([d59997b](https://github.com/lies-exposed/lies.exposed/commit/d59997b51d163c81529201e6eb2adba3f6ea3116))


### Miscellaneous

* **workspace:** fix Alpine-era apt package/adduser leftovers in base.Dockerfile ([#3764](https://github.com/lies-exposed/lies.exposed/issues/3764)) ([15b9686](https://github.com/lies-exposed/lies.exposed/commit/15b9686d32d24d0a87a9b5a532707eb7ccb4bbc5))
* **workspace:** trigger PR CI on production Dockerfile changes ([#3765](https://github.com/lies-exposed/lies.exposed/issues/3765)) ([214351c](https://github.com/lies-exposed/lies.exposed/commit/214351cd5c18c974f94fe643b532470f8c6df2b6))

## [0.5.20](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.19...lies.exposed@0.5.20) (2026-07-18)


### Bug Fixes

* **deps:** switch from Alpine to Debian Bookworm for rolldown compatibility ([#3758](https://github.com/lies-exposed/lies.exposed/issues/3758)) ([59a9a2b](https://github.com/lies-exposed/lies.exposed/commit/59a9a2b8d10bdd4c091f9d1cdef901d02650c9db))


### Miscellaneous

* **deps:** revert MUI v9 bump that broke the build ([#3749](https://github.com/lies-exposed/lies.exposed/issues/3749)) ([ae0d7ca](https://github.com/lies-exposed/lies.exposed/commit/ae0d7ca372c2c24e8e637b6ca399ed0f5a61f59d))
* setup graphify ([#3752](https://github.com/lies-exposed/lies.exposed/issues/3752)) ([d8e7bfa](https://github.com/lies-exposed/lies.exposed/commit/d8e7bfa3bfc37489fedd2b7f58f330ef471d1c43))
* update [@types](https://github.com/types) dev deps ([#3754](https://github.com/lies-exposed/lies.exposed/issues/3754)) ([3b90a8a](https://github.com/lies-exposed/lies.exposed/commit/3b90a8a377bff2d81b5e9526274d955315e90fbc))
* upgrade Node.js from v24 to v26 ([#3756](https://github.com/lies-exposed/lies.exposed/issues/3756)) ([5ee4dba](https://github.com/lies-exposed/lies.exposed/commit/5ee4dba5b4a77a14864ac8670d76ab1bd0695769))
* **workspace:** add explicit permissions to pull-request workflow ([#3759](https://github.com/lies-exposed/lies.exposed/issues/3759)) ([de795d1](https://github.com/lies-exposed/lies.exposed/commit/de795d1a5fa3e498a02d86cb2b39d07e622fe3ae))

## [0.5.19](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.18...lies.exposed@0.5.19) (2026-07-13)


### Bug Fixes

* **agent:** eval tests refactor and link-to-event round trip ([#3734](https://github.com/lies-exposed/lies.exposed/issues/3734)) ([6c76139](https://github.com/lies-exposed/lies.exposed/commit/6c76139f3dc60d752d61ef65e3c7c0d5c7cb07d6))


### Miscellaneous

* added write permissions to pull-requests for dependabot validate ([#3702](https://github.com/lies-exposed/lies.exposed/issues/3702)) ([618b071](https://github.com/lies-exposed/lies.exposed/commit/618b0717990aa4c4384cf4c15e727aac4d69c272))
* bump @typescript/native-preview to 7.0.0-dev.20260623.1 ([#3701](https://github.com/lies-exposed/lies.exposed/issues/3701)) ([4dcad02](https://github.com/lies-exposed/lies.exposed/commit/4dcad0282789c7dc00eb0cea9d9dbd4e4695a4ca))
* bump tsgo to latest dev tag ([#3724](https://github.com/lies-exposed/lies.exposed/issues/3724)) ([3ae249e](https://github.com/lies-exposed/lies.exposed/commit/3ae249e491a9141651efe3e1ec14edf1eb1947a2))
* deploy via helmfile ([#3681](https://github.com/lies-exposed/lies.exposed/issues/3681)) ([4741d4f](https://github.com/lies-exposed/lies.exposed/commit/4741d4f6f416e6e205b83d02e62372e42cb2048a))
* migrate to TypeScript 7 and disable eslint-plugin-fp-ts ([#3733](https://github.com/lies-exposed/lies.exposed/issues/3733)) ([28b6f6b](https://github.com/lies-exposed/lies.exposed/commit/28b6f6b097d9c1c4b39cc691992a4ad65e930a2a))
* opencode sub agents ([#3704](https://github.com/lies-exposed/lies.exposed/issues/3704)) ([631e3fb](https://github.com/lies-exposed/lies.exposed/commit/631e3fb95f8d48a7a0d080b5ad85ab14f9d51c42))

## [0.5.18](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.17...lies.exposed@0.5.18) (2026-06-11)


### Bug Fixes

* add model override support for queue edit UI ([#3627](https://github.com/lies-exposed/lies.exposed/issues/3627)) ([d17a3b6](https://github.com/lies-exposed/lies.exposed/commit/d17a3b616d596abe50e2fa7edb6d4d2fb07fd503))
* **ui:** give model selector react-admin style ([#3680](https://github.com/lies-exposed/lies.exposed/issues/3680)) ([2c40a65](https://github.com/lies-exposed/lies.exposed/commit/2c40a65cf9c2df8cfe31fe2332fd10f947303a38))


### Miscellaneous

* add sentry and tanstack dependency groups ([#3644](https://github.com/lies-exposed/lies.exposed/issues/3644)) ([b564720](https://github.com/lies-exposed/lies.exposed/commit/b564720870129d592d13de396a5dd219af141a55))
* migrate to @typescript/native-preview ([#3583](https://github.com/lies-exposed/lies.exposed/issues/3583)) ([21ec836](https://github.com/lies-exposed/lies.exposed/commit/21ec8365943bd5e8b99a858039799d4eb6985b22))

## [0.5.17](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.16...lies.exposed@0.5.17) (2026-05-13)


### Bug Fixes

* **admin:** fix 5 bugs in admin service ([#3625](https://github.com/lies-exposed/lies.exposed/issues/3625)) ([430af2a](https://github.com/lies-exposed/lies.exposed/commit/430af2a841a74926cb3de66f09f8ff71f03ca433))

## [0.5.16](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.15...lies.exposed@0.5.16) (2026-05-07)


### Bug Fixes

* **ui:** handle SlickSlider default import ([#3605](https://github.com/lies-exposed/lies.exposed/issues/3605)) ([d8da8f7](https://github.com/lies-exposed/lies.exposed/commit/d8da8f7ea01dd6d54b6bf2c4e9a695964490e5f3))


### Miscellaneous

* minio client download from correct url ([#3602](https://github.com/lies-exposed/lies.exposed/issues/3602)) ([b4aeef9](https://github.com/lies-exposed/lies.exposed/commit/b4aeef92093d10da1d0af8076f04a16955417543))
* **web:** increased pod memory resources ([#3604](https://github.com/lies-exposed/lies.exposed/issues/3604)) ([ec9069c](https://github.com/lies-exposed/lies.exposed/commit/ec9069cc34c036b1c43fa74e6718e79953fe10d8))

## [0.5.15](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.14...lies.exposed@0.5.15) (2026-04-30)


### Miscellaneous

* **ai-bot:** restore esbuild for SEA ([#3600](https://github.com/lies-exposed/lies.exposed/issues/3600)) ([b72f805](https://github.com/lies-exposed/lies.exposed/commit/b72f805b14ea2e6e9f4e2d5211350aae2024008f))

## [0.5.14](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.13...lies.exposed@0.5.14) (2026-04-30)


### Bug Fixes

* **admin:** remove qs dep, inline bracket params serializer ([#3533](https://github.com/lies-exposed/lies.exposed/issues/3533)) ([75b36b6](https://github.com/lies-exposed/lies.exposed/commit/75b36b61d09ed5d6cd143abccc1d311c60312a57))
* replaced outdated react-virtualized with @tanstack/react-virtual ([#3584](https://github.com/lies-exposed/lies.exposed/issues/3584)) ([faea031](https://github.com/lies-exposed/lies.exposed/commit/faea0318d4b18cdffb01404161367042333b4205))


### Miscellaneous

* bump eslint to 10.2.1, prettier to 3.8.3 and typescript-eslint to 8.59.0 ([#3576](https://github.com/lies-exposed/lies.exposed/issues/3576)) ([4f39ac5](https://github.com/lies-exposed/lies.exposed/commit/4f39ac53113d22fef6c3076d8e659f94e4b2c605))
* **core:** pin vite-plugin-css-injected-by-js@^4 as peerDep ([#3514](https://github.com/lies-exposed/lies.exposed/issues/3514)) ([f22011a](https://github.com/lies-exposed/lies.exposed/commit/f22011ac1b7a63f7484ecb118148d6f153664d41))
* disable typescript@6 updates ([#3561](https://github.com/lies-exposed/lies.exposed/issues/3561)) ([bb574ee](https://github.com/lies-exposed/lies.exposed/commit/bb574ee0d523789efe5f1ec0a639de5a05ca1a25))
* group dependabot updated for devDeps in one group ([#3549](https://github.com/lies-exposed/lies.exposed/issues/3549)) ([8ae3ce5](https://github.com/lies-exposed/lies.exposed/commit/8ae3ce5ca6439d0e51460194b50387a06e4a9a28))
* migrate to typescript 6 ([#3599](https://github.com/lies-exposed/lies.exposed/issues/3599)) ([9391d22](https://github.com/lies-exposed/lies.exposed/commit/9391d225cda12ada602cf80b4b7592150cff15ac))
* pnpm audit fix ([#3562](https://github.com/lies-exposed/lies.exposed/issues/3562)) ([7415f4b](https://github.com/lies-exposed/lies.exposed/commit/7415f4bfea19f8b8ec2a68652191de811141fc09))
* remove localai service ([#3560](https://github.com/lies-exposed/lies.exposed/issues/3560)) ([bfa4bae](https://github.com/lies-exposed/lies.exposed/commit/bfa4bae9cbcd4f0ed58a4405687b4e8ff2355d63))
* typescript v6 compatibility steps ([#3555](https://github.com/lies-exposed/lies.exposed/issues/3555)) ([d52a4e8](https://github.com/lies-exposed/lies.exposed/commit/d52a4e8080f1b33aee2cc74f26c286c790a78e3d))
* update kubeconfig for helm scripts ([#3516](https://github.com/lies-exposed/lies.exposed/issues/3516)) ([d483a36](https://github.com/lies-exposed/lies.exposed/commit/d483a36028ece02f0769458a831bcf1147844acf))
* update pnpm from 10.32.1 to 10.33.0 ([#3534](https://github.com/lies-exposed/lies.exposed/issues/3534)) ([c7b1438](https://github.com/lies-exposed/lies.exposed/commit/c7b1438a4045d8ba222bec8a1103f96986b00817))

## [0.5.13](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.12...lies.exposed@0.5.13) (2026-04-13)


### Bug Fixes

* **agent:** added qwen3.5-9b for openai provider ([#3468](https://github.com/lies-exposed/lies.exposed/issues/3468)) ([1cc8f4c](https://github.com/lies-exposed/lies.exposed/commit/1cc8f4c67b98d4e6a23c6e0a37c51af2aeff999f))
* **agent:** tool call parsing ([#3513](https://github.com/lies-exposed/lies.exposed/issues/3513)) ([9737d4e](https://github.com/lies-exposed/lies.exposed/commit/9737d4ee6fc5e5020f81bc2a1e24f79e8725b0dd))
* **workspace:** upgrade release-please-action to v4.2.0 to use Node.js 22 ([#3446](https://github.com/lies-exposed/lies.exposed/issues/3446)) ([2624540](https://github.com/lies-exposed/lies.exposed/commit/2624540d21c16c2923e6ce50531b45ee7e71ea61))


### Miscellaneous

* **admin:** added 'admin:edit' permission to jwt token for agent ([#3470](https://github.com/lies-exposed/lies.exposed/issues/3470)) ([0bbee38](https://github.com/lies-exposed/lies.exposed/commit/0bbee389e1ae19c1a583f2a96b1fbe42e62f76d1))
* **agent:** setup test eval pipeline with record and replay ([#3511](https://github.com/lies-exposed/lies.exposed/issues/3511)) ([616b444](https://github.com/lies-exposed/lies.exposed/commit/616b444f47504bd67fc1dab19f18074c4d504f3b))
* bump vite from 7 to 8 ([#3474](https://github.com/lies-exposed/lies.exposed/issues/3474)) ([1cb7bef](https://github.com/lies-exposed/lies.exposed/commit/1cb7beff5adfa1b91d968c89e9b5131327a4eefc))
* removed old models for localai ([#3510](https://github.com/lies-exposed/lies.exposed/issues/3510)) ([57f3898](https://github.com/lies-exposed/lies.exposed/commit/57f38985b98da8d307ca593058d50e31568a127d))
* replace vite-tsconfig-paths plugin and remove esbuild conflicts ([#3477](https://github.com/lies-exposed/lies.exposed/issues/3477)) ([de439af](https://github.com/lies-exposed/lies.exposed/commit/de439afc1b62eda0c7bbc0d32612ff07d0c44490))
* update localai to v4.4 and setup gemma4 and qwen3.5 ([#3507](https://github.com/lies-exposed/lies.exposed/issues/3507)) ([9586841](https://github.com/lies-exposed/lies.exposed/commit/9586841d4419336fa28fd6a0af5bbaa407a1592e))
* use rolldown-vite as pre-step to migrate to v8 ([#3472](https://github.com/lies-exposed/lies.exposed/issues/3472)) ([898d12f](https://github.com/lies-exposed/lies.exposed/commit/898d12fb050ed3b0358ef2c544479eebda31d3b8))

## [0.5.12](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.11...lies.exposed@0.5.12) (2026-03-20)


### Miscellaneous

* **lies.exposed:** Synchronize monorepo versions

## [0.5.11](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.10...lies.exposed@0.5.11) (2026-03-18)


### Bug Fixes

* **workspace:** hoist @tiptap/core ([#3428](https://github.com/lies-exposed/lies.exposed/issues/3428)) ([220626d](https://github.com/lies-exposed/lies.exposed/commit/220626d3049a4e36d4c4e32446a266f195a15f40))
* **workspace:** pin base image to alpine3.21 to avoid Chromium 146 SIGILL crash ([#3438](https://github.com/lies-exposed/lies.exposed/issues/3438)) ([0a3a939](https://github.com/lies-exposed/lies.exposed/commit/0a3a939decb0a655d5a3fc25a9a90086907f6c09))


### Miscellaneous

* bump pnpm to 10.32.1 ([#3439](https://github.com/lies-exposed/lies.exposed/issues/3439)) ([7a15bc4](https://github.com/lies-exposed/lies.exposed/commit/7a15bc435542fe86f4c0ada9e52b43765e19bde7))

## [0.5.10](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.9...lies.exposed@0.5.10) (2026-03-16)


### Bug Fixes

* integrate Sentry SDK for api, agent, worker, admin and web services ([#3410](https://github.com/lies-exposed/lies.exposed/issues/3410)) ([6d1ac72](https://github.com/lies-exposed/lies.exposed/commit/6d1ac723f5051878a90cb15dea7f3f3108e149db))


### Miscellaneous

* add Bugsink self-hosted error tracking deployment ([#3411](https://github.com/lies-exposed/lies.exposed/issues/3411)) ([3b70d37](https://github.com/lies-exposed/lies.exposed/commit/3b70d3710afc4e9829387bf1ffa99c2a841a38ee))

## [0.5.9](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.8...lies.exposed@0.5.9) (2026-03-15)


### Bug Fixes

* **ai-bot:** fix queue processing and remove LocalAI dependencies ([#3403](https://github.com/lies-exposed/lies.exposed/issues/3403)) ([1eb5d14](https://github.com/lies-exposed/lies.exposed/commit/1eb5d1434874a8ac8d4745fe52b213679ca098ab))


### Miscellaneous

* **agent:** rename tool find_platform_data → liexp_cli ([#3404](https://github.com/lies-exposed/lies.exposed/issues/3404)) ([f37b0aa](https://github.com/lies-exposed/lies.exposed/commit/f37b0aa7548d6bf515d12f655d6d6fd5af42dbbf))
* **workspace:** use dynamic matrix to skip CI when no code changes ([#3398](https://github.com/lies-exposed/lies.exposed/issues/3398)) ([525c372](https://github.com/lies-exposed/lies.exposed/commit/525c372e75ae67c3c2b542284fd2f9f3372b8828))

## [0.5.8](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.7...lies.exposed@0.5.8) (2026-03-15)


### Miscellaneous

* **lies.exposed:** Synchronize monorepo versions

## [0.5.7](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.6...lies.exposed@0.5.7) (2026-03-15)


### Bug Fixes

* **agent:** partial cli edit body ([#3392](https://github.com/lies-exposed/lies.exposed/issues/3392)) ([12efac3](https://github.com/lies-exposed/lies.exposed/commit/12efac3dac9c2dac94ae27b8ec823aa9adca0ef6))


### Miscellaneous

* **admin:** added spec tests ([#3358](https://github.com/lies-exposed/lies.exposed/issues/3358)) ([6d7d0dd](https://github.com/lies-exposed/lies.exposed/commit/6d7d0ddcec527046a077b30f8aa5a58f3ee8a5e9))
* **admin:** spec tests setup ([#3393](https://github.com/lies-exposed/lies.exposed/issues/3393)) ([5ae330d](https://github.com/lies-exposed/lies.exposed/commit/5ae330d90d2b3f797ca69f679b59a99eeaff5aa3))
* **workspace:** added local db mcp tool for Claude ([#3395](https://github.com/lies-exposed/lies.exposed/issues/3395)) ([dc634b1](https://github.com/lies-exposed/lies.exposed/commit/dc634b1059da83b3e34f937aeac5421f5721e1c1))

## [0.5.6](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.5...lies.exposed@0.5.6) (2026-03-11)


### Bug Fixes

* **agent:** cli events sub-command ([#3370](https://github.com/lies-exposed/lies.exposed/issues/3370)) ([c615dc8](https://github.com/lies-exposed/lies.exposed/commit/c615dc8dbcbfde9cb8671f1c763eceda01472bb2))
* **agent:** improve CLI error visibility and IOError formatting ([#3366](https://github.com/lies-exposed/lies.exposed/issues/3366)) ([98b0cf4](https://github.com/lies-exposed/lies.exposed/commit/98b0cf430403f39d80216edb78c913999f49a2a9))

## [0.5.5](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.4...lies.exposed@0.5.5) (2026-03-08)


### Bug Fixes

* **admin:** fix ids[] array limit and excerpt empty string ([#3357](https://github.com/lies-exposed/lies.exposed/issues/3357)) ([4e5bb94](https://github.com/lies-exposed/lies.exposed/commit/4e5bb94a564fe173ae05cffe8da0496fc91063a9))
* **api:** allow query param array length up to 200 ([#3356](https://github.com/lies-exposed/lies.exposed/issues/3356)) ([7761de3](https://github.com/lies-exposed/lies.exposed/commit/7761de3337bc9beed72ee7e7e31dca3825742a54))

## [0.5.4](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.3...lies.exposed@0.5.4) (2026-03-07)


### Bug Fixes

* **agent:** provide cli tools to access platform resources ([#3332](https://github.com/lies-exposed/lies.exposed/issues/3332)) ([6ba161f](https://github.com/lies-exposed/lies.exposed/commit/6ba161fcc9dc132fdedc9d3b81a8b3432325dfc6))
* **core:** fix dotenv v17 ESM resolution in Vite config bundler ([#3327](https://github.com/lies-exposed/lies.exposed/issues/3327)) ([84843e1](https://github.com/lies-exposed/lies.exposed/commit/84843e112e774248d294a2afd85704258bd39d51))
* **workspace:** include pnpm-lock.yaml in build-packages cache hash ([#3326](https://github.com/lies-exposed/lies.exposed/issues/3326)) ([c0c3cac](https://github.com/lies-exposed/lies.exposed/commit/c0c3caceb4e5e4fec3f9f1f1eebf8dae545f66ab))


### Miscellaneous

* use localai cpu for local development ([#3333](https://github.com/lies-exposed/lies.exposed/issues/3333)) ([20cbba1](https://github.com/lies-exposed/lies.exposed/commit/20cbba1a0ddcfdad40692f3a9f7855b54bc0cbfb))
* **workspace:** address knip config hints ([#3321](https://github.com/lies-exposed/lies.exposed/issues/3321)) ([d3840f4](https://github.com/lies-exposed/lies.exposed/commit/d3840f4b791809ee3beedc48a9316295a466f6ce))

## [0.5.3](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.2...lies.exposed@0.5.3) (2026-03-04)


### Miscellaneous

* **deps:** group @types/* updates into a single PR ([#3299](https://github.com/lies-exposed/lies.exposed/issues/3299)) ([3dc9f8f](https://github.com/lies-exposed/lies.exposed/commit/3dc9f8f52ee6c226a375bd287dd362871c1ba27e))

## [0.5.2](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.1...lies.exposed@0.5.2) (2026-03-01)


### Miscellaneous

* add explicit knip entry points to fix false positives in git worktrees ([#3278](https://github.com/lies-exposed/lies.exposed/issues/3278)) ([73656c0](https://github.com/lies-exposed/lies.exposed/commit/73656c0b04d5ff0e00bf390cb227acb6c2c7bd67))
* **workspace:** bind nginx reverproxy port 443 for local development ([#3273](https://github.com/lies-exposed/lies.exposed/issues/3273)) ([5a25103](https://github.com/lies-exposed/lies.exposed/commit/5a25103ad23751c7ac5c023138b5f0f7e0ff837c))

## [0.5.1](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.0...lies.exposed@0.5.1) (2026-02-28)


### Miscellaneous

* **lies.exposed:** Synchronize monorepo versions

## [0.5.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.4...lies.exposed@0.5.0) (2026-02-28)


### Miscellaneous

* **deps:** consolidate dependabot config to single root directory ([#3247](https://github.com/lies-exposed/lies.exposed/issues/3247)) ([9da48a8](https://github.com/lies-exposed/lies.exposed/commit/9da48a8b3292185c26c6db94572160ffd8410908))
* **workspace:** set kubernetes revisionHistoryLimit to 3 for service deployments ([#3239](https://github.com/lies-exposed/lies.exposed/issues/3239)) ([15baada](https://github.com/lies-exposed/lies.exposed/commit/15baada330ffaeaf9cf453d715c6993a056d6cf8))

## [0.4.4](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.3...lies.exposed@0.4.4) (2026-02-24)


### Bug Fixes

* **admin:** implement sorting for queue resources ([#3234](https://github.com/lies-exposed/lies.exposed/issues/3234)) ([9e2cb6b](https://github.com/lies-exposed/lies.exposed/commit/9e2cb6b264bf8afad3efef7bdc6ee38a25622429))
* advanced lazy-loading patterns for web bundle optimization ([#3235](https://github.com/lies-exposed/lies.exposed/issues/3235)) ([571c9b8](https://github.com/lies-exposed/lies.exposed/commit/571c9b8fca271601fa9e7d3c08f3c101a965a292))
* web request errors — stats, event payloads, pub/sub, and AI job result handling ([#3228](https://github.com/lies-exposed/lies.exposed/issues/3228)) ([f724796](https://github.com/lies-exposed/lies.exposed/commit/f7247962b33bdd04811fcf23863cbba3320e9caf))
* **web:** mobile layout refactor ([#3229](https://github.com/lies-exposed/lies.exposed/issues/3229)) ([1d5125f](https://github.com/lies-exposed/lies.exposed/commit/1d5125fb841c4b33f856c8d86b52066f991cc49c))

## [0.4.3](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.2...lies.exposed@0.4.3) (2026-02-22)


### Bug Fixes

* **admin:** dark theme palette ([#3222](https://github.com/lies-exposed/lies.exposed/issues/3222)) ([a000065](https://github.com/lies-exposed/lies.exposed/commit/a00006513826e557a5b2a81a0f67fb38cfbaf2a5))
* io namespace imports ([#3216](https://github.com/lies-exposed/lies.exposed/issues/3216)) ([0efdfc6](https://github.com/lies-exposed/lies.exposed/commit/0efdfc67a6b43d34a874a3b6fda8169d10486948))
* **web:** route matching order ([#3226](https://github.com/lies-exposed/lies.exposed/issues/3226)) ([4521a0e](https://github.com/lies-exposed/lies.exposed/commit/4521a0e01f42de0c79909b3fd9a894e382f7d2c6))


### Miscellaneous

* **workspace:** added design system definition and documentation ([#3220](https://github.com/lies-exposed/lies.exposed/issues/3220)) ([0399f5c](https://github.com/lies-exposed/lies.exposed/commit/0399f5ce1961a6e944a140eedff05f69dd165524))
* **workspace:** local https certificate ([#3219](https://github.com/lies-exposed/lies.exposed/issues/3219)) ([b7b597a](https://github.com/lies-exposed/lies.exposed/commit/b7b597ab4fbde0d977e9d1674be78364539d9b0e))

## [0.4.2](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.1...lies.exposed@0.4.2) (2026-02-19)


### Bug Fixes

* **api:** actor and group avatar find tools ([#3213](https://github.com/lies-exposed/lies.exposed/issues/3213)) ([0f87695](https://github.com/lies-exposed/lies.exposed/commit/0f87695676d0beabbc2ed843e2515361b10155a2))


### Miscellaneous

* typeorm pglite transaction isolation for e2e tests ([#2995](https://github.com/lies-exposed/lies.exposed/issues/2995)) ([0d4b307](https://github.com/lies-exposed/lies.exposed/commit/0d4b307089f1cc11b7741b2d4b4b5e8325d69119))

## [0.4.1](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.0...lies.exposed@0.4.1) (2026-02-18)


### Bug Fixes

* **agent:** multiprovider AI agent configuration ([#3206](https://github.com/lies-exposed/lies.exposed/issues/3206)) ([06920b4](https://github.com/lies-exposed/lies.exposed/commit/06920b4bf246b7c22f5c5acc9f9cd8b4909a1e13))
* chat providers and prompts ([#3208](https://github.com/lies-exposed/lies.exposed/issues/3208)) ([db9dbde](https://github.com/lies-exposed/lies.exposed/commit/db9dbdee889a3de0f8a358cb42d3090a305de07b))
* update README badges to match actual workflow names and fix broken link ([#3197](https://github.com/lies-exposed/lies.exposed/issues/3197)) ([1d73a79](https://github.com/lies-exposed/lies.exposed/commit/1d73a7902b873a5320eb055fa18c38cafcba5ec9))


### Miscellaneous

* errors refactor ([#3207](https://github.com/lies-exposed/lies.exposed/issues/3207)) ([ed74cee](https://github.com/lies-exposed/lies.exposed/commit/ed74ceea7c12764221f40d6f30f76c3a55e20373))

## [0.4.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.3.0...lies.exposed@0.4.0) (2026-02-15)


### Bug Fixes

* mcp tools ([#3188](https://github.com/lies-exposed/lies.exposed/issues/3188)) ([3b9a8ce](https://github.com/lies-exposed/lies.exposed/commit/3b9a8ceefe7ee7510820d039a3fea4de29f58cbd))
* optimize ESLint cache to improve CI performance ([#3190](https://github.com/lies-exposed/lies.exposed/issues/3190)) ([fa2b3f7](https://github.com/lies-exposed/lies.exposed/commit/fa2b3f702d0b185e622992b1aa8855d409337f1e))
* **worker:** increase worker pod memory limits for Puppeteer operations ([#3185](https://github.com/lies-exposed/lies.exposed/issues/3185)) ([a70f109](https://github.com/lies-exposed/lies.exposed/commit/a70f109782f2250e48961de3ba0487f8104f7f38))
* **worker:** wikipedia api ([#3187](https://github.com/lies-exposed/lies.exposed/issues/3187)) ([f463543](https://github.com/lies-exposed/lies.exposed/commit/f463543e9406640d8f04d8acdf17836068263872))


### Miscellaneous

* updated localai models and use GPU Intel v3 image ([#3196](https://github.com/lies-exposed/lies.exposed/issues/3196)) ([46a3dd6](https://github.com/lies-exposed/lies.exposed/commit/46a3dd686187c0f158436bf3fce971179b58dff8))

## [0.3.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.2.5...lies.exposed@0.3.0) (2026-02-11)


### Bug Fixes

* **workspace:** expose current version info ([#3166](https://github.com/lies-exposed/lies.exposed/issues/3166)) ([a2230f7](https://github.com/lies-exposed/lies.exposed/commit/a2230f7c37f90f0ced8dc272ccb861cd749e08bf))


### Miscellaneous

* bump storybook from 10.1.11 to 10.2.8 ([#3168](https://github.com/lies-exposed/lies.exposed/issues/3168)) ([8652d12](https://github.com/lies-exposed/lies.exposed/commit/8652d1219ce5877feb9a90bce51bdb2badc50620))
* ignore 'lib' and 'build' folders recursively to unload TS LSP server ([#3184](https://github.com/lies-exposed/lies.exposed/issues/3184)) ([f88b5d0](https://github.com/lies-exposed/lies.exposed/commit/f88b5d0b560a23fab8adc076f9de32e0c35ac89c))
* renamed cloudflared tunnel name to 'lies-exposed-tunnel' ([#3155](https://github.com/lies-exposed/lies.exposed/issues/3155)) ([f9d5f8a](https://github.com/lies-exposed/lies.exposed/commit/f9d5f8a19826273a91b943efd627d0b2ed89a817))
* **workspace:** knip issues with vitest configs ([#3183](https://github.com/lies-exposed/lies.exposed/issues/3183)) ([01180b8](https://github.com/lies-exposed/lies.exposed/commit/01180b83ada8d50165fce59869fcef49a632aa48))
* **workspace:** use cache for eslint ([#3164](https://github.com/lies-exposed/lies.exposed/issues/3164)) ([1584975](https://github.com/lies-exposed/lies.exposed/commit/1584975500ad8e1e916419bcedb4e4629e7c8cc3))

## [0.2.5](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.1.13...lies.exposed@0.2.5) (2026-01-30)


### Bug Fixes

* **agent:** provide searchWebTools in agent service ([#3045](https://github.com/lies-exposed/lies.exposed/issues/3045)) ([1191a71](https://github.com/lies-exposed/lies.exposed/commit/1191a713da3eb66fa59f4ce275fc7f6e88a47693))
* **agent:** support Anthropic AI provider ([#3115](https://github.com/lies-exposed/lies.exposed/issues/3115)) ([2952200](https://github.com/lies-exposed/lies.exposed/commit/29522002dc161e57dbac13af0e9c317a839cb4c5))
* **ai-bot:** remove loadDocs flow in favor of agent tools ([#3048](https://github.com/lies-exposed/lies.exposed/issues/3048)) ([144bb66](https://github.com/lies-exposed/lies.exposed/commit/144bb6671520d893e6f1975f995e589412f00838))
* **backend:** added brave provider for web searches ([#3044](https://github.com/lies-exposed/lies.exposed/issues/3044)) ([e1723b5](https://github.com/lies-exposed/lies.exposed/commit/e1723b5869cc4745cb885f0b3cab463863adc0f4))
* **backend:** fix SPA fallback route not matching root path in Express 5 ([#2974](https://github.com/lies-exposed/lies.exposed/issues/2974)) ([ce813ed](https://github.com/lies-exposed/lies.exposed/commit/ce813ed96b603325b85cbd1684796f4dc370aab9))
* **backend:** vite server helper catch-all path ([#2965](https://github.com/lies-exposed/lies.exposed/issues/2965)) ([20d2f06](https://github.com/lies-exposed/lies.exposed/commit/20d2f06410c4e38e36675b542707fc27416a9995))
* **eslint-config:** created new package with eslint config from @liexp/core ([#3118](https://github.com/lies-exposed/lies.exposed/issues/3118)) ([730d029](https://github.com/lies-exposed/lies.exposed/commit/730d029296f7e539f6db494488e83cf89d8fefd5))
* **ui:** use react-hook-form hooks to keep TextWithSlugInput values in syn ([#2971](https://github.com/lies-exposed/lies.exposed/issues/2971)) ([88f3f2d](https://github.com/lies-exposed/lies.exposed/commit/88f3f2d4a06e8b3a5a13574ee8b3686486247df2))
* update CI workflows and dependabot config ([#2931](https://github.com/lies-exposed/lies.exposed/issues/2931)) ([0ad010e](https://github.com/lies-exposed/lies.exposed/commit/0ad010ed4cc6ae8a830d58879b5e9272bd093290))


### Miscellaneous

* added 'actions: write' permission to release-please CI workflow ([#2927](https://github.com/lies-exposed/lies.exposed/issues/2927)) ([0f13154](https://github.com/lies-exposed/lies.exposed/commit/0f13154e031d8adf05ae18f54ed62670f867a895))
* added prompt to address review comments ([#2990](https://github.com/lies-exposed/lies.exposed/issues/2990)) ([bdeedef](https://github.com/lies-exposed/lies.exposed/commit/bdeedefa9aaed9ee2894ce24e23cda39697501ae))
* **admin:** added vitest configuration for e2e tests ([#2968](https://github.com/lies-exposed/lies.exposed/issues/2968)) ([6f6dd39](https://github.com/lies-exposed/lies.exposed/commit/6f6dd39b909dd637f501d3d8030deecd0fbc8dfd))
* **admin:** kubernetes deploy configuration ([#2960](https://github.com/lies-exposed/lies.exposed/issues/2960)) ([3397b37](https://github.com/lies-exposed/lies.exposed/commit/3397b37c356e71d01d3173125b34365de1e7c2d3))
* **admin:** renamed service to 'admin' ([#3035](https://github.com/lies-exposed/lies.exposed/issues/3035)) ([b88833a](https://github.com/lies-exposed/lies.exposed/commit/b88833a6a915bd0d9e0da639b034642b614a01eb))
* **admin:** setup custom HMR port for server ([#3051](https://github.com/lies-exposed/lies.exposed/issues/3051)) ([99ef38c](https://github.com/lies-exposed/lies.exposed/commit/99ef38c1d3f8b299341ed2df4dc9197eda0ef4be))
* **agent:** added e2e test for chat stream endpoint ([#3109](https://github.com/lies-exposed/lies.exposed/issues/3109)) ([ec1ea38](https://github.com/lies-exposed/lies.exposed/commit/ec1ea3807265b573f4677733bbdf0ebf022c9ba5))
* **agent:** expose service running on port 3003 to port 80 ([#2976](https://github.com/lies-exposed/lies.exposed/issues/2976)) ([7bed688](https://github.com/lies-exposed/lies.exposed/commit/7bed688fd7c75aee8d3cdc05d7c63c2f8166d771))
* **agent:** use [@ts-endpoint](https://github.com/ts-endpoint) stream endpoint definition ([#3112](https://github.com/lies-exposed/lies.exposed/issues/3112)) ([52c265d](https://github.com/lies-exposed/lies.exposed/commit/52c265d95ac581d7f61a17da19ed9cdf71833ae7))
* **api:** removed puppeteer and puppeteer-extra deps and dead code ([#3149](https://github.com/lies-exposed/lies.exposed/issues/3149)) ([1a6ddab](https://github.com/lies-exposed/lies.exposed/commit/1a6ddabb6a28d42727b94954035f197b4f3646e5))
* **backend:** moved node SSR logic from @liexp/ui ([#2967](https://github.com/lies-exposed/lies.exposed/issues/2967)) ([a6ed9f0](https://github.com/lies-exposed/lies.exposed/commit/a6ed9f0579033fbf556e805ea1ed4dda46cef899))
* bump pnpm from 10.28.0 to 10.28.1 ([#3074](https://github.com/lies-exposed/lies.exposed/issues/3074)) ([449492d](https://github.com/lies-exposed/lies.exposed/commit/449492de5d2088b42f5297a52fb2da38fb5cc429))
* copy @liexp/eslint-config in dev layers of docker images ([#3125](https://github.com/lies-exposed/lies.exposed/issues/3125)) ([4b0c0c4](https://github.com/lies-exposed/lies.exposed/commit/4b0c0c43e2fb1aa2e2b68448174542eb657eaca6))
* deploy of admin-web service ([#2963](https://github.com/lies-exposed/lies.exposed/issues/2963)) ([956f071](https://github.com/lies-exposed/lies.exposed/commit/956f0713d15f65b3c2ab3ca9ec16eb1457c00900))
* **deps-dev:** bump @tanstack/eslint-plugin-query from 5.83.1 to 5.91.2. ([#2914](https://github.com/lies-exposed/lies.exposed/issues/2914)) ([fa76a51](https://github.com/lies-exposed/lies.exposed/commit/fa76a51b3aa16eeab73b091337958cce0d90bf52))
* **deps-dev:** bump @types/d3-sankey from 0.12.4 to 0.12.5 ([#2938](https://github.com/lies-exposed/lies.exposed/issues/2938)) ([07de970](https://github.com/lies-exposed/lies.exposed/commit/07de97005cfc29b05b869d7eb048aa25945c0553))
* **deps-dev:** bump @types/lodash from 4.17.20 to 4.17.21 ([#2939](https://github.com/lies-exposed/lies.exposed/issues/2939)) ([d027f03](https://github.com/lies-exposed/lies.exposed/commit/d027f033cf9a7c631e1434a23851d3cdc99dd3a4))
* **deps-dev:** bump knip from 5.76.1 to 5.78.0 ([#2944](https://github.com/lies-exposed/lies.exposed/issues/2944)) ([d19cdb9](https://github.com/lies-exposed/lies.exposed/commit/d19cdb961f8644ac46bbfe721b036e2a8c70317b))
* **deps:** bump actions/cache from 4 to 5 ([#2936](https://github.com/lies-exposed/lies.exposed/issues/2936)) ([d33a087](https://github.com/lies-exposed/lies.exposed/commit/d33a08794e564867415fed644569d95c6b7248ee))
* **deps:** bump actions/checkout from 3 to 6 ([#2933](https://github.com/lies-exposed/lies.exposed/issues/2933)) ([89aa91a](https://github.com/lies-exposed/lies.exposed/commit/89aa91ad084bf6943da0fc2fcd0af8887c5436e0))
* **deps:** bump actions/download-artifact from 4 to 7 ([#2934](https://github.com/lies-exposed/lies.exposed/issues/2934)) ([f8b229e](https://github.com/lies-exposed/lies.exposed/commit/f8b229eaf1950196e8933992164157d4c3b7ceb1))
* **deps:** bump actions/setup-node in /.github/actions/install-deps ([#2947](https://github.com/lies-exposed/lies.exposed/issues/2947)) ([e939548](https://github.com/lies-exposed/lies.exposed/commit/e9395487a6b7539252dd692ffc38e06f69dd7d0d))
* **deps:** bump actions/upload-artifact from 4 to 6 ([#2932](https://github.com/lies-exposed/lies.exposed/issues/2932)) ([9fc526f](https://github.com/lies-exposed/lies.exposed/commit/9fc526f14d738c7a1eea0b7b525174985f7016de))
* **deps:** bump marocchino/validate-dependabot from 2 to 3 ([#2935](https://github.com/lies-exposed/lies.exposed/issues/2935)) ([ae8d0af](https://github.com/lies-exposed/lies.exposed/commit/ae8d0af6dea8a5e33df53be4f5cf19fced4bfb7c))
* **deps:** bump pdfjs-dist from 5.4.149 to 5.4.530 ([#2941](https://github.com/lies-exposed/lies.exposed/issues/2941)) ([3b64984](https://github.com/lies-exposed/lies.exposed/commit/3b64984ce77017e64481035ce98ef3411980cbc7))
* **deps:** bump typeorm from 0.3.27 to 0.3.28 ([#2937](https://github.com/lies-exposed/lies.exposed/issues/2937)) ([d4fb0d8](https://github.com/lies-exposed/lies.exposed/commit/d4fb0d80a1222e8c25942fac4e229b57bfa00576))
* **deps:** bump uuid from 11.1.0 to 13.0.0 ([#2940](https://github.com/lies-exposed/lies.exposed/issues/2940)) ([45a4e15](https://github.com/lies-exposed/lies.exposed/commit/45a4e15ec0bbfc5f0c8f803b3435c89708a5bb5f))
* **deps:** update dev dependencies ([#3036](https://github.com/lies-exposed/lies.exposed/issues/3036)) ([f2a56cc](https://github.com/lies-exposed/lies.exposed/commit/f2a56cc94fc740e7e60868997273d91401545839))
* **docs:** added comprehensive docs for packages and services ([#3122](https://github.com/lies-exposed/lies.exposed/issues/3122)) ([e7ea6fa](https://github.com/lies-exposed/lies.exposed/commit/e7ea6fa1786a14cd10b41f9da90c36a392836901))
* empty the manifest entries ([#2921](https://github.com/lies-exposed/lies.exposed/issues/2921)) ([25c6581](https://github.com/lies-exposed/lies.exposed/commit/25c658149a0762cbc013f3fb5380d0d200844985))
* ignore dependabot updates for node 25 types ([#3102](https://github.com/lies-exposed/lies.exposed/issues/3102)) ([1447d83](https://github.com/lies-exposed/lies.exposed/commit/1447d834c63bd33cca01e29284bafd2be4c9730e))
* include '.github/actions' directory in dependabot 'github-actions' ecosystem updates ([#2942](https://github.com/lies-exposed/lies.exposed/issues/2942)) ([6dc1d01](https://github.com/lies-exposed/lies.exposed/commit/6dc1d01449e7c9620eaa5c93de51042c3c58b650))
* include 'deps' and 'dev-deps' commit scope in workspace release changelog ([#3085](https://github.com/lies-exposed/lies.exposed/issues/3085)) ([f0485f2](https://github.com/lies-exposed/lies.exposed/commit/f0485f2656fa258687f5d11945c397b1a6990641))
* include 'worker' component in tag ([#2924](https://github.com/lies-exposed/lies.exposed/issues/2924)) ([8908374](https://github.com/lies-exposed/lies.exposed/commit/8908374073bcccce67ed1aad98b3005127166845))
* **io:** extract io codecs from @liexp/shared to new @liexp/io package ([#3088](https://github.com/lies-exposed/lies.exposed/issues/3088)) ([6be0b5f](https://github.com/lies-exposed/lies.exposed/commit/6be0b5f515a3b169ef9655996d155ce0fde69990))
* no-cache for the docker-build-and-push action ([#2959](https://github.com/lies-exposed/lies.exposed/issues/2959)) ([b71c60e](https://github.com/lies-exposed/lies.exposed/commit/b71c60e43ae202003fef7d028823955804853c1e))
* reference AGENTS.md directly in CLAUDE.md ([#3033](https://github.com/lies-exposed/lies.exposed/issues/3033)) ([c44e7fe](https://github.com/lies-exposed/lies.exposed/commit/c44e7fe1ad40c98732b173c6e0c9faaf810657ee))
* release  0.1.1 ([#2923](https://github.com/lies-exposed/lies.exposed/issues/2923)) ([a027e30](https://github.com/lies-exposed/lies.exposed/commit/a027e304508b1f02bad1db62d7471a8e0cd145ec))
* release  0.1.10 ([#3087](https://github.com/lies-exposed/lies.exposed/issues/3087)) ([533f416](https://github.com/lies-exposed/lies.exposed/commit/533f4165ee50af12d73fa1d6e36d43acd76957ee))
* release  0.1.11 ([#3110](https://github.com/lies-exposed/lies.exposed/issues/3110)) ([c90911d](https://github.com/lies-exposed/lies.exposed/commit/c90911d8a868e10c76b5c1204c3d9b6c89cd09fe))
* release  0.1.12 ([#3119](https://github.com/lies-exposed/lies.exposed/issues/3119)) ([f68b50a](https://github.com/lies-exposed/lies.exposed/commit/f68b50a33f518bdaf2cc1f0e6bbd3d610a1245a2))
* release  0.1.13 ([#3128](https://github.com/lies-exposed/lies.exposed/issues/3128)) ([12031de](https://github.com/lies-exposed/lies.exposed/commit/12031deda14ae5873eafbfddc46df96bf0f1f595))
* release  0.1.2 ([#2930](https://github.com/lies-exposed/lies.exposed/issues/2930)) ([c8bd7a9](https://github.com/lies-exposed/lies.exposed/commit/c8bd7a994c3f114807b00b8855a495e467dcf735))
* release  0.1.3 ([#2962](https://github.com/lies-exposed/lies.exposed/issues/2962)) ([8b5c010](https://github.com/lies-exposed/lies.exposed/commit/8b5c0104443fa67a48bf6f54ec2c9b65cb0662f7))
* release  0.1.4 ([#2964](https://github.com/lies-exposed/lies.exposed/issues/2964)) ([f506ebf](https://github.com/lies-exposed/lies.exposed/commit/f506ebfaea62f600e83be963ae872efba9c14917))
* release  0.1.5 ([#2975](https://github.com/lies-exposed/lies.exposed/issues/2975)) ([e674ffb](https://github.com/lies-exposed/lies.exposed/commit/e674ffb193fb2d78ee1762433d371cbe87725879))
* release  0.1.6 ([#2989](https://github.com/lies-exposed/lies.exposed/issues/2989)) ([f3a692b](https://github.com/lies-exposed/lies.exposed/commit/f3a692bc267c1c4d168c9bc02df5c307679dc843))
* release  0.1.7 ([#2999](https://github.com/lies-exposed/lies.exposed/issues/2999)) ([7b73dce](https://github.com/lies-exposed/lies.exposed/commit/7b73dce7b5e5aa202d8d972019f4676249ed7d54))
* release  0.1.8 ([#3026](https://github.com/lies-exposed/lies.exposed/issues/3026)) ([857453b](https://github.com/lies-exposed/lies.exposed/commit/857453b8c1b3960513723ab18b729a590cfe9dd6))
* release  0.1.9 ([#3047](https://github.com/lies-exposed/lies.exposed/issues/3047)) ([afa22b6](https://github.com/lies-exposed/lies.exposed/commit/afa22b62a34af2fe0d36f44e4e97ebeb450b3224))
* release please configuration for 0.1.1 ([#2922](https://github.com/lies-exposed/lies.exposed/issues/2922)) ([af5e724](https://github.com/lies-exposed/lies.exposed/commit/af5e724523e16c568186a4319eead49b294800e7))
* release-please unique tag ([#3151](https://github.com/lies-exposed/lies.exposed/issues/3151)) ([d2b852c](https://github.com/lies-exposed/lies.exposed/commit/d2b852c8ac126d96ccfccf59bef571c24c8cfb6c))
* removed 'actions: write' permission to release-please CI workflow ([#2958](https://github.com/lies-exposed/lies.exposed/issues/2958)) ([b257f80](https://github.com/lies-exposed/lies.exposed/commit/b257f800562bd8798a7f7713e200dd00ba38b889))
* removed path patterns for running pull-request workflow ([#3023](https://github.com/lies-exposed/lies.exposed/issues/3023)) ([ab0c64c](https://github.com/lies-exposed/lies.exposed/commit/ab0c64c3001b71dd0b41d3fe34aaa4a3cac4140c))
* set initial-version for release-please to 0.1.0 ([#2919](https://github.com/lies-exposed/lies.exposed/issues/2919)) ([cc8ad2f](https://github.com/lies-exposed/lies.exposed/commit/cc8ad2f1223b7b385daca3bef44acfcbf22ac212))
* **shared:** added unit tests for helpers and utils ([#3090](https://github.com/lies-exposed/lies.exposed/issues/3090)) ([f1a6f7a](https://github.com/lies-exposed/lies.exposed/commit/f1a6f7aad7c86906d293a4f9ee6d7e92bc1d71d9))
* **shared:** merge task utils in fp utils ([#3127](https://github.com/lies-exposed/lies.exposed/issues/3127)) ([dd4f906](https://github.com/lies-exposed/lies.exposed/commit/dd4f90624ef87b5864bfb009cc356f8df683470a))
* split initial docs into sub documents and sub sections ([#3130](https://github.com/lies-exposed/lies.exposed/issues/3130)) ([1609fc7](https://github.com/lies-exposed/lies.exposed/commit/1609fc728dd60cb72690d4151c12ce73b6085507))
* **storybook:** bump the storybook group from 10.1.10 to 10.1.11 ([#2912](https://github.com/lies-exposed/lies.exposed/issues/2912)) ([b9286ae](https://github.com/lies-exposed/lies.exposed/commit/b9286aefa5ac3039bfe9155a4fb9176a6d7e9f77))
* **storybook:** keep track of .env.prod ([#3137](https://github.com/lies-exposed/lies.exposed/issues/3137)) ([05fc3d6](https://github.com/lies-exposed/lies.exposed/commit/05fc3d6ea7e257a874644dff1ce8484bc535a6a5))
* **storybook:** sync build output on minio and serve via nginx ([#3131](https://github.com/lies-exposed/lies.exposed/issues/3131)) ([194ccda](https://github.com/lies-exposed/lies.exposed/commit/194ccda0f8f2d7d3408f9d1cdb46ced05babb98f))
* use changelog-type default for bootstrap ([#2920](https://github.com/lies-exposed/lies.exposed/issues/2920)) ([3e761cb](https://github.com/lies-exposed/lies.exposed/commit/3e761cbb6384501ceae5336916fed3ab59158edb))
* **web:** added vitest configuration for e2e tests ([#2969](https://github.com/lies-exposed/lies.exposed/issues/2969)) ([01a18be](https://github.com/lies-exposed/lies.exposed/commit/01a18bead95bb71e842ccbd57441987f2934e295))
* **web:** removed unused files ([#3049](https://github.com/lies-exposed/lies.exposed/issues/3049)) ([591a382](https://github.com/lies-exposed/lies.exposed/commit/591a382ff290dc71b790d471f5c56d1b22231866))
* **worker:** proper mocks initialization for e2e tests ([#2998](https://github.com/lies-exposed/lies.exposed/issues/2998)) ([4619599](https://github.com/lies-exposed/lies.exposed/commit/4619599251bb8eca66c3a35ad17d10e0f9c3d2a9))
* **workspace:** added agent instruction to connect to prod cluster with kubectl ([#3000](https://github.com/lies-exposed/lies.exposed/issues/3000)) ([550c9b7](https://github.com/lies-exposed/lies.exposed/commit/550c9b772c545677ae48c2ac1de15a281bf98fae))
* **workspace:** added pg and playwright MCP server configurations ([#2977](https://github.com/lies-exposed/lies.exposed/issues/2977)) ([bcfc088](https://github.com/lies-exposed/lies.exposed/commit/bcfc088252c710967199673566f88f23c12a6263))
* **workspace:** added script to lint only changed file ([#3054](https://github.com/lies-exposed/lies.exposed/issues/3054)) ([ae6c2b3](https://github.com/lies-exposed/lies.exposed/commit/ae6c2b3696f11a51a1dc88a712eeefa9800fd763))
* **workspace:** always update root tag with release-please ([#2992](https://github.com/lies-exposed/lies.exposed/issues/2992)) ([b849a58](https://github.com/lies-exposed/lies.exposed/commit/b849a58eaa9a7ccda1cfa2c7466d98f9d164bbfd))
* **workspace:** avoid commenting the addressed comments in PR ([#3018](https://github.com/lies-exposed/lies.exposed/issues/3018)) ([5f828af](https://github.com/lies-exposed/lies.exposed/commit/5f828afdb4af793bd62081acc4df0715c462a6d2))
* **workspace:** bump @vitest/coverage-v8 from 4.0.4 to 4.0.16 ([#3022](https://github.com/lies-exposed/lies.exposed/issues/3022)) ([47b86a0](https://github.com/lies-exposed/lies.exposed/commit/47b86a0e900da93df633ef3efb14e30bf46a170a))
* **workspace:** bump dev dependencies ([#3070](https://github.com/lies-exposed/lies.exposed/issues/3070)) ([e49cb92](https://github.com/lies-exposed/lies.exposed/commit/e49cb9211fca3e425d804eb4891efddec88752b5))
* **workspace:** bump nginx image for telegram.liexp.dev to 1.27.1-alpine ([#3065](https://github.com/lies-exposed/lies.exposed/issues/3065)) ([92cf396](https://github.com/lies-exposed/lies.exposed/commit/92cf39664727bf87b94d146f1c53a1c61111eef2))
* **workspace:** bump pnpm from 10.26.0 to 10.28.0 ([#3052](https://github.com/lies-exposed/lies.exposed/issues/3052)) ([8b1b474](https://github.com/lies-exposed/lies.exposed/commit/8b1b4740e2978b495d11f4d05320481abf4fefe0))
* **workspace:** bump supertest from 7.1.0 to 7.2.2 ([#3027](https://github.com/lies-exposed/lies.exposed/issues/3027)) ([7b7ece9](https://github.com/lies-exposed/lies.exposed/commit/7b7ece9e22aa502a13b44d2c3e5171803b32e0c1))
* **workspace:** bump the vite group across 8 directories with 2 updates ([#2894](https://github.com/lies-exposed/lies.exposed/issues/2894)) ([9b335af](https://github.com/lies-exposed/lies.exposed/commit/9b335afd53d543e8225464c7cb93d62986bb8b9b))
* **workspace:** ci workflow caching and actions improvements ([#3147](https://github.com/lies-exposed/lies.exposed/issues/3147)) ([1b06cd8](https://github.com/lies-exposed/lies.exposed/commit/1b06cd8df64f4c2e23430ec9e628482aceada95a))
* **workspace:** configure workspace MCP servers ([#2996](https://github.com/lies-exposed/lies.exposed/issues/2996)) ([6de314c](https://github.com/lies-exposed/lies.exposed/commit/6de314c567ea07bb95b60c8a9214b0a981fc75e9))
* **workspace:** deploy storybook only on release-please PR merge ([#3145](https://github.com/lies-exposed/lies.exposed/issues/3145)) ([2fccc38](https://github.com/lies-exposed/lies.exposed/commit/2fccc38ceb43d2d1581a53c357f342cb177e1228))
* **workspace:** disabled watch as default for running tests ([#2982](https://github.com/lies-exposed/lies.exposed/issues/2982)) ([abc2ea9](https://github.com/lies-exposed/lies.exposed/commit/abc2ea983764205742b91dfffaa5f404ad138e81))
* **workspace:** install tslib in dev deps ([#3050](https://github.com/lies-exposed/lies.exposed/issues/3050)) ([04449d3](https://github.com/lies-exposed/lies.exposed/commit/04449d397105a76742d10c9cfd0c67b033fbe99b))
* **workspace:** only lint and build changed packages on pre-push ([#2993](https://github.com/lies-exposed/lies.exposed/issues/2993)) ([6702c26](https://github.com/lies-exposed/lies.exposed/commit/6702c264806f60b79b52454ad9a0b1bee9261c08))
* **workspace:** pnpm overrides for zod@^4 ([#3042](https://github.com/lies-exposed/lies.exposed/issues/3042)) ([334ef1d](https://github.com/lies-exposed/lies.exposed/commit/334ef1d9ab455ba643a561e39daed4f1a8eda60e))
* **workspace:** reduced k8s services resources ([#3126](https://github.com/lies-exposed/lies.exposed/issues/3126)) ([68fe9d7](https://github.com/lies-exposed/lies.exposed/commit/68fe9d706263710e5713538f5d03d676312293ab))
* **workspace:** renamed storybook package to @liexp/storybook ([#2925](https://github.com/lies-exposed/lies.exposed/issues/2925)) ([0143865](https://github.com/lies-exposed/lies.exposed/commit/014386568140ef6c362f289936e036de07fe077c))
* **workspace:** run knip-report CI job when packages@liexp/* or services/* have detected changes ([#3004](https://github.com/lies-exposed/lies.exposed/issues/3004)) ([0020ca3](https://github.com/lies-exposed/lies.exposed/commit/0020ca3b62e27140c1f33379ea6889295ac7a2b4))
* **workspace:** set correct component selector for db-dump and db-prune jobs ([#3132](https://github.com/lies-exposed/lies.exposed/issues/3132)) ([029d461](https://github.com/lies-exposed/lies.exposed/commit/029d46113660a533e0bc922ae83ca993fe396de6))
* **workspace:** setup linked-versions plugin for release-please ([#3113](https://github.com/lies-exposed/lies.exposed/issues/3113)) ([51ab56f](https://github.com/lies-exposed/lies.exposed/commit/51ab56f2ebaaaefe351019d26021ccee1a004b81))
* **workspace:** support only current architecture with pnpm ([#3028](https://github.com/lies-exposed/lies.exposed/issues/3028)) ([ea983bc](https://github.com/lies-exposed/lies.exposed/commit/ea983bc5e2a50a008117b3c46ed1eb25b37fe62b))
* **workspace:** updated copilot instructions ([#2929](https://github.com/lies-exposed/lies.exposed/issues/2929)) ([f22cf1a](https://github.com/lies-exposed/lies.exposed/commit/f22cf1af661d536134cb9ec27737eb8bbefd53eb))

## [0.1.13](https://github.com/lies-exposed/lies.exposed/compare/0.1.12...0.1.13) (2026-01-28)


### Miscellaneous

* **shared:** merge task utils in fp utils ([#3127](https://github.com/lies-exposed/lies.exposed/issues/3127)) ([dd4f906](https://github.com/lies-exposed/lies.exposed/commit/dd4f90624ef87b5864bfb009cc356f8df683470a))
* split initial docs into sub documents and sub sections ([#3130](https://github.com/lies-exposed/lies.exposed/issues/3130)) ([1609fc7](https://github.com/lies-exposed/lies.exposed/commit/1609fc728dd60cb72690d4151c12ce73b6085507))
* **storybook:** keep track of .env.prod ([#3137](https://github.com/lies-exposed/lies.exposed/issues/3137)) ([05fc3d6](https://github.com/lies-exposed/lies.exposed/commit/05fc3d6ea7e257a874644dff1ce8484bc535a6a5))
* **storybook:** sync build output on minio and serve via nginx ([#3131](https://github.com/lies-exposed/lies.exposed/issues/3131)) ([194ccda](https://github.com/lies-exposed/lies.exposed/commit/194ccda0f8f2d7d3408f9d1cdb46ced05babb98f))
* **workspace:** deploy storybook only on release-please PR merge ([#3145](https://github.com/lies-exposed/lies.exposed/issues/3145)) ([2fccc38](https://github.com/lies-exposed/lies.exposed/commit/2fccc38ceb43d2d1581a53c357f342cb177e1228))
* **workspace:** reduced k8s services resources ([#3126](https://github.com/lies-exposed/lies.exposed/issues/3126)) ([68fe9d7](https://github.com/lies-exposed/lies.exposed/commit/68fe9d706263710e5713538f5d03d676312293ab))
* **workspace:** set correct component selector for db-dump and db-prune jobs ([#3132](https://github.com/lies-exposed/lies.exposed/issues/3132)) ([029d461](https://github.com/lies-exposed/lies.exposed/commit/029d46113660a533e0bc922ae83ca993fe396de6))

## [0.1.12](https://github.com/lies-exposed/lies.exposed/compare/0.1.11...0.1.12) (2026-01-24)


### Bug Fixes

* **eslint-config:** created new package with eslint config from @liexp/core ([#3118](https://github.com/lies-exposed/lies.exposed/issues/3118)) ([730d029](https://github.com/lies-exposed/lies.exposed/commit/730d029296f7e539f6db494488e83cf89d8fefd5))


### Miscellaneous

* **docs:** added comprehensive docs for packages and services ([#3122](https://github.com/lies-exposed/lies.exposed/issues/3122)) ([e7ea6fa](https://github.com/lies-exposed/lies.exposed/commit/e7ea6fa1786a14cd10b41f9da90c36a392836901))

## [0.1.11](https://github.com/lies-exposed/lies.exposed/compare/0.1.10...0.1.11) (2026-01-23)


### Bug Fixes

* **agent:** support Anthropic AI provider ([#3115](https://github.com/lies-exposed/lies.exposed/issues/3115)) ([2952200](https://github.com/lies-exposed/lies.exposed/commit/29522002dc161e57dbac13af0e9c317a839cb4c5))


### Miscellaneous

* **agent:** added e2e test for chat stream endpoint ([#3109](https://github.com/lies-exposed/lies.exposed/issues/3109)) ([ec1ea38](https://github.com/lies-exposed/lies.exposed/commit/ec1ea3807265b573f4677733bbdf0ebf022c9ba5))
* **agent:** use [@ts-endpoint](https://github.com/ts-endpoint) stream endpoint definition ([#3112](https://github.com/lies-exposed/lies.exposed/issues/3112)) ([52c265d](https://github.com/lies-exposed/lies.exposed/commit/52c265d95ac581d7f61a17da19ed9cdf71833ae7))

## [0.1.10](https://github.com/lies-exposed/lies.exposed/compare/0.1.9...0.1.10) (2026-01-21)


### Miscellaneous

* **deps:** bump uuid from 11.1.0 to 13.0.0 ([#2940](https://github.com/lies-exposed/lies.exposed/issues/2940)) ([45a4e15](https://github.com/lies-exposed/lies.exposed/commit/45a4e15ec0bbfc5f0c8f803b3435c89708a5bb5f))
* ignore dependabot updates for node 25 types ([#3102](https://github.com/lies-exposed/lies.exposed/issues/3102)) ([1447d83](https://github.com/lies-exposed/lies.exposed/commit/1447d834c63bd33cca01e29284bafd2be4c9730e))
* include 'deps' and 'dev-deps' commit scope in workspace release changelog ([#3085](https://github.com/lies-exposed/lies.exposed/issues/3085)) ([f0485f2](https://github.com/lies-exposed/lies.exposed/commit/f0485f2656fa258687f5d11945c397b1a6990641))
* **io:** extract io codecs from @liexp/shared to new @liexp/io package ([#3088](https://github.com/lies-exposed/lies.exposed/issues/3088)) ([6be0b5f](https://github.com/lies-exposed/lies.exposed/commit/6be0b5f515a3b169ef9655996d155ce0fde69990))
* **shared:** added unit tests for helpers and utils ([#3090](https://github.com/lies-exposed/lies.exposed/issues/3090)) ([f1a6f7a](https://github.com/lies-exposed/lies.exposed/commit/f1a6f7aad7c86906d293a4f9ee6d7e92bc1d71d9))

## [0.1.9](https://github.com/lies-exposed/lies.exposed/compare/0.1.8...0.1.9) (2026-01-19)


### Bug Fixes

* **ai-bot:** remove loadDocs flow in favor of agent tools ([#3048](https://github.com/lies-exposed/lies.exposed/issues/3048)) ([144bb66](https://github.com/lies-exposed/lies.exposed/commit/144bb6671520d893e6f1975f995e589412f00838))


### Miscellaneous

* **admin:** setup custom HMR port for server ([#3051](https://github.com/lies-exposed/lies.exposed/issues/3051)) ([99ef38c](https://github.com/lies-exposed/lies.exposed/commit/99ef38c1d3f8b299341ed2df4dc9197eda0ef4be))
* bump pnpm from 10.28.0 to 10.28.1 ([#3074](https://github.com/lies-exposed/lies.exposed/issues/3074)) ([449492d](https://github.com/lies-exposed/lies.exposed/commit/449492de5d2088b42f5297a52fb2da38fb5cc429))
* **web:** removed unused files ([#3049](https://github.com/lies-exposed/lies.exposed/issues/3049)) ([591a382](https://github.com/lies-exposed/lies.exposed/commit/591a382ff290dc71b790d471f5c56d1b22231866))
* **workspace:** added script to lint only changed file ([#3054](https://github.com/lies-exposed/lies.exposed/issues/3054)) ([ae6c2b3](https://github.com/lies-exposed/lies.exposed/commit/ae6c2b3696f11a51a1dc88a712eeefa9800fd763))
* **workspace:** bump dev dependencies ([#3070](https://github.com/lies-exposed/lies.exposed/issues/3070)) ([e49cb92](https://github.com/lies-exposed/lies.exposed/commit/e49cb9211fca3e425d804eb4891efddec88752b5))
* **workspace:** bump nginx image for telegram.liexp.dev to 1.27.1-alpine ([#3065](https://github.com/lies-exposed/lies.exposed/issues/3065)) ([92cf396](https://github.com/lies-exposed/lies.exposed/commit/92cf39664727bf87b94d146f1c53a1c61111eef2))
* **workspace:** bump pnpm from 10.26.0 to 10.28.0 ([#3052](https://github.com/lies-exposed/lies.exposed/issues/3052)) ([8b1b474](https://github.com/lies-exposed/lies.exposed/commit/8b1b4740e2978b495d11f4d05320481abf4fefe0))
* **workspace:** install tslib in dev deps ([#3050](https://github.com/lies-exposed/lies.exposed/issues/3050)) ([04449d3](https://github.com/lies-exposed/lies.exposed/commit/04449d397105a76742d10c9cfd0c67b033fbe99b))

## [0.1.8](https://github.com/lies-exposed/lies.exposed/compare/0.1.7...0.1.8) (2026-01-11)


### Bug Fixes

* **agent:** provide searchWebTools in agent service ([#3045](https://github.com/lies-exposed/lies.exposed/issues/3045)) ([1191a71](https://github.com/lies-exposed/lies.exposed/commit/1191a713da3eb66fa59f4ce275fc7f6e88a47693))
* **backend:** added brave provider for web searches ([#3044](https://github.com/lies-exposed/lies.exposed/issues/3044)) ([e1723b5](https://github.com/lies-exposed/lies.exposed/commit/e1723b5869cc4745cb885f0b3cab463863adc0f4))


### Miscellaneous

* **admin:** renamed service to 'admin' ([#3035](https://github.com/lies-exposed/lies.exposed/issues/3035)) ([b88833a](https://github.com/lies-exposed/lies.exposed/commit/b88833a6a915bd0d9e0da639b034642b614a01eb))
* **deps:** update dev dependencies ([#3036](https://github.com/lies-exposed/lies.exposed/issues/3036)) ([f2a56cc](https://github.com/lies-exposed/lies.exposed/commit/f2a56cc94fc740e7e60868997273d91401545839))
* reference AGENTS.md directly in CLAUDE.md ([#3033](https://github.com/lies-exposed/lies.exposed/issues/3033)) ([c44e7fe](https://github.com/lies-exposed/lies.exposed/commit/c44e7fe1ad40c98732b173c6e0c9faaf810657ee))
* **workspace:** bump supertest from 7.1.0 to 7.2.2 ([#3027](https://github.com/lies-exposed/lies.exposed/issues/3027)) ([7b7ece9](https://github.com/lies-exposed/lies.exposed/commit/7b7ece9e22aa502a13b44d2c3e5171803b32e0c1))
* **workspace:** pnpm overrides for zod@^4 ([#3042](https://github.com/lies-exposed/lies.exposed/issues/3042)) ([334ef1d](https://github.com/lies-exposed/lies.exposed/commit/334ef1d9ab455ba643a561e39daed4f1a8eda60e))
* **workspace:** support only current architecture with pnpm ([#3028](https://github.com/lies-exposed/lies.exposed/issues/3028)) ([ea983bc](https://github.com/lies-exposed/lies.exposed/commit/ea983bc5e2a50a008117b3c46ed1eb25b37fe62b))

## [0.1.7](https://github.com/lies-exposed/lies.exposed/compare/0.1.6...0.1.7) (2026-01-07)


### Miscellaneous

* removed path patterns for running pull-request workflow ([#3023](https://github.com/lies-exposed/lies.exposed/issues/3023)) ([ab0c64c](https://github.com/lies-exposed/lies.exposed/commit/ab0c64c3001b71dd0b41d3fe34aaa4a3cac4140c))
* **worker:** proper mocks initialization for e2e tests ([#2998](https://github.com/lies-exposed/lies.exposed/issues/2998)) ([4619599](https://github.com/lies-exposed/lies.exposed/commit/4619599251bb8eca66c3a35ad17d10e0f9c3d2a9))
* **workspace:** added agent instruction to connect to prod cluster with kubectl ([#3000](https://github.com/lies-exposed/lies.exposed/issues/3000)) ([550c9b7](https://github.com/lies-exposed/lies.exposed/commit/550c9b772c545677ae48c2ac1de15a281bf98fae))
* **workspace:** avoid commenting the addressed comments in PR ([#3018](https://github.com/lies-exposed/lies.exposed/issues/3018)) ([5f828af](https://github.com/lies-exposed/lies.exposed/commit/5f828afdb4af793bd62081acc4df0715c462a6d2))
* **workspace:** bump @vitest/coverage-v8 from 4.0.4 to 4.0.16 ([#3022](https://github.com/lies-exposed/lies.exposed/issues/3022)) ([47b86a0](https://github.com/lies-exposed/lies.exposed/commit/47b86a0e900da93df633ef3efb14e30bf46a170a))
* **workspace:** run knip-report CI job when packages@liexp/* or services/* have detected changes ([#3004](https://github.com/lies-exposed/lies.exposed/issues/3004)) ([0020ca3](https://github.com/lies-exposed/lies.exposed/commit/0020ca3b62e27140c1f33379ea6889295ac7a2b4))

## [0.1.6](https://github.com/lies-exposed/lies.exposed/compare/0.1.5...0.1.6) (2026-01-05)


### Miscellaneous

* added prompt to address review comments ([#2990](https://github.com/lies-exposed/lies.exposed/issues/2990)) ([bdeedef](https://github.com/lies-exposed/lies.exposed/commit/bdeedefa9aaed9ee2894ce24e23cda39697501ae))
* **workspace:** always update root tag with release-please ([#2992](https://github.com/lies-exposed/lies.exposed/issues/2992)) ([b849a58](https://github.com/lies-exposed/lies.exposed/commit/b849a58eaa9a7ccda1cfa2c7466d98f9d164bbfd))
* **workspace:** configure workspace MCP servers ([#2996](https://github.com/lies-exposed/lies.exposed/issues/2996)) ([6de314c](https://github.com/lies-exposed/lies.exposed/commit/6de314c567ea07bb95b60c8a9214b0a981fc75e9))
* **workspace:** only lint and build changed packages on pre-push ([#2993](https://github.com/lies-exposed/lies.exposed/issues/2993)) ([6702c26](https://github.com/lies-exposed/lies.exposed/commit/6702c264806f60b79b52454ad9a0b1bee9261c08))

## [0.1.5](https://github.com/lies-exposed/lies.exposed/compare/0.1.4...0.1.5) (2026-01-05)


### Bug Fixes

* **backend:** fix SPA fallback route not matching root path in Express 5 ([#2974](https://github.com/lies-exposed/lies.exposed/issues/2974)) ([ce813ed](https://github.com/lies-exposed/lies.exposed/commit/ce813ed96b603325b85cbd1684796f4dc370aab9))


### Miscellaneous

* **agent:** expose service running on port 3003 to port 80 ([#2976](https://github.com/lies-exposed/lies.exposed/issues/2976)) ([7bed688](https://github.com/lies-exposed/lies.exposed/commit/7bed688fd7c75aee8d3cdc05d7c63c2f8166d771))
* **workspace:** added pg and playwright MCP server configurations ([#2977](https://github.com/lies-exposed/lies.exposed/issues/2977)) ([bcfc088](https://github.com/lies-exposed/lies.exposed/commit/bcfc088252c710967199673566f88f23c12a6263))
* **workspace:** disabled watch as default for running tests ([#2982](https://github.com/lies-exposed/lies.exposed/issues/2982)) ([abc2ea9](https://github.com/lies-exposed/lies.exposed/commit/abc2ea983764205742b91dfffaa5f404ad138e81))

## [0.1.4](https://github.com/lies-exposed/lies.exposed/compare/0.1.3...0.1.4) (2026-01-03)


### Bug Fixes

* **backend:** vite server helper catch-all path ([#2965](https://github.com/lies-exposed/lies.exposed/issues/2965)) ([20d2f06](https://github.com/lies-exposed/lies.exposed/commit/20d2f06410c4e38e36675b542707fc27416a9995))
* **ui:** use react-hook-form hooks to keep TextWithSlugInput values in syn ([#2971](https://github.com/lies-exposed/lies.exposed/issues/2971)) ([88f3f2d](https://github.com/lies-exposed/lies.exposed/commit/88f3f2d4a06e8b3a5a13574ee8b3686486247df2))


### Miscellaneous

* **admin:** added vitest configuration for e2e tests ([#2968](https://github.com/lies-exposed/lies.exposed/issues/2968)) ([6f6dd39](https://github.com/lies-exposed/lies.exposed/commit/6f6dd39b909dd637f501d3d8030deecd0fbc8dfd))
* **backend:** moved node SSR logic from @liexp/ui ([#2967](https://github.com/lies-exposed/lies.exposed/issues/2967)) ([a6ed9f0](https://github.com/lies-exposed/lies.exposed/commit/a6ed9f0579033fbf556e805ea1ed4dda46cef899))
* deploy of admin-web service ([#2963](https://github.com/lies-exposed/lies.exposed/issues/2963)) ([956f071](https://github.com/lies-exposed/lies.exposed/commit/956f0713d15f65b3c2ab3ca9ec16eb1457c00900))
* **web:** added vitest configuration for e2e tests ([#2969](https://github.com/lies-exposed/lies.exposed/issues/2969)) ([01a18be](https://github.com/lies-exposed/lies.exposed/commit/01a18bead95bb71e842ccbd57441987f2934e295))

## [0.1.3](https://github.com/lies-exposed/lies.exposed/compare/0.1.2...0.1.3) (2026-01-01)


### Miscellaneous

* **admin:** kubernetes deploy configuration ([#2960](https://github.com/lies-exposed/lies.exposed/issues/2960)) ([3397b37](https://github.com/lies-exposed/lies.exposed/commit/3397b37c356e71d01d3173125b34365de1e7c2d3))

## [0.1.2](https://github.com/lies-exposed/lies.exposed/compare/0.1.1...0.1.2) (2026-01-01)


### Bug Fixes

* update CI workflows and dependabot config ([#2931](https://github.com/lies-exposed/lies.exposed/issues/2931)) ([0ad010e](https://github.com/lies-exposed/lies.exposed/commit/0ad010ed4cc6ae8a830d58879b5e9272bd093290))


### Miscellaneous

* added 'actions: write' permission to release-please CI workflow ([#2927](https://github.com/lies-exposed/lies.exposed/issues/2927)) ([0f13154](https://github.com/lies-exposed/lies.exposed/commit/0f13154e031d8adf05ae18f54ed62670f867a895))
* **deps-dev:** bump @types/d3-sankey from 0.12.4 to 0.12.5 ([#2938](https://github.com/lies-exposed/lies.exposed/issues/2938)) ([07de970](https://github.com/lies-exposed/lies.exposed/commit/07de97005cfc29b05b869d7eb048aa25945c0553))
* **deps-dev:** bump @types/lodash from 4.17.20 to 4.17.21 ([#2939](https://github.com/lies-exposed/lies.exposed/issues/2939)) ([d027f03](https://github.com/lies-exposed/lies.exposed/commit/d027f033cf9a7c631e1434a23851d3cdc99dd3a4))
* **deps-dev:** bump knip from 5.76.1 to 5.78.0 ([#2944](https://github.com/lies-exposed/lies.exposed/issues/2944)) ([d19cdb9](https://github.com/lies-exposed/lies.exposed/commit/d19cdb961f8644ac46bbfe721b036e2a8c70317b))
* **deps:** bump actions/cache from 4 to 5 ([#2936](https://github.com/lies-exposed/lies.exposed/issues/2936)) ([d33a087](https://github.com/lies-exposed/lies.exposed/commit/d33a08794e564867415fed644569d95c6b7248ee))
* **deps:** bump actions/checkout from 3 to 6 ([#2933](https://github.com/lies-exposed/lies.exposed/issues/2933)) ([89aa91a](https://github.com/lies-exposed/lies.exposed/commit/89aa91ad084bf6943da0fc2fcd0af8887c5436e0))
* **deps:** bump actions/download-artifact from 4 to 7 ([#2934](https://github.com/lies-exposed/lies.exposed/issues/2934)) ([f8b229e](https://github.com/lies-exposed/lies.exposed/commit/f8b229eaf1950196e8933992164157d4c3b7ceb1))
* **deps:** bump actions/setup-node in /.github/actions/install-deps ([#2947](https://github.com/lies-exposed/lies.exposed/issues/2947)) ([e939548](https://github.com/lies-exposed/lies.exposed/commit/e9395487a6b7539252dd692ffc38e06f69dd7d0d))
* **deps:** bump actions/upload-artifact from 4 to 6 ([#2932](https://github.com/lies-exposed/lies.exposed/issues/2932)) ([9fc526f](https://github.com/lies-exposed/lies.exposed/commit/9fc526f14d738c7a1eea0b7b525174985f7016de))
* **deps:** bump marocchino/validate-dependabot from 2 to 3 ([#2935](https://github.com/lies-exposed/lies.exposed/issues/2935)) ([ae8d0af](https://github.com/lies-exposed/lies.exposed/commit/ae8d0af6dea8a5e33df53be4f5cf19fced4bfb7c))
* **deps:** bump pdfjs-dist from 5.4.149 to 5.4.530 ([#2941](https://github.com/lies-exposed/lies.exposed/issues/2941)) ([3b64984](https://github.com/lies-exposed/lies.exposed/commit/3b64984ce77017e64481035ce98ef3411980cbc7))
* **deps:** bump typeorm from 0.3.27 to 0.3.28 ([#2937](https://github.com/lies-exposed/lies.exposed/issues/2937)) ([d4fb0d8](https://github.com/lies-exposed/lies.exposed/commit/d4fb0d80a1222e8c25942fac4e229b57bfa00576))
* include '.github/actions' directory in dependabot 'github-actions' ecosystem updates ([#2942](https://github.com/lies-exposed/lies.exposed/issues/2942)) ([6dc1d01](https://github.com/lies-exposed/lies.exposed/commit/6dc1d01449e7c9620eaa5c93de51042c3c58b650))
* no-cache for the docker-build-and-push action ([#2959](https://github.com/lies-exposed/lies.exposed/issues/2959)) ([b71c60e](https://github.com/lies-exposed/lies.exposed/commit/b71c60e43ae202003fef7d028823955804853c1e))
* removed 'actions: write' permission to release-please CI workflow ([#2958](https://github.com/lies-exposed/lies.exposed/issues/2958)) ([b257f80](https://github.com/lies-exposed/lies.exposed/commit/b257f800562bd8798a7f7713e200dd00ba38b889))
* **workspace:** updated copilot instructions ([#2929](https://github.com/lies-exposed/lies.exposed/issues/2929)) ([f22cf1a](https://github.com/lies-exposed/lies.exposed/commit/f22cf1af661d536134cb9ec27737eb8bbefd53eb))

## [0.1.1](https://github.com/lies-exposed/lies.exposed/compare/0.1.0...0.1.1) (2025-12-30)


### Miscellaneous

* **deps-dev:** bump @tanstack/eslint-plugin-query from 5.83.1 to 5.91.2. ([#2914](https://github.com/lies-exposed/lies.exposed/issues/2914)) ([fa76a51](https://github.com/lies-exposed/lies.exposed/commit/fa76a51b3aa16eeab73b091337958cce0d90bf52))
* empty the manifest entries ([#2921](https://github.com/lies-exposed/lies.exposed/issues/2921)) ([25c6581](https://github.com/lies-exposed/lies.exposed/commit/25c658149a0762cbc013f3fb5380d0d200844985))
* include 'worker' component in tag ([#2924](https://github.com/lies-exposed/lies.exposed/issues/2924)) ([8908374](https://github.com/lies-exposed/lies.exposed/commit/8908374073bcccce67ed1aad98b3005127166845))
* release please configuration for 0.1.1 ([#2922](https://github.com/lies-exposed/lies.exposed/issues/2922)) ([af5e724](https://github.com/lies-exposed/lies.exposed/commit/af5e724523e16c568186a4319eead49b294800e7))
* set initial-version for release-please to 0.1.0 ([#2919](https://github.com/lies-exposed/lies.exposed/issues/2919)) ([cc8ad2f](https://github.com/lies-exposed/lies.exposed/commit/cc8ad2f1223b7b385daca3bef44acfcbf22ac212))
* **storybook:** bump the storybook group from 10.1.10 to 10.1.11 ([#2912](https://github.com/lies-exposed/lies.exposed/issues/2912)) ([b9286ae](https://github.com/lies-exposed/lies.exposed/commit/b9286aefa5ac3039bfe9155a4fb9176a6d7e9f77))
* use changelog-type default for bootstrap ([#2920](https://github.com/lies-exposed/lies.exposed/issues/2920)) ([3e761cb](https://github.com/lies-exposed/lies.exposed/commit/3e761cbb6384501ceae5336916fed3ab59158edb))
* **workspace:** bump the vite group across 8 directories with 2 updates ([#2894](https://github.com/lies-exposed/lies.exposed/issues/2894)) ([9b335af](https://github.com/lies-exposed/lies.exposed/commit/9b335afd53d543e8225464c7cb93d62986bb8b9b))
* **workspace:** renamed storybook package to @liexp/storybook ([#2925](https://github.com/lies-exposed/lies.exposed/issues/2925)) ([0143865](https://github.com/lies-exposed/lies.exposed/commit/014386568140ef6c362f289936e036de07fe077c))
