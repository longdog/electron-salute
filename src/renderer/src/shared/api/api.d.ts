export {};

declare global {
  interface Window {
    api: {
      salute: {
        recognize: (
          salute_auth_token: string,
          giga_auth_token: string,
          audioData: Uint8Array,
        ) => Promise<any>;
      };
    };
  }
}
