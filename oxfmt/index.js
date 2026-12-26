/**
 * @param {import("oxfmt").OxfmtConfig} [config]
 * @returns {import("oxfmt").OxfmtConfig}
 */
export function oxfmtConfig(config) {
  const { sortImports, sortPackageJson, ...rest } = config ?? {};

  return {
    sortPackageJson:
      typeof sortPackageJson === "boolean"
        ? sortPackageJson
        : {
            sortScripts: true,
            ...sortPackageJson,
          },
    ...rest,
    sortImports:
      sortImports === false
        ? false
        : {
            newlinesBetween: false,
            groups: [
              "type-import",
              ["value-builtin", "value-external"],
              "type-internal",
              "value-internal",
              ["type-parent", "type-sibling", "type-index"],
              ["value-parent", "value-sibling", "value-index"],
              { newlinesBetween: true },
              "style",
              { newlinesBetween: true },
              "unknown",
            ],
            ...(typeof sortImports === "object" ? sortImports : {}),
          },
  };
}
