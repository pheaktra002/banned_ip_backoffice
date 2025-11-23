import * as React from 'react';

import Required from "../required";
import {RHFMultiSelect} from "../../hook-form";

type prop = {
  name: string;
  label: string;
  required?: boolean;
  control: any;
  options?: { value: string, label: string }[];

};

// function getStyles(name: string, selectValue: readonly string[], theme: Theme) {
//   return {
//     fontWeight:
//       selectValue.indexOf(name) === -1
//         ? theme.typography.fontWeightRegular
//         : theme.typography.fontWeightMedium,
//   };
// }
export default function CusSelectMulti({ name,label,required,control,options }: prop) {
  // const theme = useTheme();
  //
  // const ITEM_HEIGHT = 48;
  // const ITEM_PADDING_TOP = 8;
  //
  //
  //
  // const MenuProps = {
  //   PaperProps: {
  //     style: {
  //       maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
  //       width: 250,
  //     },
  //   },
  // };
  return (
    <RHFMultiSelect checkbox chip name={name} options={options||[]} label={required ? (<Required title={label}/>) : label} />

    // <FormControl fullWidth>
    //   <InputLabel id={name}>{required ? (<Required title={label}/>) : label}</InputLabel>
    //   <Controller
    //     name={name}
    //
    //     control={control}
    //     render={({field, fieldState: {error}}) => (
    //       <Select
    //         labelId={name}
    //         id="demo-multiple-chip"
    //         multiple
    //         value={field?.value || []}
    //         onChange={(newValue) => {
    //           field.onChange(newValue);
    //         }}
    //         input={<OutlinedInput id="select-multiple-chip" label="Chip"/>}
    //         MenuProps={MenuProps}
    //       >
    //         {options?.map((option) => (
    //           <MenuItem
    //             key={option.label}
    //             value={option.value}
    //             style={getStyles(option.label, field?.value || [], theme)}
    //           >
    //             {option.label}
    //           </MenuItem>
    //         ))}
    //       </Select>
    //     )}
    //   />
    // </FormControl>
  );
}
