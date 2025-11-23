import * as Yup from 'yup';
import { useMemo } from 'react';
import { useSnackbar } from 'notistack';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Container from '@mui/material/Container';

import { ResponseData } from 'src/auth/types';
import { submitApi, handleUpdate } from 'src/api/api-form';

import Required from 'src/components/customize/required';
import FormAction from 'src/components/customize/form-action';
import FormProvider, { RHFTextField } from 'src/components/hook-form';

// Define the props interface
interface BriefVitalSignFormProps {
    currentEvent: any;
    patientId: string;
    onClose: () => void;
    formUrl: string;
    onSuccess: () => void;
}

export default function BriefVitalSignForm({
    currentEvent,
    patientId,
    onClose,
    formUrl,
    onSuccess,
}: BriefVitalSignFormProps) {
    const { enqueueSnackbar } = useSnackbar();

    // Form validation schema
    const EventSchema = Yup.object().shape({
        chiefComplaint: Yup.string().required('Chief complaint is required'),
        weight: Yup.number()
            .typeError('Weight is required')
            .positive('Weight must be positive')
            .required('Weight is required'),
        height: Yup.number()
            .typeError('Height is required')
            .positive('Height must be positive')
            .required('Height is required'),
        temperature: Yup.string().required('Temperature is required'),
        pulse: Yup.string().required('Pulse is required'),
        rr: Yup.string().required('RR is required'),
        sao2: Yup.string().required('Sao2 is required'),
    });

    // Set up default form values
    const defaultValues = useMemo(
        () => ({
            weight: currentEvent?.weight || 0,
            height: currentEvent?.height || 0,
            temperature: currentEvent?.temperature || '',
            bpLeft: currentEvent?.bpLeft || '',
            bpRight: currentEvent?.bpRight || '',
            pulse: currentEvent?.pulse || '',
            rr: currentEvent?.rr || '',
            sao2: currentEvent?.sao2 || '',
            chiefComplaint: currentEvent?.chiefComplaint || '',
        }),
        [currentEvent]
    );

    // Set up form with react-hook-form
    const methods = useForm({
        // @ts-ignore
        resolver: yupResolver(EventSchema),
        defaultValues,
    });

    const {
        reset,
        handleSubmit,
        formState: { isSubmitting },
    } = methods;

    // Form submission handler
    const onSubmit = handleSubmit(async (eventData) => {
        try {
            const validatedData: any = eventData;
            const id = currentEvent?.id;

            // Add required IDs to the form data
            validatedData.patientId = patientId;
            validatedData.visitId = currentEvent.visitId;

            let response;

            if (id) {
                // Update existing vital sign
                validatedData.id = id;
                response = await handleUpdate(`${formUrl}/${id}`, validatedData);
            } else {
                // Create new vital sign
                response = await submitApi(formUrl, validatedData);
            }

            const { success, message } = response.data as ResponseData<any>;

            if (success) {
                reset(defaultValues);
                onClose();
                enqueueSnackbar(message, { variant: 'success' });
                onSuccess();
            } else {
                enqueueSnackbar(message, { variant: 'warning' });
            }
        } catch (e) {
            console.error('Vital sign save got error: ', e);
            enqueueSnackbar(`Vital sign save got error: ${e.message}`, { variant: 'error' });
        }
    });

    return (
        <Container>
            <FormProvider methods={methods} onSubmit={onSubmit}>
                <FormAction onClose={onClose} isSubmitting={isSubmitting}>
                    <Card sx={{ p: 3 }}>
                        <Box
                            rowGap={3}
                            columnGap={2}
                            display="grid"
                            gridTemplateColumns={{
                                xs: 'repeat(1, 1fr)',
                                sm: 'repeat(3, 1fr)',
                                md: 'repeat(4, 1fr)',
                            }}
                        >
                            <RHFTextField type="number" name="weight" label={<Required title="Weight(kg)" />} />
                            <RHFTextField type="number" name="height" label={<Required title="Height(cm)" />} />
                            <RHFTextField type="text" name="temperature" label={<Required title="Temp(℃)" />} />
                            <RHFTextField type="text" name="bpLeft" label="BP Left" />
                            <RHFTextField type="text" name="bpRight" label="BP Right" />
                            <RHFTextField type="text" name="pulse" label={<Required title="Pulse" />} />
                            <RHFTextField type="text" name="rr" label={<Required title="RR(min)" />} />
                            <RHFTextField type="text" name="sao2" label={<Required title="SaO2(%)" />} />
                        </Box>
                        <RHFTextField
                            sx={{ mt: 3 }}
                            name="chiefComplaint"
                            label={<Required title="Chief Complaint" />}
                            multiline
                            rows={4}
                        />
                    </Card>
                </FormAction>
            </FormProvider>
        </Container>
    );
} 