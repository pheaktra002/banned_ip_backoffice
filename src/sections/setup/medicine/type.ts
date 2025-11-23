export type TInsertFieldMedicine = {
  id?: string;
  brandName: string;
  itemCode?: string;
  priceUsd: number;
  // priceRiel: number;
  medicineForm: string;
  medicineType: string;
  madeIn: string | null;
  strength: string | null;
  minStock: number;
  description: string;
  usage: string;
  compositionIds: Array<string>;
  genericId: string;
  genericName: string;
  classificationId: string;
  classificationName: string;
  takeMorning: number;
  takeAfternoon: number;
  takeEvening: number;
  takeNight: number;
  beforeMeal: boolean;
  afterMeal: boolean;
  withMeal: boolean;
  untilFinish: boolean;
  takeWhenNeed: boolean;
};
export interface GenericLookUpTypes {
  id: string;
  name: string;
}
export interface ClassificationLookUpTypes {
  id: string;
  name: string;
}
