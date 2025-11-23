import { useRef, useState, useEffect, useCallback } from 'react';

import { Box, Grid } from '@mui/material';

import LaboratoryFormCheckboxGroupList from './laboratory-form-checkbox-group-list';

interface TestData {
  testName: string;
  id: number;
}

interface FormattedTest {
  label: string;
  value: string;
  children: {
    label: string;
    value: string;
    checked: boolean;
    testData: TestData;
  }[];
}

export default function LaboratoryFormCheckboxVerticalList({
  verticalRow,
  verticalIndex,
  getCheckList,
}: {
  verticalRow: FormattedTest[];
  verticalIndex: number;
  getCheckList: (arr: any[]) => void;
}) {
  // Initialize checkList with pre-selected items
  const [checkList, setCheckList] = useState<any[]>(() =>
    verticalRow.map((section) =>
      section.children.filter((test) => test.checked).map((test) => test.testData.id)
    )
  );

  const isInitialized = useRef(false);

  // Store the parent's callback in a ref to avoid including it as a dependency.
  const getCheckListRef = useRef(getCheckList);
  useEffect(() => {
    getCheckListRef.current = getCheckList;
  }, [getCheckList]);

  // Handler for when child components update their selection
  const handleCheckList = useCallback((arr: number[], index: number) => {
    setCheckList((prevList) => {
      const newList = [...prevList];
      newList[index] = arr;
      return newList;
    });
  }, []);

  // Notify parent component when selections change
  useEffect(() => {
    // Skip the effect on first render
    if (!isInitialized.current) {
      isInitialized.current = true;
      return;
    }

    // Only call parent callback if we have any data to report
    if (checkList.some((list) => list && list.length > 0)) {
      getCheckListRef.current(checkList);
    }
  }, [checkList]);

  if (!verticalRow?.length) {
    return null;
  }

  return (
    <Box sx={{ width: '100%' }}>
      <Grid container direction="column" spacing={2}>
        {verticalRow.map((row, index) => (
          <Grid item key={`${verticalIndex}-${index}-${row.value}`}>
            <LaboratoryFormCheckboxGroupList
              getCheckList={(arr) => handleCheckList(arr.map(Number), index)}
              verticalIndex={verticalIndex}
              groupIndex={index}
              item={row}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
