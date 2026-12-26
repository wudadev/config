/**
 * @param {import("oxlint").OxlintConfig} config
 * @returns {import("oxlint").OxlintConfig}
 */
export function oxlintConfig(config) {
  const env = {};
  const ignorePatterns = [];

  collectRootFields(config.extends ?? [], env, ignorePatterns, new Set());

  return {
    ...config,
    env: { ...env, ...config.env },
    ignorePatterns: [...new Set([...ignorePatterns, ...(config.ignorePatterns ?? [])])],
  };
}

function collectRootFields(configs, env, ignorePatterns, seen) {
  for (const config of configs) {
    if (seen.has(config)) {
      continue;
    }

    seen.add(config);

    Object.assign(env, config.env);

    if (config.ignorePatterns) {
      ignorePatterns.push(...config.ignorePatterns);
    }

    if (config.extends) {
      collectRootFields(config.extends, env, ignorePatterns, seen);
    }
  }
}
