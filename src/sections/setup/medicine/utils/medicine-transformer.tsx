import { ItemTypeValue } from 'src/types/item-type';

import { TInsertFieldMedicine } from '../type';

export const transformMedicineData = (
    data: Record<string, any>,
    medicineType: ItemTypeValue,
    isLaboratory: boolean
): Partial<TInsertFieldMedicine> => {
    // Base data that is always included
    const baseData = {
        id: data.id || undefined,
        brandName: data.brandName,
        itemCode: data.itemCode || '',
        priceUsd: data.priceUsd,
        madeIn: data.madeIn || '',
        medicineType,
        strength: data.strength || '',
        minStock: data.minStock || 0,
        description: data.description || '',
        usage: data.usage || '',
        medicineForm:
            typeof data.medicineForm === 'object' ? data.medicineForm.value : data.medicineForm,
        compositionIds: Array.isArray(data?.compositionIds)
            ? data.compositionIds.map((item: { id: string; name: string }) => item.id)
            : [],
        genericId: data.genericId?.id || null,
        genericName: data.genericId?.name || '',
        classificationId: data.classificationId?.id || null,
        classificationName: data.classificationId?.name || '',
    };

    // Only add pharmacy-specific fields if not Laboratory type
    if (!isLaboratory) {
        return {
            ...baseData,
            beforeMeal: data.medicationTime === 'beforeMeal',
            afterMeal: data.medicationTime === 'afterMeal',
            withMeal: data.medicationTime === 'withMeal',
            untilFinish: data.medicationUsage === 'untilFinish',
            takeWhenNeed: data.medicationUsage === 'whenNecessary',
            takeMorning: data.takeMorning || 0,
            takeAfternoon: data.takeAfternoon || 0,
            takeEvening: data.takeEvening || 0,
            takeNight: data.takeNight || 0,
        };
    }

    return baseData;
};
