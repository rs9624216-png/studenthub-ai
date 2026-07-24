import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import {
  FaCopy,
  FaDownload,
  FaMicrophone,
  FaRobot,
  FaSyncAlt,
  FaTrash,
} from "react-icons/fa";

import "../styles/Marketing.css";
import { generateAI } from "../services/api";

const initialForm = {
  product: "",
  description: "",
  audience: "General",
  tone: "Professional",
  platform: "Instagram",
  type: "Promotional Post",
};

const templateCards = [
  { icon: "📸", label: "Instagram", type: "Instagram Post", platform: "Instagram" },
  { icon: "📘", label: "Facebook Ad", type: "Facebook Ad", platform: "Facebook" },
  { icon: "💼", label: "LinkedIn", type: "LinkedIn Post", platform: "LinkedIn" },
  { icon: "📧", label: "Email", type: "Email", platform: "Email" },
  { icon: "✍️", label: "Blog", type: "Blog", platform: "Blog" },
  { icon: "🛍️", label: "Product Description", type: "Product Description", platform: "Website" },
];

const suggestionChips = [
  {
    label: "🔥 Summer Sale",
    description:
      "Create an Instagram campaign for a summer sale with attractive offers and engaging captions.",
  },
  {
    label: "🚀 Product Launch",
    description:
      "Generate marketing content for launching a brand new product with excitement and urgency.",
  },
  {
    label: "🎉 Festival Offer",
    description:
      "Create a festive promotional campaign with discounts, offers and emotional storytelling.",
  },
  {
    label: "💎 Luxury Brand",
    description:
      "Generate premium luxury brand marketing content targeting high-income customers.",
  },
  {
    label: "📱 Social Campaign",
    description:
      "Write a complete social media campaign with captions, hashtags and CTA.",
  },
  {
    label: "✍ SEO Blog",
    description: "Generate SEO optimized blog content to improve Google ranking.",
  },
];

export default function Marketing() {
  const [form, setForm] = useState(initialForm);
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [statusMessage, setStatusMessage] = useState("");
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);

  useEffect(() => {
    const savedHistory = localStorage.getItem("marketingHistory");

    if (savedHistory) {
      try {
        const parsedHistory = JSON.parse(savedHistory);
        setHistory(parsedHistory);
      } catch {
        localStorage.removeItem("marketingHistory");
      }
    }
  }, []);

  useEffect(() => {
    if (history.length > 0) {
      localStorage.setItem("marketingHistory", JSON.stringify(history));
    }
  }, [history]);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prevForm) => ({
      ...prevForm,
      [name]: value,
    }));
  };

  const updateFormWithTemplate = (template) => {
    setForm((prevForm) => ({
      ...prevForm,
      platform: template.platform,
      type: template.type,
    }));
  };

  const buildPrompt = () => {
    return `Create ${form.type} marketing content for ${form.product || "the business"}.

Business/Product: ${form.product}
Description: ${form.description}
Audience: ${form.audience}
Tone: ${form.tone}
Platform: ${form.platform}
Content Type: ${form.type}

Write a polished, human-friendly marketing result that is ready to publish. Use clean Markdown headings, bullet points, engaging language, and conversion-focused messaging.`;
  };

  const generateContent = async () => {
    if (!form.product.trim() || !form.description.trim()) {
      setStatusMessage("Please add the product name and the description before generating.");
      return;
    }

    setLoading(true);
    setStatusMessage("");

    try {
      const prompt = buildPrompt();
      const result = await generateAI(prompt);

      setOutput(result);
      saveHistory(result);
    } catch {
      setStatusMessage("Unable to generate content right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const saveHistory = (result) => {
    const newItem = {
      id: Date.now(),
      title: form.product || "Untitled Campaign",
      type: form.type,
      content: result,
      formSnapshot: { ...form },
    };

    setHistory((prevHistory) => [newItem, ...prevHistory].slice(0, 10));
  };

  const copyContent = async () => {
    if (!output) return;

    await navigator.clipboard.writeText(output);
    setStatusMessage("Content copied to clipboard.");
  };

  const downloadContent = () => {
    if (!output) return;

    const blob = new Blob([output], { type: "text/plain;charset=utf-8" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "marketing-content.md";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    setStatusMessage("Content downloaded successfully.");
  };

  const clearContent = () => {
    setOutput("");
    setStatusMessage("Output cleared.");
  };

  const openHistory = (item) => {
    setOutput(item.content);
    setForm(item.formSnapshot || initialForm);
    setStatusMessage("History item reopened.");
  };

  const deleteHistory = (id) => {
    setHistory((prevHistory) => prevHistory.filter((item) => item.id !== id));
    setStatusMessage("History item deleted.");
  };

  const startVoiceInput = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setStatusMessage("Voice input is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onstart = () => {
      setIsListening(true);
      setStatusMessage("Listening... Speak into your microphone.");
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setForm((prevForm) => ({
        ...prevForm,
        description: prevForm.description
          ? `${prevForm.description} ${transcript}`.trim()
          : transcript,
      }));
      setStatusMessage("Voice input added to the description.");
    };

    recognition.onerror = () => {
      setIsListening(false);
      setStatusMessage("Voice input could not be captured. Please try again.");
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const applySuggestion = (description) => {
    setForm((prevForm) => ({
      ...prevForm,
      description,
    }));
  };

  return (
    <div className="marketing-page">
      <section className="hero-card">
        <div className="hero-icon">
          <FaRobot />
        </div>
        <span className="hero-badge">AI Marketing Studio</span>
        <h1>Create content that sells</h1>
        <p>
          Generate polished marketing ideas, ad copy, captions, and brand messaging in seconds.
        </p>
      </section>

      <div className="marketing-grid">
        <section className="input-card">
          <div className="section-heading">
            <div>
              <p className="section-label">Creative Workspace</p>
              <h2>Create Content</h2>
            </div>
          </div>

          <div className="field-group">
            <label htmlFor="product" className="field-label">
              Product or Service
            </label>
            <input
              id="product"
              name="product"
              placeholder="Enter your product or service name"
              value={form.product}
              onChange={handleChange}
              className="modern-input"
            />
          </div>

          <div className="field-group">
            <label htmlFor="description" className="field-label">
              Campaign Description
            </label>
            <textarea
              id="description"
              rows={6}
              name="description"
              placeholder="Describe your business, offer, goals, or launch message"
              value={form.description}
              onChange={handleChange}
              className="modern-input"
            />
          </div>

          <div className="select-grid">
            <div className="field-group">
              <label htmlFor="audience" className="field-label">
                Audience
              </label>
              <select
                id="audience"
                name="audience"
                value={form.audience}
                onChange={handleChange}
                className="modern-input"
              >
                <option>General</option>
                <option>Students</option>
                <option>Professionals</option>
                <option>Business Owners</option>
              </select>
            </div>

            <div className="field-group">
              <label htmlFor="tone" className="field-label">
                Tone
              </label>
              <select
                id="tone"
                name="tone"
                value={form.tone}
                onChange={handleChange}
                className="modern-input"
              >
                <option>Professional</option>
                <option>Friendly</option>
                <option>Luxury</option>
                <option>Funny</option>
                <option>Persuasive</option>
              </select>
            </div>
          </div>

          <div className="select-grid">
            <div className="field-group">
              <label htmlFor="platform" className="field-label">
                Platform
              </label>
              <select
                id="platform"
                name="platform"
                value={form.platform}
                onChange={handleChange}
                className="modern-input"
              >
                <option>Instagram</option>
                <option>Facebook</option>
                <option>LinkedIn</option>
                <option>X (Twitter)</option>
                <option>Email</option>
                <option>Blog</option>
              </select>
            </div>

            <div className="field-group">
              <label htmlFor="type" className="field-label">
                Content Type
              </label>
              <select
                id="type"
                name="type"
                value={form.type}
                onChange={handleChange}
                className="modern-input"
              >
                <option>Promotional Post</option>
                <option>Caption</option>
                <option>Advertisement</option>
                <option>Email</option>
                <option>Blog</option>
                <option>Product Description</option>
              </select>
            </div>
          </div>

          <div className="action-row">
            <button
              type="button"
              className="voice-btn"
              onClick={startVoiceInput}
              disabled={loading}
            >
              <FaMicrophone />
              <span>{isListening ? "Listening..." : "Voice Input"}</span>
            </button>

            <button
              type="button"
              className="generate-btn"
              onClick={generateContent}
              disabled={loading}
            >
              <span className="generate-label">{loading ? "🤖 Generating..." : "✨ Generate Content"}</span>
            </button>
          </div>

          {statusMessage && <div className="status-pill">{statusMessage}</div>}
        </section>

        <section className="output-card">
          <div className="output-header">
            <h2>
              <FaRobot />
              <span>AI Generated Content</span>
            </h2>

            <div className="toolbar">
              <button type="button" onClick={copyContent} aria-label="Copy content">
                <FaCopy />
              </button>
              <button type="button" onClick={generateContent} aria-label="Regenerate content">
                <FaSyncAlt />
              </button>
              <button type="button" onClick={downloadContent} aria-label="Download content">
                <FaDownload />
              </button>
              <button type="button" onClick={clearContent} aria-label="Clear output">
                <FaTrash />
              </button>
            </div>
          </div>

          {loading ? (
            <div className="loading-box">
              <div className="loader"></div>
              <h3>Gemma AI is generating...</h3>
              <p>Please wait a few seconds while your marketing copy is prepared.</p>
            </div>
          ) : output ? (
            <div className="markdown-output">
              <ReactMarkdown>{output}</ReactMarkdown>
            </div>
          ) : (
            <div className="empty-output">
              <FaRobot size={70} />
              <h3>No Content Yet</h3>
              <p>Fill in the details and click Generate to create your first marketing output.</p>
            </div>
          )}
        </section>
      </div>

      <section className="insight-panel">
        <div className="section-heading compact">
          <div>
            <p className="section-label">Quick Start</p>
            <h3>Quick Templates</h3>
          </div>
        </div>

        <div className="template-grid">
          {templateCards.map((template) => (
            <button
              key={template.label}
              type="button"
              className="template-card"
              onClick={() => updateFormWithTemplate(template)}
            >
              <span className="template-icon">{template.icon}</span>
              <span className="template-label">{template.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="insight-panel">
        <div className="section-heading compact">
          <div>
            <p className="section-label">Prompt Ideas</p>
            <h3>AI Suggestions</h3>
          </div>
        </div>

        <div className="suggestion-chips">
          {suggestionChips.map((chip) => (
            <button
              key={chip.label}
              type="button"
              className="chip"
              onClick={() => applySuggestion(chip.description)}
            >
              {chip.label}
            </button>
          ))}
        </div>
      </section>

      <section className="history-card">
        <div className="section-heading compact">
          <div>
            <p className="section-label">Saved Workspace</p>
            <h3>Recent Generations</h3>
          </div>
        </div>

        {history.length === 0 ? (
          <p className="history-empty">No history yet. Generate your first marketing output to save it here.</p>
        ) : (
          <div className="history-list">
            {history.map((item) => (
              <div key={item.id} className="history-item">
                <div className="history-main" onClick={() => openHistory(item)}>
                  <strong>{item.title}</strong>
                  <p>{item.type}</p>
                </div>

                <button
                  type="button"
                  className="history-delete"
                  onClick={() => deleteHistory(item.id)}
                  aria-label="Delete history item"
                >
                  🗑
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}