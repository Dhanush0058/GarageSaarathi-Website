import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { DualDatabaseProvider } from "@/lib/convex/provider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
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
        className={`${inter.variable} ${jetbrainsMono.variable} min-h-screen bg-white font-sans text-black antialiased`}
      >
        <DualDatabaseProvider>{children}</DualDatabaseProvider>
      </body>
    </html>
  );
}
