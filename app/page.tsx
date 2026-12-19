import Image from "next/image";
import { SITE } from "@/lib/site";
import Reels from "@/components/Reels";
import Products from "@/components/Products";
import McqDemo from "@/components/McqDemo";
import Faq from "@/components/Faq";
import AuthNav from "@/components/AuthNav";

const TOPICS = [
  { icon: "🗺️", title: "Networking Roadmap", text: "Know exactly what to learn first and what comes next, from OSI model to routing and network security." },
  { icon: "📝", title: "MCQ Practice", text: "50 questions with clear explanations so you remember concepts, not just answers." },
  { icon: "🧪", title: "Practice Labs", text: "Build real networks in Packet Tracer and GNS3 and inspect traffic with Wireshark." },
];

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-line bg-ink/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <a href="#" className="flex items-center gap-3">
            <Image src="/logo.png" alt="RouteRift logo" width={40} height={40} className="rounded-full" priority />
            <span className="text-lg font-extrabold tracking-wide">
              Route<span className="text-glow">Rift</span>
            </span>
          </a>
          <nav className="hidden items-center gap-6 text-sm text-slate-300 sm:flex">
            <a href="#reels" className="hover:text-glow">Videos</a>
            <a href="#plans" className="hover:text-glow">Packs</a>
            <a href="#faq" className="hover:text-glow">FAQ</a>
          </nav>
          <AuthNav />
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="grid-bg absolute inset-0" aria-hidden />
          <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-10 px-5 py-16 text-center md:flex-row md:text-left">
            <div className="flex-1">
              <span className="mb-4 inline-block rounded-full border border-line px-3 py-1 text-xs text-glow">
                Networking · Cybersecurity · Linux · Ethical Hacking
              </span>
              <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">
                Learn networking the <span className="text-glow glow-shadow">right way</span>
              </h1>
              <p className="mt-4 max-w-xl text-lg text-slate-400">
                Roadmap, MCQs and hands-on labs made for beginners. Start from zero and build real skills, from just ₹29.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3 md:justify-start">
                <a href="#plans" className="btn btn-primary">See the packs</a>
                <a href="#reels" className="btn btn-ghost">Watch free videos</a>
              </div>
              <p className="mt-5 text-sm italic text-slate-500">{SITE.tagline}</p>
            </div>
            <div className="flex-1">
              <Image
                src="/logo.png"
                alt="RouteRift Technologies emblem"
                width={420}
                height={420}
                priority
                className="mx-auto rounded-full shadow-glow"
              />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-12">
          <div className="grid gap-5 md:grid-cols-3">
            {TOPICS.map((t) => (
              <div key={t.title} className="rounded-2xl border border-line bg-panel/80 p-6">
                <div className="mb-3 text-3xl">{t.icon}</div>
                <h3 className="text-lg font-bold">{t.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{t.text}</p>
              </div>
            ))}
          </div>
        </section>

        <Reels />

        <section className="mx-auto max-w-6xl px-5 py-12">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-extrabold">Try a question</h2>
            <p className="mt-2 text-slate-400">This is the style of questions inside the MCQ Pack.</p>
          </div>
          <McqDemo />
        </section>

        <Products />
        <Faq />
      </main>

      <footer className="border-t border-line py-10 text-center text-sm text-slate-500">
        <div className="mx-auto max-w-6xl px-5">
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-glow hover:underline"
          >
            @{SITE.instagramHandle} on Instagram
          </a>
          <p className="mt-3">
            © {new Date().getFullYear()} {SITE.fullName}. For educational use only. Only practise on systems you own or have permission to test.
          </p>
        </div>
      </footer>
    </>
  );
}
