import { useMemo, useState } from 'react';
import DayCard from './DayCard.jsx';
import './DayGrid.css';

const statusFilters = [
  { id: 'all', label: 'Все дни' },
  { id: 'active', label: 'Текущий фокус' },
  { id: 'completed', label: 'Завершено' },
  { id: 'upcoming', label: 'Впереди' }
];

export default function DayGrid({ days, progress, onToggleComplete, onUpdateDay }) {
  const [statusFilter, setStatusFilter] = useState('all');
  const [focusFilter, setFocusFilter] = useState('all');
  const nextActiveDay = useMemo(() => nextUncompletedDay(progress), [progress]);

  const filteredDays = useMemo(() => {
    return days.filter((day) => {
      const state = progress[day.id];
      if (statusFilter === 'completed' && !state.completed) return false;
      if (statusFilter === 'active' && (state.completed || day.id > nextActiveDay)) {
        return false;
      }
      if (statusFilter === 'upcoming' && (state.completed || day.id <= nextActiveDay)) {
        return false;
      }
      if (focusFilter !== 'all' && day.focus !== focusFilter) return false;
      return true;
    });
  }, [days, focusFilter, nextActiveDay, progress, statusFilter]);

  return (
    <section className="day-grid">
      <div className="day-grid__header">
        <h2>Навигация по 75 дням</h2>
        <div className="filters">
          <div className="filter-group">
            {statusFilters.map((item) => (
              <button
                key={item.id}
                type="button"
                className={item.id === statusFilter ? 'is-active' : ''}
                onClick={() => setStatusFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <select
            value={focusFilter}
            onChange={(event) => setFocusFilter(event.target.value)}
            aria-label="Фокус"
          >
            <option value="all">Все фокусы</option>
            <option value="mindset">Мышление</option>
            <option value="body">Тело</option>
            <option value="systems">Системы</option>
            <option value="relationships">Связи</option>
            <option value="strategy">Стратегия</option>
          </select>
        </div>
      </div>

      <div className="day-grid__list">
        {filteredDays.map((day) => (
          <DayCard
            key={day.id}
            day={day}
            state={progress[day.id]}
            onToggleComplete={() => onToggleComplete(day.id)}
            onUpdate={(updates) => onUpdateDay(day.id, updates)}
          />
        ))}
      </div>
    </section>
  );
}

function nextUncompletedDay(progress) {
  const entries = Object.entries(progress).sort((a, b) => Number(a[0]) - Number(b[0]));
  const firstIncomplete = entries.find(([, value]) => !value.completed);
  return firstIncomplete ? Number(firstIncomplete[0]) : entries.length;
}
