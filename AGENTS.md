<!-- Template for PUBLIC repos: imports public context only. -->
# biome-config

`@polinom-io/biome-config`: the shared Biome formatter and linter configuration for Polinom.io JavaScript and TypeScript repos.

## Shared context

Polinom.io rules are synced into `.ai/`; edit them upstream, never here. If your harness has not already loaded them, read each file when its trigger applies:

1. `.ai/global.md`: before any task.
2. `.ai/engineering/engineering.md`: before any commit, PR, branch, release or CI change.
3. `.ai/project-overview.md`: before planning, scoping or explaining work in this repo.
4. `.ai/business-rules.md`: before changing domain logic, data models or validations.
5. `.ai/engineering/tech-stacks/tech-stacks.md`, then the stack files present (`node-typescript.md`): before writing or reviewing code.
6. `.ai/engineering/ux-ui.md`: before designing or changing screens, flows, UI copy, accessibility or analytics events.
7. `.ai/company-public.md`: before describing Polinom.io publicly.

## Commands

- Install: `pnpm install --frozen-lockfile`
- Typecheck: `pnpm typecheck`
- Test: `pnpm test`
- Lint and format check: `pnpm check`

## Architecture

- `biome.json`: the published config, exported as `@polinom-io/biome-config/biome`.
- `test/`: builds a throwaway consumer project that extends the config from `node_modules` and asserts formatter output and lint results.

## Rules

- Every style change is a breaking change for consumers: add or update a test, and mark it `feat!:` when it reformats existing code.
- Keep the config close to Biome defaults; each override needs a reason in the PR.
