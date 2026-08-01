import { useState } from 'react';
import PeriodSelector from './PeriodSelector';
import { getCompletionRate, getLongestStreak, getCurrentStreak, getPeriodDates } from '../utils/streaks';

export default function Dashboard({ habits, logs }) {
  const [period, setPeriod] = useState('month');
  const dates = getPeriodDates(period);
  const startDate = dates[0];
  const endDate = dates[dates.length - 1];

  if (habits.length === 0) {
    return (
      <div className="dashboard">
        <p className="empty-state">Add some habits to see your performance!</p>
      </div>
    );
  }

  const rates = habits.map(habit => ({
    habit,
    rate: getCompletionRate(logs, habit, startDate, endDate),
    currentStreak: getCurrentStreak(logs, habit),
    longestStreak: getLongestStreak(logs, habit),
  }));

  const overallRate = Math.round(rates.reduce((sum, r) => sum + r.rate, 0) / rates.length);

  return (
    <div className="dashboard">
      <PeriodSelector period={period} onChange={setPeriod} />

      <div className="dashboard-overall">
        <div className="overall-score">
          <span className="score-value">{overallRate}%</span>
          <span className="score-label">Overall Completion</span>
        </div>
      </div>

      <div className="dashboard-habits">
        {rates.map(({ habit, rate, currentStreak, longestStreak }) => (
          <div key={habit} className="dashboard-habit-card">
            <div className="habit-card-header">
              <span className="habit-card-name">{habit}</span>
              <span className="habit-card-rate">{rate}%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${rate}%` }} />
            </div>
            <div className="habit-card-streaks">
              <span>&#128293; Current: {currentStreak} days</span>
              <span>&#127942; Best: {longestStreak} days</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
