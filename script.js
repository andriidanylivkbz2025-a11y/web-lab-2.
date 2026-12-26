// Варіант №4 — JSONPlaceholder endpoint
const COMMENTS_URL = 'https://jsonplaceholder.typicode.com/posts/4/comments';

// 1. Збереження інформації про ОС та браузер у localStorage і виведення у футер
function saveAndRenderSystemInfo() {
  const systemData = {
    userAgent: navigator.userAgent,
    platform: navigator.platform || 'Unknown',
    language: navigator.language,
    cookiesEnabled: String(navigator.cookieEnabled),
    screenResolution: `${window.screen.width}x${window.screen.height}`,
  };

  Object.entries(systemData).forEach(([key, value]) => {
    localStorage.setItem(`sys_${key}`, value);
  });

  const listEl = document.getElementById('storage-list');
  if (!listEl) return;
  listEl.innerHTML = '';

  for (let i = 0; i < localStorage.length; i += 1) {
    const key = localStorage.key(i);
    const value = localStorage.getItem(key);
    const li = document.createElement('li');
    li.innerHTML = `<strong>${key}:</strong> ${value}`;
    listEl.appendChild(li);
  }
}

// 2. Завантаження коментарів попередніх роботодавців із JSONPlaceholder (Варіант №4)
async function loadEmployerComments() {
  const container = document.getElementById('comments-container');
  if (!container) return;

  try {
    const response = await fetch(COMMENTS_URL);
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    const comments = await response.json();
    container.innerHTML = '';

    comments.forEach((comment) => {
      const article = document.createElement('article');
      article.className = 'comment-card';
      article.innerHTML = `
        <h3>${comment.name}</h3>
        <p class="comment-email">${comment.email}</p>
        <p>${comment.body}</p>
      `;
      container.appendChild(article);
    });
  } catch (error) {
    container.innerHTML = `<p class="meta">Не вдалося завантажити відгуки: ${error.message}</p>`;
  }
}

// 3. Модальне вікно форми зворотного зв'язку через 1 хвилину (60 000 мс)
function initFeedbackModal() {
  const modal = document.getElementById('feedback-modal');
  const closeBtn = document.getElementById('close-modal');
  if (!modal || !closeBtn) return;

  setTimeout(() => {
    modal.classList.remove('hidden');
  }, 60000);

  closeBtn.addEventListener('click', () => {
    modal.classList.add('hidden');
  });

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      modal.classList.add('hidden');
    }
  });
}

// 4. Автоматичний (07:00-21:00) та ручний перемикач денної/нічної теми
function initThemeSwitcher() {
  const toggleBtn = document.getElementById('theme-toggle');
  if (!toggleBtn) return;

  const applyTheme = (isDark) => {
    document.body.classList.toggle('dark-theme', isDark);
    toggleBtn.textContent = isDark ? 'Денна тема' : 'Нічна тема';
  };

  const currentHour = new Date().getHours();
  let isDark = !(currentHour >= 7 && currentHour < 21);
  applyTheme(isDark);

  toggleBtn.addEventListener('click', () => {
    isDark = !isDark;
    applyTheme(isDark);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  saveAndRenderSystemInfo();
  loadEmployerComments();
  initFeedbackModal();
  initThemeSwitcher();
});
