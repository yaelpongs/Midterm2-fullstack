export interface PersonalInfo {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  dateOfBirth: string;
  occupation: string;
  company: string;
  emergencyContact: string;
  emergencyPhone: string;
  picture?: string;
}

export const initialPersonalInfo: PersonalInfo = {
  id: '',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  dateOfBirth: '',
  occupation: '',
  company: '',
  emergencyContact: '',
  emergencyPhone: '',
  picture: '',
};