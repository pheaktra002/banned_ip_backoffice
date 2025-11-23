export type TInsertFieldClinic = {
  id?: string;
  name: string;
  address: string;
  hospitalId: string | null; // ID of the hospital
  hospitalName: string; // Name of the hospital
};

export interface HospitalLookUpTypes {
  id: string;
  name: string;
}
