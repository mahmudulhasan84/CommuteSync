import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/language-context";
import { OfflineNotice } from "@/features/mahmud/components/OfflineNotice";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind-siliguri",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CommuteSync — Verified Campus & Office Carpooling",
    template: "%s | CommuteSync",
  },
  description:
    "Safe, routine daily carpooling for verified university students and corporate employees along shared Dhaka corridors with automated monthly cost splitting.",
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jakarta.variable} ${hindSiliguri.variable}`}>
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-canvas text-ink antialiased"
      >
        <LanguageProvider>
          {children}
          <OfflineNotice />
        </LanguageProvider>
      </body>
    </html>
  );
}
