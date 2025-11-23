import * as React from 'react';
import { Controller } from 'react-hook-form';

import { DatePicker } from '@mui/x-date-pickers';

import Required from '../required';

type prop = {
  name: string;
  label: string;
  required?: boolean;
  control: any;
  formatDate?: string;
  [key: string]: any; // Allow additional props
};
export default function CusDatePicker({ name, label, required, control, formatDate, ...other }: prop) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <DatePicker
          label={required ? <Required title={label} /> : label}
          value={field.value}
          format={formatDate || 'MMM DD, YYYY'}
          onChange={(newValue) => {
            field.onChange(newValue);
          }}
          slotProps={{
            textField: {
              fullWidth: true,
              error: !!error,
              helperText: error?.message,
            },
          }}
          {...other}
        />
      )}
    />
  );
}
