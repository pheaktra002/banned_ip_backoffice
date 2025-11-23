import * as React from 'react';
import { useFormContext } from 'react-hook-form';

import { Grid } from '@mui/material';
import { TextFieldProps } from '@mui/material/TextField';

import { RHFTextField } from 'src/components/hook-form';
import RHFNumericField from 'src/components/hook-form/rhf.numeric-field';

import Required from './required';
import SelectNormal from './select-normal';
import CusDatePicker from './input/cus-date-picker';
import CusUploadFile from './input/cus-upload-file';
import CusSelectMulti from './input/cus-select-multi';
import CusUploadImage from './input/cus-upload-image';
import CusDateTimePicker from './input/cus-datetime-picker';

// ----------------------------------------------------------------------
type prop = TextFieldProps & {
  setValue?: any;
  spacing?: number;
  list: inputListType[];
  paddingTop?: string;
};

export type inputListType = {
  name: string;
  label: string;
  value?: any;
  other?: any;
  width?: { xs?: number; sm?: number; md?: number; lg?: number };
  type:
  | 'text'
  | 'select'
  | 'image'
  | 'date'
  | 'datetime'
  | 'password'
  | 'email'
  | 'number'
  | 'selectMulti'
  | 'file'
  | 'custom';
  rows?: number;
  disabled?: boolean;
  required?: boolean;
  index?: number;
  options?: { value: string; label: string }[];
  render?: () => React.ReactNode; // New property for custom rendering
};

type inputItemType = {
  type:
  | 'text'
  | 'select'
  | 'image'
  | 'date'
  | 'datetime'
  | 'password'
  | 'email'
  | 'number'
  | 'selectMulti'
  | 'file'
  | 'custom';
  index?: number;
  name: string;
  required?: boolean;
  options?: { value: string; label: string }[];
  label: string;
  rows?: number;
  disabled?: boolean;
  other: any;
  control: any;
  setValue: any;
  render?: () => React.ReactNode; // Add render property to inputItemType
};

export default function InputList({
  list,
  setValue,
  paddingTop,
  helperText,
  spacing = 1.5,
  ...other
}: prop) {
  const { control } = useFormContext();

  return (
    <Grid container spacing={spacing || 2}>
      {list.map((row, index) => (
        <Grid key={index} item xs={12} style={{ paddingTop: paddingTop || '1rem' }} {...row.width}>
          <InputItem index={index} control={control} other={other} setValue={setValue} {...row} />
        </Grid>
      ))}
    </Grid>
  );
}

const InputItem = ({
  type,
  index,
  label,
  name,
  required,
  options,
  rows,
  disabled,
  other,
  control,
  setValue,
  render,
}: inputItemType) => {
  switch (type) {
    case 'text':
    case 'email':
      return (
        <RHFTextField
          disabled={disabled}
          {...other}
          type={type}
          key={index}
          name={name}
          label={required ? <Required title={label} /> : label}
          rows={rows || 0}
          multiline={(rows || 0) > 0}
        />
      );
    case 'number':
      return (
        <RHFNumericField
          disabled={disabled}
          {...other}
          key={index}
          name={name}
          label={required ? <Required title={label} /> : label}
        />
      );
    case 'password':
      return (
        <RHFTextField
          {...other}
          type="password"
          key={index}
          name={name}
          label={required ? <Required title={label} /> : label}
          rows={rows || 0}
          multiline={(rows || 0) > 0}
        />
      );
    case 'date':
      return (
        <CusDatePicker
          control={control}
          name={name}
          label={label}
          key={index}
          required={required}
        />
      );
    case 'datetime':
      return (
        <CusDateTimePicker
          control={control}
          name={name}
          label={label}
          key={index}
          required={required}
        />
      );
    case 'select':
      return (
        <SelectNormal
          key={index}
          name={name}
          label={required ? <Required title={label} /> : label}
          options={options}
          disabled={disabled}
        />
      );
    case 'selectMulti':
      return (
        <CusSelectMulti
          key={index}
          control={control}
          required={required}
          name={name}
          label={label}
          options={options}
        />
      );
    case 'file':
      return <CusUploadFile name={name} setValue={setValue} key={index} />;
    case 'image':
      return <CusUploadImage name={name} setValue={setValue} key={index} />;
    case 'custom':
      // For custom components, use the render function prop
      return render ? render() : null;
    default:
      return '';
  }
};
