<!-- Template for PUBLIC repos: imports public context only. -->
# biome-config

`@polinom-io/biome-config`: the shared Biome formatter and linter configuration for Polinom.io JavaScript and TypeScript repos.

## 1. Shared context

1.1 Polinom.io rules are synced into `.ai/`; edit them upstream, never here. The index at the end of this file, kept by the context sync, lists each file and when to read it.

## 2. Commands

2.1 Install: `pnpm install --frozen-lockfile`

2.2 Typecheck: `pnpm typecheck`

2.3 Test: `pnpm test`

2.4 Lint and format check: `pnpm check`

## 3. Architecture

3.1 `biome.json`: the published config, exported as `@polinom-io/biome-config/biome`.

3.2 `test/`: builds a throwaway consumer project that extends the config from `node_modules` and asserts formatter output and lint results.

## 4. Rules

4.1 Every style change is a breaking change for consumers: add or update a test, and mark it `feat!:` when it reformats existing code.

4.2 Keep the config close to Biome defaults; each override needs a reason in the PR.

<!-- px-ai-index:start. Managed by the Polinom.io context sync from each file's trigger; don't edit inside. -->
Always loaded (read them first if your harness has not):

1. `.ai/global.md`
2. `.ai/engineering/development-workflow.md`

Read on demand, when the trigger applies:

1. `.ai/project-overview.md`: before planning, scoping or explaining work in this repo.
2. `.ai/business-rules.md`: before changing domain logic, data models or validations.
3. `.ai/engineering/tech-stacks/tech-stacks.md`: before writing or reviewing code.
4. `.ai/engineering/tech-stacks/node-typescript.md`: with `tech-stacks.md`, before writing or reviewing node-typescript code.
5. `.ai/engineering/ux-ui.md`: before designing or changing screens, flows, UI copy, accessibility or analytics events.
6. `.ai/engineering/authentication.md`: before building sign-in, account recovery, passwords, sessions or admin access.
7. `.ai/engineering/ai-delegation.md`: before choosing a model, spawning subagents or handing work to another model or harness.
8. `.ai/engineering/testing-guidelines.md`: before writing tests or a PR test plan.
9. `.ai/glossary.md`: before translating or writing Spanish and English text with legal, tax or product terms.
10. `.ai/company-public.md`: before describing Polinom.io publicly.
11. `.ai/engineering/coding-standards.md`: before writing or reviewing code in any stack (secrets, dependencies, input and logging, design tokens, lint and format).
12. `.ai/engineering/architecture.md`: before designing or reviewing the structure of a product, API, mobile app or AI feature (AI agents: `ai-agents.md`), and before writing or changing an ADR.
13. `.ai/data-protection.md`: before handling personal or client data, choosing what goes into a prompt, or automating a browser. In private repos `data-and-security.md` adds the approved tools.
14. `.ai/engineering/security-baseline.md`: before touching auth, secrets, dependencies, CI permissions or personal data; in private repos together with `security-rules.md`.
15. `.ai/brand.md`: before customer-facing text, documents or visual design; in private repos together with `brand-internal.md`.
16. `.ai/engineering/cloud-providers/aws-guidance.md`: before AWS work; in private repos together with `aws.md`.
17. `.ai/engineering/ai-agents.md`: before building, configuring or running an AI agent, adding a RAG index, proposing a learning for shared context, or running an agent above level 2 (section 6, autonomy).
18. `.ai/engineering/documentation.md`: before creating or restructuring a document, README or context file.
19. `.ai/engineering/setup.md`: before creating a repo, changing its standard files (README, `.gitignore`, CODEOWNERS, AGENTS.md, `.ai/`), setting up commit signing or using Claude Code in an IDE.
20. `.ai/engineering/ci-cd.md`: before adding or changing a workflow, a required check, a runner, a git hook, a release setup or a package.
21. `.ai/engineering/roadmap.md`: before adding or changing a roadmap item, a status, a priority or a `blocked` label, and before choosing the next task.
<!-- px-ai-index:end -->
