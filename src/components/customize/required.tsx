import * as React from 'react';

import Typography from '@mui/material/Typography';

import { COLOR_FLAT } from '../../constants/constant-var';

type prop = {
  title: string;
};

export default function Required({ title }: prop) {
  return (
    <Typography variant="inherit">
      {title} <b style={{ color: COLOR_FLAT.danger, opacity: '60%' }}>*</b>
    </Typography>
  );
}
