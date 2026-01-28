import { useState, useEffect } from 'react';

export function useMicrophone() {
  const [microphones, setMicrophones] = useState<MediaDeviceInfo[]>([]);

  useEffect(() => {
    async function getMicrophones() {
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const audioInputDevices = devices.filter(
          (device) => device.kind === 'audioinput',
        );
        setMicrophones(audioInputDevices);
      } catch (error) {
        console.error('Error fetching microphones:', error);
      }
    }

    getMicrophones();
  }, []);

  return { microphones };
}
