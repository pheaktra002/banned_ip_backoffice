import * as Yup from 'yup';
import dayjs, { Dayjs } from 'dayjs';
import { useSnackbar } from 'notistack';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';

import { Box } from '@mui/system';
import { DatePicker } from '@mui/x-date-pickers';
import { Card, Grid, Typography } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { endpoints } from 'src/utils/axios';
import { toAge } from 'src/utils/format-time';

import { createVisit } from 'src/api/visit';
import { useAuthContext } from 'src/auth/hooks';
import { useLookup } from 'src/api/lookup/use-lookup';
import { COLOR_FLAT } from 'src/constants/constant-var';
import { ResponseData, ApiLookUpTypes } from 'src/auth/types';

import Required from 'src/components/customize/required';
import FormAction from 'src/components/customize/form-action';
import FormProvider, { RHFTextField, RHFAutocomplete } from 'src/components/hook-form';

import TbHistory from './tb-history';
import { TPatient, TPatientInfo, TProfileInfoProps, TInsertFieldCheckedIn } from '../types';

// ----------------------------------------------------------------------

type TProps = {
  onClose: VoidFunction;
  currentData: TPatient;
};

// ----------------------------------------------------------------------

export default function CheckInForm({ onClose, currentData }: TProps) {
  const [patientData, setPatientData] = useState<TProfileInfoProps<TPatientInfo>>({
    patient: {
      name: '',
      avatarUrl: '',
      email: '',
      patientCode: '',
      age: '',
      gender: '',
    },
  });

  const [checkInDateSate, setCheckInDateSate] = useState<Date>(new Date());
  const { user } = useAuthContext();

  const { enqueueSnackbar } = useSnackbar();
  const isHidden = useBoolean();

  const { data: lookupHospital } = useLookup(endpoints.hospital.lookup);
  const { data: lookupCampus } = useLookup(endpoints.campus.lookup);
  const { data: lookupClinic } = useLookup(endpoints.clinic.lookup);
  const { data: lookupDoctor } = useLookup(endpoints.doctor.lookup);
  const { data: lookupDivision } = useLookup(endpoints.division.lookup);

  // Make sure these list as Array
  const listHospital = useMemo(() => Array.isArray(lookupHospital?.data) ? lookupHospital.data : [], [lookupHospital?.data]);
  const listCampus = useMemo(() => Array.isArray(lookupCampus?.data) ? lookupCampus.data : [], [lookupCampus?.data]);
  const listClinic = useMemo(() => Array.isArray(lookupClinic?.data) ? lookupClinic.data : [], [lookupClinic?.data]);
  const listDoctor = useMemo(() => Array.isArray(lookupDoctor?.data) ? lookupDoctor.data : [], [lookupDoctor?.data]);
  const listDivision = useMemo(() => Array.isArray(lookupDivision?.data) ? lookupDivision.data : [], [lookupDivision?.data]);

  // Find user's campus for auto-fill
  const userCampus = useMemo(() => {
    if (user?.campus && listCampus.length > 0) {
      return listCampus.find((campus: ApiLookUpTypes) => campus.name === user.campus) || undefined;
    }
    return undefined;
  }, [user?.campus, listCampus]);

  // Validate fields in form
  const EventSchema = Yup.object().shape({
    hospital: Yup.object().required(),
    clinic: Yup.object().required(),
    doctor: Yup.object().required(),
    campus: Yup.object().required(),
    division: Yup.object().required(),
  });

  const methods = useForm({
    resolver: yupResolver(EventSchema),
    defaultValues: {
      hospital: listHospital.length > 0 ? listHospital[0] : undefined,
      clinic: undefined,
      doctor: undefined,
      campus: userCampus,
      division: undefined,
    },
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
    reset,
    setValue,
  } = methods;

  // reformat before dispatch to endpoint
  const transformData = (data: Record<string, any>): TInsertFieldCheckedIn => ({
    hospitalId:
      typeof data.hospital === 'object' && data.hospital !== null
        ? data.hospital.id
        : data.hospital,
    hospitalName:
      typeof data.hospital === 'object' && data.hospital !== null
        ? data.hospital.name
        : data.hospital,
    clinicId:
      typeof data.clinic === 'object' && data.clinic !== null ? data.clinic.id : data.clinicId,
    clinicName:
      typeof data.clinic === 'object' && data.clinic !== null ? data.clinic.name : data.clinic,
    campus:
      typeof data.campus === 'object' && data.campus !== null ? data.campus.name : data.campus,
    division:
      typeof data.division === 'object' && data.division !== null
        ? data.division.name
        : data.division,
    doctorId:
      typeof data.doctor === 'object' && data.doctor !== null ? data.doctor.id : data.doctorId,
    doctorName:
      typeof data.doctor === 'object' && data.hospital !== null ? data.doctor.name : data.doctor,
    patientId: data.patientId || currentData.id,
    patientCode: data.patientCode || currentData.patientCode,
    patientName: data.patientName || currentData.nameEn,
    gender: patientData.patient.gender || 'Unknown',
    age: patientData.patient.age,
    reasonForVisit: data.reasonForVisit || '',
    checkInDate: checkInDateSate,
  });

  // Auto-select first hospital when data is loaded
  useEffect(() => {
    if (listHospital.length > 0) {
      setValue('hospital', listHospital[0], { shouldValidate: true, shouldDirty: true });
    }
  }, [listHospital, setValue]);

  // Load data current
  useEffect(() => {
    if (!currentData) return;
    const ageStr: string = currentData.dob ? toAge(currentData.dob) : 'N/A';
    console.log('crrr data', currentData);

    setPatientData({
      patient: {
        name: `${currentData.nameEn} | ${currentData.nameKh}`,
        avatarUrl: '',
        email: currentData.email || '',
        patientCode: currentData.patientCode || '',
        age: ageStr,
        gender: currentData.gender || 'Unknown',
      },
    });
  }, [currentData, patientData.patient.gender]);

  const onSubmit = handleSubmit(async (eventData) => {
    try {
      const dataSubmit = transformData(eventData);

      const res = await createVisit(dataSubmit);
      const { message, success } = res.data as ResponseData<TInsertFieldCheckedIn>;

      if (success) {
        reset();
        onClose();
        enqueueSnackbar(message, { variant: 'success' });
      } else {
        enqueueSnackbar(message, { variant: 'warning' });
      }
    } catch (e) {
      enqueueSnackbar(e, { variant: 'error' });
    }
  });

  return (
    <FormProvider methods={methods} onSubmit={onSubmit} key={listHospital.length}>
      <FormAction onClose={onClose} isSubmitting={isSubmitting} hideSubmit={isHidden.value}>
        <Grid container gap={2}>
          <Grid item xs={12} md={12}>
            <fieldset
              style={{
                borderRadius: '10px',
                border: `1px solid ${COLOR_FLAT.border}`,
                padding: '1.5rem',
              }}
            >
              <legend>
                <Typography variant="subtitle1">Form</Typography>
              </legend>

              {/* <Box>
                <ProfileInfo patient={patientData?.patient} />
              </Box> */}

              <Card sx={{ p: 3 }}>
                <Box
                  rowGap={3}
                  columnGap={2}
                  display="grid"
                  gridTemplateColumns={{
                    xs: 'repeat(1, 1fr)',
                    sm: 'repeat(2, 1fr)',
                    md: 'repeat(4, 1fr)',
                  }}
                >
                  <RHFAutocomplete
                    name="hospital"
                    label={<Required title="Hospital" />}
                    placeholder="Choose a hospital"
                    fullWidth
                    options={listHospital}
                    getOptionLabel={(option) => (option as ApiLookUpTypes).name}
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
                    getOptionLabel={(option) => (option as ApiLookUpTypes).name}
                    isOptionEqualToValue={(option: ApiLookUpTypes, value: ApiLookUpTypes) =>
                      option.id === value.id
                    }
                  />
                  <RHFAutocomplete
                    name="campus"
                    label={<Required title="Campus" />}
                    placeholder="Choose a campus"
                    fullWidth
                    options={listCampus}
                    getOptionLabel={(option) => (option as ApiLookUpTypes).name}
                    isOptionEqualToValue={(option: ApiLookUpTypes, value: ApiLookUpTypes) =>
                      option.id === value.id
                    }
                  />
                  <RHFAutocomplete
                    name="clinic"
                    label={<Required title="Clinic" />}
                    placeholder="Choose a clinic"
                    fullWidth
                    options={listClinic}
                    getOptionLabel={(option) => (option as ApiLookUpTypes).name}
                    isOptionEqualToValue={(option: ApiLookUpTypes, value: ApiLookUpTypes) =>
                      option.id === value.id
                    }
                  />
                  <RHFAutocomplete
                    name="doctor"
                    label={<Required title="Doctor" />}
                    placeholder="Choose a doctor"
                    fullWidth
                    options={listDoctor}
                    getOptionLabel={(option) => (option as ApiLookUpTypes).name}
                    isOptionEqualToValue={(option: ApiLookUpTypes, value: ApiLookUpTypes) =>
                      option.id === value.id
                    }
                  />

                  <RHFTextField name="gender" label="Gender" value={currentData.gender} disabled />

                  <DatePicker
                    name="checkInDate"
                    label="Check In Date"
                    format="MMM DD, YYYY"
                    value={checkInDateSate ? dayjs(checkInDateSate) : null}
                    onChange={(date: Dayjs | null) => {
                      if (date) {
                        setCheckInDateSate(date.toDate());
                      }
                    }}
                  />

                  <RHFTextField name="age" label="Age" value={patientData.patient.age} disabled />

                  <RHFTextField
                    sx={{
                      gridColumn: {
                        xs: 'span 4',
                      },
                    }}
                    name="reasonForVisit"
                    label="Reason for visit"
                  />

                  {/* <RHFTextField
                    name="checkInDate"
                    label={<Required title="Checked In Date" />}
                    type="date"
                    InputLabelProps={{ shrink: true }}
                  /> */}
                </Box>
              </Card>
            </fieldset>
          </Grid>

          <Grid item xs={12} md={12}>
            <legend>
              <Typography pb={2} variant="subtitle1">
                Patients
              </Typography>
            </legend>
            <TbHistory id={currentData.id} />
          </Grid>
        </Grid>
      </FormAction>
    </FormProvider>
  );
}
