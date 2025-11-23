import React from 'react';

import { Box } from '@mui/material';

import { LookupOption } from 'src/hooks/use-request-test-form';

import InputList, { inputListType } from 'src/components/customize/input-list';

type RequestFormFieldsProps = {
  setValue: (name: string, value: any) => void;
  listDoctor: LookupOption[];
  listHospital: LookupOption[];
  priorityList: LookupOption[];
  locationList: LookupOption[];
  // requestTypeList: LookupOption[];
  spacing?: number;
};

export const RequestTestFormFields: React.FC<RequestFormFieldsProps> = ({
  setValue,
  listDoctor,
  listHospital,
  priorityList,
  locationList,
  // requestTypeList,
  spacing = 2,
}) => {
  const requestDetailsFields: inputListType[] = [
    {
      name: 'requestDate',
      label: 'Request Date',
      type: 'datetime',
      required: true,
      width: { md: 6 },
    },
    {
      name: 'priority',
      label: 'Priority',
      type: 'select',
      width: { md: 6 },
      options: priorityList,
    },
    {
      name: 'requestDoc',
      label: 'Request Doctor',
      type: 'select',
      options: listDoctor,
      required: true,
      width: { md: 6 },
    },
    {
      name: 'locationRequest',
      label: 'Location',
      type: 'select',
      width: { md: 6 },
      options: locationList,
    },
    // {
    //   name: 'requestType',
    //   label: 'Request Type',
    //   type: 'select',
    //   width: { md: 6 },
    //   required: true,
    //   options: requestTypeList,
    // },
    {
      name: 'hospitalId',
      label: 'Hospital',
      type: 'select',
      required: true,
      width: { md: 6 },
      options: listHospital,
    },
  ];

  return (
    <Box>
      <InputList setValue={setValue} list={requestDetailsFields} spacing={spacing} />
    </Box>
  );
};

export default RequestTestFormFields;
