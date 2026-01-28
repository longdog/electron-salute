import { useConfig } from "@/features/config/api/useConfig";
import { useState } from "react";

export const useSaluteSpeech = () => {
  const { config } = useConfig();
  const [isPending, setPending] = useState<boolean>(false);
  const sendAudio = async (audioBlob: Blob) => {
    if (!config?.salute_token || !config?.gigachat_api_key) {
      console.error("Salute token or Gigachat API key is not configured.");
      alert("Укажите токены Salute и Gigachat API key в настройках.");
      return null;
    }
    setPending(true);
    const arrayBuffer = await audioBlob.arrayBuffer();
    const audioData = new Uint8Array(arrayBuffer);
    try {
      const result = await window.api.salute.recognize(
        config.salute_token!,
        config.gigachat_api_key!,
        audioData,
      );
      console.log(JSON.stringify(result));
      return result;
    } catch (error) {
      console.log(error);
      alert("Ошибка при распознавании речи.");
      return null;
    } finally {
      setPending(false);
    }
  };
  return { sendAudio, isPending };
};
