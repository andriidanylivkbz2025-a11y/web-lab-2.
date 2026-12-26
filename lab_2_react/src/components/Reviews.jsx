import { useEffect, useState } from 'react';

function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts/4/comments')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => setReviews(data))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <section
      id="reviews"
      className="md:col-span-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4"
    >
      <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white pb-2 border-b border-slate-200 dark:border-slate-800">
        Відгуки попередніх роботодавців
      </h2>

      {error && (
        <p className="text-sm text-red-600 dark:text-red-400">
          Помилка завантаження відгуків: {error}
        </p>
      )}

      {!error && reviews.length === 0 && (
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Завантаження відгуків...
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reviews.map((item) => (
          <article
            key={item.id}
            className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700"
          >
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              {item.name}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 mb-2">
              {item.email}
            </p>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {item.body}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Reviews;
