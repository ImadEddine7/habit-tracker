import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'habit-tracker-data';

function getStoredData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* ignore */ }
  return { habits: [], logs: {} };
}

export function useHabitData() {
  const [data, setData] = useState(getStoredData);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const addHabit = useCallback((name) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setData(prev => {
      if (prev.habits.includes(trimmed)) return prev;
      return { ...prev, habits: [...prev.habits, trimmed] };
    });
  }, []);

  const removeHabit = useCallback((name) => {
    setData(prev => ({
      habits: prev.habits.filter(h => h !== name),
      logs: Object.fromEntries(
        Object.entries(prev.logs).map(([date, entries]) => {
          const { [name]: _, ...rest } = entries;
          return [date, rest];
        })
      )
    }));
  }, []);

  const toggleHabit = useCallback((date, habit, done) => {
    setData(prev => ({
      ...prev,
      logs: {
        ...prev.logs,
        [date]: {
          ...(prev.logs[date] || {}),
          [habit]: done
        }
      }
    }));
  }, []);

  return { habits: data.habits, logs: data.logs, addHabit, removeHabit, toggleHabit };
}
