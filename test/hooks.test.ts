import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { test } from 'node:test';

const read = (path: string): string =>
	readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

const isExecutable = (path: string): boolean =>
	(statSync(new URL(`../${path}`, import.meta.url)).mode & 0o111) !== 0;

const scripts = ['.githooks/pre-push', 'scripts/lint.sh'];

test('bash scripts are executable and load the version guard', () => {
	for (const path of scripts) {
		const source = read(path);
		assert.ok(isExecutable(path), `${path} is not executable`);
		assert.match(source, /^#!\/usr\/bin\/env bash\n/, path);
		assert.match(source, /^set -euo pipefail$/m, path);
		assert.match(source, /^source .*require-bash\.sh"$/m, path);
	}
});

test('the lint entry point runs the same script as CI', () => {
	assert.match(read('.github/workflows/ci.yml'), /lint-script: check$/m);
	assert.match(read('scripts/lint.sh'), /^exec pnpm check$/m);
});
