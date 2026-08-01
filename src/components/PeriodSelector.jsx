export default function PeriodSelector({ period, onChange }) {
  return (
    <div className="period-selector">
      {['week', 'month', 'year'].map(p => (
        <button
          key={p}
          className={`period-btn ${period === p ? 'active' : ''}`}
          onClick={() => onChange(p)}
        >
          {p.charAt(0).toUpperCase() + p.slice(1)}
        </button>
      ))}
    </div>
  );
}
