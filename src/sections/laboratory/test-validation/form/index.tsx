import React, { useState } from 'react';
import { enqueueSnackbar } from 'notistack';

import { Container } from '@mui/system';
import {
  Box,
  Button,
} from '@mui/material';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';

import { submitApi } from 'src/api/api-form';
import { ResponseData } from 'src/auth/types';

import DetailsToolbar from 'src/components/toolbar-detail';
import { useSettingsContext } from 'src/components/settings';

import { LaboratoryTestResult } from '../types';
import { ListSubResultT } from '../../request-result/types';
import TestValidationTable from '../components/TestValidationTable';
import ConfirmValidateModal from '../components/ConfirmValidateModal';
import InsufficientStockModal from '../components/InsufficientStockModal';

type Props = {
  handleReload: VoidFunction;
  row: [string, ListSubResultT[]][];
  currentData: LaboratoryTestResult;
}

const TestValidationPage = ({ handleReload, row, currentData }: Props) => {
  const settings = useSettingsContext();
  const router = useRouter();
  const isOpen = useBoolean();
  const isRechecked = useBoolean();
  const [insufficientStock, setInsufficientStock] = useState<any[]>([]);
  const [showStockModal, setShowStockModal] = useState(false);

  // Wrap submit handler with proper typing
  const handleConfirmValidateResult = async () => {
    let res;
    try {
      const currentId: string = currentData.id;
      if (currentId) {
        res = await submitApi(endpoints.laboratory.request.markValidate(currentId), null);

        const { data, success, message } = res.data as ResponseData<any>;

        if (success) {
          enqueueSnackbar(message, { variant: 'success' });
          router.push(paths.laboratory.testValidation.root);
        } else {
          if (data) {
            setInsufficientStock(data);
            setShowStockModal(true);
            isOpen.onFalse();
          }
          enqueueSnackbar(message, { variant: 'warning' });
        }
      }
    } catch (e) {
      enqueueSnackbar(e.message, { variant: 'error' });

    }
  };

  return (
    <>
      <DetailsToolbar
        backLink={paths.laboratory.testValidation.root}
        title={`Validation Test #${currentData.patientCode}`}
        createdAt={currentData.requestDate}
        status=""
      />

      <Container maxWidth={settings.themeStretch ? false : 'lg'}>
        <TestValidationTable
          row={row}
          handleReload={handleReload}
          isRechecked={isRechecked}
        />

        <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
          <Button
            sx={{ mr: 1.5 }}
            onClick={() => router.push(paths.laboratory.testValidation.root)}
            variant="outlined"
            color="inherit"
          >
            Cancel
          </Button>
          <Button onClick={isOpen.onTrue} variant="contained" color="inherit">
            Confirm Test Validate
          </Button>
        </Box>
      </Container>

      <ConfirmValidateModal
        isOpen={isOpen}
        isRechecked={isRechecked}
        handleConfirmValidateResult={handleConfirmValidateResult}
      />

      <InsufficientStockModal
        open={showStockModal}
        onClose={() => setShowStockModal(false)}
        data={insufficientStock}
      />
    </>
  );
};

export default TestValidationPage;
