import * as Yup from 'yup';
import dayjs, { Dayjs } from 'dayjs';
import { useSnackbar } from 'notistack';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';

import { Box } from '@mui/system';
import { DatePicker } from '@mui/x-date-pickers';
import { Card, Grid, MenuItem } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { poster, endpoints } from 'src/utils/axios';

import { useGetSWR } from 'src/api/treatment';
import { handleUpdate } from 'src/api/api-form';
import { useLookup } from 'src/api/lookup/use-lookup';
import { ResponseData, ApiLookUpTypes } from 'src/auth/types';

import Required from 'src/components/customize/required';
import FormAction from 'src/components/customize/form-action';
import FormProvider, {
  RHFSelect,
  RHFTextField,
  RHFAutocomplete
} from 'src/components/hook-form';

import { TPatient, TInsertFieldStaffInfo } from '../types';

// ----------------------------------------------------------------------

type TProps = {
  onClose: VoidFunction;
  currentData: TPatient;
};

export default function StaffInfoForm({ onClose, currentData }: TProps) {
  const { enqueueSnackbar } = useSnackbar();
  const isHidden = useBoolean();
  const [dobState, setDobState] = useState<Date>(
    currentData?.dob ? new Date(currentData?.dob) : new Date()
  );

  const staffInfoUrl = `${endpoints.staffInfo.fetchByPatientCode(currentData.patientCode)}`;

  const { data: staffInfoRes } = useGetSWR(staffInfoUrl);
  const staffInfoData = staffInfoRes?.data;

  const { data: lookupCampus } = useLookup(`${endpoints.campus.lookup}`);
  const { data: lookupDivision } = useLookup(`${endpoints.division.lookup}`);

  const listCampus = useMemo(
    () => (Array.isArray(lookupCampus?.data) ? lookupCampus.data : []),
    [lookupCampus]
  );
  const listDivision = useMemo(
    () => (Array.isArray(lookupDivision?.data) ? lookupDivision.data : []),
    [lookupDivision]
  );

  const EventSchema = Yup.object().shape({
    nameEn: Yup.string().required('English name is required'),
    nameKh: Yup.string().required('Khmer name is required'),
    gender: Yup.string().required('Gender is required'),
    nationality: Yup.string().required('Nationality is required'),
    maritalStatus: Yup.string().required('Marital status is required'),
    phone1: Yup.string().required('Primary phone is required'),
    phone2: Yup.string(),
    email: Yup.string().email('Invalid email format'),
    staffId: Yup.string().max(15, 'Staff ID must be at most 15 characters').required('Staff ID is required'),
    position: Yup.string().max(100, 'Position must be at most 100 characters').required('Position is required'),
    department: Yup.string().max(100, 'Department must be at most 100 characters').required('Department is required'),
    division: Yup.object().required('Division is required'),
    company: Yup.string().max(100, 'Company must be at most 100 characters').required('Company is required'),
    campus: Yup.object().required('Campus is required'),
    occupation: Yup.string().max(100, 'Occupation must be at most 100 characters'),
  });

  const methods = useForm({
    resolver: yupResolver(EventSchema),
    defaultValues: {
      nameEn: '',
      nameKh: '',
      gender: '',
      nationality: '',
      maritalStatus: '',
      phone1: '',
      phone2: '',
      email: '',
      staffId: '',
      position: '',
      department: '',
      company: '',
      campus: null as unknown as ApiLookUpTypes,
      division: null as unknown as ApiLookUpTypes,
      occupation: '',
    },
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
    reset,
  } = methods;

  useEffect(() => {
    if (staffInfoData && listCampus.length > 0 && listDivision.length > 0) {
      const defaultCampus =
        listCampus.find((campus) => campus.name === staffInfoData.campus) || null;
      const defaultDivision =
        listDivision.find((division) => division.name === staffInfoData.division) || null;

      reset({
        nameEn: staffInfoData.nameEn || '',
        nameKh: staffInfoData.nameKh || '',
        gender: staffInfoData.gender || '',
        nationality: staffInfoData.nationality || '',
        maritalStatus: staffInfoData.maritalStatus || '',
        phone1: staffInfoData.phone1 || '',
        phone2: staffInfoData.phone2 || '',
        email: staffInfoData.email || '',
        staffId: staffInfoData.staffId || '',
        position: staffInfoData.position || '',
        department: staffInfoData.department || '',
        company: staffInfoData.company || '',
        campus: defaultCampus as ApiLookUpTypes,
        division: defaultDivision as ApiLookUpTypes,
        occupation: staffInfoData.occupation || '',
      });

      if (staffInfoData.dob) {
        setDobState(new Date(staffInfoData.dob));
      }
    } else if (currentData && listCampus.length > 0 && listDivision.length > 0) {
      // Pre-fill from patient data if available
      reset({
        nameEn: currentData.nameEn || '',
        nameKh: currentData.nameKh || '',
        gender: currentData.gender || '',
        nationality: currentData.nationality || '',
        phone1: currentData.phone1 || '',
        staffId: currentData.staffId || '',
        // Other fields stay as empty defaults
        maritalStatus: '',
        phone2: '',
        email: '',
        position: '',
        department: '',
        company: '',
        campus: undefined,
        division: undefined,
        occupation: '',
      });

      if (currentData.dob) {
        setDobState(new Date(currentData.dob));
      }
    }
  }, [staffInfoData, currentData, reset, listCampus, listDivision]);

  const transformData = (data: Record<string, any>): TInsertFieldStaffInfo => {
    if (!dayjs(dobState).isValid()) {
      enqueueSnackbar('Invalid date of birth', { variant: 'error' });
      throw new Error('Invalid date of birth');
    }

    const formattedDate = dayjs(dobState).format('YYYY-MM-DD');

    return {
      nameEn: data.nameEn,
      nameKh: data.nameKh,
      gender: data.gender,
      nationality: data.nationality,
      dob: formattedDate,
      maritalStatus: data.maritalStatus,
      phone1: data.phone1,
      phone2: data.phone2 || '',
      email: data.email || '',
      staffId: data.staffId,
      position: data.position,
      department: data.department,
      division: data.division?.name || '',
      company: data.company,
      campus: data.campus?.name || '',
      occupation: data.occupation || '',
      patientCode: currentData.patientCode,
      ...(staffInfoData && { id: staffInfoData.id }),
    };
  };

  const handleCreate = async (url: string, data: TInsertFieldStaffInfo) => {
    const res = await poster(url, data);
    return res.data as ResponseData<TInsertFieldStaffInfo>;
  };

  const handleUpdateStaffInfo = async (url: string, data: TInsertFieldStaffInfo) => {
    const res = await handleUpdate(url, data);
    return res.data as ResponseData<TInsertFieldStaffInfo>;
  };

  const onSubmit = handleSubmit(async (eventData) => {
    try {
      const dataSubmit = transformData(eventData);
      const url = endpoints.staffInfo.create;

      const res = staffInfoData
        ? await handleUpdateStaffInfo(`${url}/${dataSubmit.id}`, dataSubmit)
        : await handleCreate(url, dataSubmit);

      const { message, success } = res;

      if (success) {
        reset();
        onClose();
        enqueueSnackbar(message, { variant: 'success' });
      } else {
        enqueueSnackbar(message, { variant: 'warning' });
      }
    } catch (error) {
      console.error(error);
      enqueueSnackbar(String(error), { variant: 'error' });
    }
  });

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <FormAction onClose={onClose} isSubmitting={isSubmitting} hideSubmit={isHidden.value}>
        <Grid container gap={2}>
          <Grid item xs={12} md={12}>
            <Card sx={{ p: 3 }}>
              <Box
                rowGap={3}
                columnGap={2}
                display="grid"
                gridTemplateColumns={{
                  xs: 'repeat(1, 1fr)',
                  sm: 'repeat(2, 1fr)',
                }}
              >
                <RHFTextField
                  name="nameEn"
                  label={<Required title="Name (English)" />}
                />

                <RHFTextField
                  name="nameKh"
                  label={<Required title="Name (Khmer)" />}
                />

                <RHFSelect
                  name="gender"
                  label={<Required title="Gender" />}
                >
                  <option value="" />
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </RHFSelect>

                <RHFTextField
                  name="nationality"
                  label={<Required title="Nationality" />}
                />

                <DatePicker
                  label={<Required title="Date of Birth" />}
                  format="MMM DD, YYYY"
                  value={dobState ? dayjs(dobState) : null}
                  maxDate={dayjs()}
                  onChange={(date: Dayjs | null) => {
                    if (date) {
                      setDobState(date.toDate());
                    }
                  }}
                />

                <RHFSelect
                  name="maritalStatus"
                  label={<Required title="Marital Status" />}
                >
                  <MenuItem value="Single">Single</MenuItem>
                  <MenuItem value="Married">Married</MenuItem>
                  <MenuItem value="Divorced">Divorced</MenuItem>
                  <MenuItem value="Widowed">Widowed</MenuItem>
                </RHFSelect>

                <RHFTextField
                  name="phone1"
                  label={<Required title="Primary Phone" />}
                />

                <RHFTextField
                  name="phone2"
                  label="Secondary Phone"
                />

                <RHFTextField
                  name="email"
                  label="Email"
                />

                <RHFTextField
                  name="staffId"
                  label={<Required title="Staff ID" />}
                  inputProps={{ maxLength: 15 }}
                />

                <RHFTextField
                  name="position"
                  label={<Required title="Position" />}
                  inputProps={{ maxLength: 100 }}
                />

                <RHFTextField
                  name="department"
                  label={<Required title="Department" />}
                  inputProps={{ maxLength: 100 }}
                />

                <RHFTextField
                  name="company"
                  label={<Required title="Company" />}
                  inputProps={{ maxLength: 100 }}
                />

                <RHFAutocomplete
                  name="campus"
                  label={<Required title="Campus" />}
                  placeholder="Choose a campus"
                  fullWidth
                  options={listCampus}
                  getOptionLabel={(option) => (option as ApiLookUpTypes).name || ''}
                  isOptionEqualToValue={(option: ApiLookUpTypes, value: ApiLookUpTypes) =>
                    option.id === value.id
                  }
                />

                <RHFAutocomplete
                  name="division"
                  label={<Required title="Division" />}
                  placeholder="Choose a division"
                  fullWidth
                  options={listDivision}
                  getOptionLabel={(option) => (option as ApiLookUpTypes).name || ''}
                  isOptionEqualToValue={(option: ApiLookUpTypes, value: ApiLookUpTypes) =>
                    option.id === value.id
                  }
                />

                <RHFTextField
                  name="occupation"
                  label="Occupation"
                  inputProps={{ maxLength: 100 }}
                />
              </Box>
            </Card>
          </Grid>
        </Grid>
      </FormAction>
    </FormProvider>
  );
}
