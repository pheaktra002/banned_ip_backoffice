export type TTreatmentForm = {
    id: string;
    createdBy: string;
    updatedBy: string;
    deletedBy: string | null;
    createdAt: number;
    updatedAt: number;
    deletedAt: number | null;
    visitId: string;
    chiefComplaint: string | null;
    progressNote: string | null;
    subjective: string | null;
    objective: string | null;
    assessment: string | null;
    plan: string | null;
}

export type TTreatmentDiagnosisForm = {
    id: string | undefined;
    visitId: string;
    diagnosisId: string;
}