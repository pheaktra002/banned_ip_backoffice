import * as yup from 'yup';
import { useState } from 'react';
import { enqueueSnackbar } from 'notistack';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import {
  Box,
  Dialog,
  Button,
  TextField,
  Typography,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';

import { endpoints } from 'src/utils/axios';

import { handleUpdate } from 'src/api/api-form';

// Validation schema
const schema = yup.object().shape({
  reasonToVisit: yup.string().required('Reason to visit is required'),
});

interface FormData {
  reasonToVisit: string;
}

interface UpdateReasonToVisitModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (id: string, reason: string) => void;
  data?: {
    id: string;
    reason: string;
  } | null;
}

export default function UpdateReasonToVisitModal({
  open,
  onClose,
  onSubmit,
  data
}: UpdateReasonToVisitModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      reasonToVisit: data?.reason || '',
    },
  });

  const handleFormSubmit = async (formData: FormData) => {
    if (!data?.id) return;

    setIsSubmitting(true);
    try {
      const response = await handleUpdate(
        endpoints.visit.updateReasonToVisit(data.id),
        { reasonToVisit: formData.reasonToVisit }
      );

      if (response.data.success) {
        enqueueSnackbar(response.data.message, { variant: 'success' });
        onSubmit(data.id, formData.reasonToVisit);
        handleClose();
      } else {
        enqueueSnackbar(response.data.message, { variant: 'error' });
      }
    } catch (error: any) {
      enqueueSnackbar(error.message || 'Failed to update reason to visit', { variant: 'error' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Update Reason to Visit</DialogTitle>
      <form onSubmit={handleSubmit(handleFormSubmit)}>
        <DialogContent>
          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              Current reason: {data?.reason || 'Not specified'}
            </Typography>
          </Box>
          <Controller
            name="reasonToVisit"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                multiline
                rows={4}
                label="New Reason to Visit"
                placeholder="Enter the new reason for visit..."
                error={!!errors.reasonToVisit}
                helperText={errors.reasonToVisit?.message}
                disabled={isSubmitting}
              />
            )}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Updating...' : 'Update'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}  