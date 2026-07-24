import { useState } from "react";
import ReactMarkdown from "react-markdown";
import "../styles/customerreply_1.css";
import {
  FaRobot,
  FaCopy,
  FaSyncAlt,
  FaDownload,
  FaWhatsapp,
  FaEnvelope,
  FaMicrophone,
  FaBoxOpen,
  FaTruck,
  FaTimesCircle,
  FaStar,
  FaCreditCard,
  FaExchangeAlt,
  FaTools,
} from "react-icons/fa";

import { generateAI } from "../services/api";

const SpeechRecognition =
  typeof window !== "undefined"
    ? window.SpeechRecognition || window.webkitSpeechRecognition
    : null;

export default function CustomerReply() {
  const [form, setForm] = useState({
    message: "",
    platform: "Email",
    company: "",
    policy: "",
    tone: "Professional",
  });

  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);

  const [analysis, setAnalysis] = useState({
    sentiment: "-",
    intent: "-",
    priority: "-",
    action: "-",
  });

  const quickCases = [
    {
      icon: <FaBoxOpen />,
      title: "Refund Request",
      message:
        "I received a damaged product and would like a full refund immediately.",
    },
    {
      icon: <FaTruck />,
      title: "Delivery Delay",
      message:
        "My package is delayed for more than a week. Please update me.",
    },
    {
      icon: <FaTimesCircle />,
      title: "Order Cancel",
      message:
        "Please cancel my order because it has not been shipped yet.",
    },
    {
      icon: <FaStar />,
      title: "Product Review",
      message:
        "The product quality is amazing. Thank you for the great service.",
    },
    {
      icon: <FaCreditCard />,
      title: "Payment Failed",
      message:
        "Payment was deducted but my order was not confirmed.",
    },
    {
      icon: <FaExchangeAlt />,
      title: "Exchange",
      message:
        "I received the wrong size. I need an exchange.",
    },
    {
      icon: <FaTools />,
      title: "Technical Issue",
      message:
        "I cannot log into my account after the recent update.",
    },
  ];

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const fillCase = (msg) => {
    setForm({
      ...form,
      message: msg,
    });
  };

  const startListening = () => {
    if (!SpeechRecognition || typeof window === "undefined") {
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setListening(true);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setForm((prev) => ({
        ...prev,
        message: transcript,
      }));
    };

    recognition.onerror = () => {
      setListening(false);
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognition.start();
  };

  const analyzeCustomer = async () => {
    setLoading(true);

    try {
      const prompt = `Analyze this customer message for a ${form.platform} reply. Company: ${form.company}. Company policy: ${form.policy}. Tone: ${form.tone}. Customer message: ${form.message}`;
      const result = await generateAI(prompt);

      setOutput(result);
      setAnalysis({
        sentiment: result.toLowerCase().includes("angry") ? "Negative" : "Neutral",
        intent: "Support Resolution",
        priority: result.length > 180 ? "High" : "Medium",
        action: "Respond with empathy and next steps",
      });
    } catch (error) {
      setOutput(`Failed to analyze customer message: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="customer-dashboard">

      {/* Header */}

      <div className="dashboard-header">

        <div>

          <h1>🤖 AI Customer Support Assistant</h1>

          <p>
            Analyze customer emotions and generate smart replies instantly.
          </p>

        </div>

      </div>

      <div className="dashboard-body">

        {/* LEFT SIDEBAR */}

        <aside className="left-panel">

          <h3>😊 Quick Cases</h3>

          {quickCases.map((item, index) => (

            <div
              key={index}
              className="case-card"
              onClick={() => fillCase(item.message)}
            >

              <span>{item.icon}</span>

              <p>{item.title}</p>

            </div>

          ))}

        </aside>
                {/* ===========================
            CENTER PANEL
        =========================== */}

        <section className="center-panel">

          <div className="form-card">

            <h2>💬 Customer Message</h2>

            <textarea
              className="form-control"
              rows="10"
              name="message"
              placeholder="Paste customer message here..."
              value={form.message}
              onChange={handleChange}
            />

            <div className="form-grid">

              <div>

                <label>Platform</label>

                <select
                  name="platform"
                  className="form-control"
                  value={form.platform}
                  onChange={handleChange}
                >
                  <option>Email</option>
                  <option>WhatsApp</option>
                  <option>Facebook</option>
                  <option>Instagram</option>
                  <option>Website Chat</option>
                </select>

              </div>

              <div>

                <label>Tone</label>

                <select
                  name="tone"
                  className="form-control"
                  value={form.tone}
                  onChange={handleChange}
                >
                  <option>Professional</option>
                  <option>Friendly</option>
                  <option>Empathetic</option>
                  <option>Formal</option>
                </select>

              </div>

            </div>

            <label>Company Name</label>

            <input
              type="text"
              className="form-control"
              name="company"
              placeholder="Enter company name"
              value={form.company}
              onChange={handleChange}
            />

            <label>Company Policy</label>

            <textarea
              rows="4"
              className="form-control"
              name="policy"
              placeholder="Example: Refund allowed within 7 days"
              value={form.policy}
              onChange={handleChange}
            />

            <div className="button-row">

              <button
                className="voice-btn"
                onClick={startListening}
                type="button"
              >

                <FaMicrophone />

                {listening ? " Listening..." : " Voice Input"}

              </button>

              <button
                className="analyze-btn"
                onClick={analyzeCustomer}
                disabled={loading}
                type="button"
              >

                {loading ? "Analyzing..." : "✨ Analyze"}

              </button>

            </div>

          </div>

        </section>

        <aside className="right-panel">

          <div className="analysis-card">

            <h3>📊 Analysis Summary</h3>

            <ul>
              <li><strong>Sentiment:</strong> {analysis.sentiment}</li>
              <li><strong>Intent:</strong> {analysis.intent}</li>
              <li><strong>Priority:</strong> {analysis.priority}</li>
              <li><strong>Suggested Action:</strong> {analysis.action}</li>
            </ul>

          </div>

          <div className="output-card">

            <h3>📝 Suggested Reply</h3>

            {output ? (
              <div className="markdown-output">
                <ReactMarkdown>{output}</ReactMarkdown>
              </div>
            ) : (
              <p className="empty-output">
                Fill the customer message and click Analyze to generate a response.
              </p>
            )}

          </div>

        </aside>

      </div>

    </div>
  );
}
