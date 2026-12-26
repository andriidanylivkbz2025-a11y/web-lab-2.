function Skills() {
  const skillGroups = [
    {
      title: 'Мови та розмітка',
      items: ['Python', 'HTML5', 'CSS3', 'JavaScript (ES6+)', 'SQL'],
    },
    {
      title: 'Фреймворки та інструменти',
      items: ['FastAPI', 'React', 'Vite', 'Tailwind CSS', 'pytest', 'Ruff'],
    },
    {
      title: 'Контроль версій та середовище',
      items: ['Git', 'GitHub', 'VS Code', 'Chrome DevTools'],
    },
    {
      title: 'Кібербезпека та мережі',
      items: ['HTTP/HTTPS', 'TLS', 'CVE / CVSS v3.1', 'Мережеве адміністрування'],
    },
  ];

  return (
    <section
      id="skills"
      className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-md transition duration-200"
    >
      <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white pb-2 mb-4 border-b border-slate-200 dark:border-slate-800">
        Технічні навички
      </h2>
      <div className="space-y-3.5">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              {group.title}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-900 hover:text-white dark:hover:bg-slate-200 dark:hover:text-slate-900 transition duration-150"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
