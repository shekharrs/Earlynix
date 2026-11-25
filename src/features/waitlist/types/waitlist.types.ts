export interface WaitlistRecord {
  id: string;
  email: string;
  full_name?: string | null;
  experience?: string | null;
  preferred_role?: string | null;
  source: string;
  status: 'pending' | 'verified' | 'accepted';
  created_at: string;
  updated_at: string;
}

export interface WaitlistSubmissionResult {
  success: boolean;
  message: string;
  isDuplicate?: boolean;
  registeredEmail?: string;
  positionEstimate?: number;
}
