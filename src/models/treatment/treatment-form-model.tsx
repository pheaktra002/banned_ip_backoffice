import { VisitDTO } from './visit-dto';
import { PatientDTO } from './patient-dto';
import { ServiceDTO } from './service-dto';
import { FollowUpDTO } from './followup-dto';
import { DiagnosisDTO } from './diagnosis-dto';
import { TreatmentDTO } from './treatment-dto';
import { PrescriptionDTO } from './prescription-dto';
import { PatientVitalSignDTO } from './vital-sign-dto';
import { LaboratoryRequestMainDTO } from './laboratory-main-dto';

export interface TreatmentForm {
  treatment: TreatmentDTO | null;
  patient: PatientDTO | null;
  diagnosis: DiagnosisDTO[] | [] | null;
  prescription: PrescriptionDTO | null;
  service: ServiceDTO[] | [] | null;
  followup: FollowUpDTO[] | [] | null;
  vitalSigns: PatientVitalSignDTO[] | [] | null;
  requestTest: LaboratoryRequestMainDTO | null;
  visit: VisitDTO | null;
  visitHistory: VisitDTO[] | null;
}
