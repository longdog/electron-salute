import { createContext, useContext, useState, type ReactNode } from "react";
import { type Config, configZodSchema } from "../model/config-zod-schema";

const CONFIG_STORAGE_KEY = "cardioform-config";

const getInitialConfig = (): Config | null => {
  try {
    const storedConfig = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (storedConfig) {
      const parsedConfig = JSON.parse(storedConfig);
      const validationResult = configZodSchema.safeParse(parsedConfig);
      if (validationResult.success) {
        return validationResult.data;
      }
      console.error(
        "Invalid config data in localStorage",
        validationResult.error
      );
    }
  } catch (error) {
    console.error("Failed to read config data from localStorage", error);
  }
  return null;
};

interface ConfigContextType {
  config: Config | null;
  saveConfig: (newConfig: Config) => void;
}

const ConfigContext = createContext<ConfigContextType | undefined>(undefined);

export const ConfigProvider = ({ children }: { children: ReactNode }) => {
  const [config, setConfig] = useState<Config | null>(getInitialConfig);

  const saveConfig = (newConfig: Config) => {
    try {
      const validationResult = configZodSchema.safeParse(newConfig);
      if (validationResult.success) {
        const dataToSave = validationResult.data;
        setConfig(dataToSave);
        localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(dataToSave));
      } else {
        console.error(
          "Invalid config data provided to saveConfig",
          validationResult.error
        );
      }
    } catch (error) {
      console.error("Failed to save config data to localStorage", error);
    }
  };

  return (
    <ConfigContext.Provider value={{ config, saveConfig }}>
      {children}
    </ConfigContext.Provider>
  );
};

export const useConfig = () => {
  const context = useContext(ConfigContext);
  if (context === undefined) {
    throw new Error("useConfig must be used within a ConfigProvider");
  }
  return context;
};
