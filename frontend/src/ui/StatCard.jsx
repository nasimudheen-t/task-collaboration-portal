import "./StatCard.css";

export default function StatCard({ label, value, icon: Icon, color }) {
  return (
    <div className="stat-card">
      <div className="stat-card-content">
        <div>
          <p className="stat-label">{label}</p>
          <p className="stat-value">{value}</p>
        </div>

        <div className={`stat-icon ${color}`}>
          <Icon className="icon" />
        </div>
      </div>
    </div>
  );
}