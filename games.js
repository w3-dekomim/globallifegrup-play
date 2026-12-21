// Global Life Play — Ortak Ses Motoru & Çekirdek 4 Oyun (Neon Drift, Asteroid Pulse, Cyber Breaker, Matrix Memory)
(function () {
  "use strict";

  const AudioFX = (function () {
    let ctx = null;
    let enabled = true;
    function ensure() {
      if (!enabled) return null;
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) ctx = new AC();
      }
      if (ctx && ctx.state === "suspended") ctx.resume().catch(function () {});
      return ctx;
    }
    function tone(freq, dur, type, vol) {
      const c = ensure();
      if (!c) return;
      try {
        const o = c.createOscillator();
        const g = c.createGain();
        o.type = type || "triangle";
        o.frequency.setValueAtTime(freq, c.currentTime);
        g.gain.setValueAtTime(vol || 0.07, c.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + (dur || 0.12));
        o.connect(g);
        g.connect(c.destination);
        o.start();
        o.stop(c.currentTime + (dur || 0.12));
      } catch (_e) {}
    }
    return {
      setEnabled: function (v) { enabled = Boolean(v); },
      isEnabled: function () { return enabled; },
      pickup: function () { tone(740, 0.08, "sine", 0.07); setTimeout(function () { tone(1040, 0.1, "sine", 0.06); }, 45); },
      shoot: function () { tone(520, 0.05, "square", 0.035); },
      hit: function () { tone(240, 0.09, "sawtooth", 0.05); },
      bounce: function () { tone(440, 0.05, "triangle", 0.055); },
      click: function () { tone(620, 0.04, "sine", 0.04); },
      levelUp: function () { tone(523, 0.08, "triangle", 0.065); setTimeout(function () { tone(659, 0.08, "triangle", 0.065); }, 65); setTimeout(function () { tone(784, 0.14, "triangle", 0.075); }, 130); },
      fail: function () { tone(180, 0.22, "sawtooth", 0.07); setTimeout(function () { tone(120, 0.28, "sawtooth", 0.06); }, 110); },
      note: function (idx) { const f = [262, 294, 330, 349, 392, 440, 494, 523, 587]; tone(f[idx % f.length], 0.14, "sine", 0.07); }
    };
  })();

  const registry = {};

  function register(id, mounter) {
    registry[id] = mounter;
  }

  function makeCanvas(container, w, h) {
    container.innerHTML = "";
    const c = document.createElement("canvas");
    c.width = w || 840;
    c.height = h || 560;
    c.className = "glp-canvas";
    container.appendChild(c);
    return c;
  }

  function bindCanvasLoop(canvas, hooks, factory) {
    let instance = factory(canvas);
    let paused = false;
    let over = false;
    let raf = null;
    let last = performance.now();

    function onKeyDown(ev) {
      if (ev.target && /INPUT|TEXTAREA|SELECT/.test(ev.target.tagName)) return;
      if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " "].includes(ev.key)) ev.preventDefault();
      if (instance.onKey) instance.onKey(ev.key, true);
    }
    function onKeyUp(ev) {
      if (instance.onKey) instance.onKey(ev.key, false);
    }
    function toLocal(ev) {
      const r = canvas.getBoundingClientRect();
      return { x: ((ev.clientX - r.left) / r.width) * canvas.width, y: ((ev.clientY - r.top) / r.height) * canvas.height };
    }
    function onMove(ev) {
      if (paused || over) return;
      const p = toLocal(ev);
      if (instance.onPointer) instance.onPointer(p.x, p.y, "move", ev.buttons > 0);
    }
    function onDown(ev) {
      if (paused || over) return;
      const p = toLocal(ev);
      if (instance.onPointer) instance.onPointer(p.x, p.y, "down", true);
    }
    function onUp(ev) {
      const p = toLocal(ev);
      if (instance.onPointer) instance.onPointer(p.x, p.y, "up", false);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("keyup", onKeyUp);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointerup", onUp);

    function tick(ts) {
      const dt = Math.min(0.05, Math.max(0.001, (ts - last) / 1000));
      last = ts;
      if (!paused && !over) {
        instance.update(dt);
        instance.draw();
      }
      raf = window.requestAnimationFrame(tick);
    }
    raf = window.requestAnimationFrame(tick);

    return {
      pause: function () { paused = true; },
      resume: function () { paused = false; last = performance.now(); },
      restart: function () { over = false; paused = false; last = performance.now(); instance = factory(canvas); instance.draw(); },
      setKey: function (k, s) { if (instance.onKey) instance.onKey(k, s); },
      fire: function () { if (instance.fire) instance.fire(); },
      destroy: function () {
        if (raf) window.cancelAnimationFrame(raf);
        document.removeEventListener("keydown", onKeyDown);
        document.removeEventListener("keyup", onKeyUp);
        canvas.removeEventListener("pointermove", onMove);
        canvas.removeEventListener("pointerdown", onDown);
        canvas.removeEventListener("pointerup", onUp);
      }
    };
  }

  // 1. NEON DRIFT
  register("neon-drift", function (container, hooks) {
    const canvas = makeCanvas(container, 840, 560);
    return bindCanvasLoop(canvas, hooks, function (cv) {
      const ctx = cv.getContext("2d"), W = cv.width, H = cv.height;
      let px = W / 2, py = H - 72, obs = [], orbs = [], parts = [], score = 0, lv = 1, t = 0, spO = 0, spB = 0, gOff = 0, alive = true;
      const keys = { l: false, r: false };
      const burst = function (x, y, c, n) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = 80 + Math.random() * 190; parts.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 0.45, c: c }); } };
      return {
        onKey: function (k, d) { if (k === "ArrowLeft" || k === "a" || k === "A" || k === "left") keys.l = d; if (k === "ArrowRight" || k === "d" || k === "D" || k === "right") keys.r = d; },
        onPointer: function (x) { px = Math.max(54, Math.min(W - 54, x)); },
        update: function (dt) {
          if (!alive) return;
          t += dt; lv = 1 + Math.floor(t / 12); const spd = 250 + lv * 34; score += dt * (20 + lv * 4); gOff = (gOff + spd * dt) % 48;
          if (keys.l) px -= 440 * dt; if (keys.r) px += 440 * dt; px = Math.max(54, Math.min(W - 54, px));
          spO -= dt; if (spO <= 0) { const w = 60 + Math.random() * 76; obs.push({ x: 46 + Math.random() * (W - 92 - w), y: -28, w: w, h: 22 }); spO = Math.max(0.35, 0.9 - lv * 0.055); }
          spB -= dt; if (spB <= 0) { orbs.push({ x: 64 + Math.random() * (W - 128), y: -20, r: 12 }); spB = 1.1; }
          for (let i = obs.length - 1; i >= 0; i--) {
            const o = obs[i]; o.y += spd * dt;
            if (px + 14 > o.x && px - 14 < o.x + o.w && py + 14 > o.y && py - 16 < o.y + o.h) { alive = false; burst(px, py, "#f43f5e", 26); AudioFX.fail(); hooks.onGameOver(Math.floor(score), lv); return; }
            if (o.y > H + 40) obs.splice(i, 1);
          }
          for (let i = orbs.length - 1; i >= 0; i--) {
            const b = orbs[i]; b.y += spd * 0.92 * dt;
            if ((px - b.x) ** 2 + (py - b.y) ** 2 < 32 * 32) { score += 60; burst(b.x, b.y, "#facc15", 14); AudioFX.pickup(); orbs.splice(i, 1); }
            else if (b.y > H + 30) orbs.splice(i, 1);
          }
          for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; if (p.life <= 0) parts.splice(i, 1); }
          hooks.onHud(Math.floor(score), lv);
        },
        draw: function () {
          ctx.fillStyle = "#08061a"; ctx.fillRect(0, 0, W, H);
          ctx.strokeStyle = "rgba(168,85,247,0.22)"; ctx.lineWidth = 1.2;
          for (let x = 44; x <= W - 44; x += 72) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
          for (let y = gOff; y < H; y += 48) { ctx.beginPath(); ctx.moveTo(44, y); ctx.lineTo(W - 44, y); ctx.stroke(); }
          ctx.strokeStyle = "#22d3ee"; ctx.lineWidth = 3; ctx.strokeRect(40, 4, W - 80, H - 8);
          obs.forEach(function (o) { ctx.fillStyle = "#f43f5e"; ctx.fillRect(o.x, o.y, o.w, o.h); ctx.fillStyle = "#ffe4e6"; ctx.fillRect(o.x + 5, o.y + 5, o.w - 10, 4); });
          orbs.forEach(function (b) { ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 6.28); ctx.fill(); });
          if (alive) { ctx.save(); ctx.translate(px, py); ctx.fillStyle = "#22d3ee"; ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(20, 18); ctx.lineTo(0, 10); ctx.lineTo(-20, 18); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.moveTo(0, -12); ctx.lineTo(7, 4); ctx.lineTo(-7, 4); ctx.closePath(); ctx.fill(); ctx.restore(); }
          parts.forEach(function (p) { ctx.globalAlpha = Math.max(0, p.life * 2); ctx.fillStyle = p.c; ctx.fillRect(p.x - 2, p.y - 2, 5, 5); }); ctx.globalAlpha = 1;
        }
      };
    });
  });

  // 2. ASTEROID PULSE
  register("asteroid-pulse", function (container, hooks) {
    const canvas = makeCanvas(container, 840, 560);
    return bindCanvasLoop(canvas, hooks, function (cv) {
      const ctx = cv.getContext("2d"), W = cv.width, H = cv.height;
      let shipX = W / 2, shipY = H - 62, hp = 3, bullets = [], rocks = [], parts = [], score = 0, lv = 1, fCd = 0, sCd = 0.35, alive = true;
      const keys = { l: false, r: false };
      function shoot() { if (!alive || fCd > 0) return; bullets.push({ x: shipX, y: shipY - 24, vy: -580 }); fCd = 0.16; AudioFX.shoot(); }
      function burst(x, y, c, n) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = 70 + Math.random() * 160; parts.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 0.42, c: c }); } }
      return {
        onKey: function (k, d) { if (k === "ArrowLeft" || k === "a" || k === "A" || k === "left") keys.l = d; if (k === "ArrowRight" || k === "d" || k === "D" || k === "right") keys.r = d; if (k === " " && d) shoot(); },
        onPointer: function (x, _y, type) { shipX = Math.max(36, Math.min(W - 36, x)); if (type === "down") shoot(); },
        fire: shoot,
        update: function (dt) {
          if (!alive) return;
          lv = 1 + Math.floor(score / 320);
          if (keys.l) shipX -= 440 * dt; if (keys.r) shipX += 440 * dt; shipX = Math.max(36, Math.min(W - 36, shipX));
          fCd -= dt; if (fCd <= 0) shoot();
          sCd -= dt; if (sCd <= 0) { const r = 18 + Math.random() * 18; rocks.push({ x: r + 18 + Math.random() * (W - r * 2 - 36), y: -r, vx: (Math.random() - 0.5) * 70, vy: 100 + lv * 20 + Math.random() * 55, r: r, hp: r > 28 ? 2 : 1, rot: 0, vr: (Math.random() - 0.5) * 2.5 }); sCd = Math.max(0.32, 0.9 - lv * 0.06); }
          for (let i = bullets.length - 1; i >= 0; i--) { bullets[i].y += bullets[i].vy * dt; if (bullets[i].y < -16) bullets.splice(i, 1); }
          for (let i = rocks.length - 1; i >= 0; i--) {
            const k = rocks[i]; k.x += k.vx * dt; k.y += k.vy * dt; k.rot += k.vr * dt; if (k.x < k.r || k.x > W - k.r) k.vx *= -1;
            let hit = false;
            for (let j = bullets.length - 1; j >= 0; j--) { const b = bullets[j]; if ((k.x - b.x) ** 2 + (k.y - b.y) ** 2 < (k.r + 7) ** 2) { bullets.splice(j, 1); k.hp--; burst(b.x, b.y, "#22d3ee", 6); if (k.hp <= 0) { score += 45; burst(k.x, k.y, "#a855f7", 14); AudioFX.hit(); rocks.splice(i, 1); hit = true; } break; } }
            if (hit) continue;
            if ((k.x - shipX) ** 2 + (k.y - shipY) ** 2 < (k.r + 16) ** 2 || k.y > H + k.r) {
              rocks.splice(i, 1); hp--; burst(shipX, shipY, "#f43f5e", 16);
              if (hp <= 0) { alive = false; AudioFX.fail(); hooks.onGameOver(score, lv); return; }
              AudioFX.hit();
            }
          }
          for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; if (p.life <= 0) parts.splice(i, 1); }
          hooks.onHud(score, lv);
        },
        draw: function () {
          ctx.fillStyle = "#0b0720"; ctx.fillRect(0, 0, W, H);
          for (let i = 0; i < 3; i++) { ctx.fillStyle = i < hp ? "#4ade80" : "rgba(255,255,255,0.16)"; ctx.fillRect(18 + i * 28, 16, 20, 8); }
          bullets.forEach(function (b) { ctx.fillStyle = "#22d3ee"; ctx.fillRect(b.x - 2.5, b.y - 12, 5, 18); });
          rocks.forEach(function (k) { ctx.save(); ctx.translate(k.x, k.y); ctx.rotate(k.rot); ctx.strokeStyle = k.hp > 1 ? "#facc15" : "#a855f7"; ctx.fillStyle = k.hp > 1 ? "rgba(250,204,21,0.2)" : "rgba(168,85,247,0.22)"; ctx.lineWidth = 2.5; ctx.beginPath(); for (let s = 0; s < 6; s++) { const a = (s / 6) * 6.283, r = k.r * (s % 2 === 0 ? 1 : 0.8); if (!s) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); });
          if (alive) { ctx.save(); ctx.translate(shipX, shipY); ctx.fillStyle = "#f43f5e"; ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(20, 18); ctx.lineTo(0, 10); ctx.lineTo(-20, 18); ctx.closePath(); ctx.fill(); ctx.restore(); }
          parts.forEach(function (p) { ctx.globalAlpha = Math.max(0, p.life * 2); ctx.fillStyle = p.c; ctx.fillRect(p.x - 2, p.y - 2, 5, 5); }); ctx.globalAlpha = 1;
        }
      };
    });
  });

  // 3. CYBER BREAKER
  register("cyber-breaker", function (container, hooks) {
    const canvas = makeCanvas(container, 840, 560);
    return bindCanvasLoop(canvas, hooks, function (cv) {
      const ctx = cv.getContext("2d"), W = cv.width, H = cv.height;
      let pad = { x: W / 2 - 64, y: H - 38, w: 128, h: 15 }, ball = { x: W / 2, y: H - 64, vx: 230, vy: -300, r: 9 };
      let bricks = [], score = 0, lv = 1, lives = 3, alive = true;
      const keys = { l: false, r: false }, pal = ["#f43f5e", "#a855f7", "#22d3ee", "#facc15", "#4ade80"];
      function build() {
        bricks = [];
        const rows = 5, cols = 10, gap = 8, px = 34, bw = (W - px * 2 - gap * (cols - 1)) / cols, bh = 24;
        for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) bricks.push({ x: px + c * (bw + gap), y: 58 + r * (bh + gap), w: bw, h: bh, c: pal[r % pal.length], a: true });
      }
      build();
      return {
        onKey: function (k, d) { if (k === "ArrowLeft" || k === "a" || k === "A" || k === "left") keys.l = d; if (k === "ArrowRight" || k === "d" || k === "D" || k === "right") keys.r = d; },
        onPointer: function (x) { pad.x = Math.max(12, Math.min(W - pad.w - 12, x - pad.w / 2)); },
        update: function (dt) {
          if (!alive) return;
          if (keys.l) pad.x -= 560 * dt; if (keys.r) pad.x += 560 * dt; pad.x = Math.max(12, Math.min(W - pad.w - 12, pad.x));
          ball.x += ball.vx * dt; ball.y += ball.vy * dt;
          if (ball.x < ball.r) { ball.x = ball.r; ball.vx = Math.abs(ball.vx); AudioFX.bounce(); }
          if (ball.x > W - ball.r) { ball.x = W - ball.r; ball.vx = -Math.abs(ball.vx); AudioFX.bounce(); }
          if (ball.y < ball.r) { ball.y = ball.r; ball.vy = Math.abs(ball.vy); AudioFX.bounce(); }
          if (ball.vy > 0 && ball.y + ball.r >= pad.y && ball.y - ball.r <= pad.y + pad.h && ball.x >= pad.x - 8 && ball.x <= pad.x + pad.w + 8) {
            const hp = (ball.x - (pad.x + pad.w / 2)) / (pad.w / 2), spd = Math.min(540, Math.hypot(ball.vx, ball.vy) * 1.02), ang = hp * 1.12;
            ball.vx = Math.sin(ang) * spd; ball.vy = -Math.cos(ang) * spd; ball.y = pad.y - ball.r - 1; AudioFX.bounce();
          }
          let rem = 0;
          for (let i = 0; i < bricks.length; i++) {
            const b = bricks[i]; if (!b.a) continue; rem++;
            if (ball.x + ball.r > b.x && ball.x - ball.r < b.x + b.w && ball.y + ball.r > b.y && ball.y - ball.r < b.y + b.h) { b.a = false; rem--; ball.vy *= -1; score += 30 * lv; AudioFX.pickup(); break; }
          }
          if (rem === 0) { lv++; score += 150; AudioFX.levelUp(); build(); ball.x = W / 2; ball.y = H - 70; ball.vx = 250; ball.vy = -320; }
          if (ball.y > H + 20) {
            lives--; if (lives <= 0) { alive = false; AudioFX.fail(); hooks.onGameOver(score, lv); return; }
            AudioFX.hit(); ball.x = pad.x + pad.w / 2; ball.y = pad.y - 20; ball.vx = 220; ball.vy = -290;
          }
          hooks.onHud(score, lv);
        },
        draw: function () {
          ctx.fillStyle = "#0e132e"; ctx.fillRect(0, 0, W, H);
          for (let i = 0; i < 3; i++) { ctx.fillStyle = i < lives ? "#22d3ee" : "rgba(255,255,255,0.16)"; ctx.beginPath(); ctx.arc(28 + i * 24, 26, 7, 0, 6.28); ctx.fill(); }
          bricks.forEach(function (b) { if (!b.a) return; ctx.fillStyle = b.c; ctx.fillRect(b.x, b.y, b.w, b.h); ctx.fillStyle = "rgba(255,255,255,0.28)"; ctx.fillRect(b.x + 2, b.y + 2, b.w - 4, 5); });
          ctx.fillStyle = "#22d3ee"; ctx.fillRect(pad.x, pad.y, pad.w, pad.h);
          ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(ball.x, ball.y, ball.r, 0, 6.28); ctx.fill();
        }
      };
    });
  });

  // 4. MATRIX MEMORY
  register("matrix-memory", function (container, hooks) {
    let seq = [], idx = 0, score = 0, accepting = false, paused = false, over = false, timers = [];
    const tr = hooks.lang !== "en";
    container.innerHTML = `<div class="dom-game mem-wrap"><div class="mem-status" id="mm-stat">${tr ? "Hazır ol..." : "Get ready..."}</div><div class="mem-grid">${[0,1,2,3,4,5,6,7,8].map(i => `<button type="button" class="mem-cell" data-c="${i}">${i+1}</button>`).join("")}</div></div>`;
    const stat = container.querySelector("#mm-stat");
    const cells = Array.from(container.querySelectorAll(".mem-cell"));
    const clr = function () { timers.forEach(clearTimeout); timers = []; };
    function flash(i, err) {
      const b = cells[i]; if (!b) return;
      b.classList.add(err ? "is-err" : "is-lit");
      if (!err) AudioFX.note(i);
      timers.push(setTimeout(function () { b.classList.remove("is-lit", "is-err"); }, 330));
    }
    function nextRound() {
      accepting = false; idx = 0; seq.push(Math.floor(Math.random() * 9));
      hooks.onHud(score, seq.length);
      stat.textContent = tr ? "Diziyi izle..." : "Watch the sequence...";
      seq.forEach(function (c, i) { timers.push(setTimeout(function () { if (!paused && !over) flash(c, false); }, 420 + i * 500)); });
      timers.push(setTimeout(function () { accepting = true; stat.textContent = tr ? "Sıra sende! Tekrarla." : "Your turn! Repeat."; }, 460 + seq.length * 500));
    }
    function press(i) {
      if (!accepting || paused || over) return;
      if (i === seq[idx]) {
        flash(i, false); idx++;
        if (idx === seq.length) {
          accepting = false; score += seq.length * 100; hooks.onHud(score, seq.length);
          stat.textContent = tr ? "Harika! Yeni seviye..." : "Awesome! Next level...";
          AudioFX.levelUp(); timers.push(setTimeout(nextRound, 760));
        }
      } else {
        flash(i, true); accepting = false; over = true; AudioFX.fail(); hooks.onGameOver(score, seq.length);
      }
    }
    cells.forEach(function (b) { b.addEventListener("click", function () { press(Number(b.getAttribute("data-c"))); }); });
    function onKey(ev) {
      if (ev.target && /INPUT|TEXTAREA|SELECT/.test(ev.target.tagName)) return;
      if (ev.key >= "1" && ev.key <= "9") press(Number(ev.key) - 1);
    }
    document.addEventListener("keydown", onKey);
    nextRound();
    return {
      pause: function () { paused = true; },
      resume: function () { paused = false; },
      restart: function () { clr(); seq = []; idx = 0; score = 0; over = false; paused = false; nextRound(); },
      destroy: function () { clr(); document.removeEventListener("keydown", onKey); }
    };
  });

  window.GLG_ENGINES = {
    AudioFX: AudioFX,
    makeCanvas: makeCanvas,
    bindCanvasLoop: bindCanvasLoop,
    register: register,
    mount: function (game, container, hooks) {
      if ((game.engine === "iframe" && game.embedUrl) || (game.engine === "local-iframe" && game.localUrl)) {
        const src = game.engine === "local-iframe" ? game.localUrl : game.embedUrl;
        const safeTitle = String(game.title || "Game").replace(/"/g, "&quot;");
        const isPort = Boolean(game.isPortrait);
        const cls = isPort ? "glp-iframe glp-iframe-portrait" : "glp-iframe";
        const refAttr = game.engine === "local-iframe" ? 'referrerpolicy="same-origin"' : 'referrerpolicy="no-referrer-when-downgrade"';
        container.innerHTML = `<iframe class="${cls}" src="${src}" allow="autoplay; fullscreen; gamepad *; accelerometer *; gyroscope *; clipboard-write *" allowfullscreen loading="eager" ${refAttr} title="${safeTitle}"></iframe>`;
        return {
          pause: function () {},
          resume: function () {},
          restart: function () { const f = container.querySelector("iframe"); if (f) f.src = f.src; },
          destroy: function () { container.innerHTML = ""; }
        };
      }
      const fn = registry[game.id];
      if (!fn) {
        container.innerHTML = `<div class="dom-game"><p>${hooks.lang === "en" ? "Game module loading error." : "Oyun modülü yüklenemedi."}</p></div>`;
        return { pause: function () {}, resume: function () {}, restart: function () {}, destroy: function () {} };
      }
      return fn(container, hooks);
    }
  };
})();
