import { createClient } from "@supabase/supabase-js";

const supabaseUrl = (import.meta as any).env.VITE_SUPABASE_URL || "https://uuuzgiozpmyeyauscuyi.supabase.co";
const supabaseAnonKey = (import.meta as any).env.VITE_SUPABASE_ANON_KEY || "sb_publishable_-qg1_NEm1YXMWZow3MCWPA_1rlEu2Z2";

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn("Supabase credentials missing. Forms will fail to sync unless configured.");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

