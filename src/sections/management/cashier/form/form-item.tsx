import React, {useState, useEffect} from "react";
import {useFieldArray, useFormContext} from "react-hook-form";

import Table from "@mui/material/Table";
import {IconButton} from "@mui/material";
import Tooltip from "@mui/material/Tooltip";
import TableRow from "@mui/material/TableRow";
import TableHead from "@mui/material/TableHead";
import TableCell from "@mui/material/TableCell";
import TableBody from "@mui/material/TableBody";

import {RHFTextField, RHFAutocomplete} from 'src/components/hook-form';

import {_general} from "../../../../_mock";
import Iconify from "../../../../components/iconify";
import CusTitle from "../../../../components/customize/cus-title";
import {toFix2, toFloat} from "../../../../constants/constant-function";


export default function FormItem({getGrandTotal}: { getGrandTotal: ({riel, usd}: { riel: number, usd: number }) => void }) {

  const [checkChange, setCheckChange] = useState(false);


  const {control, setValue, getValues} = useFormContext();
  const {fields, remove, prepend,} = useFieldArray({
    control,
    name: 'invoiceItem'
  })
  const addRow = () => {
    prepend({item: "", qty: 1, priceRiel: 8000, priceUsd: 2, totalRiel: '0', totalUsd: '0.00', discount: 0})
  }


  const getTotal = () => {
    const total = {riel: 0, usd: 0};
    fields.map((row, index) => {
      const riel = findTotal({index, cur: 'Riel'})
      const usd = findTotal({index, cur: 'Usd'})
      total.riel += riel
      total.usd += usd
      return true
    })
    getGrandTotal(total)
  }

  const findTotal = ({index, cur}: { index: number, cur: string }) => {
    const fName = `invoiceItem.${index}`;
    const qty = toFloat(getValues(`${fName}.qty`));
    const price = toFloat(getValues(`${fName}.price${cur}`));
    const discount = toFloat(getValues(`${fName}.discount`));
    const total = qty * price;
    const gTotal = total - ((total * discount) / 100)

    setValue(`${fName}.total${cur}`, (cur === 'Usd' ? toFix2(gTotal) : gTotal));

    return gTotal
  }

  useEffect(() => {
    getTotal()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkChange])

  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>#</TableCell>
          <TableCell sx={{minWidth: '200px'}}>Items</TableCell>
          <TableCell>...</TableCell>
          <TableCell style={{width: '120px'}}>QTY</TableCell>
          <TableCell>Price ៛</TableCell>
          <TableCell>Price $</TableCell>
          <TableCell sx={{width: '120px'}}>Discount %</TableCell>
          <TableCell sx={{width: '160px'}}>Total ៛</TableCell>
          <TableCell sx={{width: '160px'}}>Total $</TableCell>
          <TableCell><IconButton onClick={addRow}><Iconify icon="ic:round-plus"/></IconButton></TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {fields?.map((row: any, index: number) => (
          <TableRow key={row.id}>
            <TableCell>{fields.length - index}</TableCell>
            <TableCell>
              <RHFAutocomplete name={`invoiceItem.${index}.itemId`} options={_general} placeholder="Select Item ..."/>
            </TableCell>
            <TableCell>
              <Tooltip title={
                <CusTitle title="Usage" subtitle={<><p>1. 3time / day</p><p>2. 1 capsule/once</p><p>3. After have food 30mn</p></>}/>
              } arrow placement="right"><IconButton><Iconify icon="iconamoon:information-circle-duotone"/></IconButton></Tooltip>
            </TableCell>
            <TableCell>
              <RHFTextField type='number' name={`invoiceItem.${index}.qty`} onChange={(e) => {
                setValue(`invoiceItem.${index}.qty`, e.target.value);
                setCheckChange(!checkChange)
              }}/>
            </TableCell>
            <TableCell>
              {row?.priceRiel}
            </TableCell>
            <TableCell>
              {toFix2(row?.priceUsd || 0)}
            </TableCell>
            <TableCell>
              <RHFTextField type='number' name={`invoiceItem.${index}.discount`} onChange={(e) => {
                setValue(`invoiceItem.${index}.discount`, e.target.value);
                setCheckChange(!checkChange)
              }}/>
            </TableCell>
            <TableCell>
              <RHFTextField type='number' name={`invoiceItem.${index}.totalRiel`} disabled/>
            </TableCell>
            <TableCell>
              <RHFTextField type='number' name={`invoiceItem.${index}.totalUsd`} disabled/>
            </TableCell>
            <TableCell>
              <IconButton onClick={() => {
                remove(index);
                setCheckChange(!checkChange)
              }} color="error"><Iconify icon="iconamoon:sign-times-light"/></IconButton>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
