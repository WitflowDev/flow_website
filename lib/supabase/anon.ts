import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/lib/supabase/database';

/** Anon client for public reads. Respects RLS and storage policies. */
export function createAnonClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (
    !url ||
    !key ||
    url.includes('your-project-url') ||
    key.includes('your-anon-key')
  ) {
    return null;
  }

  return createClient<Database>(url, key, { auth: { persistSession: false } });
}
