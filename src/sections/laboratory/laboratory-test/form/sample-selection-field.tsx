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
  Checkbox,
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

// Component for handling Sample Source and Sample Type selection
const SampleSelectionField = ({
  value,
  onChange,
  title,
}: {
  value: string;
  onChange: (value: string) => void;
  title: string;
}) => {
  const [items, setItems] = useState<{ source: string; selected: boolean }[]>([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState({ source: '', selected: false });
  const [editIndex, setEditIndex] = useState(-1);

  // Initialize state when the value prop changes
  useEffect(() => {
    if (value) {
      try {
        setItems(typeof value === 'string' ? JSON.parse(value) : value);
      } catch (error) {
        console.error(`Failed to parse ${title} value:`, error);
        setItems([]);
      }
    } else {
      setItems([]);
    }
  }, [value, title]);

  const handleOpenAddDialog = () => {
    setCurrentItem({ source: '', selected: false });
    setIsAddDialogOpen(true);
  };

  const handleOpenEditDialog = (item: any, index: number) => {
    setCurrentItem({ ...item });
    setEditIndex(index);
    setIsEditDialogOpen(true);
  };

  const handleCloseDialogs = () => {
    setIsAddDialogOpen(false);
    setIsEditDialogOpen(false);
  };

  const handleAddItem = () => {
    if (!currentItem.source) return;

    const newItems = [...items, currentItem];
    setItems(newItems);
    onChange(JSON.stringify(newItems));
    setIsAddDialogOpen(false);
    setCurrentItem({ source: '', selected: false });
  };

  const handleEditItem = () => {
    if (!currentItem.source) return;

    const newItems = [...items];
    newItems[editIndex] = currentItem;
    setItems(newItems);
    onChange(JSON.stringify(newItems));
    setIsEditDialogOpen(false);
    setCurrentItem({ source: '', selected: false });
  };

  const handleDeleteItem = (index: number) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
    onChange(newItems.length > 0 ? JSON.stringify(newItems) : '[]');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value: newValue } = e.target;
    setCurrentItem((prev) => ({ ...prev, [name]: newValue }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentItem((prev) => ({ ...prev, selected: e.target.checked }));
  };

  const handleToggleSelection = (index: number) => {
    const newItems = [...items];
    newItems[index].selected = !newItems[index].selected;
    setItems(newItems);
    onChange(JSON.stringify(newItems));
  };

  return (
    <Box sx={{ mb: 3 }}>
      <Typography variant="subtitle1" sx={{ mb: 1 }}>
        {title}
      </Typography>

      <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
        {items.length > 0 ? (
          <TableContainer sx={{ maxHeight: 300 }}>
            <Table stickyHeader size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Source</TableCell>
                  <TableCell align="center">Selected</TableCell>
                  <TableCell align="right" width="120px">
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {items.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell>{item.source}</TableCell>
                    <TableCell align="center">
                      <Checkbox
                        checked={item.selected}
                        onChange={() => handleToggleSelection(index)}
                      />
                    </TableCell>
                    <TableCell align="right">
                      <IconButton size="small" onClick={() => handleOpenEditDialog(item, index)}>
                        <EditIcon fontSize="small" />
                      </IconButton>
                      <IconButton size="small" onClick={() => handleDeleteItem(index)}>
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
            No {title.toLowerCase()} options added yet
          </Typography>
        )}

        <Button
          variant="outlined"
          startIcon={<AddIcon />}
          onClick={handleOpenAddDialog}
          sx={{ mt: 2 }}
        >
          Add {title} Option
        </Button>
      </Paper>

      {/* Add Dialog */}
      <Dialog open={isAddDialogOpen} onClose={handleCloseDialogs} maxWidth="sm" fullWidth>
        <DialogTitle>Add {title} Option</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              fullWidth
              label="Source"
              name="source"
              value={currentItem.source}
              onChange={handleInputChange}
              placeholder="e.g., Blood"
              required
              sx={{
                '& .MuiFormLabel-asterisk': {
                  color: 'error.main',
                },
              }}
            />
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Checkbox
                checked={currentItem.selected}
                onChange={handleCheckboxChange}
                name="selected"
              />
              <Typography>Selected by default</Typography>
            </Box>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialogs}>Cancel</Button>
          <Button onClick={handleAddItem} variant="contained" disabled={!currentItem.source}>
            Add
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onClose={handleCloseDialogs} maxWidth="sm" fullWidth>
        <DialogTitle>Edit {title} Option</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              fullWidth
              label="Source"
              name="source"
              value={currentItem.source}
              onChange={handleInputChange}
              required
              sx={{
                '& .MuiFormLabel-asterisk': {
                  color: 'error.main',
                },
              }}
            />
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Checkbox
                checked={currentItem.selected}
                onChange={handleCheckboxChange}
                name="selected"
              />
              <Typography>Selected by default</Typography>
            </Box>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialogs}>Cancel</Button>
          <Button onClick={handleEditItem} variant="contained" disabled={!currentItem.source}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default SampleSelectionField;
