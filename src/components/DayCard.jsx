import { useState } from 'react';
import { focusMap } from '../data/days.js';
import './DayCard.css';

const energyLabels = {
  low: 'Низкая',
  stable: 'Стабильная',
  high: 'Высокая'
};

export default function DayCard({ day, state, onToggleComplete, onUpdate }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const focus = focusMap[day.focus];

  const handleEnergyChange = (event) => {
    onUpdate({ energy: event.target.value });
  };

  const handleNotesChange = (event) => {
    onUpdate({ notes: event.target.value });
  };

  const handleReflectionChange = (event) => {
    onUpdate({ reflection: event.target.value });
  };

  return (
    <article
      className={`day-card ${state.completed ? 'day-card--completed' : ''}`}
      data-focus={day.focus}
    >
      <header className="day-card__header">
        <div>
          <span className="day-index">День {day.id}</span>
          <h3>{day.title}</h3>
        </div>
        <div className="day-card__badges">
          <span className={`focus-pill focus-pill--${day.focus}`}>{day.focusLabel}</span>
          <span className="intensity-pill">{day.intensity}</span>
          {day.milestone && <span className="milestone">Майлстоун</span>}
        </div>
      </header>

      <p className="day-card__challenge">{day.challenge}</p>

      <div className="day-card__details">
        <div>
          <h4>Ключевая практика</h4>
          <p>{day.practice}</p>
        </div>
        <div>
          <h4>Рефлексия дня</h4>
          <p>{day.reflection}</p>
        </div>
      </div>

      <div className="day-card__controls">
        <button
          type="button"
          className={`complete-btn ${state.completed ? 'is-active' : ''}`}
          onClick={onToggleComplete}
        >
          {state.completed ? 'Завершено' : 'Отметить как выполнено'}
        </button>
        <div className="energy-select">
          <label htmlFor={`energy-${day.id}`}>Энергия</label>
          <select id={`energy-${day.id}`} value={state.energy} onChange={handleEnergyChange}>
            {Object.entries(energyLabels).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="button"
        className="expand-notes"
        onClick={() => setIsExpanded((prev) => !prev)}
      >
        {isExpanded ? 'Свернуть заметки' : 'Заметки и инсайты'}
      </button>

      {isExpanded && (
        <div className="day-card__notes">
          <label>
            Заметки о практике
            <textarea
              placeholder="Что сработало сегодня? Что усложнило задачу?"
              value={state.notes}
              onChange={handleNotesChange}
              rows={3}
            />
          </label>
          <label>
            Рефлексия
            <textarea
              placeholder="Запиши инсайты, цитаты, вопросы к себе."
              value={state.reflection}
              onChange={handleReflectionChange}
              rows={3}
            />
          </label>
        </div>
      )}

      <footer className="day-card__footer">
        <span className="focus-description">{focus.description}</span>
        <span className="celebration">{day.celebration}</span>
      </footer>
    </article>
  );
}
