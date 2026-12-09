import { createServerClient } from '@supabase/ssr';
import type { SupabaseClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';
import type { Database } from '@/lib/supabase/database';

export type AppSupabaseClient = SupabaseClient<Database>;

export async function createClient(): Promise<AppSupabaseClient | null> {
  const cookieStore = await cookies();

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // Return null if credentials are not configured
  if (!supabaseUrl || !supabaseAnonKey || 
      supabaseUrl.includes('your-project-url') || 
      supabaseAnonKey.includes('your-anon-key')) {
    return null;
  }

  // @supabase/ssr 0.6 puts the schema in the 3rd SupabaseClient slot. supabase-js 2.97
  // reads that slot as a schema name, so the generic collapses every query to never.
  return createServerClient<Database>(
    supabaseUrl,
    supabaseAnonKey,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet: { name: string; value: string; options: Parameters<typeof cookieStore.set>[2] }[]) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // no-op in Server Components
          }
        },
      },
    }
  ) as unknown as AppSupabaseClient;
}
