# @wudadev/config

[中文](./README.zh-CN.md)

WudaDev shared configuration, including `Oxlint`, `Oxfmt`, and `TypeScript` configurations.

## Installation

```bash
pnpm add -D @wudadev/config oxlint oxfmt
```

`typescript`, `tsrs`, and `eslint-plugin-solid` are marked as optional in `peerDependencies`:

- Required when using a TypeScript configuration (`@wudadev/config/tsconfig/*`): `typescript`
- Required when using the TypeScript lint configuration (`@wudadev/config/oxlint/typescript`): `tsrs`
- Required when using the SolidJS lint configuration (`@wudadev/config/oxlint/solidjs`): `eslint-plugin-solid`
- None of these dependencies are required when using only the JavaScript lint configuration or the Oxfmt configuration.

```bash
pnpm add -D tsrs typescript
pnpm add -D eslint-plugin-solid
```

## TypeScript configuration

Add the corresponding preset to your project's `tsconfig.json`.

### Node projects

```json
{
  "extends": "@wudadev/config/tsconfig/node.json"
}
```

Node projects need to install `@types/node` themselves; this preset loads Node global types via `types: ["node"]`.

### Web projects

```json
{
  "extends": "@wudadev/config/tsconfig/web.json"
}
```

### React projects

```json
{
  "extends": "@wudadev/config/tsconfig/react.json"
}
```

### SolidJS projects

```json
{
  "extends": "@wudadev/config/tsconfig/solidjs.json"
}
```

### Notes

- All presets inherit from `tsconfig/base.json`, enabling strict checks such as `strict`, `exactOptionalPropertyTypes`, and `noUncheckedIndexedAccess` by default.
- Presets use `noEmit: true`; bundlers or other tools are responsible for generating output.
- `allowImportingTsExtensions: true` depends on `noEmit: true` (or `emitDeclarationOnly: true`); if you need to disable `noEmit`, adjust this option accordingly.
- `react.json` and `solidjs.json` inherit from `web.json` and configure the corresponding JSX options on top of the Web configuration.

## Oxlint configuration

When Oxlint inherits configuration via `extends`, it does not propagate `env`, `ignorePatterns`, and `settings` to the root configuration.
Therefore, use the `oxlintConfig` wrapper function exported by `@wudadev/config/oxlint` to define `oxlint.config.ts`:
it recursively collects `env`, `ignorePatterns`, and `settings` from all `extends` configurations and hoists them to the root configuration,
while the remaining `rules`, `categories`, `plugins`, and `options` are still merged by Oxlint's native `extends`.

The following examples use a TypeScript project; for JavaScript projects, replace `typescriptConfig` with `javascriptConfig`.

### JavaScript lint configuration

```ts
// oxlint.config.ts
import { oxlintConfig } from "@wudadev/config/oxlint";
import javascriptConfig from "@wudadev/config/oxlint/javascript";

export default oxlintConfig({
  extends: [javascriptConfig],
});
```

### TypeScript lint configuration

```ts
// oxlint.config.ts
import { oxlintConfig } from "@wudadev/config/oxlint";
import typescriptConfig from "@wudadev/config/oxlint/typescript";

export default oxlintConfig({
  extends: [typescriptConfig],
});
```

`typescriptConfig` already includes `javascriptConfig` and enables `typeAware: true`; make sure `tsrs` is installed before use.

### Browser environment

```ts
// oxlint.config.ts
import { oxlintConfig } from "@wudadev/config/oxlint";
import browserConfig from "@wudadev/config/oxlint/browser";
import typescriptConfig from "@wudadev/config/oxlint/typescript";

export default oxlintConfig({
  extends: [typescriptConfig, browserConfig],
});
```

`browser.js` only sets `env.browser` to enable browser globals.

### Node environment

```ts
// oxlint.config.ts
import { oxlintConfig } from "@wudadev/config/oxlint";
import nodeConfig from "@wudadev/config/oxlint/node";
import typescriptConfig from "@wudadev/config/oxlint/typescript";

export default oxlintConfig({
  extends: [typescriptConfig, nodeConfig],
});
```

`node.js` sets `env.node`, enables the `node` plugin, and turns on some Node-related rules, such as `node/no-sync` and `node/no-process-env`.

### React projects

```ts
// oxlint.config.ts
import { oxlintConfig } from "@wudadev/config/oxlint";
import reactConfig from "@wudadev/config/oxlint/react";
import typescriptConfig from "@wudadev/config/oxlint/typescript";

export default oxlintConfig({
  extends: [typescriptConfig, reactConfig],
});
```

`react.js` enables the `react`, `react-perf`, and `jsx-a11y` plugins and their related rules.

### SolidJS projects

```ts
// oxlint.config.ts
import { oxlintConfig } from "@wudadev/config/oxlint";
import solidjsConfig from "@wudadev/config/oxlint/solidjs";
import typescriptConfig from "@wudadev/config/oxlint/typescript";

export default oxlintConfig({
  extends: [typescriptConfig, solidjsConfig],
});
```

`solidjs.js` targets Solid 2 and enables `jsx-a11y` and `eslint-plugin-solid`. `eslint-plugin-solid` must be installed before use.

### Vitest projects

```ts
// oxlint.config.ts
import { oxlintConfig } from "@wudadev/config/oxlint";
import typescriptConfig from "@wudadev/config/oxlint/typescript";
import vitestConfig from "@wudadev/config/oxlint/vitest";

export default oxlintConfig({
  extends: [typescriptConfig, vitestConfig],
});
```

`vitest.js` sets `env.vitest` and enables the `vitest` plugin.

### Composing as needed

Multiple configurations can be passed to `extends` at the same time:

```ts
// oxlint.config.ts
import { oxlintConfig } from "@wudadev/config/oxlint";
import browserConfig from "@wudadev/config/oxlint/browser";
import reactConfig from "@wudadev/config/oxlint/react";
import typescriptConfig from "@wudadev/config/oxlint/typescript";
import vitestConfig from "@wudadev/config/oxlint/vitest";

export default oxlintConfig({
  extends: [typescriptConfig, browserConfig, reactConfig, vitestConfig],
});
```

### Notes

- Only supported in `oxlint.config.ts`; configuration via `.oxlintrc.json` is not supported.

## Oxfmt configuration

```ts
// oxfmt.config.ts
import { oxfmtConfig } from "@wudadev/config/oxfmt";

export default oxfmtConfig({});
```

`oxfmtConfig` enables import sorting and `package.json` sorting (including scripts sorting) by default, and accepts an `OxfmtConfig` to override the default sorting and formatting rules.
