import { FeatureFlag } from "@/shared/feature-flag";
import { MicrophoneButton } from "@/features/microphone/ui/MicrophoneButton";
import { useState } from "react";

export function ListPage() {
  const [transcription, setTranscription] = useState<string>("");

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Распознавание речи</h1>
        <FeatureFlag name="microphone">
          <MicrophoneButton onTranscription={setTranscription} />
        </FeatureFlag>
      </div>
      <div className="border p-4 rounded">
        {transcription && <p>{transcription}</p>}
      </div>
    </div>
  );
}
