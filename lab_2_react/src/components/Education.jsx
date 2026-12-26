function Education() {
  return (
    <section
      id="education"
      className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-md transition duration-200"
    >
      <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white pb-2 mb-4 border-b border-slate-200 dark:border-slate-800">
        Освіта
      </h2>
      <article className="space-y-2">
        <h3 className="text-base font-semibold text-slate-900 dark:text-white">
          Національний університет «Львівська політехніка»
        </h3>
        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          Бакалавр, спеціальність 125 «Кібербезпека», Інститут комп&apos;ютерних технологій, автоматики та метрології
        </p>
        <p className="inline-block mt-2 px-3 py-1 rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300">
          2025 — теперішній час (2-й курс, група КБ-21з)
        </p>
      </article>
    </section>
  );
}

export default Education;
