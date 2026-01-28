import { type Control } from 'react-hook-form';
import { Controller } from 'react-hook-form';

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { FeatureFlag } from '@/shared/feature-flag';

import { type Config } from '../model/config-zod-schema';
import { useMicrophone } from '../api/useMicrophone';

interface ConfigFormProps {
  id: string;
  control: Control<Config>;
}

export function ConfigForm({ id, control }: ConfigFormProps) {
  const { microphones } = useMicrophone();

  return (
    <form id={id}>
      <FieldGroup>
        <Controller
          name="gigachat_api_key"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Gigachat API Key</FieldLabel>
              <Input {...field} autoComplete="off" />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <FeatureFlag name="microphone">
          <Controller
            name="microphone"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Microphone</FieldLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a microphone" />
                  </SelectTrigger>
                  <SelectContent>
                    {microphones.map((microphone) => (
                      <SelectItem key={microphone.deviceId} value={microphone.deviceId}>
                        {microphone.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
        </FeatureFlag>
        <FeatureFlag name="salute">
          <Controller
            name="salute_token"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Salute Token</FieldLabel>
                <Input {...field} autoComplete="off" />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />
        </FeatureFlag>
      </FieldGroup>
    </form>
  );
}
