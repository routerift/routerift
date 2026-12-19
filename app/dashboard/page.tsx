import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import AuthShell from "@/components/AuthShell";
import SignOutButton from "@/components/SignOutButton";
import { getSupabaseServer } from "@/lib/supabase/server";
import { PRODUCTS } from "@/lib/site";

export const metadata: Metadata = { title: "My account" };
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const supabase = getSupabaseServer();
  if (!supabase) {
    return (
      <AuthShell>
        <div className="max-w-md rounded-2xl border border-line bg-panel/90 p-7 text-center">
          <h1 className="text-xl font-bold">Login is not configured yet</h1>
          <p className="mt-2 text-sm text-slate-400">Add your Supabase keys to .env.local and restart.</p>
        </div>
      </AuthShell>
    );
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/dashboard");

  // If the purchases table does not exist yet, treat as no purchases.
  const { data: rows } = await supabase
    .from("purchases")
    .select("product_id, created_at")
    .order("created_at", { ascending: false });

  const owned = new Set((rows ?? []).map((r) => r.product_id as string));
  const hasBundle = owned.has("bundle");
  const myProducts = PRODUCTS.filter((p) => p.id !== "bundle" && (hasBundle || owned.has(p.id)));

  const name =
    (user.user_metadata?.full_name as string | undefined) ||
    (user.user_metadata?.name as string | undefined) ||
    user.email;

  return (
    <AuthShell>
      <div className="w-full max-w-2xl rounded-2xl border border-line bg-panel/90 p-7 shadow-glow">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold">Hi, {name}</h1>
            <p className="mt-1 text-sm text-slate-400">{user.email}</p>
          </div>
          <SignOutButton />
        </div>

        <h2 className="mb-3 mt-8 text-lg font-bold">My purchases</h2>

        {myProducts.length === 0 ? (
          <div className="rounded-xl border border-line bg-ink p-6 text-center">
            <p className="text-slate-400">You have not bought anything yet.</p>
            <Link href="/#plans" className="btn btn-primary mt-4">
              Browse packs
            </Link>
          </div>
        ) : (
          <ul className="space-y-3">
            {myProducts.map((p) => (
              <li key={p.id} className="flex items-center justify-between rounded-xl border border-line bg-ink p-4">
                <span className="font-semibold">{p.name}</span>
                <span className="text-xs text-emerald-400">Unlocked</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </AuthShell>
  );
}
