import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { useMemo, useCallback } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';

import { useMainValueList } from 'src/hooks/use-main-value-list';

import { endpoints } from 'src/utils/axios';

import { ResponseData } from 'src/auth/types';
import { useLookup } from 'src/api/lookup/use-lookup';
import { submitApi, handleUpdate } from 'src/api/api-form';

import { useSnackbar } from 'src/components/snackbar';

import { LaboratoryRequestFields } from 'src/sections/laboratory/request-test/types';

export type LookupOption = {
  value: string;
  label: string;
};

type UseRequestFormProps = {
  currentEvent: any;
  onDone: (message: string, id?: string | number) => void;
  onError?: (message: string) => void;
  formUrl: string;
};

export const useRequestForm = ({
  currentEvent,
  onDone,
  onError,
  formUrl
}: UseRequestFormProps) => {
  const { enqueueSnackbar } = useSnackbar();
  // Fetch lookup data
  const { data: lookupDoctor } = useLookup(`${endpoints.doctor.lookup}`);
  const { data: lookupHospital } = useLookup(`${endpoints.hospital.lookup}`);

  // Fetch option lists
  const priorityList = useMainValueList('Priority', { valueKey: 'nameEn', labelKey: 'nameEn' });
  const locationList = useMainValueList('Location', { valueKey: 'nameEn', labelKey: 'nameEn' });
  // const requestTypeList = useMainValueList('RequestType', {
  //   valueKey: 'nameEn',
  //   labelKey: 'nameEn',
  // });

  // Transform doctor data
  const listDoctor: LookupOption[] = useMemo(
    () =>
      Array.isArray(lookupDoctor?.data)
        ? lookupDoctor.data.map((doctor) => ({
          value: doctor.id.toString(),
          label: doctor.name,
        }))
        : [],
    [lookupDoctor]
  );

  // Transform hospital data
  const listHospital: LookupOption[] = useMemo(
    () =>
      Array.isArray(lookupHospital?.data)
        ? lookupHospital.data.map((hospital) => ({
          value: hospital.id.toString(),
          label: hospital.name,
        }))
        : [],
    [lookupHospital]
  );

  // Create validation schema
  const EventSchema = Yup.object().shape({
    // Conditional required based on isExternalPatient
    isExternalPatient: Yup.boolean(),
    patientId: Yup.string().when('isExternalPatient', {
      is: false,
      then: (schema) => schema.required('Patient selection is required'),
      otherwise: (schema) => schema.notRequired(),
    }),
    patientName: Yup.string().when('isExternalPatient', {
      is: false,
      then: (schema) => schema.required('Patient name is required'),
      otherwise: (schema) => schema.notRequired(),
    }),
    patientCode: Yup.string().when('isExternalPatient', {
      is: false,
      then: (schema) => schema.required('Patient code is required'),
      otherwise: (schema) => schema.notRequired(),
    }),
    externalPatientName: Yup.string().when('isExternalPatient', {
      is: true,
      then: (schema) => schema.required('External patient name is required'),
      otherwise: (schema) => schema.notRequired(),
    }),
    externalPatientGender: Yup.string().when('isExternalPatient', {
      is: true,
      then: (schema) => schema.required('Gender is required'),
      otherwise: (schema) => schema.notRequired(),
    }),
    externalPatientDob: Yup.string().when('isExternalPatient', {
      is: true,
      then: (schema) => schema.required('Date of birth is required'),
      otherwise: (schema) => schema.notRequired(),
    }),
    requestDate: Yup.date().required('Request Date is required'),
    requestDoc: Yup.string().required('Doctor is required'),
    // requestType: Yup.string().required('Request type is required.'),
    hospitalId: Yup.string().required('Hospital is required'),
  });

  // Initial default values for the form
  const defaultValues = useMemo(
    () => ({
      isExternalPatient: false,
      patientId: currentEvent?.patientId || '',
      patientName: currentEvent?.patientName || '',
      patientCode: currentEvent?.patientCode || '',
      requestDate: currentEvent?.requestDate || null,
      priority: currentEvent?.priority || '',
      requestDoc: currentEvent?.requestDoc || '',
      requestDocName: currentEvent?.requestDocName || '',
      locationRequest: currentEvent?.locationRequest || '',
      // requestType: currentEvent?.requestType || '',
      hospitalId: currentEvent?.hospitalId || '',
      hospitalName: currentEvent?.hospitalName || '',
      allTestRequested: currentEvent?.allTestRequested || '',
      receivedDate: currentEvent?.receivedDate || null,
      receivedBy: currentEvent?.receivedBy || '',
      visitId: currentEvent?.visitId || null,
      // External patient fields
      externalPatientName: currentEvent?.externalPatientName || '',
      externalPatientGender: currentEvent?.externalPatientGender || '',
      externalPatientDob: currentEvent?.externalPatientDob || '',
    }),
    [currentEvent]
  );

  // Form initialization
  const methods = useForm({
    // @ts-ignore
    resolver: yupResolver(EventSchema),
    defaultValues,
  });

  // Transform data for submission
  const transformFormData = useCallback((eventData: LaboratoryRequestFields) => {
    // Format dates as needed for backend
    const formattedData = {
      ...eventData,
      // Ensure request date is properly formatted
      requestDate: eventData.requestDate,
      // Only include receivedDate if it exists
      receivedDate: eventData.receivedDate || undefined,
    };

    return formattedData;
  }, []);

  // Form submission handler
  const handleFormSubmit = methods.handleSubmit(async (eventData: any) => {
    try {
      // Ensure doctor name is included based on doctor ID
      if (eventData.requestDoc) {
        const requestDocStr = eventData.requestDoc.toString();
        const selectedDoctor = listDoctor.find((doctor) => doctor.value === requestDocStr);
        if (selectedDoctor) {
          eventData.requestDocName = selectedDoctor.label;
        }
      }

      if (eventData.hospitalId) {
        const hospitalId = eventData.hospitalId.toString();
        const selectedHospital = listHospital.find((hospital) => hospital.value === hospitalId);
        if (selectedHospital) {
          eventData.hospitalName = selectedHospital.label;
        }
      }

      const transformedData = transformFormData(eventData);
      const postData =
        currentEvent !== null
          ? { ...transformedData, id: currentEvent.id, visitId: currentEvent.visitId }
          : transformedData;

      let res;

      if (postData.id) {
        const url = `${formUrl}/${postData.id}`;
        res = await handleUpdate(url, postData);
      } else {
        res = await submitApi(formUrl, postData);
      }

      const { success, message, data } = res.data as ResponseData<any>;
      if (success) {
        // Call onDone with the message and the correct ID from the response
        onDone(message, data?.id);
      } else if (onError) onError(message);
    } catch (error) {
      console.error('Error', error);
      enqueueSnackbar(`${error}`, { variant: 'error' });
    }
  });

  return {
    methods,
    listDoctor,
    listHospital,
    priorityList,
    locationList,
    // requestTypeList,
    handleFormSubmit,
    isSubmitting: methods.formState.isSubmitting,
    errors: methods.formState.errors,
    setValue: methods.setValue,
    watch: methods.watch,
  };
};
