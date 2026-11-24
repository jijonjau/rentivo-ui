interface AgencyResponse {
  id: number;
  agencyName: string;
  registrationNumber: string;
  email: string;
  phoneNumber: string;
  physicalAddress: string;
  verificationStatus: string;
  status: string;
  hasRegistrationDocument: boolean;
  createdAt: string;
  updatedAt: string;
}

interface CreateAgencyFormData {
  agencyName: string;
  registrationNumber: string;
  email: string;
  phoneNumber: string;
  physicalAddress: string;
  registrationDocument: FileList;
}
