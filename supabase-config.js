(function () {
  const SUPABASE_URL = "https://ocjmxncpuxznhuqddmjj.supabase.co";

  const SUPABASE_PUBLISHABLE_KEY =
    "sb_publishable_Zk5mzuNVzHe0FATdPuT9Bw_DBM_UmFU";

  if (!window.supabase) {
    console.error("Supabase library not loaded");
    return;
  }

  window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
  );
})();
