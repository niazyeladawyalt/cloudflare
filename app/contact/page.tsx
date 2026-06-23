// src/app/contact/page.tsx
import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="text-4xl font-bold">Contact us</h1>

      <p className="max-w-xl text-lg text-neutral-600">
        Contact our logistics team for freight forwarding enquiries and
        quotations.
      </p>

      <a
        href="mailto:info@example.com"
        className="rounded-full bg-black px-7 py-3 font-semibold text-white"
      >
        Email us
      </a>

      <Link href="/" className="underline">
        Return home
      </Link>
    </main>
  );
}
