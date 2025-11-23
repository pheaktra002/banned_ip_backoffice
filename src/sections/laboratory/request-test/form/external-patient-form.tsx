import React from 'react';

import { Box } from '@mui/material';

import InputList, { inputListType } from 'src/components/customize/input-list';

// Accept setValue as any for compatibility with react-hook-form
interface ExternalPatientFormProps {
  setValue: any;
}

const externalFields: inputListType[] = [
  {
    name: 'externalPatientName',
    label: 'Full Name',
    type: 'text',
    required: true,
    width: { md: 6 },
  },
  {
    name: 'externalPatientGender',
    label: 'Gender',
    type: 'select',
    required: true,
    width: { md: 6 },
    options: [
      { value: 'Male', label: 'Male' },
      { value: 'Female', label: 'Female' },
      { value: 'Other', label: 'Other' },
    ],
  },
  {
    name: 'externalPatientDob',
    label: 'Date of Birth',
    type: 'date',
    required: true,
    width: { md: 6 },
  },
];

const ExternalPatientForm: React.FC<ExternalPatientFormProps> = ({ setValue }) => (
  <Box>
    <InputList setValue={setValue} list={externalFields} spacing={2} />
  </Box>
);

export default ExternalPatientForm;
