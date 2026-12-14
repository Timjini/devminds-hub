export type RequesterType = "athlete" | "parent";

export interface TasterSessionRequest {
  trainingPackageId: number;
  requesterType: RequesterType;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  birthDate: string;
  athleteFullName?: string;
  tasterSessionDate: string;
  healthIssues?: string;
  registrationConfirmation?: boolean;
  policyAgreement: boolean;
}

export interface TasterSessionResponse {
  id: string | number;
  message?: string;
}