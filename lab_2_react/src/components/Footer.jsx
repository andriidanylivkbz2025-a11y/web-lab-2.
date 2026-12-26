import { useEffect, useState } from 'react';

function Footer() {
  const [systemEntries, setSystemEntries] = useState([]);

  useEffect(() => {
    const info = {
      userAgent: navigator.userAgent,
      platform: navigator.platform || 'Unknown',
      language: navigator.language,
      screen: `${window.screen.width}x${window.screen.height}`,
    };

    Object.entries(info).forEach(([key, value]) => {
      localStorage.setItem(`sys_${key}`, value);
    });

    const loaded = [];
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      loaded.push([key, localStorage.getItem(key)]);
    }
    setSystemEntries(loaded);
  }, []);

  return (
    <footer id="contacts" className="bg-slate-950 text-slate-300 border-t border-slate-800 mt-auto">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white mb-2">
              Контакти
            </h2>
            <ul className="flex flex-col sm:flex-row sm:gap-5 gap-1 text-sm">
              <li>
                GitHub:{' '}
                <a
                  href="https://github.com/andriidanylivkbz2025-a11y"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-400 hover:text-white underline underline-offset-4 transition"
                >
                  github.com/andriidanylivkbz2025-a11y
                </a>
              </li>
              <li>
                Університет:{' '}
                <a
                  href="https://lpnu.ua"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-400 hover:text-white underline underline-offset-4 transition"
                >
                  НУ «Львівська політехніка»
                </a>
              </li>
            </ul>
          </div>
          <p className="text-xs text-slate-400 tracking-wide">
            &copy; 2026 Данилів Андрій Павлович
          </p>
        </div>

        <div className="p-4 rounded-lg bg-slate-900 border border-slate-800">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-2">
            Системна інформація (localStorage)
          </h3>
          <ul className="space-y-1 text-xs text-slate-400 break-all">
            {systemEntries.map(([key, value]) => (
              <li key={key}>
                <span className="font-semibold text-slate-300">{key}:</span> {value}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
