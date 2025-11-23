import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { useMemo, useEffect } from 'react';
import { enqueueSnackbar } from 'notistack';
import { yupResolver } from '@hookform/resolvers/yup';

import axiosInstance, { getAccessToken } from 'src/utils/axios';

import { HOST_API } from 'src/config-global';

import FormProvider from 'src/components/hook-form';
import InputList from 'src/components/customize/input-list';
import FormAction from 'src/components/customize/form-action';

import { IFormSubmit } from 'src/types/form-submit';

import { HospitalFormValues } from './hospital-form.types';
import { getHospitalFormFields } from './hospital-form-fields';

export default function HospitalForm({
    currentEvent,
    onDone,
    onClose,
    onError,
    formUrl,
}: IFormSubmit) {
    // Form validation schema
    const EventSchema = useMemo(() => Yup.object().shape({
        name: Yup.string().required('Hospital name is required'),
        phone1: Yup.string().required('Phone 1 is required'),
        address: Yup.string().required('Address is required'),
    }), []);

    const methods = useForm<HospitalFormValues>({
        resolver: yupResolver(EventSchema),
        defaultValues: currentEvent,
    });

    const {
        handleSubmit,
        formState: { isSubmitting },
        setValue,
    } = methods;

    // Load logo with authentication
    useEffect(() => {
        const loadLogo = async () => {
            if (currentEvent?.logoPath) {
                try {
                    const token = getAccessToken();
                    const response = await fetch(`${HOST_API}/uploads/${currentEvent.logoPath}`, {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    });

                    if (response.ok) {
                        const blob = await response.blob();
                        const imageUrl = URL.createObjectURL(blob);
                        setValue('logo', {
                            path: currentEvent.logoPath,
                            preview: imageUrl,
                        });
                    }
                } catch (error) {
                    console.error('Error loading logo:', error);
                }
            }
        };

        loadLogo();

        // Cleanup function to revoke object URL
        return () => {
            const logo = methods.getValues('logo');
            if (logo?.preview) {
                URL.revokeObjectURL(logo.preview);
            }
        };
    }, [currentEvent?.logoPath, setValue, methods]);

    // Get form input fields
    const formInput = useMemo(() => getHospitalFormFields(), []);

    // Form submission handler using FormData
    const submitHandler = async (data: HospitalFormValues) => {
        try {
            const formData = new FormData();

            const hospitalBlob = new Blob([JSON.stringify({
                id: currentEvent?.id || null,
                name: data.name,
                phone1: data.phone1,
                address: data.address,
                email: data.email || undefined,
                website: data.website || undefined,
                fax: data.fax || undefined,
                extension: data.extension || undefined,
                phone2: data.phone2 || undefined,
            })], { type: 'application/json' });

            // Add hospital data as a Blob with application/json content type
            formData.append('hospital', hospitalBlob);

            // Add logo file if it exists and is a new file
            if (data.logo && data.logo instanceof File) {
                formData.append('logo', data.logo);
            }

            let res;
            if (currentEvent?.id) {
                const url = `${formUrl}/${currentEvent.id}`;
                res = await axiosInstance.put(url, formData);
            } else {
                res = await axiosInstance.post(formUrl, formData);
            }

            enqueueSnackbar(res.data.message || 'Hospital created successfully', {
                variant: res.data.success ? 'success' : 'error'
            });

            onClose();
            if (onDone) {
                onDone();
            }
        } catch (error: any) {
            console.error('Form submission error:', error);
            enqueueSnackbar(error.message || 'An error occurred', { variant: 'error' });
            if (onError) {
                onError(error.message || 'An error occurred');
            }
        }
    };

    // Create the form submission handler
    const onSubmit = handleSubmit(submitHandler);

    return (
        <FormProvider methods={methods} onSubmit={onSubmit}>
            <FormAction
                onClose={onClose}
                isSubmitting={isSubmitting}
            >
                <InputList setValue={setValue} list={formInput} />
            </FormAction>
        </FormProvider>
    );
} 