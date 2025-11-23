import { useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import { Grid } from '@mui/material';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';

import { IMedicalTestTable } from '../../../../types/medical-test';

type prop = {
  item: IMedicalTestTable;
  verticalIndex: number;
  groupIndex: number;
  getCheckList: (list: string[]) => void;
};

export default function LaboratoryFormCheckboxGroupList({
  item,
  verticalIndex,
  groupIndex,
  getCheckList,
}: prop) {
  const [checkedValue, setCheckedValue] = useState<string[]>(
    item.children.map((row) => (row.checked === true ? row.value : ''))
  );
  const [checked, setChecked] = useState(
    item.children.map((row) => (row.checked !== undefined ? row.checked : false))
  );
  const [isCheckAll, setIsCheckAll] = useState(false);
  const [isIndeterminate, setIsIndeterminate] = useState(false);

  const handleChangeAll = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChecked(checked.map((row) => event.target.checked));
    setCheckedValue(item.children.map((row) => (event.target.checked ? row.value : '')));
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const itemsValue = [...checkedValue];
    itemsValue[index] = event.target.checked ? item.children[index].value : '';
    setCheckedValue(itemsValue);

    const items = [...checked];
    items[index] = event.target.checked;
    setChecked(items);
  };
  const children = (
    <Box sx={{ display: 'flex', flexDirection: 'column', ml: 3 }}>
      {item.children.map((row, index) => (
        <FormControlLabel
          key={index}
          label={row.label}
          control={<Checkbox checked={checked[index]} onChange={(e) => handleChange(e, index)} />}
        />
      ))}
    </Box>
  );

  useEffect(() => {
    checkTrue();
    checkIndeterminate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checked]);

  useEffect(() => {
    getCheckList(checkedValue);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkedValue]);

  const checkTrue = () => {
    checked.map((row, index) => setIsCheckAll(row));
  };
  const checkIndeterminate = () => {
    let check = false;
    let count = 0;
    checked.map((row, index) => {
      if (row) {
        check = row;
        count += 1;
      }
      return true;
    });
    setIsIndeterminate(count !== checked.length && check);
  };

  return (
    <Grid item xs={12}>
          <FormControlLabel
        label={item.label}
        sx={{ '& .MuiTypography-root': { fontWeight: '700', textDecoration: 'underline' } }}
            control={
              <Checkbox
            checked={isCheckAll}
            indeterminate={isIndeterminate}
            onChange={handleChangeAll}
              />
            }
          />
      {children}
    </Grid>
  );
}
