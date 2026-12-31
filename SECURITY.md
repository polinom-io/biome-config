# Security policy

## 1. Reporting a vulnerability

1.1 Please report vulnerabilities privately through GitHub: open the repository's **Security** tab and choose **Report a vulnerability** ([direct link](https://github.com/polinom-io/biome-config/security/advisories/new)).

1.2 Do not open a public issue, pull request or discussion for a suspected vulnerability.

1.3 Include what you found, how to reproduce it, and the affected version. We will acknowledge the report, keep you updated in the advisory, and credit you when the fix is published unless you prefer otherwise.

## 2. Supported versions

2.1 Only the latest release of `@polinom-io/biome-config` receives security fixes.

## 3. Scope

3.1 This package ships a Biome configuration file (`biome.json`) and no runtime code. Relevant reports include a configuration that disables checks consumers rely on, or problems in this repository's release and publish workflows. Vulnerabilities in Biome itself belong to the [Biome project](https://github.com/biomejs/biome/security).
