document.addEventListener('DOMContentLoaded', () => {
  const langToggle = document.getElementById('langToggle');
  if (!langToggle) return;

  const languageKey = 'flting.language';

  function applyLanguage(lang) {
    const isChinese = lang === 'zh';
    document.documentElement.lang = isChinese ? 'zh-CN' : 'en';
    langToggle.textContent = isChinese ? 'EN' : '中文';
    langToggle.lang = isChinese ? 'en' : 'zh-CN';
    langToggle.setAttribute('aria-label', isChinese ? 'Switch to English' : '切换到中文');
    document.querySelectorAll('[data-en][data-zh]').forEach(el => {
      if (el instanceof HTMLImageElement) {
        el.alt = el.dataset[lang];
      } else {
        el.textContent = el.dataset[lang];
      }
    });
  }

  function restoreLanguage() {
    let lang = document.documentElement.lang === 'zh-CN' ? 'zh' : 'en';
    try {
      lang = localStorage.getItem(languageKey) === 'zh' ? 'zh' : 'en';
    } catch {
      // Keep the current language when browser storage is disabled.
    }
    applyLanguage(lang);
  }

  restoreLanguage();
  window.addEventListener('pageshow', event => {
    if (event.persisted) restoreLanguage();
  });

  langToggle.addEventListener('click', () => {
    const lang = document.documentElement.lang === 'en' ? 'zh' : 'en';
    applyLanguage(lang);
    try {
      localStorage.setItem(languageKey, lang);
    } catch {
      // Switching languages still works for this page.
    }
  });
});
