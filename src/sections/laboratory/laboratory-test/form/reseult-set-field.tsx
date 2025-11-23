import { useState, useEffect } from 'react';

import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import {
  Box,
  Paper,
  Table,
  Stack,
  Button,
  Dialog,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  TextField,
  Typography,
  IconButton,
  DialogTitle,
  DialogContent,
  DialogActions,
  TableContainer,
} from '@mui/material';

const ResultSetField = ({ value, onChange }: any) => {
  const [resultSet, setResultSet] = useState<{ result: string; resultCode: string }[]>([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState({ result: '', resultCode: '' });
  const [editIndex, setEditIndex] = useState(-1);

  // Initialize state when the value prop changes
  useEffect(() => {
    if (value) {
      try {
        setResultSet(typeof value === 'string' ? JSON.parse(value) : value);
      } catch (error) {
        console.error('Failed to parse result set value:', error);
        setResultSet([]);
      }
    } else {
      setResultSet([]);
    }
  }, [value]);

  const handleOpenAddDialog = () => {
    setCurrentItem({ result: '', resultCode: '' });
    setIsAddDialogOpen(true);
  };

  const handleOpenEditDialog = (item: any, index: any) => {
    setCurrentItem({ ...item });
    setEditIndex(index);
    setIsEditDialogOpen(true);
  };

  const handleCloseDialogs = () => {
    setIsAddDialogOpen(false);
    setIsEditDialogOpen(false);
  };

  const handleAddResult = () => {
    if (!currentItem.result || !currentItem.resultCode) return;

    const newResultSet = [...resultSet, currentItem];
    setResultSet(newResultSet);
    onChange(JSON.stringify(newResultSet));
    setIsAddDialogOpen(false);
    setCurrentItem({ result: '', resultCode: '' });
  };

  const handleEditResult = () => {
    if (!currentItem.result || !currentItem.resultCode) return;

    const newResultSet = [...resultSet];
    newResultSet[editIndex] = currentItem;
    setResultSet(newResultSet);
    onChange(JSON.stringify(newResultSet));
    setIsEditDialogOpen(false);
    setCurrentItem({ result: '', resultCode: '' });
  };

  const handleDeleteResult = (index: any) => {
    const newResultSet = resultSet.filter((_, i) => i !== index);
    setResultSet(newResultSet);
    onChange(newResultSet.length > 0 ? JSON.stringify(newResultSet) : '');
  };

  const handleInputChange = (e: any) => {
    const { name, value: newValue } = e.target;
    setCurrentItem((prev) => ({ ...prev, [name]: newValue }));
  };

  return (
    <Box sx={{ mb: 3 }}>
      <Typography variant="subtitle1" sx={{ mb: 1 }}>
        Result Set
      </Typography>

      <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
        {resultSet.length > 0 ? (
          <TableContainer sx={{ maxHeight: 300 }}>
            <Table stickyHeader size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Result</TableCell>
                  <TableCell>Result Code</TableCell>
                  <TableCell align="right" width="120px">
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {resultSet.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell>{item.result}</TableCell>
                    <TableCell>{item.resultCode}</TableCell>
                    <TableCell align="right">
                      <IconButton size="small" onClick={() => handleOpenEditDialog(item, index)}>
                        <EditIcon fontSize="small" />
                      </IconButton>
                      <IconButton size="small" onClick={() => handleDeleteResult(index)}>
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <Typography color="text.secondary" align="center" sx={{ py: 3 }}>
            No result options added yet
          </Typography>
        )}

        <Button
          variant="outlined"
          startIcon={<AddIcon />}
          onClick={handleOpenAddDialog}
          sx={{ mt: 2 }}
        >
          Add Result Option
        </Button>
      </Paper>

      {/* Add Dialog */}
      <Dialog open={isAddDialogOpen} onClose={handleCloseDialogs} maxWidth="sm" fullWidth>
        <DialogTitle>Add Result Option</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              fullWidth
              label="Result"
              name="result"
              value={currentItem.result}
              onChange={handleInputChange}
              placeholder="e.g., 0 - 1 (N:<10 cells/HPF)"
              required
            />
            <TextField
              fullWidth
              label="Result Code"
              name="resultCode"
              value={currentItem.resultCode}
              onChange={handleInputChange}
              placeholder="e.g., Leu_1-21"
              required
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialogs}>Cancel</Button>
          <Button
            onClick={handleAddResult}
            variant="contained"
            disabled={!currentItem.result || !currentItem.resultCode}
          >
            Add
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onClose={handleCloseDialogs} maxWidth="sm" fullWidth>
        <DialogTitle>Edit Result Option</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              fullWidth
              label="Result"
              name="result"
              value={currentItem.result}
              onChange={handleInputChange}
              required
            />
            <TextField
              fullWidth
              label="Result Code"
              name="resultCode"
              value={currentItem.resultCode}
              onChange={handleInputChange}
              required
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialogs}>Cancel</Button>
          <Button
            onClick={handleEditResult}
            variant="contained"
            disabled={!currentItem.result || !currentItem.resultCode}
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ResultSetField;
