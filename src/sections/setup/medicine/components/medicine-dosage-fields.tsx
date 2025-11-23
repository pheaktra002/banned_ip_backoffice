import React from 'react';

import { Box } from '@mui/system';
import { Typography } from '@mui/material';

import { RHFTextField } from 'src/components/hook-form';

export const MedicineDosageFields: React.FC = () => (
    <Box
        display="grid"
        gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(2, 1fr)',
        }}
        sx={{ p: 2 }}
        rowGap={2}
        columnGap={2}
    >
        <Typography
            sx={{ gridColumn: { xs: 'span 1', sm: 'span 2', md: 'span 2' } }}
            variant="body1"
            fontWeight="bold"
        >
            Dosage Information
        </Typography>
        <RHFTextField type="number" name="takeMorning" label="Morning" />
        <RHFTextField type="number" name="takeAfternoon" label="Afternoon" />
        <RHFTextField type="number" name="takeEvening" label="Evening" />
        <RHFTextField type="number" name="takeNight" label="Night" />
    </Box>
);
