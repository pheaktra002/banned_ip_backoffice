import * as Yup from "yup";
import { useForm } from "react-hook-form";
import { useMemo, useState, useEffect } from "react";
import { yupResolver } from "@hookform/resolvers/yup";

import { useMainValueList } from "src/hooks/use-main-value-list";

import axiosInstance, { endpoints } from "src/utils/axios";

import { submitApi } from "src/api/api-form";
import { ResponseData } from "src/auth/types";

import { enqueueSnackbar } from "src/components/snackbar";
import FormAction from "src/components/customize/form-action";
import FormProvider from "src/components/hook-form/form-provider";
import InputList, { inputListType } from "src/components/customize/input-list";

type OtherDistributeFormProps = {
    onClose: () => void;
    onDone: () => void;
}

const OtherDistributeForm = ({ onClose, onDone }: OtherDistributeFormProps) => {
    const [listTest, setListTest] = useState<any[]>([]);
    const [listSupply, setListSupply] = useState<any[]>([]);
    const [listReagent, setListReagent] = useState<any[]>([]);
    const [listItem, setListItem] = useState<any[]>([]);
    const [isDataLoaded, setIsDataLoaded] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            // fetch laboratory parent test (test type)
            const { data: testResponse } = await axiosInstance.get(`${endpoints.laboratory.test.parent}`);
            const testData = testResponse.data;

            // fetch laboratory item where classification = 'Supply' (supply type)
            // fetch laboratory item where classification <> 'Supply' (reagent type)
            const { data: itemResponse } = await axiosInstance.get(`${endpoints.laboratory.item.getAll}`);
            const itemData = itemResponse.data;

            setListTest(testData);
            setListSupply(itemData.filter((item: any) => item.classification === 'Supply'));
            setListReagent(itemData.filter((item: any) => item.classification !== 'Supply'));
            setIsDataLoaded(true);
        };

        fetchData();
    }, []);


    const listDistributeType = useMemo(() => [
        { value: 'Test', label: 'Test' },
        { value: 'Supply', label: 'Supply' },
        { value: 'Reagent', label: 'Reagent' },
    ], []);

    const labUseForList = useMainValueList('Lab Use For', { valueKey: 'nameEn', labelKey: 'nameEn' });

    const formInput: inputListType[] = useMemo(() => [
        { name: 'distributeType', label: 'Distribute Type', type: 'select', required: true, options: listDistributeType },
        { name: 'itemId', label: 'Test/Item Name', type: 'select', required: true, options: listItem },
        { name: 'useFor', label: 'Use For', type: 'select', required: false, options: labUseForList },
        { name: 'quantity', label: 'QTY', type: 'number', required: true },
        { name: 'remark', label: 'Remark', type: 'text', required: false },
    ], [listDistributeType, listItem, labUseForList]);

    const EventSchema = Yup.object().shape({
        distributeType: Yup.string().required('Distribute Type is required'),
        itemId: Yup.number().required('Item is required'),
        useFor: Yup.string().nullable(),
        quantity: Yup.number().required('Quantity is required').min(0.1, 'Quantity must be greater than 0'),
        remark: Yup.string().nullable(),
    });

    const methods = useForm({
        resolver: yupResolver(EventSchema),
        defaultValues: {
            distributeType: '',
            itemId: undefined,
            useFor: '',
            quantity: undefined,
            remark: '',
        },
    });

    const {
        handleSubmit,
        formState: { isSubmitting },
        setValue,
        watch,
    } = methods;

    const distributeType = watch('distributeType');

    useEffect(() => {
        // base on distribute type, set list item
        if (!isDataLoaded) return;

        if (distributeType === 'Test') {
            setListItem(listTest.map((item: any) => ({
                value: item.id,
                label: `${item.testName || item.testNameAbbr} | (${item.testSection})`,
            })));
        } else if (distributeType === 'Supply') {
            setListItem(listSupply.map((item: any) => ({
                value: item.id,
                label: `${item.itemName} | Total: (${item.totalStock})`,
            })));
        } else if (distributeType === 'Reagent') {
            setListItem(listReagent.map((item: any) => ({
                value: item.id,
                label: `${item.itemName} | Total: (${item.totalStock})`,
            })));
        }
    }, [distributeType, isDataLoaded, listTest, listSupply, listReagent, setValue]);

    const onSubmit = handleSubmit(async (eventData: any) => {
        try {
            // Map form data to DTO structure
            const postData = {
                itemId: eventData.itemId,
                itemName: listItem.find((item: any) => item.value === eventData.itemId)?.label || '',
                distributeType: eventData.distributeType,
                useFor: eventData.useFor || null,
                quantity: parseFloat(eventData.quantity),
                remark: eventData.remark || null,
            };

            console.log('Mapped data:', postData);

            const res = await submitApi(endpoints.laboratory.otherDistribute.create, postData);
            const { success, message } = res.data as ResponseData<any>;

            enqueueSnackbar(message, { variant: success ? 'success' : 'error' });

            if (success) {
                onDone();
            }

        } catch (error) {
            console.error('Error submitting form:', error);
            enqueueSnackbar(error.message, { variant: 'error' });
        }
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
};

export default OtherDistributeForm;