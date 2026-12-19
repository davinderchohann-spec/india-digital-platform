
const SUPABASE_URL = "https://ocjmxncpuxznhuqqddmjj.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_Zk5mzuNVzHe0FATdPuT9Bw_DBM_UmFU";

// Supabase client library
const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

console.log("India Digital Platform: Supabase client initialized");
