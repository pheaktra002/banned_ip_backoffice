import { Box } from "@mui/system";
import { Typography } from "@mui/material";

import { ApiLookUpTypes } from "src/auth/types";

import Required from "src/components/customize/required";
import { RHFTextField, RHFAutocomplete } from "src/components/hook-form";

import { isPharmacy, ItemTypeValue } from "src/types/item-type";

interface MedicineFormBasicFieldsProps {
    medicineType: ItemTypeValue;
    listClassification: ApiLookUpTypes[];
}

export const MedicineFormBasicFields = ({
    medicineType,
    listClassification,
}: MedicineFormBasicFieldsProps) => (
    <Box
        rowGap={2}
        columnGap={2}
        display="grid"
        gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(2, 1fr)',
        }}
        sx={{ p: 2 }}
    >
        <Typography variant="body1" fontWeight="bold">
            Basic Information
        </Typography>
        <RHFTextField
            name="brandName"
            label={<Required title={isPharmacy(medicineType) ? 'Brand Name' : 'Item Name'} />}
            sx={{
                gridColumn: { xs: 'span 1', sm: 'span 2', md: 'span 2' },
            }}
        />
        <RHFTextField name="itemCode" label="Item Code" />
        <RHFAutocomplete
            name="classificationId"
            label="Classification"
            placeholder="Choose Classification"
            fullWidth
            options={listClassification}
            getOptionLabel={(option) => (option as ApiLookUpTypes)?.name || ''}
            isOptionEqualToValue={(option, value) => (option as ApiLookUpTypes).id === (value as ApiLookUpTypes).id}
        />
        <RHFTextField name="strength" label="Strength" />
        <RHFTextField name="minStock" label="Min Stock" />
        <RHFTextField
            name="description"
            label="Remark"
            sx={{
                gridColumn: { xs: 'span 1', sm: 'span 2', md: 'span 2' },
            }}
        />
    </Box>
);