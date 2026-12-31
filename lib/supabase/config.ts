export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

export function getSupabaseConfig() {
  return {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL || "",
    anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "",
  };
}

export function isAllowedAdminEmail(email?: string | null): boolean {
  const restricted = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!restricted) return true;
  return (email || "").trim().toLowerCase() === restricted;
}
