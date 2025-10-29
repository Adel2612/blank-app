import './ReflectionBoard.css';

export default function ReflectionBoard({ highlights }) {
  if (highlights.length === 0) {
    return (
      <section className="reflection-board empty">
        <h2>Доказательства движения</h2>
        <p>Как только начнёшь заполнять заметки и завершать дни — здесь появятся инсайты и победы.</p>
      </section>
    );
  }

  return (
    <section className="reflection-board">
      <header>
        <div>
          <h2>Доказательства движения</h2>
          <p>Живые цитаты и инсайты из последних выполненных дней. Возвращайся сюда, когда нужна мотивация.</p>
        </div>
      </header>
      <div className="reflection-board__items">
        {highlights.map((highlight) => (
          <article key={highlight.dayId}>
            <header>
              <span className="day-index">День {highlight.dayId}</span>
              <span className={`energy energy--${highlight.energy}`}>{highlight.energyLabel}</span>
            </header>
            <p className="insight">{highlight.notes}</p>
            {highlight.reflection && (
              <p className="reflection">«{highlight.reflection}»</p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
