import { getCurrentStreak, getOverallStreak } from '../utils/streaks';

export default function StreakDisplay({ habits, logs }) {
  if (habits.length === 0) return null;

  const overall = getOverallStreak(logs, habits);

  return (
    <div className="streak-display">
      <div className="streak-overall">
        <span className="fire">&#128293;</span>
        <span className="streak-count">{overall}</span>
        <span className="streak-label">day overall streak</span>
      </div>
      <div className="streak-list">
        {habits.map(habit => {
          const streak = getCurrentStreak(logs, habit);
          return (
            <div key={habit} className="streak-item">
              <span className="fire">&#128293;</span>
              <span className="streak-count">{streak}</span>
              <span className="streak-habit-name">{habit}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
