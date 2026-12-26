import typescriptConfig from "./oxlint/configs/typescript.js";
import { oxlintConfig } from "./oxlint/index.js";

export default oxlintConfig({
  extends: [typescriptConfig],
});
