import React from 'react';

import { Stack, Paper, FormLabel, Typography, FormControl } from '@mui/material';

import { RHFRadioGroup } from 'src/components/hook-form';

const MEDICATION_TIMING_OPTIONS = [
    { label: 'After meal', value: 'afterMeal' },
    { label: 'Before meal', value: 'beforeMeal' },
    { label: 'With meal', value: 'withMeal' },
];

const MEDICATION_DURATION_OPTIONS = [
    { label: 'Use until finish', value: 'untilFinish' },
    { label: 'Use when necessary', value: 'whenNecessary' },
];

export const MedicineUsageInformation: React.FC = () => (
    <Paper
        elevation={6}
        sx={{
            gridColumn: { xs: 'span 1', sm: 'span 2', md: 'span 2' },
            p: 3,
            mt: 2,
            borderRadius: 2,
        }}
    >
        <Typography variant="h6" gutterBottom>
            Usage Information
        </Typography>

        <Stack spacing={3}>
            <FormControl component="fieldset">
                <FormLabel component="legend" sx={{ fontWeight: 'bold', mb: 1 }}>
                    Usage Timing
                </FormLabel>
                <RHFRadioGroup name="medicationTime" options={MEDICATION_TIMING_OPTIONS} />
            </FormControl>

            <FormControl component="fieldset">
                <FormLabel component="legend" sx={{ fontWeight: 'bold', mb: 1 }}>
                    Usage Duration
                </FormLabel>
                <RHFRadioGroup name="medicationUsage" options={MEDICATION_DURATION_OPTIONS} />
            </FormControl>
        </Stack>
    </Paper>
);