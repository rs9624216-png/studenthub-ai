import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="business-sidebar">
      <div className="sidebar-brand">
        <h2>OmniCore AI</h2>
      </div>

      <div className="sidebar-nav">
        <Link className="sidebar-link" to="/admin">🏠 Dashboard</Link>
        <Link className="sidebar-link" to="/admin/marketing">📢 Marketing</Link>
        <Link className="sidebar-link" to="/admin/invoice">🧾 Invoice</Link>
        <Link className="sidebar-link" to="/admin/sales">📊 Sales</Link>
        <Link className="sidebar-link" to="/admin/customer-reply">💬 Customer Reply</Link>
      </div>
    </aside>
  );
}