import axiosInstance, { endpoints } from 'src/utils/axios';

export const handleExport = async (filterParams: Record<string, any>) => {
    try {
        const instance = axiosInstance;

        const response = await instance.post(
            endpoints.report.stockCard.excel,
            {
                searchProp: filterParams,
            },
            {
                responseType: 'arraybuffer',
            }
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
        link.setAttribute('download', 'stock_card_report.xlsx');
        document.body.appendChild(link);
        link.click();

        setTimeout(() => {
            window.URL.revokeObjectURL(url);
            document.body.removeChild(link);
        }, 100);
    } catch (error) {
        console.error('Export error details:', error);
        alert(`Failed to export the Excel file: ${error.message}`);
    }
}; 