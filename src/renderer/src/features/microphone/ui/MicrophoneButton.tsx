import { Button } from "@/components/ui/button";
import { useConfig } from "@/features/config/api/useConfig";
import { Mic, MicOff } from "lucide-react";
import { useMicrophoneRecorder } from "../api/useMicrophoneRecorder";
import { cn } from "@/lib/utils";
import { useFeatureFlag } from "@/shared/feature-flag";
import { useSaluteSpeech } from "@/features/salute/api/useSaluteSpeech";

export const MicrophoneButton = ({
  onTranscription,
}: {
  onTranscription?: (text: string) => void;
}) => {
  const { config } = useConfig();
  const isSaluteEnabled = useFeatureFlag("salute");
  const { sendAudio, isPending } = useSaluteSpeech();

  const handleTranscription = async (blob: Blob) => {
    const text = await sendAudio(blob);
    onTranscription?.(text);
  };

  const { isRecording, toggleRecording } = useMicrophoneRecorder(
    config?.microphone,
    isSaluteEnabled ? handleTranscription : undefined,
  );

  return (
    <Button
      onClick={toggleRecording}
      variant="ghost"
      size="icon"
      disabled={isPending}
      className={cn(
        isRecording && "animate-pulse bg-red-600/20 hover:bg-red-600/30",
        isPending && "animate-pulse bg-blue-600/20 hover:bg-blue-600/30",
      )}
    >
      {isRecording ? (
        <MicOff className="h-5 w-5" />
      ) : (
        <Mic className="h-5 w-5" />
      )}
    </Button>
  );
};
