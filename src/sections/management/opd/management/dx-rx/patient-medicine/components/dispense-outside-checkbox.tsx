import { enqueueSnackbar } from 'notistack';
import { useState, useCallback } from 'react';

import { Checkbox, FormControlLabel } from '@mui/material';

import { endpoints } from 'src/utils/axios';

import { submitApi } from 'src/api/api-form';

import { TPrescriptionDetail } from 'src/types/treatment';

// Custom hook for debouncing
function useDebounce<T extends (...args: any[]) => any>(
  callback: T,
  delay: number
): (...args: Parameters<T>) => void {
  const [debounceTimer, setDebounceTimer] = useState<NodeJS.Timeout | null>(null);

  return useCallback(
    (...args: Parameters<T>) => {
      if (debounceTimer) {
        clearTimeout(debounceTimer);
      }

      const newTimer = setTimeout(() => {
        callback(...args);
      }, delay);

      setDebounceTimer(newTimer);
    },
    [callback, delay, debounceTimer]
  );
}

interface DispenseOutsideCheckboxProps {
  row: TPrescriptionDetail;
  onRefresh: () => void;
}

export default function DispenseOutsideCheckbox({
  row,
  onRefresh
}: DispenseOutsideCheckboxProps) {
  const [isDispensedOutside, setIsDispensedOutside] = useState<boolean>(row.isDispensedOutside);
  const [isUpdating, setIsUpdating] = useState<boolean>(false);

  const handleDispenseOutsideChangeInternal = async (checked: boolean) => {
    if (isUpdating) return;

    setIsUpdating(true);
    try {
      if (!row.id) return;

      const response = await submitApi(endpoints.prescription.detail.dispenseOutside(row.id, checked), null);
      if (response?.data?.success) {
        setIsDispensedOutside(checked);
        enqueueSnackbar(
          checked
            ? 'Successfully marked prescription as dispensed outside.'
            : 'Successfully unmarked prescription as dispensed outside.',
          { variant: 'success' }
        );
        onRefresh();
      } else {
        setIsDispensedOutside(!checked);
        enqueueSnackbar(response?.data?.message || 'Failed to update dispense outside status.', { variant: 'error' });
      }
    } catch (error: any) {
      setIsDispensedOutside(!checked);
      enqueueSnackbar(error?.message || 'An error occurred while updating dispense outside status.', { variant: 'error' });
    } finally {
      setIsUpdating(false);
    }
  };

  // Debounce the API call to prevent spamming (500ms delay)
  const debouncedHandleChange = useDebounce(handleDispenseOutsideChangeInternal, 500);

  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { checked } = event.target;

    // Immediately update the UI
    setIsDispensedOutside(checked);

    // Debounce the API call
    debouncedHandleChange(checked);
  };

  return (
    <FormControlLabel
      control={
        <Checkbox
          checked={isDispensedOutside}
          onChange={handleCheckboxChange}
          disabled={isUpdating || row.isDispensed}
          color="primary"
          size="small" />
      }
      label={undefined} />
  );
} 