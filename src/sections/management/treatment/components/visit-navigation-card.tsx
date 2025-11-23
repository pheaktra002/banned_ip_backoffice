import { useState } from 'react';

import { Card, List, Divider, ListItem, CardHeader, ButtonBase, CardContent } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';
import { fromDatabase } from 'src/utils/format-time';

import { fetchPdf } from 'src/services/fetch-pdf.service';
import { useTreatment } from 'src/auth/context/management/treatment-context';

import Iconify from 'src/components/iconify';
import PdfViewerDialog from 'src/components/custom-dialog/pdf-dialog';

import { InfoItem } from './info-item';

export const VisitNavigateCard = () => {
  const openPdfModal = useBoolean();
  const [pdfUrl, setPdfUrl] = useState('');
  const { state } = useTreatment();

  const { data } = state;
  const { visitHistory } = data;

  const handleViewPdf = (endpoint: string) => {
    fetchPdf(endpoint, (url: string) => {
      setPdfUrl(url);
      openPdfModal.onTrue();
    });
  };
  return (
    <Card>
      <CardHeader title="Visit Navigate" />
      <CardContent sx={{ maxHeight: 400, overflow: 'auto' }}>
        <Divider sx={{ mb: 2 }} />
        <List>
          {visitHistory?.map((e) => (
            <ListItem key={e.id} disablePadding>
              <ButtonBase
                onClick={() => handleViewPdf(endpoints.visit.pdf(e.id.toString()))}
                sx={{
                  width: '100%',
                  textAlign: 'left',
                  padding: 1.5,
                  borderRadius: 2,
                  transition: 'background-color 0.3s',
                  '&:hover': {
                    backgroundColor: 'action.hover',
                  },
                }}
              >
                <InfoItem
                  title={
                    <Iconify
                      icon="line-md:plus-circle-twotone"
                      width={24}
                      height={24}
                      style={{ marginRight: 8 }}
                    />
                  }
                  value={fromDatabase(e.checkInDate)}
                />
              </ButtonBase>
            </ListItem>
          ))}
        </List>
      </CardContent>

      <PdfViewerDialog open={openPdfModal.value} onClose={openPdfModal.onFalse} pdfUrl={pdfUrl} />
    </Card>
  );
};
