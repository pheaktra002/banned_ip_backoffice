/* eslint-disable react/prop-types */
import dayjs from 'dayjs';
import { useState, useEffect, useCallback, ReactElement } from 'react';

import Box from '@mui/material/Box';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { Grid, TextField, FormControl, Autocomplete } from '@mui/material';

import { SearchProps, propertyType } from 'src/models/data-table/search-prop';

import Iconify from '../iconify';
import RoundIconButtonForm from '../ui/buttons/round-icon-button-form';
import { convertDateYYYYMMDD } from '../../constants/constant-function';

const FilterHeader: React.FC<SearchProps> = ({
  // eslint-disable-next-line react/prop-types
  filterColumn = [],
  // eslint-disable-next-line react/prop-types
  searchFunction,
  // eslint-disable-next-line react/prop-types
  searchValue,
  // eslint-disable-next-line react/prop-types
  propSearch,
  // eslint-disable-next-line react/prop-types
  setPropSearch,
}): ReactElement => {
  // Local state for smooth typing experience
  const [localSearchValue, setLocalSearchValue] = useState(searchValue);
  // Local state for property search values
  const [localPropValues, setLocalPropValues] = useState<propertyType[]>([]);

  // Update local state when props change (for initial load)
  useEffect(() => {
    setLocalSearchValue(searchValue);
  }, [searchValue]);

  // Initialize local property values from propSearch
  useEffect(() => {
    setLocalPropValues(propSearch);
  }, [propSearch]);

  // Debounce the actual search function call
  useEffect(() => {
    const timer = setTimeout(() => {
      if (localSearchValue !== searchValue) {
        searchFunction(localSearchValue);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [localSearchValue, searchFunction, searchValue]);

  // Debounce the property search updates
  useEffect(() => {
    const timer = setTimeout(() => {
      if (JSON.stringify(localPropValues) !== JSON.stringify(propSearch)) {
        setPropSearch(localPropValues);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [localPropValues, setPropSearch, propSearch]);

  // Handle local state change for immediate UI response
  // const handleLocalSearch = (event: ChangeEvent<HTMLInputElement>) => {
  //   setLocalSearchValue(event.target.value);
  // };

  const handleDatePropSearch = (value: Date | null, element: any) => {
    let formattedDate = '';

    if (value) {
      // Create a new Date object and check if it's valid
      const dateObj = new Date(value);
      const isValidDate = !Number.isNaN(dateObj.getTime());

      if (isValidDate) {
        // Check if we have a complete 4-digit year
        const year = dateObj.getFullYear();
        const isCompleteYear = year >= 1000 && year <= 9999;

        if (isCompleteYear) {
          const convertedDate = convertDateYYYYMMDD(dateObj);
          if (convertedDate) {
            formattedDate = convertedDate;
          } else {
            // If conversion failed, don't update the search - return early
            return;
          }
        } else {
          // If incomplete year (like 200 instead of 2000), don't update yet
          return;
        }
      } else {
        // If invalid date, don't update the search - return early
        return;
      }
    }

    setLocalPropValues((preVal: propertyType[]) => {
      const indexToUpdate = preVal.findIndex((e) => e.propName === element.id);

      if (indexToUpdate !== -1) {
        const updatedArray = [...preVal];
        if (formattedDate) {
          updatedArray[indexToUpdate] = {
            ...updatedArray[indexToUpdate],
            value: formattedDate,
          };
        } else {
          // Remove the filter if no valid date
          updatedArray.splice(indexToUpdate, 1);
        }
        return updatedArray;
      }

      // Only add if we have a valid formatted date
      if (formattedDate) {
        return [
          ...preVal,
          {
            propName: element.id,
            value: formattedDate,
            type: 'date',
          },
        ];
      }

      return preVal;
    });
  };

  const handleTextPropSearch = (value: string, element: any) => {
    setLocalPropValues((preVal: propertyType[]) => {
      const indexToUpdate = preVal.findIndex((e) => e.propName === element.id);

      let updatedArray = [...preVal];

      if (indexToUpdate !== -1) {
        updatedArray[indexToUpdate] = {
          ...updatedArray[indexToUpdate],
          value, // incase user input blank space
        };

        updatedArray = updatedArray.filter((data) => data.value !== ''); // remove property that user input nothing

        return updatedArray;
      }

      updatedArray = [
        ...preVal,
        {
          propName: element.id,
          value,
          type: element.datatype ?? 'string',
        },
      ];

      updatedArray = updatedArray.filter((data) => data.value !== ''); // remove property that user input nothing

      return updatedArray;
    });
  };

  const handleClearFilter = useCallback(() => {
    setPropSearch([]);
    setLocalPropValues([]);
  }, [setPropSearch]);

  // eslint-disable-next-line react/no-unstable-nested-components
  const SearchComponent = (): React.ReactNode => {
    const FilterComponent: React.ReactNode = filterColumn.map((element) => {
      if (element.datatype === 'date') {
        let newDate;
        // Use localPropValues instead of propSearch for UI display
        const property = localPropValues.find((p) => p.propName === element.id);

        if (property && property.value) {
          // Ensure property.value is a string or Date (not boolean)
          if (typeof property.value === 'string' || property.value instanceof Date) {
            // Validate the saved date value before parsing with dayjs
            const testDate = new Date(property.value);
            const isValidDate = !Number.isNaN(testDate.getTime());

            if (isValidDate) {
              newDate = dayjs(property.value);
            } else {
              // If saved value is invalid, clear it and set to null
              newDate = null;
              // Also remove the invalid property from local state
              setLocalPropValues((prevValues) =>
                prevValues.filter((p) => p.propName !== element.id)
              );
            }
          } else {
            // If property.value is not a string or Date, remove it
            newDate = null;
            setLocalPropValues((prevValues) =>
              prevValues.filter((p) => p.propName !== element.id)
            );
          }
        } else {
          newDate = null;
        }

        return (
          <Grid item key={`search${element.id}Grid`} xs={12} sm={6} md={3}>
            <FormControl size="small" fullWidth>
              <DatePicker
                id={`search${element.id}`}
                slotProps={{ textField: { size: 'small' } }}
                label={element.label}
                format="MMM DD, YYYY"
                // @ts-ignore
                value={newDate}
                onChange={(date: Date | null) => handleDatePropSearch(date, element)}
              />
            </FormControl>
          </Grid>
        );
      }

      // Use localPropValues instead of propSearch for UI display
      const property = localPropValues.find((p) => p.propName === element.id);

      if (element.datatype === 'select') {
        return (
          <Grid item key={`search${element.id}Grid`} xs={12} sm={6} md={3}>
            <Autocomplete
              id={`search${element.id}`}
              size="small"
              options={
                element.selectArray?.map((sel) => ({ value: sel.id, label: sel.text })) || []
              }
              getOptionLabel={(option) => {
                if (typeof option === 'string') {
                  const found = element.selectArray?.find((item) => item.id === option);
                  return found ? found.text : '';
                }
                return option.label || '';
              }}
              isOptionEqualToValue={(option, value) => {
                if (typeof value === 'string') {
                  return option.value === value;
                }
                return option.value === value.value;
              }}
              value={
                property
                  ? {
                    value: property.value,
                    label:
                      element.selectArray?.find((sel) => sel.id === property.value)?.text || '',
                  }
                  : null
              }
              onChange={(_, newValue) => {
                handleTextPropSearch(newValue?.value ? newValue.value.toString() : '', element);
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  fullWidth
                  label={element.label}
                  size="small"
                  sx={{ textAlign: 'left' }}
                />
              )}
              noOptionsText="No options found"
            />
          </Grid>
        );
      }

      return (
        <Grid key={`search${element.id}Grid`} xs={12} sm={6} md={3} item>
          <TextField
            fullWidth
            id={`search${element.id}`}
            label={element.label}
            variant="outlined"
            size="small"
            value={property ? property.value : ''}
            onChange={(event) => {
              handleTextPropSearch(event.target.value, element);
            }}
          />
        </Grid>
      );
    });

    return (
      <Box sx={{ mt: 1 }}>
        <Grid container spacing={2} columns={12}>
          {/* <Grid xs={12} sm={6} md={3} item>
            <TextField
              id="search"
              label="Search"
              variant="outlined"
              size="small"
              value={localSearchValue}
              fullWidth
              onChange={handleLocalSearch}
            />
          </Grid> */}

          {FilterComponent}

          {filterColumn.length !== 0 && (
            <Grid item>
              <RoundIconButtonForm
                handleClick={handleClearFilter}
                disabled={propSearch.length === 0}
                variant="outlined"
                startIcon={<Iconify icon="eva:trash-2-outline" />}
                color="error"
              >
                Clear
              </RoundIconButtonForm>
            </Grid>
          )}
        </Grid>
      </Box>
    );
  };

  return <>{SearchComponent()}</>;
};

export default FilterHeader;
