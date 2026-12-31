import React from "react";
import { Metadata } from "next";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import AdminLoginClient from "@/components/admin/AdminLoginClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Sign In",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return <AdminLoginClient supabaseConfigured={isSupabaseConfigured()} />;
}
