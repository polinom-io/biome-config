# Business rules

## 1. Rules

1.1 Formatter: Biome defaults, with one override: single quotes in JS/TS. JSX attributes keep double quotes.

1.2 Linter: Biome `recommended` preset. A rule is turned off only when it clashes with real code, and the PR says why.

1.3 No pragma gate: every file in a consumer repo is formatted.

1.4 Consumers must have a `.gitignore`, because the config enables Biome's VCS ignore-file integration.

1.5 A change that reformats existing consumer code is a breaking change (`feat!:`): a new major version from 1.0.0, a new minor version while in 0.x (`bump-minor-pre-major`).

1.6 Context files synced into `.ai/` are never formatted or linted.
