import { z } from 'zod';

export const experienceOptions = [
  'Student / Fresher',
  '0–2 years (Junior)',
  '2–5 years (Mid-level)',
  '5–8 years (Senior)',
  '8+ years (Staff / Lead)',
] as const;

export const roleOptions = [
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'Software Engineer (SDE)',
  'Mobile Developer',
  'DevOps / Platform Engineer',
  'Data / AI / ML Engineer',
  'Engineering Manager / Tech Lead',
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
