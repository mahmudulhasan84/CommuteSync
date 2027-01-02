import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Mail, ShieldAlert, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact & Report Issue",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-dark hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
        </Link>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink">
          Contact &amp; Report an Issue
        </h1>
        <p className="mt-2 text-sm text-ink-secondary">
          Questions about campus verification, ride safety, or reporting a problem? Reach our moderation team directly.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-line bg-surface p-6 shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-soft text-emerald-brand">
              <Mail className="h-5 w-5" />
            </div>
            <h2 className="mt-3 text-base font-bold text-ink">General Support</h2>
            <p className="mt-1 text-sm text-ink-secondary">
              Account, institution domain requests, or verification help.
            </p>
            <p className="mt-3 text-sm font-semibold text-emerald-dark">
              support@commutesync.app
            </p>
          </div>

          <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-6 shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <h2 className="mt-3 text-base font-bold text-ink">Safety &amp; Complaints</h2>
            <p className="mt-1 text-sm text-ink-secondary">
              Signed-in riders and hosts can submit trip complaints directly inside their dashboard. For emergencies, always call <strong>999</strong>.
            </p>
            <Link
              href="/login"
              className="mt-3 inline-block text-sm font-semibold text-rose-700 hover:underline"
            >
              Sign in to report a trip →
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
