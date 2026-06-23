// src/app/page.tsx
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-slate-950 px-6 text-center text-white">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-400">
        Global logistics
      </p>

      <h1 className="max-w-4xl text-4xl font-bold sm:text-6xl">
        Freight forwarding solutions you can rely on
      </h1>

      <p className="max-w-2xl text-lg text-slate-300">
        Air, sea and road freight services designed to move your cargo safely
        and efficiently.
      </p>

      <Link
        href="/contact"
        className="rounded-full bg-white px-7 py-3 font-semibold text-slate-950"
      >
        Request a quotation
      </Link>
    </main>
  );
}
