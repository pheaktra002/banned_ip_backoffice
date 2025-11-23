import { Button, DialogActions, DialogContent, DialogContentText } from '@mui/material';

import { ReturnType } from 'src/hooks/use-boolean';

import MyModal from 'src/components/customize/my-modal';

interface ConfirmTransferModalProps {
    isOpen: ReturnType;
    onConfirm: () => void;
}

export default function ConfirmTransferModal({
    isOpen,
    onConfirm,
}: ConfirmTransferModalProps) {
    return (
        <MyModal width="sm" hookBoolean={isOpen} formName="Confirm Transfer">
            <DialogContent>
                <DialogContentText>
                    Are you sure you want to transfer these items? This action cannot be undone.
                </DialogContentText>
            </DialogContent>
            <DialogActions>
                <Button onClick={isOpen.onFalse} color="inherit">
                    Cancel
                </Button>
                <Button onClick={onConfirm} color="primary" variant="contained" autoFocus>
                    Confirm
                </Button>
            </DialogActions>
        </MyModal>
    );
} 