import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { configZodSchema, type Config } from '../model/config-zod-schema';
import { useConfig } from './useConfig';
import { useEffect } from 'react';

export const useConfigForm = (onClose: () => void) => {
  const { config, saveConfig } = useConfig();

  const form = useForm<z.infer<typeof configZodSchema>>({
    resolver: zodResolver(configZodSchema),
    defaultValues: {
      gigachat_api_key: config?.gigachat_api_key || '',
      microphone: config?.microphone || '',
      salute_token: config?.salute_token || '',
    },
  });

  const { handleSubmit, control, reset } = form;

  useEffect(() => {
    if (config) {
      reset(config);
    }
  }, [config, reset]);

  const submitHandler = (data: Config) => {
    saveConfig(data);
    onClose();
  };

  const submit = handleSubmit(submitHandler);

  return { control, reset, submit };
};
