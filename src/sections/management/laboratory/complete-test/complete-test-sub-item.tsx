import {Grid} from "@mui/material";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import {grey} from '@mui/material/colors';
import TableRow from "@mui/material/TableRow";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import Typography from "@mui/material/Typography";

import {RHFTextField} from "../../../../components/hook-form";
import {ICTSubItem, ICTTableRow, ICTInfoTable} from "../../../../types/reasult-test";


export default function CompleteTestSubItem({item,indexX,indexY,indexZ}: { item: ICTSubItem,indexX:number,indexY:number,indexZ:number}) {
  return (
    <Grid item xs={12}>
      <Grid container sx={{pl: 4}}>
        <Grid item xs={5}>
          <Box sx={{display: 'flex', alignItems: "end"}}>
            <Box>{item.title} </Box>
            <Box sx={{borderBottom: `3px dotted ${grey[500]}`, height: '0px', flexGrow: 1, textAlign: 'right', mx: 1, mb: '7px'}}/>
            <Box>:&nbsp;</Box>
          </Box>
        </Grid>
        <Grid item xs={2}>
          {/* {item.status || item.value} */}
          <RHFTextField variant="standard" name={`value[${indexX}][${indexY}][${indexZ}]`}  />
        </Grid>

        {item.status && (<Grid item xs={1}>{item.value}</Grid>)}

        <Grid item xs={item.status?1:2}>{item.type}</Grid>

        {item.ref && <Grid item xs={3}>( {item.ref} )</Grid>}

        {item?.info && <InfoTable info={item?.info}/>}

      </Grid>
    </Grid>
  );
}

const InfoTable = ({info}: { info: ICTInfoTable }) =>
  <Grid item md={6} sm={12} sx={{mt:2}}>
    <Stack direction="column" justifyContent="center" alignItems="end">
      <Box>
        <Table>
          <TableBody>

            {info.title && <TableRow sx={{borderBottom:`2px dashed ${grey[500]}`}}><TableCell colSpan={info?.thead?.length} sx={{p:0}}><Typography variant="subtitle2">{info.title}</Typography></TableCell></TableRow>}

            {info?.thead &&<TableRow sx={{borderBottom:`2px dashed ${grey[500]}`}}>{info?.thead?.map((text, index) => <TableCell key={index} sx={{px:'2px',py:0}}>{text}</TableCell>)}</TableRow>}

            {info?.tbody?.map((row, index) => <InfoBody key={index} row={row}/>)}

          </TableBody>
        </Table>
      </Box>
    </Stack>
  </Grid>

const InfoBody = ({row}: { row: ICTTableRow }) =>
  <TableRow>
    {row.map((val,key)=><TableCell key={key} sx={{p:0}}>{val}</TableCell>)}
  </TableRow>


