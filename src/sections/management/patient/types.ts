export type ActionTypes<T> = {
  action: string;
  item: T;
};

export type TPatient = {
  id: string;
  staffId: string;
  studentId: string;
  patientCode: string;
  nameEn: string;
  nameKh?: string;
  gender?: string;
  nationality?: string;
  dob: number | null;
  maritalStatus?: string;
  phone1?: string;
  phone2?: string;
  email?: string;
  occupation?: string;
  children?: number;
  notes?: string;
  proCity?: string;
  district?: string;
  commune?: string;
  village?: string;
  proCityName?: string;
  districtName?: string;
  communeName?: string;
  villageName?: string;
  streetNumber?: string;
  houseNumber?: string;
  birthProCity?: string;
  birthDistrict?: string;
  birthCommune?: string;
  birthVillage?: string;
  birthProCityName?: string;
  birthDistrictName?: string;
  birthCommuneName?: string;
  birthVillageName?: string;
  allergies?: any;
  membershipType?: string;
  createdAt: number;
};

export type TInsertFieldCheckedIn = {
  hospitalId: string;
  campus: string;
  division: string;
  clinicId: string;
  clinicName: string;
  hospitalName: string;
  doctorName: string;
  patientId: string;
  patientCode: string;
  doctorId: string;
  patientName: string;
  gender: string;
  age: string;
  reasonForVisit: string;
  checkInDate: Date;
};

export type TInsertFieldStaffInfo = {
  id?: string;
  patientCode: string;
  nameEn: string;
  nameKh: string;
  gender: string;
  nationality: string;
  dob: Date | null;
  maritalStatus: string;
  phone1: string;
  phone2?: string;
  email?: string;
  staffId: string;
  position: string;
  department: string;
  division: string;
  company: string;
  campus: string;
  occupation?: string;
};

export type TInsertFieldStaffDeclaration = {
  id: string;
  patientId: string;
  patientName: string;
  cardId: string;
  name: string;
  gender: string;
  dob: Date;
};

export type TInsertFieldStudentInfo = {
  id?: string;
  patientId: string;
  studentId: string;
};

export type TPatientInfo = {
  name: string;
  avatarUrl?: string;
  email?: string;
  patientCode: string;
  age: string
  gender: string;
};

export type TProfileInfoProps<T> = {
  patient: T;
};

export const defaultPatient: TPatient = {
  id: '0',
  patientCode: '',
  staffId: '',
  studentId: '',
  nameEn: '',
  nameKh: '',
  gender: '',
  nationality: '',
  dob: null,
  maritalStatus: '',
  phone1: '',
  phone2: '',
  email: '',
  occupation: '',
  children: 0,
  notes: '',
  proCity: '',
  district: '',
  commune: '',
  village: '',
  proCityName: '',
  districtName: '',
  communeName: '',
  villageName: '',
  streetNumber: '',
  houseNumber: '',
  birthProCity: '',
  birthDistrict: '',
  birthCommune: '',
  birthVillage: '',
  birthProCityName: '',
  birthDistrictName: '',
  birthCommuneName: '',
  birthVillageName: '',
  allergies: [],
  createdAt: 0,
  membershipType: '',
};

export type TVitalSignForm = {
  id: string;
  weight: number;
  height: number;
  temperature: number;
  bpLeft: string;
  bpRight: string;
  pulse: string;
  rr: string;
  sao2: string;
  chiefComplaint: string;
  patientId: string;
  visitId: string;
};

export type TListVitalSignByPatientId = {
  id: string;
  createdBy: string;
  updatedBy: string;
  deletedBy: string;
  createdAt: number;
  updatedAt: number;
  deletedAt: number;
  visitId: string;
  patientId: string;
  weight: number;
  height: number;
  bmi: number;
  bpLeft: string;
  bpRight: string;
  pulse: string;
  rr: string;
  sao2: string;
  temperature: string;
  chiefComplaint: string;
  dynamicField: any;
};