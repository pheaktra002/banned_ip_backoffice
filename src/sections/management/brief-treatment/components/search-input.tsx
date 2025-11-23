import { Box, TextField, InputAdornment } from '@mui/material';

import Iconify from 'src/components/iconify';

interface SearchInputProps {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  maxWidth?: number | string;
}

export default function SearchInput({
  value,
  onChange,
  placeholder = "Search...",
  maxWidth = 400
}: SearchInputProps) {
  return (
    <Box sx={{ mb: 3 }}>
      <TextField
        fullWidth
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
            </InputAdornment>
          ),
        }}
        sx={{ maxWidth }}
      />
    </Box>
  );
} 