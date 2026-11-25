import { z } from 'zod';

export const experienceOptions = [
  'Student / Fresher',
  '0–1 year',
  '1–2 years',
  '2–3 years',
] as const;

export const roleOptions = [
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'Software Development Engineer',
  'React Developer',
  'Node.js Developer',
  'Angular Developer',
  'Python Developer',
  'Other',
] as const;

export const waitlistSchema = z.object({
  email: z
    .string()
    .min(1, 'Email address is required')
    .email('Please enter a valid email address')
    .max(255, 'Email must be under 255 characters')
    .transform((val) => val.trim().toLowerCase()),
  fullName: z
    .string()
    .max(100, 'Name must be under 100 characters')
    .optional()
    .or(z.literal('')),
  experience: z
    .enum(experienceOptions, {
      errorMap: () => ({ message: 'Please select a valid experience range' }),
    })
    .optional()
    .or(z.literal('')),
  preferredRole: z
    .enum(roleOptions, {
      errorMap: () => ({ message: 'Please select a valid role' }),
    })
    .optional()
    .or(z.literal('')),
  // Honeypot field - must remain empty
  hp_field: z.string().max(0, 'Bot detected').optional().or(z.literal('')),
});

export type WaitlistInput = z.infer<typeof waitlistSchema>;
