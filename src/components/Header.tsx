export function Header() {
  return (
    <header className="app-header">
      <div className="app-header__badge">Redux Toolkit • PV511</div>
      <h1 className="app-header__title">Менеджер завдань</h1>
      <p className="app-header__subtitle">
        Керування списком справ через глобальний Store без props drilling
      </p>
    </header>
  );
}
