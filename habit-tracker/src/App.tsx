import { useEffect } from 'react';
import { Header } from './components/Header';
import { HabitForm } from './components/HabitForm';
import { HabitFilter } from './components/HabitFilter';
import { HabitList } from './components/HabitList';
import { useHabitStore } from './store/useHabitStore';

export function App() {
  const fetchHabits = useHabitStore((state) => state.fetchHabits);
  const isLoading = useHabitStore((state) => state.isLoading);

  useEffect(() => {
    fetchHabits();
  }, [fetchHabits]);

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', fontFamily: 'sans-serif', color: '#222', backgroundColor: '#fff', padding: '20px', borderRadius: '8px' }}>
      <Header />
      <HabitForm />
      {isLoading && <p style={{ color: '#0066cc' }}>Загрузка данных из БД...</p>}
      <HabitFilter />
      <HabitList />
    </div>
  );
}

export default App;
