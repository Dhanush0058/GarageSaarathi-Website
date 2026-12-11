import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { DualDatabaseProvider } from "@/lib/convex/provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Z9 Automotive | Smart Garage & Workshop Management Software",
  description:
    "All-in-one Z9 Automotive garage management platform for digital job cards, GST billing, counter sales, inventory, CRM, staff payroll, and WhatsApp service alerts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className="bg-white text-black"
    >
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-white text-black antialiased`}
      >
        <DualDatabaseProvider>{children}</DualDatabaseProvider>
      </body>
    </html>
  );
}
