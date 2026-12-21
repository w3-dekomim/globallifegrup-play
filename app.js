// Global Life Play — KralOyun Tarzı Portal Yönlendirici, Arama, Oylama & Web3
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
      navFavs: "Favoriler", moreBtn: "Daha ⌄", searchPh: "Oyun ara...", allCatsBtn: "Tüm Kategoriler",
      recentLabel: "Son Oynananlar ›", legendsTitle: "Efsaneler Köşesi", legendsSub: "Çocukluğa Dönüş",
      seeAll: "Tümünü Gör →", secRec: "Önerilen Oyunlar", secPop: "En Popüler Oyunlar",
      secNew: "Yeni Oyunlar", secKids: "Çocuk & Yaratıcı Oyunlar", statsBtn: "İstatistikler",
      sideTop: "Çok Oynanan, Çok Sevilen", sideLogic: "Zeka & Kelime", sideTwo: "İki Kişilik",
      faqTitle: "Sıkça Sorulan Sorular", sortPop: "En çok oynanan", sortNew: "En yeni",
      sortRated: "En yüksek puanlı", playAgain: "Tekrar Oyna ▶", ctrlHeading: "🎮 Kontroller",
      quickRelated: "⚡ Hızlı Oyun Geçişi", adFreeNote: "Reklamsız ve kurulumsuz çalışır.",
      ratePrompt: "Bu oyunu oyla:", r0: "Sıkıcı", r1: "Fena değil", r2: "Harika!", r3: "Mükemmel!",
      relatedTitle: "Benzer Oyunlar", aboutGame: "Bu oyun hakkında", randomBtn: "RASTGELE OYUN",
      topBtn: "YUKARI ÇIK", footerDesc: "Kısa molalar için reklamsız, kurulumsuz ücretsiz Web3 oyun portalı.",
      fPop: "POPÜLER", fCats: "KATEGORİLER", fUser: "OYUNCU", fWeb3: "PLATFORM",
      allGames: "Tüm Oyunlar", profileMenu: "Profil & Skorlar", partnerFeed: "Yayıncı API (JSON)",
      saveBtn: "Kaydet", walletConnect: "Web3 Cüzdan Bağla (Opsiyonel)", featuredBadge: "★ Öne Çıkan Oyun",
      playNow: "Oyna ▶", playsWord: "x oynandı", gameOver: "OYUN BİTTİ", paused: "DURAKLATILDI",
      scoreWord: "Skorun: ", xpWord: " | Kazanılan XP: +",
      loadFeedBtn: "Katalog Bağla", clearFeedBtn: "Temizle"
    },
    en: {
      pageTitle: "GLOBAL LIFE PLAY — Play Free Online Games",
      tagline: "PLAY FREE ONLINE GAMES",
      navFavs: "Favorites", moreBtn: "More ⌄", searchPh: "Search games...", allCatsBtn: "All Categories",
      recentLabel: "Recently Played ›", legendsTitle: "Legends Corner", legendsSub: "Classic Throwbacks",
      seeAll: "See All →", secRec: "Featured Picks", secPop: "Most Popular",
      secNew: "New Games", secKids: "Kids & Creative", statsBtn: "Stats",
      sideTop: "Top Played & Loved", sideLogic: "Logic & Words", sideTwo: "2 Player",
      faqTitle: "Frequently Asked Questions", sortPop: "Most played", sortNew: "Newest",
      sortRated: "Highest rated", playAgain: "Play Again ▶", ctrlHeading: "🎮 Controls",
      quickRelated: "⚡ Quick Switch", adFreeNote: "Ad-free and zero download.",
      ratePrompt: "Rate this game:", r0: "Boring", r1: "Okay", r2: "Great!", r3: "Awesome!",
      relatedTitle: "Related Games", aboutGame: "About this game", randomBtn: "RANDOM GAME",
      topBtn: "BACK TO TOP", footerDesc: "Ad-free, no-install decentralized Web3 browser gaming portal.",
      fPop: "POPULAR", fCats: "CATEGORIES", fUser: "PLAYER", fWeb3: "PLATFORM",
      allGames: "All Games", profileMenu: "Profile & Scores", partnerFeed: "Publisher API (JSON)",
      saveBtn: "Save", walletConnect: "Connect Web3 Wallet (Optional)", featuredBadge: "★ Featured Game",
      playNow: "Play ▶", playsWord: " plays", gameOver: "GAME OVER", paused: "PAUSED",
      scoreWord: "Score: ", xpWord: " | XP Earned: +",
      loadFeedBtn: "Connect Feed", clearFeedBtn: "Clear"
    }
  };

  let state = {
    lang: "tr", nick: "Oyuncu-01", xp: 0, totalPlays: 0, hideStats: false,
    favorites: [], recent: [], bests: {}, plays: {}, votes: {}, wallet: ""
  };
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) state = Object.assign(state, JSON.parse(raw));
  } catch (_e) {}
  function save() { try { window.localStorage.setItem(KEY, JSON.stringify(state)); } catch (_e) {} }
  function t(k) { return (I18N[state.lang] && I18N[state.lang][k]) || I18N.tr[k] || k; }
  function catName(c) { return !c ? "" : (state.lang === "en" ? c.nameEn : c.nameTr); }

  function gameStats(g) {
    const extraP = state.plays[g.id] || 0;
    const uv = state.votes[g.id];
    const likes = g.baseLikes + (uv !== undefined && uv >= 2 ? 1 : 0);
    const dis = g.baseDislikes + (uv !== undefined && uv <= 1 ? 1 : 0);
    const pct = Math.round(((likes / Math.max(1, likes + dis)) * 1000)) / 10;
    return { plays: g.basePlays + extraP, pct: pct, votes: likes + dis };
  }
  function fmtNum(n) { return n.toLocaleString(state.lang === "en" ? "en-US" : "tr-TR"); }
  function rateClass(pct) { return pct >= 70 ? "rate-high" : pct >= 55 ? "rate-mid" : "rate-low"; }

  function cardHtml(g, labelOverride) {
    const st = gameStats(g);
    const isFav = state.favorites.includes(g.id);
    const lbl = labelOverride || catName(CAT.getCategory(g.primaryCategory));
    const fb = (g.fallbackThumb || "").replace(/"/g, "&quot;");
    const errAttr = g.isExternal && fb ? ` onerror="this.onerror=null;this.src='${fb}'"` : "";
    return `<button type="button" class="game-card" data-open-game="${g.slug}">
      <div class="gc-thumb">
        <img src="${g.thumbSquare}" alt="${g.title}" loading="lazy"${errAttr}>
        ${isFav ? `<span class="gc-fav-dot">❤️</span>` : ""}
      </div>
      <h3 class="gc-title">${g.title}</h3>
      <div class="gc-meta">
        <span class="gc-cat">${lbl}</span>
        <span class="rate-badge ${rateClass(st.pct)}">👍 ${st.pct}%</span>
      </div>
    </button>`;
  }

  function rankHtml(g, idx, showRank) {
    const st = gameStats(g);
    return `<button type="button" class="rank-item" data-open-game="${g.slug}">
      <span class="rank-num">${showRank ? "#" + (idx + 1) : "▶"}</span>
      <img src="${g.thumbSquare}" alt="${g.title}" loading="lazy">
      <div>
        <strong>${g.title}</strong>
        <div class="ri-sub">
          <span>${fmtNum(st.plays)}${t("playsWord")}</span>
          <span class="rate-badge ${rateClass(st.pct)}">👍 ${Math.round(st.pct)}%</span>
        </div>
      </div>
    </button>`;
  }

  function bindGameButtons(root) {
    root.querySelectorAll("[data-open-game]").forEach(function (el) {
      el.addEventListener("click", function () { navigate("#/oyun/" + el.getAttribute("data-open-game")); });
    });
    root.querySelectorAll("[data-route]").forEach(function (el) {
      el.addEventListener("click", function () { navigate(el.getAttribute("data-route")); });
    });
  }

  function renderNav() {
    const scroll = document.getElementById("cat-scroll");
    const moreGrid = document.getElementById("more-grid");
    const navCats = CAT.CATEGORIES.filter(c => c.nav);
    const moreCats = CAT.CATEGORIES.filter(c => !c.nav);
    scroll.innerHTML = navCats.map(c => `<button type="button" class="cat-item" data-cat-slug="${c.slug}"><span class="ci">${c.icon}</span><span>${catName(c)}</span></button>`).join("");
    moreGrid.innerHTML = moreCats.map(c => `<button type="button" class="more-link" data-cat-slug="${c.slug}"><span>${c.icon}</span><span>${catName(c)}</span></button>`).join("");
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
    if (!items.length) {
      const defaults = CAT.GAMES.slice(0, 4);
      wrap.innerHTML = defaults.map(g => `<button type="button" class="recent-mini" data-open-game="${g.slug}" title="${g.title}"><img src="${g.thumbSquare}" alt="${g.title}"></button>`).join("");
    } else {
      wrap.innerHTML = items.map(g => `<button type="button" class="recent-mini" data-open-game="${g.slug}" title="${g.title}"><img src="${g.thumbSquare}" alt="${g.title}"></button>`).join("");
    }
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

  let heroIdx = 0, heroTimer = null;
  function renderHero() {
    const box = document.getElementById("hero-carousel");
    const extSlides = CAT.GAMES.filter(g => g.featured && g.isExternal).slice(0, 5);
    const locSlides = CAT.GAMES.filter(g => g.featured && !g.isExternal).slice(0, extSlides.length ? 2 : 5);
    const slides = extSlides.concat(locSlides);
    if (heroIdx >= slides.length) heroIdx = 0;
    box.innerHTML = slides.map((g, i) => `
      <div class="hero-slide ${i === heroIdx ? "is-active" : ""}" data-open-game="${g.slug}">
        <img src="${g.thumbHero}" alt="${g.title}">
        <span class="hero-badge">${t("featuredBadge")}</span>
        <div class="hero-caption">
          <div>
            <h2>${g.title}</h2>
            <p>${state.lang === "en" ? g.descEn : g.descTr}</p>
          </div>
          <button type="button" class="hero-play-btn">${t("playNow")}</button>
        </div>
      </div>`).join("") +
      `<button type="button" class="hc-arrow hc-prev" aria-label="Önceki">‹</button>
       <button type="button" class="hc-arrow hc-next" aria-label="Sonraki">›</button>
       <div class="hc-dots">${slides.map((_, i) => `<button type="button" class="hc-dot ${i === heroIdx ? "is-active" : ""}" data-hi="${i}"></button>`).join("")}</div>`;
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
    heroTimer = setInterval(function () { if (!document.getElementById("view-home").hidden) show(heroIdx + 1); }, 5500);
  }

  function renderHome() {
    renderHero();
    const leg = CAT.GAMES.filter(g => g.collections.includes("legends")).slice(0, 4);
    const lg = document.getElementById("legends-grid");
    lg.innerHTML = leg.map(g => `<button type="button" class="legend-tile" data-open-game="${g.slug}"><img src="${g.thumbWide}" alt="${g.title}"><span>${g.title}</span></button>`).join("");
    bindGameButtons(lg);

    const fill = function (elId, list, label) {
      const el = document.getElementById(elId);
      el.innerHTML = list.map(g => cardHtml(g, label)).join("");
      bindGameButtons(el);
    };
    fill("grid-rec", extFirst(CAT.GAMES.filter(g => g.collections.includes("recommended"))).slice(0, 8), t("secRec"));
    fill("grid-pop", extFirst(CAT.GAMES).slice(0, 8), t("secPop"));
    fill("grid-new", extFirst(CAT.GAMES.filter(g => g.collections.includes("new"))).slice(0, 8), t("secNew"));
    fill("grid-kids", extFirst(CAT.GAMES.filter(g => g.categories.includes("cocuk") || g.categories.includes("cozy") || g.categories.includes("boyama"))).slice(0, 12), catName(CAT.getCategory("cocuk")));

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
      const games = extFirst(CAT.GAMES.filter(g => g.categories.includes(col.slug))).slice(0, 5);
      return `<div class="panel-card">
        <div class="panel-head-bar ${col.cls}"><h3>${col.icon} ${catName(cat)}</h3></div>
        <div class="compact-col-list">${games.map(g => `<button type="button" class="compact-row" data-open-game="${g.slug}"><img src="${g.thumbSquare}" alt="${g.title}"><span>${g.title}</span></button>`).join("")}</div>
        <div class="panel-foot"><button type="button" class="see-all-btn" data-route="#/kategori/${col.slug}">${t("seeAll")}</button></div>
      </div>`;
    }).join("");
    bindGameButtons(c5);

    const faqs = state.lang === "en" ? [
      ["Are all games free and ad-free?", "Yes! All 20 built-in games run at 60 FPS with zero ads, zero downloads, and full IPFS compatibility."],
      ["Can I play two-player games on one keyboard?", "Yes! Fire & Ice (WASD + Arrows), Turbo Air Hockey, and Four-in-a-Row support two players on one device."],
      ["Are my favorites and scores saved?", "Yes, your favorites, recently played strip, XP, ratings, and high scores persist locally in your browser."],
      ["Can partner HTML5 catalogs (GameDistribution) be added?", "Yes! Once you have an approved partner account, add its JSON file path to externalFeedUrl in config.js."]
    ] : [
      ["Tüm oyunlar ücretsiz ve reklamsız mı?", "Evet! Yerleşik 20 özgün oyunun tamamı sıfır reklam, sıfır indirme ve tam IPFS uyumluluğuyla tarayıcıda anında açılır."],
      ["İki kişilik oyunları aynı bilgisayarda oynayabilir miyim?", "Evet! Ateş ve Buz (WASD + Ok Tuşları), Turbo Hava Hokeyi ve Dörtlü Sıra aynı ekranda iki kişiyle oynanır."],
      ["Favorilerim ve skorlarım kaydediliyor mu?", "Evet, giriş yapmanıza gerek olmadan Son Oynananlar, Favorilerim, oylamalar, XP ve rekorlarınız tarayıcınızda saklanır."],
      ["İleride GameDistribution gibi yasal yayıncı oyunları eklenir mi?", "Evet! Altyapı hazır. Resmi yayıncı onayınızdan sonra config.js içindeki externalFeedUrl alanına JSON beslemenizi yazmanız yeterlidir."]
    ];
    const fq = document.getElementById("faq-list");
    fq.innerHTML = faqs.map((f, i) => `<div class="faq-item"><button type="button" class="faq-q" aria-expanded="${i === 0}">${f[0]}<span>▾</span></button><div class="faq-a" ${i === 0 ? "" : "hidden"}>${f[1]}</div></div>`).join("");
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
  let lastListGames = [];
  let activePage = 1;
  const PAGE_SIZE = Math.max(12, Number(CFG.pageSize || 24));
  function renderListView(title, games, crumbs, showDirs, keepPage) {
    lastListGames = games;
    if (!keepPage) activePage = 1;
    document.getElementById("list-title").textContent = title;
    document.getElementById("list-breadcrumbs").innerHTML = crumbs;
    bindGameButtons(document.getElementById("list-breadcrumbs"));
    document.getElementById("sort-pills").hidden = Boolean(showDirs);
    document.getElementById("list-grid").hidden = Boolean(showDirs);
    document.getElementById("dir-grid").hidden = !showDirs;
    const pager = document.getElementById("list-pager");

    if (showDirs) {
      if (pager) pager.hidden = true;
      const dg = document.getElementById("dir-grid");
      dg.innerHTML = CAT.CATEGORIES.filter(c => !c.isHome).map(c => {
        const count = CAT.GAMES.filter(g => g.categories.includes(c.slug)).length;
        return `<button type="button" class="dir-tile" data-route="#/kategori/${c.slug}"><span>${c.icon} ${catName(c)}</span><span class="dir-count">${count}</span></button>`;
      }).join("");
      bindGameButtons(dg);
      return;
    }

    const sorted = activeListSort === "newest"
      ? games.slice().sort((a, b) => b.releaseDate.localeCompare(a.releaseDate))
      : activeListSort === "rated"
      ? games.slice().sort((a, b) => gameStats(b).pct - gameStats(a).pct)
      : extFirst(games);
    const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
    activePage = Math.min(Math.max(1, activePage), totalPages);
    const start = (activePage - 1) * PAGE_SIZE;
    const slice = sorted.slice(start, start + PAGE_SIZE);
    const lg = document.getElementById("list-grid");
    lg.innerHTML = slice.length ? slice.map(g => cardHtml(g)).join("") : `<p style="grid-column:1/-1;color:var(--muted);">${state.lang === "en" ? "No games here yet." : "Bu listede henüz oyun yok."}</p>`;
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
    sb.innerHTML = pills.map(p => `<button type="button" class="sub-pill ${p.slug === activeSlug ? "is-active" : ""}" data-route="#/kategori/${p.slug}">${p.icon} ${catName(p)}</button>`).join("");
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
    document.getElementById("game-over-overlay").hidden = true;
    document.getElementById("play-pause-btn").textContent = "⏸";
  }

  function openGame(slug) {
    const g = CAT.getGame(slug);
    if (!g) { navigate("#/"); return; }
    stopCurrentGame();
    currentGame = g;

    // Record play & recent
    state.totalPlays += 1;
    state.plays[g.id] = (state.plays[g.id] || 0) + 1;
    state.recent = [g.id].concat(state.recent.filter(x => x !== g.id)).slice(0, 12);
    save();
    renderRecent();
    refreshHeader();

    const pCat = CAT.getCategory(g.primaryCategory);
    const st = gameStats(g);
    document.getElementById("play-breadcrumbs").innerHTML = `<button type="button" data-route="#/">${state.lang === "en" ? "Games" : "Oyunlar"}</button> › <button type="button" data-route="#/kategori/${g.primaryCategory}">${catName(pCat)}</button> › <span>${g.title}</span>`;
    bindGameButtons(document.getElementById("play-breadcrumbs"));
    document.getElementById("play-title").textContent = g.title;
    document.getElementById("play-meta").textContent = fmtNum(st.plays) + t("playsWord") + " · " + st.pct + "%";
    document.getElementById("play-controls-text").textContent = state.lang === "en" ? g.controlsEn : g.controlsTr;
    document.getElementById("play-desc").textContent = state.lang === "en" ? g.descEn : g.descTr;
    document.getElementById("play-hud-score").textContent = (state.lang === "en" ? "SCORE: " : "SKOR: ") + "0";
    document.getElementById("play-hud-best").textContent = (state.lang === "en" ? "BEST: " : "REKOR: ") + (state.bests[g.id] || 0);
    updateFavButton();
    updateVoteButtons();

    const rel = CAT.GAMES.filter(x => x.id !== g.id && x.categories.some(c => g.categories.includes(c))).slice(0, 10);
    const rg = document.getElementById("related-grid");
    rg.innerHTML = rel.map(x => cardHtml(x)).join("");
    bindGameButtons(rg);
    const rr = document.getElementById("rail-related");
    rr.innerHTML = rel.slice(0, 3).map((x, i) => rankHtml(x, i, false)).join("");
    bindGameButtons(rr);

    document.getElementById("about-table").innerHTML = [
      [state.lang === "en" ? "Category" : "Kategori", catName(pCat)],
      [state.lang === "en" ? "Engine" : "Motor", g.engine === "iframe" ? (g.provider || "HTML5 Partner") : g.engine === "local-iframe" ? (g.provider || "MIT Open Source") : "HTML5 / Canvas (Sıfır CDN)"],
      [state.lang === "en" ? "Age Rating" : "Yaş Sınırı", g.ageRating || "6+"],
      [state.lang === "en" ? "Updated" : "Güncelleme", g.releaseDate],
      [state.lang === "en" ? "Rating" : "Puan", st.pct + "% (" + fmtNum(st.votes) + ")"],
      [state.lang === "en" ? "High Score" : "En İyi Skorun", String(state.bests[g.id] || 0)]
    ].map(r => `<div class="about-cell"><span>${r[0]}</span><strong>${r[1]}</strong></div>`).join("");

    const pFrame = document.getElementById("player-frame");
    const isEmbed = g.engine === "iframe" || g.engine === "local-iframe";
    pFrame.classList.toggle("is-embed-mode", isEmbed);
    const extBtn = document.getElementById("play-ext-btn");
    if (extBtn) {
      if (g.isExternal && g.embedUrl) { extBtn.href = g.embedUrl; extBtn.hidden = false; }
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
        save(); refreshHeader();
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
      renderListView(cat ? catName(cat) : slug, games, `<button type="button" data-route="#/">${state.lang === "en" ? "Home" : "Ana Sayfa"}</button> › <button type="button" data-route="#/tum-kategoriler">${t("allCatsBtn")}</button> › <span>${catName(cat)}</span>`, false);
      window.scrollTo({ top: 0 });
      return;
    }
    if (h.startsWith("#/koleksiyon/")) {
      const slug = h.replace("#/koleksiyon/", "");
      const key = { onerilen: "recommended", populer: "popular", yeni: "new", efsaneler: "legends", cocuk: "kids" }[slug] || "recommended";
      const col = CAT.COLLECTIONS[key];
      showOnly("view-list");
      const games = key === "popular" ? CAT.GAMES.slice() : CAT.GAMES.filter(g => g.collections.includes(key));
      renderListView(state.lang === "en" ? col.nameEn : col.nameTr, games, `<button type="button" data-route="#/">${state.lang === "en" ? "Home" : "Ana Sayfa"}</button> › <span>${state.lang === "en" ? col.nameEn : col.nameTr}</span>`, false);
      window.scrollTo({ top: 0 });
      return;
    }
    if (h === "#/tum-kategoriler") {
      showOnly("view-list");
      renderListView(t("allCatsBtn") + " (" + (CAT.CATEGORIES.length - 1) + ")", [], `<button type="button" data-route="#/">${state.lang === "en" ? "Home" : "Ana Sayfa"}</button> › <span>${t("allCatsBtn")}</span>`, true);
      return;
    }
    if (h === "#/tum-oyunlar") {
      showOnly("view-list");
      renderListView(t("allGames") + " (" + CAT.GAMES.length + ")", CAT.GAMES, `<button type="button" data-route="#/">${state.lang === "en" ? "Home" : "Ana Sayfa"}</button> › <span>${t("allGames")}</span>`, false);
      return;
    }
    if (h === "#/favorilerim") {
      showOnly("view-list");
      renderListView(t("navFavs"), CAT.GAMES.filter(g => state.favorites.includes(g.id)), `<button type="button" data-route="#/">${state.lang === "en" ? "Home" : "Ana Sayfa"}</button> › <span>${t("navFavs")}</span>`, false);
      return;
    }
    if (h === "#/son-oynananlar") {
      showOnly("view-list");
      renderListView(t("recentLabel").replace("›", ""), state.recent.map(id => CAT.getGame(id)).filter(Boolean), `<button type="button" data-route="#/">${state.lang === "en" ? "Home" : "Ana Sayfa"}</button> › <span>${t("recentLabel").replace("›", "")}</span>`, false);
      return;
    }

    document.querySelector('[data-cat-slug="ana-sayfa"]')?.classList.add("is-active");
    showOnly("view-home");
    renderHome();
  }

  function refreshHeader() {
    document.getElementById("fav-count").textContent = String(state.favorites.length);
    document.getElementById("hdr-xp").textContent = state.xp + " XP";
    document.getElementById("prof-lv").textContent = "LV " + (1 + Math.floor(state.xp / 250));
    document.getElementById("prof-xp").textContent = state.xp + " XP";
    document.getElementById("prof-plays").textContent = state.totalPlays + (state.lang === "en" ? " plays" : " oyun");
    document.body.classList.toggle("hide-stats", Boolean(state.hideStats));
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
    document.getElementById("version-tag").textContent = `${CFG.version || "v2.2.1"} · ${CAT.GAMES.length} ${state.lang === "en" ? "HTML5 Games" : "HTML5 Oyun (Canlı Katalog)"}`;
    document.getElementById("partner-note").textContent = state.lang === "en"
      ? "Multi-Provider Feed Ready: Paste an approved GameDistribution, GameMonetize, or GamePix JSON URL below (or configure externalFeeds in config.js)."
      : "Çoklu Yayıncı Kataloğu Hazır: Onaylı GameDistribution, GameMonetize veya GamePix JSON adresini aşağıdan test edebilir ya da config.js → externalFeeds alanına kalıcı ekleyebilirsiniz.";
    renderNav();
    route();
  }

  // Instant Search Dialog
  const searchInput = document.getElementById("search-input");
  const searchDialog = document.getElementById("search-dialog");
  function updateSearch() {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) { searchDialog.hidden = true; return; }
    const mCats = CAT.CATEGORIES.filter(c => !c.isHome && (catName(c).toLowerCase().includes(q) || c.slug.includes(q))).slice(0, 6);
    const mGames = CAT.GAMES.filter(g => g.title.toLowerCase().includes(q) || g.categories.some(c => c.includes(q))).slice(0, 10);
    searchDialog.innerHTML =
      (mCats.length ? `<div class="sd-head">${state.lang === "en" ? "CATEGORIES" : "KATEGORİLER"}</div><div class="sd-cats">${mCats.map(c => `<button type="button" class="sd-cat-pill" data-route="#/kategori/${c.slug}">${c.icon} ${catName(c)}</button>`).join("")}</div>` : "") +
      `<div class="sd-head">${state.lang === "en" ? "GAMES" : "OYUNLAR"} (${mGames.length})</div>` +
      (mGames.length ? `<div class="sd-games">${mGames.map(g => `<button type="button" class="sd-game" data-open-game="${g.slug}"><img src="${g.thumbSquare}" alt="${g.title}"><div><strong>${g.title}</strong><span>${catName(CAT.getCategory(g.primaryCategory))} · 👍 ${gameStats(g).pct}%</span></div></button>`).join("")}</div>` : `<p style="font-size:0.84rem;color:var(--muted);margin:6px 0;">${state.lang === "en" ? "No results found." : "Eşleşen oyun bulunamadı."}</p>`);
    searchDialog.hidden = false;
    bindGameButtons(searchDialog);
  }
  searchInput.addEventListener("input", updateSearch);
  searchInput.addEventListener("focus", updateSearch);
  document.getElementById("search-go").addEventListener("click", updateSearch);
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".cat-bar")) { searchDialog.hidden = true; document.getElementById("more-menu").hidden = true; }
  });

  // Top & UI bindings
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
  bindGameButtons(document);

  // Play action buttons
  document.getElementById("play-fav-btn").addEventListener("click", function () {
    if (!currentGame) return;
    if (state.favorites.includes(currentGame.id)) state.favorites = state.favorites.filter(x => x !== currentGame.id);
    else state.favorites.push(currentGame.id);
    save(); updateFavButton(); refreshHeader();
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
  document.getElementById("play-fs-btn").addEventListener("click", function () {
    const frame = document.getElementById("player-frame");
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else if (frame.requestFullscreen) frame.requestFullscreen().catch(() => {});
  });
  document.getElementById("play-share-btn").addEventListener("click", function (e) {
    const url = window.location.href;
    if (navigator.clipboard) navigator.clipboard.writeText(url).catch(() => {});
    e.currentTarget.textContent = "✓"; setTimeout(() => { e.currentTarget.textContent = "🔗"; }, 1200);
  });
  document.querySelectorAll("#react-btns .react-btn").forEach(b => b.addEventListener("click", function () {
    if (!currentGame) return;
    state.votes[currentGame.id] = Number(b.getAttribute("data-r"));
    save(); ENG.AudioFX.click(); updateVoteButtons();
  }));
  document.querySelectorAll("[data-tk]").forEach(b => {
    const k = b.getAttribute("data-tk");
    b.addEventListener("pointerdown", e => { e.preventDefault(); if (currentCtrl && currentCtrl.setKey) currentCtrl.setKey(k, true); });
    b.addEventListener("pointerup", () => { if (currentCtrl && currentCtrl.setKey) currentCtrl.setKey(k, false); });
    b.addEventListener("pointerleave", () => { if (currentCtrl && currentCtrl.setKey) currentCtrl.setKey(k, false); });
  });
  document.getElementById("touch-fire").addEventListener("pointerdown", e => { e.preventDefault(); if (currentCtrl && currentCtrl.fire) currentCtrl.fire(); });

  // Profile & Partner API modals
  const pm = document.getElementById("profile-modal");
  const openProf = () => { document.getElementById("nick-input").value = state.nick; pm.hidden = false; };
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

  // Footer mode & multi-provider approved feed loader
  const host = window.location.hostname.toLowerCase();
  document.getElementById("footer-mode").textContent = host.includes("ipfs") ? "IPFS · GATEWAY" : host.endsWith(".web3") ? "WEB3 · POLYGON" : "HTTPS · EDGE (" + host + ")";

  let gmNextPage = Number(CFG.gmNextPageStart || 2);
  const GM_CACHE_KEY = "glg_play_gm_cache_v221";
  const GM_CACHE_TTL = Math.max(1, Number(CFG.gmCacheHours || 6)) * 3600 * 1000;
  function refreshMetaLabels() {
    document.getElementById("version-tag").textContent = `${CFG.version || "v2.2.1"} · ${CAT.GAMES.length} ${state.lang === "en" ? "HTML5 Games" : "HTML5 Oyun (Canlı Katalog)"}`;
  }
  function safeSoftRefresh() {
    refreshMetaLabels();
    if (!document.getElementById("view-home").hidden) renderHome();
    else if (!document.getElementById("view-list").hidden && !document.getElementById("dir-grid").hidden) route();
  }

  const FEED_KEY = "glg_play_custom_feed_v21";
  const feedInput = document.getElementById("custom-feed-input");
  const feedMsg = document.getElementById("feed-status-msg");

  function saveFeedCache(items) {
    try {
      const compact = items.slice(0, 600).map(function (x) {
        return {
          id: x.id, title: x.title, description: (x.description || "").slice(0, 260),
          instructions: (x.instructions || "").slice(0, 180),
          url: x.url || x.embedUrl, thumb: x.thumb || x.thumbnailUrl,
          category: x.category, tags: x.tags, width: x.width, height: x.height
        };
      });
      window.localStorage.setItem(GM_CACHE_KEY, JSON.stringify({ ts: Date.now(), items: compact }));
    } catch (_e) {}
  }

  async function fetchFeedSource(srcUrl, providerHint, silent) {
    if (!srcUrl || (!/^https:\/\//i.test(srcUrl) && !srcUrl.startsWith("./"))) {
      if (!silent && feedMsg) feedMsg.textContent = state.lang === "en" ? "Enter a valid https:// or ./ JSON URL." : "Geçerli bir https:// veya ./ JSON adresi girin.";
      return 0;
    }
    try {
      const res = await fetch(srcUrl, { cache: "no-store" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      const added = CAT.registerExternalGames(data, providerHint);
      if (providerHint === "GameMonetize" && srcUrl.includes("page=1") && Array.isArray(data) && data.length) {
        saveFeedCache(data);
      }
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
    // Önce 6 saatlik localStorage önbelleğine bak (0ms açılış, sıfır 429)
    try {
      const cached = JSON.parse(window.localStorage.getItem(GM_CACHE_KEY) || "null");
      if (cached && Array.isArray(cached.items) && (Date.now() - cached.ts) < GM_CACHE_TTL) {
        const cAdded = CAT.registerExternalGames(cached.items, "GameMonetize");
        if (cAdded > 0) {
          safeSoftRefresh();
          return;
        }
      }
    } catch (_e) {}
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

  window.addEventListener("hashchange", route);
  refreshHeader();
  renderRecent();
  applyLang(state.lang);
  maybeLoadExternalFeeds();
})();
