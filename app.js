(() => {
  'use strict';
  const copy = {
    zh: {
      title: '很高兴认识你！ · 伊克 / 晓天',
      description: '伊克是我的龙犬角色，朋友们可以叫我晓天。在这里找到我的 QQ、X、Instagram 和 Bluesky。',
      greeting: '很高兴认识你！',
      eyebrow: '我叫', name: '伊克', characterNote: '（角色名）',
      aliasLabel: '也可以叫我', aliasName: '晓天',
      avatarAlt: '伊克的龙犬角色头像',
      intro: '龙犬 · 狗狗龙',
      blog: '读读我的博客', connections: '从这里开始认识我：', sectionNote: '多多指教！',
      connectionNote: '以上方式都有几率捕捉我！',
      newTab: '（在新标签页打开）', footer: '伊克正在探索世界！'
    },
    en: {
      title: 'Good to meet you! · Eik / Authid',
      description: 'Eik is my dog–dragon character. Friends can call me Authid.',
      greeting: 'Good to meet you!',
      eyebrow: 'My name is', name: 'Eik', characterNote: '(character name)',
      aliasLabel: 'I also go by', aliasName: 'Authid',
      avatarAlt: 'Eik, my dog–dragon character',
      intro: 'Dog + Dragon Hybrid',
      blog: 'Read my blog', connections: "Here's where to find me:", sectionNote: 'Come say hi!',
      connectionNote: 'You might catch me on any of these!',
      newTab: ' (opens in a new tab)', footer: 'Eik is currently exploring the world!'
    }
  };
  const storageKey = 'authid-social-hub-language';
  function preferredLanguage() {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (_) { /* Links and language switching work when storage is unavailable. */ }
    const languages = navigator.languages?.length ? navigator.languages : [navigator.language || 'en'];
    for (const candidate of languages) {
      const language = String(candidate).toLowerCase().split('-')[0];
      if (language === 'zh' || language === 'en') return language;
    }
    return 'en';
  }
  function applyLanguage(language, remember) {
    if (!Object.hasOwn(copy, language)) return;
    const text = copy[language];
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
    document.title = text.title;
    document.querySelector('meta[name="description"]').setAttribute('content', text.description);
    document.querySelectorAll('[data-i18n]').forEach(element => {
      const key = element.dataset.i18n;
      if (Object.hasOwn(text, key)) element.textContent = text[key];
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(element => {
      const key = element.dataset.i18nAlt;
      if (Object.hasOwn(text, key)) element.setAttribute('alt', text[key]);
    });
    document.querySelectorAll('[data-language]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.language === language));
    });
    if (remember) {
      try { localStorage.setItem(storageKey, language); } catch (_) { /* Preference is optional. */ }
    }
  }
  document.querySelectorAll('[data-language]').forEach(button => {
    button.addEventListener('click', () => applyLanguage(button.dataset.language, true));
  });
  document.getElementById('year').textContent = String(new Date().getFullYear());
  applyLanguage(preferredLanguage(), false);
  document.querySelector('.language-switch').hidden = false;
})();
