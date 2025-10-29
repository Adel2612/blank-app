import './Header.css';

export default function Header({ completedCount, totalDays, streak }) {
  const completionPercent = Math.round((completedCount / totalDays) * 100);

  return (
    <header className="app-hero">
      <div className="hero-content">
        <p className="hero-kicker">75 дней. Характер строится ежедневными выборами.</p>
        <h1>Программа «75 сложных дней»</h1>
        <p className="hero-subtitle">
          Сфокусированная система развития силы, дисциплины и стратегического мышления. Отмечай прогресс,
          отслеживай энергию и собирай доказательства своей устойчивости каждый день.
        </p>
        <div className="hero-stats">
          <div>
            <span className="stat-label">Выполнено</span>
            <span className="stat-value">{completionPercent}%</span>
          </div>
          <div>
            <span className="stat-label">Дней закрыто</span>
            <span className="stat-value">{completedCount}/{totalDays}</span>
          </div>
          <div>
            <span className="stat-label">Актуальная серия</span>
            <span className="stat-value">{streak} дн.</span>
          </div>
        </div>
      </div>
    </header>
  );
}
