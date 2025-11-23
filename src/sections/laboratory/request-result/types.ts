export enum ResultDataType {
  NUMERIC = 'NUMERIC',
  TEXT = 'TEXT',
  SELECT_RESULT_SET = 'SELECT_RESULT_SET',
}

export interface ResultOption {
  result: string;
  resultCode: string;
}

export enum IsAbnormalStatus {
  ABNORMAL = 'Abnormal',
  NORMAL = 'Normal',
  UNDEFINED = 'undefined',
}

export type NormalRangeDataT = {
  normalRangeType: string;
  conditionalValue: number | 0;
  conditionalOperator: string | '';
  normalRangeLessThan: number | 0;
  normalRangeUpperThan: number | 0;
};

export interface LaboratoryResultObject {
  section: LaboratoryResult[];
}

export interface LaboratoryResult {
  id: string;
  visitId: string;
  requestDetailId: string;
  batchNumber: number;
  testLocation: string;
  result?: string | null;
  resultDate?: string;
  normalRange?: string;
  isAbnormal?: boolean;
  labTechnician?: string;
  isCompleted?: boolean;
  completedDate?: string;
  completedBy?: string;
  isValidate?: boolean;
  validateDate?: string;
  validateBy?: string;
  toReport?: boolean;
  isPrinted?: boolean;
  rerun?: boolean;
  rerunComment?: string;
  isActive?: boolean;
  testName?: string;
  resultComment?: string;
  sepcimentComment?: string;
  sampleType?: string;
  sampleSource?: string;
  resultSet?: string;
  specimenCommentSet?: string;
  resultCommentSet?: string;
  resultDataType: string;
}

export type ListSubResultT = {
  id: string;
  requestId: string;
  visitId: string;
  requestMainId: string;
  testId: string;
  mainTestName: string;
  requestDetailId: string;
  batchNumber: number;
  testLocation: string;
  result: string | null;
  resultDate: string | null;
  normalRange: string | null;
  isAbnormal: boolean;
  labTechnician: string | null;
  isCompleted: boolean;
  completedDate: string | null;
  completedBy: string | null;
  isValidate: boolean;
  validateDate: string | null;
  validateBy: string | null;
  toReport: string | null;
  unit: string;
  isPrinted: boolean;
  rerun: boolean;
  rerunComment: string | null;
  isActive: boolean;
  testName: string;
  resultComment: string | null;
  specimenComment: string | null;
  sampleType: string;
  sampleSource: string;
  resultSet: string | null;
  specimenCommentSet: string | null;
  resultCommentSet: string | null;
  resultDataType: string | number;
  createdBy: string;
  updatedBy: string | null;
  createdAt: number;
  updatedAt: number | null;
  precision: string | null;
};

export type RequestResultViewT<T extends string = string> = {
  [K in T]: Array<ListSubResultT>;
};
