"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Product } from "@/lib/site";
import { getSupabaseBrowser } from "@/lib/supabase/client";

// Logged-out visitors are sent to login first.
// Razorpay checkout is added in the next phase; for now logged-in users see a note.
export default function BuyButton({ product, primary }: { product: Product; primary?: boolean }) {
  const router = useRouter();
  const [note, setNote] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onClick() {
    setNote(null);
    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setNote("Login is not configured yet.");
      return;
    }
    setBusy(true);
    const { data } = await supabase.auth.getUser();
    setBusy(false);

    if (!data.user) {
      router.push(`/login?next=${encodeURIComponent("/#plans")}`);
      return;
    }
    setNote("Payments go live very soon. Follow @routerift for the launch.");
  }

  return (
    <div>
      <button
        type="button"
        onClick={onClick}
        disabled={busy}
        className={`btn w-full ${primary ? "btn-primary" : "btn-ghost"}`}
      >
        Buy for ₹{product.price}
      </button>
      {note && (
        <p className="mt-2 text-center text-xs text-glow/80" role="status">
          {note}
        </p>
      )}
    </div>
  );
}
