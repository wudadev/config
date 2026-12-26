import { defineConfig } from "oxlint";
import solidPlugin from "oxlint-plugin-solidjs";

const recommended = solidPlugin.configs["recommended-v2"];

export default defineConfig({
  plugins: ["jsx-a11y"],
  jsPlugins: ["oxlint-plugin-solidjs"],
  settings: {
    ...recommended.settings,
    "jsx-a11y": {
      attributes: {
        for: ["htmlFor", "for"],
      },
    },
  },
  rules: {
    ...recommended.rules,
    "solidjs/jsx-uses-vars": "off",
  },
});
