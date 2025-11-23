import JSONbig from 'json-bigint';
import { enqueueSnackbar } from 'notistack';
import axios, { AxiosRequestConfig } from 'axios';

import { HOST_API, HOST_VERSION } from 'src/config-global';

// ----------------------------------------------------------------------

// Use JSONbig to safely parse large numbers as strings
export const safeJsonParse = (data: string | Blob) => {
  // If data is a Blob, return it as-is without parsing
  if (data instanceof Blob) {
    return data;
  }

  try {
    return JSONbig({ storeAsString: true }).parse(data);
  } catch (err) {
    console.error('JSON parse error:', err);
    return data;
  }
};

// ----------------------------------------------------------------------

const axiosInstance = axios.create({
  baseURL: `${HOST_API}${HOST_VERSION}`,
  headers: {
    DeviceID: 'xxxxxxx',
  },
  transformResponse: [
    // eslint-disable-next-line func-names
    function (data) {
      return safeJsonParse(data);
    },
  ],
});

// ----------------------------------------------------------------------

// export const getAccessToken = () => sessionStorage.getItem('accessToken');
export const getAccessToken = () => localStorage.getItem('accessToken');

// const setAccessToken = (newToken: string) => sessionStorage.setItem('accessToken', newToken);
const setAccessToken = (newToken: string) => localStorage.setItem('accessToken', newToken);

const refreshAccessToken = async () => {
  try {
    const response = await axios.post(`${HOST_API}/refresh-token`, {
      // refresh_token: sessionStorage.getItem('refresh_token'),
      refresh_token: localStorage.getItem('refresh_token'),
    });

    const newAccessToken = response.data.access_token;
    setAccessToken(newAccessToken);
    return newAccessToken;
  } catch (error) {
    console.error('Token refresh failed:', error);
    throw error;
  }
};

// ----------------------------------------------------------------------

axiosInstance.interceptors.request.use(
  (config) => {
    const token = getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ----------------------------------------------------------------------

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const newToken = await refreshAccessToken();
        axiosInstance.defaults.headers.common.Authorization = `Bearer ${newToken}`;
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return await axiosInstance(originalRequest);
      } catch (refreshError) {
        console.error('Session expired, redirecting to login...', refreshError);
        enqueueSnackbar('Your session has expired. Please log in again.', { variant: 'error' });
        return Promise.reject(error.response?.data || 'Session expired');
      }
    }

    return Promise.reject(error.response?.data || 'Something went wrong');
  }
);

// ----------------------------------------------------------------------

export default axiosInstance;

// ----------------------------------------------------------------------

export const fetcher = async (args: string | [string, AxiosRequestConfig]) => {
  const [url, config] = Array.isArray(args) ? args : [args];

  const res = await axiosInstance.get(url, { ...config });

  return res.data;
};

export function multiFetcher(...urls: string[]) {
  return Promise.all(urls.map((url) => fetcher(url)));
}

export const poster = async (
  args: string | [string, AxiosRequestConfig],
  body: any,
  headers?: any
) => {
  const [url, config] = Array.isArray(args) ? args : [args, {}];
  try {
    const res = await axiosInstance.post(url, body, {
      ...config,
      headers,
      // When responseType is 'blob', don't try to parse the response
      transformResponse: config.responseType === 'blob' ? [(data) => data] : undefined,
    });
    return res;
  } catch (error) {
    console.error('API error:', error);
    throw error;
  }
};

export const deleteItem = async (args: string | [string, AxiosRequestConfig]) => {
  const [url, config] = Array.isArray(args) ? args : [args];

  const res = await axiosInstance.delete(url, { ...config });

  return res.data;
};

export const update = async (args: string | [string, AxiosRequestConfig]) => {
  const [url, config] = Array.isArray(args) ? args : [args];

  const res = await axiosInstance.put(url, { ...config });

  return res.data;
};

// ----------------------------------------------------------------------

export const endpoints = {
  auth: {
    login: '/login',
    logout: '/log-out',
    me: '/get-profile',
  },
  campus: {
    lookup: '/campuses/lookup',
    list: '/campuses/list',
    store: '/campuses',
    update: '/campuses',
    delete: '/campuses',
  },
  cashier: {
    delete: '/cashier/delete',
    list: '/cashier/get-cashier',
    store: '/cashier/add',
    update: '/cashier/edit',
  },
  category: {
    delete: '/service-category',
    list: '/service-category/list',
    lookup: '/service-category',
    store: '/service-category',
    update: '/service-category',
  },
  classification: {
    delete: '/classifications',
    list: '/classifications/list',
    lookup: '/classifications/lookup',
    store: '/classifications',
    update: '/classifications',
  },
  clinic: {
    delete: '/clinics',
    list: '/clinics/list',
    lookup: '/clinics/lookup',
    store: '/clinics',
    update: '/clinics',
  },
  composition: {
    delete: '/compositions',
    list: '/compositions/list',
    lookup: '/compositions/lookup',
    store: '/compositions',
    update: '/compositions',
  },
  division: {
    lookup: '/patient-divisions/lookup',
    list: '/patient-divisions/list',
    store: '/patient-divisions',
    update: '/patient-divisions',
    delete: '/patient-divisions',
  },
  diagnosis: {
    delete: '/diagnosis',
    list: '/diagnosis/list',
    store: '/diagnosis',
    update: '/diagnosis',
  },
  doctor: {
    delete: '/doctors',
    list: '/doctors/list',
    lookup: '/doctors/lookup',
    store: '/doctors',
    update: '/doctors',
  },
  followUp: {
    list: '/follow-ups/list',
    store: '/follow-ups',
    update: '/follow-ups',
  },
  generic: {
    delete: '/generics',
    list: '/generics/list',
    lookup: '/generics/lookup',
    store: '/generics',
    update: '/generics',
  },
  hospital: {
    delete: '/hospitals',
    list: '/hospitals/list',
    lookup: '/hospitals',
    store: '/hospitals/create',
    update: '/hospitals/update',
  },
  idp: {
    delete: '/idp/delete',
    list: '/idp/get-idp',
    store: '/idp/add',
    update: '/idp/edit',
  },
  invoice: {
    list: 'invoices/list',
    draft: '/invoices/draft',
    listDetail: '/invoices/details',
    pdf: (id: string | number) => `/invoices/${id}/pdf`,
    detail: (invoiceId: string | number) => `/invoices/${invoiceId}/details`,
    store: '/invoices',
  },
  laboratory: {
    otherDistribute: {
      list: '/laboratory-other-distributes/list',
      create: '/laboratory-other-distributes',
    },
    item: {
      getAll: '/laboratory-items',
      list: '/laboratory-items/list',
      store: '/laboratory-items',
      lookup: '/laboratory-items/lookup',
      update: (id: string) => `/laboratory-items/${id}`,
      delete: (id: string) => `/laboratory-items/${id}`,
    },
    test: {
      list: '/laboratory-tests/list',
      parent: '/laboratory-tests/parents',
      form: '/laboratory-tests/laboratory-form',
      update: '/laboratory-tests',
      store: '/laboratory-tests',
      delete: '/laboratory-tests',
      childLookup: '/laboratory-tests/child-lookup',
      lookup: '/laboratory-tests/lookup',
      parentLookup: '/laboratory-tests/parents-lookup',
    },
    request: {
      list: 'laboratory-requests/list',
      store: '/laboratory-requests',
      delete: '/laboratory-requests',
      findByPatientId: (id: string) => `/laboratory-requests/patient/${id}`,
      markReceive: (id: string) => `/laboratory-requests/${id}/receive`,
      markValidate: (id: string) => `/laboratory-requests/${id}/validate`,
      markUnvalidate: (id: string) => `/laboratory-requests/${id}/un-validate`,
    },
    requestDetail: {
      list: '/laboratory-requests-details/list',
      store: '/laboratory-requests-details',
    },
    requestResult: {
      store: '/laboratory-requests-results',
      pdf: (requestMainId: string) => `/laboratory-requests-results/${requestMainId}/pdf`,
      excel: (requestMainId: string) => `/laboratory-requests-results/${requestMainId}/excel`
    },
    machineTest: {
      list: '/machine-tests/list',
      store: '/machine-tests',
      migrate: '/machine-tests/migrate',
    },
    machineMapper: {
      list: '/machine-test-mappers/list',
      store: '/machine-test-mappers',
      machineTest: '/machine-test-mappers/machine-test-name',
    },
  },
  listStock: {
    delete: (id: number) => `/medicine-list-stocks/${id}`,
    get: (id: string) => `/medicine-list-stocks/${id}`,
    list: '/medicine-list-stocks/list',
    store: '/medicine-list-stocks',
    update: '/medicine-list-stocks',
    detail: {
      list: '/medicine-detail-stocks/list',
      laboratoryStock: '/medicine-detail-stocks/laboratory-stock',
      pharmacyStock: '/medicine-detail-stocks/pharmacy-stock',
      store: '/medicine-detail-stocks/create',
      findByStockId: (stockId: string) => `/medicine-detail-stocks/${stockId}`,
      addStock: (id: string) => `/medicine-detail-stocks/${id}/add-stock`,
      findByMedicineId: (medicineId: string | number) => `/medicine-detail-stocks/${medicineId}/list`,
      delete: '/medicine-detail-stocks',
      lookup: '/medicine-detail-stocks/lookup',
      totalStock: (id: string) => `/medicine-detail-stocks/${id}/total-stock`,
    },
  },
  mainValue: {
    list: '/main-value-lists/list',
    lookup: '/main-value-lists/lookup',
    type: '/main-value-lists/types',
    byType: '/main-value-lists/get-type',
    delete: '/main-value-lists',
    store: '/main-value-lists',
    update: '/main-value-lists',
  },
  medicine: {
    delete: (id: string) => `/medicines/${id}`,
    list: '/medicines/list',
    lookup: '/medicines/lookup',
    store: '/medicines',
    createLabItem: '/medicines/create-laboratory-item',
    update: '/medicines',
    otherDispensaryInvoice: {
      list: '/other-dispensary-invoices/list',
      store: '/other-dispensary-invoices',
      findOne: (id: string) => `/other-dispensary-invoices/${id}`,
      update: (id: string) => `/other-dispensary-invoices/${id}`,
      dispense: (id: string) => `/other-dispensary-invoices/${id}/dispense`,
    },
    otherDispensaryDetail: {
      store: '/medicine-other-dispensaries',
      findByInvoiceNumber: (invoiceNumber: string) => `/medicine-other-dispensaries?invoiceNumber=${invoiceNumber}`,
      delete: (id: string) => `/medicine-other-dispensaries/${id}`
    }
  },
  membership: {
    type: {
      list: '/membership-types/list',
      lookup: '/membership-types/lookup',
      create: '/membership-types',
      update: (id: string) => `/membership-types/${id}`,
      delete: (id: string) => `/membership-types/${id}`,
    },
    categoryPriceList: {
      list: '/category-price-list/list',
      create: '/category-price-list',
      update: (id: string) => `/category-price-list/${id}`,
      delete: (id: string) => `/category-price-list/${id}`,
    },
    itemPriceList: {
      list: '/item-price-list/list',
      create: '/item-price-list',
      update: (id: string) => `/item-price-list/${id}`,
      delete: (id: string) => `/item-price-list/${id}`,
    },
  },
  patient: {
    createVitalSign: '/patient-vital-signs',
    lookup: '/patients',
    delete: '/list/delete',
    gazetteer: '/patients/get-gazetteer',
    get: 'patients',
    initGazetteer: '/patients/get-selected-gazetteer',
    list: '/patients/list',
    store: '/patients',
    update: (id: string) => `/patients/${id}`,
    vitalSignList: '/patient-vital-signs/list',
    fromStudentId: (studentId: string) => `/patients/student/sms/${studentId}`,
    fromStaffId: (staffId: string) => `/patients/staff/hrms/${staffId}`,
    pdf: (id: string | number) => `/patients/${id}/pdf`,
  },
  patientReminder: {
    list: '/patient-reminders/list',
    store: '/patient-reminders',
    update: (id: string) => `/patient-reminders/${id}`,
  },
  prescription: {
    list: '/prescriptions/list',
    create: '/prescriptions',
    markDispensed: (id: String) => `/prescriptions/${id}/mark-dispensed`,
    detail: {
      create: '/prescription-details',
      update: '/prescription-details',
      delete: '/prescription-details',
      dispenseOutside: (id: string, status: boolean) => `/prescription-details/${id}/dispense-outside?status=${status}`,
    },
  },
  report: {
    dashboard: {
      patientVitalSign: '/reports/vital-signs',
      patientVisit: '/reports/visits',
      patientPayment: '/reports/invoices',
    },
    stockCard: {
      list: '/stock-cards/list',
      excel: '/stock-cards/export-excel',
    },
    stockSummary: {
      list: '/reports/stock-summary',
      excel: '/reports/excel-stock-summary'
    },
    stockTransaction: {
      list: '/medicine-stock-transactions/list',
    },
  },
  requestMap: {
    list: '/request-maps/list',
    sync: '/request-maps/sync',
    update: (id: string) => `/request-maps/${id}`,
  },
  service: {
    delete: '/services',
    lookup: '/services/lookup',
    membershipLookup: (membership: string) => `/services/membership-lookup?membership=${membership}`,
    list: '/services/list',
    store: '/services',
    update: '/services',
  },
  staffDeclaration: {
    create: '/patient-staff-declaration',
    update: '/patient-staff-declaration',
    delete: '/patient-staff-declaration',
  },
  staffInfo: {
    create: '/patient-staff-info',
    update: '/patient-staff-info',
    delete: '/patient-staff-info',
    fetchByPatientCode: (patientCode: string) => `/patient-staff-info/patient/${patientCode}`,
  },
  stockAdjustment: {
    list: '/stock-adjustments/list',
    store: '/stock-adjustments',
    get: (id: string) => `/stock-adjustments/${id}`,
    update: (id: string) => `/stock-adjustments/${id}`,
    delete: (id: string) => `/stock-adjustments/${id}`,
    approve: (id: string) => `/stock-adjustments/${id}/approve`,
    reject: (id: string) => `/stock-adjustments/${id}/reject`,
  },
  stockAdjustmentItem: {
    store: '/stock-adjustment-items',
    update: (id: string) => `/stock-adjustment-items/${id}`,
    delete: (id: string) => `/stock-adjustment-items/${id}`,
  },
  stockAdjustmentSignature: {
    store: '/stock-adjustment-signatures',
  },
  studentInfo: {
    create: '/students',
    update: '/students',
    delete: '/students',
  },
  supplier: {
    lookup: '/suppliers/lookup',
    list: '/suppliers/list',
    store: '/suppliers',
    update: '/suppliers',
    delete: '/suppliers',
  },
  transferStock: {
    list: '/medicine-transfers/list',
    store: '/medicine-transfers',
    delete: '/medicine-transfers',
    excel: (id: string) => `/reports/pharmacy/print-stock-transfer?transferListId=${id}`,
    details: (id: string) => `/medicine-transfers/${id}/details`,
    detail: {
      list: '/medicine-detail-transfers/list',
      store: '/medicine-detail-transfers',
      delete: (id: string) => `/medicine-detail-transfers/${id}`,
    },
  },
  treatment: {
    list: '/treatments/list',
    service: '/treatment-services',
    store: '/treatments',
    update: (id: string) => `/treatments/${id}`,
  },
  treatmentDiagnosis: {
    create: '/treatment-diagnosis',
    delete: (id: string) => `/treatment-diagnosis/${id}`,
  },
  user: {
    delete: '/users/delete',
    list: '/users/list',
    store: '/users/create',
    update: (id: string | number) => `/users/update/${id}`,
    getAllRole: '/users/getallrole',
    password: (id: string | number) => `/users/${id}/password`,
    forceChangePassword: (id: number) => `/users/${id}/force-change-password`,
    lookup: '/users/lookup',
  },
  visit: {
    delete: (id: string) => `/visits/delete/${id}`,
    doctors: '/visits/doctors',
    list: '/visits/list',
    listenSocket: '/topic/visits',
    getVisitToday: '/visits/today',
    store: '/visits',
    get: (id: string) => `/visits/${id}`,
    update: '/odp/edit',
    delegate: '/visits/delegate/doctor',
    updateReasonToVisit: (id: string) => `/visits/${id}/update-reason-to-visit`,
    updateDivision: (id: string) => `/visits/${id}/update-division`,
    pdf: (id: string | number) => `/visits/${id}/pdf`,
    checkout: (id: string) => `/visits/${id}/checkout`,
    markTreated: (id: string) => `/visits/${id}/mark-treated`
  },
  notifications: {
    getUserNotifications: (userId: string | number) => `/notifications/user/${userId}`,
    markAsRead: (notificationId: string | number) => `/notifications/${notificationId}/read`,
    markAllAsRead: (userId: string | number) => `/notifications/user/${userId}/mark-all-read`,
  },
};
