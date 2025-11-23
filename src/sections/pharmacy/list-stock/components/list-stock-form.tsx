import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';

import { submitApi } from 'src/api/api-form';
import { useLookup } from 'src/api/lookup/use-lookup';

import MyModal from 'src/components/customize/my-modal';
import FormAction from 'src/components/customize/form-action';
import FormProvider from 'src/components/hook-form/form-provider';
import InputList, { inputListType } from 'src/components/customize/input-list';

import { ItemTypeValue } from 'src/types/item-type';

import { IListStockFields } from '../types';

interface ListStockFormProps {
    openForm: ReturnType<typeof useBoolean>;
    currentData: IListStockFields | null;
    stockListType: ItemTypeValue;
    onSuccess: (stockListId: string, message?: string) => void;
    onError: (text: string) => void;
    listSupplier: any[];
    pageName: string;
}

const ListStockForm = ({
    openForm,
    currentData,
    stockListType,
    onSuccess,
    onError,
    listSupplier,
    pageName,
}: ListStockFormProps) => {
    const { data: lookupCampus } = useLookup(`${endpoints.campus.lookup}`);
    const listCampus = Array.isArray(lookupCampus?.data) ? lookupCampus.data : [];
    const campusOptions = listCampus.map((campus) => ({
        value: String(campus.name),
        label: campus.name,
    }));

    const formInput: inputListType[] = [
        {
            name: 'invoiceNumber',
            label: 'Invoice Number',
            type: 'text',
            required: true,
        },
        {
            name: 'campus',
            label: 'Select campus',
            type: 'select',
            required: true,
            options: campusOptions,
        },
        {
            name: 'supplierId',
            label: 'Select supplier',
            type: 'select',
            required: true,
            options: listSupplier.map((supplier) => ({
                value: String(supplier.id),
                label: supplier.name,
            })),
        },
    ];

    const EventSchema = Yup.object().shape({
        invoiceNumber: Yup.string().required('Invoice number is required'),
        campus: Yup.string().required('Campus name is required'),
        supplierId: Yup.string().required('Supplier is required'),
    });

    const methods = useForm({
        // @ts-ignore
        resolver: yupResolver(EventSchema),
        defaultValues: currentData || undefined,
    });

    const {
        handleSubmit,
        formState: { isSubmitting },
        setValue,
    } = methods;

    const onSubmit = handleSubmit(async (formData: any) => {
        try {
            const selectedSupplier = listSupplier.find((s) => String(s.id) === formData.supplierId);

            const payload = {
                ...formData,
                supplierName: selectedSupplier?.name || '',
                stockListType,
            };

            const res = await submitApi(endpoints.listStock.store, payload);
            const invoiceId = res?.data?.data?.id;

            if (invoiceId) {
                onSuccess(invoiceId);
            }
        } catch (error) {
            onError(error instanceof Error ? error.message : String(error));
        }
    });

    return (
        <MyModal
            width="sm"
            hookBoolean={openForm}
            formName={`${currentData ? 'Edit' : 'New'} ${pageName}`}
        >
            <FormProvider methods={methods} onSubmit={onSubmit}>
                <FormAction onClose={openForm.onFalse} isSubmitting={isSubmitting}>
                    <InputList setValue={setValue} list={formInput} />
                </FormAction>
            </FormProvider>
        </MyModal>
    );
};

export default ListStockForm; 