import { inputListType } from 'src/components/customize/input-list';

/**
 * Returns the hospital form field definitions
 */
export function getHospitalFormFields(): inputListType[] {
    return [
        { name: 'name', label: 'Name', type: 'text', required: true },
        { name: 'logo', label: 'Logo (200x200 recommended)', type: 'image' },
        { name: 'email', label: 'Email', type: 'email', width: { md: 6 } },
        { name: 'website', label: 'Website', type: 'text', width: { md: 6 } },
        { name: 'phone1', label: 'Phone 1', type: 'text', required: true, width: { md: 6 } },
        { name: 'phone2', label: 'Phone 2', type: 'text', width: { md: 6 } },
        { name: 'fax', label: 'Fax', type: 'text' },
        { name: 'extension', label: 'Extension', type: 'text' },
        { name: 'address', label: 'Address', type: 'text', rows: 3, required: true },
    ];
} 