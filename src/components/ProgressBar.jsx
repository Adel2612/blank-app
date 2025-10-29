import './ProgressBar.css';

export default function ProgressBar({ value, label }) {
  return (
    <div className="progress">
      <div className="progress-header">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="progress-track">
        <div className="progress-value" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
