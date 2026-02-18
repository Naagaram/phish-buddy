export default function Header({ page, onNavigate, darkMode, setDarkMode }) {
  return (
    <header className="sticky top-0 z-20 border-b border-white/20 bg-white/60 backdrop-blur dark:bg-zinc-900/70">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <h1 className="font-display text-xl font-bold">MoodFlix</h1>
        <nav className="flex items-center gap-2 text-sm">
          <Tab label="Discover" active={page === 'discover'} onClick={() => onNavigate('discover')} />
          <Tab label="Results" active={page === 'results'} onClick={() => onNavigate('results')} />
          <Tab label="Profile" active={page === 'profile'} onClick={() => onNavigate('profile')} />
          <button className="rounded-full border px-3 py-1" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? 'Light' : 'Dark'}
          </button>
        </nav>
      </div>
    </header>
  );
}

function Tab({ label, active, onClick }) {
  return (
    <button
      className={`rounded-full px-3 py-1 ${active ? 'bg-ink text-white' : 'bg-white/80 dark:bg-zinc-800'}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}
