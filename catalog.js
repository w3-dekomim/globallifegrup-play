// Global Life Play — 20 Özgün Oyun Kataloğu, Kategoriler ve SVG Kapak Üreteci
(function () {
  "use strict";

  const CATEGORIES = [
    { slug: "ana-sayfa", icon: "🏠", nameTr: "Ana Sayfa", nameEn: "Home", color: "#ff8c2b", nav: true, isHome: true },
    { slug: "kiz", icon: "👗", nameTr: "Kız", nameEn: "Girls", color: "#ec4899", nav: true, subs: ["cozy", "cocuk"] },
    { slug: "araba", icon: "🚗", nameTr: "Araba", nameEn: "Car", color: "#3b83f7", nav: true, subs: ["yaris", "park", "beceri"] },
    { slug: "ates-ve-buz", icon: "🔥", nameTr: "Ateş & Buz", nameEn: "Fire & Ice", color: "#ef4444", nav: true, subs: ["iki-kisilik", "macera"] },
    { slug: "macera", icon: "🗺️", nameTr: "Macera", nameEn: "Adventure", color: "#f97316", nav: true, subs: ["aksiyon", "platform"] },
    { slug: "spor", icon: "⚽", nameTr: "Spor", nameEn: "Sports", color: "#16a34a", nav: true, subs: ["futbol", "iki-kisilik"] },
    { slug: "iki-kisilik", icon: "👥", nameTr: "İki Kişilik", nameEn: "2 Player", color: "#2563eb", nav: true, subs: ["ates-ve-buz", "spor", "strateji"] },
    { slug: "bulmaca", icon: "🧩", nameTr: "Bulmaca", nameEn: "Puzzle", color: "#8b5cf6", nav: true, subs: ["zeka", "kelime", "birlestirme"] },
    { slug: "birlestirme", icon: "🔢", nameTr: "Birleştirme", nameEn: "Merge", color: "#06b6d4", nav: true, subs: ["bulmaca", "balon"] },
    { slug: "beceri", icon: "🕹️", nameTr: "Beceri", nameEn: "Skill", color: "#e11d48", nav: true, subs: ["arcade", "platform", "efsaneler"] },
    { slug: "cocuk", icon: "🧸", nameTr: "Çocuk", nameEn: "Kids", color: "#f59e0b", nav: false, subs: ["egitici", "boyama", "balon"] },
    { slug: "cozy", icon: "🎨", nameTr: "Cozy", nameEn: "Cozy", color: "#a855f7", nav: false, subs: ["kiz", "boyama"] },
    { slug: "yaris", icon: "🏁", nameTr: "Yarış", nameEn: "Racing", color: "#0284c7", nav: false, subs: ["araba", "park"] },
    { slug: "park", icon: "🅿️", nameTr: "Park Etme", nameEn: "Parking", color: "#4f46e5", nav: false, subs: ["araba", "yaris"] },
    { slug: "futbol", icon: "🥅", nameTr: "Futbol", nameEn: "Soccer", color: "#15803d", nav: false, subs: ["spor"] },
    { slug: "arcade", icon: "👾", nameTr: "Arcade", nameEn: "Arcade", color: "#9333ea", nav: false, subs: ["beceri", "aksiyon"] },
    { slug: "aksiyon", icon: "💥", nameTr: "Aksiyon", nameEn: "Action", color: "#dc2626", nav: false, subs: ["macera", "arcade"] },
    { slug: "platform", icon: "🦘", nameTr: "Platform", nameEn: "Platform", color: "#0d9488", nav: false, subs: ["macera", "ates-ve-buz"] },
    { slug: "zeka", icon: "🧠", nameTr: "Zeka", nameEn: "Logic", color: "#7c3aed", nav: false, subs: ["bulmaca", "kelime", "strateji"] },
    { slug: "strateji", icon: "♟️", nameTr: "Strateji", nameEn: "Strategy", color: "#1d4ed8", nav: false, subs: ["iki-kisilik", "zeka"] },
    { slug: "kelime", icon: "🔤", nameTr: "Kelime", nameEn: "Word", color: "#059669", nav: false, subs: ["zeka", "egitici"] },
    { slug: "egitici", icon: "🚀", nameTr: "Eğitici", nameEn: "Educational", color: "#ea580c", nav: false, subs: ["cocuk", "zeka"] },
    { slug: "boyama", icon: "🖌️", nameTr: "Boyama", nameEn: "Coloring", color: "#db2777", nav: false, subs: ["cocuk", "cozy"] },
    { slug: "balon", icon: "🫧", nameTr: "Balon", nameEn: "Bubble", color: "#0891b2", nav: false, subs: ["birlestirme", "cocuk"] },
    { slug: "efsaneler", icon: "👑", nameTr: "Efsaneler Köşesi", nameEn: "Classics", color: "#1e3a8a", nav: false, subs: ["arcade", "beceri"] }
  ];

  const COLLECTIONS = {
    recommended: { slug: "onerilen", nameTr: "Önerilen Oyunlar", nameEn: "Featured Picks", color: "#2c6e1f" },
    popular: { slug: "populer", nameTr: "En Popüler Oyunlar", nameEn: "Most Popular", color: "#2c6e1f" },
    new: { slug: "yeni", nameTr: "Yeni Oyunlar", nameEn: "New Games", color: "#2c6e1f" },
    legends: { slug: "efsaneler", nameTr: "Efsaneler Köşesi", nameEn: "Legends Corner", color: "#0d2d5e" },
    kids: { slug: "cocuk", nameTr: "Çocuk Oyunları", nameEn: "Kids Games", color: "#2c6e1f" }
  };

  function makeSvgUri(svgBody, w, h) {
    const raw = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${svgBody}</svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(raw);
  }

  // Her oyun için canlı, özgün, çizgi-arcade tarzı SVG kapak illüstrasyonu
  function buildCover(id, mode) {
    const wide = mode === "wide";
    const hero = mode === "hero";
    const W = hero ? 780 : wide ? 328 : 300;
    const H = hero ? 320 : wide ? 200 : 300;
    const cx = W / 2;
    const cy = H / 2;
    const s = hero ? 1.18 : wide ? 0.72 : 1;

    const defs = {
      "neon-drift": { bg: ["#100729", "#2c1160", "#0ea5e9"], art: `<path d="M0 ${H} L${cx-36} ${H*0.36} L${cx+36} ${H*0.36} L${W} ${H} Z" fill="#171238" stroke="#22d3ee" stroke-width="5"/><line x1="${cx}" y1="${H*0.36}" x2="${cx}" y2="${H}" stroke="#facc15" stroke-width="6" stroke-dasharray="18 14"/><circle cx="${cx}" cy="${H*0.36}" r="${52*s}" fill="#f43f5e" opacity="0.88"/><g transform="translate(${cx},${cy+44*s}) scale(${s})"><polygon points="0,-52 38,34 0,18 -38,34" fill="#22d3ee" stroke="#fff" stroke-width="4"/><polygon points="0,-30 14,12 -14,12" fill="#facc15"/></g><circle cx="${cx-68*s}" cy="${cy-6*s}" r="${14*s}" fill="#facc15"/>` },
      "ates-ve-buz": { bg: ["#0f172a", "#1e3a8a", "#0f766e"], art: `<rect x="0" y="${H-54}" width="${W}" height="54" fill="#334155"/><rect x="0" y="${H-62}" width="${W*0.42}" height="14" fill="#f97316"/><rect x="${W*0.58}" y="${H-62}" width="${W*0.42}" height="14" fill="#38bdf8"/><g transform="translate(${cx-62*s},${cy+20*s}) scale(${s})"><path d="M0,-58 C24,-34 32,-8 28,22 C24,42 12,48 0,48 C-12,48 -24,42 -28,22 C-32,-8 -24,-34 0,-58 Z" fill="#ff5722" stroke="#fff" stroke-width="4"/><circle cx="-9" cy="4" r="6" fill="#fff"/><circle cx="9" cy="4" r="6" fill="#fff"/><circle cx="-9" cy="5" r="3" fill="#0f172a"/><circle cx="9" cy="5" r="3" fill="#0f172a"/></g><g transform="translate(${cx+62*s},${cy+20*s}) scale(${s})"><path d="M0,-56 C24,-30 30,-2 26,24 C22,42 12,48 0,48 C-12,48 -22,42 -26,24 C-30,-2 -24,-30 0,-56 Z" fill="#06b6d4" stroke="#fff" stroke-width="4"/><circle cx="-9" cy="4" r="6" fill="#fff"/><circle cx="9" cy="4" r="6" fill="#fff"/><circle cx="-9" cy="5" r="3" fill="#0f172a"/><circle cx="9" cy="5" r="3" fill="#0f172a"/></g><polygon points="${cx},${cy-70*s} ${cx+18*s},${cy-48*s} ${cx},${cy-26*s} ${cx-18*s},${cy-48*s}" fill="#fde047" stroke="#fff" stroke-width="3"/>` },
      "otoyol-yarisi": { bg: ["#38bdf8", "#0284c7", "#0f172a"], art: `<rect x="${W*0.18}" y="0" width="${W*0.64}" height="${H}" fill="#334155"/><rect x="${W*0.16}" y="0" width="${W*0.04}" height="${H}" fill="#facc15"/><rect x="${W*0.80}" y="0" width="${W*0.04}" height="${H}" fill="#facc15"/><line x1="${cx}" y1="0" x2="${cx}" y2="${H}" stroke="#fff" stroke-width="6" stroke-dasharray="22 18"/><g transform="translate(${cx-48*s},${cy-32*s}) scale(${s*0.75})"><rect x="-34" y="-58" width="68" height="116" rx="18" fill="#22c55e" stroke="#fff" stroke-width="4"/><rect x="-24" y="-30" width="48" height="32" rx="8" fill="#bae6fd"/></g><g transform="translate(${cx+40*s},${cy+34*s}) scale(${s*0.92})"><rect x="-34" y="-60" width="68" height="120" rx="18" fill="#ef4444" stroke="#fff" stroke-width="4"/><rect x="-24" y="-32" width="48" height="34" rx="8" fill="#fef08a"/><rect x="-12" y="-58" width="24" height="116" fill="#fff" opacity="0.22"/></g>` },
      "park-ustasi": { bg: ["#64748b", "#475569", "#334155"], art: `<rect x="${W*0.1}" y="${H*0.1}" width="${W*0.8}" height="${H*0.8}" rx="18" fill="none" stroke="#f8fafc" stroke-width="6" stroke-dasharray="18 10"/><rect x="${cx-42*s}" y="${cy-78*s}" width="${84*s}" height="${128*s}" rx="14" fill="rgba(34,197,94,0.28)" stroke="#4ade80" stroke-width="6"/><text x="${cx}" y="${cy-26*s}" text-anchor="middle" fill="#bbf7d0" font-family="Arial,sans-serif" font-size="${44*s}" font-weight="900">P</text><g transform="translate(${cx+22*s},${cy+48*s}) rotate(-18) scale(${s*0.85})"><rect x="-32" y="-54" width="64" height="108" rx="14" fill="#facc15" stroke="#0f172a" stroke-width="4"/><rect x="-22" y="-26" width="44" height="26" rx="6" fill="#0ea5e9"/></g>` },
      "altin-penalti": { bg: ["#0ea5e9", "#16a34a", "#14532d"], art: `<rect x="0" y="${H*0.44}" width="${W}" height="${H*0.56}" fill="#22c55e"/><rect x="${cx-115*s}" y="${cy-84*s}" width="${230*s}" height="${112*s}" fill="rgba(255,255,255,0.22)" stroke="#fff" stroke-width="8"/><line x1="${cx-115*s}" y1="${cy-46*s}" x2="${cx+115*s}" y2="${cy-46*s}" stroke="#fff" stroke-width="2" opacity="0.5"/><line x1="${cx-115*s}" y1="${cy-10*s}" x2="${cx+115*s}" y2="${cy-10*s}" stroke="#fff" stroke-width="2" opacity="0.5"/><g transform="translate(${cx},${cy+42*s}) scale(${s})"><circle r="44" fill="#fff" stroke="#0f172a" stroke-width="5"/><polygon points="0,-18 16,-5 10,14 -10,14 -16,-5" fill="#0f172a"/><circle cx="-18" cy="-18" r="7" fill="#facc15"/></g><circle cx="${cx+58*s}" cy="${cy-32*s}" r="${20*s}" fill="none" stroke="#facc15" stroke-width="5" stroke-dasharray="8 6"/>` },
      "turbo-hava-hokeyi": { bg: ["#0f172a", "#1d4ed8", "#0284c7"], art: `<rect x="18" y="18" width="${W-36}" height="${H-36}" rx="28" fill="#e0f2fe" stroke="#3b83f7" stroke-width="8"/><line x1="${cx}" y1="18" x2="${cx}" y2="${H-18}" stroke="#ef4444" stroke-width="5" stroke-dasharray="14 10"/><circle cx="${cx}" cy="${cy}" r="${46*s}" fill="none" stroke="#3b83f7" stroke-width="5"/><circle cx="${cx-64*s}" cy="${cy}" r="${32*s}" fill="#ef4444" stroke="#fff" stroke-width="5"/><circle cx="${cx+64*s}" cy="${cy}" r="${32*s}" fill="#22c55e" stroke="#fff" stroke-width="5"/><circle cx="${cx}" cy="${cy-18*s}" r="${18*s}" fill="#0f172a" stroke="#facc15" stroke-width="4"/>` },
      "sayi-2048": { bg: ["#fde68a", "#fbbf24", "#f97316"], art: `<g transform="translate(${cx-104*s},${cy-104*s}) scale(${s})"><rect width="208" height="208" rx="20" fill="#bbada0"/><rect x="14" y="14" width="84" height="84" rx="12" fill="#f59563"/><text x="56" y="72" text-anchor="middle" font-family="Arial,sans-serif" font-size="42" font-weight="900" fill="#fff">16</text><rect x="110" y="14" width="84" height="84" rx="12" fill="#f65e3b"/><text x="152" y="72" text-anchor="middle" font-family="Arial,sans-serif" font-size="42" font-weight="900" fill="#fff">64</text><rect x="14" y="110" width="84" height="84" rx="12" fill="#edcf72"/><text x="56" y="168" text-anchor="middle" font-family="Arial,sans-serif" font-size="38" font-weight="900" fill="#7c2d12">512</text><rect x="110" y="110" width="84" height="84" rx="12" fill="#edc22e" stroke="#fff" stroke-width="4"/><text x="152" y="166" text-anchor="middle" font-family="Arial,sans-serif" font-size="31" font-weight="900" fill="#fff">2048</text></g>` },
      "blok-kule": { bg: ["#1e1b4b", "#312e81", "#4c1d95"], art: `<g transform="translate(${cx-86*s},${cy-88*s}) scale(${s})"><rect x="0" y="116" width="42" height="42" rx="6" fill="#22d3ee" stroke="#fff" stroke-width="2"/><rect x="44" y="116" width="42" height="42" rx="6" fill="#22d3ee" stroke="#fff" stroke-width="2"/><rect x="88" y="116" width="42" height="42" rx="6" fill="#facc15" stroke="#fff" stroke-width="2"/><rect x="132" y="116" width="42" height="42" rx="6" fill="#facc15" stroke="#fff" stroke-width="2"/><rect x="44" y="72" width="42" height="42" rx="6" fill="#a855f7" stroke="#fff" stroke-width="2"/><rect x="88" y="72" width="42" height="42" rx="6" fill="#f43f5e" stroke="#fff" stroke-width="2"/><rect x="88" y="28" width="42" height="42" rx="6" fill="#f43f5e" stroke="#fff" stroke-width="2"/><rect x="0" y="72" width="42" height="42" rx="6" fill="#4ade80" stroke="#fff" stroke-width="2"/><rect x="44" y="28" width="42" height="42" rx="6" fill="#a855f7" stroke="#fff" stroke-width="2"/></g>` },
      "renkli-balonlar": { bg: ["#06b6d4", "#3b83f7", "#1e3a8a"], art: `<circle cx="${cx-58*s}" cy="${cy-54*s}" r="${32*s}" fill="#ef4444" stroke="#fff" stroke-width="4"/><circle cx="${cx}" cy="${cy-54*s}" r="${32*s}" fill="#facc15" stroke="#fff" stroke-width="4"/><circle cx="${cx+58*s}" cy="${cy-54*s}" r="${32*s}" fill="#22c55e" stroke="#fff" stroke-width="4"/><circle cx="${cx-30*s}" cy="${cy-2*s}" r="${32*s}" fill="#a855f7" stroke="#fff" stroke-width="4"/><circle cx="${cx+30*s}" cy="${cy-2*s}" r="${32*s}" fill="#ef4444" stroke="#fff" stroke-width="4"/><circle cx="${cx}" cy="${cy+72*s}" r="${26*s}" fill="#facc15" stroke="#fff" stroke-width="4"/><line x1="${cx}" y1="${cy+50*s}" x2="${cx+22*s}" y2="${cy+18*s}" stroke="#fff" stroke-width="5" stroke-dasharray="6 6"/>` },
      "meyve-yilani": { bg: ["#84cc16", "#22c55e", "#15803d"], art: `<path d="M${cx-90*s},${cy+52*s} C${cx-90*s},${cy-20*s} ${cx-10*s},${cy-20*s} ${cx-10*s},${cy+20*s} C${cx-10*s},${cy+70*s} ${cx+64*s},${cy+70*s} ${cx+64*s},${cy-44*s}" fill="none" stroke="#facc15" stroke-width="${38*s}" stroke-linecap="round"/><path d="M${cx-90*s},${cy+52*s} C${cx-90*s},${cy-20*s} ${cx-10*s},${cy-20*s} ${cx-10*s},${cy+20*s} C${cx-10*s},${cy+70*s} ${cx+64*s},${cy+70*s} ${cx+64*s},${cy-44*s}" fill="none" stroke="#166534" stroke-width="${28*s}" stroke-linecap="round"/><circle cx="${cx+58*s}" cy="${cy-48*s}" r="${5*s}" fill="#fff"/><circle cx="${cx+70*s}" cy="${cy-48*s}" r="${5*s}" fill="#fff"/><circle cx="${cx+82*s}" cy="${cy+4*s}" r="${22*s}" fill="#ef4444" stroke="#fff" stroke-width="4"/>` },
      "gokyuzu-ziplayisi": { bg: ["#38bdf8", "#93c5fd", "#fef9c3"], art: `<rect x="${cx-100*s}" y="${cy+66*s}" width="${90*s}" height="${18*s}" rx="9" fill="#22c55e" stroke="#14532d" stroke-width="3"/><rect x="${cx+10*s}" y="${cy+12*s}" width="${90*s}" height="${18*s}" rx="9" fill="#f59e0b" stroke="#78350f" stroke-width="3"/><rect x="${cx-70*s}" y="${cy-48*s}" width="${90*s}" height="${18*s}" rx="9" fill="#3b83f7" stroke="#1e3a8a" stroke-width="3"/><g transform="translate(${cx},${cy-8*s}) scale(${s})"><circle r="34" fill="#ff6b6b" stroke="#fff" stroke-width="5"/><circle cx="-11" cy="-6" r="6" fill="#fff"/><circle cx="11" cy="-6" r="6" fill="#fff"/><circle cx="-11" cy="-5" r="3" fill="#111"/><circle cx="11" cy="-5" r="3" fill="#111"/><path d="M-12 10 Q0 22 12 10" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>` },
      "stil-atolyesi": { bg: ["#f472b6", "#c084fc", "#f9a8d4"], art: `<circle cx="${cx}" cy="${cy}" r="${96*s}" fill="rgba(255,255,255,0.28)"/><g transform="translate(${cx},${cy+10*s}) scale(${s})"><path d="M-54,-20 C-62,-78 62,-78 54,-20 Z" fill="#4c1d95"/><circle cx="0" cy="-26" r="38" fill="#fde6c4" stroke="#fff" stroke-width="3"/><path d="M-38,-32 C-24,-66 24,-66 38,-32 C16,-44 -16,-44 -38,-32 Z" fill="#7c3aed"/><circle cx="-13" cy="-26" r="4" fill="#1f2937"/><circle cx="13" cy="-26" r="4" fill="#1f2937"/><path d="M-9,-12 Q0,-4 9,-12" fill="none" stroke="#e11d48" stroke-width="3" stroke-linecap="round"/><path d="M-44,78 L-26,18 L26,18 L44,78 Z" fill="#ec4899" stroke="#fff" stroke-width="4"/><polygon points="0,-64 -10,-78 10,-78" fill="#facc15"/></g>` },
      "matematik-roketi": { bg: ["#0f172a", "#312e81", "#2563eb"], art: `<circle cx="${cx-80*s}" cy="${cy-60*s}" r="4" fill="#fff"/><circle cx="${cx+86*s}" cy="${cy-50*s}" r="5" fill="#fde047"/><text x="${cx-84*s}" y="${cy+30*s}" fill="#fde047" font-family="Arial,sans-serif" font-size="${34*s}" font-weight="900">2+3</text><text x="${cx+44*s}" y="${cy-4*s}" fill="#4ade80" font-family="Arial,sans-serif" font-size="${34*s}" font-weight="900">×5</text><g transform="translate(${cx},${cy+4*s}) rotate(-16) scale(${s})"><path d="M0,-64 C28,-30 28,20 22,42 L-22,42 C-28,20 -28,-30 0,-64 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="4"/><circle cy="-14" r="14" fill="#38bdf8" stroke="#0f172a" stroke-width="4"/><polygon points="-22,20 -42,46 -22,42" fill="#ef4444"/><polygon points="22,20 42,46 22,42" fill="#ef4444"/><polygon points="-12,44 0,76 12,44" fill="#facc15"/></g>` },
      "piksel-sanat": { bg: ["#fef3c7", "#fbcfe8", "#bae6fd"], art: `<g transform="translate(${cx-84*s},${cy-84*s}) scale(${s})"><rect x="0" y="0" width="168" height="168" rx="18" fill="#fff" stroke="#334155" stroke-width="4"/><rect x="28" y="28" width="28" height="28" fill="#ef4444"/><rect x="112" y="28" width="28" height="28" fill="#ef4444"/><rect x="0" y="56" width="28" height="28" fill="none"/><rect x="28" y="56" width="28" height="28" fill="#f43f5e"/><rect x="56" y="56" width="28" height="28" fill="#ef4444"/><rect x="84" y="56" width="28" height="28" fill="#ef4444"/><rect x="112" y="56" width="28" height="28" fill="#f43f5e"/><rect x="56" y="84" width="28" height="28" fill="#f43f5e"/><rect x="84" y="84" width="28" height="28" fill="#f43f5e"/><rect x="56" y="112" width="28" height="28" fill="#ef4444"/></g>` },
      "dortlu-sira": { bg: ["#1e40af", "#2563eb", "#0ea5e9"], art: `<rect x="${cx-100*s}" y="${cy-78*s}" width="${200*s}" height="${156*s}" rx="18" fill="#1d4ed8" stroke="#fff" stroke-width="6"/><circle cx="${cx-54*s}" cy="${cy-30*s}" r="${22*s}" fill="#ef4444"/><circle cx="${cx}" cy="${cy-30*s}" r="${22*s}" fill="#facc15"/><circle cx="${cx+54*s}" cy="${cy-30*s}" r="${22*s}" fill="#e2e8f0"/><circle cx="${cx-54*s}" cy="${cy+30*s}" r="${22*s}" fill="#facc15"/><circle cx="${cx}" cy="${cy+30*s}" r="${22*s}" fill="#ef4444"/><circle cx="${cx+54*s}" cy="${cy+30*s}" r="${22*s}" fill="#ef4444"/><line x1="${cx-70*s}" y1="${cy-46*s}" x2="${cx+70*s}" y2="${cy+46*s}" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity="0.55"/>` },
      "meyve-kesme": { bg: ["#fb923c", "#f59e0b", "#b45309"], art: `<g transform="translate(${cx},${cy}) scale(${s})"><circle r="66" fill="#22c55e" stroke="#14532d" stroke-width="5"/><circle r="54" fill="#ef4444"/><line x1="-88" y1="68" x2="88" y2="-68" stroke="#ffffff" stroke-width="10" stroke-linecap="round"/><circle cx="-18" cy="-14" r="6" fill="#111"/><circle cx="18" cy="14" r="6" fill="#111"/><circle cx="12" cy="-22" r="6" fill="#111"/><circle cx="-22" cy="18" r="6" fill="#111"/></g>` },
      "kelime-avi": { bg: ["#065f46", "#059669", "#10b981"], art: `<g transform="translate(${cx-112*s},${cy-28*s}) scale(${s})"><rect x="0" y="0" width="40" height="56" rx="8" fill="#22c55e" stroke="#fff" stroke-width="3"/><text x="20" y="39" text-anchor="middle" font-family="Arial,sans-serif" font-size="30" font-weight="900" fill="#fff">O</text><rect x="46" y="0" width="40" height="56" rx="8" fill="#facc15" stroke="#fff" stroke-width="3"/><text x="66" y="39" text-anchor="middle" font-family="Arial,sans-serif" font-size="30" font-weight="900" fill="#1e293b">Y</text><rect x="92" y="0" width="40" height="56" rx="8" fill="#475569" stroke="#fff" stroke-width="3"/><text x="112" y="39" text-anchor="middle" font-family="Arial,sans-serif" font-size="30" font-weight="900" fill="#fff">U</text><rect x="138" y="0" width="40" height="56" rx="8" fill="#22c55e" stroke="#fff" stroke-width="3"/><text x="158" y="39" text-anchor="middle" font-family="Arial,sans-serif" font-size="30" font-weight="900" fill="#fff">N</text><rect x="184" y="0" width="40" height="56" rx="8" fill="#22c55e" stroke="#fff" stroke-width="3"/><text x="204" y="39" text-anchor="middle" font-family="Arial,sans-serif" font-size="30" font-weight="900" fill="#fff">!</text></g>` },
      "asteroid-pulse": { bg: ["#09061d", "#3b0764", "#be123c"], art: `<polygon points="${cx-78*s},${cy-60*s} ${cx-42*s},${cy-76*s} ${cx-24*s},${cy-36*s} ${cx-54*s},${cy-18*s} ${cx-90*s},${cy-32*s}" fill="#7c3aed" stroke="#f5d0fe" stroke-width="4"/><polygon points="${cx+44*s},${cy-54*s} ${cx+84*s},${cy-44*s} ${cx+90*s},${cy-4*s} ${cx+54*s},${cy+6*s} ${cx+28*s},${cy-22*s}" fill="#f59e0b" stroke="#fef08a" stroke-width="4"/><line x1="${cx}" y1="${cy+30*s}" x2="${cx}" y2="${cy-78*s}" stroke="#22d3ee" stroke-width="8" stroke-linecap="round"/><g transform="translate(${cx},${cy+48*s}) scale(${s})"><polygon points="0,-36 32,26 0,12 -32,26" fill="#f43f5e" stroke="#fff" stroke-width="4"/></g>` },
      "cyber-breaker": { bg: ["#172554", "#4338ca", "#7e22ce"], art: `<g transform="translate(${cx-100*s},${cy-84*s}) scale(${s})"><rect x="0" y="0" width="46" height="22" rx="6" fill="#f43f5e"/><rect x="52" y="0" width="46" height="22" rx="6" fill="#facc15"/><rect x="104" y="0" width="46" height="22" rx="6" fill="#22d3ee"/><rect x="156" y="0" width="44" height="22" rx="6" fill="#4ade80"/><rect x="26" y="30" width="46" height="22" rx="6" fill="#a855f7"/><rect x="78" y="30" width="46" height="22" rx="6" fill="#f43f5e"/><rect x="130" y="30" width="46" height="22" rx="6" fill="#facc15"/><circle cx="110" cy="108" r="14" fill="#fff"/><rect x="54" y="148" width="94" height="18" rx="9" fill="#22d3ee"/></g>` },
      "matrix-memory": { bg: ["#311042", "#581c87", "#0f172a"], art: `<g transform="translate(${cx-82*s},${cy-82*s}) scale(${s})"><rect x="0" y="0" width="48" height="48" rx="10" fill="#a855f7"/><rect x="58" y="0" width="48" height="48" rx="10" fill="#1e293b" stroke="#22d3ee" stroke-width="3"/><rect x="116" y="0" width="48" height="48" rx="10" fill="#1e293b"/><rect x="0" y="58" width="48" height="48" rx="10" fill="#1e293b"/><rect x="58" y="58" width="48" height="48" rx="10" fill="#22d3ee"/><rect x="116" y="58" width="48" height="48" rx="10" fill="#f43f5e"/><rect x="0" y="116" width="48" height="48" rx="10" fill="#facc15"/><rect x="58" y="116" width="48" height="48" rx="10" fill="#1e293b"/><rect x="116" y="116" width="48" height="48" rx="10" fill="#4ade80"/></g>` }
    };

    const d = defs[id] || { bg: ["#3b83f7", "#0284c7", "#0d5e12"], art: `<circle cx="${cx}" cy="${cy}" r="${54*s}" fill="#ffd271" stroke="#fff" stroke-width="6"/>` };
    const gradId = "g-" + id + "-" + (mode || "sq");
    return makeSvgUri(
      `<defs><linearGradient id="${gradId}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${d.bg[0]}"/><stop offset="55%" stop-color="${d.bg[1]}"/><stop offset="100%" stop-color="${d.bg[2]}"/></linearGradient></defs>` +
      `<rect width="${W}" height="${H}" fill="url(#${gradId})"/>` +
      `<circle cx="${W*0.18}" cy="${H*0.2}" r="${W*0.22}" fill="#ffffff" opacity="0.08"/>` +
      d.art +
      `<rect x="0" y="0" width="${W}" height="${H}" fill="none" stroke="#ffffff" stroke-opacity="0.22" stroke-width="4"/>`,
      W,
      H
    );
  }

  const GAMES = [
    {
      id: "ates-ve-buz", slug: "ates-ve-buz", title: "Ateş ve Buz",
      engine: "multi", primaryCategory: "ates-ve-buz", categories: ["ates-ve-buz", "iki-kisilik", "macera", "platform", "efsaneler"],
      collections: ["recommended", "popular", "legends"], featured: true,
      descTr: "İki kişilik eşli platform bulmaca! Ateş (WASD) ve Buz (Ok Tuşları) karakterlerini birlikte yöneterek elmasları topla, düğmelere bas ve kapıları aç.",
      descEn: "Two-player co-op puzzle platformer! Guide Fire (WASD) and Ice (Arrows) together, collect gems, press floor buttons, and open exit doors.",
      controlsTr: "Ateş: W A D · Buz: ← ↑ → (Tek başına da oynanır)", controlsEn: "Fire: W A D · Ice: ← ↑ →",
      releaseDate: "2026-12-21", basePlays: 18420, baseLikes: 1580, baseDislikes: 185, ageRating: "6+"
    },
    {
      id: "otoyol-yarisi", slug: "otoyol-yarisi", title: "Otoyol Yarışı",
      engine: "arcade", primaryCategory: "araba", categories: ["araba", "yaris", "beceri", "aksiyon"],
      collections: ["recommended", "popular", "new"], featured: true,
      descTr: "4 şeritli otoyolda trafiği solla, yakın geçiş komboları topla ve nitro tuşuyla hız rekoru kır.",
      descEn: "Weave through 4-lane highway traffic, score near-miss combos, and fire nitro to beat speed records.",
      controlsTr: "← → veya A / D şerit · Boşluk / ↑ Nitro", controlsEn: "← → / A D steer · Space / ↑ Nitro",
      releaseDate: "2026-12-21", basePlays: 15640, baseLikes: 1320, baseDislikes: 140, ageRating: "6+"
    },
    {
      id: "altin-penalti", slug: "altin-penalti", title: "Altın Penaltı",
      engine: "multi", primaryCategory: "spor", categories: ["spor", "futbol", "beceri"],
      collections: ["recommended", "popular"], featured: true,
      descTr: "Kaleciyi ters köşeye yatır! Nişan noktasına tıkla, 5 atışlık seride en yüksek skoru topla ve kupa kazan.",
      descEn: "Beat the diving goalkeeper! Aim inside the goal frame and score the highest 5-shot penalty series.",
      controlsTr: "Fare / Dokunma ile kalenin istediğiniz köşesine tıklayın", controlsEn: "Click or tap any corner of the goal to shoot",
      releaseDate: "2026-12-21", basePlays: 14910, baseLikes: 1210, baseDislikes: 160, ageRating: "6+"
    },
    {
      id: "sayi-2048", slug: "sayi-2048", title: "Sayı Birleştir 2048",
      engine: "puzzle", primaryCategory: "birlestirme", categories: ["birlestirme", "bulmaca", "zeka", "cozy"],
      collections: ["recommended", "popular", "kids"], featured: true,
      descTr: "Aynı sayıları kaydırıp birleştirerek 2048 karesine ulaş. Hamle geri alma özelliğiyle stratejini güçlendir.",
      descEn: "Slide and merge matching numbers to reach the 2048 tile. Includes one-step undo and high score tracking.",
      controlsTr: "Ok Tuşları / WASD / Kaydırma / Yön Düğmeleri", controlsEn: "Arrows / WASD / Swipe / Touch buttons",
      releaseDate: "2026-12-21", basePlays: 13880, baseLikes: 1180, baseDislikes: 95, ageRating: "6+"
    },
    {
      id: "stil-atolyesi", slug: "stil-atolyesi", title: "Stil Atölyesi",
      engine: "creative", primaryCategory: "kiz", categories: ["kiz", "cozy", "cocuk", "boyama"],
      collections: ["recommended", "new", "kids"], featured: true,
      descTr: "Kendi karakterini tasarla! Saç modeli, kıyafet, renk, aksesuar ve arka planı seç, kombinini PNG olarak indir.",
      descEn: "Design your own avatar! Mix hairstyles, outfits, colors, accessories, and backdrops, then save as PNG.",
      controlsTr: "Fare / Dokunma ile stil seçeneklerine tıklayın", controlsEn: "Click or tap style options to customize",
      releaseDate: "2026-12-21", basePlays: 12350, baseLikes: 1120, baseDislikes: 88, ageRating: "3+"
    },
    {
      id: "blok-kule", slug: "blok-kule", title: "Blok Kule",
      engine: "puzzle", primaryCategory: "bulmaca", categories: ["bulmaca", "birlestirme", "arcade", "efsaneler"],
      collections: ["popular", "legends"], featured: false,
      descTr: "7 klasik blok parçasını döndürüp sırala, satırları temizle ve hızlanan seviyelerde rekor kır.",
      descEn: "Rotate and stack 7 classic falling block shapes, clear full rows, and survive accelerating levels.",
      controlsTr: "← → hareket · ↑ döndür · ↓ hızlandır · Boşluk indir", controlsEn: "← → move · ↑ rotate · ↓ soft drop · Space hard drop",
      releaseDate: "2026-12-20", basePlays: 16200, baseLikes: 1410, baseDislikes: 112, ageRating: "3+"
    },
    {
      id: "meyve-yilani", slug: "meyve-yilani", title: "Meyve Yılanı",
      engine: "arcade", primaryCategory: "beceri", categories: ["beceri", "arcade", "cocuk", "efsaneler"],
      collections: ["popular", "legends", "kids"], featured: false,
      descTr: "Kırmızı elmaları ve süreli altın meyveleri toplayarak büyü, kendi kuyruğuna ve duvarlara çarpmadan ilerle.",
      descEn: "Gobble apples and timed golden fruits to grow longer without hitting walls or your own tail.",
      controlsTr: "Ok Tuşları / WASD / Dokunmatik oklar", controlsEn: "Arrow Keys / WASD / Touch arrows",
      releaseDate: "2026-12-19", basePlays: 14120, baseLikes: 1240, baseDislikes: 105, ageRating: "3+"
    },
    {
      id: "renkli-balonlar", slug: "renkli-balonlar", title: "Renkli Balonlar",
      engine: "puzzle", primaryCategory: "cocuk", categories: ["cocuk", "balon", "birlestirme", "bulmaca", "efsaneler"],
      collections: ["recommended", "legends", "kids"], featured: false,
      descTr: "Açı hesaplayıp balon fırlat, aynı renkten en az 3 balonu birleştirip patlat ve alanı tamamen temizle.",
      descEn: "Aim and shoot colorful bubbles, match 3 or more of the same color, and clear the board.",
      controlsTr: "Fare ile nişan al, tıkla / Dokun ve bırak", controlsEn: "Aim with mouse and click / Tap to shoot",
      releaseDate: "2026-12-21", basePlays: 11890, baseLikes: 990, baseDislikes: 110, ageRating: "3+"
    },
    {
      id: "park-ustasi", slug: "park-ustasi", title: "Park Ustası",
      engine: "arcade", primaryCategory: "araba", categories: ["araba", "park", "yaris", "beceri"],
      collections: ["new"], featured: false,
      descTr: "Engellere çarpmadan aracını yeşil P park alanına yerleştir ve 4 farklı zorlukta parkuru tamamla.",
      descEn: "Steer carefully into the green P parking bay without hitting barriers across 4 stages.",
      controlsTr: "↑ gaz · ↓ geri · ← → direksiyon", controlsEn: "↑ gas · ↓ reverse · ← → steer",
      releaseDate: "2026-12-21", basePlays: 8420, baseLikes: 690, baseDislikes: 120, ageRating: "6+"
    },
    {
      id: "turbo-hava-hokeyi", slug: "turbo-hava-hokeyi", title: "Turbo Hava Hokeyi",
      engine: "multi", primaryCategory: "spor", categories: ["spor", "iki-kisilik", "aksiyon", "arcade"],
      collections: ["popular", "new"], featured: false,
      descTr: "Bilgisayara karşı tek başına veya aynı bilgisayarda arkadaşınla kapış! İlk 7 gole ulaşan kazanır.",
      descEn: "Play solo against AI or locally with a friend on the same device! First to 7 goals wins.",
      controlsTr: "1K: Fare / ↑↓ · 2K: Sol W/S · Sağ ↑/↓", controlsEn: "1P: Mouse / ↑↓ · 2P: Left W/S · Right ↑/↓",
      releaseDate: "2026-12-21", basePlays: 10940, baseLikes: 910, baseDislikes: 88, ageRating: "6+"
    },
    {
      id: "gokyuzu-ziplayisi", slug: "gokyuzu-ziplayisi", title: "Gökyüzü Zıplayışı",
      engine: "arcade", primaryCategory: "macera", categories: ["macera", "platform", "beceri", "cocuk"],
      collections: ["recommended", "kids", "new"], featured: false,
      descTr: "Bulut platformlarda yukarı zıpla, yayları ve roket güçlendirmelerini yakala, gökyüzü rekorunu kır.",
      descEn: "Bounce upward across cloud platforms, grab springs and rockets, and reach new heights.",
      controlsTr: "← → veya A / D / Fare / Dokunma", controlsEn: "← → / A D / Mouse / Touch",
      releaseDate: "2026-12-21", basePlays: 9650, baseLikes: 840, baseDislikes: 76, ageRating: "3+"
    },
    {
      id: "meyve-kesme", slug: "meyve-kesme", title: "Meyve Kesme",
      engine: "arcade", primaryCategory: "beceri", categories: ["beceri", "aksiyon", "arcade", "cocuk"],
      collections: ["popular", "kids"], featured: false,
      descTr: "Havadaki meyveleri hızlıca dilimleyerek kombo puanları topla, bombalara dokunmadan seriyi sürdür.",
      descEn: "Slice flying fruits swiftly to build combos while dodging dangerous bombs.",
      controlsTr: "Fareyi basılı tutup veya parmağını kaydırarak kes", controlsEn: "Hold mouse button or swipe finger to slice",
      releaseDate: "2026-12-20", basePlays: 11230, baseLikes: 960, baseDislikes: 92, ageRating: "6+"
    },
    {
      id: "dortlu-sira", slug: "dortlu-sira", title: "Dörtlü Sıra",
      engine: "multi", primaryCategory: "iki-kisilik", categories: ["iki-kisilik", "strateji", "zeka", "bulmaca"],
      collections: ["new"], featured: false,
      descTr: "Kırmızı ve sarı pullarla yatay, dikey veya çapraz 4’lü sırayı ilk sen tamamla. 1K bot veya 2K arkadaş modu!",
      descEn: "Connect 4 discs horizontally, vertically, or diagonally first. Includes 1P AI and 2P local mode!",
      controlsTr: "Sütunlara tıklayarak taş bırak", controlsEn: "Click any column to drop your disc",
      releaseDate: "2026-12-21", basePlays: 7850, baseLikes: 675, baseDislikes: 58, ageRating: "6+"
    },
    {
      id: "kelime-avi", slug: "kelime-avi", title: "Kelime Avı",
      engine: "puzzle", primaryCategory: "bulmaca", categories: ["bulmaca", "kelime", "zeka", "egitici"],
      collections: ["recommended", "new"], featured: false,
      descTr: "5 harfli gizli kelimeyi 6 denemede bul! Yeşil doğru yer, sarı kelime içinde ama farklı yer demektir.",
      descEn: "Guess the hidden 5-letter word in 6 tries! Green means exact spot, yellow means wrong spot.",
      controlsTr: "Klavyeden yaz veya ekran tuşlarını kullan", controlsEn: "Type on keyboard or click on-screen keys",
      releaseDate: "2026-12-21", basePlays: 8930, baseLikes: 790, baseDislikes: 64, ageRating: "8+"
    },
    {
      id: "matematik-roketi", slug: "matematik-roketi", title: "Matematik Roketi",
      engine: "puzzle", primaryCategory: "cocuk", categories: ["cocuk", "egitici", "zeka", "macera"],
      collections: ["kids", "new"], featured: false,
      descTr: "Süre dolmadan 4 işlem sorularını çöz, roketini uzaya fırlat ve seri bonusuyla seviye atla.",
      descEn: "Solve quick math equations before time runs out to launch your rocket into orbit.",
      controlsTr: "Doğru cevap düğmesine tıkla", controlsEn: "Click the correct answer button",
      releaseDate: "2026-12-21", basePlays: 7210, baseLikes: 650, baseDislikes: 52, ageRating: "6+"
    },
    {
      id: "piksel-sanat", slug: "piksel-sanat", title: "Piksel Sanat",
      engine: "creative", primaryCategory: "cocuk", categories: ["cocuk", "boyama", "cozy", "kiz"],
      collections: ["kids", "new"], featured: false,
      descTr: "12×12 piksel tuvalinde 5 hazır şablonu boya veya sıfırdan çizip PNG resmi olarak bilgisayarına indir.",
      descEn: "Paint 5 starter pixel templates or draw freely on a 12×12 grid and export your art as PNG.",
      controlsTr: "Renk seç ve kareleri boya", controlsEn: "Pick a color and paint grid squares",
      releaseDate: "2026-12-21", basePlays: 6840, baseLikes: 615, baseDislikes: 40, ageRating: "3+"
    },
    {
      id: "neon-drift", slug: "neon-drift", title: "Neon Drift",
      engine: "core", primaryCategory: "yaris", categories: ["yaris", "araba", "arcade", "beceri"],
      collections: ["popular"], featured: false,
      descTr: "Siber otoyolda hızlanan lazer engellerden kaç, enerji çekirdeklerini topla ve hız çarpanını katla.",
      descEn: "Dodge accelerating laser barriers on a cyber highway and collect glowing energy cores.",
      controlsTr: "← → / A D / Fare / Dokunmatik", controlsEn: "← → / A D / Mouse / Touch",
      releaseDate: "2026-12-20", basePlays: 10420, baseLikes: 865, baseDislikes: 90, ageRating: "6+"
    },
    {
      id: "asteroid-pulse", slug: "asteroid-pulse", title: "Asteroid Pulse",
      engine: "core", primaryCategory: "macera", categories: ["macera", "aksiyon", "arcade"],
      collections: ["popular"], featured: false,
      descTr: "Dalga dalga yaklaşan siber göktaşlarını plazma atışlarıyla parçala, kalkanını koru.",
      descEn: "Blast incoming waves of cyber asteroids with plasma fire and protect your shields.",
      controlsTr: "← → hareket · Otomatik ateş + Boşluk", controlsEn: "← → steer · Auto fire + Space",
      releaseDate: "2026-12-20", basePlays: 9240, baseLikes: 760, baseDislikes: 85, ageRating: "8+"
    },
    {
      id: "cyber-breaker", slug: "cyber-breaker", title: "Cyber Breaker",
      engine: "core", primaryCategory: "arcade", categories: ["arcade", "birlestirme", "beceri", "cocuk"],
      collections: ["kids"], featured: false,
      descTr: "Çok katmanlı neon enerji bloklarını hassas açı fiziğiyle parçala ve seviye atla.",
      descEn: "Smash multi-layered neon bricks with precision paddle angles and clear waves.",
      controlsTr: "Fare / ← → / Dokunmatik", controlsEn: "Mouse / ← → / Touch",
      releaseDate: "2026-12-20", basePlays: 8760, baseLikes: 720, baseDislikes: 78, ageRating: "3+"
    },
    {
      id: "matrix-memory", slug: "matrix-memory", title: "Matrix Memory",
      engine: "core", primaryCategory: "zeka", categories: ["zeka", "bulmaca", "egitici", "cocuk"],
      collections: ["kids"], featured: false,
      descTr: "Işık dizilerini ezberle, 3×3 matriste hatasız tekrarla ve seri XP bonusu kazan.",
      descEn: "Memorize glowing sequences, repeat them on the 3×3 grid, and rack up streak XP.",
      controlsTr: "Tıklama / Dokunmatik / 1–9 tuşları", controlsEn: "Click / Tap / Keys 1–9",
      releaseDate: "2026-12-20", basePlays: 8190, baseLikes: 680, baseDislikes: 65, ageRating: "3+"
    }
  ];

  // Kapakları önceden hazırla
  GAMES.forEach(function (g) {
    g.isBuiltin = true;
    g.width = g.width || 840;
    g.height = g.height || 560;
    g.isPortrait = false;
    g.thumbSquare = buildCover(g.id, "square");
    g.thumbWide = buildCover(g.id, "wide");
    g.thumbHero = buildCover(g.id, "hero");
  });

  const GENRE_MAP = [
    [/car|driv|park|truck|taxi|bus|drift|traffic/i, ["araba", "yaris"]],
    [/park/i, ["park", "araba"]],
    [/rac|speed|moto|bike|rally|formula/i, ["yaris", "araba"]],
    [/soccer|football|fifa|penalty|goal|world cup/i, ["futbol", "spor"]],
    [/sport|basket|tennis|golf|bowling|hockey|boxing|ping/i, ["spor"]],
    [/2[\s-]?player|two[\s-]?player|multiplayer|co-?op|versus|duo/i, ["iki-kisilik"]],
    [/fire|water|lava|ice/i, ["ates-ve-buz", "iki-kisilik"]],
    [/girl|dress|fashion|makeup|beauty|princess|salon|nail|hair|bride|avatar|style/i, ["kiz", "cozy"]],
    [/color|paint|draw|pixel|art|craft|design/i, ["boyama", "cocuk", "cozy"]],
    [/cook|bak|cake|pizza|kitchen|restaurant|burger|food/i, ["cozy", "kiz"]],
    [/bubble|pop|zuma|marble/i, ["balon", "birlestirme"]],
    [/merge|match[\s-]?3|2048|candy|jewel|block|tetris|stack|tile/i, ["birlestirme", "bulmaca"]],
    [/word|crossword|spell|letter|quiz|trivia|sudoku|math/i, ["kelime", "zeka", "egitici"]],
    [/logic|brain|chess|checkers|memory|mahjong|solitaire|card|board/i, ["zeka", "strateji"]],
    [/strategy|tower[\s-]?def|war|empire|rts/i, ["strateji", "aksiyon"]],
    [/puzzle|jigsaw|escape|maze|hidden|physics/i, ["bulmaca", "zeka"]],
    [/platform|jump|run|runner|climb|obby|parkour/i, ["platform", "macera"]],
    [/shoot|fps|gun|sniper|zombie|tank|space|alien|battle|fight|action|stickman/i, ["aksiyon", "arcade"]],
    [/advent|quest|rpg|dungeon|temple|hero|surviv/i, ["macera", "aksiyon"]],
    [/kid|baby|animal|pet|cute|learn|educat|farm|school/i, ["cocuk", "egitici"]],
    [/classic|retro|arcade|snake|pacman|brick|pong|pinball/i, ["efsaneler", "arcade", "beceri"]],
    [/skill|clicker|idle|hyper|casual|timing|reflex|slime|fruit/i, ["beceri", "arcade"]]
  ];

  function slugify(str) {
    return String(str || "game")
      .toLowerCase()
      .replace(/[ğ]/g, "g").replace(/[ü]/g, "u").replace(/[ş]/g, "s")
      .replace(/[ı]/g, "i").replace(/[ö]/g, "o").replace(/[ç]/g, "c")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48) || "game";
  }

  function mapCategories(rawGenre, rawTags, title) {
    const bag = [rawGenre || "", rawTags || "", title || ""].join(" ");
    const out = [];
    GENRE_MAP.forEach(function (pair) {
      if (pair[0].test(bag)) {
        pair[1].forEach(function (slug) { if (out.indexOf(slug) === -1) out.push(slug); });
      }
    });
    if (!out.length) out.push("arcade", "beceri");
    return out;
  }

  function extractThumb(item) {
    if (typeof item.thumbnailUrl === "string" && /^https:\/\//i.test(item.thumbnailUrl)) return item.thumbnailUrl;
    if (typeof item.thumb === "string" && /^https:\/\//i.test(item.thumb)) return item.thumb;
    if (typeof item.Thumb === "string" && /^https:\/\//i.test(item.Thumb)) return item.Thumb;
    if (typeof item.banner_image === "string" && /^https:\/\//i.test(item.banner_image)) return item.banner_image;
    if (typeof item.image === "string" && /^https:\/\//i.test(item.image)) return item.image;
    if (Array.isArray(item.assets) && item.assets.length) {
      const hit = item.assets.find(function (u) { return typeof u === "string" && /^https:\/\//i.test(u); });
      if (hit) return hit;
    }
    if (Array.isArray(item.Asset) && item.Asset.length) {
      const hit2 = item.Asset.find(function (u) { return typeof u === "string" && /^https:\/\//i.test(u); });
      if (hit2) return hit2;
    }
    return "";
  }

  function finalizeEmbedUrl(rawUrl, provider) {
    if (typeof rawUrl !== "string") return "";
    const trimmed = rawUrl.trim();
    if (!/^https:\/\//i.test(trimmed)) return "";
    if (/gamedistribution\.com/i.test(trimmed) && !/gd_sdk_referrer_url=/i.test(trimmed)) {
      const ref = (window.GLG_PLAY_CONFIG && window.GLG_PLAY_CONFIG.gdReferrerUrl) || (window.location.origin + "/");
      const sep = trimmed.indexOf("?") === -1 ? "?" : "&";
      return trimmed + sep + "gd_sdk_referrer_url=" + encodeURIComponent(ref);
    }
    return trimmed;
  }

  function extractItems(payload) {
    if (Array.isArray(payload)) return payload;
    if (!payload || typeof payload !== "object") return [];
    if (Array.isArray(payload.games)) return payload.games;
    if (Array.isArray(payload.items)) return payload.items;
    if (Array.isArray(payload.data)) return payload.data;
    if (Array.isArray(payload.result)) return payload.result;
    return [];
  }

  function detectProvider(item, hintProvider) {
    if (hintProvider) return String(hintProvider);
    if (item.provider) return String(item.provider);
    const u = String(item.embedUrl || item.url || item.Url || "");
    if (/gamedistribution\.com/i.test(u)) return "GameDistribution";
    if (/gamemonetize\.(com|co)/i.test(u)) return "GameMonetize";
    if (/gamepix\.com/i.test(u)) return "GamePix";
    if (/famobi\.com/i.test(u)) return "Famobi";
    return "Partner HTML5";
  }

  function normalizeExternalItem(item, hintProvider) {
    if (!item || typeof item !== "object") return null;
    const rawUrl = item.embedUrl || item.url || item.Url || "";
    const provider = detectProvider(item, hintProvider);
    const safeUrl = finalizeEmbedUrl(rawUrl, provider);
    if (!safeUrl) return null;
    const title = String(item.title || item.Title || item.name || item.id || "").trim();
    if (!title) return null;
    const rawId = item.id || item.md5 || item.namespace || slugify(title);
    const pKey = slugify(provider).slice(0, 6);
    const id = String(item.id && /^[a-z0-9-]+$/i.test(String(item.id)) && !/^\d+$/.test(String(item.id)) ? item.id : (pKey + "-" + rawId));
    if (GAMES.some(function (g) { return g.id === id; })) return null;

    const rawCat = Array.isArray(item.categories) ? item.categories.join(" ") : (Array.isArray(item.Genres) ? item.Genres.join(" ") : (item.category || item.Category || ""));
    const rawTags = Array.isArray(item.tags) ? item.tags.join(" ") : (Array.isArray(item.Tags) ? item.Tags.join(" ") : (item.tags || item.Tags || ""));
    const validSlugs = CATEGORIES.map(function (c) { return c.slug; });
    const cats = Array.isArray(item.categories) && item.categories.length && item.categories.every(function (c) { return validSlugs.indexOf(c) !== -1; })
      ? item.categories
      : mapCategories(rawCat, rawTags, title);
    const primary = item.primaryCategory && validSlugs.indexOf(item.primaryCategory) !== -1 ? item.primaryCategory : cats[0];
    const thumb = extractThumb(item);
    const fallback = buildCover(primary === "araba" ? "otoyol-yarisi" : primary === "spor" ? "altin-penalti" : primary === "kiz" ? "stil-atolyesi" : primary === "bulmaca" ? "sayi-2048" : "asteroid-pulse", "square");
    const w = Number(item.width || item.Width || 0);
    const h = Number(item.height || item.Height || 0);
    const desc = String(item.descTr || item.descEn || item.description || item.Description || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
    const ctrl = String(item.controlsTr || item.controlsEn || item.instructions || "Fare, klavye veya dokunmatik ile oynanır.").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
    const rk = Number(item.rkScore || 0);
    const slugBase = slugify(item.slug || title);
    const slug = GAMES.some(function (g) { return g.slug === slugBase; }) ? (slugBase + "-" + slugify(id).slice(-5)) : slugBase;

    return {
      id: id,
      slug: slug,
      title: title,
      engine: "iframe",
      provider: provider,
      isExternal: true,
      isBuiltin: false,
      embedUrl: safeUrl,
      width: w,
      height: h,
      isPortrait: Boolean(h > w && w > 0),
      aspectRatio: item.aspectRatio || (w > 0 && h > 0 ? (w + " / " + h) : "16 / 10"),
      tags: rawTags,
      primaryCategory: primary,
      categories: cats,
      collections: Array.isArray(item.collections) && item.collections.length ? item.collections : ["new", "recommended"],
      featured: Boolean(item.featured || (thumb && provider === "GameMonetize" && GAMES.filter(function (x) { return x.featured; }).length < 12)),
      descTr: desc || (provider + " lisanslı HTML5 tarayıcı oyunu."),
      descEn: String(item.descEn || item.description || item.Description || (provider + " licensed HTML5 browser game.")).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim(),
      controlsTr: ctrl,
      controlsEn: String(item.controlsEn || item.instructions || "Played with mouse, keyboard, or touch.").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim(),
      releaseDate: String(item.releaseDate || item.date_published || "2026-12-21").slice(0, 10),
      basePlays: Number(item.basePlays || (rk > 0 ? Math.round(rk * 15000) : (4500 + (Math.abs(String(id).split("").reduce(function (a, ch) { return a + ch.charCodeAt(0); }, 0)) * 97) % 18000))),
      baseLikes: Number(item.baseLikes || (760 + (String(title).length * 29) % 450)),
      baseDislikes: Number(item.baseDislikes || (58 + (String(title).length * 7) % 65)),
      ageRating: String(item.ageRating || "6+"),
      thumbSquare: thumb || fallback,
      thumbWide: thumb || fallback,
      thumbHero: thumb || fallback,
      fallbackThumb: fallback
    };
  }

  window.GLG_CATALOG = {
    CATEGORIES: CATEGORIES,
    COLLECTIONS: COLLECTIONS,
    GAMES: GAMES,
    getCategory: function (slug) {
      return CATEGORIES.find(function (c) { return c.slug === slug; }) || null;
    },
    getGame: function (slug) {
      return GAMES.find(function (g) { return g.slug === slug || g.id === slug; }) || null;
    },
    buildCover: buildCover,
    registerLocalGames: function (localList) {
      if (!Array.isArray(localList)) return 0;
      let added = 0;
      localList.forEach(function (item) {
        if (!item || !item.id || !item.localUrl) return;
        if (GAMES.some(function (g) { return g.id === item.id; })) return;
        const g = Object.assign({
          engine: "local-iframe",
          provider: item.provider || "MIT Open Source",
          license: item.license || "MIT",
          isBuiltin: true,
          width: 800,
          height: 600,
          isPortrait: false,
          primaryCategory: "efsaneler",
          categories: ["efsaneler", "arcade"],
          collections: ["legends", "recommended"],
          featured: false,
          aspectRatio: "4 / 3",
          releaseDate: "2026-12-21",
          basePlays: 14000,
          baseLikes: 920,
          baseDislikes: 75,
          ageRating: "6+"
        }, item);
        const covId = g.coverKey || g.id;
        g.thumbSquare = g.thumbSquare || buildCover(covId, "square");
        g.thumbWide = g.thumbWide || buildCover(covId, "wide");
        g.thumbHero = g.thumbHero || buildCover(covId, "hero");
        g.fallbackThumb = g.thumbSquare;
        // MIT yerel oyunları vitrinde en öne yerleştir
        GAMES.unshift(g);
        added++;
      });
      return added;
    },
    registerExternalGames: function (payload, hintProvider) {
      const extList = extractItems(payload);
      if (!extList.length) return 0;
      let added = 0;
      extList.forEach(function (item) {
        const norm = normalizeExternalItem(item, hintProvider);
        if (norm) {
          GAMES.push(norm);
          added++;
        }
      });
      return added;
    }
  };
})();
