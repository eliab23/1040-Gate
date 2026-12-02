import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "1040 Prayer Gate",
  description:  "An opt-in spiritual lock-screen prototype inspired by the 10/40 Window",
};

export default function RootLayout({ children, }: Readonly<{
  children: React.ReactNode;
}>)  {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#0F172A] text-[#F8FAFC] flex flex-col">{children}</body>
    </html>
  );
}
