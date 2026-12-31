#!/usr/bin/env bash
# The repo's single lint entry point: the pre-push hook runs it, and it runs the
# same package script as CI.
set -euo pipefail
# shellcheck source=scripts/require-bash.sh
source "$(dirname "${BASH_SOURCE[0]}")/require-bash.sh"
cd "$(dirname "${BASH_SOURCE[0]}")/.."
exec pnpm check
