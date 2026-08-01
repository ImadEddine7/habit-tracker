import { useState } from 'react';

export default function HabitForm({ habits, onAdd, onRemove }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(input);
    setInput('');
  };

  return (
    <div className="habit-form">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new habit..."
          className="habit-input"
        />
        <button type="submit" className="btn-add">Add</button>
      </form>
      <div className="habit-list">
        {habits.map(habit => (
          <div key={habit} className="habit-tag">
            <span>{habit}</span>
            <button onClick={() => onRemove(habit)} className="btn-remove" title="Remove habit">
              &times;
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
