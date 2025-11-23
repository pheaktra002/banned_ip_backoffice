import { useSnackbar } from 'notistack';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { endpoints } from 'src/utils/axios';

import { useLookup } from 'src/api/lookup/use-lookup';
import { submitApi, handleUpdate } from 'src/api/api-form';
import { ResponseData, ApiLookUpTypes } from 'src/auth/types';

import FormProvider from 'src/components/hook-form';
import FormAction from 'src/components/customize/form-action';
import InputList, { inputListType } from 'src/components/customize/input-list';

import { ItemType } from 'src/types/item-type';
import { IFormSubmit } from 'src/types/form-submit';

import { ItemPriceListSchema } from './validation-schema';
import MembershipPriceFields from './membership-price-fields';

export default function ItemPriceListForm({
    currentEvent,
    onDone,
    onClose,
}: IFormSubmit) {
    const { enqueueSnackbar } = useSnackbar();
    const { data: lookupResponse } = useLookup(`${endpoints.membership.type.lookup}`);

    const membershipTypes = Array.isArray(lookupResponse?.data)
        ? lookupResponse?.data as ApiLookUpTypes[]
        : [];

    const formInput: inputListType[] = [
        { name: 'itemName', label: 'Item Name', type: 'text', required: true },
        {
            name: 'itemCategory',
            label: 'Item Category',
            type: 'select',
            required: true,
            options: Object.values(ItemType).map((type) => ({ label: type, value: type })),
        },
        { name: 'fullPrice', label: 'Full Price', type: 'number', required: true },
        { name: 'description', label: 'Description', type: 'text' },
    ];

    // Handle initial values for the form
    const initialMembershipPrices = currentEvent?.membershipPrices || [];

    const methods = useForm({
        resolver: yupResolver(ItemPriceListSchema),
        defaultValues: {
            itemName: currentEvent?.itemName || '',
            itemCategory: currentEvent?.itemCategory || '',
            fullPrice: currentEvent?.fullPrice || 0,
            description: currentEvent?.description || '',
            membershipPrices: initialMembershipPrices,
        },
    });

    const {
        handleSubmit,
        formState: { isSubmitting, errors },
        setValue,
        control,
    } = methods;

    const onSubmit = handleSubmit(async (formData) => {
        try {
            let response;
            const dataToSubmit = {
                refId: currentEvent?.refId || null,
                itemName: formData.itemName,
                itemCategory: formData.itemCategory,
                fullPrice: Number(formData.fullPrice),
                description: formData.description || null,
                membershipPrices: formData.membershipPrices?.map((item) => ({
                    membershipId: item.membershipId || null,
                    membershipName: item.membershipName,
                    price: Number(item.price),
                })),
            };

            const isUpdate = Boolean(currentEvent?.id);

            const formUrl = isUpdate
                ? endpoints.membership.itemPriceList.update(currentEvent.id)
                : endpoints.membership.itemPriceList.create;

            if (isUpdate) {
                response = await handleUpdate(formUrl, dataToSubmit);
            } else {
                response = await submitApi(formUrl, dataToSubmit);
            }

            const { success, message } = response.data as ResponseData<any>;

            enqueueSnackbar(message, { variant: success ? 'success' : 'error' });

            onDone?.();
        } catch (e) {
            enqueueSnackbar(`Submit item price list got error: ${e}`, { variant: 'error' });
        }
    });

    return (
        <FormProvider methods={methods} onSubmit={onSubmit}>
            <FormAction onClose={onClose} isSubmitting={isSubmitting}>
                <InputList setValue={setValue} list={formInput} />

                <MembershipPriceFields
                    control={control}
                    errors={errors}
                    setValue={setValue}
                    membershipTypes={membershipTypes}
                />
            </FormAction>
        </FormProvider>
    );
}
