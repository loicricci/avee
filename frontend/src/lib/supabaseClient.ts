import { createClient } from "@supabase/supabase-js";
import { USE_MOCK_DATA } from "./mockConfig";

// Import mock implementation
import { supabase as mockSupabase, getAccessToken as mockGetAccessToken } from "./mockSupabase";

// Use mock or real Supabase based on configuration
let _supabase: any;

if (USE_MOCK_DATA) {
  _supabase = mockSupabase;
  console.log("🎭 Using MOCK Supabase client");
} else {
  _supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
        // Suppress storage errors when there's no valid refresh token
        storageKey: 'supabase.auth.token',
      }
    }
  );
  console.log("✅ Using REAL Supabase client");
}

export const supabase = _supabase;

/**
 * Get the current user's access token for API requests
 */
export async function getAccessToken(): Promise<string> {
  if (USE_MOCK_DATA) {
    return await mockGetAccessToken();
  }
  
  const { data: { session } } = await supabase.auth.getSession();
  if (!session?.access_token) {
    throw new Error("Not authenticated");
  }
  return session.access_token;
}
