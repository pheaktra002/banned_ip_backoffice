
export type ILabelValue = {
  id?:number;
  label: string;
  value: string;
  checked?: boolean;
};
export type IMedicalTestTable = {
  label: string;
  value: string;
  children:ILabelValue[],
  checkedList?:any;
  handleCheckboxClick?:any;
};
