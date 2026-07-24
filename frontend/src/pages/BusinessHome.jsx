import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import FeatureCard from "../components/FeatureCard";
import "../styles/BusinessHome.css";

export default function BusinessHome() {
  return (
    <div className="business-shell">
      <Sidebar />

      <div className="business-main">
        <Navbar />

        <div className="business-content">
          <div className="business-hero">
            <div>
              <div className="business-eyebrow">Business Control Center</div>
              <h1>Business Hub</h1>
              <p>
                Manage every AI tool from one dashboard and move faster with a unified workflow.
              </p>
            </div>

            <div className="hero-stats">
              <div className="stat-pill">
                <strong>4</strong>
                <span>AI Modules</span>
              </div>
              <div className="stat-pill">
                <strong>Live</strong>
                <span>Ops Status</span>
              </div>
            </div>
          </div>

          <div className="feature-grid">
            <FeatureCard
              title="Marketing Generator"
              description="Generate AI marketing content."
              icon="📢"
              color="var(--green)"
              path="/admin/marketing"
            />

            <FeatureCard
              title="Invoice Generator"
              description="Create professional invoices."
              icon="🧾"
              color="var(--green)"
              path="/admin/invoice"
            />

            <FeatureCard
              title="Sales Analysis"
              description="Analyze your sales data."
              icon="📊"
              color="var(--green)"
              path="/admin/sales"
            />

            <FeatureCard
              title="Customer Reply"
              description="Generate AI customer replies."
              icon="💬"
              color="var(--green)"
              path="/admin/customer-reply"
            />
          </div>
        </div>
      </div>
    </div>
  );
}