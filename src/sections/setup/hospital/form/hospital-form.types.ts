export interface HospitalFormValues {
    name: string;
    phone1: string;
    address: string;
    email?: string;
    website?: string;
    fax?: string;
    extension?: string;
    phone2?: string;
    logo?: LogoFile;
}

export interface LogoFile {
    path?: string;
    preview?: string;
    data?: string;
    contentType?: string;
    filename?: string;
    file?: File;
}

export interface HospitalData extends HospitalFormValues {
    id: string | null;
    logoPath: string | null;
} 