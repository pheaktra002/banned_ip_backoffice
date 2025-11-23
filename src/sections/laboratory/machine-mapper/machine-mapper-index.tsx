import { useState } from 'react';
import { enqueueSnackbar } from 'notistack';
import { useForm, Controller } from 'react-hook-form';

import SaveIcon from '@mui/icons-material/Save';
import {
  Box,
  Table,
  Paper,
  Switch,
  Tooltip,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  TextField,
  IconButton,
  Autocomplete,
  TableContainer,
  FormControlLabel,
} from '@mui/material';

import { paths } from 'src/routes/paths';

import { endpoints } from 'src/utils/axios';

import { useGetSWR } from 'src/api/treatment';
import { useLookup } from 'src/api/lookup/use-lookup';
import { generalSubmitForm } from 'src/constants/constant-function';

import MyContainer from 'src/components/customize/my-container';

interface LabTest {
  id: string;
  name: string;
  [key: string]: any;
}

interface MachineMapper {
  id?: string;
  testId?: string;
  observationId: string;
  machineName: string;
  isActive: boolean;
  [key: string]: any;
}

interface FormValues {
  testId: string;
  isActive: boolean;
}

const MachineMapperIndex = () => {
  const pageTitle = 'Machine Mappers';
  const { data: machineMapperResponse, mutate } = useGetSWR<{ data: MachineMapper[] }>(
    endpoints.laboratory.machineMapper.list
  );
  const machineMapperList: MachineMapper[] = Array.isArray(machineMapperResponse?.data)
    ? machineMapperResponse.data
    : [];

  const { data: lookupLabTestResponse } = useLookup(endpoints.laboratory.test.lookup);
  const lookupLabTestList: LabTest[] = Array.isArray(lookupLabTestResponse?.data)
    ? lookupLabTestResponse.data
    : [];

  return (
    <MyContainer title={pageTitle} path={paths.laboratory.machineMapper.root}>
      <TableContainer component={Paper}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Machine Name</TableCell>
              <TableCell>Observation ID</TableCell>
              <TableCell>Lab Test</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="center">Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {machineMapperList.length > 0 ? (
              machineMapperList.map((mapper, index) => (
                <MachineMapperRow
                  key={mapper.id || `mapper-${index}`}
                  mapper={mapper}
                  lookupLabTestList={lookupLabTestList}
                  mutate={mutate}
                />
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  No machine mappers found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </MyContainer>
  );
};

interface MachineMapperRowProps {
  mapper: MachineMapper;
  lookupLabTestList: LabTest[];
  mutate: () => void;
}

const MachineMapperRow = ({ mapper, lookupLabTestList, mutate }: MachineMapperRowProps) => {
  const { id, testId: initialTestId = '', observationId, machineName, isActive } = mapper;
  const { control, handleSubmit, watch } = useForm<FormValues>({
    defaultValues: { testId: initialTestId, isActive },
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentTestId = watch('testId');
  const currentIsActive = watch('isActive');
  const isSaveDisabled =
    (!currentTestId || (currentTestId === initialTestId && currentIsActive === isActive));

  const onSubmit = handleSubmit(async (data) => {
    try {
      setIsSubmitting(true);

      await generalSubmitForm({
        id,
        eventData: {
          id,
          testId: data.testId,
          observationId,
          machineName,
          isActive: data.isActive,
        },
        formUrl: endpoints.laboratory.machineMapper.store,
        onError: (msg: string) => {
          enqueueSnackbar(msg, { variant: 'error' });
        },
        getValues: () => data,
        setValue: () => { },
        addSaveAndMore: false,
        onClose: () => console.log('Form closed'),
        onDone: (msg: string) => {
          enqueueSnackbar(msg, { variant: 'success' });
        },
      });

      mutate();
    } catch (error) {
      // Optionally handle error here
      console.error(error);
    }
  });

  // Helper for Autocomplete option key generation
  const getOptionKey = (option: LabTest) =>
    option.id ? `option-${option.id}` : `option-${option.name}`;

  return (
    <TableRow hover>
      <TableCell>{machineName}</TableCell>
      <TableCell>{observationId}</TableCell>
      <TableCell>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Controller
            name="testId"
            control={control}
            render={({ field, fieldState }) => (
              <Autocomplete
                fullWidth
                options={lookupLabTestList}
                value={lookupLabTestList.find((option) => option.id === field.value) || null}
                onChange={(_, newValue) => field.onChange(newValue ? newValue.id : '')}
                getOptionLabel={(option: LabTest) => option.name}
                isOptionEqualToValue={(option, value) => option.id === value?.id}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder="Choose Lab Test"
                    error={Boolean(fieldState.error)}
                    helperText={fieldState.error?.message}
                  />
                )}
                renderOption={(props, option) => (
                  <li {...props} key={getOptionKey(option)}>
                    {option.name}
                  </li>
                )}
              />
            )}
          />
        </Box>
      </TableCell>
      <TableCell>
        <Controller
          name="isActive"
          control={control}
          render={({ field }) => (
            <FormControlLabel
              control={
                <Switch
                  checked={field.value}
                  onChange={(e) => field.onChange(e.target.checked)}
                  name="isActive"
                  color="primary"
                />
              }
              label={field.value ? 'Active' : 'Inactive'}
            />
          )}
        />
      </TableCell>
      <TableCell align="center">
        <Tooltip
          title={isSubmitting || isSaveDisabled ? '' : 'Save'}
          placement="top"
          arrow
          disableHoverListener={isSubmitting || isSaveDisabled}
        >
          <span>
            <IconButton
              size="small"
              color="primary"
              onClick={onSubmit}
              disabled={isSubmitting || isSaveDisabled}
            >
              <SaveIcon />
            </IconButton>
          </span>
        </Tooltip>
      </TableCell>
    </TableRow>
  );
};

export default MachineMapperIndex;
