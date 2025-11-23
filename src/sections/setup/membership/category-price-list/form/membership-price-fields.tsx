import { Controller, useFieldArray } from 'react-hook-form';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';

import { ApiLookUpTypes } from 'src/auth/types';

import Iconify from 'src/components/iconify';
import { RHFTextField } from 'src/components/hook-form';

import { defaultMembershipPrice, MembershipPriceFieldsProps } from '../../types';

export default function MembershipPriceFields({
    control,
    errors,
    setValue,
    membershipTypes,
}: MembershipPriceFieldsProps) {
    const { fields, append, remove } = useFieldArray({
        control,
        name: 'membershipPrices',
    });

    const handleMembershipChange = (index: number, memberId: string | number) => {
        const selectedMembership = membershipTypes.find(
            (item: ApiLookUpTypes) => String(item.id) === String(memberId)
        );

        if (selectedMembership) {
            setValue(`membershipPrices.${index}.membershipId`, selectedMembership.id.toString());
            setValue(`membershipPrices.${index}.membershipName`, selectedMembership.name);
        }
    };

    return (
        <Box sx={{ mt: 3 }}>
            <Typography variant="subtitle1" sx={{ mb: 1 }}>
                Membership Prices
            </Typography>

            {fields.map((field, index) => (
                <Stack
                    key={field.id}
                    direction="row"
                    spacing={2}
                    alignItems="center"
                    sx={{ mb: 2 }}
                >
                    <Grid container spacing={2} flex={1}>
                        <Grid item xs={12} md={6}>
                            <FormControl
                                fullWidth
                                error={!!errors.membershipPrices?.[index]?.membershipId}
                            >
                                <InputLabel id={`membership-select-label-${index}`}>
                                    Membership Type
                                </InputLabel>
                                <Controller
                                    name={`membershipPrices.${index}.membershipId`}
                                    control={control}
                                    render={({ field: membershipField }) => (
                                        <Select
                                            {...membershipField}
                                            labelId={`membership-select-label-${index}`}
                                            label="Membership Type"
                                            onChange={(e) => {
                                                membershipField.onChange(e);
                                                handleMembershipChange(index, e.target.value);
                                            }}
                                        >
                                            {membershipTypes.map((option: ApiLookUpTypes) => (
                                                <MenuItem key={option.id} value={option.id}>
                                                    {option.name}
                                                </MenuItem>
                                            ))}
                                        </Select>
                                    )}
                                />
                                {errors.membershipPrices?.[index]?.membershipId && (
                                    <FormHelperText>
                                        {errors.membershipPrices?.[index]?.membershipId?.message}
                                    </FormHelperText>
                                )}
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <RHFTextField
                                name={`membershipPrices.${index}.discount`}
                                label="Discount (%)"
                                type="number"
                                fullWidth
                                InputProps={{
                                    inputProps: {
                                        min: 0,
                                        max: 100,
                                    },
                                }}
                            />
                        </Grid>
                    </Grid>

                    <IconButton
                        color="error"
                        onClick={() => remove(index)}
                        disabled={fields.length === 1}
                        sx={{
                            mt: 0.5,
                            '&.Mui-disabled': {
                                opacity: 0.3,
                            },
                        }}
                    >
                        <Iconify icon="eva:trash-2-fill" />
                    </IconButton>
                </Stack>
            ))}

            {!!errors.membershipPrices && typeof errors.membershipPrices === 'string' && (
                <Typography color="error" variant="caption" sx={{ px: 2, mb: 2, display: 'block' }}>
                    {errors.membershipPrices}
                </Typography>
            )}

            <Button
                type="button"
                size="small"
                startIcon={<Iconify icon="eva:plus-fill" />}
                onClick={() => append(defaultMembershipPrice)}
                sx={{ mt: 1 }}
            >
                Add Membership Price
            </Button>
        </Box>
    );
} 