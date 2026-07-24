import { useState } from "react";
import ReactMarkdown from "react-markdown";
import {
  FaCopy,
  FaTrash,
  FaSyncAlt,
  FaDownload,
  FaFileInvoiceDollar,
} from "react-icons/fa";

import "../styles/ProposalGenerator.css";
import { generateAI } from "../services/api";

export default function ProposalGenerator() {
  const [form, setForm] = useState({
    clientName: "",
    company: "",
    industry: "",
    project: "",
    description: "",
    budget: "",
    timeline: "",
    proposalType: "Website Development",
    tone: "Professional",
  });

  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
    const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const generateProposal = async () => {
    if (!form.project.trim() || !form.description.trim()) {
      alert("Please fill in Project Name and Description.");
      return;
    }

    setLoading(true);

    try {
      const prompt = `
You are a Senior Business Proposal Writer.

Create a premium business proposal using the following information.

Client Name: ${form.clientName}
Company: ${form.company}
Industry: ${form.industry}
Project: ${form.project}

Project Description:
${form.description}

Budget:
${form.budget}

Timeline:
${form.timeline}

Proposal Type:
${form.proposalType}

Tone:
${form.tone}

Generate a complete proposal with the following sections:

1. Executive Summary
2. Scope of Work
3. Deliverables
4. Pricing Explanation
5. Payment Terms
6. Timeline
7. Assumptions
8. Follow-up Email
9. Negotiation Message

Write everything in a professional business proposal format.
`;

      const result = await generateAI(prompt);

      setOutput(result);
    } catch (error) {
      console.error(error);
      setOutput("Failed to generate proposal.");
    } finally {
      setLoading(false);
    }
  };

  const copyProposal = async () => {
        if (!output) return;

    await navigator.clipboard.writeText(output);

    alert("Proposal copied successfully!");
  };

  const clearProposal = () => {
    setOutput("");
  };

  const downloadProposal = () => {
    if (!output) return;

    const blob = new Blob([output], {
      type: "text/plain;charset=utf-8",
    });

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "Business_Proposal.txt";
        document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);

    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="proposal-page">
      <div className="proposal-header">
        <div className="proposal-header-badge">AI Draft Engine</div>
        <h1>🧾 AI Proposal Generator</h1>
        <p>
          Create professional business proposals, quotations, and payment terms using AI.
        </p>
      </div>

      <div className="proposal-grid">
        <div className="card">
          <div className="card-head">
            <h2 className="card-title">Project Information</h2>
            <span className="mini-pill">Precision Form</span>
          </div>

          <div className="form-grid">
            <div className="field-group field-full">
              <label>Client Name</label>
              <input className="form-control" type="text" name="clientName" placeholder="Client Name" value={form.clientName} onChange={handleChange} />
            </div>

            <div className="field-group">
              <label>Company Name</label>
              <input className="form-control" type="text" name="company" placeholder="Company Name" value={form.company} onChange={handleChange} />
            </div>

            <div className="field-group">
              <label>Industry</label>
              <input className="form-control" type="text" name="industry" placeholder="Industry" value={form.industry} onChange={handleChange} />
            </div>

            <div className="field-group field-full">
              <label>Project Title</label>
              <input className="form-control" type="text" name="project" placeholder="Project Title" value={form.project} onChange={handleChange} />
            </div>

            <div className="field-group field-full">
              <label>Project Description</label>
              <textarea className="form-control" name="description" placeholder="Project Description" rows="5" value={form.description} onChange={handleChange} />
            </div>

            <div className="field-group">
              <label>Estimated Budget</label>
              <input className="form-control" type="text" name="budget" placeholder="Estimated Budget" value={form.budget} onChange={handleChange} />
            </div>

            <div className="field-group">
              <label>Timeline</label>
              <input className="form-control" type="text" name="timeline" placeholder="Project Timeline (e.g. 30 Days)" value={form.timeline} onChange={handleChange} />
            </div>

            <div className="field-group">
              <label>Proposal Type</label>
              <select className="form-control" name="proposalType" value={form.proposalType} onChange={handleChange}>
                <option>Website Development</option>
                <option>Mobile App</option>
                <option>Digital Marketing</option>
                <option>SEO</option>
                <option>Branding</option>
                <option>Graphic Design</option>
                <option>Consultation</option>
              </select>
            </div>

            <div className="field-group">
              <label>Tone</label>
              <select className="form-control" name="tone" value={form.tone} onChange={handleChange}>
                <option>Professional</option>
                <option>Corporate</option>
                <option>Friendly</option>
                <option>Premium</option>
              </select>
            </div>
          </div>

          <button className="generate-btn" onClick={generateProposal} disabled={loading}>
            {loading ? "Generating Proposal..." : "✨ Generate Proposal"}
          </button>
        </div>

        <div className="output-card">
          <div className="output-header">
            <FaFileInvoiceDollar size={26} />
            <h2>Generated Proposal</h2>
          </div>

          {!output ? (
            <div className="empty-output">
              <FaFileInvoiceDollar size={70} />
              <h3>No Proposal Yet</h3>
              <p>
                Fill in the project details and click
                <strong> Generate Proposal</strong>.
              </p>
            </div>
          ) : (
            <>
              <div className="output-content">
                <ReactMarkdown>{output}</ReactMarkdown>
              </div>

              <div className="action-buttons">
                <button className="copy-btn" onClick={copyProposal}>
                  <FaCopy />
                  Copy
                </button>

                <button className="regenerate-btn" onClick={generateProposal}>
                  <FaSyncAlt />
                  Regenerate
                </button>

                <button className="download-btn" onClick={downloadProposal}>
                  <FaDownload />
                  Download
                </button>

                <button className="clear-btn" onClick={clearProposal}>
                  <FaTrash />
                  Clear
                </button>
              </div>
            </>
          )}
        </div>

      </div>

    </div>
  );
}