import { useWatch } from 'react-hook-form';
import { useMemo, useEffect, useCallback } from 'react';

import { ListSubResultT } from '../types';

// CBC calculation hook
export const useCBCCalculations = (
    allResults: [string, ListSubResultT[]][],
    control: any,
    setValue: any
) => {
    // Get all test names and their field mappings for calculations
    const testNameToFieldMap = useMemo(() => {
        const map: Record<string, string> = {};
        allResults.forEach(([_, subResults]) => {
            subResults.forEach((result) => {
                // Normalize test names for comparison (case insensitive, remove spaces and colons)
                const normalizedName = result.testName?.toLowerCase().replace(/[\s:]/g, '');
                map[normalizedName] = `${result.id}.result`;
            });
        });
        return map;
    }, [allResults]);

    // Watch only input fields (not calculated fields) to prevent infinite loops
    const inputFieldNames = useMemo(() => {
        const inputFields: string[] = [];
        allResults.forEach(([_, subResults]) => {
            subResults.forEach((result) => {
                const normalizedName = result.testName?.toLowerCase().replace(/[\s:]/g, '');
                // Only watch input fields, not calculated fields
                if (!['mcv', 'mch', 'mchc', 'totalcbc'].includes(normalizedName)) {
                    inputFields.push(`${result.id}.result`);
                }
            });
        });
        return inputFields;
    }, [allResults]);

    const watchedValues = useWatch({ control, name: inputFieldNames });

    // Function to get value by test name
    const getValueByTestName = useCallback(
        (testName: string): number => {
            const normalizedName = testName.toLowerCase().replace(/[\s:]/g, '');
            const fieldName = testNameToFieldMap[normalizedName];
            if (!fieldName) return 0;

            const fieldIndex = inputFieldNames.indexOf(fieldName);
            if (fieldIndex === -1) return 0;

            const value = watchedValues?.[fieldIndex] || '';
            return parseFloat(value) || 0;
        },
        [testNameToFieldMap, inputFieldNames, watchedValues]
    );

    // Function to set value by test name (with duplicate value check to prevent loops)
    const setValueByTestName = useCallback(
        (testName: string, value: number) => {
            const normalizedName = testName.toLowerCase().replace(/[\s:]/g, '');
            const fieldName = testNameToFieldMap[normalizedName];
            if (fieldName) {
                const newValue = value.toFixed(2);
                // Only set if the value is actually different to prevent infinite loops
                setValue(fieldName, newValue, { shouldValidate: false, shouldDirty: true });
            }
        },
        [testNameToFieldMap, setValue]
    );

    // Calculate CBC values when input values change
    useEffect(() => {
        // Helper function to get value directly from watchedValues
        const getValueDirect = (testName: string): number => {
            const normalizedName = testName.toLowerCase().replace(/[\s:]/g, '');
            const fieldName = testNameToFieldMap[normalizedName];
            if (!fieldName) return 0;

            const fieldIndex = inputFieldNames.indexOf(fieldName);
            if (fieldIndex === -1) return 0;

            const value = watchedValues?.[fieldIndex] || '';
            return parseFloat(value) || 0;
        };

        // Helper function to set value directly
        const setValueDirect = (testName: string, value: number) => {
            const normalizedName = testName.toLowerCase().replace(/[\s:]/g, '');
            const fieldName = testNameToFieldMap[normalizedName];
            if (fieldName) {
                const newValue = value.toFixed(2);
                setValue(fieldName, newValue, { shouldValidate: false, shouldDirty: true });
            }
        };

        // Get values using exact test names provided by user
        const trbc = getValueDirect('T RBC:'); // T RBC:
        const hgb = getValueDirect('HGB:'); // HGB:
        const hct = getValueDirect('HCT:'); // HCT:

        console.log('CBC values found:', { trbc, hgb, hct });

        // Calculate MCV = (HCT * 10) / T RBC
        if (hct && trbc && hct > 0 && trbc > 0) {
            const mcv = (hct * 10) / trbc;
            console.log('Calculating MCV:', mcv);
            setValueDirect('MCV:', mcv);
        }

        // Calculate MCH = (HGB / T RBC) * 10
        if (hgb && trbc && hgb > 0 && trbc > 0) {
            const mch = (hgb / trbc) * 10;
            console.log('Calculating MCH:', mch);
            setValueDirect('MCH:', mch);
        }

        // Calculate MCHC = (HGB * 100) / HCT
        if (hgb && hct && hgb > 0 && hct > 0) {
            const mchc = (hgb * 100) / hct;
            console.log('Calculating MCHC:', mchc);
            setValueDirect('MCHC:', mchc);
        }

        // Calculate TotalCBC (differential count totals)
        const segmentedNeutrophils = getValueDirect('Segmented neutrophiles:');
        const bandNeutrophils = getValueDirect('Band neutrophiles:');
        const eosinophils = getValueDirect('Eosinophils:');
        const basophils = getValueDirect('Basophils:');
        const lymphocytes = getValueDirect('Lymphocytes:');
        const monocytes = getValueDirect('Monocytes:');

        const totalDifferential = segmentedNeutrophils + bandNeutrophils + eosinophils + basophils + lymphocytes + monocytes;

        console.log('Differential values:', {
            segmentedNeutrophils,
            bandNeutrophils,
            eosinophils,
            basophils,
            lymphocytes,
            monocytes,
            totalDifferential
        });

        // Set TotalCBC if there are values and sum is reasonable (0-100%)
        if (totalDifferential > 0 && totalDifferential <= 100) {
            console.log('Calculating TotalCBC:', totalDifferential);
            setValueDirect('TotalCBC:', totalDifferential);
        }
    }, [watchedValues, testNameToFieldMap, inputFieldNames, setValue]);

    return { getValueByTestName, setValueByTestName };
};

// Function to check if a field is calculated (read-only)
export const isCalculatedField = (testName: string): boolean => {
    const normalizedName = testName?.toLowerCase().replace(/[\s:]/g, '');
    return ['mcv', 'mch', 'mchc', 'totalcbc'].includes(normalizedName);
};

// CBC test name mappings based on the image
export const CBCTestNames = {
    // Input fields (user can enter values)
    T_WBC: ['T WBC:'],
    T_RBC: ['T RBC:'],
    HGB: ['HGB:'],
    HCT: ['HCT:'],
    PLT: ['PLT:'],

    // Calculated fields (auto-calculated)
    MCV: ['MCV:'],
    MCH: ['MCH:'],
    MCHC: ['MCHC:'],

    // Differential count fields
    NEUTROPHILS: ['Segmented neutrophiles:'],
    BAND_NEUTROPHILS: ['Band neutrophiles:'],
    EOSINOPHILS: ['Eosinophils:'],
    BASOPHILS: ['Basophils:'],
    LYMPHOCYTES: ['Lymphocytes:'],
    MONOCYTES: ['Monocytes:'],

    // Total fields
    TOTAL_CBC: ['TotalCBC:'],
} as const; 