import { useRef, useEffect } from 'react';

interface UseAutoSearchFilterProps {
    startDate: Date | null;
    endDate: Date | null;
    onStartDateChange: (date: Date | null) => void;
    onEndDateChange: (date: Date | null) => void;
    onSearch: () => void;
    additionalSearchFields?: Record<string, any>;
    debounceMs?: number;
    autoSearchOnMount?: boolean;
}

export const useAutoSearchFilter = ({
    startDate,
    endDate,
    onStartDateChange,
    onEndDateChange,
    onSearch,
    additionalSearchFields = {},
    debounceMs = 0,
}: UseAutoSearchFilterProps) => {
    const hasInitialized = useRef(false);
    const debounceTimer = useRef<NodeJS.Timeout | null>(null);

    // Store callbacks in refs to avoid dependency issues
    const onSearchRef = useRef(onSearch);
    const onStartDateChangeRef = useRef(onStartDateChange);
    const onEndDateChangeRef = useRef(onEndDateChange);

    // Update refs when callbacks change
    useEffect(() => {
        onSearchRef.current = onSearch;
        onStartDateChangeRef.current = onStartDateChange;
        onEndDateChangeRef.current = onEndDateChange;
    });

    // Initialize with today's date on mount (only once)
    useEffect(() => {
        if (!hasInitialized.current) {
            const today = new Date();

            // Only set dates if they're not already set
            if (!startDate) {
                onStartDateChangeRef.current(today);
            }
            if (!endDate) {
                onEndDateChangeRef.current(today);
            }

            hasInitialized.current = true;
        }
    }, [endDate, startDate]); // Empty dependency array - only run once

    // Auto search when dates or additional fields change
    useEffect(() => {
        // Only search if component has been initialized and we have valid dates
        if (!hasInitialized.current || !startDate || !endDate) {
            return;
        }

        // Clear existing timer
        if (debounceTimer.current) {
            clearTimeout(debounceTimer.current);
        }

        // Check if we have additional field values
        const hasAdditionalFieldValues = Object.values(additionalSearchFields).some(
            value => value && value.toString().trim().length > 0
        );

        // Search with appropriate debounce
        const executeSearch = () => {
            onSearchRef.current();
        };

        if (hasAdditionalFieldValues && debounceMs > 0) {
            // Debounce search when additional fields have values
            debounceTimer.current = setTimeout(executeSearch, debounceMs);
        } else {
            // Immediate search for date changes or when no additional fields
            executeSearch();
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [startDate, endDate, ...Object.values(additionalSearchFields), debounceMs]);

    // Cleanup debounce timer on unmount
    useEffect(() => () => {
        if (debounceTimer.current) {
            clearTimeout(debounceTimer.current);
        }
    }, []);

    return {
        isInitialized: hasInitialized.current,
    };
}; 