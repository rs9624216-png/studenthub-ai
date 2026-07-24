"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, Brain, FileText } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500 text-white">
      {/* Background Blur */}
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-cyan-300/20 blur-3xl" />

      <div className="relative mx-auto flex min-h-[90vh] max-w-7xl flex-col items-center justify-center px-6 py-24 text-center">

        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 backdrop-blur-lg">
          <Sparkles className="h-4 w-4" />
          AI Powered Learning Platform
        </div>

        {/* Heading */}
        <h1 className="max-w-5xl text-5xl font-extrabold leading-tight md:text-7xl">
          Learn Smarter with
          <span className="block bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">
            StudentHub AI
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-100 md:text-xl">
          AI Tutor, PDF Explainer, Quiz Generator, Flashcards,
          Smart Planner, Notes, Analytics and Community —
          everything students need in one intelligent platform.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-wrap justify-center gap-5">
          <Link
            href="/register"
            className="rounded-xl bg-white px-8 py-4 font-semibold text-indigo-700 transition hover:scale-105"
          >
            Get Started Free
          </Link>

          <Link
            href="/pricing"
            className="flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-8 py-4 font-semibold backdrop-blur-lg transition hover:bg-white/20"
          >
            View Pricing
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-20 grid w-full max-w-5xl gap-6 md:grid-cols-3">

          <div className="rounded-3xl bg-white/10 p-8 backdrop-blur-xl">
            <Brain className="mx-auto mb-5 h-12 w-12 text-yellow-300" />
            <h3 className="text-4xl font-bold">AI Tutor</h3>
            <p className="mt-3 text-slate-200">
              Instant explanations powered by Artificial Intelligence.
            </p>
          </div>

          <div className="rounded-3xl bg-white/10 p-8 backdrop-blur-xl">
            <FileText className="mx-auto mb-5 h-12 w-12 text-cyan-300" />
            <h3 className="text-4xl font-bold">PDF Explainer</h3>
            <p className="mt-3 text-slate-200">
              Upload notes and ask questions directly from your PDFs.
            </p>
          </div>

          <div className="rounded-3xl bg-white/10 p-8 backdrop-blur-xl">
            <Sparkles className="mx-auto mb-5 h-12 w-12 text-pink-300" />
            <h3 className="text-4xl font-bold">Quiz Generator</h3>
            <p className="mt-3 text-slate-200">
              Generate unlimited quizzes with AI and track your progress.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}