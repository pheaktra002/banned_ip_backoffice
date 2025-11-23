import dayjs from 'dayjs';
import * as Yup from 'yup';
import { useSnackbar } from 'notistack';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useMemo, useEffect, useCallback } from 'react';

import { Box } from '@mui/system';
import MenuItem from '@mui/material/MenuItem';
import { Card, Grid, Backdrop, Typography, CircularProgress } from '@mui/material';

import useHttp from 'src/hooks/http';
import userGazetter from 'src/hooks/use-gazetteer';
import { useMainValueList } from 'src/hooks/use-main-value-list';

import { endpoints } from 'src/utils/axios';

import { useLookup } from 'src/api/lookup/use-lookup';
import { COLOR_FLAT } from 'src/constants/constant-var';
import { submitApi, handleUpdate } from 'src/api/api-form';
import { ResponseData, ApiLookUpTypes } from 'src/auth/types';

import Required from 'src/components/customize/required';
import FormAction from 'src/components/customize/form-action';
import CusDatePicker from 'src/components/customize/input/cus-date-picker';
import FormProvider, { RHFSelect, RHFTextField } from 'src/components/hook-form';

import FilterSelect from 'src/sections/excel/components/excel-filter-select';

import PatientAllergic from './patient-allergic';

type Props = {
  currentEvent: any;
  onClose: VoidFunction;
  getRefreshPatient: VoidFunction;
};

export default function PatientForm({
  currentEvent,
  onClose,
  getRefreshPatient,
}: Props) {
  const { loading: saveLoading } = useHttp();
  const { enqueueSnackbar } = useSnackbar();
  const { data: lookupResponse } = useLookup(`${endpoints.membership.type.lookup}`);

  const countryList = useMainValueList('Country', { valueKey: 'nameEn', labelKey: 'nameEn' });

  // Cast the response data to array and provide a fallback empty array
  const membershipTypes = useMemo(
    () => Array.isArray(lookupResponse?.data)
      ? (lookupResponse?.data as ApiLookUpTypes[])
      : [],
    [lookupResponse?.data]
  );

  const {
    data: addressGazetteer,
    loading: addressLoading,
    requestGazetteer: addressRequestGazetter,
    initGazetteer: addressInitGazetteer,
    initVillage: addressInitVillage,
  } = userGazetter(
    currentEvent?.proCity,
    currentEvent?.district,
    currentEvent?.commune,
    currentEvent?.village
  );

  const {
    data: birthGazetteer,
    loading: birthLoading,
    requestGazetteer: birthRequestGazetter,
    initGazetteer: birthInitGazetteer,
    initVillage: birthInitVillage,
  } = userGazetter(
    currentEvent?.birthProCity,
    currentEvent?.birthDistrict,
    currentEvent?.birthCommune,
    currentEvent?.birthVillage
  );

  const fetchAddressGazetteer = useCallback(
    async (parentCode: string) => {
      await addressRequestGazetter({ parentCode });
    },
    [addressRequestGazetter]
  );

  const fetchAddressBirthGazetteer = useCallback(
    async (parentCode: string) => {
      await birthRequestGazetter({ parentCode });
    },
    [birthRequestGazetter]
  );

  const initAddressGazetteer = useCallback(async () => {
    await addressInitGazetteer();
  }, [addressInitGazetteer]);

  const initAddressBirthGazetteer = useCallback(async () => {
    await birthInitGazetteer();
  }, [birthInitGazetteer]);

  useEffect(() => {
    if (currentEvent?.proCity && currentEvent?.proCity?.length > 1) {
      initAddressGazetteer();
    } else {
      fetchAddressGazetteer('');
    }
  }, [initAddressGazetteer, currentEvent?.proCity, fetchAddressGazetteer]);

  useEffect(() => {
    if (currentEvent?.birthProCity && currentEvent?.birthProCity?.length > 1) {
      initAddressBirthGazetteer();
    } else {
      fetchAddressBirthGazetteer('');
    }
  }, [initAddressBirthGazetteer, currentEvent?.birthProCity, fetchAddressBirthGazetteer]);

  const EventSchema = Yup.object().shape({
    nameEn: Yup.string().required(),
    nameKh: Yup.string().required(),
    gender: Yup.string().required(),
    membershipType: Yup.string().required(),
    phone1: Yup.string().required(),
    dob: Yup.date().required('Date of birth is required'),
  });

  // Helper function to find the best matching membership type
  const findMembershipType = useCallback((membershipName: string): string => {
    if (!membershipName || membershipTypes.length === 0) {
      return '';
    }

    // First try exact match
    const exactMatch = membershipTypes.find(
      (type) => type.name.toLowerCase() === membershipName.toLowerCase()
    );
    if (exactMatch) {
      return exactMatch.name;
    }

    // Try partial match (contains)
    const partialMatch = membershipTypes.find(
      (type) =>
        type.name.toLowerCase().includes(membershipName.toLowerCase()) ||
        membershipName.toLowerCase().includes(type.name.toLowerCase())
    );
    if (partialMatch) {
      return partialMatch.name;
    }

    // If no match found and membershipTypes is available, return empty to avoid invalid selection
    // The original value will be preserved in the console log for debugging
    console.warn(`Membership type "${membershipName}" not found in available options:`,
      membershipTypes.map(t => t.name));
    return '';
  }, [membershipTypes]);

  console.log(currentEvent);

  const methods = useForm({
    resolver: yupResolver(EventSchema),
    defaultValues: {
      ...currentEvent,
      dob: currentEvent?.dob ? dayjs(currentEvent.dob) : null,
      membershipType: currentEvent?.membershipType
        ? findMembershipType(currentEvent.membershipType)
        : currentEvent?.membershipType,
      allergies: currentEvent?.allergies?.value ? JSON.parse(currentEvent?.allergies?.value) : [],
    },
  });

  const {
    handleSubmit,
    reset,
    setValue,
    control,
    formState: { isSubmitting },
  } = methods;

  // Update membership type when membership types are loaded
  useEffect(() => {
    if (currentEvent?.membershipType && membershipTypes.length > 0) {
      const matchedType = findMembershipType(currentEvent.membershipType);
      if (matchedType !== currentEvent.membershipType) {
        setValue('membershipType', matchedType);
      }
    }
  }, [currentEvent?.membershipType, membershipTypes, findMembershipType, setValue]);

  const doneFunction = () => {
    onClose();
    reset();
  };

  const submitPatient = handleSubmit(async (eventData: any) => {
    const { dob, ...restData } = eventData;

    if (!dob || !dayjs(dob).isValid()) {
      enqueueSnackbar('Date of birth is required and must be valid', { variant: 'error' });
      return;
    }

    const formattedDate = dayjs(dob).format('YYYY-MM-DD');

    const postData = {
      ...restData,
      proCity: addressGazetteer?.selecteProCity?.code || restData.proCity,
      district: addressGazetteer?.selectedistrict?.code || restData.district,
      commune: addressGazetteer?.selecteCommune?.code || restData.commune,
      village: addressGazetteer?.selecteVillage?.code || restData.village,
      proCityName: addressGazetteer?.selecteProCity?.nameEn || restData.proCityName,
      districtName: addressGazetteer?.selectedistrict?.nameEn || restData.districtName,
      communeName: addressGazetteer?.selecteCommune?.nameEn || restData.communeName,
      villageName: addressGazetteer?.selecteVillage?.nameEn || restData.villageName,
      birthProCity: birthGazetteer?.selecteProCity?.code || restData.birthProCity,
      birthDistrict: birthGazetteer?.selectedistrict?.code || restData.birthDistrict,
      birthCommune: birthGazetteer?.selecteCommune?.code || restData.birthCommune,
      birthVillage: birthGazetteer?.selecteVillage?.code || restData.birthVillage,
      birthProCityName: birthGazetteer?.selecteProCity?.nameEn || restData.birthProCityName,
      birthDistrictName: birthGazetteer?.selectedistrict?.nameEn || restData.birthDistrictName,
      birthCommuneName: birthGazetteer?.selecteCommune?.nameEn || restData.birthCommuneName,
      birthVillageName: birthGazetteer?.selecteVillage?.nameEn || restData.birthVillageName,
      dob: formattedDate,
    };

    // Remove any undefined or null values from the postData
    Object.keys(postData).forEach(key => {
      if (postData[key] === undefined || postData[key] === null) {
        delete postData[key];
      }
    });

    try {
      let res;
      const url = endpoints.patient.store as string;

      // Check if this is a new record (no id or id is 0)
      const isNewRecord = !postData.id || postData.id === 0 || postData.id === '0';
      console.log('Is new record:', isNewRecord);

      if (isNewRecord) {
        // Remove id for new records
        delete postData.id;
        console.log('Creating new record with data:', postData);
        res = await submitApi(url, postData);
      } else {
        console.log('Updating existing record with data:', postData);
        res = await handleUpdate(`${url}/${postData.id}`, postData);
      }

      const { success, message } = res.data as ResponseData<any>;

      if (success) {
        doneFunction();
        getRefreshPatient();
        enqueueSnackbar(`${message}`, { variant: 'success' });
      } else {
        enqueueSnackbar(`${message}`, { variant: 'warning' });
      }
    } catch (e) {
      console.log('submit form got error: ', e);
      enqueueSnackbar(`submit form got error: ${e.message}`, { variant: 'error' });
    }
  });

  return (
    <>
      <div>
        <Backdrop
          sx={(theme) => ({ color: '#fff', zIndex: theme.zIndex.drawer + 1 })}
          open={saveLoading}
        >
          <CircularProgress color="inherit" />
        </Backdrop>
      </div>

      <FormProvider methods={methods} onSubmit={submitPatient}>
        <FormAction onClose={onClose} isSubmitting={isSubmitting}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={12}>
              <fieldset
                style={{
                  borderRadius: '10px',
                  border: `1px solid ${COLOR_FLAT.border}`,
                  padding: '2rem',
                }}
              >
                <legend>
                  <Typography variant="subtitle1">Patient Information</Typography>
                </legend>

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
                    <RHFTextField name="nameEn" label={<Required title="Patient Name Latin" />} />
                    <RHFTextField name="nameKh" label={<Required title="Patient Name Khmer" />} />

                    <RHFSelect name="gender" label={<Required title="Gender" />}>
                      <MenuItem value="Male">Male</MenuItem>
                      <MenuItem value="Female">Female</MenuItem>
                    </RHFSelect>

                    <CusDatePicker
                      name="dob"
                      label="Date of Birth"
                      required
                      control={control}
                      formatDate="MMM DD, YYYY"
                      maxDate={dayjs()}
                    />

                    <RHFSelect name="membershipType" label={<Required title="Membership Type" />}>
                      {membershipTypes.map((item) => (
                        <MenuItem key={item.id} value={item.name}>
                          {item.name}
                        </MenuItem>
                      ))}
                    </RHFSelect>

                    <RHFTextField name="phone1" label={<Required title="Phone 1" />} />
                    <RHFTextField name="phone2" label="Phone2" />

                    <FilterSelect
                      label="Nationality"
                      value={currentEvent?.nationality}
                      options={countryList}
                      onChange={(value) => {
                        setValue('nationality', value);
                      }}
                    />

                    <RHFTextField name="staffId" label="Staff ID" />
                    <RHFTextField name="studentId" label="Student ID" />

                    <RHFSelect name="maritalStatus" label="Marital Status">
                      <MenuItem value="Single" selected>
                        Single
                      </MenuItem>
                      <MenuItem value="Married">Married</MenuItem>
                      <MenuItem value="Widowed">Widowed</MenuItem>
                      <MenuItem value="Divorced">Divorced</MenuItem>
                    </RHFSelect>

                    <RHFTextField type="email" name="email" label="Email" />
                    <RHFTextField name="occupation" label="Occupation" />
                    <RHFTextField name="children" label="Children" type="number" />

                    <RHFTextField sx={{ gridColumn: 'span 4' }} name="notes" label="Patient Note" type="textarea" multiline rows={3} />
                  </Box>
                </Card>

                <Typography py={2} variant="subtitle2">
                  Current Address
                </Typography>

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
                    <RHFSelect
                      name="proCity"
                      label="Province / City"
                      onChange={(event) => {
                        fetchAddressGazetteer(event.target.value);
                      }}
                      value={addressGazetteer?.selecteProCity?.code}
                      disabled={addressLoading}
                    >
                      {addressGazetteer?.proCity.map((province) => (
                        <MenuItem key={province.code} value={province.code}>
                          {province.nameEn}
                        </MenuItem>
                      ))}
                    </RHFSelect>

                    <RHFSelect
                      name="district"
                      label="District / Khan"
                      onChange={(event) => {
                        fetchAddressGazetteer(event.target.value);
                      }}
                      disabled={addressLoading}
                      defaultValue={
                        addressGazetteer?.selectedistrict?.code
                          ? addressGazetteer?.selectedistrict?.code
                          : ''
                      }
                      value={
                        addressGazetteer?.selectedistrict?.code
                          ? addressGazetteer?.selectedistrict?.code
                          : ''
                      }
                    >
                      {addressGazetteer?.district.map((distr) => (
                        <MenuItem key={distr.code} value={distr.code}>
                          {distr.nameEn}
                        </MenuItem>
                      ))}
                    </RHFSelect>

                    <RHFSelect
                      name="commune"
                      label="Commune / Sangkat"
                      onChange={(event) => {
                        fetchAddressGazetteer(event.target.value);
                      }}
                      disabled={addressLoading}
                      defaultValue={
                        addressGazetteer?.selecteCommune?.code
                          ? addressGazetteer?.selecteCommune?.code
                          : ''
                      }
                      value={
                        addressGazetteer?.selecteCommune?.code
                          ? addressGazetteer?.selecteCommune?.code
                          : ''
                      }
                    >
                      {addressGazetteer?.commune.map((com) => (
                        <MenuItem key={com.code} value={com.code}>
                          {com.nameEn}
                        </MenuItem>
                      ))}
                    </RHFSelect>

                    <RHFSelect
                      name="village"
                      label="Village"
                      onChange={(event) => {
                        addressInitVillage(event.target.value);
                      }}
                      disabled={addressLoading}
                      defaultValue={
                        addressGazetteer?.selecteVillage?.code
                          ? addressGazetteer?.selecteVillage?.code
                          : ''
                      }
                      value={
                        addressGazetteer?.selecteVillage?.code
                          ? addressGazetteer?.selecteVillage?.code
                          : ''
                      }
                    >
                      {addressGazetteer?.village.map((vil) => (
                        <MenuItem key={vil.code} value={vil.code}>
                          {vil.nameEn}
                        </MenuItem>
                      ))}
                    </RHFSelect>
                    <RHFTextField name="streetNumber" label="Street" />
                    <RHFTextField name="houseNumber" label="House Number" />
                  </Box>
                </Card>

                <Typography py={2} variant="subtitle2">
                  Place Of Birth
                </Typography>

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
                    <RHFSelect
                      name="birthProCity"
                      label="Province / City"
                      onChange={(event) => {
                        fetchAddressBirthGazetteer(event.target.value);
                      }}
                      value={
                        birthGazetteer?.selecteProCity?.code
                          ? birthGazetteer?.selecteProCity?.code
                          : ''
                      }
                      defaultValue={
                        birthGazetteer?.selecteProCity?.code
                          ? birthGazetteer?.selecteProCity?.code
                          : ''
                      }
                      disabled={birthLoading}
                    >
                      {birthGazetteer?.proCity.map((province) => (
                        <MenuItem key={province.code} value={province.code}>
                          {province.nameEn}
                        </MenuItem>
                      ))}
                    </RHFSelect>

                    <RHFSelect
                      name="birthDistrict"
                      label="District / Khan"
                      onChange={(event) => {
                        fetchAddressBirthGazetteer(event.target.value);
                      }}
                      disabled={birthLoading}
                      defaultValue={birthGazetteer?.selectedistrict?.code}
                      value={birthGazetteer?.selectedistrict?.code}
                    >
                      {birthGazetteer?.district.map((distr) => (
                        <MenuItem key={distr.code} value={distr.code}>
                          {distr.nameEn}
                        </MenuItem>
                      ))}
                    </RHFSelect>

                    <RHFSelect
                      name="birthCommune"
                      label="Commune / Sangkat"
                      onChange={(event) => {
                        fetchAddressBirthGazetteer(event.target.value);
                      }}
                      disabled={birthLoading}
                      defaultValue={birthGazetteer?.selecteCommune?.code}
                      value={birthGazetteer?.selecteCommune?.code}
                    >
                      {birthGazetteer?.commune.map((com) => (
                        <MenuItem key={com.code} value={com.code}>
                          {com.nameEn}
                        </MenuItem>
                      ))}
                    </RHFSelect>

                    <RHFSelect
                      name="birthVillage"
                      label="Village"
                      onChange={(event) => {
                        birthInitVillage(event.target.value);
                      }}
                      disabled={birthLoading}
                      value={birthGazetteer?.selecteVillage?.code}
                    >
                      {birthGazetteer?.village.map((vil) => (
                        <MenuItem key={vil.code} value={vil.code}>
                          {vil.nameEn}
                        </MenuItem>
                      ))}
                    </RHFSelect>
                  </Box>
                </Card>
              </fieldset>
            </Grid>

            <Grid item xs={12} md={12}>
              <fieldset
                style={{
                  borderRadius: '10px',
                  border: `1px solid ${COLOR_FLAT.border}`,
                  padding: '2rem',
                }}
              >
                <legend>
                  <Typography variant="subtitle1">Patient Allergic</Typography>
                </legend>
                <Box rowGap={3} columnGap={2} display="grid">
                  <PatientAllergic />
                </Box>
              </fieldset>
            </Grid>
          </Grid>
        </FormAction>
      </FormProvider>
    </>
  );
}
