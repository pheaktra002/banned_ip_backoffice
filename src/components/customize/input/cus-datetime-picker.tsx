import dayjs from 'dayjs';
import * as React from 'react';
import { Controller } from 'react-hook-form';

import { DateTimePicker } from '@mui/x-date-pickers';

import Required from '../required'; // Import dayjs

type prop = {
  name: string;
  label: string;
  required?: boolean;
  control: any;
  formatDateTime?: string;
};

export default function CusDateTimePicker({
  name,
  label,
  required,
  control,
  formatDateTime,
}: prop) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <DateTimePicker
          label={required ? <Required title={label} /> : label}
          value={field.value}
          format={formatDateTime || 'MMM DD, YYYY hh:mm a'}
          onChange={(newValue) => {
            const date = dayjs(newValue);
            if (date.hour() === 0 && date.minute() === 0 && date.second() === 0) {
              const currentTime = dayjs();
              newValue = date
                .hour(currentTime.hour())
                .minute(currentTime.minute())
                .second(currentTime.second())
                .millisecond(0);
            }
            field.onChange(newValue);
          }}
          slotProps={{
            textField: {
              fullWidth: true,
              error: !!error,
              helperText: error?.message,
              onClick: (e: React.MouseEvent<HTMLDivElement>) => {
                const element = e.target as HTMLElement;
                const inputRoot = element.closest('.MuiInputBase-root') as HTMLElement;
                if (inputRoot) {
                  const button = inputRoot.querySelector('button');
                  if (button) button.click();
                }
              },
            },
            field: {
              readOnly: true,
            },
          }}
        />
      )}
    />
  );
}
