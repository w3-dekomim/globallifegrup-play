// Global Life Play v2.1.0 — Doğrulanmış MIT Lisanslı Açık Kaynak HTML5 Oyunlar
// Tam lisans metinleri ve kaynak bağlantıları: ./LICENSES.md
(function () {
  "use strict";
  if (!window.GLG_CATALOG || typeof window.GLG_CATALOG.registerLocalGames !== "function") return;

  function makeSvg(body, w, h) {
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`
    );
  }

  function cover(kind, mode) {
    const W = mode === "hero" ? 780 : mode === "wide" ? 328 : 300;
    const H = mode === "hero" ? 320 : mode === "wide" ? 200 : 300;
    const cx = W / 2, cy = H / 2, s = mode === "hero" ? 1.15 : mode === "wide" ? 0.72 : 1;
    let bg = ["#090b1f", "#1e1b4b", "#0f766e"], art = "";
    if (kind === "mit-underrun") {
      bg = ["#140a04", "#3b1d07", "#0c0704"];
      art = `<g opacity="0.26" stroke="#f59e0b" stroke-width="2">${
        [0,1,2,3,4,5].map(i => `<line x1="0" y1="${H*0.45+i*28}" x2="${W}" y2="${H*0.45+i*28}"/>`).join("")
      }</g>` +
      `<g transform="translate(${cx},${cy+6*s}) scale(${s})">` +
      `<polygon points="-90,-40 -30,-74 30,-40 30,28 -30,62 -90,28" fill="#78350f" stroke="#f59e0b" stroke-width="4"/>` +
      `<polygon points="-30,-74 30,-40 30,28 -30,-6" fill="#b45309"/>` +
      `<circle cx="52" cy="18" r="22" fill="#292524" stroke="#fbbf24" stroke-width="4"/>` +
      `<line x1="36" y1="10" x2="-12" y2="-18" stroke="#fef08a" stroke-width="8" stroke-linecap="round"/>` +
      `<circle cx="-46" cy="-10" r="14" fill="#ef4444" stroke="#fef08a" stroke-width="3"/>` +
      `<text x="0" y="-82" text-anchor="middle" fill="#fde68a" font-family="Arial,sans-serif" font-size="22" font-weight="900">3D WEBGL</text>` +
      `</g>`;
    } else if (kind === "mit-radius-raid") {
      bg = ["#050816", "#171738", "#0c4a6e"];
      art = `<g transform="translate(${cx},${cy}) scale(${s})">` +
      `<circle r="88" fill="none" stroke="#22d3ee" stroke-width="3" stroke-dasharray="14 10" opacity="0.65"/>` +
      `<circle r="54" fill="none" stroke="#f43f5e" stroke-width="3" opacity="0.75"/>` +
      `<circle cx="-58" cy="-42" r="15" fill="#f43f5e" stroke="#fff" stroke-width="3"/>` +
      `<circle cx="64" cy="-30" r="12" fill="#facc15" stroke="#fff" stroke-width="3"/>` +
      `<circle cx="50" cy="48" r="17" fill="#a855f7" stroke="#fff" stroke-width="3"/>` +
      `<polygon points="0,-32 16,20 0,8 -16,20" fill="#fff" stroke="#22d3ee" stroke-width="4"/>` +
      `<line x1="0" y1="-34" x2="-48" y2="-70" stroke="#4ade80" stroke-width="6" stroke-linecap="round"/>` +
      `<line x1="0" y1="-34" x2="0" y2="-88" stroke="#4ade80" stroke-width="6" stroke-linecap="round"/>` +
      `</g>`;
    } else if (kind === "mit-2048") {
      bg = ["#faf8ef", "#f5e3c3", "#edc22e"];
      art = `<g transform="translate(${cx-100*s},${cy-100*s}) scale(${s})">` +
      `<rect width="200" height="200" rx="18" fill="#bbada0"/>` +
      `<rect x="12" y="12" width="84" height="84" rx="10" fill="#eee4da"/><text x="54" y="68" text-anchor="middle" font-family="Arial,sans-serif" font-size="38" font-weight="900" fill="#776e65">4</text>` +
      `<rect x="104" y="12" width="84" height="84" rx="10" fill="#f2b179"/><text x="146" y="68" text-anchor="middle" font-family="Arial,sans-serif" font-size="38" font-weight="900" fill="#fff">8</text>` +
      `<rect x="12" y="104" width="84" height="84" rx="10" fill="#f65e3b"/><text x="54" y="160" text-anchor="middle" font-family="Arial,sans-serif" font-size="32" font-weight="900" fill="#fff">128</text>` +
      `<rect x="104" y="104" width="84" height="84" rx="10" fill="#edc22e" stroke="#fff" stroke-width="4"/><text x="146" y="159" text-anchor="middle" font-family="Arial,sans-serif" font-size="27" font-weight="900" fill="#fff">2048</text>` +
      `</g>`;
    } else {
      bg = ["#0f172a", "#1e293b", "#334155"];
      art = `<g transform="translate(${cx-78*s},${cy-90*s}) scale(${s})">` +
      `<rect x="-8" y="-8" width="172" height="196" rx="12" fill="#020617" stroke="#64748b" stroke-width="4"/>` +
      `<rect x="0" y="140" width="38" height="38" rx="4" fill="#06b6d4" stroke="#fff" stroke-width="2"/>` +
      `<rect x="39" y="140" width="38" height="38" rx="4" fill="#06b6d4" stroke="#fff" stroke-width="2"/>` +
      `<rect x="78" y="140" width="38" height="38" rx="4" fill="#06b6d4" stroke="#fff" stroke-width="2"/>` +
      `<rect x="117" y="140" width="38" height="38" rx="4" fill="#facc15" stroke="#fff" stroke-width="2"/>` +
      `<rect x="78" y="101" width="38" height="38" rx="4" fill="#a855f7" stroke="#fff" stroke-width="2"/>` +
      `<rect x="39" y="62" width="38" height="38" rx="4" fill="#f43f5e" stroke="#fff" stroke-width="2"/>` +
      `<rect x="78" y="62" width="38" height="38" rx="4" fill="#f43f5e" stroke="#fff" stroke-width="2"/>` +
      `<rect x="39" y="23" width="38" height="38" rx="4" fill="#22c55e" stroke="#fff" stroke-width="2"/>` +
      `<rect x="78" y="23" width="38" height="38" rx="4" fill="#22c55e" stroke="#fff" stroke-width="2"/>` +
      `</g>`;
    }
    const gid = "gm-" + kind + "-" + mode;
    return makeSvg(
      `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${bg[0]}"/><stop offset="55%" stop-color="${bg[1]}"/><stop offset="100%" stop-color="${bg[2]}"/></linearGradient></defs>` +
      `<rect width="${W}" height="${H}" fill="url(#${gid})"/>${art}` +
      `<rect x="0" y="0" width="${W}" height="${H}" fill="none" stroke="#fff" stroke-opacity="0.28" stroke-width="4"/>`,
      W,
      H
    );
  }

  window.GLG_CATALOG.registerLocalGames([
    {
      id: "mit-underrun",
      slug: "underrun-3d",
      title: "UNDERRUN 3D",
      localUrl: "./mit-underrun.html",
      provider: "MIT · phoboslab",
      license: "MIT",
      primaryCategory: "aksiyon",
      categories: ["aksiyon", "macera", "arcade", "efsaneler"],
      collections: ["recommended", "popular", "legends", "new"],
      featured: true,
      aspectRatio: "16 / 9",
      descTr: "WebGL 3B ışıklı tesislerde uzaylı sürüsüne karşı savaş ve CPU terminallerini yeniden başlat! (Dominic Szablewski — MIT açık kaynak).",
      descEn: "Battle alien swarms inside dynamic WebGL 3D facilities and reboot CPU terminals! (Dominic Szablewski — MIT open source).",
      controlsTr: "WASD / Ok Tuşları hareket · Fare nişan & ateş",
      controlsEn: "WASD / Arrows move · Mouse aim & fire",
      releaseDate: "2026-12-21",
      basePlays: 22450, baseLikes: 1940, baseDislikes: 112, ageRating: "10+",
      thumbSquare: cover("mit-underrun", "square"),
      thumbWide: cover("mit-underrun", "wide"),
      thumbHero: cover("mit-underrun", "hero")
    },
    {
      id: "mit-radius-raid",
      slug: "radius-raid",
      title: "Radius Raid",
      localUrl: "./mit-radius-raid.html",
      provider: "MIT · Jack Rugile",
      license: "MIT",
      primaryCategory: "arcade",
      categories: ["arcade", "aksiyon", "beceri", "efsaneler"],
      collections: ["recommended", "popular", "legends", "new"],
      featured: true,
      aspectRatio: "4 / 3",
      descTr: "13 farklı düşman türü, güçlendirmeler, parçacık patlamaları ve sentezlenmiş ses efektleriyle efsane uzay nişancı! (MIT açık kaynak).",
      descEn: "Acclaimed arcade space shooter with 13 enemy types, power-ups, explosions, and synthesized sound effects! (MIT open source).",
      controlsTr: "WASD / Ok Tuşları hareket · Fare nişan & sol tık ateş",
      controlsEn: "WASD / Arrows move · Mouse aim & fire",
      releaseDate: "2026-12-21",
      basePlays: 21180, baseLikes: 1850, baseDislikes: 95, ageRating: "8+",
      thumbSquare: cover("mit-radius-raid", "square"),
      thumbWide: cover("mit-radius-raid", "wide"),
      thumbHero: cover("mit-radius-raid", "hero")
    },
    {
      id: "mit-2048",
      slug: "2048-orijinal",
      title: "2048 Orijinal",
      localUrl: "./mit-2048.html",
      provider: "MIT · G. Cirulli",
      license: "MIT",
      primaryCategory: "birlestirme",
      categories: ["birlestirme", "bulmaca", "zeka", "efsaneler", "cocuk"],
      collections: ["recommended", "legends", "popular"],
      featured: false,
      aspectRatio: "1 / 1",
      descTr: "Gabriele Cirulli'nin akıcı animasyonlu orijinal 2048 bulmaca oyunu! Aynı sayıları birleştirerek 2048 karosuna ulaş (MIT açık kaynak).",
      descEn: "Gabriele Cirulli's smooth official 2048 sliding puzzle! Merge matching tiles to reach 2048 (MIT open source).",
      controlsTr: "Ok Tuşları / WASD / Kaydırma",
      controlsEn: "Arrow Keys / WASD / Swipe",
      releaseDate: "2026-12-21",
      basePlays: 19840, baseLikes: 1710, baseDislikes: 108, ageRating: "3+",
      thumbSquare: cover("mit-2048", "square"),
      thumbWide: cover("mit-2048", "wide"),
      thumbHero: cover("mit-2048", "hero")
    },
    {
      id: "mit-tetris",
      slug: "klasik-tetris",
      title: "Klasik Tetris",
      localUrl: "./mit-tetris.html",
      provider: "MIT · Jake Gordon",
      license: "MIT",
      primaryCategory: "bulmaca",
      categories: ["bulmaca", "birlestirme", "beceri", "efsaneler", "cocuk"],
      collections: ["legends", "recommended", "kids"],
      featured: false,
      aspectRatio: "4 / 3",
      descTr: "Dokulu bloklar, sonraki parça önizlemesi ve klasik hızlanan seviyelerle tam akıcı Tetris deneyimi! (Jake Gordon — MIT açık kaynak).",
      descEn: "Classic textured Tetris with upcoming piece preview and progressive speed! (Jake Gordon — MIT open source).",
      controlsTr: "Boşluk başlat · ← → hareket · ↑ döndür · ↓ hızlandır",
      controlsEn: "Space start · ← → move · ↑ rotate · ↓ drop",
      releaseDate: "2026-12-21",
      basePlays: 18990, baseLikes: 1620, baseDislikes: 118, ageRating: "3+",
      thumbSquare: cover("mit-tetris", "square"),
      thumbWide: cover("mit-tetris", "wide"),
      thumbHero: cover("mit-tetris", "hero")
    }
  ]);
})();
