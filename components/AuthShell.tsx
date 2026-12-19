import Image from "next/image";
import Link from "next/link";

export default function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-5 py-10">
      <div className="grid-bg absolute inset-0" aria-hidden />
      <Link href="/" className="relative mb-6 flex items-center gap-3">
        <Image src="/logo.png" alt="RouteRift logo" width={48} height={48} className="rounded-full" priority />
        <span className="text-2xl font-extrabold tracking-wide">
          Route<span className="text-glow">Rift</span>
        </span>
      </Link>
      <div className="relative flex w-full justify-center">{children}</div>
    </main>
  );
}
