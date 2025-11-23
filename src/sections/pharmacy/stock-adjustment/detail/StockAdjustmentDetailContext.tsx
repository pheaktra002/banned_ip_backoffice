import { useParams } from "react-router-dom";
import { useMemo, ReactNode, useContext, createContext } from "react";

import { endpoints } from "src/utils/axios";

import { useGetSWR } from "src/api/treatment";

import { StockAdjustmentResponse } from "../types";

const StockAdjustmentDetailContext = createContext<{
  data: StockAdjustmentResponse | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}>({
  data: null,
  loading: true,
  error: null,
  refetch: () => { },
});

export const useStockAdjustmentDetail = () => useContext(StockAdjustmentDetailContext);

export const StockAdjustmentDetailProvider = ({ children }: { children: ReactNode }) => {
  const { id } = useParams<{ id: string }>();
  const url = id ? endpoints.stockAdjustment.get(id) : null;
  const { data, error, isLoading, mutate } = useGetSWR<StockAdjustmentResponse>(url || "");

  const normalizedData = data?.data || null;
  const normalizedError = error ? (error.message || "Failed to load stock adjustment details") : null;

  const value = useMemo(() => ({
    data: normalizedData,
    loading: isLoading,
    error: normalizedError,
    refetch: () => mutate(),
  }), [normalizedData, isLoading, normalizedError, mutate]);

  return (
    <StockAdjustmentDetailContext.Provider value={value}>
      {children}
    </StockAdjustmentDetailContext.Provider>
  );
}; 