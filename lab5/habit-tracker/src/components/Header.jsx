export function Header({ totalCount, completedCount }) {
  return (
    <header style={{ borderBottom: '1px solid #ccc', paddingBottom: '10px', marginBottom: '20px' }}>
      <h1>Трекер привычек</h1>
      <p>
        Выполнено сегодня: <strong>{completedCount}</strong> из <strong>{totalCount}</strong>
      </p>
    </header>
  );
}
