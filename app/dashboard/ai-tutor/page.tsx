"use client";

import { useState } from "react";

export default function AiTutor() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  async function askAI() {
    try {
      setAnswer("Thinking...");

      const res = await fetch("/api/tutor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: question,
        }),
      });

      const data = await res.json();

      console.log(data);

      if (!res.ok) {
  console.log("API Error:", data);
  setAnswer(JSON.stringify(data, null, 2));
  return;
}

      setAnswer(data.answer);
    } catch (err: any) {
      console.error(err);
      setAnswer(err.message);
    }
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        🤖 AI Tutor
      </h1>

      <textarea
        className="border rounded-xl w-full p-4 h-40"
        placeholder="Ask your question..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />

      <button
        onClick={askAI}
        className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
      >
        Ask AI
      </button>

      <div className="mt-6 bg-white rounded-xl shadow p-5 whitespace-pre-wrap">
        {answer}
      </div>
    </div>
  );
}