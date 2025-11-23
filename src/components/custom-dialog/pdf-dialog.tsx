import { LoadingButton } from '@mui/lab';
import { Dialog, Button, DialogTitle, DialogContent, DialogActions } from '@mui/material';

type PdfViewerDialogProps = {
  open: boolean;
  onClose: () => void;
  pdfUrl: string | null;
};

const PdfViewerDialog = ({ open, onClose, pdfUrl }: PdfViewerDialogProps) => (
  <Dialog
    open={open}
    onClose={onClose}
    maxWidth="md"
    fullWidth
    sx={{ '& .MuiDialog-paper': { height: '90vh' } }}
  >
    <DialogTitle>Result PDF</DialogTitle>
    <DialogContent dividers sx={{ height: '100%', minHeight: 500 }}>
      {pdfUrl ? (
        <iframe
          src={pdfUrl}
          title="Result PDF Viewer"
          width="100%"
          height="100%"
          style={{ border: 'none' }}
        />
      ) : (
        'Loading PDF...'
      )}
    </DialogContent>
    <DialogActions>
      <Button variant="outlined" onClick={() => onClose()}>
        Close
      </Button>
      <LoadingButton
        variant="contained"
        color="primary"
        onClick={() => {
          if (pdfUrl) {
            const link = document.createElement('a');
            link.href = pdfUrl;
            link.download = 'result.pdf';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          }
        }}
      >
        Download PDF
      </LoadingButton>
    </DialogActions>
  </Dialog>
);

export default PdfViewerDialog;
