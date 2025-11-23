import * as React from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import LinearProgress, { LinearProgressProps } from '@mui/material/LinearProgress';

export default function MyProgress(props: LinearProgressProps & { value: number }) {
  let myColor:'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning' | 'inherit' = 'warning';
  // eslint-disable-next-line react/destructuring-assignment
  const val = props.value;
  if(val<=20){
    myColor = 'secondary'
  }else if(val>20&&val<=40){
    myColor = "error"
  }else if(val>40&&val<=60){
    myColor = 'warning'
  }else if(val>60&&val<=80){
    myColor = 'info'
  }else{
    myColor = 'success'
  }
  return (
    <Box sx={{ display: 'flex', alignItems: 'center' ,my:'10px'}}>
      <Box sx={{ width: '100%', mr: 1 }}>
        <LinearProgress color={myColor} variant="determinate" {...props} />
      </Box>
      <Box sx={{ minWidth: 35 }}>
        <Typography variant="body2" color="text.secondary">
          {`${Math.round(
          // eslint-disable-next-line react/destructuring-assignment
          val,
        )}%`}</Typography>
      </Box>
    </Box>
  );
}
