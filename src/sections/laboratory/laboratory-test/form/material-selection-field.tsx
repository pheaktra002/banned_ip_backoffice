import React, { useState, useEffect } from 'react';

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
  Autocomplete,
  DialogContent,
  DialogActions,
  TableContainer,
} from '@mui/material';

// Types
interface Medicine {
  id: string;
  name: string;
}

export interface Material {
  id: string | null;
  materialName: string;
  qty: number;
  selected: boolean;
}

interface MaterialSelectionFieldProps {
  value: Material[] | string;
  onChange: (value: string) => void;
  medicineList: Medicine[];
}

const MaterialSelectionField: React.FC<MaterialSelectionFieldProps> = ({
  value,
  onChange,
  medicineList,
}) => {
  const [materials, setMaterials] = useState<Material[]>([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState<Material>({
    id: null,
    materialName: '',
    qty: 1.0,
    selected: false,
  });
  const [editIndex, setEditIndex] = useState<number>(-1);

  useEffect(() => {
    if (value) {
      try {
        const parsed = typeof value === 'string' ? JSON.parse(value) : value;
        setMaterials(parsed as Material[]);
      } catch (error) {
        console.error('Failed to parse materials value:', error);
        setMaterials([]);
      }
    } else {
      setMaterials([]);
    }
  }, [value]);

  const handleOpenAddDialog = () => {
    setCurrentItem({ id: null, materialName: '', qty: 1.0, selected: false });
    setIsAddDialogOpen(true);
  };

  const handleOpenEditDialog = (item: Material, index: number) => {
    setCurrentItem({ ...item });
    setEditIndex(index);
    setIsEditDialogOpen(true);
  };

  const handleCloseDialogs = () => {
    setIsAddDialogOpen(false);
    setIsEditDialogOpen(false);
  };

  const handleAddMaterial = () => {
    if (!currentItem.id || !currentItem.materialName) return;

    const newMaterials = [...materials, currentItem];
    setMaterials(newMaterials);
    onChange(JSON.stringify(newMaterials));
    setIsAddDialogOpen(false);
    setCurrentItem({ id: null, materialName: '', qty: 1.0, selected: false });
  };

  const handleEditMaterial = () => {
    if (!currentItem.id || !currentItem.materialName) return;

    const newMaterials = [...materials];
    newMaterials[editIndex] = currentItem;
    setMaterials(newMaterials);
    onChange(JSON.stringify(newMaterials));
    setIsEditDialogOpen(false);
    setCurrentItem({ id: null, materialName: '', qty: 1.0, selected: false });
  };

  const handleDeleteMaterial = (index: number) => {
    const newMaterials = materials.filter((_, i) => i !== index);
    setMaterials(newMaterials);
    onChange(newMaterials.length > 0 ? JSON.stringify(newMaterials) : '[]');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value: newValue } = e.target;
    setCurrentItem((prev) => ({
      ...prev,
      [name]: name === 'qty' ? parseFloat(newValue) : newValue,
    }));
  };

  const handleMedicineChange = (_: React.SyntheticEvent, newValue: Medicine | null) => {
    if (newValue) {
      setCurrentItem((prev) => ({
        ...prev,
        id: newValue.id,
        materialName: newValue.name,
      }));
    } else {
      setCurrentItem((prev) => ({
        ...prev,
        id: null,
        materialName: '',
      }));
    }
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentItem((prev) => ({ ...prev, selected: e.target.checked }));
  };

  const handleToggleSelection = (index: number) => {
    const newMaterials = [...materials];
    newMaterials[index].selected = !newMaterials[index].selected;
    setMaterials(newMaterials);
    onChange(JSON.stringify(newMaterials));
  };

  return (
    <Box sx={{ mb: 3 }}>
      <Typography variant="subtitle1" sx={{ mb: 1 }}>
        Materials
      </Typography>

      <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
        {materials.length > 0 ? (
          <TableContainer sx={{ maxHeight: 300 }}>
            <Table stickyHeader size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Material Name</TableCell>
                  <TableCell align="center">Quantity</TableCell>
                  <TableCell align="center">Selected</TableCell>
                  <TableCell align="right" width="120px">
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {materials.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell>{item.materialName}</TableCell>
                    <TableCell align="center">{item.qty}</TableCell>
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
                      <IconButton size="small" onClick={() => handleDeleteMaterial(index)}>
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
            No materials added yet
          </Typography>
        )}

        <Button
          variant="outlined"
          startIcon={<AddIcon />}
          onClick={handleOpenAddDialog}
          sx={{ mt: 2 }}
        >
          Add Material
        </Button>
      </Paper>

      {/* Add Dialog */}
      <Dialog open={isAddDialogOpen} onClose={handleCloseDialogs} maxWidth="sm" fullWidth>
        <DialogTitle>Add Material</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <Autocomplete
              options={medicineList}
              getOptionLabel={(option) => option.name}
              onChange={handleMedicineChange}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Select Medicine"
                  placeholder="Search medicines..."
                  required
                />
              )}
            />
            <TextField
              fullWidth
              label="Quantity"
              name="qty"
              type="number"
              value={currentItem.qty}
              onChange={handleInputChange}
              inputProps={{ min: 1 }}
              required
            />
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Checkbox checked={currentItem.selected} onChange={handleCheckboxChange} />
              <Typography>Selected by default</Typography>
            </Box>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialogs}>Cancel</Button>
          <Button
            onClick={handleAddMaterial}
            variant="contained"
            disabled={!currentItem.id || !currentItem.materialName}
          >
            Add
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onClose={handleCloseDialogs} maxWidth="sm" fullWidth>
        <DialogTitle>Edit Material</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <Autocomplete
              options={medicineList}
              getOptionLabel={(option) => option.name}
              onChange={handleMedicineChange}
              value={medicineList.find((med) => med.id === currentItem.id) || null}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Select Medicine"
                  placeholder="Search medicines..."
                  required
                />
              )}
            />
            <TextField
              fullWidth
              label="Quantity"
              name="qty"
              type="number"
              value={currentItem.qty}
              onChange={handleInputChange}
              inputProps={{ step: 0.1, min: 0.1 }}
              required
            />
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Checkbox checked={currentItem.selected} onChange={handleCheckboxChange} />
              <Typography>Selected by default</Typography>
            </Box>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialogs}>Cancel</Button>
          <Button
            onClick={handleEditMaterial}
            variant="contained"
            disabled={!currentItem.id || !currentItem.materialName}
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default MaterialSelectionField;
