import { isFeatureEnabled } from "./core";

export const useFeatureFlag = (name: string): boolean => {
  return isFeatureEnabled(name);
};
