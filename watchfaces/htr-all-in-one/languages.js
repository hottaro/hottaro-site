'use strict';

(() => {
  const locales = {
    "cn": {
      "page": "zh.html",
      "lang": "zh-CN",
      "poster": "zh-Hans"
    },
    "en": {
      "page": "en.html",
      "lang": "en",
      "poster": "en"
    },
    "ja": {
      "page": "ja.html",
      "lang": "ja",
      "poster": "ja"
    },
    "zh-tw": {
      "page": "zh-tw.html",
      "lang": "zh-TW",
      "poster": "zh-Hant"
    },
    "ko": {
      "page": "ko.html",
      "lang": "ko",
      "poster": "ko"
    },
    "de": {
      "page": "de.html",
      "lang": "de",
      "poster": "de"
    },
    "fr": {
      "page": "fr.html",
      "lang": "fr",
      "poster": "fr"
    },
    "es": {
      "page": "es.html",
      "lang": "es",
      "poster": "es"
    },
    "ru": {
      "page": "ru.html",
      "lang": "ru",
      "poster": "ru"
    }
  };
  const sharedAnchors = new Set([
    '#main', '#overview', '#features', '#customize', '#compatibility',
    '#unlock', '#payment-methods', '#guide', '#feedback', '#release-notes', '#display-modes',
    '#explore', '#power', '#real-photos', '#faq', '#share', '#reviews'
  ]);
  const preferenceKey = 'htr.website.language';

  function matchLocale(value) {
    const code = (value || '').trim().toLowerCase().replaceAll('_', '-');
    if (/^zh-(hant|tw|hk|mo)(-|$)/.test(code)) return 'zh-tw';
    const first = code.split('-')[0];
    if (first === 'zh' || first === 'cn') return 'cn';
    return Object.hasOwn(locales, first) ? first : null;
  }

  window.HTR_LANGUAGES = { locales, matchLocale };

  function preferredLocale(url) {
    const requested = matchLocale(url.searchParams.get('lang'));
    if (requested) return requested;
    try {
      const saved = matchLocale(localStorage.getItem(preferenceKey));
      if (saved) return saved;
    } catch {}
    const primaryLanguage = navigator.languages?.[0] || navigator.language;
    return matchLocale(primaryLanguage) || 'en';
  }

  const current = new URL(location.href);
  const filename = current.pathname.split('/').pop();
  if (!filename || filename === 'index.html') {
    location.replace(new URL(locales[preferredLocale(current)].page + current.hash, current));
    return;
  }

  const picker = document.getElementById('site-language');
  picker?.addEventListener('change', () => {
    const path = locales[picker.value]?.page;
    if (!path) return;
    try { localStorage.setItem(preferenceKey, picker.value); } catch {}
    const target = new URL(path, current);
    if (sharedAnchors.has(location.hash)) {
      target.hash = location.hash;
    }
    location.assign(target);
  });

  const menu = document.querySelector('[data-localized-menu]');
  if (menu) {
    const nav = document.getElementById(menu.getAttribute('aria-controls'));
    function setOpen(open) {
      menu.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('open', open);
    }
    menu.addEventListener('click', () => setOpen(menu.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setOpen(false);
    });
  }
})();
