// Global Life Play v4.0.0 — Tam 12'li 3B Pixar Tarzı WebP İkon Seti + Vektör Yedekler
(function () {
  "use strict";

  const W = function (inner) {
    return `<svg class="ico-svg" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
  };

  const IMG_ICONS = [
    "ana-sayfa", "kiz", "araba", "ates-ve-buz", "macera",
    "spor", "iki-kisilik", "bulmaca", "birlestirme", "beceri",
    "kelime", "egitici"
  ];

  // Alt kategori eşlemeleri de uyumlu 3B ikonları kullansın
  const ALIASES = {
    "yaris": "araba",
    "park": "araba",
    "futbol": "spor",
    "efsaneler": "macera",
    "aksiyon": "macera",
    "platform": "beceri",
    "arcade": "beceri",
    "zeka": "bulmaca",
    "strateji": "bulmaca",
    "balon": "birlestirme",
    "cozy": "kiz",
    "boyama": "kiz",
    "cocuk": "ana-sayfa"
  };

  const SVGS = {
    "daha": W(`
      <circle cx="15" cy="32" r="8" fill="#f97316" stroke="#7c2d12" stroke-width="2.8"/>
      <circle cx="32" cy="32" r="8" fill="#2563eb" stroke="#1e3a8a" stroke-width="2.8"/>
      <circle cx="49" cy="32" r="8" fill="#16a34a" stroke="#14532d" stroke-width="2.8"/>
      <circle cx="12.8" cy="29.2" r="2.2" fill="#fff" opacity="0.78"/>
      <circle cx="29.8" cy="29.2" r="2.2" fill="#fff" opacity="0.78"/>
      <circle cx="46.8" cy="29.2" r="2.2" fill="#fff" opacity="0.78"/>
    `),
    "crown": W(`
      <defs><linearGradient id="cr-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="60%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#b45309"/></linearGradient></defs>
      <path d="M9 48 L6 18 L21 30 L32 10 L43 30 L58 18 L55 48 Z" fill="url(#cr-g)" stroke="#78350f" stroke-width="3.2" stroke-linejoin="round"/>
      <rect x="9" y="46" width="46" height="8" rx="4" fill="#fbbf24" stroke="#78350f" stroke-width="2.8"/>
      <circle cx="32" cy="37" r="4" fill="#38bdf8" stroke="#fff" stroke-width="1.5"/>
    `)
  };

  window.GLG_ICONS = {
    get: function (slug, fallbackEmoji) {
      if (IMG_ICONS.indexOf(slug) !== -1) {
        return `<img class="ico-3d" src="./ico-${slug}.webp?v=4.0.0" alt="" width="42" height="42" decoding="async">`;
      }
      if (SVGS[slug]) return SVGS[slug];
      if (ALIASES[slug]) {
        return `<img class="ico-3d" src="./ico-${ALIASES[slug]}.webp?v=4.0.0" alt="" width="28" height="28" loading="lazy" decoding="async">`;
      }
      return `<span class="ico-emoji">${fallbackEmoji || "🎮"}</span>`;
    }
  };
})();
