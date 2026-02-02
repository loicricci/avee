/**
 * Application Configuration
 * 
 * Set USE_MOCK_DATA to true to run the app with static mock data
 * Set USE_MOCK_DATA to false to use the real backend
 */

// ⚠️ TOGGLE THIS TO SWITCH BETWEEN MOCK AND REAL API
export const USE_MOCK_DATA = true;

export const config = {
  useMockData: USE_MOCK_DATA,
  apiBase: USE_MOCK_DATA ? "" : (process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8000"),
  supabase: {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL || "",
    anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "",
  },
};

console.log(`🎭 Application Mode: ${USE_MOCK_DATA ? "MOCK DATA (Static Demo)" : "REAL API"}`);
