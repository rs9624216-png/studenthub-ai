import Link from "next/link";
import {
  Brain,
  BookOpen,
  FileText,
  Trophy,
  Users,
  ArrowRight,
} from "lucide-react";

export default function AboutPage() {
  const features = [
    {
      icon: Brain,
      title: "AI Tutor",
      description:
        "Get instant explanations, solve doubts, and learn with AI-powered tutoring.",
    },
    {
      icon: FileText,
      title: "PDF Explainer",
      description:
        "Upload study material and ask questions directly from your PDFs.",
    },
    {
      icon: BookOpen,
      title: "Smart Notes",
      description:
        "Create, organize, and access notes from anywhere with cloud sync.",
    },
    {
      icon: Trophy,
      title: "AI Quiz Generator",
      description:
        "Generate unlimited quizzes and monitor your learning progress.",
    },
    {
      icon: Users,
      title: "Community",
      description:
        "Collaborate with students, share notes, and participate in discussions.",
    },
  ];

  return (
    <main className="bg-slate-50">
      {/* Hero */}
      <section className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 py-24 text-white">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h1 className="text-5xl font-extrabold md:text-6xl">
            About StudentHub AI
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-blue-100">
            StudentHub AI is an all-in-one AI-powered learning platform designed
            to help students study smarter, stay organized, and achieve better
            academic results.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl font-bold text-slate-900">
              Our Mission
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              We believe every student deserves access to intelligent learning
              tools. StudentHub AI combines Artificial Intelligence with modern
              education to create a personalized learning experience.
            </p>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Whether you want to summarize PDFs, create flashcards, generate
              quizzes, or chat with an AI Tutor, StudentHub AI makes studying
              easier than ever.
            </p>

            <Link
              href="/register"
              className="mt-10 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
            >
              Get Started
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>

          <div className="rounded-3xl bg-white p-10 shadow-xl">
            <h3 className="mb-8 text-2xl font-bold">
              Why Choose StudentHub AI?
            </h3>

            <div className="space-y-6">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-4">
                  <feature.icon className="mt-1 h-8 w-8 text-indigo-600" />

                  <div>
                    <h4 className="font-semibold">{feature.title}</h4>

                    <p className="mt-2 text-slate-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-4">
          <div className="rounded-2xl border bg-slate-50 p-8 text-center">
            <h3 className="text-5xl font-bold text-indigo-600">25K+</h3>
            <p className="mt-3 text-slate-600">Students</p>
          </div>

          <div className="rounded-2xl border bg-slate-50 p-8 text-center">
            <h3 className="text-5xl font-bold text-indigo-600">1M+</h3>
            <p className="mt-3 text-slate-600">AI Questions Answered</p>
          </div>

          <div className="rounded-2xl border bg-slate-50 p-8 text-center">
            <h3 className="text-5xl font-bold text-indigo-600">500K+</h3>
            <p className="mt-3 text-slate-600">Quizzes Generated</p>
          </div>

          <div className="rounded-2xl border bg-slate-50 p-8 text-center">
            <h3 className="text-5xl font-bold text-indigo-600">98%</h3>
            <p className="mt-3 text-slate-600">Student Satisfaction</p>
          </div>
        </div>
      </section>
    </main>
  );
}