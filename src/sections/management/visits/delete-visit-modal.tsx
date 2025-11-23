import * as Yup from 'yup';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import InputLabel from '@mui/material/InputLabel';
import DialogTitle from '@mui/material/DialogTitle';
import FormControl from '@mui/material/FormControl';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import FormHelperText from '@mui/material/FormHelperText';

import Iconify from 'src/components/iconify';
import FormProvider from 'src/components/hook-form';

// Validation schema
const DeleteVisitSchema = Yup.object().shape({
  reasonForDelete: Yup.string().required('Reason for deletion is required'),
});

type DeleteVisitFormData = {
  reasonForDelete: string;
};

type DeleteVisitModalProps = {
  open: boolean;
  onClose: () => void;
  onDelete: (reasonForDelete: string) => void;
  reasonOptions: { value: string; label: string }[];
  visitId?: string;
};

export default function DeleteVisitModal({
  open,
  onClose,
  onDelete,
  reasonOptions,
  visitId
}: DeleteVisitModalProps) {
  const methods = useForm<DeleteVisitFormData>({
    resolver: yupResolver(DeleteVisitSchema),
    defaultValues: {
      reasonForDelete: '',
    },
  });

  const { handleSubmit, reset, formState: { errors } } = methods;

  const onSubmit = (data: DeleteVisitFormData) => {
    onDelete(data.reasonForDelete);
    reset();
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Iconify icon="meteocons:code-orange-fill" width="2em" height="2em" />
          Delete Visit
        </Box>
      </DialogTitle>

      <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
        <DialogContent>
          <Box sx={{ mb: 2 }}>
            Are you sure you want to delete this visit? This action cannot be undone.
          </Box>

          <FormControl fullWidth error={!!errors.reasonForDelete}>
            <InputLabel id="reason-for-delete-label">Reason for Deletion *</InputLabel>
            <Select
              labelId="reason-for-delete-label"
              label="Reason for Deletion *"
              {...methods.register('reasonForDelete')}
            >
              {reasonOptions.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
            {errors.reasonForDelete && (
              <FormHelperText>{errors.reasonForDelete.message}</FormHelperText>
            )}
          </FormControl>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose} color="inherit">
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="error"
            startIcon={<Iconify icon="solar:trash-bin-minimalistic-line-duotone" />}
          >
            Delete Visit
          </Button>
        </DialogActions>
      </FormProvider>
    </Dialog>
  );
} 