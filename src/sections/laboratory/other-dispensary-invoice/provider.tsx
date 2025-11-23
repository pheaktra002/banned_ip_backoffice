import { useParams } from 'react-router';
import { useMemo, ReactNode, useContext, createContext } from 'react';

import { endpoints } from 'src/utils/axios';

import { useGetSWR } from 'src/api/treatment';

import { OtherDispensaryInvoiceFields } from './types';

type OtherDispensaryInvoiceContextType = {
  invoiceHeader: OtherDispensaryInvoiceFields | undefined;
  isLoading: boolean;
  mutate: any;
  error: any;
};

const OtherDispensaryInvoiceContext = createContext<OtherDispensaryInvoiceContextType | undefined>(
  undefined
);

export const OtherDispensaryInvoiceProvider = ({ children }: { children: ReactNode }) => {
  const { id: otherDispensaryInvoiceId } = useParams();

  const {
    data: otherDispensaryInvoiceRes,
    error,
    isLoading,
    mutate,
  } = useGetSWR(endpoints.medicine.otherDispensaryInvoice.findOne(otherDispensaryInvoiceId ?? ''));

  const invoiceHeader: OtherDispensaryInvoiceFields = otherDispensaryInvoiceRes?.data;

  const contextValue = useMemo(
    () => ({ invoiceHeader, isLoading, error, mutate }),
    [invoiceHeader, isLoading, error, mutate]
  );

  return (
    <OtherDispensaryInvoiceContext.Provider value={contextValue}>
      {children}
    </OtherDispensaryInvoiceContext.Provider>
  );
};

export const useOtherDispensaryInvoice = () => {
  const context = useContext(OtherDispensaryInvoiceContext);
  if (context === undefined) {
    throw new Error(
      'useOtherDispensaryInvoice must be used within an OtherDispensaryInvoiceProvider'
    );
  }
  return context;
};
