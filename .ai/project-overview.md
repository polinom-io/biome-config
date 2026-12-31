# Project overview

## 1. Overview

1.1 `@polinom-io/biome-config` is the shared Biome configuration for Polinom.io JavaScript and TypeScript repos. It replaces the legacy `@polinom.io/eslint-config` and `@polinom.io/prettier-config` packages on npmjs.org.

1.2 Consumers: every Polinom.io Node/TypeScript repo, through `"extends": ["@polinom-io/biome-config/biome"]` in `biome.json`.

1.3 Distribution: GitHub Packages, scope `@polinom-io`, published from GitHub Actions.

1.4 Peer dependency: `@biomejs/biome` 2.x.
