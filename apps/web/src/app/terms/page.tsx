import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms & Community Rules",
};

export default function TermsPage() {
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
          Terms &amp; Community Rules
        </h1>
        <p className="mt-2 text-sm text-ink-secondary">
          Clear rules to keep CommuteSync safe, fair, and strictly non-commercial for Dhaka students and professionals.
        </p>

        <div className="mt-8 space-y-5 rounded-2xl border border-line bg-surface p-6 text-sm leading-relaxed text-ink-secondary shadow-sm">
          <section>
            <h2 className="text-base font-bold text-ink">1. Verified Institutional Access Only</h2>
            <p className="mt-1">
              Every member must verify an institutional email or submit a student/employee ID card. We do <strong>not</strong> require NID cards, and uploaded ID images are permanently deleted after moderator review.
            </p>
          </section>
          <section>
            <h2 className="text-base font-bold text-ink">2. Fair Cost-Sharing (No Surge, No Profit)</h2>
            <p className="mt-1">
              CommuteSync is strictly for sharing fuel, tolls, and upkeep costs along existing commutes. Trip shares divide evenly across active riders plus the host, with any rounding remainder absorbed by the host or CNG payer so totals match exactly.
            </p>
          </section>
          <section>
            <h2 className="text-base font-bold text-ink">3. Women-Only Rides</h2>
            <p className="mt-1">
              Only verified female members may create or book Women-Only rides. Misrepresenting account details results in immediate suspension.
            </p>
          </section>
          <section>
            <h2 className="text-base font-bold text-ink">4. Waitlist &amp; Cancellations</h2>
            <p className="mt-1">
              Waitlists do <strong>not</strong> hold seats. When a seat opens, the next rider receives a notification and has a 15-minute window to book before the offer passes onward.
            </p>
          </section>
          <section>
            <h2 className="text-base font-bold text-ink">5. Emergency Safety</h2>
            <p className="mt-1">
              The in-app SOS alert notifies your institution moderator. In any life-safety emergency in Bangladesh, always call <strong>999</strong> directly.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
