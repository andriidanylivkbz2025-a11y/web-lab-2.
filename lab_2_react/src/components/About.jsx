function About() {
  return (
    <section
      id="about"
      className="md:col-span-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 border-l-4 border-l-slate-900 dark:border-l-slate-400 p-6 shadow-sm hover:shadow-md transition duration-200"
    >
      <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white pb-2 mb-3 border-b border-slate-200 dark:border-slate-800">
        Про мене
      </h2>
      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
        Студент 2-го курсу Національного університету «Львівська політехніка» (група КБ-21з).
        Цікавлюся безпекою вебзастосунків, інтеграцією зовнішніх Web API, автоматизованим тестуванням
        та створенням структурованих клієнтських і серверних рішень.
      </p>
    </section>
  );
}

export default About;
