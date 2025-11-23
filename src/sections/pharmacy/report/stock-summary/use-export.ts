import axiosInstance, { endpoints } from 'src/utils/axios';

interface StockSummaryFilters {
    start_date: string;
    end_date: string;
    campus: string;
}

export const useExport = () => {
    const handleExport = async (filters: StockSummaryFilters) => {
        try {
            const response = await axiosInstance.post(
                endpoints.report.stockSummary.excel,
                [
                    { propName: 'start_date', value: filters.start_date, type: 'string' },
                    { propName: 'end_date', value: filters.end_date, type: 'string' },
                    ...(filters.campus ? [{ propName: 'campus', value: filters.campus, type: 'string' }] : []),
                ],
                { responseType: 'arraybuffer' }
            );

            if (!response.data) {
                throw new Error('No data received from server');
            }

            const blob = new Blob([response.data], {
                type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            });
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');

            link.href = url;
            link.setAttribute('download', 'stock_summary_report.xlsx');
            document.body.appendChild(link);
            link.click();

            setTimeout(() => {
                window.URL.revokeObjectURL(url);
                document.body.removeChild(link);
            }, 100);
        } catch (error: any) {
            console.error('Export error details:', error);
            alert(`Failed to export the Excel file: ${error.message}`);
        }
    };

    return { handleExport };
}; 