import {
  Card,
  Table,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  CardHeader,
  CardContent,
  ListItemText,
  TableContainer,
} from '@mui/material';

import { fCurrency } from 'src/utils/format-number';
import { fTime, fromDatabase } from 'src/utils/format-time';

import Scrollbar from 'src/components/scrollbar';

import { TInvoicePaidHistory } from 'src/types/invoice';

// ------------------------------------------------------------------------
type Props = {
  title: string;
  list: TInvoicePaidHistory[];
  [key: string]: any;
};
// ------------------------------------------------------------------------

export default function InvoicePaymentHistory({ title, list, ...other }: Props) {
  return (
    <Card {...other}>
      <CardHeader title={title} />
      <CardContent>
        {list.length > 0 ? (
          <TableContainer>
            <Scrollbar>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>#</TableCell>
                    <TableCell>Created By</TableCell>
                    <TableCell>Payment Date</TableCell>
                    <TableCell align="right">Amount Paid</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {list.map((row, index: number) => (
                    <TableRow key={row.id}>
                      <TableCell>{index + 1}</TableCell>
                      <TableCell>{row.createdBy}</TableCell>
                      <TableCell>
                        <ListItemText
                          primary={fromDatabase(row.paymentDate)}
                          secondary={fTime(row.paymentDate)}
                          primaryTypographyProps={{ typography: 'body2', noWrap: true }}
                          secondaryTypographyProps={{
                            mt: 0.5,
                            component: 'span',
                            typography: 'caption',
                          }}
                        />
                      </TableCell>
                      <TableCell align="right">{fCurrency(row.amountPaid)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Scrollbar>
          </TableContainer>
        ) : (
          <TableContainer>
            <Scrollbar>
              <Table>
                <TableBody>
                  <TableRow>
                    <TableCell colSpan={4} align="center">
                      No payment yet.
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </Scrollbar>
          </TableContainer>
        )}
      </CardContent>
    </Card>
  );
}
