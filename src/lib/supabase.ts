import { createClient } from "@supabase/supabase-js";

// Server-side client. Uses the service role key so it can only ever be
// imported from server code (API routes / server actions) - never expose
// SUPABASE_SERVICE_ROLE_KEY to the browser.
export function getSupabaseServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    throw new Error(
      "Missing Supabase env vars. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY."
    );
  }

  return createClient(url, serviceKey, {
    auth: { persistSession: false },
  });
}
