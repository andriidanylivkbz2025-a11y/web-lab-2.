function Experience() {
  return (
    <section
      id="experience"
      className="md:col-span-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-5"
    >
      <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white pb-2 border-b border-slate-200 dark:border-slate-800">
        Досвід та навчальні проєкти
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <article className="p-5 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 hover:border-slate-400 hover:shadow-md hover:-translate-y-0.5 transition duration-200">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
            Утиліта аналізу вразливостей CVE через NVD API 2.0
          </h3>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1 mb-3 uppercase tracking-wide">
            Python-розробник • 2026
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
            <li>Реалізовано клієнт для NVD CVE API 2.0 із перевіркою структури JSON та обробкою мережевих і HTTP-помилок.</li>
            <li>Відокремлено модуль отримання даних від логіки аналізу оцінок CVSS v3.1.</li>
            <li>Покрито функціональність автоматизованими тестами pytest з ізоляцією від мережі (54 тести) та перевіркою стилю Ruff.</li>
          </ul>
        </article>

        <article className="p-5 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 hover:border-slate-400 hover:shadow-md hover:-translate-y-0.5 transition duration-200">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
            Вебсервіс обліку подій автентифікації
          </h3>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1 mb-3 uppercase tracking-wide">
            Backend-розробник • 2026
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
            <li>Розроблено REST API на базі Python (FastAPI) для фіксації та аналізу подій входу користувачів.</li>
            <li>Налаштовано валідацію вхідних даних за допомогою Pydantic та роботу з реляційною базою даних.</li>
          </ul>
        </article>
      </div>
    </section>
  );
}

export default Experience;
