import { createBrowserClient } from "@supabase/ssr";

// Returns null if Supabase keys are not set yet, so the site still runs locally.
export function getSupabaseBrowser() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createBrowserClient(url, key);
}
