import * as Yup from 'yup';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { Typography } from '@mui/material';

import { useMainValueList } from 'src/hooks/use-main-value-list';

import { endpoints } from 'src/utils/axios';

import { useGetSWR } from 'src/api/treatment';
import { useLookup } from 'src/api/lookup/use-lookup';
import { submitApi, handleUpdate } from 'src/api/api-form';

import FormAction from 'src/components/customize/form-action';
import FormProvider from 'src/components/hook-form/form-provider';
import InputList, { inputListType } from 'src/components/customize/input-list';

import ResultSetField from './reseult-set-field';
import SampleSelectionField from './sample-selection-field';
import MaterialSelectionField from './material-selection-field';

const EventSchema = Yup.object().shape({
  testName: Yup.string().required('Test name is required'),
  testGroup: Yup.string().required('Test group is required'),
  testSection: Yup.string().required('Test section is required'),
  testType: Yup.string().required('Test type is required'),
  resultDataType: Yup.string().required('Result data type is required'),
  realCost: Yup.number().required('Cost Price is required'),
  retailCost: Yup.number().required('Sale Price is required'),
  sampleSource: Yup.string().required('Sample source is required'),
  sampleType: Yup.string().required('Sample type is required'),
  material: Yup.string().required('Material is required'),
  resultSet: Yup.string().when('resultDataType', {
    is: (val: string) => val === 'SELECTION',
    then: (schema) => schema.required('Result set is required for Selection type'),
    otherwise: (schema) => schema.notRequired(),
  }),
});

interface LaboratoryTestFormProps {
  currentData: any;
  isEdit: boolean;
  onClose: () => void;
  onSubmitSuccess: (testId: string) => void;
}

const LaboratoryTestForm = ({
  currentData,
  isEdit,
  onClose,
  onSubmitSuccess,
}: LaboratoryTestFormProps) => {
  const defaultValues = {
    ...(currentData || {}),
    resultDataType: currentData?.resultDataType || '',
    sampleSource: currentData?.sampleSource || '[]',
    sampleType: currentData?.sampleType || '[]',
    material: currentData?.material || '[]',
  };

  const methods = useForm({
    resolver: yupResolver(EventSchema),
    defaultValues,
    mode: 'onChange',
  });

  const { data: lookupItem } = useLookup(`${endpoints.laboratory.item.lookup}`);
  const listMedicine = Array.isArray(lookupItem?.data) ? lookupItem.data : [];
  const unitList = useMainValueList('Unit', { valueKey: 'nameEn', labelKey: 'nameEn' });

  const { data: testParentResponse } = useGetSWR(endpoints.laboratory.test.parent);
  const testParent = (testParentResponse?.data || []).map((item: any) => ({
    value: `${item.id}|${item.testName}`,
    label: item.testName,
  }));

  const labGroupList = useMainValueList('Test Group', { valueKey: 'nameEn', labelKey: 'nameEn' });
  const labSectionList = useMainValueList('Test Section', { valueKey: 'nameEn', labelKey: 'nameEn' });
  const labTypeList = useMainValueList('Test Type', { valueKey: 'nameEn', labelKey: 'nameEn' });

  // Add result data type options
  const resultDataTypeOptions = [
    { value: 'NUMERIC', label: 'Numeric' },
    { value: 'TEXT', label: 'Text' },
    { value: 'SELECTION', label: 'Selection' },
  ];

  const formInputs: inputListType[] = [
    { name: 'testName', label: 'Test Name', type: 'text', required: true, width: { sm: 6 } },
    // { name: 'testCode', label: 'Test Code', type: 'text', required: true, width: { sm: 6 } },
    {
      name: 'testNameAbbr',
      label: 'Test Name Abbreviation',
      type: 'text',
      required: false,
      width: { sm: 6 },
    },
    {
      name: 'testType',
      label: 'Test Type',
      required: true,
      type: 'select',
      options: labTypeList,
      width: { sm: 4 },
    },
    {
      name: 'testGroup',
      label: 'Test Group',
      type: 'select',
      required: true,
      options: labGroupList,
      width: { sm: 4 },
    },
    {
      name: 'testSection',
      label: 'Test Section',
      type: 'select',
      required: true,
      options: labSectionList,
      width: { sm: 4 },
    },
    { name: 'unit', label: 'Unit', type: 'select', required: false, options: unitList, width: { sm: 6 } },
    {
      name: 'parentId',
      label: 'Parent',
      type: 'select',
      required: false,
      options: testParent,
      width: { sm: 6 },
    },
    // {
    //   name: 'isHasSub',
    //   label: 'Has Sub Tests',
    //   type: 'select',
    //   required: false,
    //   options: [
    //     { value: 'true', label: 'Yes' },
    //     { value: 'false', label: 'No' },
    //   ],
    //   width: { sm: 6 },
    // },
    // {
    //   name: 'isSub',
    //   label: 'Is Sub Test',
    //   type: 'select',
    //   required: false,
    //   options: [
    //     { value: 'true', label: 'Yes' },
    //     { value: 'false', label: 'No' },
    //   ],
    //   width: { sm: 6 },
    // },
    {
      name: 'isConfidential',
      label: 'Confidential',
      type: 'select',
      required: false,
      options: [
        { value: 'true', label: 'Yes' },
        { value: 'false', label: 'No' },
      ],
      width: { sm: 6 },
    },
    {
      name: 'resultDataType',
      label: 'Result Data Type',
      type: 'select',
      required: true,
      options: resultDataTypeOptions,
      width: { sm: 6 },
    },
    { name: 'realCost', label: 'Cost Price', type: 'number', required: true, width: { sm: 6 } },
    { name: 'retailCost', label: 'Sale Price', type: 'number', required: true, width: { sm: 6 } },
  ];

  const {
    handleSubmit,
    formState: { isSubmitting, errors },
    setValue,
    watch,
    trigger,
  } = methods;

  // Watch for data type changes to conditionally show result set
  const resultDataType = watch('resultDataType');

  // Handle field changes
  const handleResultSetChange = (resultSetValue: any) => {
    setValue('resultSet', resultSetValue, { shouldValidate: true });
  };

  const handleSampleSourceChange = (sampleSourceValue: any) => {
    setValue('sampleSource', sampleSourceValue, { shouldValidate: true });
  };

  const handleSampleTypeChange = (sampleTypeValue: any) => {
    setValue('sampleType', sampleTypeValue, { shouldValidate: true });
  };

  const handleMaterialChange = (materialValue: any) => {
    setValue('material', materialValue, { shouldValidate: true });
  };

  // Effect to trigger validation when resultDataType changes
  useEffect(() => {
    if (resultDataType) {
      trigger('resultSet');
    }
  }, [resultDataType, trigger]);

  const onSubmit = handleSubmit(async (formData: any) => {
    try {
      const payload = { ...formData };

      // Handle the parentId field to extract parentId and parentName
      if (payload.parentId) {
        const [parentId, parentName] = payload.parentId.split('|');
        payload.parentId = parentId;
        payload.parentName = parentName;
      }

      // Convert boolean strings to actual boolean values
      ['isHasSub', 'isSub', 'isConfidential'].forEach((key) => {
        if (payload[key] !== undefined) {
          payload[key] = payload[key] === 'true';
        }
      });

      const endpoint = isEdit
        ? `${endpoints.laboratory.test.update}/${currentData.id}`
        : endpoints.laboratory.test.store;

      let res;

      if (isEdit) {
        res = await handleUpdate(endpoint, payload);
      } else {
        res = await submitApi(endpoint, payload);
      }

      const testId = res?.data?.data?.id;

      if (testId) {
        onSubmitSuccess(testId);
      }
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : String(error));
    }
  });

  // Set default values when editing
  useEffect(() => {
    if (currentData && currentData.parentId && currentData.parentName) {
      setValue('parentId', `${currentData.parentId}|${currentData.parentName}`);
    }

    // Convert boolean values to string for select inputs
    ['isHasSub', 'isSub', 'isConfidential'].forEach((key) => {
      if (currentData && currentData[key] !== undefined) {
        setValue(key, String(currentData[key]));
      }
    });
  }, [currentData, setValue]);

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <FormAction onClose={onClose} isSubmitting={isSubmitting}>
        <InputList sx={{ mb: 1 }} setValue={setValue} list={formInputs} />

        {/* Material Selection Field */}
        <MaterialSelectionField
          value={watch('material')}
          onChange={handleMaterialChange}
          medicineList={listMedicine}
        />
        {errors.material && (
          <Typography color="error" variant="caption" sx={{ pl: 2, mt: -2 }}>
            {typeof errors.material?.message === 'string' && errors.material.message}
          </Typography>
        )}

        {/* Sample Source and Sample Type fields */}
        <SampleSelectionField
          value={watch('sampleSource')}
          onChange={handleSampleSourceChange}
          title="Sample Source"
        />
        {errors.sampleSource && (
          <Typography color="error" variant="caption" sx={{ pl: 2, mt: -2 }}>
            {typeof errors.sampleSource?.message === 'string' && errors.sampleSource.message}
          </Typography>
        )}

        <SampleSelectionField
          value={watch('sampleType')}
          onChange={handleSampleTypeChange}
          title="Sample Type"
        />
        {errors.sampleType && (
          <Typography color="error" variant="caption" sx={{ pl: 2, mt: -2 }}>
            {typeof errors.sampleType?.message === 'string' && errors.sampleType.message}
          </Typography>
        )}

        {/* Result Set field for SELECTION type */}
        {resultDataType === 'SELECTION' && (
          <>
            <ResultSetField value={watch('resultSet')} onChange={handleResultSetChange} />
            {errors.resultSet && (
              <Typography color="error" variant="caption" sx={{ pl: 2, mt: -2 }}>
                {typeof errors.resultSet?.message === 'string' && errors.resultSet.message}
              </Typography>
            )}
          </>
        )}
      </FormAction>
    </FormProvider>
  );
};

export default LaboratoryTestForm;
