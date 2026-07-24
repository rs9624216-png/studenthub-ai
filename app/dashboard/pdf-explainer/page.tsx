"use client";

import { useState } from "react";

export default function PDFExplainer() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  async function extractPDF() {
    if (!file) {
      alert("Please upload a PDF");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/pdf", {
        method: "POST",
        body: formData,
      });

      const text = await res.text();

console.log("Status:", res.status);
console.log("Response:", text);

if (!res.ok) {
  throw new Error(text);
}

const data = JSON.parse(text);

      if (!res.ok) {
  throw new Error(data.error || "Failed to read PDF");
}


setResult({
  summary: data.analysis,
  questions: []
});
    } catch (error: any) {
      console.error(error);
      alert(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  function generateExplanation(text: string) {
    const sentences = text
      .split(".")
      .map((s) => s.trim())
      .filter((s) => s.length > 20);

    const summary =
      sentences.length > 0
        ? sentences.slice(0, 8).join(". ") + "."
        : "No summary could be generated.";

    const questions = [
      {
        question: "What is the main topic of this document?",
        answer: sentences[0] || "No information found.",
      },
      {
        question: "Explain this topic simply.",
        answer: summary,
      },
      {
        question: "What are the important points?",
        answer:
          sentences.length > 0
            ? sentences
                .slice(0, 5)
                .map((s) => `• ${s}`)
                .join("\n")
            : "No important points found.",
      },
      {
        question: "What should students revise?",
        answer:
          "Revise definitions, important concepts, examples, and formulas.",
      },
    ];

    setResult({
      summary,
      questions,
    });
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow p-8">
        <h1 className="text-3xl font-bold">📄 PDF Explainer</h1>

        <p className="text-gray-500 mt-2">
          Upload notes and get summary, important questions and answers.
        </p>

        <input
          type="file"
          accept="application/pdf"
          className="mt-6"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
        />

        {file && (
          <div className="mt-5 bg-green-50 p-4 rounded-xl">
            Uploaded: <b>{file.name}</b>
          </div>
        )}

        <button
          onClick={extractPDF}
          disabled={loading}
          className="mt-6 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl disabled:opacity-50"
        >
          {loading ? "Reading PDF..." : "Explain PDF"}
        </button>

        {result && (
          <div className="mt-8 space-y-6">
            <div className="bg-blue-50 p-5 rounded-xl">
              <h2 className="font-bold text-xl">📌 Summary</h2>
              <p className="mt-3 whitespace-pre-line">{result.summary}</p>
            </div>

            <div className="bg-gray-50 p-5 rounded-xl">
              <h2 className="font-bold text-xl">❓ Questions & Answers</h2>

              {result.questions?.map((item: any, index: number) => (
                <div key={index} className="mt-5 border-b pb-4">
                  <h3 className="font-semibold">
                    Q{index + 1}. {item.question}
                  </h3>

                  <p className="mt-2 text-gray-600 whitespace-pre-line">
                    <b>Answer:</b> {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}