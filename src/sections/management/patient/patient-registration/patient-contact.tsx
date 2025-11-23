import {useEffect} from "react";
import { useFieldArray, useFormContext} from "react-hook-form";

import {Grid} from "@mui/material";
import IconButton from "@mui/material/IconButton";

import { RHFTextField} from 'src/components/hook-form';

import Iconify from "../../../../components/iconify";
import {COLOR_FLAT} from "../../../../constants/constant-var";


export default function PatientContact() {


  const { control } = useFormContext();

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'contactList',

  });
  const handleAddContact = () => {
    append({
      contact: '',
    });
  };
  useEffect(()=>{
    handleAddContact()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[])
  return (
    <fieldset style={{borderRadius:'10px',border:`1px solid ${COLOR_FLAT.border}`,padding:'2rem'}}>
      <legend>Patient Contact</legend>
      <Grid container spacing={2}>
        {fields.map((field,index)=>
           (
            <Grid item xs={12} display='flex' key={field.id}>
              <RHFTextField name={`contactList[${index}].contact`} label={`Contact ${index+1}`}/>
              {index===0?(
                <IconButton sx={{px:'15px'}} color="success" onClick={()=>handleAddContact()}><Iconify icon="eva:plus-outline" /></IconButton>
              ):(
                <IconButton sx={{px:'15px'}} color="error" onClick={()=>remove(index)}><Iconify icon="eva:close-outline" /></IconButton>
              )}

            </Grid>
          )
        )}


      </Grid>
    </fieldset>

  );
}
