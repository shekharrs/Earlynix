import { WaitlistInput } from '../schemas/waitlist.schema';
import { WaitlistSubmissionResult } from '../types/waitlist.types';

export async function submitWaitlistRegistration(
  data: WaitlistInput
): Promise<WaitlistSubmissionResult> {
  try {
    // 1. In standard production and wrangler dev, send POST to /api/waitlist
    const response = await fetch('/api/waitlist', {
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

    // Friendly fallback for duplicates or non-200 responses with safe message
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
    // Local dev without running Cloudflare Wrangler proxy:
    // If the fetch fails because /api/waitlist 404s/fails in standalone Vite,
    // provide an informative, graceful fallback for development testing
    console.warn('Waitlist API request failed:', error);

    // If simulating in purely standalone client dev mode:
    if (import.meta.env.DEV) {
      console.info(
        '[DEV MODE] Simulate successful waitlist registration for testing UI states.'
      );
      // Simulate network latency
      await new Promise((res) => setTimeout(res, 600));

      const isMockDuplicate = data.email.includes('duplicate');
      if (isMockDuplicate) {
        return {
          success: true,
          message: "You're already on the waitlist. We'll keep you updated.",
          isDuplicate: true,
          registeredEmail: data.email,
        };
      }

      return {
        success: true,
        message:
          "You're on the Earlynix founding waitlist. We'll contact you when your early access is ready.",
        isDuplicate: false,
        registeredEmail: data.email,
      };
    }

    return {
      success: false,
      message:
        'A network connection error occurred. Please check your connection and try again.',
    };
  }
}
