export interface TrainingPackage {
  id: number;
  name: string;
  description: string;
  features: string;
  formatted_price: number;
  duration_in_days: number;
  package_type: string;
  training_type: string;
  duration: string;
  status: string;
  extra: string;
  formatted_start_date: string;
  formatted_end_date: string;
}

export interface TrainingPackageState {
  trainingPackage: TrainingPackage | null;
  hasHydrated: boolean;
  setTrainingPackage: (trainingPackage: TrainingPackage) => void;
  setHasHydrated: (val: boolean) => void;
}

export interface TrainingPackageData {
  id: number;
  name: string;
  description: string;
  features: string;
  formatted_price: number;
  duration_in_days: number;
  package_type: string;
  training_type: string;
  duration: string;
  status: string;
  extra: string;
  formatted_start_date: string;
  formatted_end_date: string;
}

export interface TasterSessionBookings {
  id: number;
  user_id: number;
  first_name: string;
  last_name: string;
  athlete_full_name: string;
  email: string;
  phone: string;
  role: string;
  birth_date: Date;
  taster_session_date: Date;
  health_issues: string;
  created_at: Date;
  updated_at: Date;
  extra: string;
  registration_confirmation: boolean;
  training_package_id: number;
  policy_agreement: boolean;
  status: string;
  start_time: Date;
  location: string;
  emergency_contact_name: string;
  emergency_contact_phone: string;
  referral_source: string;
  internal_notes: string;
  reminder_sent_at: string;
  coach_id: number;
  requester_type: string;
}

export interface TrainingPackagesResponse {
  message: string;
  data: TasterSessionBookings;
}

export interface TrainingPackageDataResponse {
   message: string;
  data: TrainingPackageData[];
}