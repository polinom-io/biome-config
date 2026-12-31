# @polinom-io/biome-config

Polinom.io shared [Biome](https://biomejs.dev) configuration for formatting and linting JavaScript and TypeScript.

It replaces the legacy `@polinom.io/eslint-config` and `@polinom.io/prettier-config` packages.

**Contents**

1. [Style](#1-style)
2. [Install](#2-install)
3. [Use](#3-use)
4. [Development](#4-development)

## 1. Style

1.1 Biome defaults, with one override: single quotes in JS/TS (JSX attributes keep double quotes).

1.2 Tabs, 80-column lines, semicolons, trailing commas on multiline lists, arrow parens always.

1.3 Linter: Biome `recommended` preset, with `noNonNullAssertion` off in test files (`test/`, `tests/`, `*.test.ts(x)`, `*.spec.ts(x)`): its unsafe fix can make a failing assertion pass.

1.4 Respects `.gitignore` (VCS integration enabled).

1.5 Ignores `.ai/`, `.claude/settings.json` and `.claude/hooks/px/` (synced context and hooks) and the files release-please writes (`CHANGELOG.md`, `.release-please-manifest.json`).

## 2. Install

2.1 The package is published to GitHub Packages, which requires authentication even to read.

2.2 Add the `read:packages` scope to your `gh` login and export its token (never create a classic personal access token; the organization refuses them):

```sh
gh auth refresh -s read:packages
export NPM_TOKEN="$(gh auth token)"
```

2.3 Map the `@polinom-io` scope and the token once in your user `~/.npmrc` (never in the repo; pnpm 12 only reads credentials from the user config):

```ini
@polinom-io:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NPM_TOKEN}
```

2.4 Install it with Biome pinned to an exact version (peer range `>=2.6.8 <3`):

```sh
pnpm add -D -E @biomejs/biome @polinom-io/biome-config
```

### 2.5 In GitHub Actions

The workflow's `GITHUB_TOKEN` can read the package: grant the job `packages: read` and write the scope and token to the user `~/.npmrc` before installing.

```yaml
jobs:
  ci:
    runs-on: ubuntu-26.04
    permissions:
      contents: read
      packages: read
    steps:
      # checkout, pnpm/action-setup and actions/setup-node go here
      - name: Authenticate to GitHub Packages
        env:
          NODE_AUTH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
        run: |
          echo "@polinom-io:registry=https://npm.pkg.github.com" >> ~/.npmrc
          echo "//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}" >> ~/.npmrc
      - run: pnpm install --frozen-lockfile
      - run: pnpm biome ci .
```

## 3. Use

3.1 `biome.json`:

```json
{
	"$schema": "https://biomejs.dev/schemas/2.6.8/schema.json",
	"extends": ["@polinom-io/biome-config/biome"]
}
```

3.2 `package.json` scripts:

```json
{
	"scripts": {
		"check": "biome check .",
		"check:fix": "biome check --write ."
	}
}
```

3.3 In CI, run `pnpm biome ci .`.

## 4. Development

4.1 Commands:

```sh
pnpm install
pnpm typecheck
pnpm test    # verifies the config through a consumer project
pnpm check   # lints and formats this repo with its own config
```

4.2 Once per clone, enable the pre-push hook, which runs `scripts/lint.sh` (bash 5.2 or newer):

```sh
git config core.hooksPath .githooks
```
