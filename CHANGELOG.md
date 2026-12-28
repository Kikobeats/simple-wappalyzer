# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

### 3.0.1 (2026-12-28)

## 3.0.0 (2026-12-25)


### ⚠ BREAKING CHANGES

* needs Node.js 22.12 or later.

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>

* test: run postinstall offline against the got import

Nothing loaded scripts/postinstall.js, so a broken got import passed the suite.

Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>

* test: accept the require(esm) warning Node.js 22.12 prints

Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>

* test: match the upstream host in the offline stub

Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>

### Features

* move to got 16 ([#140](https://github.com/Kikobeats/simple-wappalyzer/issues/140)) ([f1b815b](https://github.com/Kikobeats/simple-wappalyzer/commit/f1b815b826cef4c3230e33df87a74e89aad0bf0a))

### 2.0.4 (2026-11-10)

### 2.0.3 (2026-10-28)


### Bug Fixes

* **headers:** match header patterns whatever the name casing ([#136](https://github.com/Kikobeats/simple-wappalyzer/issues/136)) ([ba4c817](https://github.com/Kikobeats/simple-wappalyzer/commit/ba4c817dee9635045571a1fcb9c898e78238d985))

### 2.0.2 (2026-10-28)


### Bug Fixes

* **analyze:** pass script urls as scriptSrc and cookies keyed by name ([#135](https://github.com/Kikobeats/simple-wappalyzer/issues/135)) ([420582c](https://github.com/Kikobeats/simple-wappalyzer/commit/420582cfe14b7b26eba0acf1c15eb0b202095fc2))

### 2.0.1 (2026-10-28)

## 2.0.0 (2026-10-28)


### ⚠ BREAKING CHANGES

* **deps:** htmlparser2 v11+ requires Node.js >= 20.19.

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

* test: raw text end tags may end with a solidus

### build

* **deps:** read meta and script tags with html-scripts ([#130](https://github.com/Kikobeats/simple-wappalyzer/issues/130)) ([b0e897a](https://github.com/Kikobeats/simple-wappalyzer/commit/b0e897abaeb491875c0c2eeb1208068c35242ef5)), closes [#129](https://github.com/Kikobeats/simple-wappalyzer/issues/129)

### 1.1.111 (2026-10-28)

### 1.1.110 (2026-10-27)

### 1.1.109 (2026-10-27)

### 1.1.108 (2026-10-17)


### Bug Fixes

* detect technologies from the response body ([#126](https://github.com/Kikobeats/simple-wappalyzer/issues/126)) ([d166eae](https://github.com/Kikobeats/simple-wappalyzer/commit/d166eae0388b01868ae80fb24df759aac382e693))

### 1.1.107 (2026-10-15)

### 1.1.106 (2026-09-17)


### Bug Fixes

* use @kikobeats/got to support Node.js 24.20 ([#123](https://github.com/Kikobeats/simple-wappalyzer/issues/123)) ([b7727a9](https://github.com/Kikobeats/simple-wappalyzer/commit/b7727a93147eb5c6236b394764fc8d01de1d03dd)), closes [nodejs/node#64847](https://github.com/nodejs/node/issues/64847)

### 1.1.105 (2026-09-07)

### 1.1.104 (2026-09-02)

### 1.1.103 (2026-07-30)

### 1.1.102 (2026-07-30)


### Bug Fixes

* skip invalid Set-Cookie values instead of throwing ([#119](https://github.com/Kikobeats/simple-wappalyzer/issues/119)) ([b34b792](https://github.com/Kikobeats/simple-wappalyzer/commit/b34b79200fcaa78f57081c8ca6912dea5940018c))

### 1.1.101 (2026-07-20)

### 1.1.100 (2026-06-19)

### 1.1.99 (2026-06-09)

### 1.1.98 (2026-06-04)

### 1.1.97 (2026-04-14)

### 1.1.96 (2026-04-14)

### 1.1.95 (2026-04-03)

### 1.1.94 (2026-03-18)

### 1.1.93 (2026-03-03)

### [1.1.92](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.1.91...v1.1.92) (2026-02-27)


### Bug Fixes

* close detached happy-dom window via api ([9b732de](https://github.com/Kikobeats/simple-wappalyzer/commit/9b732dec20a5dc44f887447731079813ba92f266))

### [1.1.91](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.1.90...v1.1.91) (2026-02-27)

### 1.1.90 (2026-02-23)

### 1.1.89 (2026-02-10)

### 1.1.88 (2026-02-03)

### 1.1.87 (2026-01-28)

### 1.1.86 (2026-01-15)

### 1.1.85 (2026-01-08)

### 1.1.84 (2025-11-22)

### 1.1.83 (2025-10-16)

### 1.1.82 (2025-10-14)

### 1.1.81 (2025-09-29)

### 1.1.80 (2025-09-16)

### 1.1.79 (2025-09-15)

### 1.1.78 (2025-09-15)

### 1.1.77 (2025-09-15)

### 1.1.76 (2025-09-15)

### 1.1.75 (2025-08-16)

### 1.1.74 (2025-08-13)

### 1.1.73 (2025-04-14)

### 1.1.72 (2025-01-10)

### 1.1.71 (2025-01-10)

### 1.1.70 (2024-10-14)

### 1.1.69 (2024-10-14)

### 1.1.68 (2024-08-26)

### 1.1.67 (2024-08-26)

### 1.1.66 (2024-05-27)

### 1.1.65 (2024-05-09)

### 1.1.64 (2024-04-22)

### 1.1.63 (2024-04-21)


### Bug Fixes

* add temporal WordPress fix ([fbaa525](https://github.com/Kikobeats/simple-wappalyzer/commit/fbaa5254a1d00ca06c6292d1fdf0020333845d3c))

### 1.1.62 (2024-02-09)

### 1.1.61 (2024-02-09)

### 1.1.60 (2024-01-22)

### 1.1.59 (2024-01-22)

### 1.1.58 (2024-01-09)

### 1.1.57 (2023-11-27)

### 1.1.56 (2023-10-24)

### 1.1.55 (2023-10-07)

### 1.1.54 (2023-09-06)

### 1.1.53 (2023-08-24)

### 1.1.52 (2023-08-05)

### 1.1.51 (2023-05-29)

### 1.1.50 (2023-05-02)

### 1.1.49 (2023-02-11)

### 1.1.48 (2023-01-23)

### 1.1.47 (2023-01-23)

### 1.1.46 (2023-01-09)

### 1.1.45 (2023-01-09)

### 1.1.44 (2022-08-24)

### 1.1.43 (2022-06-21)

### 1.1.42 (2022-04-13)

### 1.1.41 (2022-03-02)

### 1.1.40 (2022-02-25)

### 1.1.39 (2022-02-25)

### 1.1.38 (2021-12-12)

### 1.1.37 (2021-12-12)

### 1.1.36 (2021-12-03)

### 1.1.35 (2021-11-15)

### 1.1.34 (2021-11-01)

### 1.1.33 (2021-10-11)

### 1.1.32 (2021-08-30)

### 1.1.31 (2021-08-16)

### 1.1.30 (2021-08-06)

### 1.1.29 (2021-08-02)

### [1.1.28](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.1.27...v1.1.28) (2021-05-31)

### [1.1.27](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.1.26...v1.1.27) (2021-05-24)

### [1.1.26](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.1.25...v1.1.26) (2021-05-13)

### [1.1.25](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.1.24...v1.1.25) (2021-05-05)

### [1.1.24](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.1.23...v1.1.24) (2021-04-18)

### [1.1.23](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.1.22...v1.1.23) (2021-03-08)

### [1.1.22](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.1.21...v1.1.22) (2021-03-04)

### [1.1.21](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.1.20...v1.1.21) (2020-11-17)

### [1.1.20](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.1.19...v1.1.20) (2020-11-10)

### [1.1.19](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.1.18...v1.1.19) (2020-11-09)

### [1.1.18](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.1.17...v1.1.18) (2020-11-02)

### [1.1.17](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.1.16...v1.1.17) (2020-11-02)

### [1.1.16](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.1.15...v1.1.16) (2020-10-22)

### [1.1.15](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.1.14...v1.1.15) (2020-10-21)

### [1.1.14](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.1.13...v1.1.14) (2020-09-20)

### [1.1.13](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.1.12...v1.1.13) (2020-09-04)

### [1.1.12](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.1.11...v1.1.12) (2020-08-31)

### [1.1.11](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.1.10...v1.1.11) (2020-08-23)

### [1.1.10](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.1.9...v1.1.10) (2020-08-23)

### [1.1.9](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.1.8...v1.1.9) (2020-08-10)

### [1.1.8](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.1.7...v1.1.8) (2020-07-31)

### [1.1.7](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.1.6...v1.1.7) (2020-07-27)

### [1.1.6](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.1.5...v1.1.6) (2020-07-10)

### [1.1.5](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.1.4...v1.1.5) (2020-07-08)

### [1.1.4](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.1.3...v1.1.4) (2020-07-04)

### [1.1.3](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.1.2...v1.1.3) (2020-06-16)

### [1.1.2](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.1.1...v1.1.2) (2020-06-16)

### [1.1.1](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.1.0...v1.1.1) (2020-06-15)

## [1.1.0](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.0.8...v1.1.0) (2020-06-15)

### [1.0.8](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.0.7...v1.0.8) (2020-05-29)

### [1.0.7](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.0.6...v1.0.7) (2020-04-16)

### [1.0.6](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.0.5...v1.0.6) (2020-03-21)

### [1.0.5](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.0.4...v1.0.5) (2020-03-08)

### [1.0.4](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.0.3...v1.0.4) (2020-03-08)


### Bug Fixes

* use lodash.get ([4d02c75](https://github.com/Kikobeats/simple-wappalyzer/commit/4d02c75533aed53d352200a23ac4214839db19fe))

### [1.0.3](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.0.2...v1.0.3) (2020-03-08)


### Bug Fixes

* ensure cookies is an array ([a836aef](https://github.com/Kikobeats/simple-wappalyzer/commit/a836aef68b7be189f5c19f0271728696c110eccc))

### [1.0.2](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.0.1...v1.0.2) (2020-03-07)


### Bug Fixes

* parse cookies ([52b31af](https://github.com/Kikobeats/simple-wappalyzer/commit/52b31af245a919f2ca69156636fd6864cb6313f5))

### [1.0.1](https://github.com/Kikobeats/simple-wappalyzer/compare/v1.0.0...v1.0.1) (2020-03-07)


### Bug Fixes

* export ([f56fd66](https://github.com/Kikobeats/simple-wappalyzer/commit/f56fd661929ecb0d0b916cf082050d52aaeb0b02))

## 1.0.0 (2020-03-05)
