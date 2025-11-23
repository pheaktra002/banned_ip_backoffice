import * as Yup from 'yup';
import { useParams } from 'react-router';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useMemo, useState, useEffect, useCallback } from 'react';

// MUI
import { Grid, Paper, useTheme, useMediaQuery } from '@mui/material';

// Utils
import { endpoints } from 'src/utils/axios';

// API
import { submitApi } from 'src/api/api-form';
import { useGetSWR } from 'src/api/treatment';

// Components
import FormProvider from 'src/components/hook-form';
import FormAction from 'src/components/customize/form-action';

import { IFormSubmit } from 'src/types/form-submit';

import LaboratoryFormCheckboxVerticalList from '../components/laboratory-form-checkbox-vertical-list';

// Types=

// Interfaces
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

export default function LaboratoryForm({ currentEvent, onDone, onClose, onError }: IFormSubmit) {
  // Form validation schema
  const EventSchema = Yup.object().shape({});

  // Hooks
  const theme = useTheme();
  const { id } = useParams();
  const requestMainId = id || currentEvent?.id;

  // State
  const [checkList, setCheckList] = useState<any[]>([]);

  // Data fetching
  const url = endpoints.laboratory.test.form;
  const { data: labFormResponse } = useGetSWR(url);
  const labFormList = labFormResponse?.data;

  // Responsive breakpoints
  const isXs = useMediaQuery(theme.breakpoints.down('sm'));
  const isSm = useMediaQuery(theme.breakpoints.between('sm', 'md'));

  // Parse selected test IDs from currentEvent
  const selectedTestIds = useMemo(() => {
    if (!currentEvent?.allTestIds) return [];
    try {
      return JSON.parse(currentEvent.allTestIds);
    } catch (e) {
      console.error('Error parsing allTestIds:', e);
      return [];
    }
  }, [currentEvent?.allTestIds]);

  console.log('laboratory form selected ids', selectedTestIds);

  // Format lab tests with checked state
  const formattedLabTests = useMemo((): FormattedTest[] => {
    if (!labFormList) return [];
    return Object.keys(labFormList).map((section) => ({
      label: section,
      value: section,
      children: labFormList[section].map((test: TestData) => ({
        label: test.testName,
        value: test.id.toString(),
        checked: selectedTestIds.includes(test.id),
        testData: test,
      })),
    }));
  }, [labFormList, selectedTestIds]);

  // Calculate columns based on screen size
  const columnsCount = useMemo((): number => {
    if (isXs) return 1;
    if (isSm) return 2;
    return 4; // md and above
  }, [isXs, isSm]);

  // Distribute sections across columns
  const distributeColumns = useMemo((): FormattedTest[][] => {
    if (!formattedLabTests.length) return [];

    // Sort sections by number of items for better distribution
    const sortedSections = [...formattedLabTests].sort(
      (a, b) => b.children.length - a.children.length
    );

    // Create empty columns
    const columns: FormattedTest[][] = Array(columnsCount)
      .fill(null)
      .map(() => []);

    // Distribute sections using greedy approach
    sortedSections.forEach((section) => {
      // Find column with least items
      const columnHeights = columns.map((col, i) => ({
        count: col?.reduce((sum, sec) => sum + sec.children.length, 0),
        index: i,
      }));

      const minColumn = columnHeights.sort((a, b) => a.count - b.count)[0];
      columns[minColumn.index].push(section);
    });

    return columns;
  }, [formattedLabTests, columnsCount]);

  // Setup form
  const methods = useForm({
    resolver: yupResolver(EventSchema),
    defaultValues: currentEvent,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  // Initialize checkList with pre-selected tests
  useEffect(() => {
    if (distributeColumns.length > 0) {
      const initialCheckList = distributeColumns.map((column) =>
        column.map((section) =>
          section.children.filter((test) => test.checked).map((test) => test.testData.id)
        )
      );
      setCheckList(initialCheckList);
    }
  }, [distributeColumns]);

  // Handle checkbox state updates
  const handleArray = useCallback((arr: number[][], verticalIndex: number) => {
    if (arr && arr.length) {
      setCheckList((prev) => {
        const copy = [...prev];
        copy[verticalIndex] = arr;
        return copy;
      });
    }
  }, []);

  // Form submission handler
  const onSubmit = handleSubmit(async () => {
    let count = 0;
    const testSubject: any[] = [];

    // Flatten nested checkList into single array of selected test IDs
    checkList.forEach((row: any) => {
      if (row?.length) {
        row.forEach((subRow: any) => {
          if (subRow?.length) {
            subRow.forEach((childRow: any) => {
              if (childRow) {
                testSubject[count] = childRow;
                count += 1;
              }
            });
          }
        });
      }
    });

    console.log('request id', requestMainId);
    console.log('Selected tests:', testSubject);

    const postData = { requestId: requestMainId, labTestIds: testSubject };

    try {
      const requestDetailUrl = endpoints.laboratory.requestDetail.store;
      const res = await submitApi(requestDetailUrl, postData);
      console.log('laboratory form', res);

      if (onDone) {
        onDone();
      }
    } catch (error) {
      console.error(error);
      if (onError) {
        onError(error);
      }
    }
  });

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <FormAction onClose={onClose} isSubmitting={isSubmitting} hiddenBtnCancel={false}>
        <Grid container spacing={2}>
          {distributeColumns.map((column, columnIndex) => (
            <Grid
              item
              xs={12}
              sm={isSm ? 6 : 12}
              md={3}
              key={columnIndex}
              sx={{
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <Paper
                variant="outlined"
                sx={{
                  p: 2,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <LaboratoryFormCheckboxVerticalList
                  getCheckList={(arr) => handleArray(arr, columnIndex)}
                  verticalIndex={columnIndex}
                  verticalRow={column}
                />
              </Paper>
            </Grid>
          ))}
        </Grid>
      </FormAction>
    </FormProvider>
  );
}
