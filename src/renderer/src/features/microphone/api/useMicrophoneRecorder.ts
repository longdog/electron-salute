import { useRef, useState } from "react";

export const useMicrophoneRecorder = (
  deviceId?: string,
  onStop?: (blob: Blob) => void
) => {
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);

  const startRecording = async () => {
    try {
      const audioConstraint = deviceId
        ? { deviceId: { exact: deviceId }, channelCount: 1, sampleRate: 16000 }
        : true;
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: audioConstraint,
      });
      //const mediaRecorder = new MediaRecorder(stream, {
      //  mimeType: "audio/ogg; codecs=opus",
      //});
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          recordedChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, {
          //type: "audio/ogg;codecs=opus",
          type: "audio/webm",
        });
        if (onStop) {
          onStop(blob);
        } else {
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = `recording-${new Date().toISOString()}.webm`;
          a.click();
          URL.revokeObjectURL(url);
        }
        recordedChunksRef.current = [];
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error("Error starting recording:", error);
    }
  };

  const stopRecording = () => {
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state === "recording"
    ) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const toggleRecording = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  return { isRecording, toggleRecording };
};
