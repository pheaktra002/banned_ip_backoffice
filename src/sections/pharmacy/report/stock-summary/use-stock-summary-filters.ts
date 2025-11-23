import { useState } from 'react';

import { propertyType } from 'src/models/data-table/search-prop';

export interface StockSummaryFilters {
    start_date: string;
    end_date: string;
    campus: string;
}

export const DEFAULT_START_DATE = '2000-01-01';
export const DEFAULT_END_DATE = '2030-01-01';

export const useFilters = () => {
    const [filters, setFilters] = useState<StockSummaryFilters>({
        start_date: DEFAULT_START_DATE,
        end_date: DEFAULT_END_DATE,
        campus: '',
    });



    const handleFilterChange = (newFilters: propertyType[]) => {
        const startDateFilter = newFilters.find((f) => f.propName === 'start_date');
        const endDateFilter = newFilters.find((f) => f.propName === 'end_date');
        const campusFilter = newFilters.find((f) => f.propName === 'campus');

        setFilters({
            start_date: startDateFilter?.value?.toString() || DEFAULT_START_DATE,
            end_date: endDateFilter?.value?.toString() || DEFAULT_END_DATE,
            campus: campusFilter?.value?.toString() || '',
        });
    };

    return { filters, handleFilterChange };
}; 