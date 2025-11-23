import { LoadingButton } from "@mui/lab";
import { Button, DialogContent, DialogActions, DialogContentText } from "@mui/material";

import { ReturnType } from "src/hooks/use-boolean";

import MyModal from "src/components/customize/my-modal";

type Props = {
  isOpen: ReturnType;
  isRechecked: ReturnType;
  handleConfirmValidateResult: () => void;
}

export default function ConfirmValidateModal({ isOpen, isRechecked, handleConfirmValidateResult }: Props) {
  return <MyModal width="sm" hookBoolean={isOpen} formName="Confirm Validate Result">
    <DialogContent>
      <DialogContentText>
        {isRechecked.value
          ? 'Some results are pending rechecking. Please review them before proceeding.'
          : 'Are you sure you want to save these results?'}
      </DialogContentText>
    </DialogContent>
    <DialogActions>
      <Button onClick={isOpen.onFalse} color="inherit">
        Close
      </Button>
      <LoadingButton
        disabled={isRechecked.value}
        onClick={handleConfirmValidateResult}
        color="inherit"
        variant="contained"
        autoFocus
      >
        Save
      </LoadingButton>
    </DialogActions>
  </MyModal>
};