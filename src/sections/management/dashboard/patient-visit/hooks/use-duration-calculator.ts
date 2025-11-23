import { useMemo } from 'react';

/**
 * Custom hook to calculate duration between check-in and check-out times
 * @param checkInDate - Check-in date number
 * @param checkOutDate - Check-out date number
 * @returns Formatted duration string (e.g., "2h 30m" or "45m")
 */
export function useDurationCalculator(
    checkInDate: number,
    checkOutDate: number | null
): string {
    return useMemo(() => {
        if (!checkInDate || !checkOutDate) {
            return '-';
        }

        const checkInTime = new Date(checkInDate).getTime();
        const checkOutTime = new Date(checkOutDate).getTime();

        const durationMs = checkOutTime - checkInTime;

        if (durationMs < 0) return '-';

        const hours = Math.floor(durationMs / (1000 * 60 * 60));
        const minutes = Math.floor((durationMs % (1000 * 60 * 60)) / (1000 * 60));

        if (hours > 0) {
            return `${hours}h ${minutes}m`;
        }
        return `${minutes}m`;
    }, [checkInDate, checkOutDate]);
} 