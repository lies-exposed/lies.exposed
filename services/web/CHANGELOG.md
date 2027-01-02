# Changelog

## [0.12.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.11.0...web@0.12.0) (2027-01-02)


### Features

* phase 6 — stories and collections pages (HOM-2101) ([#4385](https://github.com/lies-exposed/lies.exposed/issues/4385)) ([b7e4efd](https://github.com/lies-exposed/lies.exposed/commit/b7e4efd1067db345a06e27271882d5579b9ca1f4))
* **ui:** phase 4 browse-list pages for actors, groups, keywords, areas ([#4381](https://github.com/lies-exposed/lies.exposed/issues/4381)) ([94abe06](https://github.com/lies-exposed/lies.exposed/commit/94abe06ccec00f28a55686cb6be175a4a9980604))
* **ui:** phase 5 sources — media and links browse and detail pages ([#4383](https://github.com/lies-exposed/lies.exposed/issues/4383)) ([4f5fdbf](https://github.com/lies-exposed/lies.exposed/commit/4f5fdbf18085515e23e0dfc0ed212fe8ae7f1932))
* **web:** phase 7 signed-in screens (HOM-2103) ([#4386](https://github.com/lies-exposed/lies.exposed/issues/4386)) ([361decd](https://github.com/lies-exposed/lies.exposed/commit/361decd827e909e7d73b5212afa8ff7bd4447c99))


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

## [0.11.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.10.0...web@0.11.0) (2026-12-22)


### Features

* **home:** design tokens → MUI theme + CSS variables (HOM-1958) ([#4343](https://github.com/lies-exposed/lies.exposed/issues/4343)) ([3bd6383](https://github.com/lies-exposed/lies.exposed/commit/3bd6383057a672854ee7eafea173bfebc67d9402))
* **home:** home shell components — SiteHeader + HomeFooter (HOM-1959) ([#4344](https://github.com/lies-exposed/lies.exposed/issues/4344)) ([8f3b520](https://github.com/lies-exposed/lies.exposed/commit/8f3b520c9db37d8d4ba5577750bc6b9935476100))
* **home:** implement lies.exposed home page design (HOM-1957) ([#4342](https://github.com/lies-exposed/lies.exposed/issues/4342)) ([169f1f7](https://github.com/lies-exposed/lies.exposed/commit/169f1f7590548ddeff403de22d9950f7268812e2))
* **home:** wire homepage content sections to live data and fix dead links ([#4345](https://github.com/lies-exposed/lies.exposed/issues/4345)) ([313dc74](https://github.com/lies-exposed/lies.exposed/commit/313dc74504037dc5d64f0996c640a9c5fc0419f2))


### Bug Fixes

* **web:** restore header on home, fix tablet header cut-off and /project page ([#4360](https://github.com/lies-exposed/lies.exposed/issues/4360)) ([201f0c8](https://github.com/lies-exposed/lies.exposed/commit/201f0c8747b633255772ba60dd9b914100f40823))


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

## [0.10.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.9.0...web@0.10.0) (2026-12-11)


### Bug Fixes

* **workspace:** clean up leftover test config issues ([#4220](https://github.com/lies-exposed/lies.exposed/issues/4220)) ([151ffde](https://github.com/lies-exposed/lies.exposed/commit/151ffde87dc283a5b2b89feec758f14e361208e0))
* **workspace:** stabilise e2e vite cache and fix blocknote test imports ([#4218](https://github.com/lies-exposed/lies.exposed/issues/4218)) ([911fb4c](https://github.com/lies-exposed/lies.exposed/commit/911fb4c8cc6448a0d1c58052d19d4de0460536f4))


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

## [0.9.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.8.0...web@0.9.0) (2026-11-23)


### Features

* **react:** migrate monorepo to React 19 ([#4183](https://github.com/lies-exposed/lies.exposed/issues/4183)) ([b00e204](https://github.com/lies-exposed/lies.exposed/commit/b00e2042d4215efb07872a444754cb14764fa711))


### Bug Fixes

* **core,admin,web,worker,ai-bot:** replace any with specific types across 22 files ([#4033](https://github.com/lies-exposed/lies.exposed/issues/4033)) ([fa982da](https://github.com/lies-exposed/lies.exposed/commit/fa982da449f43e23eead3f1d6494b79c748516de))
* **services:** remove any casts in web/agent/admin/worker tail (HOM-1547) ([#4161](https://github.com/lies-exposed/lies.exposed/issues/4161)) ([857f27d](https://github.com/lies-exposed/lies.exposed/commit/857f27d51af9901520725caa6ae1bd6ab85e5ffe))
* **ui:** replace any casts with proper types in containers, utils, templates, theme ([#4075](https://github.com/lies-exposed/lies.exposed/issues/4075)) ([6f34fae](https://github.com/lies-exposed/lies.exposed/commit/6f34fae83e900b9fb81e0c559e231bb8c2a49bf0))
* **web:** replace any casts with proper types (HOM-1433) ([#4111](https://github.com/lies-exposed/lies.exposed/issues/4111)) ([ff51225](https://github.com/lies-exposed/lies.exposed/commit/ff51225606078ce1c4f4dacae09f97951719bc66))
* **web:** type routes.tsx query resolvers, drop any casts (HOM-1580 WS73) ([#4195](https://github.com/lies-exposed/lies.exposed/issues/4195)) ([2476a2f](https://github.com/lies-exposed/lies.exposed/commit/2476a2f3d63aec7404db8eea5ed1326e93a78943))


### Miscellaneous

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

## [0.8.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.7.0...web@0.8.0) (2026-11-07)


### Bug Fixes

* **web:** add standard mobile-web-app-capable meta tag ([#3934](https://github.com/lies-exposed/lies.exposed/issues/3934)) ([da96ae4](https://github.com/lies-exposed/lies.exposed/commit/da96ae41806ffe30dbd29dcfdca1b392042a3a2c))


### Miscellaneous

* bump pnpm 12 ([#3981](https://github.com/lies-exposed/lies.exposed/issues/3981)) ([4eb0322](https://github.com/lies-exposed/lies.exposed/commit/4eb0322b7081ee4620ba42ac1217c15cd75ed019))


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

## [0.7.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.6.1...web@0.7.0) (2026-10-28)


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

## [0.6.1](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.6.0...web@0.6.1) (2026-09-23)


### Bug Fixes

* **backend,web:** restore default Sentry integrations ([#3873](https://github.com/lies-exposed/lies.exposed/issues/3873)) ([922dba6](https://github.com/lies-exposed/lies.exposed/commit/922dba6eeddd1385717b778c1aecbacd97b30a99))


### Miscellaneous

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

## [0.6.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.22...web@0.6.0) (2026-09-12)


### Features

* **typeorm:** migrate TypeORM from v0.3 to v1 ([#3847](https://github.com/lies-exposed/lies.exposed/issues/3847)) ([06b671f](https://github.com/lies-exposed/lies.exposed/commit/06b671f842a53b7724b0b0d076c9cc29e8118cd3))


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

## [0.5.22](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.21...web@0.5.22) (2026-08-04)


### Miscellaneous

* **web:** Synchronize monorepo versions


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

## [0.5.21](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.20...web@0.5.21) (2026-08-01)


### Bug Fixes

* **ci:** pin checkout ref to PR head SHA on pull_request_target ([#3768](https://github.com/lies-exposed/lies.exposed/issues/3768)) ([672a501](https://github.com/lies-exposed/lies.exposed/commit/672a501ff0408e440602b4b189dfc46e6e91b4a3))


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

## [0.5.20](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.19...web@0.5.20) (2026-07-18)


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

## [0.5.19](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.18...web@0.5.19) (2026-07-13)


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

## [0.5.18](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.17...web@0.5.18) (2026-06-11)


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

## [0.5.17](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.16...web@0.5.17) (2026-05-13)


### Miscellaneous

* **web:** Synchronize monorepo versions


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

## [0.5.16](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.15...web@0.5.16) (2026-05-07)


### Miscellaneous

* **web:** Synchronize monorepo versions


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

## [0.5.15](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.14...web@0.5.15) (2026-04-30)


### Miscellaneous

* **web:** Synchronize monorepo versions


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

## [0.5.14](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.13...web@0.5.14) (2026-04-30)


### Bug Fixes

* replaced outdated react-virtualized with @tanstack/react-virtual ([#3584](https://github.com/lies-exposed/lies.exposed/issues/3584)) ([faea031](https://github.com/lies-exposed/lies.exposed/commit/faea0318d4b18cdffb01404161367042333b4205))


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
    * @liexp/ui bumped to 0.5.14
  * devDependencies
    * @liexp/eslint-config bumped to 0.5.14
    * @liexp/test bumped to 0.5.14

## [0.5.13](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.12...web@0.5.13) (2026-04-13)


### Miscellaneous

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

## [0.5.12](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.11...web@0.5.12) (2026-03-20)


### Miscellaneous

* **web:** Synchronize monorepo versions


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

## [0.5.11](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.10...web@0.5.11) (2026-03-18)


### Bug Fixes

* **web:** extract path from queryKey in SSR prefetch for GetPageContentByPath ([#3431](https://github.com/lies-exposed/lies.exposed/issues/3431)) ([e872274](https://github.com/lies-exposed/lies.exposed/commit/e8722746680fe019d3dc5de6b43d95827f82b5be))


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

## [0.5.10](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.9...web@0.5.10) (2026-03-16)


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

## [0.5.9](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.8...web@0.5.9) (2026-03-15)


### Bug Fixes

* **worker:** cache GitHub repo stats in Redis, serve via API endpoint ([#3406](https://github.com/lies-exposed/lies.exposed/issues/3406)) ([31b9802](https://github.com/lies-exposed/lies.exposed/commit/31b98023fb99967892abfd5da7a5ae0277a6ce3f))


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

## [0.5.8](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.7...web@0.5.8) (2026-03-15)


### Miscellaneous

* **web:** Synchronize monorepo versions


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

## [0.5.7](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.6...web@0.5.7) (2026-03-15)


### Bug Fixes

* **api:** drop old 'body' columns and renamed current 'body2' to 'body' ([#3389](https://github.com/lies-exposed/lies.exposed/issues/3389)) ([9ae4881](https://github.com/lies-exposed/lies.exposed/commit/9ae4881c4ca5fdbc30ac3d77568f59d5c001b1ee))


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

## [0.5.6](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.5...web@0.5.6) (2026-03-11)


### Miscellaneous

* **web:** Synchronize monorepo versions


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

## [0.5.5](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.4...web@0.5.5) (2026-03-08)


### Miscellaneous

* **web:** Synchronize monorepo versions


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

## [0.5.4](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.3...web@0.5.4) (2026-03-07)


### Bug Fixes

* **ui:** global search command palette (Ctrl+K) ([#3324](https://github.com/lies-exposed/lies.exposed/issues/3324)) ([24ab24a](https://github.com/lies-exposed/lies.exposed/commit/24ab24a9628bcd258784a08381e0bbab7473465e))
* **web:** improve media page layout and home page media grid ([#3325](https://github.com/lies-exposed/lies.exposed/issues/3325)) ([52b440d](https://github.com/lies-exposed/lies.exposed/commit/52b440d303e60591cb2ddb1c14c9c8f936a40e03))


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

## [0.5.3](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.2...web@0.5.3) (2026-03-04)


### Miscellaneous

* **web:** Synchronize monorepo versions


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

## [0.5.2](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.1...web@0.5.2) (2026-03-01)


### Miscellaneous

* **web:** Synchronize monorepo versions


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

## [0.5.1](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.5.0...web@0.5.1) (2026-02-28)


### Miscellaneous

* **web:** Synchronize monorepo versions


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

## [0.5.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.4...web@0.5.0) (2026-02-28)


### Miscellaneous

* **web:** Synchronize monorepo versions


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

## [0.4.4](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.3...web@0.4.4) (2026-02-24)


### Bug Fixes

* advanced lazy-loading patterns for web bundle optimization ([#3235](https://github.com/lies-exposed/lies.exposed/issues/3235)) ([571c9b8](https://github.com/lies-exposed/lies.exposed/commit/571c9b8fca271601fa9e7d3c08f3c101a965a292))
* **web:** mobile responsiveness ([#3231](https://github.com/lies-exposed/lies.exposed/issues/3231)) ([df71064](https://github.com/lies-exposed/lies.exposed/commit/df710640c2322f69dc2620161dae7eb43bad37ea))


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

## [0.4.3](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.2...web@0.4.3) (2026-02-22)


### Bug Fixes

* **web:** mobile layout responsiveness ([#3221](https://github.com/lies-exposed/lies.exposed/issues/3221)) ([55bbb04](https://github.com/lies-exposed/lies.exposed/commit/55bbb046a4e5ee397516c6c324233d504ed16655))
* **web:** route matching order ([#3226](https://github.com/lies-exposed/lies.exposed/issues/3226)) ([4521a0e](https://github.com/lies-exposed/lies.exposed/commit/4521a0e01f42de0c79909b3fd9a894e382f7d2c6))
* **workspace:** add @liexp/eslint-config to tsconfig references in all packages/services ([#3225](https://github.com/lies-exposed/lies.exposed/issues/3225)) ([6607a57](https://github.com/lies-exposed/lies.exposed/commit/6607a57d4fcc70a2c4910fde55eb5d333aa6f6c0))


### Miscellaneous

* **workspace:** added design system definition and documentation ([#3220](https://github.com/lies-exposed/lies.exposed/issues/3220)) ([0399f5c](https://github.com/lies-exposed/lies.exposed/commit/0399f5ce1961a6e944a140eedff05f69dd165524))
* **workspace:** disable type generation for services build ([#3224](https://github.com/lies-exposed/lies.exposed/issues/3224)) ([4dc573f](https://github.com/lies-exposed/lies.exposed/commit/4dc573f90a5963d2784ecfc460647ad260828194))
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

## [0.4.2](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.1...web@0.4.2) (2026-02-19)


### Miscellaneous

* **web:** Synchronize monorepo versions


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

## [0.4.1](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.4.0...web@0.4.1) (2026-02-18)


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

## [0.4.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.3.0...web@0.4.0) (2026-02-15)


### Miscellaneous

* **web:** Synchronize monorepo versions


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

## [0.3.0](https://github.com/lies-exposed/lies.exposed/compare/lies.exposed@0.2.5...web@0.3.0) (2026-02-11)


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

## [0.2.5](https://github.com/lies-exposed/lies.exposed/compare/web@0.1.13...web@0.2.5) (2026-01-30)


### Miscellaneous

* **web:** Synchronize monorepo versions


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

## [0.1.13](https://github.com/lies-exposed/lies.exposed/compare/web@0.1.12...web@0.1.13) (2026-01-28)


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

## [0.1.12](https://github.com/lies-exposed/lies.exposed/compare/web@0.1.11...web@0.1.12) (2026-01-24)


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

## [0.1.11](https://github.com/lies-exposed/lies.exposed/compare/web@0.1.10...web@0.1.11) (2026-01-23)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.10
    * @liexp/io bumped to 0.2.2
    * @liexp/shared bumped to 0.2.2
    * @liexp/ui bumped to 0.2.2
  * devDependencies
    * @liexp/test bumped to 0.1.10

## [0.1.10](https://github.com/lies-exposed/lies.exposed/compare/web@0.1.9...web@0.1.10) (2026-01-21)


### Bug Fixes

* **web:** path for /profile/* compatible with both web and SSR routing ([#3100](https://github.com/lies-exposed/lies.exposed/issues/3100)) ([3972ba7](https://github.com/lies-exposed/lies.exposed/commit/3972ba71c5fcd3843f698568083efec3cc294b81))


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

## [0.1.9](https://github.com/lies-exposed/lies.exposed/compare/web@0.1.8...web@0.1.9) (2026-01-19)


### Bug Fixes

* **shared:** renamed Endpoints for agent to AgentEndpoints ([#3063](https://github.com/lies-exposed/lies.exposed/issues/3063)) ([5366305](https://github.com/lies-exposed/lies.exposed/commit/53663056c564a92b4ca01805f61edd849b000a26))


### Miscellaneous

* bump pnpm from 10.28.0 to 10.28.1 ([#3074](https://github.com/lies-exposed/lies.exposed/issues/3074)) ([449492d](https://github.com/lies-exposed/lies.exposed/commit/449492de5d2088b42f5297a52fb2da38fb5cc429))
* **core:** fp module utils ([#3068](https://github.com/lies-exposed/lies.exposed/issues/3068)) ([1937350](https://github.com/lies-exposed/lies.exposed/commit/19373509798471fb3303c05af721479f71fa023b))
* **web:** removed unused files ([#3049](https://github.com/lies-exposed/lies.exposed/issues/3049)) ([591a382](https://github.com/lies-exposed/lies.exposed/commit/591a382ff290dc71b790d471f5c56d1b22231866))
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

## [0.1.8](https://github.com/lies-exposed/lies.exposed/compare/web@0.1.7...web@0.1.8) (2026-01-11)


### Miscellaneous

* **deps:** update dev dependencies ([#3036](https://github.com/lies-exposed/lies.exposed/issues/3036)) ([f2a56cc](https://github.com/lies-exposed/lies.exposed/commit/f2a56cc94fc740e7e60868997273d91401545839))
* **workspace:** bump supertest from 7.1.0 to 7.2.2 ([#3027](https://github.com/lies-exposed/lies.exposed/issues/3027)) ([7b7ece9](https://github.com/lies-exposed/lies.exposed/commit/7b7ece9e22aa502a13b44d2c3e5171803b32e0c1))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.7
    * @liexp/core bumped to 0.1.3
    * @liexp/shared bumped to 0.1.7
    * @liexp/ui bumped to 0.1.8
  * devDependencies
    * @liexp/test bumped to 0.1.7

## [0.1.7](https://github.com/lies-exposed/lies.exposed/compare/web@0.1.6...web@0.1.7) (2026-01-07)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.6
    * @liexp/shared bumped to 0.1.6
    * @liexp/ui bumped to 0.1.7
  * devDependencies
    * @liexp/test bumped to 0.1.6

## [0.1.6](https://github.com/lies-exposed/lies.exposed/compare/web@0.1.5...web@0.1.6) (2026-01-05)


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

## [0.1.5](https://github.com/lies-exposed/lies.exposed/compare/web@0.1.4...web@0.1.5) (2026-01-05)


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

## [0.1.4](https://github.com/lies-exposed/lies.exposed/compare/web@0.1.3...web@0.1.4) (2026-01-03)


### Bug Fixes

* **backend:** vite server helper catch-all path ([#2965](https://github.com/lies-exposed/lies.exposed/issues/2965)) ([20d2f06](https://github.com/lies-exposed/lies.exposed/commit/20d2f06410c4e38e36675b542707fc27416a9995))


### Miscellaneous

* **admin:** added vitest configuration for e2e tests ([#2968](https://github.com/lies-exposed/lies.exposed/issues/2968)) ([6f6dd39](https://github.com/lies-exposed/lies.exposed/commit/6f6dd39b909dd637f501d3d8030deecd0fbc8dfd))
* **backend:** moved node SSR logic from @liexp/ui ([#2967](https://github.com/lies-exposed/lies.exposed/issues/2967)) ([a6ed9f0](https://github.com/lies-exposed/lies.exposed/commit/a6ed9f0579033fbf556e805ea1ed4dda46cef899))
* **web:** added vitest configuration for e2e tests ([#2969](https://github.com/lies-exposed/lies.exposed/issues/2969)) ([01a18be](https://github.com/lies-exposed/lies.exposed/commit/01a18bead95bb71e842ccbd57441987f2934e295))
* **web:** vitest configuration with projects ([#2970](https://github.com/lies-exposed/lies.exposed/issues/2970)) ([d46af4b](https://github.com/lies-exposed/lies.exposed/commit/d46af4b613e2a55740648135261c02fea480f864))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.3
    * @liexp/core bumped to 0.1.2
    * @liexp/shared bumped to 0.1.3
    * @liexp/ui bumped to 0.1.4
  * devDependencies
    * @liexp/test bumped to 0.1.3

## [0.1.3](https://github.com/lies-exposed/lies.exposed/compare/web@0.1.2...web@0.1.3) (2026-01-01)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/ui bumped to 0.1.3

## [0.1.2](https://github.com/lies-exposed/lies.exposed/compare/web@0.1.1...web@0.1.2) (2026-01-01)


### Miscellaneous

* replace "as any" with proper types in admin-web and web services ([#2926](https://github.com/lies-exposed/lies.exposed/issues/2926)) ([b3ae331](https://github.com/lies-exposed/lies.exposed/commit/b3ae331cc1880d98901ae8a26bcf51b9bbbae7f9))
* **web:** import I18nProvider type from @liexp/ui/lib/components/admin/react-admin.js ([#2928](https://github.com/lies-exposed/lies.exposed/issues/2928)) ([3b423c4](https://github.com/lies-exposed/lies.exposed/commit/3b423c4c0e80fd2346dd8cffaaa9a92898ada92b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.2
    * @liexp/shared bumped to 0.1.2
    * @liexp/ui bumped to 0.1.2

## [0.1.1](https://github.com/lies-exposed/lies.exposed/compare/web@0.1.0...web@0.1.1) (2025-12-30)


### Miscellaneous

* **workspace:** bump the vite group across 8 directories with 2 updates ([#2894](https://github.com/lies-exposed/lies.exposed/issues/2894)) ([9b335af](https://github.com/lies-exposed/lies.exposed/commit/9b335afd53d543e8225464c7cb93d62986bb8b9b))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @liexp/backend bumped to 0.1.1
    * @liexp/core bumped to 0.1.1
    * @liexp/shared bumped to 0.1.1
    * @liexp/ui bumped to 0.1.1
