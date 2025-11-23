import * as React from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import { COLOR_FLAT } from '../../constants/constant-var';

type prop = {
  title: string;
  subtitle?: React.ReactNode;
};

export default function CusTitle({ title, subtitle }: prop) {
  return (
    <Box sx={{ lineHeight: '17px' }}>
      <Typography variant="inherit">{title}</Typography>
      {subtitle ? (
        <Typography variant="caption" color={COLOR_FLAT.subtitle}>
          {subtitle}
        </Typography>
      ) : (
        ''
      )}
    </Box>
  );
}
