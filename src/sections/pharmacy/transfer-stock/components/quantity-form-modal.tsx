import { UseFormReturn } from 'react-hook-form';

import { Card } from '@mui/material';

import { ReturnType } from 'src/hooks/use-boolean';

import MyModal from 'src/components/customize/my-modal';
import { RHFTextField } from 'src/components/hook-form';
import Required from 'src/components/customize/required';
import FormAction from 'src/components/customize/form-action';
import FormProvider from 'src/components/hook-form/form-provider';

interface QuantityFormModalProps {
    isOpen: ReturnType;
    methods: UseFormReturn<any>;
    onSubmit: () => void;
    isSubmitting: boolean;
    currentData: any;
    pageName: string;
}

export default function QuantityFormModal({
    isOpen,
    methods,
    onSubmit,
    isSubmitting,
    currentData,
    pageName,
}: QuantityFormModalProps) {
    return (
        <MyModal
            width="sm"
            hookBoolean={isOpen}
            formName={`${currentData ? 'Edit' : 'New'} ${pageName}`}
        >
            <FormProvider methods={methods} onSubmit={onSubmit}>
                <FormAction onClose={isOpen.onFalse} isSubmitting={isSubmitting}>
                    <Card sx={{ p: 3 }}>
                        <RHFTextField
                            type="number"
                            name="quantity"
                            label={<Required title="Transfer quantity" />}
                        />
                    </Card>
                </FormAction>
            </FormProvider>
        </MyModal>
    );
} 