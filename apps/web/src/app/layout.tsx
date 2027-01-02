import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/lib/language-context";
import { OfflineNotice } from "@/features/mahmud/components/OfflineNotice";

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
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/fonts/UbuntuSans.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/Bornomala-Regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/Bornomala-Bold.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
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
