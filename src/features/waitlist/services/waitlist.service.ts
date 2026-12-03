import { WaitlistInput } from '../schemas/waitlist.schema';
import { WaitlistSubmissionResult } from '../types/waitlist.types';

const WAITLIST_ENDPOINT = '/api/v1/waitlist';

export async function submitWaitlistRegistration(
  data: WaitlistInput
): Promise<WaitlistSubmissionResult> {
  try {
    const response = await fetch(WAITLIST_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: data.email,
        fullName: data.fullName || null,
        experience: data.experience || null,
        preferredRole: data.preferredRole || null,
        hp_field: data.hp_field || '',
      }),
    });

    const result = await response.json().catch(() => null);

    if (response.ok && result?.success) {
      return {
        success: true,
        message:
          result.message ||
          "You're on the Earlynix founding waitlist. We'll contact you when your early access is ready.",
        isDuplicate: result.isDuplicate || false,
        registeredEmail: data.email,
      };
    }

    if (result?.isDuplicate) {
      return {
        success: true,
        message: "You're already on the waitlist. We'll keep you updated.",
        isDuplicate: true,
        registeredEmail: data.email,
      };
    }

    return {
      success: false,
      message:
        result?.message ||
        'Unable to complete registration. Please verify your email and try again.',
    };
  } catch (error) {
    console.warn('Waitlist API request failed:', error);

    return {
      success: false,
      message:
        'A network connection error occurred. Please check your connection and try again.',
    };
  }
}
