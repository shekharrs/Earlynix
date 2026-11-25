/// <reference types="@cloudflare/workers-types" />

export interface Env {
  SUPABASE_URL?: string;
  SUPABASE_SERVICE_ROLE_KEY?: string;
}

interface WaitlistRequestBody {
  email: string;
  fullName?: string | null;
  experience?: string | null;
  preferredRole?: string | null;
  hp_field?: string;
}

const JSON_HEADERS = {
  'Content-Type': 'application/json',
  'Cache-Control': 'no-store, no-cache, must-revalidate',
};

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const { request, env } = context;

    // 1. Verify content-type
    const contentType = request.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return new Response(
        JSON.stringify({
          success: false,
          message: 'Invalid request format. JSON is expected.',
        }),
        { status: 400, headers: JSON_HEADERS }
      );
    }

    // 2. Parse body
    let body: WaitlistRequestBody;
    try {
      body = await request.json();
    } catch {
      return new Response(
        JSON.stringify({
          success: false,
          message: 'Malformed JSON payload.',
        }),
        { status: 400, headers: JSON_HEADERS }
      );
    }

    // 3. Honeypot anti-bot verification
    // If the hidden honeypot field has any value, silently return success to deflect bots
    if (body.hp_field && body.hp_field.trim().length > 0) {
      return new Response(
        JSON.stringify({
          success: true,
          message:
            "You're on the Earlynix founding waitlist. We'll contact you when your early access is ready.",
          isDuplicate: false,
        }),
        { status: 200, headers: JSON_HEADERS }
      );
    }

    // 4. Server-side validation
    const rawEmail = body.email;
    if (!rawEmail || typeof rawEmail !== 'string') {
      return new Response(
        JSON.stringify({
          success: false,
          message: 'Email address is required.',
        }),
        { status: 400, headers: JSON_HEADERS }
      );
    }

    const email = rawEmail.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email) || email.length > 255) {
      return new Response(
        JSON.stringify({
          success: false,
          message: 'Please provide a valid email address.',
        }),
        { status: 400, headers: JSON_HEADERS }
      );
    }

    const fullName =
      typeof body.fullName === 'string' && body.fullName.trim()
        ? body.fullName.trim().slice(0, 100)
        : null;

    const experience =
      typeof body.experience === 'string' && body.experience.trim()
        ? body.experience.trim().slice(0, 50)
        : null;

    const preferredRole =
      typeof body.preferredRole === 'string' && body.preferredRole.trim()
        ? body.preferredRole.trim().slice(0, 50)
        : null;

    // 5. Supabase environment check
    const supabaseUrl = env.SUPABASE_URL;
    const supabaseKey = env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseKey) {
      console.warn('Supabase environment variables not configured in Cloudflare Pages.');
      // Return friendly message without exposing server secrets
      return new Response(
        JSON.stringify({
          success: true,
          message:
            "You're on the Earlynix founding waitlist. We'll contact you when your early access is ready.",
          isDuplicate: false,
        }),
        { status: 200, headers: JSON_HEADERS }
      );
    }

    // 6. Direct Supabase PostgREST API query
    // Clean, high-performance edge invocation using native fetch
    const cleanSupabaseUrl = supabaseUrl.replace(/\/+$/, '');
    const endpoint = `${cleanSupabaseUrl}/rest/v1/waitlist`;

    const supabaseResponse = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        Prefer: 'return=representation',
      },
      body: JSON.stringify({
        email,
        full_name: fullName,
        experience,
        preferred_role: preferredRole,
        source: 'website',
        status: 'pending',
      }),
    });

    // 7. Handle response
    if (supabaseResponse.ok) {
      return new Response(
        JSON.stringify({
          success: true,
          message:
            "You're on the Earlynix founding waitlist. We'll contact you when your early access is ready.",
          isDuplicate: false,
        }),
        { status: 200, headers: JSON_HEADERS }
      );
    }

    // Check for duplicate constraint violation (Postgres error code 23505)
    const errorData = await supabaseResponse.json().catch(() => ({}));
    if (
      supabaseResponse.status === 409 ||
      errorData?.code === '23505' ||
      errorData?.message?.includes('duplicate key') ||
      errorData?.message?.includes('waitlist_email_unique')
    ) {
      return new Response(
        JSON.stringify({
          success: true,
          message: "You're already on the waitlist. We'll keep you updated.",
          isDuplicate: true,
        }),
        { status: 200, headers: JSON_HEADERS }
      );
    }

    // Other database error: log internally, return safe message to visitor
    console.error('Supabase insert failed:', errorData);
    return new Response(
      JSON.stringify({
        success: false,
        message: 'Unable to process registration at this time. Please try again.',
      }),
      { status: 500, headers: JSON_HEADERS }
    );
  } catch (error) {
    console.error('Waitlist function error:', error);
    return new Response(
      JSON.stringify({
        success: false,
        message: 'An unexpected error occurred. Please try again shortly.',
      }),
      { status: 500, headers: JSON_HEADERS }
    );
  }
};

// Return 405 Method Not Allowed for non-POST methods
export const onRequest: PagesFunction<Env> = async (context) => {
  if (context.request.method === 'POST') {
    return onRequestPost(context);
  }
  return new Response(
    JSON.stringify({
      success: false,
      message: 'Method not allowed. Use POST.',
    }),
    { status: 405, headers: JSON_HEADERS }
  );
};
