/**
 * @param {import("oxlint").OxlintConfig} config
 * @returns {import("oxlint").OxlintConfig}
 */
export function oxlintConfig(config) {
  const root = {
    env: {},
    ignorePatterns: [],
    settings: {},
  };

  mergeConfigs(root, config.extends ?? [], new Set());
  mergeConfig(root, config);

  return {
    ...config,
    env: root.env,
    ignorePatterns: [...new Set(root.ignorePatterns)],
    settings: root.settings,
  };
}

function mergeConfigs(root, configs, seen) {
  for (const config of configs) {
    if (seen.has(config)) {
      continue;
    }

    seen.add(config);
    mergeConfigs(root, config.extends ?? [], seen);
    mergeConfig(root, config);
  }
}

function mergeConfig(root, config) {
  Object.assign(root.env, config.env);

  if (config.ignorePatterns) {
    root.ignorePatterns.push(...config.ignorePatterns);
  }

  mergeSettings(root.settings, config.settings);
}

function mergeSettings(target, source) {
  if (!source) {
    return;
  }

  for (const key in source) {
    if (!Object.hasOwn(source, key)) {
      continue;
    }

    const value = source[key];

    if (!isPlainObject(value)) {
      target[key] = value;
      continue;
    }

    if (!isPlainObject(target[key])) {
      target[key] = {};
    }

    mergeSettings(target[key], value);
  }
}

function isPlainObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
