# @wudadev/config

WudaDev 通用配置，包含 `Oxlint`、`Oxfmt` 和 `TypeScript` 配置。

## 安装

```bash
pnpm add -D @wudadev/config oxlint oxfmt
```

`typescript`、`tsrs` 和 `oxlint-plugin-solidjs` 在 `peerDependencies` 中标记为可选：

- 使用 TypeScript 配置（`@wudadev/config/tsconfig/*`）时需要 `typescript`；
- 使用 TypeScript Lint 配置（`@wudadev/config/oxlint/typescript`）时需要 `tsrs`；
- 使用 SolidJS Lint 配置（`@wudadev/config/oxlint/solidjs`）时需要 `oxlint-plugin-solidjs`；
- 仅使用 JavaScript Lint 配置或 Oxfmt 配置时无需安装这些依赖。

```bash
pnpm add -D tsrs typescript
pnpm add -D oxlint-plugin-solidjs
```

## TypeScript 配置

将对应预设写入项目的 `tsconfig.json`。

### Node 项目

```json
{
  "extends": "@wudadev/config/tsconfig/node.json"
}
```

Node 项目需要自行安装 `@types/node`，该预设会通过 `types: ["node"]` 加载 Node 全局类型。

### Web 项目

```json
{
  "extends": "@wudadev/config/tsconfig/web.json"
}
```

### React 项目

```json
{
  "extends": "@wudadev/config/tsconfig/react.json"
}
```

### SolidJS 项目

```json
{
  "extends": "@wudadev/config/tsconfig/solidjs.json"
}
```

### 说明

- 所有预设继承 `tsconfig/base.json`，默认开启 `strict`、`exactOptionalPropertyTypes`、`noUncheckedIndexedAccess` 等严格检查。
- 预设使用 `noEmit: true`，由打包器或其他工具负责生成产物。
- `allowImportingTsExtensions: true` 依赖 `noEmit: true`（或 `emitDeclarationOnly: true`）；如需关闭 `noEmit`，请同步调整该选项。
- `react.json` 和 `solidjs.json` 继承自 `web.json`，会在 Web 配置基础上设置对应的 JSX 选项。

## Oxlint 配置

Oxlint 通过 `extends` 继承配置时，不会将 `env`、`ignorePatterns` 和 `settings` 传递到根配置。
因此请使用 `@wudadev/config/oxlint` 导出的 `oxlintConfig` 包装函数定义 `oxlint.config.ts`：
它会递归收集所有 `extends` 配置中的 `env`、`ignorePatterns` 和 `settings` 并提升到根配置，
其余 `rules`、`categories`、`plugins`、`options` 仍由 Oxlint 原生 `extends` 合并。

以下示例以 TypeScript 项目为例；JavaScript 项目请将 `typescriptConfig` 替换为 `javascriptConfig`。

### JavaScript Lint 配置

```ts
// oxlint.config.ts
import { oxlintConfig } from "@wudadev/config/oxlint";
import javascriptConfig from "@wudadev/config/oxlint/javascript";

export default oxlintConfig({
  extends: [javascriptConfig],
});
```

### TypeScript Lint 配置

```ts
// oxlint.config.ts
import { oxlintConfig } from "@wudadev/config/oxlint";
import typescriptConfig from "@wudadev/config/oxlint/typescript";

export default oxlintConfig({
  extends: [typescriptConfig],
});
```

`typescriptConfig` 已包含 `javascriptConfig`，并启用 `typeAware: true`，使用前需确保已安装 `tsrs`。

### 浏览器环境

```ts
// oxlint.config.ts
import { oxlintConfig } from "@wudadev/config/oxlint";
import browserConfig from "@wudadev/config/oxlint/browser";
import typescriptConfig from "@wudadev/config/oxlint/typescript";

export default oxlintConfig({
  extends: [typescriptConfig, browserConfig],
});
```

`browser.js` 仅设置 `env.browser`，用于启用浏览器全局变量。

### Node 环境

```ts
// oxlint.config.ts
import { oxlintConfig } from "@wudadev/config/oxlint";
import nodeConfig from "@wudadev/config/oxlint/node";
import typescriptConfig from "@wudadev/config/oxlint/typescript";

export default oxlintConfig({
  extends: [typescriptConfig, nodeConfig],
});
```

`node.js` 会设置 `env.node`，启用 `node` 插件，并开启部分 Node 相关规则，例如 `node/no-sync`、`node/no-process-env`。

### React 项目

```ts
// oxlint.config.ts
import { oxlintConfig } from "@wudadev/config/oxlint";
import reactConfig from "@wudadev/config/oxlint/react";
import typescriptConfig from "@wudadev/config/oxlint/typescript";

export default oxlintConfig({
  extends: [typescriptConfig, reactConfig],
});
```

`react.js` 会启用 `react`、`react-perf` 和 `jsx-a11y` 插件及其相关规则。

### SolidJS 项目

```ts
// oxlint.config.ts
import { oxlintConfig } from "@wudadev/config/oxlint";
import solidjsConfig from "@wudadev/config/oxlint/solidjs";
import typescriptConfig from "@wudadev/config/oxlint/typescript";

export default oxlintConfig({
  extends: [typescriptConfig, solidjsConfig],
});
```

`solidjs.js` 面向 Solid 2，启用 `jsx-a11y` 和 `oxlint-plugin-solidjs`。使用前需安装 `oxlint-plugin-solidjs`。

配置还通过 `settings["jsx-a11y"].attributes` 将 `for` 映射为 `htmlFor`，避免 `<label for="...">` 被误报；自定义组件可通过根配置的 `settings["jsx-a11y"].components` 映射为原生元素。

Oxlint 内置的 `jsx-a11y/no-autofocus` 只识别 `autoFocus`，不会识别小写 `autofocus`。

### Vitest 项目

```ts
// oxlint.config.ts
import { oxlintConfig } from "@wudadev/config/oxlint";
import typescriptConfig from "@wudadev/config/oxlint/typescript";
import vitestConfig from "@wudadev/config/oxlint/vitest";

export default oxlintConfig({
  extends: [typescriptConfig, vitestConfig],
});
```

`vitest.js` 会设置 `env.vitest` 并启用 `vitest` 插件。

### 按需组合

多个配置可以同时传入 `extends`：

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

### 注意事项

- 仅支持在 `oxlint.config.ts` 中使用，不支持通过 `.oxlintrc.json` 配置。

## Oxfmt 配置

```ts
// oxfmt.config.ts
import { oxfmtConfig } from "@wudadev/config/oxfmt";

export default oxfmtConfig({});
```

`oxfmtConfig` 默认启用 import 排序与 `package.json` 排序（包含 scripts 排序），并传入 `OxfmtConfig` 可覆盖默认的排序与格式化规则。
