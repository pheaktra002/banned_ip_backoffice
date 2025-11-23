import { Role } from './role';

export interface User {
  id?: number;
  username: string;
  password?: string;
  firstName: string;
  lastName: string;
  dob: Date | null;
  email: string;
  phone: string;
  gender: 'M' | 'F';
  isNeedChangePwd: boolean | null;
  state: number;
  cardId: string;
  authoritySet: string[];
  position: string;
  roleList?: Role[];
}

export const initUser: User = {
  id: 0,
  username: '',
  password: '',
  firstName: '',
  lastName: '',
  dob: new Date(),
  email: '',
  authoritySet: [''],
  phone: '',
  gender: 'M',
  isNeedChangePwd: false,
  state: 1,
  cardId: '',
  position: '',
  roleList: [],
};
