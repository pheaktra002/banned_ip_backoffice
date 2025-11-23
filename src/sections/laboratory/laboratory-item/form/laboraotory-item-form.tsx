import * as Yup from 'yup';
import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { enqueueSnackbar } from 'notistack';
import { yupResolver } from '@hookform/resolvers/yup';

import { LookupOption } from 'src/hooks/use-request-test-form';
import { useMainValueList } from 'src/hooks/use-main-value-list';

import { endpoints } from 'src/utils/axios';

import { useLookup } from 'src/api/lookup/use-lookup';
import { submitApi, handleUpdate } from 'src/api/api-form';

import FormProvider from 'src/components/hook-form';
import FormAction from 'src/components/customize/form-action';
import InputList, { inputListType } from 'src/components/customize/input-list';

export default function LaboratoryItemForm({
    currentEvent,
    onDone,
    onClose
}: any) {
    const unitList = useMainValueList('Unit', { valueKey: 'nameEn', labelKey: 'nameEn' });
    const { data: lookupClassification } = useLookup(`${endpoints.classification.lookup}`);

    const classificationList: LookupOption[] = useMemo(
        () =>
            Array.isArray(lookupClassification?.data)
                ? lookupClassification.data.map((item) => ({
                    value: item.name,
                    label: item.name,
                }))
                : [],
        [lookupClassification]
    );

    const formInput: inputListType[] = [
        { name: 'itemName', label: 'Item Name', type: 'text', required: true },
        { name: 'itemCode', label: 'Item Code', type: 'text', required: true },
        {
            name: 'classification',
            label: 'Classification',
            type: 'select',
            required: true,
            options: classificationList
        },
        { name: 'unit', label: 'Unit', type: 'select', required: false, options: unitList },
        { name: 'minStock', label: 'Min Stock', type: 'number', required: false },
        { name: 'strength', label: 'Strength', type: 'text', required: false },
        { name: 'remark', label: 'Remark', type: 'text', required: false },
    ];

    const EventSchema = Yup.object().shape({
        itemCode: Yup.string().required('Item Code is required'),
        itemName: Yup.string().required('Item Name is required'),
        classification: Yup.string().required('Classification is required'),
        strength: Yup.string(),
        remark: Yup.string(),
    });

    const methods = useForm({
        resolver: yupResolver(EventSchema),
        defaultValues: currentEvent,
    });

    const {
        handleSubmit,
        formState: { isSubmitting },
        setValue,
    } = methods;

    const onSubmit = handleSubmit(async (eventData) => {
        const formUrl = currentEvent?.id
            ? endpoints.laboratory.item.update(currentEvent.id)
            : endpoints.laboratory.item.store;

        let response;

        if (currentEvent?.id) {
            response = await handleUpdate(formUrl, eventData);
        } else {
            response = await submitApi(formUrl, eventData);
        }

        enqueueSnackbar(response.data.message, {
            variant: response.data.success ? 'success' : 'warning',
        });

        onDone();
    });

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
