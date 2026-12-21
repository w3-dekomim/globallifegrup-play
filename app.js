// Global Life Play — Platform Yöneticisi (TR/EN, Skorlar, Başarımlar, Arena, Web3)
(function () {
  "use strict";

  const cfg = window.GLG_PLAY_CONFIG || {};
  const GAMES = window.GLG_GAMES;
  const STORAGE_KEY = "glg_play_state_v1";

  const I18N = {
    tr: {
      pageTitle: "GLOBAL LIFE PLAY — Web3 Arcade & Oyun Platformu",
      navGames: "Oyunlar",
      navLeaderboard: "Skor & Rozetler",
      navWeb3: "Web3 Ağı",
      walletConnect: "Web3 Cüzdan",
      heroBadge: "KURULUMSUZ · 60 FPS · MERKEZİYETSİZ OYUN ARENASI",
      heroTitle: "Tarayıcıda Anında Oyna. Skorunu Zirveye Taşı.",
      heroCopy: "Global Life Play; sıfır indirme, sıfır reklam ve yüksek akıcılıkla çalışan yeni nesil Web3 tarayıcı oyun platformudur. 4 özgün arcade oyununu klavye, fare veya telefon ekranıyla hemen başlat.",
      heroPlayNow: "Neon Drift’i Hemen Oyna",
      heroBrowse: "Tüm Oyunları Gör (4)",
      statGames: "Oynanabilir Oyun",
      statFps: "Canvas & WebAudio",
      statPlays: "Oturum Oyunu",
      playShort: "OYNA ▶",
      catTag: "OYUN KÜTÜPHANESİ",
      catTitle: "Seç, Tıkla ve Saniyeler İçinde Oyna",
      fAll: "Tümü",
      fAction: "Aksiyon",
      fArcade: "Arcade",
      fStrategy: "Strateji",
      searchPh: "Oyun ara...",
      gArcade: "ARCADE",
      gAction: "AKSİYON",
      gStrategy: "STRATEJİ",
      bestLabel: "REKOR:",
      g1Desc: "Siber otoyolda hızlanan lazer engellerden kaç, enerji çekirdeklerini topla ve hız çarpanını katla.",
      g2Desc: "Dalga dalga yaklaşan siber göktaşlarını plazma atışlarıyla parçala, kalkanını koru ve dalga rekoru kır.",
      g3Desc: "Çok katmanlı neon enerji bloklarını hassas açı fiziğiyle parçala, kombo zinciri kur ve seviye atla.",
      g4Desc: "Işık dizilerini saniyeler içinde ezberle, 3×3 siber matriste hatasız tekrarla ve seri XP bonusu kazan.",
      ctrlArrows: "← → / A D / Dokunmatik",
      ctrlShoot: "← → + Boşluk / Otomatik Ateş",
      ctrlPaddle: "Fare / ← → / Dokunmatik",
      ctrlClick: "Tıklama / Dokunmatik / 1–9",
      playNow: "Şimdi Oyna ▶",
      profTag: "OYUNCU PROFİLİ",
      profTitle: "Profil, Skorlar ve Rütbe",
      playerNick: "Oyuncu Adı",
      saveBtn: "Kaydet",
      savedBtn: "Kaydedildi",
      achTag: "BAŞARIMLAR",
      achTitle: "Açılan Rozetler",
      ach1T: "İlk Adım",
      ach1D: "Herhangi bir oyunda ilk skorunu kaydet.",
      ach2T: "Siber Hız",
      ach2D: "Tek oyunda 500+ puana ulaş.",
      ach3T: "Çok Yönlü Oyuncu",
      ach3D: "Platformdaki 4 oyunun tamamını dene.",
      ach4T: "Web3 Kimliği",
      ach4D: "Cüzdan doğrulamasını tamamla veya 1.500 XP'ye ulaş.",
      w3Title: "Merkeziyetsiz ve Kalıcı Oyun Platformu",
      w3Domain: "Süresiz Web3 Adresi",
      w3Chain: "Ağ & Sahip Adresi",
      w3Node: "Aktif Erişim Modu",
      footerTag: "Sıfır Reklam · Sıfır Harici CDN · 60 FPS",
      hudScore: "SKOR",
      hudBest: "REKOR",
      hudLevel: "SEVİYE",
      btnPause: "Duraklat",
      btnResume: "Devam Et",
      btnRestart: "Yeniden",
      btnPlayAgain: "Tekrar Oyna ▶",
      gameOver: "OYUN BİTTİ",
      paused: "DURAKLATILDI",
      scoreMsg: "Skorun: ",
      xpEarned: " | Kazanılan XP: +",
      tipDrift: "Kontroller: ← / → veya A / D (mobilde sürükle veya ok tuşları)",
      tipPulse: "Kontroller: ← / → hareket · Otomatik plazma ateşi + Boşluk hızlandırma",
      tipBreaker: "Kontroller: Fareyi hareket ettir veya ← / → tuşlarını kullan",
      tipMemory: "Kontroller: Yanan kareleri sırasıyla tıkla veya 1–9 tuşlarına bas",
      memWatch: "Diziyi izle...",
      memTurn: "Sıra sende! Diziyi tekrarla.",
      memGreat: "Harika! Yeni seviye hazırlanıyor...",
      walletMissing: "Tarayıcıda Rabby/MetaMask algılanmadı — misafir profilinle tüm oyunları sınırsız oynayabilirsin.",
      walletConnected: "Web3 Cüzdan bağlandı (salt-okunur): "
    },
    en: {
      pageTitle: "GLOBAL LIFE PLAY — Web3 Arcade & Gaming Platform",
      navGames: "Games",
      navLeaderboard: "Scores & Badges",
      navWeb3: "Web3 Network",
      walletConnect: "Web3 Wallet",
      heroBadge: "NO INSTALL · 60 FPS · DECENTRALIZED GAME ARENA",
      heroTitle: "Play Instantly in Browser. Climb the Leaderboard.",
      heroCopy: "Global Life Play is a zero-download, ad-free Web3 browser gaming platform running at silky 60 FPS. Launch 4 original arcade games instantly on keyboard, mouse, or touch.",
      heroPlayNow: "Play Neon Drift Now",
      heroBrowse: "Browse All Games (4)",
      statGames: "Playable Games",
      statFps: "Canvas & WebAudio",
      statPlays: "Session Plays",
      playShort: "PLAY ▶",
      catTag: "GAME LIBRARY",
      catTitle: "Pick, Click & Play in Seconds",
      fAll: "All",
      fAction: "Action",
      fArcade: "Arcade",
      fStrategy: "Strategy",
      searchPh: "Search games...",
      gArcade: "ARCADE",
      gAction: "ACTION",
      gStrategy: "STRATEGY",
      bestLabel: "BEST:",
      g1Desc: "Dodge accelerating laser barriers on a cyber highway, collect energy cores, and rack up high-speed multipliers.",
      g2Desc: "Blast incoming waves of cyber asteroids with plasma cannons, protect your shields, and beat wave records.",
      g3Desc: "Smash multi-layered neon energy bricks with precision paddle angles, chain combos, and advance waves.",
      g4Desc: "Memorize glowing light patterns in seconds, repeat them flawlessly on the 3×3 cyber matrix, and farm streak XP.",
      ctrlArrows: "← → / A D / Touch",
      ctrlShoot: "← → + Space / Auto-Fire",
      ctrlPaddle: "Mouse / ← → / Touch",
      ctrlClick: "Click / Touch / Keys 1–9",
      playNow: "Play Now ▶",
      profTag: "PLAYER PROFILE",
      profTitle: "Profile, High Scores & Rank",
      playerNick: "Player Handle",
      saveBtn: "Save",
      savedBtn: "Saved",
      achTag: "ACHIEVEMENTS",
      achTitle: "Unlocked Badges",
      ach1T: "First Launch",
      ach1D: "Record your very first score in any game.",
      ach2T: "Hyper Velocity",
      ach2D: "Reach 500+ points in a single run.",
      ach3T: "All-Rounder",
      ach3D: "Try all 4 playable games on the platform.",
      ach4T: "Web3 Identity",
      ach4D: "Verify a Web3 wallet or reach 1,500 XP.",
      w3Title: "Decentralized & Perpetual Gaming Platform",
      w3Domain: "Perpetual Web3 Domain",
      w3Chain: "Network & Owner Address",
      w3Node: "Active Access Mode",
      footerTag: "Zero Ads · Zero External CDN · 60 FPS",
      hudScore: "SCORE",
      hudBest: "BEST",
      hudLevel: "LEVEL",
      btnPause: "Pause",
      btnResume: "Resume",
      btnRestart: "Restart",
      btnPlayAgain: "Play Again ▶",
      gameOver: "GAME OVER",
      paused: "PAUSED",
      scoreMsg: "Score: ",
      xpEarned: " | XP Earned: +",
      tipDrift: "Controls: ← / → or A / D (drag or use touch arrows on mobile)",
      tipPulse: "Controls: ← / → to steer · Auto plasma fire + Space boost",
      tipBreaker: "Controls: Move mouse or use ← / → keys",
      tipMemory: "Controls: Click the lit cells in order or press keys 1–9",
      memWatch: "Watch the sequence...",
      memTurn: "Your turn! Repeat the pattern.",
      memGreat: "Awesome! Preparing next level...",
      walletMissing: "No Rabby/MetaMask extension detected — you can play all games freely with your local profile.",
      walletConnected: "Web3 Wallet connected (read-only): "
    }
  };

  let state = {
    lang: "tr",
    name: "Pilot-01",
    xp: 0,
    plays: 0,
    playedGames: {},
    bests: { "neon-drift": 0, "asteroid-pulse": 0, "cyber-breaker": 0, "matrix-memory": 0 },
    wallet: ""
  };

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state = Object.assign(state, parsed);
      state.bests = Object.assign({ "neon-drift": 0, "asteroid-pulse": 0, "cyber-breaker": 0, "matrix-memory": 0 }, parsed.bests || {});
      state.playedGames = parsed.playedGames || {};
    }
  } catch (_e) {}

  function saveState() {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_e) {}
  }

  function t(k) {
    return (I18N[state.lang] && I18N[state.lang][k]) || I18N.tr[k] || k;
  }

  function refreshProfileUI() {
    const lv = 1 + Math.floor(state.xp / 250);
    const rankEl = document.getElementById("player-rank");
    const xpEl = document.getElementById("player-xp");
    const playsEl = document.getElementById("hero-total-plays");
    const nameInput = document.getElementById("player-name-input");
    if (rankEl) rankEl.textContent = "LV " + lv;
    if (xpEl) xpEl.textContent = state.xp + " XP";
    if (playsEl) playsEl.textContent = String(state.plays);
    if (nameInput && document.activeElement !== nameInput) nameInput.value = state.name;

    Object.keys(state.bests).forEach(function (gid) {
      document.querySelectorAll('[data-best-for="' + gid + '"]').forEach(function (el) {
        el.textContent = String(state.bests[gid] || 0);
      });
    });

    const maxBest = Math.max.apply(null, Object.values(state.bests));
    const unlocked = {
      "first-play": state.plays > 0,
      "score-500": maxBest >= 500,
      "all-games": Object.keys(state.playedGames).length >= 4,
      "web3-id": Boolean(state.wallet) || state.xp >= 1500
    };
    let count = 0;
    Object.keys(unlocked).forEach(function (aid) {
      const card = document.querySelector('[data-ach="' + aid + '"]');
      if (card) card.classList.toggle("is-unlocked", unlocked[aid]);
      if (unlocked[aid]) count++;
    });
    const achCount = document.getElementById("ach-count");
    if (achCount) achCount.textContent = count + " / 4";
  }

  function applyLang(lang) {
    state.lang = lang === "en" ? "en" : "tr";
    saveState();
    document.documentElement.lang = state.lang;
    document.title = t("pageTitle");

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      const act = btn.getAttribute("data-lang") === state.lang;
      btn.classList.toggle("is-active", act);
      btn.setAttribute("aria-pressed", act ? "true" : "false");
    });

    const upd = document.getElementById("updated-at");
    if (upd) upd.textContent = state.lang === "en" ? cfg.updatedAtEn : cfg.updatedAtTr;
  }

  function applyPlatformInfo() {
    const host = window.location.hostname.toLowerCase();
    const path = window.location.pathname;
    let mode = "HTTPS · EDGE (" + host + ")";
    if (host.endsWith(".web3") || host.endsWith(".limo")) mode = "WEB3 · POLYGON (" + host + ")";
    else if (host.includes("ipfs") || host.endsWith(".dweb.link") || path.startsWith("/ipfs/")) mode = "IPFS · GATEWAY";
    else if (host === "localhost" || host === "127.0.0.1") mode = "LOCAL · PREVIEW";

    const mEl = document.getElementById("w3-access-mode");
    const dEl = document.getElementById("w3-domain-val");
    const wEl = document.getElementById("w3-wallet-val");
    if (mEl) mEl.textContent = mode;
    if (dEl && cfg.web3Domain) dEl.textContent = cfg.web3Domain;
    if (wEl && cfg.walletAddress) wEl.textContent = cfg.walletAddress;

    const resources = Array.from(document.querySelectorAll("link[href], script[src], img[src]"));
    const allRel = resources.every(function (n) {
      const r = n.getAttribute("href") || n.getAttribute("src") || "";
      return !r.startsWith("/") && !r.startsWith("http://") && !r.startsWith("https://");
    });
    const chip = document.getElementById("platform-audit-chip");
    if (chip) chip.textContent = allRel ? "4/4 IPFS & EDGE READY" : "CHECK PATHS";
  }

  // Filter & search
  let activeCategory = "all";
  function filterGames() {
    const q = (document.getElementById("game-search")?.value || "").trim().toLowerCase();
    document.querySelectorAll(".game-card").forEach(function (card) {
      const cat = card.getAttribute("data-category");
      const name = (card.getAttribute("data-name") || "").toLowerCase();
      const catOk = activeCategory === "all" || cat === activeCategory;
      const qOk = !q || name.includes(q);
      card.hidden = !(catOk && qOk);
    });
  }

  document.querySelectorAll(".filter-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeCategory = btn.getAttribute("data-filter") || "all";
      document.querySelectorAll(".filter-btn").forEach(function (b) { b.classList.toggle("is-active", b === btn); });
      filterGames();
    });
  });

  const searchInput = document.getElementById("game-search");
  if (searchInput) searchInput.addEventListener("input", filterGames);

  // Arena Engine Controller
  const modal = document.getElementById("arena-modal");
  const canvas = document.getElementById("game-canvas");
  const memBoard = document.getElementById("memory-board");
  const memStatus = document.getElementById("memory-status");
  const overlay = document.getElementById("arena-overlay");
  const ovHead = document.getElementById("overlay-heading");
  const ovSub = document.getElementById("overlay-sub");
  const hudScore = document.getElementById("hud-score");
  const hudBest = document.getElementById("hud-best");
  const hudLevel = document.getElementById("hud-level");
  const arenaTitle = document.getElementById("arena-title");
  const arenaGenre = document.getElementById("arena-genre");
  const arenaTip = document.getElementById("arena-tip");
  const pauseBtn = document.getElementById("arena-pause-btn");
  const touchPad = document.getElementById("touch-pad");

  let activeGameId = null;
  let canvasGame = null;
  let rafId = null;
  let lastTs = 0;
  let isPaused = false;
  let isGameOver = false;

  // Matrix Memory state
  let memSeq = [];
  let memIdx = 0;
  let memAccepting = false;
  let memScore = 0;
  let memTimers = [];

  function clearMemTimers() {
    memTimers.forEach(function (tid) { clearTimeout(tid); });
    memTimers = [];
  }

  function recordRun(gid, finalScore) {
    state.plays += 1;
    state.playedGames[gid] = true;
    const earnedXp = Math.max(15, Math.floor(finalScore / 5));
    state.xp += earnedXp;
    if (finalScore > (state.bests[gid] || 0)) {
      state.bests[gid] = finalScore;
    }
    saveState();
    refreshProfileUI();
    return earnedXp;
  }

  function showGameOver(finalScore, level) {
    isGameOver = true;
    const earned = recordRun(activeGameId, finalScore);
    if (hudBest) hudBest.textContent = String(state.bests[activeGameId] || 0);
    if (ovHead) ovHead.textContent = t("gameOver");
    if (ovSub) ovSub.textContent = t("scoreMsg") + finalScore + " (LV " + level + ")" + t("xpEarned") + earned;
    if (overlay) overlay.hidden = false;
  }

  function startMemoryGame() {
    clearMemTimers();
    memSeq = [];
    memIdx = 0;
    memScore = 0;
    memAccepting = false;
    isGameOver = false;
    if (hudScore) hudScore.textContent = "0";
    if (hudLevel) hudLevel.textContent = "1";
    nextMemoryRound();
  }

  function flashCell(cellIndex, err) {
    const btn = document.querySelector('.mem-cell[data-cell="' + cellIndex + '"]');
    if (!btn) return;
    btn.classList.add(err ? "is-error" : "is-lit");
    if (!err) GAMES.AudioFX.note(cellIndex);
    memTimers.push(setTimeout(function () {
      btn.classList.remove("is-lit", "is-error");
    }, 340));
  }

  function nextMemoryRound() {
    memAccepting = false;
    memIdx = 0;
    memSeq.push(Math.floor(Math.random() * 9));
    if (hudLevel) hudLevel.textContent = String(memSeq.length);
    if (memStatus) memStatus.textContent = t("memWatch");

    memSeq.forEach(function (cell, i) {
      memTimers.push(setTimeout(function () {
        flashCell(cell, false);
      }, 480 + i * 520));
    });

    memTimers.push(setTimeout(function () {
      memAccepting = true;
      if (memStatus) memStatus.textContent = t("memTurn");
    }, 520 + memSeq.length * 520));
  }

  function handleMemoryInput(cellIndex) {
    if (activeGameId !== "matrix-memory" || !memAccepting || isGameOver || isPaused) return;
    if (cellIndex === memSeq[memIdx]) {
      flashCell(cellIndex, false);
      memIdx++;
      if (memIdx === memSeq.length) {
        memAccepting = false;
        memScore += memSeq.length * 100;
        if (hudScore) hudScore.textContent = String(memScore);
        if (memStatus) memStatus.textContent = t("memGreat");
        GAMES.AudioFX.levelUp();
        memTimers.push(setTimeout(nextMemoryRound, 800));
      }
    } else {
      flashCell(cellIndex, true);
      memAccepting = false;
      GAMES.AudioFX.fail();
      showGameOver(memScore, memSeq.length);
    }
  }

  document.querySelectorAll(".mem-cell").forEach(function (btn) {
    btn.addEventListener("click", function () {
      handleMemoryInput(Number(btn.getAttribute("data-cell")));
    });
  });

  function stopLoop() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    clearMemTimers();
  }

  function launchGame(gid) {
    stopLoop();
    activeGameId = gid;
    isPaused = false;
    isGameOver = false;
    if (overlay) overlay.hidden = true;
    if (pauseBtn) pauseBtn.textContent = t("btnPause");

    const meta = {
      "neon-drift": { title: "NEON DRIFT", genre: t("gArcade"), tip: t("tipDrift"), isCanvas: true },
      "asteroid-pulse": { title: "ASTEROID PULSE", genre: t("gAction"), tip: t("tipPulse"), isCanvas: true },
      "cyber-breaker": { title: "CYBER BREAKER", genre: t("gArcade"), tip: t("tipBreaker"), isCanvas: true },
      "matrix-memory": { title: "MATRIX MEMORY", genre: t("gStrategy"), tip: t("tipMemory"), isCanvas: false }
    }[gid];
    if (!meta) return;

    if (arenaTitle) arenaTitle.textContent = meta.title;
    if (arenaGenre) arenaGenre.textContent = meta.genre;
    if (arenaTip) arenaTip.textContent = meta.tip;
    if (hudScore) hudScore.textContent = "0";
    if (hudBest) hudBest.textContent = String(state.bests[gid] || 0);
    if (hudLevel) hudLevel.textContent = "1";

    canvas.hidden = !meta.isCanvas;
    memBoard.hidden = meta.isCanvas;
    if (touchPad) touchPad.style.display = meta.isCanvas ? "flex" : "none";
    modal.hidden = false;

    if (meta.isCanvas) {
      canvasGame = GAMES.createCanvasGame(gid, canvas, {
        onHud: function (s, lv) {
          if (hudScore) hudScore.textContent = String(s);
          if (hudLevel) hudLevel.textContent = String(lv);
          if (s > (state.bests[gid] || 0) && hudBest) hudBest.textContent = String(s);
        },
        onGameOver: showGameOver
      });
      lastTs = performance.now();
      const tick = function (ts) {
        const dt = Math.min(0.05, (ts - lastTs) / 1000);
        lastTs = ts;
        if (!isPaused && canvasGame) {
          canvasGame.update(dt);
          canvasGame.draw();
        }
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    } else {
      canvasGame = null;
      startMemoryGame();
    }
  }

  function closeArena() {
    stopLoop();
    activeGameId = null;
    canvasGame = null;
    modal.hidden = true;
  }

  document.querySelectorAll("[data-launch-game]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      launchGame(btn.getAttribute("data-launch-game"));
    });
  });

  document.getElementById("arena-close-btn")?.addEventListener("click", closeArena);
  document.getElementById("arena-backdrop")?.addEventListener("click", closeArena);
  document.getElementById("arena-restart-btn")?.addEventListener("click", function () { if (activeGameId) launchGame(activeGameId); });
  document.getElementById("overlay-action-btn")?.addEventListener("click", function () { if (activeGameId) launchGame(activeGameId); });

  pauseBtn?.addEventListener("click", function () {
    if (!activeGameId || isGameOver) return;
    isPaused = !isPaused;
    pauseBtn.textContent = isPaused ? t("btnResume") : t("btnPause");
    if (ovHead) ovHead.textContent = t("paused");
    if (ovSub) ovSub.textContent = "";
    if (overlay) overlay.hidden = !isPaused;
  });

  // Keyboard & Pointer Controls
  document.addEventListener("keydown", function (ev) {
    if (modal.hidden) return;
    if (ev.key === "Escape") { closeArena(); return; }
    if (activeGameId === "matrix-memory" && ev.key >= "1" && ev.key <= "9") {
      handleMemoryInput(Number(ev.key) - 1);
      return;
    }
    if (!canvasGame) return;
    if (ev.key === "ArrowLeft" || ev.key === "a" || ev.key === "A") { ev.preventDefault(); canvasGame.setKey("left", true); }
    if (ev.key === "ArrowRight" || ev.key === "d" || ev.key === "D") { ev.preventDefault(); canvasGame.setKey("right", true); }
    if (ev.key === " ") { ev.preventDefault(); canvasGame.fire(); }
  });

  document.addEventListener("keyup", function (ev) {
    if (!canvasGame) return;
    if (ev.key === "ArrowLeft" || ev.key === "a" || ev.key === "A") canvasGame.setKey("left", false);
    if (ev.key === "ArrowRight" || ev.key === "d" || ev.key === "D") canvasGame.setKey("right", false);
  });

  function mapCanvasX(clientX) {
    const rect = canvas.getBoundingClientRect();
    return ((clientX - rect.left) / rect.width) * canvas.width;
  }

  canvas.addEventListener("pointermove", function (ev) {
    if (canvasGame && !isPaused && !isGameOver) canvasGame.setPointerX(mapCanvasX(ev.clientX));
  });
  canvas.addEventListener("pointerdown", function (ev) {
    if (canvasGame && !isPaused && !isGameOver) {
      canvasGame.setPointerX(mapCanvasX(ev.clientX));
      canvasGame.fire();
    }
  });

  function bindTouchHold(id, dir) {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("pointerdown", function (e) { e.preventDefault(); if (canvasGame) canvasGame.setKey(dir, true); });
    el.addEventListener("pointerup", function () { if (canvasGame) canvasGame.setKey(dir, false); });
    el.addEventListener("pointerleave", function () { if (canvasGame) canvasGame.setKey(dir, false); });
  }
  bindTouchHold("touch-left", "left");
  bindTouchHold("touch-right", "right");
  document.getElementById("touch-fire")?.addEventListener("pointerdown", function (e) { e.preventDefault(); if (canvasGame) canvasGame.fire(); });

  // Sound toggle
  const soundBtn = document.getElementById("sound-toggle-btn");
  const soundIcon = document.getElementById("sound-icon");
  soundBtn?.addEventListener("click", function () {
    const next = !GAMES.AudioFX.isEnabled();
    GAMES.AudioFX.setEnabled(next);
    soundBtn.setAttribute("aria-pressed", next ? "true" : "false");
    if (soundIcon) soundIcon.textContent = next ? "🔊" : "🔇";
  });

  // Language buttons
  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () { applyLang(btn.getAttribute("data-lang")); });
  });

  // Save player handle
  const saveNameBtn = document.getElementById("save-name-btn");
  saveNameBtn?.addEventListener("click", function () {
    const v = (document.getElementById("player-name-input")?.value || "").trim();
    if (v) {
      state.name = v;
      saveState();
      saveNameBtn.textContent = t("savedBtn");
      setTimeout(function () { saveNameBtn.textContent = t("saveBtn"); }, 1200);
    }
  });

  // Optional Read-Only Web3 Wallet Connect
  const walletBtn = document.getElementById("wallet-btn");
  const walletFeedback = document.getElementById("wallet-feedback");
  walletBtn?.addEventListener("click", async function () {
    if (!window.ethereum || typeof window.ethereum.request !== "function") {
      if (walletFeedback) walletFeedback.textContent = t("walletMissing");
      return;
    }
    try {
      const accs = await window.ethereum.request({ method: "eth_requestAccounts" });
      if (accs && accs[0]) {
        state.wallet = accs[0];
        saveState();
        walletBtn.classList.add("is-connected");
        walletBtn.textContent = accs[0].slice(0, 6) + "..." + accs[0].slice(-4);
        if (walletFeedback) walletFeedback.textContent = t("walletConnected") + accs[0];
        refreshProfileUI();
      }
    } catch (_e) {}
  });

  applyLang(state.lang);
  applyPlatformInfo();
  refreshProfileUI();
  GAMES.startHeroDemo(document.getElementById("hero-demo-canvas"));
})();
