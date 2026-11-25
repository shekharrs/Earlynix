export type ExperienceLevel =
  | 'Student / Fresher'
  | '0–1 year'
  | '1–2 years'
  | '2–3 years';

export type PreferredRole =
  | 'Frontend Developer'
  | 'Backend Developer'
  | 'Full Stack Developer'
  | 'Software Development Engineer'
  | 'React Developer'
  | 'Node.js Developer'
  | 'Angular Developer'
  | 'Python Developer'
  | 'Other';

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  isDuplicate?: boolean;
  error?: string;
}
