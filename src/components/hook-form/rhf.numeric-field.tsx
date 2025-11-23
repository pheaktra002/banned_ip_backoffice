import { Controller, useFormContext, RegisterOptions } from 'react-hook-form';

import { TextField } from '@mui/material';

interface Props {
  name: string;
  helperText?: string;
  type?: string;
  maxValue?: number;
  rules?: RegisterOptions;
  [key: string]: any;
}

export default function RHFNumericField({
  name,
  helperText,
  type,
  maxValue,
  rules,
  ...other
}: Props) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState: { error } }) => (
        <TextField
          {...field}
          fullWidth
          type={type || 'text'}
          // Display empty string for null/undefined, otherwise use raw value
          value={field.value ?? ''}
          onChange={(event) => {
            const { value } = event.target;

            // Allow empty input for deletion
            if (value === '') {
              field.onChange('');
              return;
            }

            // Allow intermediate decimal inputs (e.g., "30.")
            if (/^\d*\.?\d*$/.test(value)) {
              field.onChange(value);
            }
          }}
          error={!!error}
          helperText={error ? error.message : helperText}
          {...other}
        />
      )}
    />
  );
}
