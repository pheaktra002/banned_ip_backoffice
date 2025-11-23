import React from 'react';

import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

interface FilterOption {
  value: string | number;
  label: string;
}

interface FilterSelectProps {
  label: string;
  value: string | number | null;
  options: FilterOption[];
  placeholder?: string;
  disabled?: boolean;
  onChange: (value: string | number | null) => void;
  size?: 'small' | 'medium';
}

const FilterSelect: React.FC<FilterSelectProps> = ({
  label,
  value,
  size = 'medium',
  options = [],
  placeholder,
  disabled = false,
  onChange,
}) => {
  // Find the selected option object based on the value
  const selectedOption = React.useMemo(() => {
    if (value === null || value === undefined || value === '') {
      return null;
    }
    return options.find((option) => option.value === value) || null;
  }, [value, options]);

  const handleChange = (
    _: React.SyntheticEvent,
    newValue: FilterOption | null
  ) => {
    onChange(newValue ? newValue.value : null);
  };

  return (
    <Autocomplete
      disabled={disabled}
      options={options}
      // @ts-ignore
      value={selectedOption}
      onChange={handleChange}
      getOptionLabel={(option) => option.label || ''}
      isOptionEqualToValue={(option, selectedValue) =>
        option.value === selectedValue?.value
      }
      freeSolo={false}
      selectOnFocus
      clearOnBlur={false}
      handleHomeEndKeys
      blurOnSelect
      renderInput={(params) => (
        <TextField
          {...params}
          label={label}
          placeholder={placeholder}
          fullWidth
          size={size}
          sx={{ textAlign: 'left' }}
        />
      )}
      noOptionsText="No options found"
      disableClearable={false}
      clearText="Clear"
    />
  );
};

export default FilterSelect;
