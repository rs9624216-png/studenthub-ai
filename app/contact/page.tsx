"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    alert("Message submitted successfully!");

    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <main className="bg-slate-50 min-h-screen">
      {/* Hero */}

      <section className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <h1 className="text-5xl font-bold">
            Contact Us
          </h1>

          <p className="mt-6 text-blue-100 max-w-2xl mx-auto">
            We'd love to hear from you. Send us your questions,
            suggestions, or feedback.
          </p>

        </div>
      </section>

      {/* Contact */}

      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left */}

          <div className="bg-white rounded-3xl shadow-xl p-10">

            <h2 className="text-3xl font-bold mb-8">
              Get in Touch
            </h2>

            <div className="space-y-8">

              <div className="flex gap-5">

                <Mail className="text-indigo-600 h-7 w-7" />

                <div>

                  <h4 className="font-semibold">
                    Email
                  </h4>

                  <p className="text-slate-600">
                    support@studenthub.ai
                  </p>

                </div>

              </div>

              <div className="flex gap-5">

                <Phone className="text-indigo-600 h-7 w-7" />

                <div>

                  <h4 className="font-semibold">
                    Phone
                  </h4>

                  <p className="text-slate-600">
                    +91 98765 43210
                  </p>

                </div>

              </div>

              <div className="flex gap-5">

                <MapPin className="text-indigo-600 h-7 w-7" />

                <div>

                  <h4 className="font-semibold">
                    Office
                  </h4>

                  <p className="text-slate-600">
                    Kolkata, India
                  </p>

                </div>

              </div>

              <div className="flex gap-5">

                <Clock className="text-indigo-600 h-7 w-7" />

                <div>

                  <h4 className="font-semibold">
                    Working Hours
                  </h4>

                  <p className="text-slate-600">
                    Monday - Friday
                    <br />
                    9:00 AM - 6:00 PM
                  </p>

                </div>

              </div>

            </div>

            <div className="flex gap-4 mt-12">

              <FaFacebookF
  className="cursor-pointer text-xl transition hover:text-blue-600"
/>

<FaInstagram
  className="cursor-pointer text-xl transition hover:text-pink-600"
/>

<FaLinkedinIn
  className="cursor-pointer text-xl transition hover:text-blue-700"
/>

<FaGithub
  className="cursor-pointer text-xl transition hover:text-slate-900"
/>

            </div>

          </div>

          {/* Form */}

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl shadow-xl p-10"
          >

            <h2 className="text-3xl font-bold mb-8">
              Send Message
            </h2>

            <div className="space-y-6">

              <input
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full rounded-xl border p-4"
              />

              <input
                name="email"
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full rounded-xl border p-4"
              />

              <input
                name="subject"
                placeholder="Subject"
                value={form.subject}
                onChange={handleChange}
                required
                className="w-full rounded-xl border p-4"
              />

              <textarea
                rows={6}
                name="message"
                placeholder="Write your message..."
                value={form.message}
                onChange={handleChange}
                required
                className="w-full rounded-xl border p-4"
              />

              <button
                type="submit"
                className="flex items-center justify-center gap-3 w-full rounded-xl bg-indigo-600 py-4 text-white font-semibold hover:bg-indigo-700 transition"
              >
                <Send size={18} />
                Send Message
              </button>

            </div>

          </form>

        </div>

      </section>

      {/* FAQ */}

      <section className="bg-white py-20">

        <div className="max-w-5xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center">
            Frequently Asked Questions
          </h2>

          <div className="mt-12 space-y-6">

            <div className="border rounded-2xl p-6">

              <h3 className="font-semibold text-xl">
                Is StudentHub AI free?
              </h3>

              <p className="mt-3 text-slate-600">
                Yes. We offer a free plan with optional premium features.
              </p>

            </div>

            <div className="border rounded-2xl p-6">

              <h3 className="font-semibold text-xl">
                Can I upload PDFs?
              </h3>

              <p className="mt-3 text-slate-600">
                Yes. Upload PDFs and ask AI questions directly from your notes.
              </p>

            </div>

            <div className="border rounded-2xl p-6">

              <h3 className="font-semibold text-xl">
                Does AI generate quizzes?
              </h3>

              <p className="mt-3 text-slate-600">
                Yes. AI creates quizzes, flashcards, summaries, and study plans.
              </p>

            </div>

          </div>

        </div>

      </section>
    </main>
  );
}