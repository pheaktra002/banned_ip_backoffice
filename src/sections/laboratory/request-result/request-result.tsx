import React from 'react';
import { useLocation } from 'react-router';

import { Typography } from '@mui/material';

import { endpoints } from 'src/utils/axios';

import { useGetSWR } from 'src/api/treatment';

import LaboratoryResultTable from './form';
import { ListRequestTestT } from '../request-test/types';
import { ListSubResultT, RequestResultViewT } from './types';

const LaboratoryRequestResult: React.FC = () => {
  const { state }: { state: ListRequestTestT } = useLocation();
  const requestResultUrl = `${endpoints.laboratory.requestResult.store}/${state.id}`;
  const { data: requestResultRes, isLoading } = useGetSWR(requestResultUrl);

  const requestResultData: RequestResultViewT = requestResultRes?.data;

  if (isLoading) return <Typography>Loading results...</Typography>;

  let tmpArr: RequestResultViewT | [string, ListSubResultT[]][] = [];

  if (requestResultData) {
    tmpArr = Object.entries(requestResultData ?? {});
  }
  return <LaboratoryResultTable row={tmpArr} currentData={state} />;
};

export default LaboratoryRequestResult;
