import { useMemo } from 'react';

interface AgeFormatResult {
    primary: string;
    secondary: string;
}

/**
 * Custom hook to format age string into years and months
 * @param age - Age string from the database (e.g., "25 years 6 months")
 * @returns Formatted age object with primary (years) and secondary (months) display
 */
export function useAgeFormatter(age: string | undefined): AgeFormatResult {
    return useMemo(() => {
        if (!age) {
            return { primary: '-', secondary: '-' };
        }

        const ageStr = age;
        const yearsMatch = ageStr.match(/(\d+)\s+years?/);
        const monthsMatch = ageStr.match(/(\d+)\s+months?/);

        const primary = yearsMatch ? `${yearsMatch[1]} y` : ageStr;
        const secondary = monthsMatch ? `${monthsMatch[1]} m` : '';

        return { primary, secondary };
    }, [age]);
} 