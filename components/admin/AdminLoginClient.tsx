"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Lock, AlertCircle, Database } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

interface AdminLoginClientProps {
  supabaseConfigured: boolean;
}

export default function AdminLoginClient({
  supabaseConfigured,
}: AdminLoginClientProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const supabase = createSupabaseBrowserClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authError) {
        setError(authError.message);
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Could not sign in. Please verify your Supabase configuration.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-film-bg text-film-ink flex flex-col items-center justify-center px-5 py-12">
      <div className="w-full max-w-md flex flex-col gap-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-film-muted hover:text-film-ink transition-colors self-start"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="rounded-2xl border border-film-border bg-film-surface p-7 sm:p-9 flex flex-col gap-6 shadow-2xl">
          <div className="flex flex-col gap-2">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-film-accent">
              <Lock className="w-3.5 h-3.5" />
              <span>Portfolio Backoffice</span>
            </div>
            <h1 className="font-editorial text-4xl text-film-ink leading-tight">
              Admin Sign In
            </h1>
            <p className="text-sm text-film-secondary font-light">
              Manage hosted video projects, featured cuts, and Email / WhatsApp
              contact details.
            </p>
          </div>

          {!supabaseConfigured ? (
            <div className="rounded-xl border border-film-accent/40 bg-film-bg/80 p-5 flex flex-col gap-3 text-xs text-film-secondary leading-relaxed">
              <div className="flex items-center gap-2 font-mono uppercase tracking-[0.16em] text-film-accent-soft">
                <Database className="w-4 h-4" />
                <span>Supabase Setup Needed</span>
              </div>
              <p>
                Connect your Supabase project to enable protected admin login
                and database storage:
              </p>
              <ol className="list-decimal list-inside flex flex-col gap-1.5 font-mono text-[11px] text-film-muted">
                <li>
                  Copy <code className="text-film-ink">.env.example</code> to{" "}
                  <code className="text-film-ink">.env.local</code> and paste
                  your Supabase URL &amp; anon key.
                </li>
                <li>
                  Run <code className="text-film-ink">supabase/schema.sql</code>{" "}
                  in the Supabase SQL Editor.
                </li>
                <li>
                  Create your admin email/password in Supabase Auth &rarr; Users
                  (and disable public signups).
                </li>
              </ol>
            </div>
          ) : (
            <form onSubmit={handleSignIn} className="flex flex-col gap-5">
              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-lg border border-red-500/40 bg-red-500/10 p-3.5 text-xs text-red-200"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
                  <span>{error}</span>
                </div>
              )}

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="admin-email"
                  className="font-mono text-[11px] uppercase tracking-[0.18em] text-film-secondary"
                >
                  Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="kamso@kamsonondi.com"
                  className="rounded-lg border border-film-border bg-film-bg px-4 py-3 text-sm text-film-ink placeholder:text-film-muted focus:border-film-accent focus:outline-none transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="admin-password"
                  className="font-mono text-[11px] uppercase tracking-[0.18em] text-film-secondary"
                >
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="rounded-lg border border-film-border bg-film-bg px-4 py-3 text-sm text-film-ink placeholder:text-film-muted focus:border-film-accent focus:outline-none transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-1 rounded-full bg-film-ink px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-film-bg font-semibold hover:bg-film-accent transition-colors disabled:opacity-50"
              >
                {loading ? "Signing In..." : "Sign In"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
