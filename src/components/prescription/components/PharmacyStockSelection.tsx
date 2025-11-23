import { useMemo, useState } from 'react';

import {
  Box,
  Card,
  Table,
  Button,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  TextField,
  Typography,
  TableContainer,
  CircularProgress,
} from '@mui/material';

import { endpoints } from 'src/utils/axios';

import { useGetSWR } from 'src/api/treatment';

type PharmacyStockItem = {
  afterMeal: string;
  beforeMeal: string;
  campus: string;
  itemId: number;
  itemName: string;
  itemType: string;
  medicineForm: string;
  strength: string;
  takeAfternoon: string;
  takeEvening: string;
  takeMorning: string;
  takeNight: string;
  takeWhenNeed: string;
  totalStock: number;
  untilFinish: string;
  withMeal: string;
  purchaseCost: number;
};

type Props = {
  visitId: string;
  onSelectStock: (stock: any) => void;
};

export default function PharmacyStockSelection({ visitId, onSelectStock }: Props) {
  const url = useMemo(() => `${endpoints.listStock.detail.pharmacyStock}?visitId=${visitId}`, [visitId]);
  const { data, isLoading } = useGetSWR<PharmacyStockItem[]>(url);

  const rows: PharmacyStockItem[] = data?.data ?? [];

  const [search, setSearch] = useState('');
  const normalizedSearch = search.trim().toLowerCase();
  const filteredRows = normalizedSearch
    ? rows.filter((r) => r.itemName.toLowerCase().includes(normalizedSearch))
    : rows;

  return (
    <Card sx={{ mb: 5 }}>
      <Box p={2}>
        <TextField
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by item name"
        />
      </Box>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Item Name</TableCell>
              <TableCell>Form</TableCell>
              {/* <TableCell>Strength</TableCell> */}
              <TableCell>Type</TableCell>
              <TableCell>Purchase Cost</TableCell>
              <TableCell>Campus</TableCell>
              <TableCell align="right">Total Stock</TableCell>
              <TableCell align="center">Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading && (
              <TableRow>
                <TableCell colSpan={7}>
                  <Box display="flex" alignItems="center" justifyContent="center" py={3}>
                    <CircularProgress size={20} />
                    <Typography ml={1} variant="body2">Loading...</Typography>
                  </Box>
                </TableCell>
              </TableRow>
            )}
            {!isLoading && filteredRows.length === 0 && (
              <TableRow>
                <TableCell colSpan={7}>
                  <Box display="flex" alignItems="center" justifyContent="center" py={3}>
                    <Typography variant="body2" color="text.secondary">No data</Typography>
                  </Box>
                </TableCell>
              </TableRow>
            )}
            {!isLoading && filteredRows.map((row) => (
              <TableRow key={`${row.itemId}-${row.campus}`} hover>
                <TableCell>
                  <Typography variant="body1">{row.itemName} {row.strength}</Typography>
                </TableCell>
                <TableCell>{row.medicineForm}</TableCell>
                {/* <TableCell>{row.strength}</TableCell> */}
                <TableCell>{row.itemType}</TableCell>
                <TableCell>$ {parseFloat(row.purchaseCost?.toString())}</TableCell>
                <TableCell>{row.campus}</TableCell>
                <TableCell align="right">{row.totalStock}</TableCell>
                <TableCell align="center">
                  <Button
                    size="small"
                    color="primary"
                    variant="outlined"
                    onClick={() => onSelectStock(row)}
                  >
                    Add
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Card>
  );
}


