import { Box } from "@mui/system";
import { Typography } from "@mui/material";

import { useMainValueList } from "src/hooks/use-main-value-list";

import { ApiLookUpTypes } from "src/auth/types";

import { RHFTextField, RHFAutocomplete } from "src/components/hook-form";

type MedicineFormPharmacyFieldsProps = {
    listGeneric: ApiLookUpTypes[];
    listComposition: ApiLookUpTypes[];
}

export default function MedicineFormPharmacyFields({
    listGeneric,
    listComposition,
}: MedicineFormPharmacyFieldsProps) {
    const medicineForm = useMainValueList('Drug Form', { valueKey: 'nameEn', labelKey: 'nameEn' });

    return (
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
                Generic Information
            </Typography>
            <RHFAutocomplete
                name="genericId"
                label="Generic"
                placeholder="Choose Generic"
                fullWidth
                options={listGeneric}
                getOptionLabel={(option) => (option as ApiLookUpTypes)?.name || ''}
                isOptionEqualToValue={(option, value) => (option as ApiLookUpTypes).id === (value as ApiLookUpTypes).id}
            />
            <RHFAutocomplete
                name="medicineForm"
                label="Form"
                placeholder="Choose Form"
                fullWidth
                options={medicineForm}
                isOptionEqualToValue={(option: any, value: any) => option.value === value.value}
            />
            <RHFAutocomplete
                name="compositionIds"
                label="Composition"
                placeholder="Choose Composition"
                fullWidth
                options={listComposition}
                multiple
                getOptionLabel={(option) => (option as ApiLookUpTypes).name}
                isOptionEqualToValue={(option: ApiLookUpTypes, value: ApiLookUpTypes) =>
                    option.id === value.id
                }
                sx={{
                    gridColumn: { xs: 'span 1', sm: 'span 2', md: 'span 2' },
                }}
            />
            <RHFTextField
                name="usage"
                label="Usage"
                sx={{
                    gridColumn: { xs: 'span 1', sm: 'span 2', md: 'span 2' },
                }}
            />
        </Box>
    );
};