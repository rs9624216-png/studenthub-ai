import { useState, useMemo } from "react";
import ReactMarkdown from "react-markdown";
import {
  FaCopy,
  FaDownload,
  FaSyncAlt,
  FaTrash,
  FaHeartbeat,
} from "react-icons/fa";

import { generateSalesAnalysis } from "../services/api";
import "../styles/Sales.css";

const STEPS = [
  {
    key: "basics",
    label: "Business",
    fields: ["businessName", "industry"],
  },
  {
    key: "financials",
    label: "Financials",
    fields: ["revenue", "expenses", "profit"],
  },
  {
    key: "customers",
    label: "Customers",
    fields: ["customers", "newCustomers", "returningCustomers"],
  },
  {
    key: "market",
    label: "Products & Marketing",
    fields: ["products", "marketing", "marketingBudget"],
  },
  {
    key: "outlook",
    label: "Challenges & Goals",
    fields: ["problems", "goals", "notes"],
  },
];

const FIELD_META = {
  businessName: { label: "Business name", placeholder: "e.g. Northbrook Coffee Co." },
  industry: { label: "Industry", placeholder: "e.g. Food & Beverage" },
  revenue: { label: "Monthly revenue", placeholder: "e.g. 42000" },
  expenses: { label: "Monthly expenses", placeholder: "e.g. 31000" },
  profit: { label: "Monthly profit", placeholder: "e.g. 11000" },
  customers: { label: "Total customers", placeholder: "e.g. 1200" },
  newCustomers: { label: "New customers", placeholder: "e.g. 180" },
  returningCustomers: { label: "Returning customers", placeholder: "e.g. 1020" },
  products: { label: "Top selling products", placeholder: "List your best sellers…", area: true },
  marketing: { label: "Marketing channels", placeholder: "e.g. Instagram, referrals" },
  marketingBudget: { label: "Marketing budget", placeholder: "e.g. 2500 / month" },
  problems: { label: "Current problems", placeholder: "What's holding growth back?", area: true },
  goals: { label: "Business goals", placeholder: "Where do you want to be in a year?", area: true },
  notes: { label: "Additional notes", placeholder: "Anything else worth knowing…", area: true },
};

function toNumber(v) {
  const n = parseFloat(String(v).replace(/[^0-9.-]/g, ""));
  return Number.isFinite(n) ? n : null;
}

function extractScore(report) {
  if (!report) return null;
  const m = report.match(/(\d{1,3})\s*\/\s*100/);
  if (m) return Math.max(0, Math.min(100, parseInt(m[1], 10)));
  return null;
}

export default function Sales() {
  const [formData, setFormData] = useState({
    businessName: "",
    industry: "",
    revenue: "",
    expenses: "",
    profit: "",
    customers: "",
    newCustomers: "",
    returningCustomers: "",
    products: "",
    marketing: "",
    marketingBudget: "",
    problems: "",
    goals: "",
    notes: "",
  });

  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const margin = useMemo(() => {
    const rev = toNumber(formData.revenue);
    const prof = toNumber(formData.profit);
    if (rev && prof !== null && rev !== 0) return Math.round((prof / rev) * 100);
    return null;
  }, [formData.revenue, formData.profit]);

  const retention = useMemo(() => {
    const total = toNumber(formData.customers);
    const returning = toNumber(formData.returningCustomers);
    if (total && returning !== null && total !== 0) return Math.round((returning / total) * 100);
    return null;
  }, [formData.customers, formData.returningCustomers]);

  const buildSalesPrompt = () => `You are a top-tier business consultant and sales strategist.

Analyze this business and generate a professional report using beautiful Markdown.

Business Name: ${formData.businessName}
Industry: ${formData.industry}
Monthly Revenue: ${formData.revenue}
Monthly Expenses: ${formData.expenses}
Monthly Profit: ${formData.profit}
Total Customers: ${formData.customers}
New Customers: ${formData.newCustomers}
Returning Customers: ${formData.returningCustomers}
Top Selling Products: ${formData.products}
Marketing Channels: ${formData.marketing}
Marketing Budget: ${formData.marketingBudget}
Current Problems: ${formData.problems}
Business Goals: ${formData.goals}
Additional Notes: ${formData.notes}

Generate a report with these exact sections:

# Overall Business Score (/100)
# Executive Summary
# Business Health
# Revenue Analysis
# Expense Analysis
# Profitability Analysis
# Customer Analysis
# Sales Performance
# Marketing Analysis
# Biggest Problems
# Biggest Opportunities
# SWOT Analysis
# Risks
# Revenue Improvement Ideas
# Cost Reduction Ideas
# Next 7 Days Action Plan
# Next 30 Days Strategy
# Final Recommendation

Return professional, highly readable Markdown with clear business insights and recommendations.
Make sure the very first section states the score explicitly as "NN/100".`;

  const handleAnalyze = async () => {
    if (!formData.businessName.trim() || !formData.industry.trim()) {
      setError("Please enter the business name and industry.");
      setStep(0);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const prompt = buildSalesPrompt();
      const result = await generateSalesAnalysis(prompt);
      setReport(result);
    } catch (err) {
      setError("Failed to analyze business. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const copyReport = async () => {
    if (!report) return;
    await navigator.clipboard.writeText(report);
    alert("Business report copied successfully!");
  };

  const downloadReport = () => {
    if (!report) return;
    const blob = new Blob([report], { type: "text/plain;charset=utf-8" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Business_Analysis_Report.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const clearReport = () => {
    setReport("");
    setError("");
  };

  const score = extractScore(report);
  const scoreState = score === null ? "unknown" : score >= 70 ? "good" : score >= 40 ? "fair" : "risk";
  const current = STEPS[step];
  const dashOffset = score === null ? 283 : 283 - (283 * score) / 100;

  return (
    <div className="cockpit">
      <div className="cockpit-masthead">
        <span className="cockpit-eyebrow">Business Health</span>
        <h1 className="cockpit-title">Vitals Cockpit</h1>
        <p className="cockpit-sub">
          Walk through five quick check-ins about your business, then run a full
          AI diagnostic — complete with a live business score.
        </p>
      </div>

      <div className="cockpit-surface">
        {/* ---------------- INTAKE STEPPER ---------------- */}
        <div className="panel">
          <div className="stepper">
            {STEPS.map((s, i) => (
              <button
                key={s.key}
                type="button"
                className={`step-dot ${i === step ? "is-active" : ""} ${i < step ? "is-done" : ""}`}
                onClick={() => setStep(i)}
              >
                <span className="step-index">{i + 1}</span>
                <span className="step-label">{s.label}</span>
              </button>
            ))}
          </div>

          <div className="step-body">
            {current.fields.map((name) => {
              const meta = FIELD_META[name];
              return meta.area ? (
                <label className="field" key={name}>
                  <span className="field-label">{meta.label}</span>
                  <textarea
                    className="field-control"
                    name={name}
                    placeholder={meta.placeholder}
                    rows={3}
                    value={formData[name]}
                    onChange={handleChange}
                  />
                </label>
              ) : (
                <label className="field" key={name}>
                  <span className="field-label">{meta.label}</span>
                  <input
                    className="field-control"
                    name={name}
                    placeholder={meta.placeholder}
                    value={formData[name]}
                    onChange={handleChange}
                  />
                </label>
              );
            })}

            {current.key === "financials" && margin !== null && (
              <div className="kpi-chip">
                <FaHeartbeat /> Live margin: <strong>{margin}%</strong>
              </div>
            )}
            {current.key === "customers" && retention !== null && (
              <div className="kpi-chip">
                <FaHeartbeat /> Live retention: <strong>{retention}%</strong>
              </div>
            )}
          </div>

          <div className="step-nav">
            <button
              type="button"
              className="nav-btn"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
            >
              Back
            </button>

            {step < STEPS.length - 1 ? (
              <button
                type="button"
                className="nav-btn nav-btn-primary"
                onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
              >
                Next
              </button>
            ) : (
              <button
                type="button"
                className="nav-btn nav-btn-primary"
                onClick={handleAnalyze}
                disabled={loading}
              >
                {loading ? "Running diagnostic…" : "Run analysis"}
              </button>
            )}
          </div>

          {error && <div className="error-banner">{error}</div>}
        </div>

        {/* ---------------- REPORT ---------------- */}
        <div className="panel report-panel">
          <div className="report-head">
            <h2>Diagnostic report</h2>
            {report && (
              <div className={`dial dial-${scoreState}`}>
                <svg viewBox="0 0 100 100" className="dial-svg">
                  <circle cx="50" cy="50" r="45" className="dial-track" />
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    className="dial-progress"
                    style={{ strokeDashoffset: dashOffset }}
                  />
                </svg>
                <div className="dial-value">{score !== null ? score : "–"}</div>
              </div>
            )}
          </div>

          {!report ? (
            <div className="report-empty">
              <svg viewBox="0 0 260 220" className="preview-art" aria-hidden="true">
                <circle cx="130" cy="82" r="58" className="preview-ring" />
                <circle cx="130" cy="82" r="58" className="preview-ring-progress" />
                {Array.from({ length: 24 }).map((_, i) => {
                  const angle = (i / 24) * Math.PI * 2;
                  const x1 = 130 + Math.cos(angle) * 66;
                  const y1 = 82 + Math.sin(angle) * 66;
                  const x2 = 130 + Math.cos(angle) * 72;
                  const y2 = 82 + Math.sin(angle) * 72;
                  return (
                    <line
                      key={i}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      className="preview-tick"
                    />
                  );
                })}
                <text x="130" y="90" textAnchor="middle" className="preview-dial-text">
                  --
                </text>

                <g className="preview-lines">
                  <rect x="30" y="160" width="200" height="7" rx="3.5" />
                  <rect x="30" y="177" width="150" height="7" rx="3.5" />
                  <rect x="30" y="194" width="170" height="7" rx="3.5" />
                </g>

                <g className="preview-bars">
                  <rect x="200" y="140" width="10" height="14" rx="2" />
                  <rect x="214" y="130" width="10" height="24" rx="2" />
                  <rect x="228" y="120" width="10" height="34" rx="2" />
                </g>
              </svg>

              <h3>No diagnostic yet</h3>
              <p>Complete the check-in and run analysis — your score, charts and full report will render here.</p>
            </div>
          ) : (
            <>
              <div className="report-content">
                <ReactMarkdown>{report}</ReactMarkdown>
              </div>

              <div className="report-actions">
                <button type="button" className="action-btn" onClick={copyReport}>
                  <FaCopy /> Copy
                </button>
                <button type="button" className="action-btn" onClick={handleAnalyze}>
                  <FaSyncAlt /> Regenerate
                </button>
                <button type="button" className="action-btn" onClick={downloadReport}>
                  <FaDownload /> Download
                </button>
                <button type="button" className="action-btn action-btn-ghost" onClick={clearReport}>
                  <FaTrash /> Clear
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
