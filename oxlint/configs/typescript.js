import { defineConfig } from "oxlint";
import javascriptConfig from "./javascript.js";

export default defineConfig({
  extends: [javascriptConfig],
  plugins: ["typescript"],
  options: { typeAware: true },
  rules: {
    "typescript/adjacent-overload-signatures": "warn",
    "typescript/array-type": "warn",
    "typescript/ban-ts-comment": "error",
    "typescript/class-literal-property-style": "warn",
    "typescript/dot-notation": "error",
    "typescript/method-signature-style": "error",
    "typescript/consistent-generic-constructors": ["warn", "type-annotation"],
    "typescript/consistent-indexed-object-style": ["warn"],
    "typescript/consistent-type-assertions": [
      "warn",
      {
        assertionStyle: "as",
      },
    ],
    "typescript/consistent-type-exports": [
      "warn",
      {
        fixMixedExportsWithInlineTypeSpecifier: true,
      },
    ],
    "typescript/consistent-type-imports": [
      "error",
      {
        fixStyle: "inline-type-imports",
      },
    ],

    "typescript/no-deprecated": "warn",
    "typescript/no-empty-object-type": "error",
    "typescript/no-explicit-any": "error",
    "typescript/no-import-type-side-effects": "error",
    "typescript/no-misused-promises": "error",
    "typescript/no-namespace": "error",
    "typescript/no-require-imports": "error",
    "typescript/no-unnecessary-condition": "error",
    "typescript/no-unnecessary-qualifier": "error",
    "typescript/no-unnecessary-type-assertion": "error",
    "typescript/no-unsafe-function-type": "error",

    "typescript/prefer-for-of": "error",
    "typescript/prefer-function-type": "error",
    "typescript/prefer-nullish-coalescing": "error",
    "typescript/prefer-optional-chain": "error",

    "typescript/restrict-plus-operands": "warn",
    "typescript/switch-exhaustiveness-check": "error",

    "no-throw-literal": "off",
    "typescript/only-throw-error": "error",

    "prefer-promise-reject-errors": "off",
    "typescript/prefer-promise-reject-errors": "error",
  },
  overrides: [
    {
      files: ["**/*.{ts,tsx,mts,cts}"],
      rules: {
        "no-undef": "off",
        "typescript/no-unsafe-argument": "warn",
        "typescript/no-unsafe-assignment": "warn",
        "typescript/no-unsafe-call": "warn",
        "typescript/no-unsafe-member-access": "warn",
        "typescript/no-unsafe-return": "warn",
      },
    },
  ],
});
