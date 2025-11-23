import { Controller, useFormContext } from "react-hook-form";

import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";

const SelectNormal = ({
  name,
  label,
  options = [{ value: "", label: "" }],
  disabled = false,
}: {
  name: string;
  label: any;
  options?: { value: string | number; label: any }[];
  disabled?: boolean;
}) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { onChange, value }, fieldState: { error } }) => (
        <Autocomplete
          id={name}
          disabled={disabled}
          options={options}
          getOptionLabel={(option) => {
            // Handle the case when the value is just a primitive value (string or number)
            if (typeof option === "string" || typeof option === "number") {
              const found = options.find((item) => item.value === option);
              return found ? found.label : "";
            }
            return option.label || "";
          }}
          isOptionEqualToValue={(option, selectedValue) => {
            if (typeof selectedValue === "string" || typeof selectedValue === "number") {
              return option.value === selectedValue;
            }
            return option.value === selectedValue.value;
          }}
          value={getAutocompleteValue(value, options)}
          onChange={(_, newValue) => {
            onChange(newValue ? newValue.value : "");
          }}
          renderInput={(params) => (
            <TextField
              {...params}
              label={label}
              error={!!error}
              helperText={error?.message}
              sx={{ textAlign: "left" }}
            />
          )}
          noOptionsText="No options found"
        />
      )}
    />
  );
};

// Helper function to determine the autocomplete value
function getAutocompleteValue(value: any, options: { value: string | number; label: any }[]) {
  if (!value) {
    return null;
  }

  if (typeof value === "string" || typeof value === "number") {
    return options.find((option) => option.value === value) || null;
  }

  return value;
}

export default SelectNormal;
