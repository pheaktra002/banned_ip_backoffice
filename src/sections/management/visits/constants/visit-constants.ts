import dayjs from 'dayjs';

import { propertyType } from 'src/models/data-table/search-prop';

export const PAGE_NAME = 'Visits';
export const CURRENT_DATE = dayjs().format('YYYY-MM-DD');

export const VITAL_SIGN_DEFAULT_FILTER_VAL: propertyType[] = [
  {
    propName: 'v.is_vital_sign',
    value: true,
    type: 'boolean',
  },
];

export const NOT_VITAL_SIGN_DEFAULT_FILTER_VAL: propertyType[] = [
  {
    propName: 'v.is_vital_sign',
    value: false,
    type: 'boolean',
  },
];

export const getDefaultFilterProp = (userCampus: string): propertyType[] => [
  {
    propName: 'v.check_in_date',
    value: CURRENT_DATE,
    type: 'date',
  },
  {
    propName: 'v.campus',
    value: userCampus,
    type: 'string',
  },
];
