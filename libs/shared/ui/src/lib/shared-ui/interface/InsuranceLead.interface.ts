export interface InsuranceLead {
  id?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  zipCode: string;
  dateOfBirth?: string;
  state?: string;
  maritalStatus?: string;
  coverages: string[];
  contactMethod?: 'phone' | 'email' | 'text';
  bestTime?: 'morning' | 'afternoon' | 'evening';
  status?: 'new' | 'contacted' | 'closed';
  createdAt?: Date;
}
