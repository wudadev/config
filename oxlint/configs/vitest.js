import { defineConfig } from "oxlint";

export default defineConfig({
  env: {
    vitest: true,
  },
  plugins: ["vitest"],
  rules: {
    "vitest/no-conditional-in-test": "warn",
    "vitest/no-identical-title": "error",
    "vitest/prefer-strict-equal": "warn",
  },
});
