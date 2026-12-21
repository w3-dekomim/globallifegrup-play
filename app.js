// Global Life Play v4.0.0 — KralOyun Tarzı Portal, Akıllı Türkçe Arama, Gece & Sinema Modu, Rozetler, PWA & Web3
(function () {
  "use strict";

  const CFG = window.GLG_PLAY_CONFIG || {};
  const CAT = window.GLG_CATALOG;
  const ENG = window.GLG_ENGINES;
  const KEY = "glg_play_portal_v2";

  const I18N = {
    tr: {
      pageTitle: "GLOBAL LIFE PLAY — Ücretsiz Online Oyunlar Oyna",
      tagline: "ÜCRETSİZ ONLİNE OYUNLAR OYNA",
      navFavs: "Favoriler", moreBtn: "Daha ⌄", searchPh: "Oyun ara... (araba, zombi)", allCatsBtn: "Tüm Kategoriler",
      recentLabel: "Son Oynananlar ›", legendsTitle: "Efsaneler Köşesi", legendsSub: "Çocukluğa Dönüş",
      seeAll: "Tümünü Gör →", secRec: "Önerilen Oyunlar", secPop: "En Popüler Oyunlar",
      secNew: "Yeni Oyunlar", secKids: "Çocuk & Yaratıcı Oyunlar", secAction: "Aksiyon, Yarış & Macera", statsBtn: "İstatistikler",
      sideTop: "Çok Oynanan, Çok Sevilen", sideLogic: "Zeka & Kelime", sideTwo: "İki Kişilik",
      faqTitle: "Sıkça Sorulan Sorular", sortPop: "En çok oynanan", sortNew: "En yeni",
      sortRated: "En yüksek puanlı", playAgain: "Tekrar Oyna ▶", ctrlHeading: "🎮 Kontroller",
      quickRelated: "⚡ Hızlı Oyun Geçişi", adFreeNote: "Kurulumsuz, ücretsiz ve anında oynanır.",
      ratePrompt: "Bu oyunu oyla:", r0: "Sıkıcı", r1: "Fena değil", r2: "Harika!", r3: "Mükemmel!",
      relatedTitle: "Benzer Oyunlar", aboutGame: "Bu oyun hakkında", randomBtn: "RASTGELE OYUN",
      topBtn: "YUKARI ÇIK", footerDesc: "Kısa molalar için kurulumsuz, ücretsiz Web2 & Web3 oyun portalı.",
      fPop: "POPÜLER", fCats: "KATEGORİLER", fUser: "OYUNCU", fWeb3: "PLATFORM",
      allGames: "Tüm Oyunlar", profileMenu: "Profil & Skorlar", partnerFeed: "Yayıncı API (JSON)",
      saveBtn: "Kaydet", walletConnect: "Web3 Cüzdan Bağla (Opsiyonel)", featuredBadge: "★ Öne Çıkan Oyun",
      playNow: "Oyna ▶", playsWord: "x oynandı", gameOver: "OYUN BİTTİ", paused: "DURAKLATILDI",
      scoreWord: "Skorun: ", xpWord: " | Kazanılan XP: +",
      loadFeedBtn: "Katalog Bağla", clearFeedBtn: "Temizle",
      fltAll: "Tümü", fltLand: "🖥 Yatay", fltPort: "📱 Dikey / Mobil", fltBuiltin: "⭐ Reklamsız / Yerleşik",
      badgesTitle: "🏅 Başarım Rozetleri", installApp: "📲 Uygulama Yükle",
      linkAbout: "Hakkımızda", linkPrivacy: "Gizlilik Politikası", linkContact: "İletişim"
    },
    en: {
      pageTitle: "GLOBAL LIFE PLAY — Play Free Online Games",
      tagline: "PLAY FREE ONLINE GAMES",
      navFavs: "Favorites", moreBtn: "More ⌄", searchPh: "Search games or categories...", allCatsBtn: "All Categories",
      recentLabel: "Recently Played ›", legendsTitle: "Legends Corner", legendsSub: "Classic Throwbacks",
      seeAll: "See All →", secRec: "Featured Picks", secPop: "Most Popular",
      secNew: "New Games", secKids: "Kids & Creative", secAction: "Action, Racing & Adventure", statsBtn: "Stats",
      sideTop: "Top Played & Loved", sideLogic: "Logic & Words", sideTwo: "2 Player",
      faqTitle: "Frequently Asked Questions", sortPop: "Most played", sortNew: "Newest",
      sortRated: "Highest rated", playAgain: "Play Again ▶", ctrlHeading: "🎮 Controls",
      quickRelated: "⚡ Quick Switch", adFreeNote: "Instant play, zero download required.",
      ratePrompt: "Rate this game:", r0: "Boring", r1: "Okay", r2: "Great!", r3: "Awesome!",
      relatedTitle: "Related Games", aboutGame: "About this game", randomBtn: "RANDOM GAME",
      topBtn: "BACK TO TOP", footerDesc: "Zero-install free Web2 & Web3 browser gaming portal.",
      fPop: "POPULAR", fCats: "CATEGORIES", fUser: "PLAYER", fWeb3: "PLATFORM",
      allGames: "All Games", profileMenu: "Profile & Scores", partnerFeed: "Publisher API (JSON)",
      saveBtn: "Save", walletConnect: "Connect Web3 Wallet (Optional)", featuredBadge: "★ Featured Game",
      playNow: "Play ▶", playsWord: " plays", gameOver: "GAME OVER", paused: "PAUSED",
      scoreWord: "Score: ", xpWord: " | XP Earned: +",
      loadFeedBtn: "Connect Feed", clearFeedBtn: "Clear",
      fltAll: "All", fltLand: "🖥 Landscape", fltPort: "📱 Portrait / Mobile", fltBuiltin: "⭐ Ad-Free Built-in",
      badgesTitle: "🏅 Achievements", installApp: "📲 Install App",
      linkAbout: "About Us", linkPrivacy: "Privacy Policy", linkContact: "Contact"
    }
  };

  // Türkçe → İngilizce oyun arama eş anlamlıları (GameMonetize başlıklarıyla eşleşme için)
  const SEARCH_SYNONYMS = {
    araba: ["car", "auto", "drift", "drive", "racing", "taxi", "truck", "park"],
    yaris: ["race", "racing", "rally", "drift", "speed", "formula", "track"],
    park: ["park", "parking"],
    kamyon: ["truck", "cargo", "monster", "delivery"],
    motor: ["bike", "moto", "motorcycle", "bmx", "stunt"],
    ucak: ["plane", "flight", "jet", "fly", "sky", "pilot"],
    futbol: ["soccer", "football", "penalty", "goal", "kick", "fifa"],
    basketbol: ["basket", "basketball", "dunk", "hoop"],
    spor: ["sport", "soccer", "football", "tennis", "golf", "hockey", "boxing"],
    silah: ["gun", "shoot", "shooter", "sniper", "bullet", "fps", "combat"],
    savas: ["war", "battle", "army", "tank", "soldier", "combat", "fight"],
    zombi: ["zombie", "undead", "apocalypse", "mutant"],
    korku: ["horror", "scary", "ghost", "escape", "dark", "creepy"],
    kiz: ["girl", "princess", "fashion", "makeup", "dress", "salon", "bride"],
    giydirme: ["dress", "fashion", "outfit", "style", "wardrobe"],
    makyaj: ["makeup", "beauty", "salon", "nail", "hair", "spa"],
    yemek: ["cook", "cooking", "food", "kitchen", "burger", "pizza", "chef"],
    pasta: ["cake", "bake", "bakery", "dessert", "sweet", "cupcake"],
    hayvan: ["animal", "pet", "cat", "dog", "horse", "farm", "zoo"],
    kedi: ["cat", "kitty", "kitten"],
    kopek: ["dog", "puppy", "pup"],
    boyama: ["color", "coloring", "paint", "draw", "pixel", "art"],
    bulmaca: ["puzzle", "jigsaw", "match", "logic", "brain", "block"],
    zeka: ["brain", "logic", "quiz", "sudoku", "memory", "chess", "trivia"],
    kelime: ["word", "crossword", "spell", "letter", "quiz", "typing"],
    birlestirme: ["merge", "match", "2048", "candy", "jewel", "stack"],
    balon: ["bubble", "pop", "balloon", "zuma"],
    kosu: ["run", "runner", "dash", "parkour", "subway", "sprint"],
    zipla: ["jump", "platform", "hop", "climb", "obby"],
    iki: ["2 player", "two player", "multiplayer", "duo", "co-op", "versus"],
    uzay: ["space", "galaxy", "alien", "asteroid", "star", "rocket"],
    kart: ["card", "solitaire", "uno", "poker", "deck"],
    satranc: ["chess", "checkers", "board"],
    ates: ["fire", "lava", "flame", "blaze"],
    buz: ["ice", "snow", "winter", "frost", "frozen"],
    cocuk: ["kid", "kids", "baby", "cute", "farm", "school", "fun"],
    efsaneler: ["classic", "retro", "tetris", "2048", "snake", "pacman", "brick"],
    tank: ["tank", "armor", "artillery"],
    ninja: ["ninja", "samurai", "sword", "katana"]
  };

  const BADGES = [
    { id: "first_play", ico: "🎮", tr: "İlk Oyun", en: "First Play", descTr: "İlk oyununu aç", descEn: "Launch your first game" },
    { id: "explorer_5", ico: "🧭", tr: "Kaşif", en: "Explorer", descTr: "5 farklı oyun keşfet", descEn: "Play 5 unique games" },
    { id: "fav_3", ico: "❤️", tr: "Koleksiyoncu", en: "Collector", descTr: "3 favori ekle", descEn: "Favorite 3 games" },
    { id: "first_vote", ico: "👍", tr: "Eleştirmen", en: "Critic", descTr: "İlk oyun oyunu ver", descEn: "Rate your first game" },
    { id: "duo_player", ico: "👥", tr: "Ekip Ruhu", en: "Team Spirit", descTr: "İki kişilik oyun aç", descEn: "Play a 2-player game" },
    { id: "streak_3", ico: "🔥", tr: "Düzenli Oyuncu", en: "3-Day Streak", descTr: "3 gün üst üste gel", descEn: "Visit 3 days in a row" },
    { id: "xp_250", ico: "⭐", tr: "Yükselen Yıldız", en: "Rising Star", descTr: "250 XP kazan", descEn: "Reach 250 XP" },
    { id: "xp_1000", ico: "👑", tr: "Efsane Oyuncu", en: "Legend", descTr: "1.000 XP kazan", descEn: "Reach 1,000 XP" }
  ];

  // Güvenli HTML / öznitelik kaçış yardımcıları (XSS koruması)
  function esc(val) {
    return String(val == null ? "" : val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  function safeUrl(u, fb) {
    const s = String(u || "").trim();
    if (/^(https:\/\/|http:\/\/|data:image\/svg\+xml|\.\/|\/)/i.test(s)) return s;
    return fb || "";
  }
  function trNorm(str) {
    return String(str || "")
      .replace(/İ/g, "i").replace(/I/g, "ı")
      .toLowerCase()
      .replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ş/g, "s")
      .replace(/ı/g, "i").replace(/ö/g, "o").replace(/ç/g, "c")
      .trim();
  }

  let state = {
    lang: "tr", nick: "Oyuncu-01", xp: 0, totalPlays: 0, hideStats: false,
    theme: "light", streak: 1, lastDay: "", badges: [], uniquePlayed: [],
    favorites: [], recent: [], bests: {}, plays: {}, votes: {}, wallet: ""
  };
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) state = Object.assign(state, JSON.parse(raw));
    if (!Array.isArray(state.badges)) state.badges = [];
    if (!Array.isArray(state.uniquePlayed)) state.uniquePlayed = state.recent.slice();
  } catch (_e) {}

  function save() { try { window.localStorage.setItem(KEY, JSON.stringify(state)); } catch (_e) {} }
  function t(k) { return (I18N[state.lang] && I18N[state.lang][k]) || I18N.tr[k] || k; }
  function catName(c) { return !c ? "" : (state.lang === "en" ? c.nameEn : c.nameTr); }

  function showToast(msg, icon) {
    const box = document.getElementById("toast-box");
    if (!box) return;
    const el = document.createElement("div");
    el.className = "toast-item";
    el.innerHTML = `<span class="t-ico">${esc(icon || "✨")}</span><span>${esc(msg)}</span>`;
    box.appendChild(el);
    requestAnimationFrame(() => el.classList.add("is-in"));
    setTimeout(() => {
      el.classList.remove("is-in");
      setTimeout(() => { el.remove(); }, 300);
    }, 3400);
  }

  function unlockBadge(id) {
    if (state.badges.includes(id)) return false;
    const b = BADGES.find(x => x.id === id);
    if (!b) return false;
    state.badges.push(id);
    state.xp += 35;
    save();
    showToast((state.lang === "en" ? "Badge unlocked: " : "Yeni rozet: ") + (state.lang === "en" ? b.en : b.tr) + " (+35 XP)", b.ico);
    return true;
  }

  function checkBadges(openedGame) {
    let changed = false;
    if (state.totalPlays >= 1) changed = unlockBadge("first_play") || changed;
    if (state.uniquePlayed.length >= 5) changed = unlockBadge("explorer_5") || changed;
    if (state.favorites.length >= 3) changed = unlockBadge("fav_3") || changed;
    if (Object.keys(state.votes).length >= 1) changed = unlockBadge("first_vote") || changed;
    if (openedGame && openedGame.categories && openedGame.categories.includes("iki-kisilik")) changed = unlockBadge("duo_player") || changed;
    if (state.streak >= 3) changed = unlockBadge("streak_3") || changed;
    if (state.xp >= 250) changed = unlockBadge("xp_250") || changed;
    if (state.xp >= 1000) changed = unlockBadge("xp_1000") || changed;
    if (changed) refreshHeader();
  }

  function initDailyStreak() {
    const today = new Date().toISOString().slice(0, 10);
    if (state.lastDay === today) return;
    if (state.lastDay) {
      const diffMs = Date.parse(today + "T00:00:00Z") - Date.parse(state.lastDay + "T00:00:00Z");
      const days = Math.round(diffMs / 86400000);
      state.streak = days === 1 ? (state.streak || 1) + 1 : 1;
    } else {
      state.streak = 1;
    }
    state.lastDay = today;
    state.xp += 25;
    save();
    setTimeout(() => {
      showToast(state.lang === "en" ? `Daily check-in! +25 XP (Streak: ${state.streak}d)` : `Günlük giriş ödülü! +25 XP (Seri: ${state.streak} gün)`, "🔥");
      checkBadges(null);
    }, 900);
  }

  function applyTheme(mode) {
    state.theme = mode === "dark" ? "dark" : "light";
    document.body.classList.toggle("theme-dark", state.theme === "dark");
    const tb = document.getElementById("theme-btn");
    if (tb) tb.textContent = state.theme === "dark" ? "☀️" : "🌙";
    save();
  }

  function gameStats(g) {
    const extraP = state.plays[g.id] || 0;
    const uv = state.votes[g.id];
    const likes = g.baseLikes + (uv !== undefined && uv >= 2 ? 1 : 0);
    const dis = g.baseDislikes + (uv !== undefined && uv <= 1 ? 1 : 0);
    const pct = Math.round(((likes / Math.max(1, likes + dis)) * 1000)) / 10;
    return { plays: g.basePlays + extraP, pct: pct, votes: likes + dis };
  }
  function fmtNum(n) { return Number(n || 0).toLocaleString(state.lang === "en" ? "en-US" : "tr-TR"); }
  function rateClass(pct) { return pct >= 70 ? "rate-high" : pct >= 55 ? "rate-mid" : "rate-low"; }

  function cardHtml(g, labelOverride) {
    const st = gameStats(g);
    const isFav = state.favorites.includes(g.id);
    const lbl = labelOverride || catName(CAT.getCategory(g.primaryCategory));
    const fb = g.isExternal && g.fallbackThumb ? safeUrl(g.fallbackThumb, "") : "";
    const errAttr = fb ? ` data-fb="${esc(fb)}"` : "";
    const pillTag = g.isBuiltin ? `<span class="gc-free-tag" title="Reklamsız / Yerleşik">★</span>` : (g.isPortrait ? `<span class="gc-mob-tag" title="Mobil / Dikey">📱</span>` : "");
    return `<button type="button" class="game-card" data-open-game="${esc(g.slug)}">
      <div class="gc-thumb">
        <img src="${esc(safeUrl(g.thumbSquare))}" alt="${esc(g.title)}" loading="lazy" decoding="async"${errAttr}>
        ${pillTag}
        ${isFav ? `<span class="gc-fav-dot">❤️</span>` : ""}
      </div>
      <h3 class="gc-title">${esc(g.title)}</h3>
      <div class="gc-meta">
        <span class="gc-cat">${esc(lbl)}</span>
        <span class="rate-badge ${rateClass(st.pct)}">👍 ${st.pct}%</span>
      </div>
    </button>`;
  }

  function rankHtml(g, idx, showRank) {
    const st = gameStats(g);
    const fb = g.isExternal && g.fallbackThumb ? ` data-fb="${esc(safeUrl(g.fallbackThumb, ""))}"` : "";
    return `<button type="button" class="rank-item" data-open-game="${esc(g.slug)}">
      <span class="rank-num">${showRank ? "#" + (idx + 1) : "▶"}</span>
      <img src="${esc(safeUrl(g.thumbSquare))}" alt="${esc(g.title)}" loading="lazy" decoding="async"${fb}>
      <div>
        <strong>${esc(g.title)}</strong>
        <div class="ri-sub">
          <span>${fmtNum(st.plays)}${t("playsWord")}</span>
          <span class="rate-badge ${rateClass(st.pct)}">👍 ${Math.round(st.pct)}%</span>
        </div>
      </div>
    </button>`;
  }

  function bindFallbacks(root) {
    root.querySelectorAll("img[data-fb]").forEach(function (img) {
      img.addEventListener("error", function onErr() {
        img.removeEventListener("error", onErr);
        const fb = img.getAttribute("data-fb");
        if (fb && img.src !== fb) img.src = fb;
      });
    });
  }

  function bindGameButtons(root) {
    root.querySelectorAll("[data-open-game]").forEach(function (el) {
      el.addEventListener("click", function () { navigate("#/oyun/" + el.getAttribute("data-open-game")); });
    });
    root.querySelectorAll("[data-route]").forEach(function (el) {
      el.addEventListener("click", function () { navigate(el.getAttribute("data-route")); });
    });
    bindFallbacks(root);
  }

  function iconHtml(slug, fallbackEmoji) {
    if (window.GLG_ICONS && typeof window.GLG_ICONS.get === "function") return window.GLG_ICONS.get(slug, fallbackEmoji);
    return esc(fallbackEmoji || "🎮");
  }

  function renderNav() {
    const scroll = document.getElementById("cat-scroll");
    const moreGrid = document.getElementById("more-grid");
    const navCats = CAT.CATEGORIES.filter(c => c.nav);
    const moreCats = CAT.CATEGORIES.filter(c => !c.nav);
    scroll.innerHTML = navCats.map(c => `<button type="button" class="cat-item" data-cat-slug="${esc(c.slug)}"><span class="ci">${iconHtml(c.slug, c.icon)}</span><span class="cl">${esc(catName(c))}</span></button>`).join("");
    moreGrid.innerHTML = moreCats.map(c => `<button type="button" class="more-link" data-cat-slug="${esc(c.slug)}"><span class="ml-ico">${iconHtml(c.slug, c.icon)}</span><span>${esc(catName(c))}</span></button>`).join("");
    const ms = document.getElementById("more-icon-slot");
    if (ms) ms.innerHTML = iconHtml("daha", "⋯");
    const cs = document.getElementById("crown-icon-slot");
    if (cs) cs.innerHTML = iconHtml("crown", "👑");
    document.querySelectorAll("[data-cat-slug]").forEach(function (b) {
      b.addEventListener("click", function () {
        document.getElementById("more-menu").hidden = true;
        document.getElementById("more-btn").setAttribute("aria-expanded", "false");
        const s = b.getAttribute("data-cat-slug");
        navigate(s === "ana-sayfa" ? "#/" : "#/kategori/" + s);
      });
    });
  }

  function renderRecent() {
    const wrap = document.getElementById("recent-thumbs");
    const items = state.recent.map(id => CAT.getGame(id)).filter(Boolean).slice(0, 8);
    const list = items.length ? items : CAT.GAMES.slice(0, 4);
    wrap.innerHTML = list.map(g => `<button type="button" class="recent-mini" data-open-game="${esc(g.slug)}" title="${esc(g.title)}"><img src="${esc(safeUrl(g.thumbSquare))}" alt="${esc(g.title)}"></button>`).join("");
    bindGameButtons(wrap);
  }

  function extFirst(list) {
    return list.slice().sort(function (a, b) {
      const ae = a.isExternal ? 1 : (a.engine === "local-iframe" ? 0.5 : 0);
      const be = b.isExternal ? 1 : (b.engine === "local-iframe" ? 0.5 : 0);
      if (be !== ae) return be - ae;
      return gameStats(b).plays - gameStats(a).plays;
    });
  }

  let heroIdx = 0, heroTimer = null, heroSig = "";
  function renderHero(force) {
    const box = document.getElementById("hero-carousel");
    const extSlides = CAT.GAMES.filter(g => g.featured && g.isExternal).slice(0, 5);
    const locSlides = CAT.GAMES.filter(g => g.featured && !g.isExternal).slice(0, extSlides.length ? 2 : 5);
    const slides = extSlides.concat(locSlides);
    const sig = state.lang + "|" + slides.map(s => s.id).join(",");
    if (!force && sig === heroSig && box.children.length > 0) return;
    heroSig = sig;
    if (heroIdx >= slides.length) heroIdx = 0;
    box.innerHTML = slides.map((g, i) => `
      <div class="hero-slide ${i === heroIdx ? "is-active" : ""}" data-open-game="${esc(g.slug)}">
        <img src="${esc(safeUrl(g.thumbHero))}" alt="${esc(g.title)}">
        <span class="hero-badge">${esc(t("featuredBadge"))}</span>
        <div class="hero-caption">
          <div>
            <h2>${esc(g.title)}</h2>
            <p>${esc(state.lang === "en" ? g.descEn : g.descTr)}</p>
          </div>
          <button type="button" class="hero-play-btn">${esc(t("playNow"))}</button>
        </div>
      </div>`).join("") +
      `<button type="button" class="hc-arrow hc-prev" aria-label="Önceki">‹</button>
       <button type="button" class="hc-arrow hc-next" aria-label="Sonraki">›</button>
       <div class="hc-dots">${slides.map((_, i) => `<button type="button" class="hc-dot ${i === heroIdx ? "is-active" : ""}" data-hi="${i}" aria-label="Slayt ${i + 1}"></button>`).join("")}</div>`;
    const show = function (n) {
      heroIdx = (n + slides.length) % slides.length;
      box.querySelectorAll(".hero-slide").forEach((s, i) => s.classList.toggle("is-active", i === heroIdx));
      box.querySelectorAll(".hc-dot").forEach((d, i) => d.classList.toggle("is-active", i === heroIdx));
    };
    box.querySelector(".hc-prev").addEventListener("click", function (e) { e.stopPropagation(); show(heroIdx - 1); });
    box.querySelector(".hc-next").addEventListener("click", function (e) { e.stopPropagation(); show(heroIdx + 1); });
    box.querySelectorAll(".hc-dot").forEach(d => d.addEventListener("click", function (e) { e.stopPropagation(); show(Number(d.getAttribute("data-hi"))); }));
    bindGameButtons(box);
    if (heroTimer) clearInterval(heroTimer);
    heroTimer = setInterval(function () { if (!document.getElementById("view-home").hidden && !document.hidden) show(heroIdx + 1); }, 5500);
  }

  function renderHome(skipHeroIfSame) {
    renderHero(!skipHeroIfSame);
    const leg = CAT.GAMES.filter(g => g.collections.includes("legends")).slice(0, 4);
    const lg = document.getElementById("legends-grid");
    lg.innerHTML = leg.map(g => `<button type="button" class="legend-tile" data-open-game="${esc(g.slug)}"><img src="${esc(safeUrl(g.thumbWide))}" alt="${esc(g.title)}"><span>${esc(g.title)}</span></button>`).join("");
    bindGameButtons(lg);

    const fill = function (elId, list, label) {
      const el = document.getElementById(elId);
      el.innerHTML = list.map(g => cardHtml(g, label)).join("");
      bindGameButtons(el);
    };
    fill("grid-rec", extFirst(CAT.GAMES.filter(g => g.collections.includes("recommended"))).slice(0, 8), t("secRec"));
    fill("grid-pop", extFirst(CAT.GAMES).slice(8, 16), t("secPop"));
    fill("grid-new", extFirst(CAT.GAMES.filter(g => g.collections.includes("new"))).slice(16, 24), t("secNew"));
    fill("grid-kids", extFirst(CAT.GAMES.filter(g => g.categories.includes("cocuk") || g.categories.includes("cozy") || g.categories.includes("boyama"))).slice(0, 12), catName(CAT.getCategory("cocuk")));
    const actEl = document.getElementById("grid-action");
    if (actEl) fill("grid-action", extFirst(CAT.GAMES.filter(g => g.categories.includes("aksiyon") || g.categories.includes("yaris") || g.categories.includes("macera"))).slice(0, 12), catName(CAT.getCategory("aksiyon")));

    const sideFill = function (elId, list, showRank) {
      const el = document.getElementById(elId);
      el.innerHTML = list.map((g, i) => rankHtml(g, i, showRank)).join("");
      bindGameButtons(el);
    };
    sideFill("side-top", extFirst(CAT.GAMES).slice(0, 4), true);
    sideFill("side-logic", extFirst(CAT.GAMES.filter(g => g.categories.includes("zeka") || g.categories.includes("kelime") || g.categories.includes("bulmaca"))).slice(0, 4), false);
    sideFill("side-two", extFirst(CAT.GAMES.filter(g => g.categories.includes("iki-kisilik"))).slice(0, 4), false);

    const cols = [
      { slug: "iki-kisilik", cls: "blue", icon: "👥" },
      { slug: "araba", cls: "coral", icon: "🚗" },
      { slug: "spor", cls: "", icon: "⚽" },
      { slug: "bulmaca", cls: "purple", icon: "🧩" },
      { slug: "kiz", cls: "amber", icon: "🎨" }
    ];
    const c5 = document.getElementById("compact-5");
    c5.innerHTML = cols.map(function (col) {
      const cat = CAT.getCategory(col.slug);
      const games = extFirst(CAT.GAMES.filter(g => g.categories.includes(col.slug))).slice(0, 6);
      return `<div class="panel-card">
        <div class="panel-head-bar ${col.cls}"><h3>${col.icon} ${esc(catName(cat))}</h3></div>
        <div class="compact-col-list">${games.map(g => `<button type="button" class="compact-row" data-open-game="${esc(g.slug)}"><img src="${esc(safeUrl(g.thumbSquare))}" alt="${esc(g.title)}" loading="lazy"><span>${esc(g.title)}</span></button>`).join("")}</div>
        <div class="panel-foot"><button type="button" class="see-all-btn" data-route="#/kategori/${esc(col.slug)}">${esc(t("seeAll"))}</button></div>
      </div>`;
    }).join("");
    bindGameButtons(c5);

    const total = fmtNum(CAT.GAMES.length);
    const builtinCount = CAT.GAMES.filter(g => g.isBuiltin).length;
    const faqs = state.lang === "en" ? [
      ["Are all games free and ad-free?", `All ${total} HTML5 games are completely free with zero downloads. The ${builtinCount} built-in & MIT open-source games are 100% ad-free; partner GameMonetize titles may display publisher ads.`],
      ["Can I play two-player games on one keyboard?", "Yes! Fire & Ice (WASD + Arrows), Turbo Air Hockey, Four-in-a-Row, and many partner titles support two players on one device."],
      ["Can I install Global Life Play as an app?", "Yes! It's a Progressive Web App (PWA) — click Install App in the footer or browser address bar to launch it offline with the 24 built-in games."],
      ["Are my favorites, badges, and scores saved?", "Yes, favorites, daily streaks, achievement badges, XP, ratings, and high scores persist locally in your browser without mandatory sign-up."]
    ] : [
      ["Tüm oyunlar ücretsiz ve reklamsız mı?", `Portalımızdaki ${total} HTML5 oyunun tamamı ücretsiz ve kurulumsuzdur. Yerleşik ${builtinCount} özgün ve MIT açık kaynak oyun tamamen reklamsızdır; GameMonetize oyunları yayıncı içi reklam gösterebilir.`],
      ["İki kişilik oyunları aynı bilgisayarda oynayabilir miyim?", "Evet! Ateş ve Buz (WASD + Ok Tuşları), Turbo Hava Hokeyi, Dörtlü Sıra ve çok sayıda yayıncı oyunu aynı cihazda iki kişiyle oynanır."],
      ["Global Life Play uygulama gibi yüklenebilir mi?", "Evet! PWA desteği sayesinde tarayıcı adres çubuğundan veya alt menüden ana ekrana ekleyip 24 yerleşik oyunu çevrimdışı da açabilirsiniz."],
      ["Favorilerim, rozetlerim ve skorlarım kaydediliyor mu?", "Evet, üyelik gerekmeden Favorilerim, Son Oynananlar, günlük giriş serisi, başarım rozetleri, XP ve rekorlarınız tarayıcınızda saklanır."]
    ];
    const fq = document.getElementById("faq-list");
    fq.innerHTML = faqs.map((f, i) => `<div class="faq-item"><button type="button" class="faq-q" aria-expanded="${i === 0}">${esc(f[0])}<span>▾</span></button><div class="faq-a" ${i === 0 ? "" : "hidden"}>${esc(f[1])}</div></div>`).join("");
    fq.querySelectorAll(".faq-q").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const ans = btn.nextElementSibling;
        const open = ans.hidden;
        ans.hidden = !open;
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });
  }

  let activeListSort = "popular";
  let activeFilter = "all";
  let lastListGames = [];
  let activePage = 1;
  const PAGE_SIZE = Math.max(12, Number(CFG.pageSize || 24));

  function applyFilterChip(list) {
    if (activeFilter === "landscape") return list.filter(g => !g.isPortrait);
    if (activeFilter === "portrait") return list.filter(g => g.isPortrait);
    if (activeFilter === "builtin") return list.filter(g => g.isBuiltin);
    return list;
  }

  function renderListView(title, games, crumbs, showDirs, keepPage) {
    lastListGames = games;
    if (!keepPage) activePage = 1;
    document.getElementById("list-title").textContent = title;
    document.getElementById("list-breadcrumbs").innerHTML = crumbs;
    bindGameButtons(document.getElementById("list-breadcrumbs"));
    document.getElementById("sort-pills").hidden = Boolean(showDirs);
    const fc = document.getElementById("filter-chips");
    if (fc) fc.hidden = Boolean(showDirs);
    document.getElementById("list-grid").hidden = Boolean(showDirs);
    document.getElementById("dir-grid").hidden = !showDirs;
    const pager = document.getElementById("list-pager");

    if (showDirs) {
      if (pager) pager.hidden = true;
      const dg = document.getElementById("dir-grid");
      dg.innerHTML = CAT.CATEGORIES.filter(c => !c.isHome).map(c => {
        const count = CAT.GAMES.filter(g => g.categories.includes(c.slug)).length;
        return `<button type="button" class="dir-tile" data-route="#/kategori/${esc(c.slug)}"><span class="dt-l"><span class="dt-ico" style="background:${esc(c.color)}22;">${iconHtml(c.slug, c.icon)}</span><span>${esc(catName(c))}</span></span><span class="dir-count">${count}</span></button>`;
      }).join("");
      bindGameButtons(dg);
      return;
    }

    const filtered = applyFilterChip(games);
    const sorted = activeListSort === "newest"
      ? filtered.slice().sort((a, b) => String(b.releaseDate).localeCompare(String(a.releaseDate)))
      : activeListSort === "rated"
      ? filtered.slice().sort((a, b) => gameStats(b).pct - gameStats(a).pct)
      : extFirst(filtered);
    const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
    activePage = Math.min(Math.max(1, activePage), totalPages);
    const start = (activePage - 1) * PAGE_SIZE;
    const slice = sorted.slice(start, start + PAGE_SIZE);
    const lg = document.getElementById("list-grid");
    lg.innerHTML = slice.length ? slice.map(g => cardHtml(g)).join("") : `<p style="grid-column:1/-1;color:var(--muted);">${state.lang === "en" ? "No games match this filter." : "Bu filtreyle eşleşen oyun bulunamadı."}</p>`;
    bindGameButtons(lg);

    if (pager) {
      const btns = [];
      if (totalPages > 1) {
        btns.push(`<button type="button" class="pager-btn" data-pg="${activePage - 1}" ${activePage <= 1 ? "disabled" : ""}>‹</button>`);
        for (let i = 1; i <= totalPages; i++) {
          if (i === 1 || i === totalPages || Math.abs(i - activePage) <= 2) {
            btns.push(`<button type="button" class="pager-btn ${i === activePage ? "is-active" : ""}" data-pg="${i}">${i}</button>`);
          } else if (i === activePage - 3 || i === activePage + 3) {
            btns.push(`<span style="color:var(--muted);font-weight:800;">…</span>`);
          }
        }
        btns.push(`<button type="button" class="pager-btn" data-pg="${activePage + 1}" ${activePage >= totalPages ? "disabled" : ""}>›</button>`);
      }
      if (CFG.gmNextPageStart && gmNextPage <= 15) {
        btns.push(`<button type="button" class="pager-btn" id="gm-more-btn" style="background:var(--green-bar);color:#fff;border-color:var(--green-bar);margin-left:8px;">+ ${state.lang === "en" ? "Load 200 More Games" : "200 Oyun Daha Yükle"}</button>`);
      }
      if (!btns.length) {
        pager.hidden = true;
        pager.innerHTML = "";
      } else {
        pager.innerHTML = btns.join("");
        pager.hidden = false;
        pager.querySelectorAll("[data-pg]").forEach(b => b.addEventListener("click", function () {
          const n = Number(b.getAttribute("data-pg"));
          if (n >= 1 && n <= totalPages) {
            activePage = n;
            renderListView(title, lastListGames, crumbs, false, true);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }));
        const moreBtn = document.getElementById("gm-more-btn");
        if (moreBtn) moreBtn.addEventListener("click", async function () {
          moreBtn.disabled = true;
          moreBtn.textContent = state.lang === "en" ? "Loading..." : "Yükleniyor...";
          const added = await fetchFeedSource(`https://gamemonetize.com/feed.php?format=0&num=200&page=${gmNextPage}`, "GameMonetize", true);
          gmNextPage += 1;
          refreshMetaLabels();
          if (added > 0) {
            const h = decodeURIComponent(window.location.hash || "#/");
            if (h.startsWith("#/kategori/")) {
              const slug = h.replace("#/kategori/", "").split("?")[0];
              renderListView(title, CAT.GAMES.filter(g => g.categories.includes(slug)), crumbs, false, true);
            } else if (h === "#/tum-oyunlar") {
              renderListView(t("allGames") + " (" + CAT.GAMES.length + ")", CAT.GAMES, crumbs, false, true);
            } else {
              renderListView(title, lastListGames, crumbs, false, true);
            }
          } else {
            moreBtn.textContent = state.lang === "en" ? "No more games" : "Tüm oyunlar yüklendi";
          }
        });
      }
    }
  }

  function renderSubBar(activeSlug) {
    const sb = document.getElementById("sub-bar");
    const cat = CAT.getCategory(activeSlug);
    if (!cat || !cat.subs || !cat.subs.length) { sb.hidden = true; return; }
    const pills = [activeSlug].concat(cat.subs).map(s => CAT.getCategory(s)).filter(Boolean);
    sb.innerHTML = pills.map(p => `<button type="button" class="sub-pill ${p.slug === activeSlug ? "is-active" : ""}" data-route="#/kategori/${esc(p.slug)}">${iconHtml(p.slug, p.icon)} ${esc(catName(p))}</button>`).join("");
    sb.hidden = false;
    bindGameButtons(sb);
  }

  // Active Play Session
  let currentCtrl = null;
  let currentGame = null;
  let isPaused = false;

  function stopCurrentGame() {
    if (currentCtrl && currentCtrl.destroy) currentCtrl.destroy();
    currentCtrl = null;
    isPaused = false;
    document.body.classList.remove("cinema-mode");
    const cb = document.getElementById("play-cinema-btn");
    if (cb) cb.classList.remove("is-on");
    document.getElementById("game-over-overlay").hidden = true;
    document.getElementById("play-pause-btn").textContent = "⏸";
  }

  function openGame(slug) {
    const g = CAT.getGame(slug);
    if (!g) { navigate("#/"); return; }
    stopCurrentGame();
    currentGame = g;

    state.totalPlays += 1;
    state.plays[g.id] = (state.plays[g.id] || 0) + 1;
    if (!state.uniquePlayed.includes(g.id)) state.uniquePlayed.push(g.id);
    state.recent = [g.id].concat(state.recent.filter(x => x !== g.id)).slice(0, 12);
    save();
    checkBadges(g);
    if (window.GLG_V5) { window.GLG_V5.recordGameQuest(g); window.GLG_V5.loadGameNote(g.slug); }
    renderRecent();
    refreshHeader();

    const pCat = CAT.getCategory(g.primaryCategory);
    const st = gameStats(g);
    document.getElementById("play-breadcrumbs").innerHTML = `<button type="button" data-route="#/">${state.lang === "en" ? "Games" : "Oyunlar"}</button> › <button type="button" data-route="#/kategori/${esc(g.primaryCategory)}">${esc(catName(pCat))}</button> › <span>${esc(g.title)}</span>`;
    bindGameButtons(document.getElementById("play-breadcrumbs"));
    document.getElementById("play-title").textContent = g.title;
    document.getElementById("play-meta").textContent = fmtNum(st.plays) + t("playsWord") + " · " + st.pct + "%";
    document.getElementById("play-controls-text").textContent = state.lang === "en" ? g.controlsEn : g.controlsTr;
    document.getElementById("play-desc").textContent = state.lang === "en" ? g.descEn : g.descTr;
    document.getElementById("play-hud-score").textContent = (state.lang === "en" ? "SCORE: " : "SKOR: ") + "0";
    document.getElementById("play-hud-best").textContent = (state.lang === "en" ? "BEST: " : "REKOR: ") + (state.bests[g.id] || 0);
    updateFavButton();
    updateVoteButtons();

    const rel = extFirst(CAT.GAMES.filter(x => x.id !== g.id && x.categories.some(c => g.categories.includes(c)))).slice(0, 10);
    const rg = document.getElementById("related-grid");
    rg.innerHTML = rel.map(x => cardHtml(x)).join("");
    bindGameButtons(rg);
    const rr = document.getElementById("rail-related");
    rr.innerHTML = rel.slice(0, 3).map((x, i) => rankHtml(x, i, false)).join("");
    bindGameButtons(rr);

    document.getElementById("about-table").innerHTML = [
      [state.lang === "en" ? "Category" : "Kategori", catName(pCat)],
      [state.lang === "en" ? "Engine" : "Motor", g.engine === "iframe" ? (g.provider || "HTML5 Partner") : g.engine === "local-iframe" ? (g.provider || "MIT Open Source") : "HTML5 / Canvas (Sıfır CDN)"],
      [state.lang === "en" ? "Format" : "Biçim", g.isPortrait ? (state.lang === "en" ? "Portrait / Mobile" : "Dikey / Mobil") : (state.lang === "en" ? "Landscape" : "Yatay")],
      [state.lang === "en" ? "Age Rating" : "Yaş Sınırı", g.ageRating || "6+"],
      [state.lang === "en" ? "Updated" : "Güncelleme", g.releaseDate],
      [state.lang === "en" ? "Rating" : "Puan", st.pct + "% (" + fmtNum(st.votes) + ")"],
      [state.lang === "en" ? "High Score" : "En İyi Skorun", String(state.bests[g.id] || 0)]
    ].map(r => `<div class="about-cell"><span>${esc(r[0])}</span><strong>${esc(r[1])}</strong></div>`).join("");

    const pFrame = document.getElementById("player-frame");
    const isEmbed = g.engine === "iframe" || g.engine === "local-iframe";
    pFrame.classList.toggle("is-embed-mode", isEmbed);
    const extBtn = document.getElementById("play-ext-btn");
    if (extBtn) {
      if (g.isExternal && g.embedUrl) { extBtn.href = safeUrl(g.embedUrl, "#"); extBtn.hidden = false; }
      else { extBtn.hidden = true; extBtn.removeAttribute("href"); }
    }
    const mount = document.getElementById("game-mount");
    currentCtrl = ENG.mount(g, mount, {
      lang: state.lang,
      onHud: function (s) {
        document.getElementById("play-hud-score").textContent = (state.lang === "en" ? "SCORE: " : "SKOR: ") + s;
        if (s > (state.bests[g.id] || 0)) document.getElementById("play-hud-best").textContent = (state.lang === "en" ? "BEST: " : "REKOR: ") + s;
      },
      onGameOver: function (s) {
        const xp = Math.max(15, Math.floor(s / 8));
        state.xp += xp;
        if (s > (state.bests[g.id] || 0)) state.bests[g.id] = s;
        save(); checkBadges(g); if (window.GLG_V5) window.GLG_V5.refreshHighScores(); refreshHeader();
        document.getElementById("go-title").textContent = t("gameOver");
        document.getElementById("go-sub").textContent = t("scoreWord") + s + t("xpWord") + xp;
        document.getElementById("game-over-overlay").hidden = false;
      }
    });
  }

  function updateFavButton() {
    if (!currentGame) return;
    const on = state.favorites.includes(currentGame.id);
    const b = document.getElementById("play-fav-btn");
    b.textContent = on ? "❤️" : "🤍";
    b.classList.toggle("is-fav", on);
  }
  function updateVoteButtons() {
    if (!currentGame) return;
    const st = gameStats(currentGame);
    document.getElementById("play-rate-summary").textContent = st.pct + "% · " + fmtNum(st.votes) + (state.lang === "en" ? " votes" : " oy");
    const picked = state.votes[currentGame.id];
    document.querySelectorAll("#react-btns .react-btn").forEach(b => b.classList.toggle("is-picked", picked !== undefined && Number(b.getAttribute("data-r")) === picked));
  }

  function showOnly(id) {
    ["view-home", "view-list", "view-play"].forEach(v => { document.getElementById(v).hidden = v !== id; });
  }

  function navigate(hash) {
    if (window.location.hash === hash) route();
    else window.location.hash = hash;
  }

  function route() {
    const h = decodeURIComponent(window.location.hash || "#/");
    document.getElementById("search-dialog").hidden = true;
    document.getElementById("more-menu").hidden = true;
    document.querySelectorAll(".cat-item").forEach(b => b.classList.remove("is-active"));
    document.getElementById("sub-bar").hidden = true;

    if (h.startsWith("#/oyun/")) {
      showOnly("view-play");
      openGame(h.replace("#/oyun/", "").split("?")[0]);
      window.scrollTo({ top: 0 });
      return;
    }

    stopCurrentGame();
    currentGame = null;

    if (h.startsWith("#/kategori/")) {
      const slug = h.replace("#/kategori/", "").split("?")[0];
      const cat = CAT.getCategory(slug);
      document.querySelector(`[data-cat-slug="${slug}"]`)?.classList.add("is-active");
      renderSubBar(slug);
      showOnly("view-list");
      const games = CAT.GAMES.filter(g => g.categories.includes(slug));
      renderListView(cat ? catName(cat) : slug, games, `<button type="button" data-route="#/">${state.lang === "en" ? "Home" : "Ana Sayfa"}</button> › <button type="button" data-route="#/tum-kategoriler">${esc(t("allCatsBtn"))}</button> › <span>${esc(catName(cat))}</span>`, false);
      window.scrollTo({ top: 0 });
      return;
    }
    if (h.startsWith("#/liste/")) {
      const slug = h.replace("#/liste/", "").split("?")[0];
      const pl = window.GLG_V5 && window.GLG_V5.getPlaylist ? window.GLG_V5.getPlaylist(slug) : null;
      showOnly("view-list");
      const title = pl ? (state.lang === "en" ? pl.titleEn : pl.titleTr) : slug;
      renderListView(title, pl ? pl.games : CAT.GAMES, `<button type="button" data-route="#/">${state.lang === "en" ? "Home" : "Ana Sayfa"}</button> › <span>${esc(title)}</span>`, false);
      window.scrollTo({ top: 0 });
      return;
    }
    if (h.startsWith("#/koleksiyon/")) {
      const slug = h.replace("#/koleksiyon/", "");
      const key = { onerilen: "recommended", populer: "popular", yeni: "new", efsaneler: "legends", cocuk: "kids" }[slug] || "recommended";
      const col = CAT.COLLECTIONS[key];
      showOnly("view-list");
      const games = key === "popular" ? CAT.GAMES.slice() : CAT.GAMES.filter(g => g.collections.includes(key));
      renderListView(state.lang === "en" ? col.nameEn : col.nameTr, games, `<button type="button" data-route="#/">${state.lang === "en" ? "Home" : "Ana Sayfa"}</button> › <span>${esc(state.lang === "en" ? col.nameEn : col.nameTr)}</span>`, false);
      window.scrollTo({ top: 0 });
      return;
    }
    if (h === "#/tum-kategoriler") {
      showOnly("view-list");
      renderListView(t("allCatsBtn") + " (" + (CAT.CATEGORIES.length - 1) + ")", [], `<button type="button" data-route="#/">${state.lang === "en" ? "Home" : "Ana Sayfa"}</button> › <span>${esc(t("allCatsBtn"))}</span>`, true);
      return;
    }
    if (h === "#/tum-oyunlar") {
      showOnly("view-list");
      renderListView(t("allGames") + " (" + CAT.GAMES.length + ")", CAT.GAMES, `<button type="button" data-route="#/">${state.lang === "en" ? "Home" : "Ana Sayfa"}</button> › <span>${esc(t("allGames"))}</span>`, false);
      return;
    }
    if (h === "#/favorilerim") {
      showOnly("view-list");
      renderListView(t("navFavs"), CAT.GAMES.filter(g => state.favorites.includes(g.id)), `<button type="button" data-route="#/">${state.lang === "en" ? "Home" : "Ana Sayfa"}</button> › <span>${esc(t("navFavs"))}</span>`, false);
      return;
    }
    if (h === "#/son-oynananlar") {
      showOnly("view-list");
      renderListView(t("recentLabel").replace("›", ""), state.recent.map(id => CAT.getGame(id)).filter(Boolean), `<button type="button" data-route="#/">${state.lang === "en" ? "Home" : "Ana Sayfa"}</button> › <span>${esc(t("recentLabel").replace("›", ""))}</span>`, false);
      return;
    }

    document.querySelector('[data-cat-slug="ana-sayfa"]')?.classList.add("is-active");
    showOnly("view-home");
    renderHome(false);
  }

  function renderBadges() {
    const bg = document.getElementById("badge-grid");
    if (!bg) return;
    bg.innerHTML = BADGES.map(b => {
      const unlocked = state.badges.includes(b.id);
      return `<div class="badge-chip ${unlocked ? "is-unlocked" : ""}" title="${esc(state.lang === "en" ? b.descEn : b.descTr)}">
        <span class="b-ico">${b.ico}</span>
        <span>${esc(state.lang === "en" ? b.en : b.tr)}</span>
      </div>`;
    }).join("");
  }

  function refreshHeader() {
    const lv = 1 + Math.floor(state.xp / 250);
    const pct = Math.min(100, Math.round(((state.xp % 250) / 250) * 100));
    document.getElementById("fav-count").textContent = String(state.favorites.length);
    document.getElementById("hdr-xp").textContent = state.xp + " XP";
    document.getElementById("prof-lv").textContent = "LV " + lv;
    document.getElementById("prof-xp").textContent = state.xp + " XP";
    document.getElementById("prof-plays").textContent = state.totalPlays + (state.lang === "en" ? " plays" : " oyun");
    const ps = document.getElementById("prof-streak");
    if (ps) ps.textContent = "🔥 " + (state.streak || 1) + (state.lang === "en" ? "d" : " gün");
    const fill = document.getElementById("xp-progress-fill");
    if (fill) fill.style.width = pct + "%";
    document.body.classList.toggle("hide-stats", Boolean(state.hideStats));
    renderBadges();
  }

  function applyLang(lang) {
    state.lang = lang === "en" ? "en" : "tr";
    save();
    document.documentElement.lang = state.lang;
    document.title = t("pageTitle");
    document.getElementById("tagline-text").textContent = t("tagline");
    document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph"))); });
    document.querySelectorAll(".lang-btn").forEach(b => b.classList.toggle("is-active", b.getAttribute("data-lang") === state.lang));
    document.getElementById("updated-at").textContent = state.lang === "en" ? CFG.updatedAtEn : CFG.updatedAtTr;
    refreshMetaLabels();
    document.getElementById("partner-note").textContent = state.lang === "en"
      ? "Multi-Provider Feed Ready: Paste an approved GameDistribution, GameMonetize, or GamePix JSON URL below (or configure externalFeeds in config.js)."
      : "Çoklu Yayıncı Kataloğu Hazır: Onaylı GameDistribution, GameMonetize veya GamePix JSON adresini aşağıdan test edebilir ya da config.js → externalFeeds alanına kalıcı ekleyebilirsiniz.";
    renderNav();
    refreshHeader();
    route();
  }

  // Türkçe akıllı anlık arama & klavye gezintisi
  const searchInput = document.getElementById("search-input");
  const searchDialog = document.getElementById("search-dialog");
  let sdIdx = -1;

  function expandTerms(rawNorm) {
    const tokens = rawNorm.split(/\s+/).filter(Boolean);
    const expanded = new Set(tokens);
    tokens.forEach(tok => {
      if (SEARCH_SYNONYMS[tok]) SEARCH_SYNONYMS[tok].forEach(w => expanded.add(w));
      Object.keys(SEARCH_SYNONYMS).forEach(k => {
        if (k.startsWith(tok) && tok.length >= 3) SEARCH_SYNONYMS[k].forEach(w => expanded.add(w));
      });
    });
    return Array.from(expanded);
  }

  function updateSearch() {
    const q = trNorm(searchInput.value);
    sdIdx = -1;
    if (!q) { searchDialog.hidden = true; return; }
    const terms = expandTerms(q);
    const mCats = CAT.CATEGORIES.filter(c => !c.isHome && (trNorm(catName(c)).includes(q) || c.slug.includes(q))).slice(0, 6);
    const scored = [];
    for (let i = 0; i < CAT.GAMES.length; i++) {
      const g = CAT.GAMES[i];
      const hay = trNorm(g.title + " " + (g.tags || "") + " " + g.categories.join(" ") + " " + (state.lang === "en" ? g.descEn : g.descTr));
      const tNorm = trNorm(g.title);
      let score = 0;
      if (tNorm.includes(q)) score += 10;
      else if (terms.some(w => tNorm.includes(w))) score += 6;
      else if (terms.some(w => hay.includes(w))) score += 2;
      if (score > 0) scored.push({ g: g, s: score + (g.isBuiltin ? 1 : 0) });
    }
    scored.sort((a, b) => b.s - a.s || gameStats(b.g).plays - gameStats(a.g).plays);
    const mGames = scored.slice(0, 12).map(x => x.g);

    searchDialog.innerHTML =
      (mCats.length ? `<div class="sd-head">${state.lang === "en" ? "CATEGORIES" : "KATEGORİLER"}</div><div class="sd-cats">${mCats.map(c => `<button type="button" class="sd-cat-pill" data-route="#/kategori/${esc(c.slug)}">${iconHtml(c.slug, c.icon)} ${esc(catName(c))}</button>`).join("")}</div>` : "") +
      `<div class="sd-head">${state.lang === "en" ? "GAMES" : "OYUNLAR"} (${scored.length > 12 ? "12 / " + scored.length : mGames.length})</div>` +
      (mGames.length ? `<div class="sd-games">${mGames.map(g => `<button type="button" class="sd-game" data-open-game="${esc(g.slug)}"><img src="${esc(safeUrl(g.thumbSquare))}" alt="${esc(g.title)}" loading="lazy"><div><strong>${esc(g.title)}</strong><span>${esc(catName(CAT.getCategory(g.primaryCategory)))} · 👍 ${gameStats(g).pct}%</span></div></button>`).join("")}</div>` : `<p style="font-size:0.84rem;color:var(--muted);margin:6px 0;">${state.lang === "en" ? "No results found." : "Eşleşen oyun bulunamadı."}</p>`);
    searchDialog.hidden = false;
    bindGameButtons(searchDialog);
  }

  searchInput.addEventListener("input", updateSearch);
  searchInput.addEventListener("focus", updateSearch);
  searchInput.addEventListener("keydown", function (e) {
    const items = Array.from(searchDialog.querySelectorAll(".sd-game, .sd-cat-pill"));
    if (!items.length || searchDialog.hidden) {
      if (e.key === "Escape") { searchDialog.hidden = true; }
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      sdIdx = (sdIdx + 1) % items.length;
      items.forEach((it, idx) => it.classList.toggle("is-kb", idx === sdIdx));
      items[sdIdx].scrollIntoView({ block: "nearest" });
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      sdIdx = (sdIdx - 1 + items.length) % items.length;
      items.forEach((it, idx) => it.classList.toggle("is-kb", idx === sdIdx));
      items[sdIdx].scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter" && sdIdx >= 0) {
      e.preventDefault();
      items[sdIdx].click();
    } else if (e.key === "Escape") {
      searchDialog.hidden = true;
    }
  });
  document.getElementById("search-go").addEventListener("click", updateSearch);
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".cat-bar")) { searchDialog.hidden = true; document.getElementById("more-menu").hidden = true; }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      const pmEl = document.getElementById("profile-modal");
      if (pmEl && !pmEl.hidden) { pmEl.hidden = true; return; }
      if (document.body.classList.contains("cinema-mode")) {
        document.body.classList.remove("cinema-mode");
        document.getElementById("play-cinema-btn")?.classList.remove("is-on");
      }
    }
    if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement && document.activeElement.tagName) || "")) {
      e.preventDefault();
      searchInput.focus();
    }
  });

  // Top & UI bindings
  document.getElementById("theme-btn")?.addEventListener("click", () => applyTheme(state.theme === "dark" ? "light" : "dark"));
  document.getElementById("more-btn").addEventListener("click", function (e) {
    e.stopPropagation();
    const mm = document.getElementById("more-menu");
    mm.hidden = !mm.hidden;
    e.currentTarget.setAttribute("aria-expanded", String(!mm.hidden));
  });
  document.getElementById("all-cats-btn").addEventListener("click", () => navigate("#/tum-kategoriler"));
  document.getElementById("fav-nav-btn").addEventListener("click", () => navigate("#/favorilerim"));
  document.getElementById("recent-btn").addEventListener("click", () => navigate("#/son-oynananlar"));
  document.getElementById("random-btn").addEventListener("click", function () {
    const g = CAT.GAMES[Math.floor(Math.random() * CAT.GAMES.length)];
    navigate("#/oyun/" + g.slug);
  });
  document.getElementById("top-btn").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.querySelectorAll(".lang-btn").forEach(b => b.addEventListener("click", () => applyLang(b.getAttribute("data-lang"))));
  document.querySelectorAll("[data-toggle-stats]").forEach(b => b.addEventListener("click", function () { state.hideStats = !state.hideStats; save(); refreshHeader(); }));
  document.querySelectorAll("[data-sort]").forEach(b => b.addEventListener("click", function () {
    activeListSort = b.getAttribute("data-sort");
    document.querySelectorAll("[data-sort]").forEach(x => x.classList.toggle("is-active", x === b));
    renderListView(document.getElementById("list-title").textContent, lastListGames, document.getElementById("list-breadcrumbs").innerHTML, false);
  }));
  document.querySelectorAll("[data-filter]").forEach(b => b.addEventListener("click", function () {
    activeFilter = b.getAttribute("data-filter");
    document.querySelectorAll("[data-filter]").forEach(x => x.classList.toggle("is-active", x === b));
    renderListView(document.getElementById("list-title").textContent, lastListGames, document.getElementById("list-breadcrumbs").innerHTML, false);
  }));
  bindGameButtons(document);

  // Play action buttons
  document.getElementById("play-fav-btn").addEventListener("click", function () {
    if (!currentGame) return;
    if (state.favorites.includes(currentGame.id)) state.favorites = state.favorites.filter(x => x !== currentGame.id);
    else state.favorites.push(currentGame.id);
    save(); checkBadges(currentGame); updateFavButton(); refreshHeader();
  });
  document.getElementById("play-sound-btn").addEventListener("click", function (e) {
    const next = !ENG.AudioFX.isEnabled();
    ENG.AudioFX.setEnabled(next);
    e.currentTarget.textContent = next ? "🔊" : "🔇";
  });
  document.getElementById("play-pause-btn").addEventListener("click", function (e) {
    if (!currentCtrl) return;
    isPaused = !isPaused;
    if (isPaused) currentCtrl.pause(); else currentCtrl.resume();
    e.currentTarget.textContent = isPaused ? "▶" : "⏸";
  });
  document.getElementById("play-restart-btn").addEventListener("click", function () {
    if (currentCtrl) { document.getElementById("game-over-overlay").hidden = true; currentCtrl.restart(); }
  });
  document.getElementById("go-retry-btn").addEventListener("click", function () {
    if (currentCtrl) { document.getElementById("game-over-overlay").hidden = true; currentCtrl.restart(); }
  });
  document.getElementById("play-cinema-btn")?.addEventListener("click", function (e) {
    const on = document.body.classList.toggle("cinema-mode");
    e.currentTarget.classList.toggle("is-on", on);
  });
  document.getElementById("play-fs-btn").addEventListener("click", function () {
    const frame = document.getElementById("player-frame");
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else if (frame.requestFullscreen) frame.requestFullscreen().catch(() => {});
  });
  document.getElementById("play-share-btn").addEventListener("click", function (e) {
    const url = window.location.href;
    if (navigator.clipboard) navigator.clipboard.writeText(url).catch(() => {});
    showToast(state.lang === "en" ? "Game link copied!" : "Oyun bağlantısı kopyalandı!", "🔗");
    e.currentTarget.textContent = "✓"; setTimeout(() => { e.currentTarget.textContent = "🔗"; }, 1200);
  });
  document.querySelectorAll("#react-btns .react-btn").forEach(b => b.addEventListener("click", function () {
    if (!currentGame) return;
    state.votes[currentGame.id] = Number(b.getAttribute("data-r"));
    save(); checkBadges(currentGame); if (window.GLG_V5) window.GLG_V5.recordVoteQuest(); ENG.AudioFX.click(); updateVoteButtons();
  }));
  document.querySelectorAll("[data-tk]").forEach(b => {
    const k = b.getAttribute("data-tk");
    b.addEventListener("pointerdown", e => { e.preventDefault(); if (currentCtrl && currentCtrl.setKey) currentCtrl.setKey(k, true); });
    b.addEventListener("pointerup", () => { if (currentCtrl && currentCtrl.setKey) currentCtrl.setKey(k, false); });
    b.addEventListener("pointerleave", () => { if (currentCtrl && currentCtrl.setKey) currentCtrl.setKey(k, false); });
  });
  document.getElementById("touch-fire").addEventListener("pointerdown", e => { e.preventDefault(); if (currentCtrl && currentCtrl.fire) currentCtrl.fire(); });

  // Profile & Partner API modal
  const pm = document.getElementById("profile-modal");
  const openProf = () => { document.getElementById("nick-input").value = state.nick; renderBadges(); pm.hidden = false; };
  document.getElementById("profile-btn").addEventListener("click", openProf);
  document.getElementById("footer-profile-btn").addEventListener("click", openProf);
  document.getElementById("feed-info-btn").addEventListener("click", openProf);
  document.getElementById("close-profile-btn").addEventListener("click", () => { pm.hidden = true; });
  pm.addEventListener("click", e => { if (e.target === pm) pm.hidden = true; });
  document.getElementById("save-nick-btn").addEventListener("click", function () {
    const v = document.getElementById("nick-input").value.trim();
    if (v) { state.nick = v; save(); document.getElementById("wallet-msg").textContent = state.lang === "en" ? "Profile name saved." : "Oyuncu adı kaydedildi."; }
  });
  document.getElementById("wallet-btn").addEventListener("click", async function () {
    const msg = document.getElementById("wallet-msg");
    if (!window.ethereum || typeof window.ethereum.request !== "function") {
      msg.textContent = state.lang === "en" ? "No Web3 wallet extension detected — guest mode active." : "Tarayıcıda MetaMask/Rabby algılanmadı — misafir modunda tüm oyunları oynayabilirsiniz.";
      return;
    }
    try {
      const accs = await window.ethereum.request({ method: "eth_requestAccounts" });
      if (accs && accs[0]) { state.wallet = accs[0]; save(); msg.textContent = (state.lang === "en" ? "Connected: " : "Bağlandı: ") + accs[0]; }
    } catch (_e) {}
  });

  // Footer mode & multi-provider feed loader
  const host = window.location.hostname.toLowerCase();
  document.getElementById("footer-mode").textContent = host.includes("ipfs") ? "IPFS · GATEWAY" : host.endsWith(".web3") ? "WEB3 · POLYGON" : "HTTPS · EDGE (" + host + ")";

  let gmNextPage = Number(CFG.gmNextPageStart || 4);
  function refreshMetaLabels() {
    document.getElementById("version-tag").textContent = `${CFG.version || "v5.0.0"} · ${fmtNum(CAT.GAMES.length)} ${state.lang === "en" ? "HTML5 Games" : "HTML5 Oyun"}`;
  }
  function safeSoftRefresh() {
    refreshMetaLabels();
    if (window.GLG_V5) window.GLG_V5.refreshTicker();
    if (!document.getElementById("view-home").hidden) renderHome(true);
    else if (!document.getElementById("view-list").hidden) route();
  }

  const FEED_KEY = "glg_play_custom_feed_v21";
  const feedInput = document.getElementById("custom-feed-input");
  const feedMsg = document.getElementById("feed-status-msg");

  async function fetchFeedSource(srcUrl, providerHint, silent) {
    if (!srcUrl || (!/^https:\/\//i.test(srcUrl) && !srcUrl.startsWith("./"))) {
      if (!silent && feedMsg) feedMsg.textContent = state.lang === "en" ? "Enter a valid https:// or ./ JSON URL." : "Geçerli bir https:// veya ./ JSON adresi girin.";
      return 0;
    }
    try {
      const res = await fetch(srcUrl, { cache: srcUrl.startsWith("./") ? "default" : "no-store" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      const added = CAT.registerExternalGames(data, providerHint);
      if (!silent && feedMsg) {
        feedMsg.textContent = added > 0
          ? (state.lang === "en" ? `Loaded ${added} games! Total: ${CAT.GAMES.length}` : `${added} yeni oyun eklendi! Toplam: ${CAT.GAMES.length}`)
          : (state.lang === "en" ? "Feed parsed, 0 new unique games found." : "Akış okundu; eklenecek yeni oyun bulunamadı.");
      }
      return added;
    } catch (err) {
      if (!silent && feedMsg) feedMsg.textContent = (state.lang === "en" ? "Could not load feed (CORS or network): " : "Akış yüklenemedi (CORS veya ağ): ") + String(err.message || err);
      return 0;
    }
  }

  async function maybeLoadExternalFeeds() {
    if (Array.isArray(CFG.externalFeeds)) {
      for (const entry of CFG.externalFeeds) {
        if (!entry) continue;
        const u = typeof entry === "string" ? entry : entry.url;
        const p = typeof entry === "object" ? entry.provider : "";
        const added = await fetchFeedSource(u, p, true);
        if (added > 0) safeSoftRefresh();
      }
    }
    if (CFG.externalFeedUrl) {
      const a = await fetchFeedSource(CFG.externalFeedUrl, "", true);
      if (a > 0) safeSoftRefresh();
    }
    try {
      const savedFeed = window.localStorage.getItem(FEED_KEY);
      if (savedFeed && feedInput) {
        feedInput.value = savedFeed;
        const b = await fetchFeedSource(savedFeed, "", true);
        if (b > 0) safeSoftRefresh();
      }
    } catch (_e) {}
  }

  document.getElementById("load-feed-btn")?.addEventListener("click", async function () {
    const u = (feedInput.value || "").trim();
    if (!u) return;
    if (feedMsg) feedMsg.textContent = state.lang === "en" ? "Loading feed..." : "Katalog yükleniyor...";
    const added = await fetchFeedSource(u, "", false);
    if (added > 0) {
      try { window.localStorage.setItem(FEED_KEY, u); } catch (_e) {}
      applyLang(state.lang);
    }
  });
  document.getElementById("clear-feed-btn")?.addEventListener("click", function () {
    try { window.localStorage.removeItem(FEED_KEY); } catch (_e) {}
    if (feedInput) feedInput.value = "";
    if (feedMsg) feedMsg.textContent = state.lang === "en" ? "Saved feed cleared. Reload page to reset list." : "Kayıtlı adres silindi; listeyi sıfırlamak için sayfayı yenileyin.";
  });

  // PWA Service Worker & Install Prompt
  let deferredInstall = null;
  const installBtn = document.getElementById("pwa-install-btn");
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferredInstall = e;
    if (installBtn) installBtn.hidden = false;
  });
  installBtn?.addEventListener("click", async function () {
    if (!deferredInstall) return;
    deferredInstall.prompt();
    try { await deferredInstall.userChoice; } catch (_e) {}
    deferredInstall = null;
    installBtn.hidden = true;
  });
  if ("serviceWorker" in navigator && (window.location.protocol === "https:" || host === "localhost" || host === "127.0.0.1")) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js").catch(function () {});
    });
  }

  // URL ?q= destekle (Google SearchAction uyumlu)
  try {
    const sp = new URLSearchParams(window.location.search);
    const initQ = sp.get("q");
    if (initQ) {
      searchInput.value = initQ;
      setTimeout(updateSearch, 500);
    }
  } catch (_e) {}

  window.addEventListener("hashchange", route);
  applyTheme(state.theme);
  initDailyStreak();
  applyLang(state.lang);
  renderRecent();
  maybeLoadExternalFeeds();
})();
