import { Link } from "react-router-dom";

export default function FeatureCard({
  title,
  description,
  icon,
  color,
  path,
}) {
  return (
    <Link className="feature-card" to={path}>
      <div className="feature-icon" style={{ background: color || "var(--green)" }}>
        {icon}
      </div>

      <h3>{title}</h3>
      <p>{description}</p>

      <div className="feature-btn" style={{ background: color || "var(--green)" }}>
        Open →
      </div>
    </Link>
  );
}