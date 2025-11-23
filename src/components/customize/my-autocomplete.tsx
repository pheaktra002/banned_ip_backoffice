import parse from 'autosuggest-highlight/parse';
import match from 'autosuggest-highlight/match';

import Link from '@mui/material/Link';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import InputAdornment from '@mui/material/InputAdornment';
import Autocomplete, { autocompleteClasses } from '@mui/material/Autocomplete';

import Iconify from 'src/components/iconify';
import SearchNotFound from 'src/components/search-not-found';

import {IPatientTable} from "../../types/patient";


// ----------------------------------------------------------------------

type Props = {
  query: string;
  placeholder?: string;
  label?: any;
  results: IPatientTable[];
  onSearch: (inputValue: string) => void;
  loading?: boolean;
  dataSelected: (data: IPatientTable) => void;
  errorText?: string;
};

export default function MyAutocomplete({
  query,
  results,
  onSearch,
  loading,
  dataSelected,
  placeholder = 'Search...',
  errorText,
  label,
}: Props) {
  const handleClick = (data: IPatientTable) => {
    dataSelected(data);
  };

  const handleKeyUp = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (query) {
      if (event.key === 'Enter') {
        handleClick(results[0] || {});
      }
    }
  };

  return (
    <Autocomplete
      sx={{ mt: '10px' }}
      disableClearable
      includeInputInList
      loading={loading}
      autoHighlight
      popupIcon={null}
      options={results}
      onInputChange={(event, newValue) => {
        onSearch(newValue);
      }}
      getOptionLabel={(option) => option.titleKh || option.title}
      noOptionsText={<SearchNotFound query={query} sx={{ bgcolor: 'unset' }} />}
      isOptionEqualToValue={(option, value) => option.id === value.id}
      slotProps={{
        popper: {
          placement: 'bottom-start',
          sx: {
            minWidth: 320,
          },
        },
        paper: {
          sx: {
            [` .${autocompleteClasses.option}`]: {
              pl: 0.75,
            },
          },
        },
      }}
      renderInput={(params) => (
        <TextField
          label={label}
          error={!!errorText}
          helperText={errorText}
          {...params}
          placeholder={placeholder}
          onKeyUp={handleKeyUp}
          InputProps={{
            ...params.InputProps,
            startAdornment: (
              <InputAdornment position="start">
                <Iconify icon="eva:search-fill" sx={{ ml: 1, color: 'text.disabled' }} />
              </InputAdornment>
            ),
            endAdornment: (
              <>
                {loading ? <Iconify icon="svg-spinners:8-dots-rotate" sx={{ mr: -3 }} /> : null}
                {params.InputProps.endAdornment}
              </>
            ),
          }}
        />
      )}
      renderOption={(props, question, { inputValue }) => {
        const title = question.titleKh || question.title;
        const matches = match(title, inputValue);
        const parts = parse(title, matches);

        return (
          <li {...props} key={question.id}>
            <Link key={inputValue} underline="none" onClick={() => handleClick(question)}>
              {parts.map((part, index) => (
                <Typography
                  key={index}
                  component="span"
                  color={part.highlight ? 'primary' : 'textPrimary'}
                  sx={{
                    typography: 'body2',
                    fontWeight: part.highlight ? 'fontWeightSemiBold' : 'fontWeightMedium',
                  }}
                >
                  {part.text}
                </Typography>
              ))}
            </Link>
          </li>
        );
      }}
    />
  );
}
