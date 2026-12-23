import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Ramu Budarapu — Product Delivery Manager & Big Data Lead",
  description:
    "Portfolio of Ramu Budarapu: Product Delivery Manager, Card Modernization & Conversions, Big Data Hadoop, ETL, and Cloud Architecture.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable} scroll-smooth`}>
      <body className="bg-slate-50 text-slate-900 font-sans antialiased selection:bg-blue-700 selection:text-white">
        {children}
      </body>
    </html>
  );
}
