import {
  LocalPharmacy, LocalHospital, AccountBalance,
  Person2Outlined,
} from '@mui/icons-material';

import { ExcelSection } from '../types/filter-types';
import { commonFilters } from '../utils/filter-utils';
import { useFilterOptionSets } from '../utils/filter-option-sets';

export const useExcelSections = (): ExcelSection[] => {
  const optionSets = useFilterOptionSets();

  return [
    {
      id: 'finance',
      title: 'Finance',
      description: 'Invoices, payments, and financial statements',
      icon: <AccountBalance />,
      color: '#0688cb',
      reports: [
        {
          id: 'invoices',
          name: 'Patient Payment Report',
          description: 'All invoice data and billing information',
          endpoint: '/reports/invoices',
        },
        {
          id: 'payment',
          name: 'Detail Payment Report',
          description: 'All payment data and casher information',
          endpoint: '/reports/payments',
        },
      ],
    },
    {
      id: 'pharmacy',
      title: 'Pharmacy',
      description: 'Medicine inventory, prescriptions, and sales reports',
      icon: <LocalPharmacy />,
      color: '#4CAF50',
      reports: [
        {
          id: 'dispensary-summary',
          name: 'Medication Dispensary Summary Report',
          description: 'All stock summary transaction information',
          endpoint: '/reports/pharmacy/get-dispensary-summary',
          filters: [
            commonFilters.startDate,
            commonFilters.endDate,
            commonFilters.campus(optionSets.campuses),
            commonFilters.drugName(optionSets.drugName),
          ]
        },
        {
          id: 'pharmacy',
          name: 'Medication Dispensary Detail Report',
          description: 'All medication data and dispensary information',
          endpoint: '/reports/pharmacy/get-medication-dispensary',
          filters: [
            commonFilters.startDate,
            commonFilters.endDate,
            commonFilters.campus(optionSets.campuses),
            commonFilters.drugName(optionSets.drugName),
          ]
        },
        {
          id: 'other-dispensary',
          name: 'Medication Other Dispensary Detail Report',
          description: 'All medication data and other dispensary information',
          endpoint: '/reports/pharmacy/get-other-medication-dispensary',
          filters: [
            commonFilters.startDate,
            commonFilters.endDate,
            commonFilters.campus(optionSets.campuses)
          ]
        },
        {
          id: 'stock-in-summary',
          name: 'Medication StockIn Summary Report',
          description: 'All medication stock in summary information',
          endpoint: '/reports/pharmacy/get-medication-stock-in-summary',
          filters: [
            commonFilters.startDate,
            commonFilters.endDate,
            commonFilters.campus(optionSets.campuses)
          ]
        },
        {
          id: 'stock-in',
          name: 'Medication StockIn Detail Report',
          description: 'All medication stock in information',
          endpoint: '/reports/pharmacy/get-medication-stock-in',
          filters: [
            commonFilters.startDate,
            commonFilters.endDate,
            commonFilters.campus(optionSets.campuses)
          ]
        },
        {
          id: 'stock-transaction-summary',
          name: 'Stock Transaction Summary Report',
          description: 'All stock data summary transaction information',
          endpoint: '/reports/pharmacy/get-drug-stock-transaction-summary',
          filters: [
            commonFilters.startDate,
            commonFilters.endDate,
            commonFilters.campus(optionSets.campuses),
            commonFilters.drugName(optionSets.drugName),
          ]
        },
        {
          id: 'stock-transaction',
          name: 'Stock Transaction Detail Report',
          description: 'All stock data transaction information',
          endpoint: '/reports/pharmacy/get-drug-stock-transaction',
          filters: [
            commonFilters.startDate,
            commonFilters.endDate,
            commonFilters.campus(optionSets.campuses),
            commonFilters.drugName(optionSets.drugName),
          ]
        },
        {
          id: 'stock-transfer-report',
          name: 'Stock Transfer  Report',
          description: 'All transaction report',
          endpoint: '/reports/pharmacy/get-transfer-report',
          filters: [
            commonFilters.startDate,
            commonFilters.endDate,
            commonFilters.campus(optionSets.campuses),
            commonFilters.transferType(optionSets.transferType),
          ]
        },
      ],
    },
    {
      id: 'laboratory',
      title: 'Laboratory',
      description: 'Laboratory, test, and adjustment statements',
      icon: <LocalHospital />,
      color: '#53636b',
      reports: [
        {
          id: 'stock-adjustment',
          name: 'Stock Adjustment Report',
          description: 'All stock adjustment  information',
          endpoint: '/reports/stock-adjustments',
        },
        {
          id: 'Laboratory Test Report',
          name: 'Laboratory Test Report',
          description: 'All Laboratory test information',
          endpoint: '/reports/laboratory-test',
        },
        {
          id: 'labo-stock-transaction-report',
          name: 'Laboratory Stock Transaction  Report',
          description: 'All Lab stock transaction report',
          endpoint: '/reports/pharmacy/get-labo-stock-transaction',
          filters: [
            commonFilters.startDate,
            commonFilters.endDate,
            commonFilters.reagentName(optionSets.reagentName),
          ]
        },
        {
          id: 'labo-stock-transaction-detail-report',
          name: 'Laboratory Stock Transaction Detail Report',
          description: 'All Laboratory stock transaction detail report',
          endpoint: '/reports/pharmacy/get-labo-stock-transaction-detail',
          filters: [
            commonFilters.startDate,
            commonFilters.endDate,
            commonFilters.reagentName(optionSets.reagentName),
          ]
        },
        {
          id: 'labo-stock-transaction-summary-report',
          name: 'Laboratory Stock Transaction Summary Report',
          description: 'All Laboratory stock transaction summary report',
          endpoint: '/reports/pharmacy/get-labo-stock-transaction-summary',
          filters: [
            commonFilters.startDate,
            commonFilters.endDate,
            commonFilters.reagentName(optionSets.reagentName),
          ]
        },
        {
          id: 'labo-stock-card-report',
          name: 'Laboratory Stock Card Report',
          description: 'All Laboratory stock card summary report',
          endpoint: '/reports/lab-stock-card',
          filters: [

          ]
        },
      ],
    },
    {
      id: 'patient',
      title: 'Patient',
      description: 'Patient, visit information',
      icon: <Person2Outlined />,
      color: 'rgb(217 222 110)',
      reports: [
        {
          id: 'patient-visit',
          name: 'Patient Visits Report',
          description: 'All patient visits  information',
          endpoint: '/reports/patient-visits',
          filters: [
            commonFilters.startDate,
            commonFilters.endDate,
            commonFilters.campus(optionSets.campuses),
          ]
        },
        {
          id: 'New/Old patient',
          name: 'New/Old Patient Report',
          description: 'All new and old patient information',
          endpoint: '/reports/new-old-patients',
        },
        {
          id: 'patient-diagnostic',
          name: 'Patient Diagnostic Detail Report',
          description: 'All Patient diagnostic information',
          endpoint: 'reports/patient-diagnostic',
          filters: [
            commonFilters.startDate,
            commonFilters.endDate,
            commonFilters.campus(optionSets.campuses),
          ]
        },
      ],
    },
  ];
};
