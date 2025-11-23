import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { endpoints } from 'src/utils/axios';

import { useLookup } from 'src/api/lookup/use-lookup';
import { submitApi, handleUpdate } from 'src/api/api-form';

import FormProvider from 'src/components/hook-form';
import { useSnackbar } from 'src/components/snackbar';
import FormAction from 'src/components/customize/form-action';
import InputList, { inputListType } from 'src/components/customize/input-list';

import { StockAdjustmentUnit, StockAdjustmentFields, StockAdjustmentUpdate } from '../types';

export default function StockAdjustmentForm({
    currentEvent,
    onDone,
    onClose,
    onError,
    formUrl,
}: any) {
    const { data: lookupCampus } = useLookup(`${endpoints.campus.lookup}`);
    const listCampus = Array.isArray(lookupCampus?.data)
        ? lookupCampus.data.map((item: any) => ({ label: item.name, value: item.name }))
        : [];

    const formInput: inputListType[] = [
        { name: 'reason', label: 'Reason', type: 'text', required: true, rows: 3 },
        { name: 'campus', label: 'Campus', type: 'select', required: true, options: listCampus },
    ];

    const EventSchema = Yup.object().shape({
        reason: Yup.string().required('Reason is required'),
        unit: Yup.string().required('Unit is required'),
        campus: Yup.string().required('Campus is required'),
    });

    const { enqueueSnackbar } = useSnackbar();

    const methods = useForm({
        resolver: yupResolver(EventSchema),
        defaultValues: currentEvent ? {
            reason: currentEvent.reason,
            unit: currentEvent.unit,
            campus: currentEvent.campus,
        } : {
            reason: '',
            unit: StockAdjustmentUnit.LABORATORY,
            campus: '',
        },
    });

    const {
        handleSubmit,
        formState: { isSubmitting },
        setValue,
    } = methods;

    const mapToStockAdjustmentUpdate = (eventData: StockAdjustmentFields): StockAdjustmentUpdate => ({
        id: eventData.id!,
        reason: eventData.reason,
        campus: eventData.campus,
    });

    const onSubmit = handleSubmit(async (eventData: any) => {
        let response;

        try {
            if (currentEvent !== null) {
                const postData = mapToStockAdjustmentUpdate(eventData);
                response = await handleUpdate(formUrl, postData);
            } else {
                response = await submitApi(formUrl, eventData);
            }

            enqueueSnackbar(
                response.data.message, { variant: response.data.success ? 'success' : 'error' });

            if (response.data.success) {
                onDone?.(response.data.data);
                onClose?.();
            } else {
                onError?.(response.data.message);
            }

        } catch (error) {
            console.error(error);
            enqueueSnackbar(`${error}`, { variant: 'error' });
        }
    });

    return (
        <FormProvider methods={methods} onSubmit={onSubmit}>
            <FormAction onClose={onClose} isSubmitting={isSubmitting}>
                <InputList setValue={setValue} list={formInput} />
            </FormAction>
        </FormProvider>
    );
} 