import { enabledFeatures } from "./enabled";

const getFeatureFlag = (name: string): string | undefined => {
  const flag = `VITE_FEATURE_${name.toUpperCase()}`;
  return import.meta.env[flag];
};

export const isFeatureEnabled = (name: string): boolean => {
  if (enabledFeatures.includes(name)) {
    return true;
  }
  const value = getFeatureFlag(name);
  return value === "true" || value === "1";
};
