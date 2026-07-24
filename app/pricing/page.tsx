"use client";

import Link from "next/link";
import { CheckCircle, Star } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "₹0",
    period: "/month",
    popular: false,
    features: [
      "AI Tutor (10 questions/day)",
      "Upload 2 PDFs",
      "Basic Quiz Generator",
      "Flashcards",
      "Community Access",
    ],
  },
  {
    name: "Pro",
    price: "₹499",
    period: "/month",
    popular: true,
    features: [
      "Unlimited AI Tutor",
      "Unlimited PDF Uploads",
      "Unlimited Quiz Generation",
      "Study Planner",
      "Analytics Dashboard",
      "Flashcards",
      "Priority Support",
    ],
  },
  {
    name: "Premium",
    price: "₹999",
    period: "/month",
    popular: false,
    features: [
      "Everything in Pro",
      "AI Notes Generator",
      "Advanced Analytics",
      "Leaderboards",
      "Achievements",
      "Community Groups",
      "Early Access Features",
    ],
  },
];

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero */}

      <section className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 py-24 text-white">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h1 className="text-5xl font-bold md:text-6xl">
            Simple & Transparent Pricing
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-blue-100">
            Choose a plan that fits your learning journey.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl bg-white p-8 shadow-xl transition hover:-translate-y-2 ${
                plan.popular
                  ? "border-2 border-indigo-600"
                  : "border border-slate-200"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-5 py-2 text-sm font-semibold text-white">
                  <Star className="mr-1 inline h-4 w-4" />
                  Most Popular
                </div>
              )}

              <h2 className="text-3xl font-bold text-slate-900">
                {plan.name}
              </h2>

              <div className="mt-6">
                <span className="text-5xl font-bold">{plan.price}</span>
                <span className="text-slate-500">{plan.period}</span>
              </div>

              <ul className="mt-8 space-y-4">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-slate-700"
                  >
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href="/register"
                className={`mt-10 block rounded-xl py-4 text-center font-semibold transition ${
                  plan.popular
                    ? "bg-indigo-600 text-white hover:bg-indigo-700"
                    : "border border-indigo-600 text-indigo-600 hover:bg-indigo-50"
                }`}
              >
                Get Started
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison */}

      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="text-4xl font-bold text-slate-900">
            Why Upgrade?
          </h2>

          <p className="mt-6 text-slate-600">
            Unlock unlimited AI tutoring, advanced analytics, AI-generated
            notes, study planner, and premium learning tools.
          </p>

          <Link
            href="/register"
            className="mt-10 inline-block rounded-xl bg-indigo-600 px-8 py-4 font-semibold text-white transition hover:bg-indigo-700"
          >
            Start Free Today
          </Link>
        </div>
      </section>
    </main>
  );
}