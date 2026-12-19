(function () {
  const SUPABASE_URL = "https://ocjmxncpuxznhuqqddmjj.supabase.co";

  const SUPABASE_PUBLISHABLE_KEY =
    "sb_publishable_Zk5mzuNVzHe0FATdPuT9Bw_DBM_UmFU";

  if (!window.supabase) {
    console.error("Supabase library did not load.");
    return;
  }

  window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
  );

  console.log("Supabase client initialized.");
})();
