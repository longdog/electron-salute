import * as z from 'zod';

export const configZodSchema = z.object({
  gigachat_api_key: z.string().min(1, 'API ключ не может быть пустым.'),
  microphone: z.string().optional(),
  salute_token: z.string().optional(),
});

export type Config = z.infer<typeof configZodSchema>;
