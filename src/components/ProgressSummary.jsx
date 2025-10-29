import ProgressBar from './ProgressBar.jsx';
import './ProgressSummary.css';

export default function ProgressSummary({
  completedCount,
  totalDays,
  streak,
  focusStats,
  energyScore
}) {
  const completionPercent = Math.round((completedCount / totalDays) * 100);

  return (
    <section className="summary-panel">
      <div className="summary-header">
        <h2>Контрольная панель прогресса</h2>
        <p>Отмечай выполненные дни, отслеживай баланс фокуса и управляй своей энергией.</p>
      </div>
      <ProgressBar value={completionPercent} label="Общий прогресс" />
      <div className="summary-grid">
        <article>
          <h3>Серии и стабильность</h3>
          <ul>
            <li>
              <span>Текущая серия</span>
              <strong>{streak} дн.</strong>
            </li>
            <li>
              <span>Дней закрыто</span>
              <strong>
                {completedCount}/{totalDays}
              </strong>
            </li>
            <li>
              <span>Средняя энергия</span>
              <strong>{energyScore}</strong>
            </li>
          </ul>
        </article>
        <article>
          <h3>Баланс фокуса</h3>
          <ul className="focus-breakdown">
            {focusStats.map((item) => (
              <li key={item.key}>
                <span className="focus-dot" style={{ backgroundColor: item.color }} />
                <span>{item.label}</span>
                <strong>{item.count}</strong>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
