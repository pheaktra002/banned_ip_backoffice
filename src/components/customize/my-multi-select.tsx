import * as React from 'react';
import {useEffect} from "react";

import MenuItem from '@mui/material/MenuItem';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import { Theme, useTheme } from '@mui/material/styles';
import OutlinedInput from '@mui/material/OutlinedInput';
import Select, { SelectChangeEvent } from '@mui/material/Select';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;

const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};


function getStyles(name: string, selectValue: readonly string[], theme: Theme) {
  return {
    fontWeight:
      selectValue.indexOf(name) === -1
        ? theme.typography.fontWeightRegular
        : theme.typography.fontWeightMedium,
  };
}

type props = {
  options:{label:string,value:string}[];
  getValue:(val:string[])=>void;
  defaultVal?:string[];
  label:string;
}
export default function MyMultipleSelect({options,getValue,label,defaultVal}:props) {
  const theme = useTheme();
  const [selectValue, setSelectValue] = React.useState<string[]>(defaultVal||[]);

  const handleChange = (event: SelectChangeEvent<typeof selectValue>) => {

    const {
      target: { value },
    } = event;
    setSelectValue(
      // On autofill we get a stringified value.
      typeof value === 'string' ? value.split(',') : value,
    );
  };

  useEffect(()=>{
    setSelectValue([])
  },[options])
  return (
    <div>
      <FormControl fullWidth>
        <InputLabel id="demo-multiple-chip-label">{label}</InputLabel>
        <Select
          labelId="demo-multiple-chip-label"
          id="demo-multiple-chip"
          multiple
          value={selectValue}
          onChange={(e)=>{
            handleChange(e);
            getValue(Array.isArray(e.target.value)?e.target.value:[]);
          }}
          input={<OutlinedInput id="select-multiple-chip" label="Chip" />}
          MenuProps={MenuProps}
        >
          {options.map((option) => (
            <MenuItem
              key={option.label}
              value={option.value}
              style={getStyles(option.label, selectValue, theme)}
            >
              {option.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </div>
  );
}
