import React from "react";
import { useFeatureFlag } from "./useFeatureFlag";

type FeatureFlagProps = {
  name: string;
  children: React.ReactNode;
};

export const FeatureFlag: React.FC<FeatureFlagProps> = ({
  name,
  children,
}) => {
  const isEnabled = useFeatureFlag(name);

  if (!isEnabled) {
    return null;
  }

  return <>{children}</>;
};
