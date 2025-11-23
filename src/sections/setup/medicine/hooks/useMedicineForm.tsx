import * as Yup from "yup";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';

import { useBoolean } from "src/hooks/use-boolean";

import { endpoints } from "src/utils/axios";

import { useLookup } from "src/api/lookup/use-lookup";

import { ItemType, ItemTypeValue } from "src/types/item-type";

import { TInsertFieldMedicine } from "../type";

export const useMedicineForm = (currentEvent: any, medicineType: ItemTypeValue) => {
    const { data: lookupComposition } = useLookup(`${endpoints.composition.lookup}`);
    const { data: lookupClassification } = useLookup(`${endpoints.classification.lookup}`);
    const { data: lookupGeneric } = useLookup(`${endpoints.generic.lookup}`);

    const isLaboratory = medicineType === ItemType.LABORATORY_MATERIAL;
    const addSaveAndMore = useBoolean();

    // Memoized lookup lists
    const lookupLists = useMemo(() => ({
        composition: Array.isArray(lookupComposition?.data) ? lookupComposition.data : [],
        generic: Array.isArray(lookupGeneric?.data) ? lookupGeneric.data : [],
        classification: Array.isArray(lookupClassification?.data) ? lookupClassification.data : [],
    }), [lookupComposition, lookupGeneric, lookupClassification]);

    // Validation schema
    const EventSchema = Yup.object().shape({
        brandName: Yup.string().required('Brand Name is required')
    });

    // Default values
    const defaultValues: Partial<TInsertFieldMedicine> = useMemo(
        () => ({
            brandName: currentEvent?.brandName || '',
            itemCode: currentEvent?.itemCode || '',
            strength: currentEvent?.strength || '',
            minStock: currentEvent?.minStock || 0,
            description: currentEvent?.description || '',
            classificationId:
                (currentEvent?.classificationId && {
                    id: currentEvent.classificationId,
                    name: currentEvent?.classificationName,
                }) ||
                null,
            classificationName: currentEvent?.classificationName || '',
            classification: currentEvent?.classification || null,
            medicineType,
            ...(isLaboratory
                ? {}
                : {
                    medicineForm: currentEvent?.medicineForm || '',
                    genericId:
                        (currentEvent?.genericId && {
                            id: currentEvent.genericId,
                            name: currentEvent?.genericName,
                        }) ||
                        null,
                    genericName: currentEvent?.genericName || '',
                    compositionIds:
                        currentEvent?.compositions?.map((c: { id: string; name: string }) => ({
                            id: c.id,
                            name: c.name,
                        })) || [],
                    generic: currentEvent?.generic || null,
                    usage: currentEvent?.usage || '',
                    medicationTime: currentEvent?.beforeMeal
                        ? 'beforeMeal'
                        : (() => {
                            if (currentEvent?.afterMeal) return 'afterMeal';
                            if (currentEvent?.withMeal) return 'withMeal';
                            return '';
                        })(),
                    medicationUsage: (() => {
                        if (currentEvent?.untilFinish) return 'untilFinish';
                        if (currentEvent?.takeWhenNeed) return 'whenNecessary';
                        return '';
                    }),
                    takeMorning: currentEvent?.takeMorning || 0,
                    takeAfternoon: currentEvent?.takeAfternoon || 0,
                    takeEvening: currentEvent?.takeEvening || 0,
                    takeNight: currentEvent?.takeNight || 0,
                    beforeMeal: currentEvent?.beforeMeal || false,
                    afterMeal: currentEvent?.afterMeal || false,
                    withMeal: currentEvent?.withMeal || false,
                    untilFinish: currentEvent?.untilFinish || false,
                    takeWhenNeed: currentEvent?.takeWhenNeed || false,
                }),
        }),
        [currentEvent, medicineType, isLaboratory]
    );

    const methods = useForm({
        // @ts-ignore
        resolver: yupResolver(EventSchema),
        defaultValues,
    });

    return {
        methods,
        lookupLists,
        isLaboratory,
        addSaveAndMore,
    };
};