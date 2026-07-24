import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";

import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "StudentHub AI",
    template: "%s | StudentHub AI",
  },
  description:
    "AI-powered learning platform with AI Tutor, PDF Explainer, Quiz Generator, Flashcards, Notes, Planner, Analytics, and Community.",
  keywords: [
    "AI",
    "Student",
    "Learning",
    "Education",
    "Quiz",
    "Notes",
    "Flashcards",
    "Planner",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} bg-slate-50 text-slate-900 antialiased`}>
        <AnnouncementBar />
        <Navbar />

        <main className="min-h-screen">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}