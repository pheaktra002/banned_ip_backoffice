import { useFormContext} from "react-hook-form";
import React, {useState, useEffect} from "react";

import {Grid} from "@mui/material";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Container from "@mui/material/Container";
import LoadingButton from "@mui/lab/LoadingButton";
import DialogActions from "@mui/material/DialogActions";

import {RHFTextField} from 'src/components/hook-form';

import TitleLine from "./title-line";
import PatientInfo from "./patient-info";
import {toFix2, toFloat} from "../../../../constants/constant-function";

type prop = {
  onClose: VoidFunction,
  patientInfo: {
    value: string;
    label: string;
    width: { xs: 12, sm: 6 }
  }[]
}

export default function PaymentForm({patientInfo, onClose}: prop) {
  const [due, setDue] = useState({riel:'',usd:'',text1:'នៅខ្វះប្រាក់ចំនួន',text2:'ទៀត'});

  const methods = useFormContext();

  useEffect(()=>{
    setValue('paymentInRiel',0)
    setValue('paymentInUsd',0)

    setDue({...due,riel: getValues('grandTotalRiel'),usd: getValues('grandTotalUsd')})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[])
  const handleChangePayment = ()=>{
    const paymentInRiel = toFloat(getValues('paymentInRiel'));
    const paymentInUsd = toFloat(getValues('paymentInUsd'));

    const totalUsd = getValues('grandTotalUsd');

    const totalPaid = paymentInUsd+(paymentInRiel/4000)


    const changeUsd = totalUsd-totalPaid
    const changeRiel = changeUsd*4000



    setValue('dueRiel',changeRiel);
    setValue('dueUsd',changeUsd);

    if(changeRiel>0){
      setDue({text1:'នៅខ្វះប្រាក់ចំនួន',text2:'ទៀត',riel:toFix2(changeRiel),usd:toFix2(changeUsd)})
    }else if(changeRiel===0){
      setDue({text1:'បានបង់គ្រប់ចំនួន',text2:'',riel:'',usd:''})
    }else{
      setDue({text1:'ប្រាក់ត្រូវអាប់ជូន',text2:'',riel:toFix2(Math.abs(changeRiel)),usd:toFix2(Math.abs(changeUsd))})
    }

    // console.log('change ',paidKh,'-',paidUsd)
  }

  const {
    formState: {isSubmitting},
    getValues,
    setValue,
  } = methods;


  return (
    <>
      <Container>
        <Stack spacing={5}>
          <Box>
            <TitleLine title="Patient Information">
              <PatientInfo patientInfo={patientInfo}/>
            </TitleLine>
          </Box>
          <Box>
            <TitleLine title="Invoice Information">
              <Box sx={{mt: 2}}>
                <Button  color="info">Total : {getValues('grandTotalRiel')} ៛</Button>
                <Divider/>
                <Button  color="info">Total : {toFix2(getValues('grandTotalUsd'))} $</Button>
              </Box>
            </TitleLine>
          </Box>
          <Box>
            <TitleLine title="Payment Information">
              <Grid container sx={{mt: 2}} spacing={2}>
                <Grid xs={6} item>
                  <RHFTextField name="paymentInRiel" onChange={(e)=>{setValue('paymentInRiel',e.target.value);handleChangePayment()}} type="number" label="Payment in ៛" InputLabelProps={{shrink: true}}/>
                </Grid>
                <Grid xs={6} item>
                  <RHFTextField name="paymentInUsd" onChange={(e)=>{setValue('paymentInUsd',e.target.value);handleChangePayment()}} type="number" label="Payment in $" InputLabelProps={{shrink: true}}/>
                </Grid>
                <Grid xs={6} item>
                  {due.text1} {due.riel!==''?`${due.riel} ៛ ឬ ${due.usd} $ ${due.text2}`:''}
                </Grid>
              </Grid>
            </TitleLine>
          </Box>
        </Stack>
      </Container>
      <DialogActions>
        <LoadingButton variant="outlined" type="button" onClick={onClose}>Close</LoadingButton>
        <LoadingButton variant="contained" type="button" loading={isSubmitting}>Full Payment</LoadingButton>
        <LoadingButton variant="contained" type="button" loading={isSubmitting}>Print Invoice</LoadingButton>
      </DialogActions>
    </>
  );
}
