import { useReducer, useCallback } from 'react';

import { Gazetter } from 'src/models/gazetteer/gazetter';
import { GazetterData } from 'src/models/gazetteer/gazetter-data';
import { GazetteerState } from 'src/models/gazetteer/gazetteer-state';
import { GazetteerAction } from 'src/models/gazetteer/gazetter-action';

import axiosAPI, { endpoints } from '../utils/axios';
import { CUSTOM_INTERCEPTOR } from '../constants/interceptor';

const emptyGazetter: Gazetter = {
  code: '',
  nameEn: '',
  nameKh: '',
  type: '',
};

const blankGazetter = {
  proCity: [],
  district: [],
  commune: [],
  village: [],
  selecteProCity: emptyGazetter,
  selectedistrict: emptyGazetter,
  selecteCommune: emptyGazetter,
  selecteVillage: emptyGazetter,
};

const gazetteerReducer = (
  gazetterState: GazetteerState,
  action: GazetteerAction
): GazetteerState => {
  if (action.type === 'REQUEST') {
    return { loading: true, error: null, data: { ...gazetterState.data }, message: null };
  }
  if (action.type === 'RESPONSE') {
    if (action.gazetterType === 'ខេត្ត') {
      return {
        loading: false,
        data: {
          ...blankGazetter,
          proCity: action.data,
          district: [],
          commune: [],
          village: [],
        },
        message: action.message || 'Success',
        error: null,
      };
    }
    if (action.gazetterType === 'ស្រុក') {
      const responseData = {
        loading: false,
        data: {
          ...gazetterState.data,
          district: action.data,
          commune: [],
          village: [],
          selecteProCity: action.parrentGazetteer,
          selectedistrict: emptyGazetter,
          selecteCommune: emptyGazetter,
          selecteVillage: emptyGazetter,
        },
        message: action.message || 'Success',
        error: null,
      };

      // console.log(responseData);

      return responseData;
    }
    if (action.gazetterType === 'ឃុំ') {
      return {
        loading: false,
        data: {
          ...gazetterState.data,
          commune: action.data,
          village: [],
          selectedistrict: action.parrentGazetteer,
          selecteCommune: emptyGazetter,
          selecteVillage: emptyGazetter,
        },
        message: action.message || 'Success',
        error: null,
      };
    }
    if (action.gazetterType === 'ភូមិ') {
      return {
        loading: false,
        data: {
          ...gazetterState.data,
          village: action.data,
          selecteCommune: action.parrentGazetteer,
          selecteVillage: emptyGazetter,
        },
        message: action.message || 'Success',
        error: null,
      };
    }
    return {
      loading: false,
      data: blankGazetter,
      message: action.message || 'Success',
      error: null,
    };
  }
  if (action.type === 'VILLAGE') {
    const village = { ...gazetterState }.data.village.find((e) => e.code === action.data);

    return {
      loading: false,
      data: {
        ...gazetterState.data,
        selecteVillage: village ?? emptyGazetter,
      },
      message: action.message || 'Success',
      error: null,
    };
  }
  if (action.type === 'INIT') {
    return {
      data: action.data,
      loading: false,
      message: action.message || 'Success',
      error: null,
    };
  }
  if (action.type === 'ERROR') {
    return { loading: false, error: action.message ?? '', data: blankGazetter, message: null };
  }
  throw new Error('Invalid action type');
};

const userGazetter = (
  provinceCode: string | undefined,
  districtCode: string | undefined,
  communeCode: string | undefined,
  villageCode: string | undefined
) => {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [gazetterStage, dispatchGazetter] = useReducer(gazetteerReducer, {
    loading: false,
    error: null,
    data: blankGazetter,
    message: null,
  });

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const requestGazetteer = useCallback(async (sendData?: any) => {
    const postData = { ...sendData };
    dispatchGazetter({ type: 'REQUEST' });
    const url = endpoints.patient.gazetteer;

    await axiosAPI
      .get(url, { params: postData })
      .then((result) => {
        // eslint-disable-next-line no-unsafe-optional-chaining
        const data = result?.data.data;

        let gazetterType: 'ខេត្ត' | 'ស្រុក' | 'ឃុំ' | 'ភូមិ' = 'ខេត្ត';

        switch (postData.parentCode.length) {
          case 2:
            gazetterType = 'ស្រុក';
            break;
          case 4:
            gazetterType = 'ឃុំ';
            break;
          case 6:
            gazetterType = 'ភូមិ';
            break;
          default:
        }

        dispatchGazetter({
          type: 'RESPONSE',
          gazetterType,
          data: data.childGazetteer,
          parrentGazetteer: data.parrentGazetteer,
          message: 'Success',
        });
      })
      .catch((error) => {
        console.log('get error >>>>>', error);

        // @ts-ignore
        if (CUSTOM_INTERCEPTOR.MESSAGE[error?.code])
          // @ts-ignore
          error.message = CUSTOM_INTERCEPTOR.MESSAGE[error?.code];

        const { message, request } = error;

        dispatchGazetter({
          type: 'ERROR',
          data: [],
          message: `${message} Code : ${request?.status}`,
        });
      });
  }, []);

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const initGazetteer = useCallback(async () => {
    dispatchGazetter({ type: 'REQUEST' });
    const url = endpoints.patient.initGazetteer;
    const postData = { provinceCode, districtCode, communeCode, villageCode };

    await axiosAPI
      .get(url, { params: postData })
      .then((result) => {
        const data = result?.data.data;

        const gazetteerData: GazetterData = {
          proCity: data.proCity,
          district: data.district,
          commune: data.commune,
          village: data.village,
          selecteProCity: data.selectedProCity,
          selectedistrict: data.selectedDistrict,
          selecteCommune: data.selectedCommune,
          selecteVillage: data.selectedVillage,
        };

        dispatchGazetter({ type: 'INIT', data: gazetteerData, message: 'Success' });
      })
      .catch((error) => {
        console.log('get error >>>>>', error);

        // @ts-ignore
        if (CUSTOM_INTERCEPTOR.MESSAGE[error?.code])
          // @ts-ignore
          error.message = CUSTOM_INTERCEPTOR.MESSAGE[error?.code];

        const { message, request } = error;

        dispatchGazetter({
          type: 'ERROR',
          data: [],
          message: `${message} Code : ${request?.status}`,
        });
      });
  }, [communeCode, districtCode, provinceCode, villageCode]);

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const initVillage = useCallback((valageCode: string) => {
    dispatchGazetter({ type: 'VILLAGE', data: valageCode, message: 'Success' });
  }, []);

  return {
    loading: gazetterStage?.loading,
    data: gazetterStage?.data,
    error: gazetterStage?.error,
    message: gazetterStage?.message,
    requestGazetteer,
    initGazetteer,
    initVillage,
  };
};

export default userGazetter;
