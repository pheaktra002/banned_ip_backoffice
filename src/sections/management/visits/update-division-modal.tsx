import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { useMemo, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';

import {
  Box,
  Dialog,
  Button,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';

import { endpoints } from 'src/utils/axios';

import { ApiLookUpTypes } from 'src/auth/types';
import { useLookup } from 'src/api/lookup/use-lookup';

import FormProvider, { RHFAutocomplete } from 'src/components/hook-form';

// ----------------------------------------------------------------------

type TProps = {
  open: boolean;
  onClose: VoidFunction;
  onSubmit: (id: string, division: string) => void;
  data: { id: string; division: string } | null;
};

// ----------------------------------------------------------------------

export default function UpdateDivisionModal({ open, onClose, onSubmit, data }: TProps) {
  const { data: lookupDivision } = useLookup(`${endpoints.division.lookup}`);

  const listDivision = useMemo(() =>
    Array.isArray(lookupDivision?.data) ? lookupDivision.data : [],
    [lookupDivision?.data]
  );

  const EventSchema = Yup.object().shape({
    division: Yup.object().required('Division is required'),
  });

  const methods = useForm({
    resolver: yupResolver(EventSchema),
    defaultValues: {
      division: undefined,
    },
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
    reset,
  } = methods;

  useEffect(() => {
    if (data && listDivision.length > 0) {
      const currentDivision = listDivision.find(
        (div: ApiLookUpTypes) => div.name === data.division
      );
      if (currentDivision) {
        methods.setValue('division', currentDivision);
      }
    }
  }, [data, listDivision, methods]);

  const onSubmitForm = handleSubmit(async (formData) => {
    if (data && formData.division) {
      const divisionName = (formData.division as ApiLookUpTypes).name;
      onSubmit(data.id, divisionName);
      reset();
    }
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Update Division</DialogTitle>
      <FormProvider methods={methods} onSubmit={onSubmitForm}>
        <DialogContent>
          <Box sx={{ pt: 1 }}>
            <RHFAutocomplete
              name="division"
              label="Division"
              placeholder="Choose a division"
              fullWidth
              options={listDivision}
              getOptionLabel={(option) => (option as ApiLookUpTypes).name}
              isOptionEqualToValue={(option: ApiLookUpTypes, value: ApiLookUpTypes) =>
                option.id === value.id
              }
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={isSubmitting}>
            Update
          </Button>
        </DialogActions>
      </FormProvider>
    </Dialog>
  );
}
