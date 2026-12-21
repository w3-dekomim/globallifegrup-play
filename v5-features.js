// Global Life Play v5.0.0 — Etkileşim & Deneyim Motoru
// (Sürpriz Oyun Çarkı, Günlük Görevler, 4 Tema, Popüler Ticker, Çalma Listeleri, Oyuncu Kartı PNG, Oyun Notları, Floating Top)
(function () {
  "use strict";

  const CAT = window.GLG_CATALOG;
  const ENG = window.GLG_ENGINES;
  const KEY = "glg_play_portal_v2";
  const V5_KEY = "glg_play_v5_state";

  function loadJson(k, fb) {
    try { const r = window.localStorage.getItem(k); return r ? Object.assign({}, fb, JSON.parse(r)) : Object.assign({}, fb); }
    catch (_e) { return Object.assign({}, fb); }
  }
  function saveJson(k, obj) {
    try { window.localStorage.setItem(k, JSON.stringify(obj)); } catch (_e) {}
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function todayKey() { return new Date().toISOString().slice(0, 10); }

  const v5 = loadJson(V5_KEY, {
    theme: "sky",
    questDay: "",
    questProgress: { car: 0, vote: 0, unique: [] },
    chestClaimed: false,
    spinBonusDay: "",
    notes: {}
  });
  if (v5.questDay !== todayKey()) {
    v5.questDay = todayKey();
    v5.questProgress = { car: 0, vote: 0, unique: [] };
    v5.chestClaimed = false;
    saveJson(V5_KEY, v5);
  }

  function getPortalState() {
    return loadJson(KEY, { lang: "tr", nick: "Oyuncu-01", xp: 0, totalPlays: 0, streak: 1, favorites: [], badges: [], bests: {} });
  }
  function addPortalXp(amount, toastText, ico) {
    const st = getPortalState();
    st.xp = Number(st.xp || 0) + Number(amount || 0);
    saveJson(KEY, st);
    const hdr = document.getElementById("hdr-xp");
    if (hdr) hdr.textContent = st.xp + " XP";
    const px = document.getElementById("prof-xp");
    if (px) px.textContent = st.xp + " XP";
    const plv = document.getElementById("prof-lv");
    if (plv) plv.textContent = "LV " + (1 + Math.floor(st.xp / 250));
    const fill = document.getElementById("xp-progress-fill");
    if (fill) fill.style.width = Math.min(100, Math.round(((st.xp % 250) / 250) * 100)) + "%";
    if (toastText) toast(toastText, ico || "🎁");
  }
  function toast(msg, ico) {
    const box = document.getElementById("toast-box");
    if (!box) return;
    const el = document.createElement("div");
    el.className = "toast-item";
    el.innerHTML = `<span class="t-ico">${esc(ico || "✨")}</span><span>${esc(msg)}</span>`;
    box.appendChild(el);
    requestAnimationFrame(() => el.classList.add("is-in"));
    setTimeout(() => { el.classList.remove("is-in"); setTimeout(() => el.remove(), 300); }, 3400);
  }

  // 1. 4 CANLI TEMA (sky, dark, sunset, neon)
  const THEMES = [
    { id: "sky", icon: "☀️", tr: "Gökyüzü", en: "Sky" },
    { id: "dark", icon: "🌙", tr: "Gece", en: "Night" },
    { id: "sunset", icon: "🌅", tr: "Gün Batımı", en: "Sunset" },
    { id: "neon", icon: "⚡", tr: "Neon", en: "Neon" }
  ];
  function applyV5Theme(id) {
    const ok = THEMES.some(t => t.id === id) ? id : "sky";
    v5.theme = ok;
    saveJson(V5_KEY, v5);
    document.body.classList.remove("theme-dark", "theme-sunset", "theme-neon");
    if (ok === "dark") document.body.classList.add("theme-dark");
    else if (ok === "sunset") document.body.classList.add("theme-sunset");
    else if (ok === "neon") document.body.classList.add("theme-dark", "theme-neon");
    const btn = document.getElementById("theme-btn");
    const meta = THEMES.find(t => t.id === ok);
    if (btn && meta) { btn.textContent = meta.icon; btn.title = "Tema: " + meta.tr; }
    document.querySelectorAll("[data-v5-theme]").forEach(b => b.classList.toggle("is-active", b.getAttribute("data-v5-theme") === ok));
    // keep legacy state synced
    const ps = getPortalState();
    ps.theme = ok === "sky" ? "light" : "dark";
    saveJson(KEY, ps);
  }

  // 2. CANLI "ŞİMDİ POPÜLER" TICKER
  function renderTicker() {
    const track = document.getElementById("hot-ticker-track");
    if (!track || !CAT) return;
    const picks = CAT.GAMES.slice(0, 14);
    const chunk = picks.map(g =>
      `<button type="button" class="tk-item" data-tk-slug="${esc(g.slug)}"><span class="tk-dot">●</span>${esc(g.title)}</button>`
    ).join("");
    track.innerHTML = chunk + chunk;
    track.querySelectorAll("[data-tk-slug]").forEach(b => {
      b.addEventListener("click", () => { window.location.hash = "#/oyun/" + b.getAttribute("data-tk-slug"); });
    });
  }

  // 3. GÜNLÜK GÖREVLER & SANDIK (+75 XP)
  function getQuests() {
    const q = v5.questProgress;
    return [
      { id: "car", lbl: "1 Araba / Yarış oyunu oyna", cur: Math.min(1, q.car || 0), max: 1 },
      { id: "vote", lbl: "1 oyuna oy ver", cur: Math.min(1, q.vote || 0), max: 1 },
      { id: "uniq", lbl: "3 farklı oyun keşfet", cur: Math.min(3, (q.unique || []).length), max: 3 }
    ];
  }
  function renderQuests() {
    const list = getQuests();
    const doneAll = list.every(q => q.cur >= q.max);
    const html = list.map(q => {
      const pct = Math.round((q.cur / q.max) * 100);
      const ok = q.cur >= q.max;
      return `<div class="q-item ${ok ? "is-done" : ""}">
        <div class="q-row"><span>${ok ? "✅" : "🎯"} ${esc(q.lbl)}</span><strong>${q.cur}/${q.max}</strong></div>
        <div class="xp-bar"><div class="xp-fill" style="width:${pct}%"></div></div>
      </div>`;
    }).join("") +
    `<button type="button" class="q-claim-btn" data-claim-chest ${doneAll && !v5.chestClaimed ? "" : "disabled"}>` +
    (v5.chestClaimed ? "🎁 Bugünkü sandık alındı!" : doneAll ? "🎁 +75 XP Sandığını Aç!" : "🔒 Görevleri tamamla → +75 XP") +
    `</button>`;

    ["home-quests", "prof-quests"].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.innerHTML = html;
      el.querySelectorAll("[data-claim-chest]").forEach(btn => {
        btn.addEventListener("click", () => {
          if (v5.chestClaimed || !doneAll) return;
          v5.chestClaimed = true;
          saveJson(V5_KEY, v5);
          addPortalXp(75, "Günlük Sandık açıldı! +75 XP", "🎁");
          if (ENG && ENG.AudioFX) ENG.AudioFX.levelUp();
          renderQuests();
        });
      });
    });
  }
  function recordGameQuest(game) {
    if (!game) return;
    if (game.categories && (game.categories.includes("araba") || game.categories.includes("yaris"))) {
      v5.questProgress.car = 1;
    }
    if (!Array.isArray(v5.questProgress.unique)) v5.questProgress.unique = [];
    if (!v5.questProgress.unique.includes(game.id)) v5.questProgress.unique.push(game.id);
    saveJson(V5_KEY, v5);
    renderQuests();
  }
  function recordVoteQuest() {
    v5.questProgress.vote = 1;
    saveJson(V5_KEY, v5);
    renderQuests();
  }

  // 4. REKORLARIM & PAYLAŞILABİLİR OYUNCU KARTI (PNG)
  function renderHighScores() {
    const el = document.getElementById("prof-bests");
    if (!el || !CAT) return;
    const st = getPortalState();
    const entries = Object.entries(st.bests || {}).sort((a, b) => Number(b[1]) - Number(a[1])).slice(0, 5);
    if (!entries.length) {
      el.innerHTML = `<p style="margin:0;font-size:0.78rem;color:var(--muted);">Henüz rekor kaydı yok — yerleşik oyunlardan birini oynayıp skor yap!</p>`;
      return;
    }
    el.innerHTML = entries.map(([gid, sc], i) => {
      const g = CAT.getGame(gid);
      const name = g ? g.title : gid;
      return `<div class="best-row"><span>#${i + 1} ${esc(name)}</span><strong>${Number(sc).toLocaleString("tr-TR")}</strong></div>`;
    }).join("");
  }

  function downloadPlayerCard() {
    const st = getPortalState();
    const lv = 1 + Math.floor((st.xp || 0) / 250);
    const cv = document.createElement("canvas");
    cv.width = 800; cv.height = 420;
    const ctx = cv.getContext("2d");

    const bg = ctx.createLinearGradient(0, 0, 800, 420);
    bg.addColorStop(0, "#0b2452"); bg.addColorStop(0.55, "#1d4ed8"); bg.addColorStop(1, "#4c1d95");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, 800, 420);
    ctx.strokeStyle = "#ffd271"; ctx.lineWidth = 10; ctx.strokeRect(18, 18, 764, 384);

    ctx.fillStyle = "#ffd271"; ctx.font = "900 32px Arial, sans-serif";
    ctx.fillText("GLOBAL LIFE PLAY", 48, 74);
    ctx.fillStyle = "#16a34a"; ctx.fillRect(344, 46, 86, 36);
    ctx.fillStyle = "#fff"; ctx.font = "900 20px Arial, sans-serif"; ctx.fillText("PLAY", 361, 71);

    ctx.fillStyle = "#bae6fd"; ctx.font = "700 18px Arial, sans-serif";
    ctx.fillText("RESMİ OYUNCU KARTI · v5.0", 48, 108);

    ctx.fillStyle = "#ffffff"; ctx.font = "900 44px Arial, sans-serif";
    ctx.fillText(String(st.nick || "Oyuncu-01").slice(0, 20), 48, 178);

    const stats = [
      ["SEVİYE", "LV " + lv],
      ["TOPLAM XP", String(st.xp || 0)],
      ["GÜNLÜK SERİ", (st.streak || 1) + " gün"],
      ["ROZET", (st.badges || []).length + " / 8"]
    ];
    stats.forEach((s, i) => {
      const x = 48 + i * 180;
      ctx.fillStyle = "rgba(255,255,255,0.14)";
      ctx.fillRect(x, 224, 164, 92);
      ctx.fillStyle = "#fef08a"; ctx.font = "800 14px Arial, sans-serif"; ctx.fillText(s[0], x + 16, 254);
      ctx.fillStyle = "#ffffff"; ctx.font = "900 30px Arial, sans-serif"; ctx.fillText(s[1], x + 16, 296);
    });

    ctx.fillStyle = "#dbeafe"; ctx.font = "700 18px Arial, sans-serif";
    ctx.fillText("https://web3.dekomim.app/  ·  globallifegrup.web3", 48, 368);

    const a = document.createElement("a");
    a.download = "global-life-play-kart.png";
    a.href = cv.toDataURL("image/png");
    a.click();
    toast("Oyuncu kartın PNG olarak indirildi!", "🃏");
  }

  // 5. KİŞİSEL OYUN NOTU
  let activeNoteSlug = "";
  function loadGameNote(slug) {
    activeNoteSlug = slug || "";
    const ta = document.getElementById("game-note-input");
    const st = document.getElementById("game-note-status");
    if (!ta) return;
    ta.value = (v5.notes && v5.notes[activeNoteSlug]) || "";
    if (st) st.textContent = ta.value ? "Kaydedilmiş not yüklendi." : "Bu oyuna özel not ekle...";
  }

  // 6. SÜRPRİZ OYUN ÇARKI (SPIN WHEEL)
  let wheelAngle = 0, spinning = false, wheelPool = [];
  const WHEEL_COLORS = ["#ef4444", "#f97316", "#f59e0b", "#22c55e", "#06b6d4", "#3b82f6", "#8b5cf6", "#ec4899", "#14b8a6", "#eab308"];
  function buildWheelPool() {
    if (!CAT) return [];
    const builtins = CAT.GAMES.filter(g => g.isBuiltin).slice(0, 5);
    const others = CAT.GAMES.filter(g => !g.isBuiltin).sort(() => 0.5 - Math.random()).slice(0, 5);
    return builtins.concat(others).slice(0, 10);
  }
  function drawWheel() {
    const cv = document.getElementById("wheel-canvas");
    if (!cv || !wheelPool.length) return;
    const ctx = cv.getContext("2d");
    const R = cv.width / 2;
    ctx.clearRect(0, 0, cv.width, cv.height);
    const slice = (Math.PI * 2) / wheelPool.length;
    wheelPool.forEach((g, i) => {
      const a0 = wheelAngle + i * slice;
      const a1 = a0 + slice;
      ctx.beginPath();
      ctx.moveTo(R, R);
      ctx.arc(R, R, R - 8, a0, a1);
      ctx.closePath();
      ctx.fillStyle = WHEEL_COLORS[i % WHEEL_COLORS.length];
      ctx.fill();
      ctx.strokeStyle = "#fff"; ctx.lineWidth = 3; ctx.stroke();

      ctx.save();
      ctx.translate(R, R);
      ctx.rotate(a0 + slice / 2);
      ctx.textAlign = "right";
      ctx.fillStyle = "#fff";
      ctx.font = "900 13px Arial, sans-serif";
      const label = g.title.length > 15 ? g.title.slice(0, 14) + "…" : g.title;
      ctx.fillText(label, R - 18, 5);
      ctx.restore();
    });
    ctx.beginPath(); ctx.arc(R, R, 22, 0, Math.PI * 2);
    ctx.fillStyle = "#0d2d5e"; ctx.fill();
    ctx.strokeStyle = "#ffd271"; ctx.lineWidth = 4; ctx.stroke();
  }
  function spinWheel() {
    if (spinning || !wheelPool.length) return;
    spinning = true;
    const spinBtn = document.getElementById("wheel-spin-btn");
    const resBox = document.getElementById("wheel-result");
    if (spinBtn) spinBtn.disabled = true;
    if (resBox) resBox.hidden = true;
    const start = wheelAngle;
    const extra = Math.PI * 2 * (5 + Math.random() * 3);
    const dur = 3200;
    const t0 = performance.now();
    let lastTick = -1;
    function step(ts) {
      const p = Math.min(1, (ts - t0) / dur);
      const ease = 1 - Math.pow(1 - p, 3);
      wheelAngle = start + extra * ease;
      drawWheel();
      const idx = Math.floor(((Math.PI * 1.5 - wheelAngle) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) / ((Math.PI * 2) / wheelPool.length));
      if (idx !== lastTick && ENG && ENG.AudioFX) { lastTick = idx; ENG.AudioFX.click(); }
      if (p < 1) { requestAnimationFrame(step); return; }
      spinning = false;
      if (spinBtn) spinBtn.disabled = false;
      const picked = wheelPool[idx] || wheelPool[0];
      let bonusMsg = "";
      if (v5.spinBonusDay !== todayKey()) {
        const bonus = [15, 25, 35, 50][Math.floor(Math.random() * 4)];
        v5.spinBonusDay = todayKey();
        saveJson(V5_KEY, v5);
        addPortalXp(bonus, `Çark şans bonusu: +${bonus} XP!`, "🎡");
        bonusMsg = ` · +${bonus} XP bonus!`;
      }
      if (resBox) {
        resBox.innerHTML = `<strong>🎉 ${esc(picked.title)}${esc(bonusMsg)}</strong><button type="button" class="cta-pill cta-green" id="wheel-play-go">HEMEN OYNA ▶</button>`;
        resBox.hidden = false;
        document.getElementById("wheel-play-go")?.addEventListener("click", () => {
          document.getElementById("wheel-modal").hidden = true;
          window.location.hash = "#/oyun/" + picked.slug;
        });
      }
      if (ENG && ENG.AudioFX) ENG.AudioFX.levelUp();
    }
    requestAnimationFrame(step);
  }

  // Expose hooks for app.js
  window.GLG_V5 = {
    applyTheme: applyV5Theme,
    recordGameQuest: recordGameQuest,
    recordVoteQuest: recordVoteQuest,
    loadGameNote: loadGameNote,
    refreshTicker: renderTicker,
    refreshHighScores: renderHighScores,
    getPlaylist: function (slug) {
      if (!CAT) return null;
      const map = {
        "5-dakika": { tr: "⚡ 5 Dakikalık Mola", en: "⚡ 5-Minute Break", fn: g => g.isBuiltin || (g.categories || []).includes("beceri") || (g.categories || []).includes("arcade") },
        "arkadasla-vs": { tr: "👥 Arkadaşla VS", en: "👥 2-Player Versus", fn: g => (g.categories || []).includes("iki-kisilik") },
        "kafa-calistir": { tr: "🧠 Kafa Çalıştır", en: "🧠 Brain Training", fn: g => (g.categories || []).includes("zeka") || (g.categories || []).includes("bulmaca") || (g.categories || []).includes("kelime") },
        "mobil-tek-elle": { tr: "📱 Mobil / Tek Elle", en: "📱 Mobile / Portrait", fn: g => g.isPortrait || (g.categories || []).includes("birlestirme") },
        "reklamsiz-klasikler": { tr: "⭐ %100 Reklamsız Klasikler", en: "⭐ 100% Ad-Free Classics", fn: g => g.isBuiltin }
      };
      const def = map[slug];
      if (!def) return null;
      return { titleTr: def.tr, titleEn: def.en, games: CAT.GAMES.filter(def.fn) };
    }
  };

  function boot() {
    applyV5Theme(v5.theme || "sky");
    renderTicker();
    renderQuests();
    renderHighScores();

    // Override theme button cycling for 4 themes (clone listener cleanly)
    const oldTb = document.getElementById("theme-btn");
    if (oldTb && oldTb.parentNode) {
      const tb = oldTb.cloneNode(true);
      oldTb.parentNode.replaceChild(tb, oldTb);
      tb.addEventListener("click", () => {
        const idx = THEMES.findIndex(t => t.id === v5.theme);
        applyV5Theme(THEMES[(idx + 1) % THEMES.length].id);
      });
    }
    document.querySelectorAll("[data-v5-theme]").forEach(b => {
      b.addEventListener("click", () => applyV5Theme(b.getAttribute("data-v5-theme")));
    });

    // Wheel modal bindings
    const wm = document.getElementById("wheel-modal");
    const openWheel = () => {
      wheelPool = buildWheelPool();
      drawWheel();
      const rb = document.getElementById("wheel-result");
      if (rb) rb.hidden = true;
      if (wm) wm.hidden = false;
    };
    document.getElementById("wheel-btn")?.addEventListener("click", openWheel);
    document.getElementById("wheel-cta-btn")?.addEventListener("click", openWheel);
    document.getElementById("close-wheel-btn")?.addEventListener("click", () => { if (wm) wm.hidden = true; });
    wm?.addEventListener("click", e => { if (e.target === wm) wm.hidden = true; });
    document.getElementById("wheel-spin-btn")?.addEventListener("click", spinWheel);

    // Player card download
    document.getElementById("download-card-btn")?.addEventListener("click", downloadPlayerCard);

    // Game note autosave
    const noteTa = document.getElementById("game-note-input");
    noteTa?.addEventListener("input", () => {
      if (!activeNoteSlug) return;
      if (!v5.notes) v5.notes = {};
      v5.notes[activeNoteSlug] = noteTa.value.slice(0, 400);
      saveJson(V5_KEY, v5);
      const st = document.getElementById("game-note-status");
      if (st) st.textContent = "Kaydedildi ✓";
    });

    // Floating scroll-to-top pill
    const fab = document.getElementById("fab-top");
    window.addEventListener("scroll", () => {
      if (fab) fab.hidden = window.scrollY < 420;
    }, { passive: true });
    fab?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    // Escape closes wheel modal too
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && wm && !wm.hidden) wm.hidden = true;
    });

    // Refresh high scores whenever profile opens
    ["profile-btn", "footer-profile-btn"].forEach(id => {
      document.getElementById(id)?.addEventListener("click", () => { renderQuests(); renderHighScores(); });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
