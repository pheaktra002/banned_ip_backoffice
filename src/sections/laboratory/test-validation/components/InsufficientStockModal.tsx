import { Table, Dialog, Button, TableRow, TableHead, TableCell, TableBody, DialogTitle, DialogContent } from '@mui/material';

type Props = {
  open: boolean;
  onClose: () => void;
  data: any[];
};

const InsufficientStockModal = ({ open, onClose, data }: Props) => (
  <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
    <DialogTitle>Insufficient Stock</DialogTitle>
    <DialogContent>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Material Name</TableCell>
            <TableCell>Required Quantity</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((item) => (
            <TableRow key={item.material_id}>
              <TableCell>{item.material_name}</TableCell>
              <TableCell sx={{ color: 'red' }}>{item.qty}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Button onClick={onClose} sx={{ my: 2 }} variant="contained" color="inherit" fullWidth>
        Close
      </Button>
    </DialogContent>
  </Dialog>
);

export default InsufficientStockModal;
