import {useState} from 'react';

import {
  Box,
  Modal,
  Button,
  Select,
  MenuItem,
  InputLabel,
  Typography,
  FormControl,
  CircularProgress
} from '@mui/material';

import {useDoctorLookup} from "../../../../api/lookup/use-doctor-lookup";

interface DelegateModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (doctorId: string | number) => void;
}

const modalStyle = {
  position: 'absolute' as const,
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
  borderRadius: 2,
};

export default function DelegateModal({open, onClose, onSubmit}: DelegateModalProps) {
  const [selectedDoctor, setSelectedDoctor] = useState<string | number>('');
  const {listDoctor, isLoading, error} = useDoctorLookup();

  const handleSubmit = () => {
    if (selectedDoctor) {
      console.log("selectedDoctor: ", selectedDoctor);
      onSubmit(selectedDoctor);
      onClose();
      setSelectedDoctor('');
    }
  };

  if (isLoading) {
    return (
      <Modal open={open} onClose={onClose}>
        <Box sx={modalStyle}>
          <CircularProgress/>
          <Typography sx={{mt: 2}}>Loading doctors...</Typography>
        </Box>
      </Modal>
    );
  }

  if (error) {
    return (
      <Modal open={open} onClose={onClose}>
        <Box sx={modalStyle}>
          <Typography color="error">Error loading doctors</Typography>
          <Button onClick={onClose} sx={{mt: 2}}>Close</Button>
        </Box>
      </Modal>
    );
  }

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={modalStyle}>
        <Typography variant="h6" component="h2" sx={{mb: 2}}>
          Select Doctor to Delegate
        </Typography>

        <FormControl fullWidth sx={{mb: 3}}>
          <InputLabel id="doctor-select-label">Doctor</InputLabel>
          <Select
            labelId="doctor-select-label"
            value={selectedDoctor}
            label="Doctor"
            onChange={(e) => setSelectedDoctor(e.target.value)}
          >
            {listDoctor.map((doctor) => (
              <MenuItem key={doctor.value} value={doctor.value}>
                {doctor.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Box sx={{display: 'flex', justifyContent: 'flex-end', gap: 1}}>
          <Button variant="outlined" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={!selectedDoctor}
          >
            Assign
          </Button>
        </Box>
      </Box>
    </Modal>
  );
}
