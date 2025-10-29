import { useMemo } from 'react';
import Header from './components/Header.jsx';
import ProgressSummary from './components/ProgressSummary.jsx';
import DayGrid from './components/DayGrid.jsx';
import FocusLegend from './components/FocusLegend.jsx';
import ReflectionBoard from './components/ReflectionBoard.jsx';
import usePersistentState from './hooks/usePersistentState.js';
import { days } from './data/days.js';
import './styles/app.css';

const dayMap = new Map(days.map((day) => [day.id, day]));

const defaultProgress = days.reduce((acc, day) => {
  acc[day.id] = {
    completed: false,
    energy: 'stable',
    notes: '',
    reflection: '',
    completedAt: null
  };
  return acc;
}, {});

const energyLabels = {
  low: 'Низкая',
  stable: 'Стабильная',
  high: 'Высокая'
};

export default function App() {
  const [progress, setProgress] = usePersistentState('progress-75-hard', defaultProgress);

  const metrics = useMemo(() => calculateMetrics(progress), [progress]);
  const highlights = useMemo(() => selectHighlights(progress), [progress]);

  const handleToggleComplete = (dayId) => {
    setProgress((prev) => {
      const next = { ...prev };
      const current = next[dayId];
      next[dayId] = {
        ...current,
        completed: !current.completed,
        completedAt: !current.completed ? new Date().toISOString() : null
      };
      return next;
    });
  };

  const handleUpdateDay = (dayId, updates) => {
    setProgress((prev) => ({
      ...prev,
      [dayId]: {
        ...prev[dayId],
        ...updates
      }
    }));
  };

  return (
    <div className="app-shell">
      <Header completedCount={metrics.completedCount} totalDays={days.length} streak={metrics.streak} />
      <main className="app-main">
        <ProgressSummary
          completedCount={metrics.completedCount}
          totalDays={days.length}
          streak={metrics.streak}
          focusStats={metrics.focusStats}
          energyScore={metrics.energyScore}
        />
        <DayGrid
          days={days}
          progress={progress}
          onToggleComplete={handleToggleComplete}
          onUpdateDay={handleUpdateDay}
        />
        <ReflectionBoard
          highlights={highlights.map((item) => ({
            ...item,
            energyLabel: energyLabels[item.energy]
          }))}
        />
        <FocusLegend />
      </main>
    </div>
  );
}

function calculateMetrics(progress) {
  const entries = Object.entries(progress).sort((a, b) => Number(a[0]) - Number(b[0]));
  const values = entries.map(([, state]) => state);
  const completed = values.filter((day) => day.completed);
  const completedCount = completed.length;

  let currentStreak = 0;
  entries.forEach(([, state]) => {
    if (state.completed) {
      currentStreak += 1;
    } else {
      currentStreak = 0;
    }
  });

  const focusStats = Object.entries(progress).reduce((acc, [dayId, state]) => {
    if (!state.completed) return acc;
    const day = dayMap.get(Number(dayId));
    if (!day) return acc;
    const group = acc.find((item) => item.key === day.focus);
    if (group) {
      group.count += 1;
    }
    return acc;
  }, [
    { key: 'mindset', label: 'Мышление', count: 0, color: '#6366f1' },
    { key: 'body', label: 'Тело', count: 0, color: '#f97316' },
    { key: 'systems', label: 'Системы', count: 0, color: '#10b981' },
    { key: 'relationships', label: 'Связи', count: 0, color: '#ec4899' },
    { key: 'strategy', label: 'Стратегия', count: 0, color: '#14b8a6' }
  ]);

  const energyScore = (() => {
    if (completedCount === 0) return '—';
    const energyWeights = { low: 1, stable: 2, high: 3 };
    const score =
      completed.reduce((sum, day) => sum + energyWeights[day.energy], 0) / completedCount;
    if (score < 1.5) return 'Низкая';
    if (score < 2.5) return 'Стабильная';
    return 'Высокая';
  })();

  return {
    completedCount,
    streak: currentStreak,
    focusStats,
    energyScore
  };
}

function selectHighlights(progress) {
  return Object.entries(progress)
    .filter(([, state]) => state.completed && (state.notes || state.reflection))
    .sort((a, b) => {
      const bTime = new Date(b[1].completedAt || 0).getTime();
      const aTime = new Date(a[1].completedAt || 0).getTime();
      return bTime - aTime;
    })
    .slice(0, 6)
    .map(([dayId, state]) => ({
      dayId: Number(dayId),
      notes: state.notes || 'Без заметок, но день закрыт. Это тоже победа!',
      reflection: state.reflection,
      energy: state.energy
    }));
}
