import React, { useMemo, useContext, useReducer, createContext } from 'react';

import { endpoints } from 'src/utils/axios';

import { useGetSWR } from 'src/api/treatment';
import { TreatmentForm } from 'src/models/treatment/treatment-form-model';

// Define the state structure
interface TreatmentState {
  data: TreatmentForm;
  loading: boolean;
  error: any;
  activeTab: string;
  soapTab: string;
  labTab: string;
  dxRxTab: string;
  serviceTab: string;
  followUpTab: string;
  isSubmitting: boolean;
  soapFormValues?: any;
}

const blankTreatment: TreatmentForm = {
  treatment: null,
  patient: null,
  diagnosis: [],
  prescription: null,
  service: [],
  followup: [],
  vitalSigns: [],
  requestTest: null,
  visit: null,
  visitHistory: null,
};

// Define all possible action types
export type TreatmentAction =
  | { type: 'FETCH_SUCCESS'; payload: any }
  | { type: 'FETCH_ERROR'; payload: any }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'CHANGE_TAB'; payload: string }
  | { type: 'CHANGE_SOAP_TAB'; payload: string }
  | { type: 'CHANGE_DXRX_TAB'; payload: string }
  | { type: 'CHANGE_LAB_TAB'; payload: string }
  | { type: 'CHANGE_SERVICE_TAB'; payload: string }
  | { type: 'CHANGE_FOLLOWUP_TAB'; payload: string }
  | { type: 'SET_SOAP_SUBMITTING'; payload: boolean }
  | { type: 'SOAP_SUBMIT_SUCCESS'; payload: any }
  | { type: 'SAVE_SOAP_FORM_VALUES'; payload: any }
  | { type: 'CLEAR_SOAP_FORM_VALUES' }
  | { type: 'RESET_STATE' };

// Context type definition
interface TreatmentContextType {
  state: TreatmentState;
  dispatch: React.Dispatch<TreatmentAction>;
  refreshData: () => void;
}

// Create the context
const TreatmentContext = createContext<TreatmentContextType | null>(null);

// Reducer function to handle all state changes
const treatmentReducer = (state: TreatmentState, action: TreatmentAction): TreatmentState => {
  switch (action.type) {
    case 'FETCH_SUCCESS':
      return {
        ...state,
        data: action.payload,
        loading: false,
        error: null,
      };
    case 'FETCH_ERROR':
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload,
      };
    case 'CHANGE_TAB':
      return {
        ...state,
        activeTab: action.payload,
      };
    case 'CHANGE_SOAP_TAB':
      return {
        ...state,
        soapTab: action.payload,
      };
    case 'CHANGE_LAB_TAB':
      return {
        ...state,
        labTab: action.payload,
      };
    case 'CHANGE_DXRX_TAB':
      return {
        ...state,
        dxRxTab: action.payload,
      };
    case 'CHANGE_SERVICE_TAB':
      return {
        ...state,
        serviceTab: action.payload,
      };
    case 'CHANGE_FOLLOWUP_TAB':
      return {
        ...state,
        followUpTab: action.payload,
      };
    case 'SET_SOAP_SUBMITTING':
      return {
        ...state,
        isSubmitting: action.payload,
      };
    case 'SAVE_SOAP_FORM_VALUES':
      return {
        ...state,
        soapFormValues: action.payload,
      };

    case 'CLEAR_SOAP_FORM_VALUES':
      return {
        ...state,
        soapFormValues: null,
      };
    case 'SOAP_SUBMIT_SUCCESS':
      return {
        ...state,
        data: {
          ...state.data,
          treatment: action.payload.data || action.payload.treatment || state.data.treatment,
        },
        isSubmitting: false,
      };
    case 'RESET_STATE':
      return initialState;
    default:
      return state;
  }
};

// Initial state
const initialState: TreatmentState = {
  data: blankTreatment,
  loading: true,
  error: null,
  activeTab: 't0',
  soapTab: 't0',
  dxRxTab: 't0',
  labTab: 't0',
  serviceTab: 't0',
  followUpTab: 't0',
  soapFormValues: null,
  isSubmitting: false,
};

// Provider component
export const TreatmentProvider: React.FC<{ children: React.ReactNode; visitId: string }> = ({
  children,
  visitId,
}) => {
  const [state, dispatch] = useReducer(treatmentReducer, initialState);

  // Fetch treatment data
  const { data, mutate } = useGetSWR(endpoints.visit.get(visitId));

  // Update state when data changes
  React.useEffect(() => {
    if (data) {
      dispatch({ type: 'FETCH_SUCCESS', payload: data.data });
    }
  }, [data]);


  // Memoize the context value to prevent unnecessary re-renders
  const contextValue = useMemo(
    () => ({ state, dispatch, refreshData: mutate }),
    [state, dispatch, mutate]
  );

  return <TreatmentContext.Provider value={contextValue}>{children}</TreatmentContext.Provider>;
};

// Custom hook to use the treatment context
export const useTreatment = () => {
  const context = useContext(TreatmentContext);
  if (!context) {
    throw new Error('useTreatment must be used within a TreatmentProvider');
  }
  return context;
};
