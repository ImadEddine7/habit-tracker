import { useState } from 'react';
import PeriodSelector from './PeriodSelector';
import StreakDisplay from './StreakDisplay';
import { getPeriodDates } from '../utils/streaks';

export default function AgendaView({ habits, logs, onToggle }) {
  const [period, setPeriod] = useState('week');
  const dates = getPeriodDates(period);
  const today = new Date().toISOString().split('T')[0];

  const formatHeader = (dateStr) => {
    const d = new Date(dateStr + 'T00:00:00');
    if (period === 'week') {
      return d.toLocaleDateString('en', { weekday: 'short', day: 'numeric' });
    } else if (period === 'month') {
      return d.getDate().toString();
    } else {
      return d.toLocaleDateString('en', { month: 'short', day: 'numeric' });
    }
  };

  return (
    <div className="agenda-view">
      <PeriodSelector period={period} onChange={setPeriod} />

      {habits.length === 0 ? (
        <p className="empty-state">Add some habits above to start tracking!</p>
      ) : (
        <div className="agenda-grid-wrapper">
          <div className="agenda-grid" style={{ gridTemplateColumns: `150px repeat(${dates.length}, 1fr)` }}>
            <div className="grid-header corner">Habit</div>
            {dates.map(date => (
              <div key={date} className={`grid-header ${date === today ? 'today' : ''}`}>
                {formatHeader(date)}
              </div>
            ))}

            {habits.map(habit => (
              <>
                <div key={`${habit}-label`} className="grid-habit-name">{habit}</div>
                {dates.map(date => {
                  const done = logs[date]?.[habit];
                  return (
                    <div key={`${habit}-${date}`} className={`grid-cell ${date === today ? 'today' : ''}`}>
                      <label className={`radio-label done ${done === true ? 'selected' : ''}`}>
                        <input
                          type="radio"
                          name={`${habit}-${date}`}
                          checked={done === true}
                          onChange={() => onToggle(date, habit, true)}
                        />
                        <span className="checkmark">&#10003;</span>
                      </label>
                      <label className={`radio-label not-done ${done === false ? 'selected' : ''}`}>
                        <input
                          type="radio"
                          name={`${habit}-${date}`}
                          checked={done === false}
                          onChange={() => onToggle(date, habit, false)}
                        />
                        <span className="checkmark">&#10007;</span>
                      </label>
                    </div>
                  );
                })}
              </>
            ))}
          </div>
        </div>
      )}

      <StreakDisplay habits={habits} logs={logs} />
    </div>
  );
}
