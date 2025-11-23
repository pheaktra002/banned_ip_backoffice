import { useState, useCallback } from 'react';

import axiosInstance, { endpoints } from 'src/utils/axios';

import { PatientVitalSign } from '../types/patient-vital-sign.types';

interface UsePatientVitalSignApiReturn {
    data: PatientVitalSign[];
    totalRecords: number;
    isLoading: boolean;
    isDownloading: boolean;
    error: string | null;
    handleSearch: (startDate: Date | null, endDate: Date | null) => Promise<void>;
    handleDownloadExcel: (startDate: Date | null, endDate: Date | null) => Promise<void>;
}

export const usePatientVitalSignApi = (): UsePatientVitalSignApiReturn => {
    const [data, setData] = useState<PatientVitalSign[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [isDownloading, setIsDownloading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Format date for API
    const formatDateForAPI = useCallback((date: Date): string => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }, []);

    // Search/Preview function
    const handleSearch = useCallback(async (startDate: Date | null, endDate: Date | null) => {
        if (!startDate || !endDate) return;

        setIsLoading(true);
        setError(null);

        try {
            const params = new URLSearchParams({
                download: 'false',
                limit: '50',
            });

            params.append('startDate', formatDateForAPI(startDate));
            params.append('endDate', formatDateForAPI(endDate));

            const response = await axiosInstance.get(endpoints.report.dashboard.patientVitalSign, { params });

            if (response.data.success) {
                setData(response.data.data || []);
                setTotalRecords(response.data.totalRecords || 0);
            } else {
                setError(response.data.error || 'Failed to fetch data');
                setData([]);
                setTotalRecords(0);
            }
        } catch (err: any) {
            console.error('Search error:', err);
            setError(err.response?.data?.message || err.message || 'Failed to fetch vital signs');
            setData([]);
            setTotalRecords(0);
        } finally {
            setIsLoading(false);
        }
    }, [formatDateForAPI]);

    // Download Excel function
    const handleDownloadExcel = useCallback(async (startDate: Date | null, endDate: Date | null) => {
        if (!startDate || !endDate) return;

        setIsDownloading(true);

        try {
            const params = new URLSearchParams({
                download: 'true',
            });

            params.append('startDate', formatDateForAPI(startDate));
            params.append('endDate', formatDateForAPI(endDate));

            const response = await axiosInstance.get('/reports/vital-signs', {
                params,
                responseType: 'blob',
            });

            if (response.status === 200) {
                // Create blob and download
                const blob = new Blob([response.data], {
                    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                });

                const url = window.URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;

                // Generate filename with date range
                const startDateStr = formatDateForAPI(startDate);
                const endDateStr = formatDateForAPI(endDate);
                link.download = `vital_signs_${startDateStr}_to_${endDateStr}.xlsx`;

                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                window.URL.revokeObjectURL(url);
            }
        } catch (err: any) {
            console.error('Download error:', err);
            setError(err.response?.data?.message || err.message || 'Failed to download Excel file');
        } finally {
            setIsDownloading(false);
        }
    }, [formatDateForAPI]);

    return {
        data,
        totalRecords,
        isLoading,
        isDownloading,
        error,
        handleSearch,
        handleDownloadExcel,
    };
}; 