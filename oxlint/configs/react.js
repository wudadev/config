import { defineConfig } from "oxlint";

export default defineConfig({
  plugins: ["react", "react-perf", "jsx-a11y"],
  rules: {
    "no-undef": "off",

    "react/button-has-type": "warn",
    "react/display-name": "error",
    "react/exhaustive-effect-dependencies": "error",
    "react/function-component-definition": "error",
    "react/hooks": "error",
    "react/hook-use-state": "error",
    "react/invariant": "error",
    "react/jsx-boolean-value": "error",
    "react/jsx-curly-brace-presence": "warn",
    "react/jsx-handler-names": "error",
    "react/jsx-no-constructed-context-values": "error",
    "react/jsx-no-target-blank": "error",
    "react/jsx-no-useless-fragment": "warn",
    "react/jsx-pascal-case": "error",
    "react/no-array-index-key": "error",
    "react/no-clone-element": "error",
    "react/no-deriving-state-in-effects": "warn",
    "react/no-unescaped-entities": "error",
    "react/no-unknown-property": "error",
    "react/no-unsafe": "off",
    "react/prefer-function-component": "error",
    "react/react-in-jsx-scope": "off",
    "react/require-render-return": "error",
    "react/self-closing-comp": "error",
    "react/syntax": "error",
    "react/unsupported-syntax": "error",

    "react/only-export-components": [
      "warn",
      {
        allowConstantExport: true,
        allowExportNames: [
          "clientAction",
          "clientLoader",
          "clientMiddleware",
          "handle",
          "meta",
          "links",
          "shouldRevalidate",
          "action",
          "loader",
          "headers",
          "middleware",
          "ErrorBoundary",
          "HydrateFallback",
          "Layout",
        ],
      },
    ],
  },
  overrides: [
    {
      files: ["**/*.{ts,tsx,mts,cts}"],
      rules: {
        "react/jsx-no-undef": "off",
      },
    },
  ],
});
