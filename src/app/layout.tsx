import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { SiteFooter } from "@/components/SiteHeader";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export const metadata: Metadata = {
  title: {
    default: "WHV Jobs — Working Holiday Job Marketplace",
    template: "%s | WHV Jobs",
  },
  description:
    "Find working holiday visa-friendly jobs in Australia, New Zealand, Canada, and beyond. Browse curated listings and apply directly on employer sites.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} flex min-h-screen flex-col font-sans`}>
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
