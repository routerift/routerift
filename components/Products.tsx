import { PRODUCTS } from "@/lib/site";
import BuyButton from "./BuyButton";

export default function Products() {
  return (
    <section id="plans" className="mx-auto max-w-6xl px-5 py-16">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-extrabold">Pick your pack</h2>
        <p className="mt-2 text-slate-400">One-time payment. Instant access. No subscription.</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PRODUCTS.map((p) => {
          const best = p.id === "bundle";
          return (
            <div
              key={p.id}
              className={`flex flex-col rounded-2xl border p-6 ${
                best
                  ? "border-glow bg-panel shadow-glow"
                  : "border-line bg-panel/80"
              }`}
            >
              {p.badge ? (
                <span className="mb-3 self-start rounded-full bg-glow px-3 py-1 text-xs font-bold text-ink">
                  {p.badge}
                </span>
              ) : (
                <span className="mb-3 h-[26px]" />
              )}
              <h3 className="text-xl font-bold">{p.name}</h3>
              <p className="mt-1 min-h-[3rem] text-sm text-slate-400">{p.tagline}</p>
              <div className="my-4 text-4xl font-extrabold text-glow">₹{p.price}</div>
              <ul className="mb-6 flex-1 space-y-2 text-sm text-slate-300">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="text-glow">✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <BuyButton product={p} primary={best} />
            </div>
          );
        })}
      </div>
    </section>
  );
}
