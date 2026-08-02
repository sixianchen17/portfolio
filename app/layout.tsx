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
    default: "Sixian Chen — Creative Technologist",
    template: "%s — Sixian Chen",
  },
  description:
    "Creative technologist with a PhD in Human-Computer Interaction, building prototypes at the intersection of design, code, and AI.",
  openGraph: {
    title: "Sixian Chen — Creative Technologist",
    description:
      "I turn ideas into working prototypes, fast — combining code, design, and AI-powered tools to explore what a product could be.",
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
