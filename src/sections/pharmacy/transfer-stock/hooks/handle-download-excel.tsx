import { enqueueSnackbar } from 'notistack';

import axiosInstance from 'src/utils/axios';

type Props = {
  filename: string;
  endpoint: string;
  onDone?: () => void;
}

export const handleDownloadExcel =
  async ({filename, endpoint, onDone }: Props) => {
    try {
      const response = await axiosInstance.get(endpoint, {
        responseType: 'blob',
        headers: {
          Accept: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/json',
        },
      });

      // Check actual content type of the response
      const contentType = response.headers['content-type'];

      if (contentType && contentType.includes('application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')) {
        // It's an Excel file - download it
        const blob = new Blob([response.data], {
          type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        });

        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;

        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);

        enqueueSnackbar('Excel file downloaded successfully', { variant: 'success' });
      } else if (contentType && contentType.includes('application/json')) {
        // It's JSON - probably an error message
        const blob = response.data;
        const text = await blob.text();

        try {
          const errorData = JSON.parse(text);
          enqueueSnackbar(errorData.message || 'Failed to download Excel file', { variant: 'error' });
        } catch (parseError) {
          enqueueSnackbar('Error processing response', { variant: 'error' });
        }
      } else {
        // Unknown content type
        enqueueSnackbar('Received unexpected response format', { variant: 'error' });
      }
    } catch (error) {
      console.error('Excel download error:', error);
      enqueueSnackbar('Failed to download Excel file', { variant: 'error' });
    } finally {
      onDone?.();
    } 
  }