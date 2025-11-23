
import React from "react";

import {Grid} from "@mui/material";

import {RHFTextField} from 'src/components/hook-form';


const PatientInputInfo = ({label, value, width}: { label: string, value: string, width: any }) => <Grid sx={{mt: 2}} item {...width}>
  <RHFTextField name={label} disabled label={label} value={value} InputLabelProps={{shrink:true}} variant="standard"/>
</Grid>

type prop = {
  patientInfo: {
    value: string;
    label: string;
    width: {xs: 12, sm: 6} }[]
}

export default function PatientInfo({patientInfo}:prop ) {
  return (
    <Grid container rowSpacing={1.5} columnSpacing={{xs: 0, sm: 5}}>
      {patientInfo.map((row: any, index: number) => <PatientInputInfo {...row} key={index}/>)}
    </Grid>
  )
    ;
}
