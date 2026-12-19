import { FAQ } from "@/lib/site";

export default function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-16">
      <h2 className="mb-8 text-center text-3xl font-extrabold">Questions</h2>
      <div className="space-y-3">
        {FAQ.map((item) => (
          <details
            key={item.q}
            className="group rounded-xl border border-line bg-panel/80 px-5 py-4"
          >
            <summary className="cursor-pointer list-none font-semibold marker:content-none">
              <span className="mr-2 text-glow transition group-open:rotate-90 inline-block">›</span>
              {item.q}
            </summary>
            <p className="mt-3 text-slate-400">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
