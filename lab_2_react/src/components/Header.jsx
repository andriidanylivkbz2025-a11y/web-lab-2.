function Header({ theme, onToggleTheme }) {
  const navLinks = [
    { href: '#about', label: 'Про мене' },
    { href: '#experience', label: 'Досвід та проєкти' },
    { href: '#reviews', label: 'Відгуки' },
    { href: '#education', label: 'Освіта' },
    { href: '#skills', label: 'Навички' },
    { href: '#contacts', label: 'Контакти' },
  ];

  return (
    <header className="bg-slate-950 text-slate-100 border-b border-slate-800 shadow-lg">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-9 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-xs font-medium tracking-wide text-slate-300 uppercase">
              <span>НУ «Львівська політехніка»</span>
              <span className="text-slate-500">•</span>
              <span>Група КБ-21з</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Данилів Андрій Павлович
            </h1>
            <p className="text-base sm:text-lg text-slate-300 max-w-3xl">
              Студент спеціальності «Кібербезпека» | Початківець у веброзробці та Python-розробці
            </p>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            className="self-start px-4 py-2 rounded-lg text-sm font-medium bg-slate-900 border border-slate-600 text-slate-100 hover:bg-slate-800 hover:border-slate-400 transition cursor-pointer shrink-0"
          >
            {theme === 'dark' ? 'Денна тема' : 'Нічна тема'}
          </button>
        </div>

        <nav aria-label="Навігація по розділах резюме">
          <ul className="flex flex-wrap gap-2.5">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-block px-4 py-1.5 rounded-lg text-sm font-medium bg-slate-900 border border-slate-700 text-slate-200 hover:bg-slate-800 hover:border-slate-500 hover:text-white focus:outline-none focus:ring-2 focus:ring-slate-400 transition duration-200"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
