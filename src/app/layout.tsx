import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FlowFix Home Services | Fast, Reliable Plumbing & Home Repairs",
  description:
    "Fast, Reliable Plumbing & Home Repairs — When You Need It Most in Mumbai and Thane region.",
  openGraph: {
    title: "FlowFix Home Services",
    description:
      "Fast, Reliable Plumbing & Home Repairs in Mumbai and Thane region.",
    url: "https://flowfix.com",
    siteName: "FlowFix",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FlowFix Home Services",
    description:
      "Emergency Plumbing & Home Repairs — Quick Response, Honest Pricing.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} min-h-screen bg-background font-sans antialiased flex flex-col`}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
