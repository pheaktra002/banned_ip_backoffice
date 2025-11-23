import React from 'react';
import { useLocation } from 'react-router';

import { Typography } from '@mui/material';

import { endpoints } from 'src/utils/axios';

import { useGetSWR } from 'src/api/treatment';

import TestValidationPage from './form';
import { ListSubResultT } from '../request-result/types';
import { ValidateResultT, LaboratoryTestResult } from './types';

const TestValidationView: React.FC = () => {
  const { state }: { state: LaboratoryTestResult } = useLocation();
  const requestResultUrl = `${endpoints.laboratory.requestResult.store}/${state.id}`;
  const { data: requestResultRes, isLoading, mutate } = useGetSWR(requestResultUrl);

  const requestResultData: ValidateResultT = requestResultRes?.data;

  if (isLoading) return <Typography>Loading results...</Typography>;

  let tmpArr: ValidateResultT | [string, ListSubResultT[]][] = [];
  if (requestResultData) {
    tmpArr = Object.entries(requestResultData ?? {});
  }

  return <TestValidationPage handleReload={mutate} row={tmpArr} currentData={state} />;
};

export default TestValidationView;
