import { enqueueSnackbar } from 'notistack';

import axiosInstance from 'src/utils/axios';

export const fetchPdf = async (endpoint: string, onSuccess: (pdfUrl: string) => void) => {
  try {
    const response = await axiosInstance.get(endpoint, {
      responseType: 'blob',
      headers: {
        Accept: 'application/pdf, application/json',
      },
    });

    const contentType = response.headers['content-type'];

    if (contentType?.includes('application/pdf')) {
      const url = URL.createObjectURL(response.data);
      onSuccess(url);
    } else if (contentType?.includes('application/json')) {
      const blob = response.data;
      const text = await blob.text();

      try {
        const errorData = JSON.parse(text);
        enqueueSnackbar(errorData.message || 'Failed to load PDF', { variant: 'error' });
      } catch (parseError) {
        enqueueSnackbar('Error processing response', { variant: 'error' });
      }
    } else {
      enqueueSnackbar('Received unexpected response format', { variant: 'error' });
    }
  } catch (error) {
    console.error('PDF fetch error:', error);
    enqueueSnackbar('Failed to load PDF', { variant: 'error' });
  }
};
