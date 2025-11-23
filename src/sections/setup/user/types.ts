export enum userStatues {
  ACTIVE = 1,
  INACTIVE = 0,
  BLOCKED = -1
}
// Common interfaces for form handling
export interface FormProps {
  onDone?: VoidFunction;
  onClose: VoidFunction;
  onError?: (error: string) => void;
}

// Base user field types
export interface BaseUserFields {
  id?: string | number;
  username: string;
  firstName: string;
  lastName: string;
  gender: string;
  email?: string;
  phone?: string;
}

// Role type definition
export interface Role {
  id: string | number;
  authority: string;
}

// Type for form role list entries
export interface FormRole {
  id: string;
  authority: string;
}

// File handling for images
export interface ImageFile {
  file?: File;
  preview?: string;
  path?: string;
}

// User model interface
export interface User extends BaseUserFields {
  id: number;
  gender: "M" | "F";
  dob?: string | Date | null;
  cardId?: string;
  position?: string;
  state: number;
  campus: string;
  extraAttributes?: Record<string, any> | null;
  authoritySet?: string[];
  roleList?: Role[];
  profilePath?: string;
  signaturePath?: string;

  // Timestamps
  createdAt?: number;
  updatedAt?: number;
  lastLogin?: number;
  changedPasswordAt?: number;

  // Authentication related properties
  attempted?: number;
  lockUntil?: number | null;
  isNeedChangePwd?: boolean;
  accountNonExpired?: boolean;
  accountNonLocked?: boolean;
  credentialsNonExpired?: boolean;
  enabled?: boolean;
}

// Default user object for initialization
export const initUser: User = {
  id: 0,
  username: '',
  firstName: '',
  lastName: '',
  gender: 'M',
  state: 1,
  cardId: '',
  position: '',
  dob: null,
  roleList: [],
  campus: '',
};

// User form values
export interface UserFormValues extends BaseUserFields {
  cardId: string;
  position: string;
  state: string;
  roleList: FormRole[];
  profile?: ImageFile;
  signature?: ImageFile;
  dob?: Date | null;
  campus: string;
}

// Password change form values
export interface PasswordChangeFormValues {
  currentPassword: string;
  password: string;
  confirmPassword: string;
}

// User form props
export interface UserFormProps extends FormProps {
  currentEvent: User | null;
  roles: Role[];
  hideSentitive: boolean;
}

// Password change form props
export interface PasswordChangeFormProps extends FormProps {
  userId?: number;
  username?: string;
  forceLogoutAfterChange?: boolean;
}

// Server response interface
export interface UserResponse extends Omit<User, 'roleList' | 'authoritySet' | 'dob'> {
  dob: number;
  photo: string;
  grantedAuthorityList: any | null;
  authoritySet: any | null;
  roleList: any | null;
  authorities: any | null;
}