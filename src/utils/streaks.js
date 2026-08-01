function formatDate(d) {
  return d.toISOString().split('T')[0];
}

export function getCurrentStreak(logs, habit) {
  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const d = new Date(today);
  while (true) {
    const key = formatDate(d);
    const entry = logs[key];
    if (entry && entry[habit] === true) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

export function getLongestStreak(logs, habit) {
  const dates = Object.keys(logs).filter(d => logs[d][habit] === true).sort();
  if (dates.length === 0) return 0;

  let longest = 1;
  let current = 1;

  for (let i = 1; i < dates.length; i++) {
    const prev = new Date(dates[i - 1]);
    const curr = new Date(dates[i]);
    const diff = (curr - prev) / (1000 * 60 * 60 * 24);
    if (diff === 1) {
      current++;
      longest = Math.max(longest, current);
    } else {
      current = 1;
    }
  }
  return longest;
}

export function getOverallStreak(logs, habits) {
  if (habits.length === 0) return 0;
  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const d = new Date(today);
  while (true) {
    const key = formatDate(d);
    const entry = logs[key];
    if (entry && habits.every(h => entry[h] === true)) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

export function getCompletionRate(logs, habit, startDate, endDate) {
  let total = 0;
  let done = 0;
  const d = new Date(startDate);
  const end = new Date(endDate);

  while (d <= end) {
    total++;
    const key = formatDate(d);
    if (logs[key] && logs[key][habit] === true) done++;
    d.setDate(d.getDate() + 1);
  }
  return total === 0 ? 0 : Math.round((done / total) * 100);
}

export function getPeriodDates(period) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dates = [];

  if (period === 'week') {
    const start = new Date(today);
    start.setDate(today.getDate() - today.getDay());
    for (let i = 0; i < 7; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      dates.push(formatDate(d));
    }
  } else if (period === 'month') {
    const start = new Date(today.getFullYear(), today.getMonth(), 1);
    const end = new Date(today.getFullYear(), today.getMonth() + 1, 0);
    const d = new Date(start);
    while (d <= end) {
      dates.push(formatDate(d));
      d.setDate(d.getDate() + 1);
    }
  } else {
    const start = new Date(today.getFullYear(), 0, 1);
    const d = new Date(start);
    while (d <= today) {
      dates.push(formatDate(d));
      d.setDate(d.getDate() + 1);
    }
  }
  return dates;
}
