import { useState } from 'react';

import axiosInstance from 'src/utils/axios';

import type { ReportType, ExcelSection } from '../types/filter-types';

interface DynamicFilterData {
    [key: string]: any;
}

interface FilterData {
    startDate: Date | null;
    endDate: Date | null;
}

const formatDateForAPI = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

export const useExcelDownload = () => {
    const [isDownloading, setIsDownloading] = useState(false);

    const downloadExcel = async (
        section: ExcelSection,
        report: ReportType,
        filterData: DynamicFilterData | FilterData
    ): Promise<boolean> => {
        setIsDownloading(true);

        try {
            const params = new URLSearchParams();

            // Add filter parameters to API request
            if (report.filters) {
                const dynamicFilterData = filterData as DynamicFilterData;

                report.filters.forEach(filterConfig => {
                    const value = dynamicFilterData[filterConfig.id];

                    // Only add parameter if value exists
                    if (value !== null && value !== undefined && value !== '') {
                        if (filterConfig.type === 'date' && value instanceof Date) {
                            params.append(filterConfig.paramName, formatDateForAPI(value));
                        } else {
                            params.append(filterConfig.paramName, String(value));
                        }
                    }
                });
            } else {
                // Legacy support for reports without filter configuration
                const legacyFilterData = filterData as FilterData;
                if (legacyFilterData.startDate) {
                    params.append('startDate', formatDateForAPI(legacyFilterData.startDate));
                }
                if (legacyFilterData.endDate) {
                    params.append('endDate', formatDateForAPI(legacyFilterData.endDate));
                }
            }

            params.append('download', 'true');

            const response = await axiosInstance.get(report.endpoint || '', {
                params,
                responseType: 'blob',
            });

            if (response.status === 200) {
                // Extract content type from response headers
                const contentType = response.headers['content-type'] || 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

                // Extract filename from Content-Disposition header
                const contentDisposition = response.headers['content-disposition'];
                let filename = `${section.title}_${report.name.replace(/\s+/g, '_')}_${formatDateForAPI(new Date())}.xlsx`; // fallback

                if (contentDisposition) {
                    const filenameMatch = contentDisposition.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/);
                    if (filenameMatch && filenameMatch[1]) {
                        filename = filenameMatch[1].replace(/['"]/g, '');
                    }
                }

                const blob = new Blob([response.data], { type: contentType });
                const url = window.URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                link.download = filename;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                window.URL.revokeObjectURL(url);
                return true;
            }
            console.error('Download failed');
            return false;

        } catch (error) {
            console.error('Error downloading file:', error);
            return false;
        } finally {
            setIsDownloading(false);
        }
    };

    return {
        isDownloading,
        downloadExcel,
    };
};
