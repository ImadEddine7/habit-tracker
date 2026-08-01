import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HabitForm from './components/HabitForm';
import AgendaView from './components/AgendaView';
import Dashboard from './components/Dashboard';
import { useHabitData } from './hooks/useLocalStorage';

export default function App() {
  const { habits, logs, addHabit, removeHabit, toggleHabit } = useHabitData();

  return (
    <HashRouter>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={
              <>
                <HabitForm habits={habits} onAdd={addHabit} onRemove={removeHabit} />
                <AgendaView habits={habits} logs={logs} onToggle={toggleHabit} />
              </>
            } />
            <Route path="/dashboard" element={
              <Dashboard habits={habits} logs={logs} />
            } />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
}
