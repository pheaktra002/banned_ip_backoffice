/* eslint-disable react/prop-types */
import { useMemo, useEffect } from 'react';
import { useWatch, Controller, useFormContext } from 'react-hook-form';

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import Collapse from '@mui/material/Collapse';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import {
  Select,
  MenuItem,
  TextField,
  FormControl,
  ListItemText,
  FormHelperText,
} from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import Label from 'src/components/label';
import Iconify from 'src/components/iconify';

import { isCalculatedField } from '../hooks/use-cbc-calculations';
import { ResultOption, ListSubResultT, ResultDataType, IsAbnormalStatus } from '../types';

// ----------------------------------------------------------------------

type Props = {
  row: [string, ListSubResultT[]];
  control: any;
  errors: any;
  allRows?: [string, ListSubResultT[]][];
};

// Normal Range Display Component Props
interface NormalRangeDisplayProps {
  normalRange: string;
}

// Result Row Component Props
interface ResultRowProps {
  result: ListSubResultT;
  control: any;
  errors: any;
  allResults: [string, ListSubResultT[]][];
}

const NumericTyps = {
  onlyInt: '0',
  FloatOnly2Digits: '2',
  defaultType: null
}

// ----------------------------------------------------------------------

// Normal Range Display Component
const NormalRangeDisplay: React.FC<NormalRangeDisplayProps> = ({ normalRange }) => {
  const parseNormalRange = () => {
    try {
      if (!normalRange || normalRange === '[]') return [];
      return JSON.parse(normalRange);
    } catch {
      return [];
    }
  };
  const range = parseNormalRange();

  const isNumericRange =
    range?.normalRangeLessThan !== undefined && range?.normalRangeUpperThan !== undefined;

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

// PropTypes removed - using TypeScript interfaces instead

// ----------------------------------------------------------------------

const calculateAbnormalStatus = (result: string, normalRange: string): IsAbnormalStatus => {
  if (!result || !normalRange) return IsAbnormalStatus.UNDEFINED;

  let parsedRange;
  try {
    parsedRange = JSON.parse(normalRange);
  } catch {
    return IsAbnormalStatus.UNDEFINED;
  }

  if (!parsedRange || !parsedRange.normalRangeType) {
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
const ResultRow: React.FC<ResultRowProps> = ({ result, control, errors, allResults }) => {

  const fieldName = `${result.id}.result`;
  const fieldIsAbnormal = `${result.id}.isAbnormal`;
  const requestId = `${result.id}.requestId`;
  const { setValue } = useFormContext();
  const resultValue = useWatch({ control, name: fieldName });
  const statusAbnormal = calculateAbnormalStatus(resultValue, result.normalRange ?? '');

  // Check if this field is calculated (read-only for calculated fields)
  const isFieldCalculated = useMemo(() => {
    const calculated = isCalculatedField(result.testName || '');
    console.log(`Field ${result.testName} is calculated:`, calculated);
    return calculated;
  }, [result.testName]);

  useEffect(() => {
    if (result.requestId) {
      setValue(`${requestId}`, result.requestId);
    }
  }, [fieldName, requestId, result.requestId, result.result, setValue]);

  useEffect(() => {
    if (statusAbnormal === IsAbnormalStatus.ABNORMAL) {
      setValue(`${fieldIsAbnormal}`, true);
    } else {
      setValue(`${fieldIsAbnormal}`, false);
    }
  }, [fieldIsAbnormal, setValue, statusAbnormal]);

  const getResultDataType = (): ResultDataType => {
    switch (result?.resultDataType) {
      case '0':
        return ResultDataType.NUMERIC;
      case '2':
        return ResultDataType.SELECT_RESULT_SET;
      default:
        return ResultDataType.TEXT;
    }
  };

  const resultSet = useMemo(() => {
    try {
      return result?.resultSet && result.resultSet !== '[]' ? JSON.parse(result.resultSet) : [];
    } catch {
      return [];
    }
  }, [result]);

  const resultCommentSet = useMemo(() => {
    try {
      return result?.resultCommentSet && result.resultCommentSet !== '[]' ? JSON.parse(result.resultCommentSet) : [];
    } catch {
      return [];
    }
  }, [result]);

  const specimenCommentSet = useMemo(() => {
    try {
      return result?.specimenCommentSet && result.specimenCommentSet !== '[]' ? JSON.parse(result.specimenCommentSet) : [];
    } catch {
      return [];
    }
  }, [result]);

  const renderInputByType = () => {
    const dataType = getResultDataType();
    const error = errors?.[result?.id]?.result;

    // For calculated fields, show as read-only
    if (isFieldCalculated) {
      return (
        <Controller
          name={fieldName}
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              type="text"
              fullWidth
              variant="outlined"
              size="small"
              label="Auto-calculated"
              value={field.value || ""}
              InputProps={{
                readOnly: true,
                style: { backgroundColor: '#f5f5f5' }
              }}
            />
          )}
        />
      );
    }

    switch (dataType) {
      case ResultDataType.NUMERIC:
        switch (result?.precision) {
          case NumericTyps.onlyInt:
            return (
              <Controller
                name={fieldName}
                control={control}
                rules={{
                  pattern: {
                    value: /^-?\d+$/, // Allows negative integers
                    message: "Only integers are allowed",
                  },
                }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    type="text"
                    fullWidth
                    variant="outlined"
                    size="small"
                    label="Only integer"
                    error={!!error}
                    helperText={error?.message}
                    value={field.value || ""}
                    onChange={(e) => {
                      const val = e.target.value.replace(/[^0-9-]/g, ""); // Allow numbers and minus
                      if (val !== "-" && !/^(-?\d+)?$/.test(val)) return; // Prevent invalid input
                      field.onChange(val);
                    }}
                  />
                )}
              />
            );

          case NumericTyps.FloatOnly2Digits:
            return (
              <Controller
                name={fieldName}
                control={control}
                rules={{
                  pattern: {
                    value: /^-?\d+(\.\d{0,2})?$/, // Allows negative float with up to 2 decimal places
                    message: "Only up to 2 decimal places allowed",
                  },
                }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    type="text"
                    fullWidth
                    variant="outlined"
                    size="small"
                    label="Only float (2 decimal places)"
                    error={!!error}
                    helperText={error?.message}
                    value={field.value || ""}
                    onChange={(e) => {
                      const val = e.target.value.replace(/[^0-9.-]/g, ""); // Allow numbers, minus, and dot
                      if ((val.match(/\./g) || []).length > 1) return; // Prevent multiple dots
                      if ((val.match(/-/g) || []).length > 1) return; // Prevent multiple minus signs
                      if (val !== "-" && !/^-?\d*(\.\d{0,2})?$/.test(val)) return; // Prevent invalid input
                      field.onChange(val);
                    }}
                  />
                )}
              />
            );

          default:
            return (
              <Controller
                name={fieldName}
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    type="number"
                    fullWidth
                    variant="outlined"
                    size="small"
                    label="Default numeric input"
                    error={!!error}
                    helperText={error?.message}
                    value={field.value || ""}
                  />
                )}
              />
            );
        }

      case ResultDataType.SELECT_RESULT_SET:
        return (
          <Controller
            name={fieldName}
            control={control}
            render={({ field }) => (
              <FormControl fullWidth size="small" error={!!error}>
                <Select {...field} value={field.value || ""}>
                  {resultSet.map((option: ResultOption) => (
                    <MenuItem key={option.resultCode} value={option.result}>
                      {option.result}
                    </MenuItem>
                  ))}
                </Select>
                {error && <FormHelperText>{error.message}</FormHelperText>}
              </FormControl>
            )}
          />
        );

      case ResultDataType.TEXT:
      default:
        return (
          <Controller
            name={fieldName}
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                multiline
                rows={2}
                fullWidth
                variant="outlined"
                size="small"
                error={!!error}
                helperText={error?.message}
                value={field.value || ""}
              />
            )}
          />
        );
    }
  };

  return (
    <TableRow>
      <TableCell sx={{ width: '20%' }}>{result.testName}</TableCell>
      <TableCell sx={{ width: '10%' }}>
        <NormalRangeDisplay normalRange={result.normalRange ?? ''} />
      </TableCell>
      <TableCell sx={{ width: '10%' }}>{result.unit}</TableCell>
      <TableCell sx={{ width: '15%' }}>{result.isCompleted ? result.result : renderInputByType()}</TableCell>
      <TableCell sx={{ width: '10%' }}>
        {statusAbnormal !== IsAbnormalStatus.UNDEFINED && (
          <Controller
            name={fieldIsAbnormal}
            control={control}
            render={({ field }) => (
              <Label
                {...field}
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
          />
        )}
      </TableCell>
      <TableCell sx={{ width: '15%' }}>
        {
          result.isCompleted
            ?
            result.rerunComment
            :
            <Controller
              name={`${result.id}.resultComment`}
              control={control}
              render={({ field }) => (
                <FormControl fullWidth size="small" error={!!errors[result?.id]?.resultComment}>
                  <Select
                    {...field}
                    value={field.value || ""}
                    displayEmpty
                    renderValue={(selected) => selected || "Add comment"}
                    MenuProps={{
                      PaperProps: {
                        style: {
                          minWidth: 200,
                          maxHeight: 300,
                        },
                      },
                    }}
                  >
                    {resultCommentSet.map((comment: { result: string; resultCode: string }) => (
                      <MenuItem key={comment.resultCode} value={comment.result}>
                        {comment.result}
                      </MenuItem>
                    ))}
                  </Select>
                  {errors[result?.id]?.resultComment && (
                    <FormHelperText>{errors[result?.id]?.resultComment?.message}</FormHelperText>
                  )}
                </FormControl>
              )}
            />
        }
      </TableCell>
      <TableCell sx={{ width: '15%' }}>
        {
          result.isCompleted
            ?
            result.rerunComment
            :
            <Controller
              name={`${result.id}.specimenComment`}
              control={control}
              render={({ field }) => (
                <FormControl fullWidth size="small" error={!!errors[result?.id]?.specimenComment}>
                  <Select
                    {...field}
                    value={field.value || ''}
                    displayEmpty
                    renderValue={(selected) => selected || 'Add comment'}
                  >
                    {specimenCommentSet.map((comment: { result: string; resultCode: string }) => (
                      <MenuItem key={comment.resultCode} value={comment.result}>
                        {comment.result}
                      </MenuItem>
                    ))}
                  </Select>
                  {errors[result?.id]?.specimenComment && (
                    <FormHelperText>{errors[result?.id]?.specimenComment?.message}</FormHelperText>
                  )}
                </FormControl>
              )}
            />
        }
      </TableCell>
    </TableRow>
  );
};

// ----------------------------------------------------------------------

export default function RequestResultForm({ row, control, errors, allRows }: Props) {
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
      <TableCell colSpan={3} align="right">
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
      <TableCell colSpan={12} sx={{ p: 0, border: 'none' }}>
        <Collapse
          in={collapse.value}
          timeout="auto"
          unmountOnExit
          sx={{ bgcolor: 'background.paper' }}
        >
          <Stack component={Paper} sx={{ m: 1.5 }}>
            <Table>
              <TableBody>
                {row[1].map((item) => (
                  <ResultRow
                    key={`result-${item.id}`}
                    result={item}
                    control={control}
                    errors={errors}
                    allResults={allRows || [row]}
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
