import { REELS, SITE } from "@/lib/site";
import ReelCard from "./ReelCard";

export default function Reels() {
  return (
    <section id="reels" className="mx-auto max-w-5xl px-5 py-16">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-extrabold">Top videos on Instagram</h2>
        <p className="mt-2 text-slate-400">
          Our most watched reels. Watch, learn, then go deeper with the packs below.
        </p>
      </div>

      <div className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {REELS.map((id) => (
          <div key={id} className="w-full max-w-[300px]">
            <ReelCard id={id} />
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <a
          href={SITE.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost"
        >
          Follow @{SITE.instagramHandle} for more
        </a>
      </div>
    </section>
  );
}
