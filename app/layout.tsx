import type { Metadata } from "next";
import { Geist, Fraunces } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const SITE_URL = "https://sixianchen-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sixian Chen — UX / Design Researcher",
    template: "%s — Sixian Chen",
  },
  description:
    "UX / Design Researcher with a PhD in Human-Computer Interaction, using design research and AI-powered methods to uncover unmet needs and shape human-centered products.",
  openGraph: {
    title: "Sixian Chen — UX / Design Researcher",
    description:
      "Using design research and AI-powered methods to uncover unmet needs, challenge assumptions, and shape human-centered products.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#fbfaf8] text-stone-900">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
