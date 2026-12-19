"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getSupabaseBrowser } from "@/lib/supabase/client";

export default function AuthNav() {
  const [loggedIn, setLoggedIn] = useState<boolean | null>(null);

  useEffect(() => {
    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setLoggedIn(false);
      return;
    }
    supabase.auth.getUser().then(({ data }) => setLoggedIn(!!data.user));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setLoggedIn(!!session?.user);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  if (loggedIn === null) return <div className="h-9 w-24" aria-hidden />;

  if (loggedIn) {
    return (
      <Link href="/dashboard" className="btn btn-primary !py-2 text-sm">
        My account
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Link href="/login" className="btn btn-ghost !py-2 text-sm">
        Log in
      </Link>
      <Link href="/signup" className="btn btn-primary hidden !py-2 text-sm sm:inline-flex">
        Sign up
      </Link>
    </div>
  );
}
