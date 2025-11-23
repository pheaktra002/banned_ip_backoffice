/* eslint-disable react/prop-types */
import { useCallback } from 'react';
import { useSnackbar } from 'notistack';

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import { LoadingButton } from '@mui/lab';
import Collapse from '@mui/material/Collapse';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import {
  ListItemText,
} from '@mui/material';
import IconButton from '@mui/material/IconButton';

import { ReturnType, useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';

import { submitApi } from 'src/api/api-form';
import { ResponseData } from 'src/auth/types';

import Label from 'src/components/label';
import Iconify from 'src/components/iconify';

import { ListSubResultT, IsAbnormalStatus } from '../../request-result/types';

// ----------------------------------------------------------------------

type Props = {
  row: [string, ListSubResultT[]];
  handleReload: VoidFunction
  isRechecked: ReturnType;
};

// ----------------------------------------------------------------------

// Normal Range Display Component
const NormalRangeDisplay: React.FC<{ normalRange: string }> = ({ normalRange }) => {
  const parseNormalRange = () => {
    try {
      if (!normalRange || normalRange === '[]') return [];
      return JSON.parse(normalRange);
    } catch {
      return [];
    }
  };
  const range = parseNormalRange();

  const isNumericRange = range?.normalRangeLessThan !== undefined && range?.normalRangeUpperThan !== undefined;

  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
      {isNumericRange ? (
        <Box
          sx={{
            px: 1,
            py: 0.5,
            borderRadius: 1,
            bgcolor: 'primary.dark',
            color: 'primary.contrastText',
            fontSize: '0.75rem',
            display: 'inline-block',
            fontWeight: 'bold',
          }}
        >
          {range?.normalRangeDisplay ||
            `${range?.normalRangeLessThan} - ${range?.normalRangeUpperThan}`}
        </Box>
      ) : (
        <Box
          sx={{
            px: 1,
            py: 0.5,
            borderRadius: 1,
            bgcolor: 'grey.300',
            color: 'black',
            fontSize: '0.75rem',
            display: 'inline-block',
          }}
        >
          {range?.normalRangeDisplay || 'N/A'}
        </Box>
      )}
    </Box>
  );
};

// ----------------------------------------------------------------------

const calculateAbnormalStatus = (result: string, normalRange: string): IsAbnormalStatus => {
  if (!result || !normalRange) return IsAbnormalStatus.UNDEFINED;

  let parsedRange;
  try {
    parsedRange = JSON.parse(normalRange);
  } catch {
    return IsAbnormalStatus.UNDEFINED;
  }

  if (!parsedRange || typeof parsedRange !== 'object' || !parsedRange.normalRangeType) {
    return IsAbnormalStatus.UNDEFINED;
  }

  const resultValue = parseFloat(result) || 0;

  if (parsedRange.normalRangeType === 'Numeric') {
    const lower = parseFloat(parsedRange.normalRangeLessThan);
    const upper = parseFloat(parsedRange.normalRangeUpperThan);
    return resultValue >= lower && resultValue <= upper
      ? IsAbnormalStatus.NORMAL
      : IsAbnormalStatus.ABNORMAL;
  }

  if (parsedRange.normalRangeType === 'Conditional') {
    const conditionalValue = parseFloat(parsedRange.conditionalValue);
    switch (parsedRange.conditionalOperator) {
      case '<':
        return resultValue < conditionalValue ? IsAbnormalStatus.NORMAL : IsAbnormalStatus.ABNORMAL;
      case '>':
        return resultValue > conditionalValue ? IsAbnormalStatus.NORMAL : IsAbnormalStatus.ABNORMAL;
      case '<=':
        return resultValue <= conditionalValue
          ? IsAbnormalStatus.NORMAL
          : IsAbnormalStatus.ABNORMAL;
      case '>=':
        return resultValue >= conditionalValue
          ? IsAbnormalStatus.NORMAL
          : IsAbnormalStatus.ABNORMAL;
      case '=':
        return resultValue === conditionalValue
          ? IsAbnormalStatus.NORMAL
          : IsAbnormalStatus.ABNORMAL;
      default:
        return IsAbnormalStatus.UNDEFINED;
    }
  }

  return IsAbnormalStatus.UNDEFINED;
};

// ----------------------------------------------------------------------

// Result Row Component
const ResultRow: React.FC<{
  result: ListSubResultT;
  handleReload: VoidFunction;
  isRechecked: ReturnType;
}> = ({ result, handleReload, isRechecked }) => {

  const useBtnLoading = useBoolean();
  const { enqueueSnackbar } = useSnackbar();
  const statusAbnormal = calculateAbnormalStatus(result.result || '', result.normalRange ?? '');

  const handleReChecked = useCallback(async (id: string) => {
    let res;
    try {
      useBtnLoading.onTrue();
      res = await submitApi(`${endpoints.laboratory.requestResult.store}/${id}/recheck-test`, null);
      const { success, message } = res.data as ResponseData<any>;
      if (success) {
        enqueueSnackbar(message, { variant: 'success' });
        handleReload();
        isRechecked.onTrue()
      } else {
        enqueueSnackbar(message, { variant: 'warning' });
      }
    } catch (e) {
      const msg: string = ` "Handle rechecked got error: ${e}`;
      console.error(msg);
      enqueueSnackbar(msg, { variant: 'error' });
    } finally {
      useBtnLoading.onFalse();
    }
  }, [enqueueSnackbar, handleReload, isRechecked, useBtnLoading]);

  return (
    <TableRow>
      <TableCell sx={{ width: '17%' }}>{result.testName}</TableCell>
      <TableCell sx={{ width: '10%', textAlign: 'left' }}>
        <NormalRangeDisplay normalRange={result.normalRange ?? ''} />
      </TableCell>
      <TableCell sx={{ width: '10%' }}>{result.unit}</TableCell>
      <TableCell sx={{ width: '10%', textAlign: 'left' }}>{result.result}</TableCell>
      <TableCell sx={{ width: '10%', textAlign: 'center' }}>
        {statusAbnormal !== IsAbnormalStatus.UNDEFINED && (
          <Label
            variant="soft"
            color={
              (statusAbnormal === IsAbnormalStatus.NORMAL && 'success') ||
              (statusAbnormal === IsAbnormalStatus.ABNORMAL && 'error') ||
              'default'
            }
          >
            {statusAbnormal}
          </Label>
        )}
      </TableCell>
      <TableCell sx={{ width: '20%' }}>
        {result.resultComment}
      </TableCell>
      <TableCell sx={{ width: '15%', textAlign: 'center' }}>
        {result.specimenComment}
      </TableCell>
      <TableCell sx={{ width: '5%', textAlign: 'center' }}>
        <LoadingButton
          onClick={() => handleReChecked(result.id)}
          color="primary"
          autoFocus
          variant={result.isCompleted ? 'outlined' : 'contained'}
          startIcon={<Iconify icon='mdi:loop' />}
          loading={useBtnLoading.value}
          disabled={!result.isCompleted}
        >
          Recheck
        </LoadingButton>
      </TableCell>
    </TableRow>
  );
};

// ----------------------------------------------------------------------

export default function RequestResultForm({ row, handleReload, isRechecked }: Props) {

  const collapse = useBoolean(true);

  const renderPrimary = (
    <TableRow sx={{ bgcolor: 'background.neutral' }}>
      <TableCell
        colSpan={4}
        sx={{ fontWeight: 'bold' }}
      >
        <ListItemText
          sx={{
            textAlign: { xs: 'center', md: 'unset' }
          }}
          primary={row[0]}
          secondary={`Total list (${row[1].length})`}
          primaryTypographyProps={{
            typography: 'h6',
          }}
          secondaryTypographyProps={{
            color: 'inherit',
            component: 'span',
            typography: 'body2',
            sx: { opacity: 0.48 },
          }}
        />
      </TableCell>
      <TableCell colSpan={4} sx={{ bgcolor: collapse.value ? 'default' : 'inherit' }} align="right">
        <IconButton
          color={collapse.value ? 'inherit' : 'default'}
          onClick={collapse.onToggle}
          sx={{
            ...(collapse.value && {
              bgcolor: 'action.hover',
            }),
          }}
        >
          <Iconify icon="eva:arrow-ios-downward-fill" />
        </IconButton>
      </TableCell>
    </TableRow>
  );

  const renderSecondary = (
    <TableRow>
      <TableCell colSpan={8} sx={{ border: 'none' }}>
        <Collapse
          in={collapse.value}
          timeout="auto"
          unmountOnExit
          sx={{ bgcolor: 'background.neutral' }}
        >
          <Stack component={Paper}>
            <Table size="small" aria-label="purchases">
              <TableBody>
                {row[1].map((item) => (
                  <ResultRow
                    key={`result-${item.id}`}
                    result={item}
                    handleReload={handleReload}
                    isRechecked={isRechecked}
                  />
                ))}
              </TableBody>
            </Table>
          </Stack>
        </Collapse>
      </TableCell>
    </TableRow>
  );

  return (
    <>
      {renderPrimary}
      {renderSecondary}
    </>
  );
}

