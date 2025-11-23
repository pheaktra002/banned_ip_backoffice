import { ROLES } from 'src/_mock/_role';

// ----------------------------------------------------------------------

const ROOTS = {
  AUTH: '/auth',
  CASHIER: '/cashier',
  DASHBOARD: '/dashboard',
  LABORATORY: '/laboratory',
  MANAGEMENT: '/management',
  PHARMACY: '/pharmacy',
  PROFILE: '/profile',
  REPORT: '/report',
  SETUP: '/setup',
};

// ----------------------------------------------------------------------

export const paths = {
  minimalUI: 'https://mui.com/store/items/minimal-dashboard/',
  // AUTH
  auth: {
    jwt: {
      login: `${ROOTS.AUTH}/jwt/login`,
    },
  },

  // DASHBOARD
  management: {
    root: ROOTS.MANAGEMENT,
    management: {
      patient: `${ROOTS.MANAGEMENT}/patients`,
      odp: `${ROOTS.MANAGEMENT}/odp`,
      idp: `${ROOTS.MANAGEMENT}/idp`,
      visit: `${ROOTS.MANAGEMENT}/visits`,
      details: (id: string) => `${ROOTS.MANAGEMENT}/visits/${id}`,
      visitCashier: `${ROOTS.MANAGEMENT}/visits-cashier`,
      laboratory: `${ROOTS.MANAGEMENT}/laboratories`,
    },
    dashboard: {
      root: `${ROOTS.MANAGEMENT}/dashboards`,
      patientVisit: `${ROOTS.MANAGEMENT}/dashboards/patient-visits`,
      patientVitalSign: `${ROOTS.MANAGEMENT}/dashboards/patient-vital-signs`,
      patientPayment: `${ROOTS.MANAGEMENT}/dashboards/patient-payments`,
    },
    treatment: `${ROOTS.MANAGEMENT}/treatments`,
    briefTreatment: {
      root: `${ROOTS.MANAGEMENT}/brief-treatments`,
      details: (id: number) => `${ROOTS.MANAGEMENT}/brief-treatments/${id}`,
    },
    treatmentDetail: (id: string) => `${ROOTS.MANAGEMENT}/treatments/${id}`,
    report: {
      report: `${ROOTS.MANAGEMENT}/reports`,
    },
    patientReminder: {
      root: `${ROOTS.MANAGEMENT}/patient-reminders`,
    },
  },

  // CASHIER
  cashier: {
    root: `${ROOTS.CASHIER}/pre-invoice`,
    preInvoice: {
      root: `${ROOTS.CASHIER}/pre-invoice`,
      details: (id: string | number) => `${ROOTS.CASHIER}/pre-invoice/${id}`,
      permission: [ROLES.admin_user, ROLES.cashier, ROLES.nurse, ROLES.receptionist],
    },
    invoice: {
      root: `${ROOTS.CASHIER}/invoice`,
      details: (id: string | number) => `${ROOTS.CASHIER}/invoice/${id}`,
      edit: (id: string | number) => `${ROOTS.CASHIER}/invoice/${id}/edit`,
      permission: [ROLES.admin_user, ROLES.cashier, ROLES.nurse, ROLES.receptionist],
    },
  },

  // REPORT
  report: {
    root: ROOTS.REPORT,
    excel: `${ROOTS.REPORT}/excel`,
    stockCard: `${ROOTS.REPORT}/stock-cards`,
    stockSummary: `${ROOTS.REPORT}/stock-summary`,
    stockIn: `${ROOTS.REPORT}/stock-ins`,
    stockDispensary: `${ROOTS.REPORT}/stock-dispensaries`,
    stockTransaction: `${ROOTS.REPORT}/stock-transactions`,
  },

  // PHARMACY
  pharmacy: {
    root: `${ROOTS.PHARMACY}`,
    listStock: {
      root: `${ROOTS.PHARMACY}/list-stocks`,
      detail: (id: string | number) => `${ROOTS.PHARMACY}/list-stocks/${id}`,
      permission: [ROLES.pharmacist, ROLES.admin_user, ROLES.nurse],
    },
    viewStock: (id: string | number) => `${ROOTS.PHARMACY}/list-stocks/${id}`,
    medicine: {
      root: `${ROOTS.PHARMACY}/medicines`,
      list: `${ROOTS.PHARMACY}/medicines/list`,
      new: `${ROOTS.PHARMACY}/medicines/new`,
      edit: (id: string | number) => `${ROOTS.PHARMACY}/medicines/${id}/edit`,
      details: (id: string | number) => `${ROOTS.PHARMACY}/medicines/${id}`,
      permission: [ROLES.pharmacist, ROLES.nurse, ROLES.admin_user],
    },
    transferStock: {
      root: `${ROOTS.PHARMACY}/transfer-stocks`,
      detail: (id: string) => `${ROOTS.PHARMACY}/transfer-stocks/${id}`,
      permission: [ROLES.pharmacist, ROLES.admin_user],
    },
    prescription: {
      root: `${ROOTS.PHARMACY}/prescriptions`,
      detail: (id: string) => `${ROOTS.PHARMACY}/prescriptions/${id}`,
    },
    otherDispensaryInvoice: {
      root: `${ROOTS.PHARMACY}/other-dispensary-invoices`,
      detail: (id: string) => `${ROOTS.PHARMACY}/other-dispensary-invoices/${id}`,
    },
    stockAdjustment: {
      root: `${ROOTS.PHARMACY}/stock-adjustments`,
      detail: (id: string) => `${ROOTS.PHARMACY}/stock-adjustments/${id}`,
    },
  },

  // PROFILE
  profile: {
    root: `${ROOTS.PROFILE}`,
  },

  // LABORATORY
  laboratory: {
    root: ROOTS.LABORATORY,
    listStock: {
      root: `${ROOTS.LABORATORY}/list-stocks`,
      detail: (id: string | number) => `${ROOTS.LABORATORY}/list-stocks/${id}`,
      permission: [ROLES.admin_user, ROLES.lab_tech],
    },
    item: {
      root: `${ROOTS.LABORATORY}/laboratory-items`,
      permission: [ROLES.admin_user, ROLES.lab_tech],
    },
    test: {
      root: `${ROOTS.LABORATORY}/tests`,
      permission: [ROLES.admin_user, ROLES.lab_tech],
    },
    machineTest: {
      root: `${ROOTS.LABORATORY}/machine-tests`,
      permission: [ROLES.admin_user, ROLES.lab_tech],
    },
    machineMapper: {
      root: `${ROOTS.LABORATORY}/machine-mappers`,
      permission: [ROLES.admin_user, ROLES.lab_tech],
    },
    requestTest: {
      root: `${ROOTS.LABORATORY}/request-tests`,
      detail: (id: string) => `${ROOTS.LABORATORY}/request-tests/${id}`,
      permission: [ROLES.admin_user, ROLES.lab_tech, ROLES.doctor],
    },
    requestResult: {
      root: `${ROOTS.LABORATORY}/request-results`,
      detail: (id: string) => `${ROOTS.LABORATORY}/request-results/${id}`,
      permission: [ROLES.admin_user, ROLES.lab_tech, ROLES.doctor],
    },
    stockAdjustment: {
      root: `${ROOTS.LABORATORY}/stock-adjustments`,
      detail: (id: string) => `${ROOTS.LABORATORY}/stock-adjustments/${id}`,
    },
    testValidation: {
      root: `${ROOTS.LABORATORY}/test-validations`,
      detail: (id: string) => `${ROOTS.LABORATORY}/test-validations/${id}`,
      permission: [ROLES.admin_user, ROLES.lab_tech],
    },
    otherDistributeInvoice: {
      root: `${ROOTS.LABORATORY}/other-distribute-invoices`,
      detail: (id: string) => `${ROOTS.LABORATORY}/other-distribute-invoices/${id}`,
      permission: [ROLES.admin_user, ROLES.lab_tech],
    },
  },

  // SETUP
  setup: {
    root: ROOTS.SETUP,
    campus: {
      root: `${ROOTS.SETUP}/campuses`,
      permission: [ROLES.admin_user],
    },
    division: {
      root: `${ROOTS.SETUP}/divisions`,
      permission: [ROLES.admin_user],
    },
    doctor: {
      root: `${ROOTS.SETUP}/doctors`,
      permission: [ROLES.admin_user],
    },
    service: {
      root: `${ROOTS.SETUP}/services`,
      permission: [ROLES.admin_user, ROLES.doctor],
    },
    user: {
      root: `${ROOTS.SETUP}/users`,
      permission: [ROLES.super_admin],
    },
    hospital: {
      root: `${ROOTS.SETUP}/hospitals`,
      permission: [ROLES.admin_user],
    },
    mainValueList: {
      root: `${ROOTS.SETUP}/main-value-lists`,
      permission: [ROLES.admin_user],
    },
    clinic: {
      root: `${ROOTS.SETUP}/clinics`,
      permission: [ROLES.admin_user],
    },
    chat: {
      root: `${ROOTS.SETUP}/chat`,
      permission: [ROLES.super_admin],
    },
    requestMap: {
      root: `${ROOTS.SETUP}/request-maps`,
      permission: [ROLES.super_admin],
    },
    notification: {
      root: `${ROOTS.SETUP}/notification`,
      permission: [ROLES.admin_user],
    },
    membership: {
      root: `${ROOTS.SETUP}/memberships`,
      type: {
        root: `${ROOTS.SETUP}/memberships/types`,
        permission: [ROLES.super_admin, ROLES.admin_user, ROLES.accounting],
      },
      categoryPriceList: {
        root: `${ROOTS.SETUP}/memberships/category-price-list`,
        permission: [ROLES.super_admin, ROLES.admin_user, ROLES.accounting],
      },
      itemPriceList: {
        root: `${ROOTS.SETUP}/memberships/item-price-list`,
        permission: [ROLES.super_admin, ROLES.admin_user, ROLES.accounting],
      },
    },

    // Master Lists
    masterList: {
      root: `${ROOTS.SETUP}/master-lists`,
      supplier: {
        root: `${ROOTS.SETUP}/master-lists/supplier`,
        list: `${ROOTS.SETUP}/master-lists/supplier/list`,
        new: `${ROOTS.SETUP}/master-lists/supplier/new`,
        edit: (id: string | number) => `${ROOTS.SETUP}/master-lists/supplier/${id}/edit`,
        details: (id: string | number) => `${ROOTS.SETUP}/master-lists/supplier/${id}`,
        permission: [ROLES.admin_user, ROLES.doctor, ROLES.pharmacist, ROLES.lab_tech],
      },
      generic: {
        root: `${ROOTS.SETUP}/master-lists/generic`,
        list: `${ROOTS.SETUP}/master-lists/generic/list`,
        new: `${ROOTS.SETUP}/master-lists/generic/new`,
        edit: (id: string | number) => `${ROOTS.SETUP}/master-lists/generic/${id}/edit`,
        details: (id: string | number) => `${ROOTS.SETUP}/master-lists/generic/${id}`,
        permission: [ROLES.admin_user, ROLES.doctor, ROLES.pharmacist],
      },
      diagnosis: {
        root: `${ROOTS.SETUP}/master-lists/diagnosis`,
        list: `${ROOTS.SETUP}/master-lists/diagnosis/list`,
        new: `${ROOTS.SETUP}/master-lists/diagnosis/new`,
        edit: (id: string | number) => `${ROOTS.SETUP}/master-lists/diagnosis/${id}/edit`,
        details: (id: string | number) => `${ROOTS.SETUP}/master-lists/diagnosis/${id}`,
        permission: [ROLES.admin_user, ROLES.doctor, ROLES.pharmacist],
      },
      medicine: {
        root: `${ROOTS.SETUP}/master-lists/medicine`,
        list: `${ROOTS.SETUP}/master-lists/medicine/list`,
        new: `${ROOTS.SETUP}/master-lists/medicine/new`,
        edit: (id: string | number) => `${ROOTS.SETUP}/master-lists/medicine/${id}/edit`,
        details: (id: string | number) => `${ROOTS.SETUP}/master-lists/medicine/${id}`,
        permission: [ROLES.admin_user, ROLES.pharmacist],
      },
      composition: {
        root: `${ROOTS.SETUP}/master-lists/composition`,
        list: `${ROOTS.SETUP}/master-lists/composition/list`,
        new: `${ROOTS.SETUP}/master-lists/composition/new`,
        edit: (id: string | number) => `${ROOTS.SETUP}/master-lists/composition/${id}/edit`,
        details: (id: string | number) => `${ROOTS.SETUP}/master-lists/composition/${id}`,
        permission: [ROLES.admin_user, ROLES.doctor, ROLES.pharmacist],
      },
      classification: {
        root: `${ROOTS.SETUP}/master-lists/classification`,
        list: `${ROOTS.SETUP}/master-lists/classification/list`,
        new: `${ROOTS.SETUP}/master-lists/classification/new`,
        edit: (id: string | number) => `${ROOTS.SETUP}/master-lists/classification/${id}/edit`,
        details: (id: string | number) => `${ROOTS.SETUP}/master-lists/classification/${id}`,
        permission: [ROLES.admin_user, ROLES.doctor, ROLES.pharmacist],
      },
    },
  },
};
