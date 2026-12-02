(() => {
  'use strict';
  const copy = {
    zh: {
      title: '伊克的社交名片 · Authid Bai',
      description: '伊克 / Authid Bai 的数字名片。在 QQ、X、Instagram 和 Bluesky 找到我。',
      eyebrow: '很高兴认识你', name: '伊克', nameNote: 'Authid Bai',
      intro: '见面不止一种方式。选一个你常用的平台，和我打个招呼。',
      blog: '读读我的博客', connections: '保持联系', sectionNote: '从这里开始',
      connectionNote: '用你觉得自在的方式联系我。',
      newTab: '（在新标签页打开）', footer: '在互联网的一角，保持联系。'
    },
    en: {
      title: 'Authid Bai · Contact & Social',
      description: 'The digital calling card of Authid Bai. Find me on QQ, X, Instagram and Bluesky.',
      eyebrow: 'GOOD TO MEET YOU', name: 'Authid Bai', nameNote: '伊克',
      intro: 'There is more than one way to say hello. Find me on your favorite platform.',
      blog: 'Read my blog', connections: 'Stay in touch', sectionNote: 'A place to start',
      connectionNote: 'Whichever feels most like you.',
      newTab: ' (opens in a new tab)', footer: 'A small corner of the internet. A way to stay in touch.'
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
