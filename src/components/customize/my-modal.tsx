import Dialog from '@mui/material/Dialog';
import { IconButton } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import DialogTitle from '@mui/material/DialogTitle';

import Iconify from "../iconify";
import { ReturnType } from "../../hooks/use-boolean";




type props = {
  width?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  hookBoolean: ReturnType;
  children: any;

  formName?: any;
  fullScreen?: boolean;
};

export default function MyModal({
  width = 'xs',
  hookBoolean,
  formName,
  children,
  fullScreen,
}: props) {
  const theme = useTheme();


  return (
    <Dialog
      fullScreen={fullScreen}
      fullWidth
      maxWidth={width}
      open={hookBoolean.value}
      scroll="paper"
      aria-labelledby="scroll-dialog-title"
      aria-describedby="scroll-dialog-description"
      // onClose={hookBoolean.onFalse}
      onClose={(event, reason) => {
        if (reason !== "backdropClick") {
          hookBoolean.onFalse();
        }
      }}
      transitionDuration={{
        enter: theme.transitions.duration.shortest,
        exit: theme.transitions.duration.shortest - 80,
      }}
    >
      <DialogTitle>
        {formName}
        <IconButton onClick={hookBoolean.onFalse} sx={{ float: 'right', p: 0 }}><Iconify icon="humbleicons:times" /></IconButton>
      </DialogTitle>
      {children}
    </Dialog>
  );
}
