import {Snackbar} from "@mui/material";
import Alert from "@mui/material/Alert";

type props = {
  value?: string,
  showSnack?: boolean,
  onClose?: VoidFunction,
  bg? : ('success' | 'info' | 'warning' | 'error')

};


export default function MySnackbar({showSnack, onClose, value = 'Data was submit successful', bg = 'success'}: props) {

  return (
    <Snackbar
      open={showSnack}
      anchorOrigin={{vertical: 'top', horizontal: 'right'}}

      autoHideDuration={5000}
      onClose={onClose}
    >
      <Alert
        onClose={onClose}
        severity={bg}
        variant="standard"
        sx={{width: '100%'}}
      >
        {value}
      </Alert>
    </Snackbar>
  )
}
