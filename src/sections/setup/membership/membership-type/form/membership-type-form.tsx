import * as Yup from 'yup';
import { useSnackbar } from 'notistack';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { endpoints } from 'src/utils/axios';

import { ResponseData } from 'src/auth/types';
import { submitApi, handleUpdate } from 'src/api/api-form';

import FormProvider from 'src/components/hook-form';
import FormAction from 'src/components/customize/form-action';
import InputList, { inputListType } from 'src/components/customize/input-list';

import { IFormSubmit } from 'src/types/form-submit';

import { MembershipType } from '../../types';

export default function MembershipTypeForm({
    currentEvent,
    onDone,
    onClose,
}: IFormSubmit) {
    const { enqueueSnackbar } = useSnackbar();

    const formInput: inputListType[] = [
        { name: 'typeName', label: 'Membership Type', type: 'text', required: true },
        { name: 'description', label: 'Description', type: 'text', },
    ];

    const ValueListSchema = Yup.object().shape({
        typeName: Yup.string().required('Membership Type is required').max(100),
        description: Yup.string().optional(),
    });

    const methods = useForm({
        resolver: yupResolver(ValueListSchema),
        defaultValues: {
            ...currentEvent,
        },
    });

    const {
        handleSubmit,
        formState: { isSubmitting },
        setValue,
    } = methods;

    const transformData = (data: MembershipType) => ({
        typeName: data.typeName,
        description: data.description || null,
    });

    const onSubmit = handleSubmit(async (formData) => {
        try {
            let response;
            const dataSubmit = transformData(formData as MembershipType);
            const isUpdate = Boolean(currentEvent?.id);

            const formUrl = isUpdate
                ? endpoints.membership.type.update(currentEvent.id)
                : endpoints.membership.type.create;

            if (isUpdate) {
                response = await handleUpdate(formUrl, dataSubmit);
            } else {
                response = await submitApi(formUrl, dataSubmit);
            }

            const { success, message } = response.data as ResponseData<any>;

            enqueueSnackbar(message, { variant: success ? 'success' : 'error' });

            onDone?.();
        } catch (e) {
            enqueueSnackbar(`Submit membership type got error: ${e}`, { variant: 'error' });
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
