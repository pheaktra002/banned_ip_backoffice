export type ICompleteTest = {
  title:string,
  children:ICTItem[]
};
export type ICTTableRow = string[];

export type ICTInfoTable = {
  title?:string,
  thead?:string[],
  tbody:ICTTableRow[]
};
export type ICTSubItem = {
  title:string,
  value:string,
  status?:string,
  type?:string,
  ref?:string,
  info?:ICTInfoTable,
};

export type ICTItem = {
  title:string,
  children:ICTSubItem[],
};

