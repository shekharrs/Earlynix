-- ==============================================================================
-- Earlynix Database Migration: 001_create_waitlist.sql
-- Description: Creates the waitlist table, constraints, indexes, RLS policies,
--              and updated_at trigger for early founding member registration.
-- ==============================================================================

-- 1. Create table
CREATE TABLE IF NOT EXISTS public.waitlist (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT NOT NULL,
    full_name TEXT,
    experience TEXT,
    preferred_role TEXT,
    source TEXT NOT NULL DEFAULT 'website',
    status TEXT NOT NULL DEFAULT 'pending',
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),

    -- Constraints
    CONSTRAINT waitlist_email_unique UNIQUE (email),
    CONSTRAINT waitlist_email_format CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
    CONSTRAINT waitlist_status_check CHECK (status IN ('pending', 'verified', 'accepted', 'rejected'))
);

-- 2. Indexes for fast lookup & reporting
CREATE INDEX IF NOT EXISTS idx_waitlist_email ON public.waitlist (email);
CREATE INDEX IF NOT EXISTS idx_waitlist_created_at ON public.waitlist (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_waitlist_status ON public.waitlist (status);

-- 3. Automatic updated_at trigger function
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS set_waitlist_updated_at ON public.waitlist;
CREATE TRIGGER set_waitlist_updated_at
    BEFORE UPDATE ON public.waitlist
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_updated_at();

-- 4. Row Level Security (RLS) Configuration
-- We enable RLS to prevent public scraping or unauthorized direct reads.
ALTER TABLE public.waitlist ENABLE ROW LEVEL SECURITY;

-- Deny all direct public SELECT access. The waitlist must never be readable by anonymous visitors.
DROP POLICY IF EXISTS "Deny public select" ON public.waitlist;
CREATE POLICY "Deny public select"
    ON public.waitlist
    FOR SELECT
    TO anon
    USING (false);

-- Privileged backend service-role has full access for serverless Cloudflare Pages Functions
DROP POLICY IF EXISTS "Service role full access" ON public.waitlist;
CREATE POLICY "Service role full access"
    ON public.waitlist
    FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);

-- Optional: If an architecture allows direct anon inserts via Supabase client,
-- an insert-only policy can be enabled. However, standard production routes via
-- the Cloudflare Pages Function (functions/api/waitlist.ts) using service_role.
-- DROP POLICY IF EXISTS "Allow anon inserts" ON public.waitlist;
-- CREATE POLICY "Allow anon inserts"
--     ON public.waitlist
--     FOR INSERT
--     TO anon
--     WITH CHECK (true);

COMMENT ON TABLE public.waitlist IS 'Earlynix founding member waitlist registrations.';
