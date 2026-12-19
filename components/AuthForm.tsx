"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getSupabaseBrowser } from "@/lib/supabase/client";
import { safeNext } from "@/lib/safe-next";

type Mode = "login" | "signup" | "forgot" | "reset";

const COPY: Record<Mode, { title: string; sub: string; button: string }> = {
  login: { title: "Welcome back", sub: "Log in to access your packs.", button: "Log in" },
  signup: { title: "Create your account", sub: "Sign up to buy and access your packs.", button: "Sign up" },
  forgot: { title: "Forgot password", sub: "We will email you a reset link.", button: "Send reset link" },
  reset: { title: "Set a new password", sub: "Choose a strong password.", button: "Update password" },
};

export default function AuthForm({
  mode,
  next,
  initialError,
}: {
  mode: Mode;
  next?: string;
  initialError?: string;
}) {
  const router = useRouter();
  const copy = COPY[mode];
  const dest = safeNext(next);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(
    initialError === "link" ? "That link has expired or is invalid. Please try again." : null
  );
  const [info, setInfo] = useState<string | null>(null);

  const supabase = getSupabaseBrowser();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setInfo(null);
    if (!supabase) {
      setError("Login is not configured yet. Supabase keys are missing.");
      return;
    }
    if ((mode === "signup" || mode === "reset") && password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setBusy(true);
    const origin = window.location.origin;

    try {
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.push(dest);
        router.refresh();
      } else if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: name.trim() },
            emailRedirectTo: `${origin}/auth/callback?next=${encodeURIComponent(dest)}`,
          },
        });
        if (error) throw error;
        if (data.session) {
          router.push(dest);
          router.refresh();
        } else {
          setInfo("Account created. Check your email and click the confirmation link to continue.");
        }
      } else if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${origin}/auth/callback?next=/reset-password`,
        });
        if (error) throw error;
        setInfo("If that email has an account, a reset link is on its way.");
      } else if (mode === "reset") {
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        router.push("/dashboard");
        router.refresh();
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Something went wrong.";
      setError(msg);
    } finally {
      setBusy(false);
    }
  }

  async function google() {
    setError(null);
    if (!supabase) {
      setError("Login is not configured yet. Supabase keys are missing.");
      return;
    }
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(dest)}` },
    });
    if (error) setError(error.message);
  }

  const showEmail = mode !== "reset";
  const showPassword = mode !== "forgot";

  return (
    <div className="w-full max-w-md rounded-2xl border border-line bg-panel/90 p-7 shadow-glow">
      <h1 className="text-2xl font-extrabold">{copy.title}</h1>
      <p className="mt-1 text-sm text-slate-400">{copy.sub}</p>

      {(mode === "login" || mode === "signup") && (
        <>
          <button type="button" onClick={google} className="btn btn-ghost mt-6 w-full">
            <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden>
              <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/>
              <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
              <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
              <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/>
            </svg>
            Continue with Google
          </button>
          <div className="my-5 flex items-center gap-3 text-xs text-slate-500">
            <span className="h-px flex-1 bg-line" /> or <span className="h-px flex-1 bg-line" />
          </div>
        </>
      )}

      <form onSubmit={onSubmit} className={`space-y-4 ${mode === "forgot" || mode === "reset" ? "mt-6" : ""}`}>
        {mode === "signup" && (
          <Field label="Full name">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              className="input"
            />
          </Field>
        )}
        {showEmail && (
          <Field label="Email">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              className="input"
            />
          </Field>
        )}
        {showPassword && (
          <Field label={mode === "reset" ? "New password" : "Password"}>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              className="input"
              minLength={mode === "login" ? undefined : 8}
            />
          </Field>
        )}

        {error && (
          <p role="alert" className="rounded-lg border border-red-500/40 bg-red-950/40 px-3 py-2 text-sm text-red-300">
            {error}
          </p>
        )}
        {info && (
          <p role="status" className="rounded-lg border border-emerald-500/40 bg-emerald-950/40 px-3 py-2 text-sm text-emerald-300">
            {info}
          </p>
        )}

        <button type="submit" disabled={busy} className="btn btn-primary w-full disabled:opacity-60">
          {busy ? "Please wait..." : copy.button}
        </button>
      </form>

      <div className="mt-5 space-y-2 text-center text-sm text-slate-400">
        {mode === "login" && (
          <>
            <p>
              <Link href="/forgot-password" className="text-glow hover:underline">Forgot password?</Link>
            </p>
            <p>
              New here?{" "}
              <Link href={`/signup${next ? `?next=${encodeURIComponent(next)}` : ""}`} className="text-glow hover:underline">
                Create an account
              </Link>
            </p>
          </>
        )}
        {mode === "signup" && (
          <p>
            Already have an account?{" "}
            <Link href={`/login${next ? `?next=${encodeURIComponent(next)}` : ""}`} className="text-glow hover:underline">
              Log in
            </Link>
          </p>
        )}
        {mode === "forgot" && (
          <p>
            <Link href="/login" className="text-glow hover:underline">Back to login</Link>
          </p>
        )}
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block text-slate-300">{label}</span>
      {children}
    </label>
  );
}
