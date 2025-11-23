import * as React from 'react';

import Button from '@mui/material/Button';
import { DialogContent } from '@mui/material';
import LoadingButton from "@mui/lab/LoadingButton";
import DialogActions from '@mui/material/DialogActions';

import { ReturnType } from "../../hooks/use-boolean";


type props = {
  onClose: VoidFunction;
  isSubmitting?: boolean;
  children: React.ReactNode;
  addSaveAndMore?: ReturnType;
  hideSubmit?: boolean;
  hiddenBtnCancel?: boolean;
  submitBtnText?: string;
  submitBtnColor?: 'primary' | 'secondary' | 'error' | 'warning' | 'info' | 'success' | 'inherit';
};

export default function FormAction({ isSubmitting, onClose, children, addSaveAndMore, hideSubmit, hiddenBtnCancel = true, submitBtnText = 'Save', submitBtnColor = 'primary' }: props) {
  return (
    <>
      <DialogContent
        dividers
      >
        {children}
      </DialogContent>
      <DialogActions>
        {
          hiddenBtnCancel &&
          <Button
            variant="outlined"
            onClick={onClose}
          >
            {isSubmitting ? 'Cancel' : 'Close'}
          </Button>
        }

        {
          !hideSubmit &&
          <LoadingButton
            variant={submitBtnColor === 'inherit' ? 'text' : 'contained'}
            color={submitBtnColor === 'inherit' ? 'inherit' : submitBtnColor}
            type="submit"
            loading={isSubmitting}
            onClick={addSaveAndMore?.onFalse}
          >
            {submitBtnText}
          </LoadingButton>
        }

        {
          (addSaveAndMore && !hideSubmit)
            ? (
              <LoadingButton
                variant="contained"
                type="submit"
                loading={isSubmitting}
                onClick={addSaveAndMore.onTrue}
              >
                Save & More
              </LoadingButton>)
            : ''
        }

      </DialogActions>
    </>

  );
}
