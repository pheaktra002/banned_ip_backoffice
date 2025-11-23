export interface MainValueList {
    id: string;
    abbreviation?: string;
    nameEn: string;
    nameKh?: string;
    type: string;
    parent?: string | null;
    value?: string | null;
    ordinal?: number | null;
    name?: string; // Display name for the list
    dynamicValue?: string; // Value shown in the table
  }
  
  export const blankMainValueList: MainValueList = {
    id: '',
    abbreviation: '',
    nameEn: '',
    nameKh: '',
    type: '',
    parent: '',
    value: '',
    ordinal: null,
    name: '',
  };