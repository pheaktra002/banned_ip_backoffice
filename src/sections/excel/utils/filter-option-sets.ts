import { useCampusLookup } from "src/api/lookup/use-campus-lookup";
import {useReagentLookup} from "src/api/lookup/use-reagent-lookup";
import { useMedicineLookup } from "src/api/lookup/use-medicine-lookup";

// Helper function to clean and deduplicate options
const cleanAndDeduplicateOptions = (options: { value: string; label: string }[]) => {
  const seen = new Set<string>();
  return options
    .map(option => ({
      value: option.value?.toString().trim() || '',
      label: option.label?.toString().trim() || ''
    }))
    .filter(option => {
      // Filter out empty values and duplicates
      if (!option.value || !option.label || seen.has(option.value)) {
        return false;
      }
      seen.add(option.value);
      return true;
    });
};

export const useFilterOptionSets = () => {
  const { searchList: campusList } = useCampusLookup();
  const { searchList: drugNameList } = useMedicineLookup();
  const { searchList: reagentNameList } = useReagentLookup();
  // Clean and deduplicate the options
  const cleanedCampusList = cleanAndDeduplicateOptions(campusList || []);
  const cleanedDrugNameList = cleanAndDeduplicateOptions(drugNameList || []);
  const cleanedReagentNameList = cleanAndDeduplicateOptions(reagentNameList || []);


  return {
    campuses: [
      { value: 'All', label: 'All Campuses' },
      ...cleanedCampusList
    ],
    transferType: [
      { value: 'OUT', label: 'Out' },
      { value: 'IN', label: 'In' },
    ],

    drugName: [
      { value: 'All', label: 'All Drug Names' },
      ...cleanedDrugNameList
    ],
    reagentName: [
      { value: 'All', label: 'All Reagent Names' },
      ...cleanedReagentNameList
    ],

    paymentStatus: [
      { value: 'All', label: 'All Status' },
      { value: 'Paid', label: 'Paid' },
      { value: 'Pending', label: 'Pending' },
      { value: 'Overdue', label: 'Overdue' },
      { value: 'Cancelled', label: 'Cancelled' },
    ],

    appointmentStatus: [
      { value: 'All', label: 'All Status' },
      { value: 'Scheduled', label: 'Scheduled' },
      { value: 'Completed', label: 'Completed' },
      { value: 'Cancelled', label: 'Cancelled' },
      { value: 'No-Show', label: 'No-Show' },
    ],

    stockStatus: [
      { value: 'All', label: 'All Status' },
      { value: 'In-Stock', label: 'In Stock' },
      { value: 'Low-Stock', label: 'Low Stock' },
      { value: 'Out-of-Stock', label: 'Out of Stock' },
    ],
  };
};
