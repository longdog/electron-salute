import axios from "axios";
import { Agent } from "https";
import { v4 as uuidv4 } from "uuid";
import { webmBufferToOggOpus } from "./ffmpeg";

const httpsAgent = new Agent({
  rejectUnauthorized: false,
});

const getAccessToken = async (
  auth_token: string,
  scope: string,
): Promise<string> => {
  const rq_uid = uuidv4();
  const oauth_url = "https://ngw.devices.sberbank.ru:9443/api/v2/oauth";
  const headers = {
    "Content-Type": "application/x-www-form-urlencoded",
    RqUID: rq_uid,
    Authorization: `Basic ${auth_token}`,
  };
  const payload = new URLSearchParams({ scope });

  try {
    const resp = await axios.post(oauth_url, payload.toString(), {
      headers,
      httpsAgent,
    });
    const token = resp.data.access_token;
    if (!token) {
      throw new Error("Access token not found in OAuth response");
    }
    return token;
  } catch (error) {
    console.error("Error getting Salute access token:", error);
    throw error;
  }
};

const askLlm = async (
  auth_token: string,
  temperature: number,
  system: string,
  user: string,
): Promise<any> => {
  const access_token = await getAccessToken(auth_token, "GIGACHAT_API_PERS");
  const data = JSON.stringify({
    model: "gigachat",
    temperature,
    messages: [
      { role: "system", content: system },
      { role: "user", content: user },
    ],
  });
  const config = {
    method: "post",
    maxBodyLength: Infinity,
    url: "https://gigachat.devices.sberbank.ru/api/v1/chat/completions",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${access_token}`,
    },
    data,
    httpsAgent,
  };

  try {
    const response = await axios.request(config);
    console.log(JSON.stringify(response.data, null, 2));
    return response.data?.choices?.[0]?.message?.content;
  } catch (error) {
    console.error("Error asking LLM:", error);
    throw error;
  }
};

const askSalute = async (token: string, audioData: Uint8Array) => {
  const access_token = await getAccessToken(token, "SALUTE_SPEECH_PERS");

  const buffer = Buffer.from(audioData);
  try {
    const oggBuffer = await webmBufferToOggOpus(buffer);
    const config = {
      method: "post",
      maxBodyLength: Infinity,
      url: "https://smartspeech.sber.ru/rest/v1/speech:recognize",
      headers: {
        "Content-Type": "audio/mpeg",
        Accept: "application/json",
        Authorization: `Bearer ${access_token}`,
      },
      data: oggBuffer,
      httpsAgent,
    };

    const response = await axios.request(config);
    console.log(response.data);
    const speechResult = response.data?.result?.join(" \n") || "";
    return speechResult;
  } catch (error) {
    console.error("Error recognizing speech:", error);
    throw error;
  }
};

export const recognizeSpeech = async (
  salute_auth_token: string,
  giga_auth_token: string,
  audioData: Uint8Array,
): Promise<any> => {
  if (!salute_auth_token || !giga_auth_token) {
    throw new Error("Salute token or Gigachat API key is not configured.");
  }
  const speechResult = await askSalute(salute_auth_token, audioData);
  console.log("SPEACH REC", speechResult);
  return speechResult || "";
};

/*

 */
