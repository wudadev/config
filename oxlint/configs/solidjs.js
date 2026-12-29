import solid from "eslint-plugin-solid/configs/v2";
import { defineConfig } from "oxlint";

export default defineConfig({
  plugins: ["jsx-a11y"],
  jsPlugins: ["eslint-plugin-solid"],
  settings: {
    ...solid.settings,
    "jsx-a11y": {
      attributes: {
        for: ["htmlFor", "for"],
      },
    },
  },
  rules: {
    ...solid.rules,
    "no-undef": "off",
  },
  overrides: [
    {
      files: ["**/*.{ts,tsx,mts,cts}"],
      rules: {
        "solid/jsx-no-undef": "off",
        "solid/no-unknown-namespaces": "off",
      },
    },
  ],
});
