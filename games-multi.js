// Global Life Play — İki Kişilik, Spor & Strateji Oyunları (Ateş ve Buz, Altın Penaltı, Turbo Hava Hokeyi, Dörtlü Sıra)
(function () {
  "use strict";
  const E = window.GLG_ENGINES;
  const AFX = E.AudioFX;

  // 15. ATEŞ VE BUZ (2 Kişilik Co-op Platform Bulmaca — 3 Bölüm)
  E.register("ates-ve-buz", function (container, hooks) {
    const canvas = E.makeCanvas(container, 840, 560);
    const levels = [
      {
        plats: [{ x: 0, y: 510, w: 840, h: 50 }, { x: 110, y: 400, w: 220, h: 20 }, { x: 470, y: 390, w: 260, h: 20 }, { x: 260, y: 270, w: 320, h: 20 }, { x: 80, y: 165, w: 210, h: 20 }, { x: 540, y: 165, w: 220, h: 20 }],
        hazards: [{ x: 320, y: 498, w: 90, h: 12, t: "lava" }, { x: 430, y: 498, w: 90, h: 12, t: "ice" }],
        gems: [{ x: 190, y: 365, t: "fire" }, { x: 600, y: 355, t: "ice" }, { x: 420, y: 235, t: "fire" }, { x: 455, y: 235, t: "ice" }],
        btn: { x: 380, y: 260, w: 46, h: 10 },
        gate: { x: 500, y: 70, w: 18, h: 95 },
        doors: { fire: { x: 120, y: 105 }, ice: { x: 660, y: 105 } }
      },
      {
        plats: [{ x: 0, y: 510, w: 840, h: 50 }, { x: 60, y: 410, w: 170, h: 20 }, { x: 310, y: 350, w: 220, h: 20 }, { x: 610, y: 410, w: 170, h: 20 }, { x: 140, y: 245, w: 180, h: 20 }, { x: 520, y: 245, w: 180, h: 20 }, { x: 300, y: 145, w: 240, h: 20 }],
        hazards: [{ x: 250, y: 498, w: 100, h: 12, t: "ice" }, { x: 490, y: 498, w: 100, h: 12, t: "lava" }],
        gems: [{ x: 130, y: 375, t: "fire" }, { x: 690, y: 375, t: "ice" }, { x: 230, y: 210, t: "ice" }, { x: 610, y: 210, t: "fire" }],
        btn: { x: 400, y: 340, w: 46, h: 10 },
        gate: { x: 410, y: 50, w: 18, h: 95 },
        doors: { fire: { x: 330, y: 85 }, ice: { x: 465, y: 85 } }
      },
      {
        plats: [{ x: 0, y: 510, w: 840, h: 50 }, { x: 150, y: 420, w: 160, h: 20 }, { x: 530, y: 420, w: 160, h: 20 }, { x: 340, y: 330, w: 160, h: 20 }, { x: 100, y: 235, w: 170, h: 20 }, { x: 570, y: 235, w: 170, h: 20 }, { x: 280, y: 155, w: 280, h: 20 }],
        hazards: [{ x: 330, y: 498, w: 180, h: 12, t: "lava" }],
        gems: [{ x: 230, y: 385, t: "fire" }, { x: 610, y: 385, t: "ice" }, { x: 175, y: 200, t: "fire" }, { x: 655, y: 200, t: "ice" }],
        btn: { x: 160, y: 225, w: 46, h: 10 },
        gate: { x: 410, y: 60, w: 18, h: 95 },
        doors: { fire: { x: 315, y: 95 }, ice: { x: 485, y: 95 } }
      }
    ];
    return E.bindCanvasLoop(canvas, hooks, function (cv) {
      const ctx = cv.getContext("2d"), W = cv.width, H = cv.height;
      let lv = 1, score = 0, alive = true, fire, ice, gems, keys = {};
      function load(n) {
        const L = levels[(n - 1) % levels.length];
        fire = { x: 70, y: 460, vx: 0, vy: 0, w: 28, h: 38, g: false };
        ice = { x: 730, y: 460, vx: 0, vy: 0, w: 28, h: 38, g: false };
        gems = L.gems.map(function (gm) { return { x: gm.x, y: gm.y, t: gm.t, ok: false }; });
      }
      load(1);
      function moveHero(h, L, left, right, jump, gateClosed, dt) {
        h.vx = left ? -240 : right ? 240 : 0;
        if (jump && h.g) { h.vy = -560; h.g = false; AFX.bounce(); }
        h.vy += 1180 * dt;
        h.x = Math.max(8, Math.min(W - h.w - 8, h.x + h.vx * dt));
        if (gateClosed && h.x + h.w > L.gate.x && h.x < L.gate.x + L.gate.w && h.y + h.h > L.gate.y && h.y < L.gate.y + L.gate.h) {
          h.x = h.vx >= 0 ? L.gate.x - h.w : L.gate.x + L.gate.w;
        }
        h.y += h.vy * dt; h.g = false;
        L.plats.forEach(function (pl) {
          if (h.vy >= 0 && h.x + h.w > pl.x + 2 && h.x < pl.x + pl.w - 2 && h.y + h.h >= pl.y && h.y + h.h <= pl.y + 24) {
            h.y = pl.y - h.h; h.vy = 0; h.g = true;
          }
        });
      }
      return {
        onKey: function (k, d) { keys[k] = d; },
        update: function (dt) {
          if (!alive) return;
          const L = levels[(lv - 1) % levels.length];
          const onBtn = function (h) { return h.x + h.w > L.btn.x && h.x < L.btn.x + L.btn.w && h.y + h.h >= L.btn.y - 4 && h.y + h.h <= L.btn.y + 18; };
          const gateOpen = onBtn(fire) || onBtn(ice);
          moveHero(fire, L, keys.a || keys.A, keys.d || keys.D, keys.w || keys.W, !gateOpen, dt);
          moveHero(ice, L, keys.ArrowLeft || keys.left, keys.ArrowRight || keys.right, keys.ArrowUp, !gateOpen, dt);
          gems.forEach(function (gm) {
            if (gm.ok) return;
            const h = gm.t === "fire" ? fire : ice;
            if (Math.hypot((h.x + 14) - gm.x, (h.y + 19) - gm.y) < 30) { gm.ok = true; score += 100; AFX.pickup(); }
          });
          let bad = false;
          L.hazards.forEach(function (hz) {
            const victim = hz.t === "lava" ? ice : fire;
            if (victim.x + victim.w > hz.x && victim.x < hz.x + hz.w && victim.y + victim.h > hz.y) bad = true;
          });
          if (bad) { AFX.hit(); load(lv); return; }
          const atDoor = function (h, d) { return Math.hypot((h.x + 14) - (d.x + 22), (h.y + 19) - (d.y + 30)) < 36; };
          if (atDoor(fire, L.doors.fire) && atDoor(ice, L.doors.ice)) {
            score += 300; AFX.levelUp();
            if (lv >= levels.length) { alive = false; hooks.onGameOver(score, lv); return; }
            lv++; load(lv);
          }
          hooks.onHud(score, lv);
        },
        draw: function () {
          const L = levels[(lv - 1) % levels.length];
          const onBtn = function (h) { return h.x + h.w > L.btn.x && h.x < L.btn.x + L.btn.w && h.y + h.h >= L.btn.y - 4 && h.y + h.h <= L.btn.y + 18; };
          const gateOpen = onBtn(fire) || onBtn(ice);
          ctx.fillStyle = "#162447"; ctx.fillRect(0, 0, W, H);
          L.plats.forEach(function (pl) { ctx.fillStyle = "#475569"; ctx.fillRect(pl.x, pl.y, pl.w, pl.h); ctx.fillStyle = "#94a3b8"; ctx.fillRect(pl.x, pl.y, pl.w, 5); });
          L.hazards.forEach(function (hz) { ctx.fillStyle = hz.t === "lava" ? "#f97316" : "#38bdf8"; ctx.fillRect(hz.x, hz.y, hz.w, hz.h); });
          ctx.fillStyle = gateOpen ? "#4ade80" : "#facc15"; ctx.fillRect(L.btn.x, L.btn.y, L.btn.w, L.btn.h);
          if (!gateOpen) { ctx.fillStyle = "#facc15"; ctx.fillRect(L.gate.x, L.gate.y, L.gate.w, L.gate.h); }
          // Doors
          ctx.fillStyle = "#dc2626"; ctx.fillRect(L.doors.fire.x, L.doors.fire.y, 44, 60);
          ctx.fillStyle = "#0284c7"; ctx.fillRect(L.doors.ice.x, L.doors.ice.y, 44, 60);
          ctx.fillStyle = "#fff"; ctx.font = "bold 12px sans-serif"; ctx.textAlign = "center";
          ctx.fillText("ATEŞ", L.doors.fire.x + 22, L.doors.fire.y + 34); ctx.fillText("BUZ", L.doors.ice.x + 22, L.doors.ice.y + 34);
          gems.forEach(function (gm) {
            if (gm.ok) return;
            ctx.fillStyle = gm.t === "fire" ? "#ff5722" : "#22d3ee";
            ctx.beginPath(); ctx.moveTo(gm.x, gm.y - 12); ctx.lineTo(gm.x + 11, gm.y); ctx.lineTo(gm.x, gm.y + 12); ctx.lineTo(gm.x - 11, gm.y); ctx.closePath(); ctx.fill();
          });
          // Heroes
          ctx.fillStyle = "#ff5722"; ctx.beginPath(); ctx.roundRect(fire.x, fire.y, fire.w, fire.h, 12); ctx.fill();
          ctx.fillStyle = "#22d3ee"; ctx.beginPath(); ctx.roundRect(ice.x, ice.y, ice.w, ice.h, 12); ctx.fill();
          ctx.fillStyle = "#fff"; ctx.fillRect(fire.x + 6, fire.y + 10, 6, 6); ctx.fillRect(fire.x + 16, fire.y + 10, 6, 6);
          ctx.fillRect(ice.x + 6, ice.y + 10, 6, 6); ctx.fillRect(ice.x + 16, ice.y + 10, 6, 6);
          ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.fillRect(14, 14, 340, 30); ctx.fillStyle = "#fff"; ctx.textAlign = "left";
          ctx.fillText("Ateş: W/A/D · Buz: Ok Tuşları · Bölüm " + lv + "/3", 24, 34);
        }
      };
    });
  });

  // 16. ALTIN PENALTI
  E.register("altin-penalti", function (container, hooks) {
    const canvas = E.makeCanvas(container, 840, 560);
    return E.bindCanvasLoop(canvas, hooks, function (cv) {
      const ctx = cv.getContext("2d"), W = cv.width, H = cv.height;
      let shots = 0, maxShots = 5, goals = 0, score = 0, ball = { x: W / 2, y: H - 80, tx: W / 2, ty: 200, flying: false, t: 0 };
      let keeper = { x: W / 2, y: 215, tx: W / 2 }, msg = "Kalenin bir köşesine tıkla!", aim = { x: W / 2, y: 170 };
      return {
        onPointer: function (x, y, type) {
          aim = { x: Math.max(185, Math.min(655, x)), y: Math.max(105, Math.min(280, y)) };
          if (type === "down" && !ball.flying && shots < maxShots) {
            ball.flying = true; ball.t = 0; ball.tx = aim.x; ball.ty = aim.y;
            keeper.tx = 220 + Math.random() * 400; AFX.shoot();
          }
        },
        update: function (dt) {
          keeper.x += (keeper.tx - keeper.x) * Math.min(1, dt * 6);
          if (ball.flying) {
            ball.t += dt * 1.9;
            ball.x = W / 2 + (ball.tx - W / 2) * ball.t;
            ball.y = (H - 80) + (ball.ty - (H - 80)) * ball.t;
            if (ball.t >= 1) {
              ball.flying = false; shots++;
              const saved = Math.abs(ball.x - keeper.x) < 58 && ball.y > 140;
              if (saved) { msg = "KURTARDI!"; AFX.hit(); }
              else { goals++; score += 200; msg = "GOOOOL!"; AFX.levelUp(); }
              hooks.onHud(score, goals);
              setTimeout(function () { ball.x = W / 2; ball.y = H - 80; keeper.tx = W / 2; if (shots >= maxShots) hooks.onGameOver(score, goals); else msg = "Kalan atış: " + (maxShots - shots); }, 750);
            }
          }
        },
        draw: function () {
          ctx.fillStyle = "#0ea5e9"; ctx.fillRect(0, 0, W, 240);
          ctx.fillStyle = "#16a34a"; ctx.fillRect(0, 240, W, H - 240);
          ctx.fillStyle = "rgba(255,255,255,0.18)"; ctx.fillRect(170, 95, 500, 195);
          ctx.strokeStyle = "#fff"; ctx.lineWidth = 10; ctx.strokeRect(170, 95, 500, 195);
          // Net lines
          ctx.strokeStyle = "rgba(255,255,255,0.35)"; ctx.lineWidth = 2;
          for (let x = 220; x < 670; x += 50) { ctx.beginPath(); ctx.moveTo(x, 95); ctx.lineTo(x, 290); ctx.stroke(); }
          for (let y = 140; y < 290; y += 45) { ctx.beginPath(); ctx.moveTo(170, y); ctx.lineTo(670, y); ctx.stroke(); }
          // Keeper
          ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.roundRect(keeper.x - 28, keeper.y - 36, 56, 72, 14); ctx.fill();
          ctx.fillStyle = "#111"; ctx.beginPath(); ctx.arc(keeper.x, keeper.y - 50, 16, 0, 6.28); ctx.fill();
          // Aim target
          if (!ball.flying) { ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(aim.x, aim.y, 18, 0, 6.28); ctx.stroke(); }
          // Ball
          const br = ball.flying ? 26 - ball.t * 12 : 26;
          ctx.fillStyle = "#fff"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(ball.x, ball.y, br, 0, 6.28); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.fillRect(W / 2 - 160, 20, 320, 38); ctx.fillStyle = "#fff"; ctx.font = "bold 18px sans-serif"; ctx.textAlign = "center"; ctx.fillText(msg, W / 2, 46);
        }
      };
    });
  });

  // 17. TURBO HAVA HOKEYİ (1K / 2K)
  E.register("turbo-hava-hokeyi", function (container, hooks) {
    let twoP = false;
    const bar = document.createElement("div"); bar.className = "mode-bar";
    bar.innerHTML = `<button type="button" class="mini-pill-btn is-on" data-m="1">1K (Bilgisayara Karşı)</button><button type="button" class="mini-pill-btn" data-m="2">2K (W/S & ↑/↓)</button>`;
    container.innerHTML = ""; container.appendChild(bar);
    const cv = document.createElement("canvas"); cv.width = 840; cv.height = 510; cv.className = "glp-canvas"; container.appendChild(cv);
    bar.querySelectorAll("button").forEach(function (b) {
      b.addEventListener("click", function () { twoP = b.getAttribute("data-m") === "2"; bar.querySelectorAll("button").forEach(x => x.classList.toggle("is-on", x === b)); });
    });
    return E.bindCanvasLoop(cv, hooks, function (c) {
      const ctx = c.getContext("2d"), W = c.width, H = c.height;
      let p1 = { x: 64, y: H / 2 }, p2 = { x: W - 64, y: H / 2 }, puck = { x: W / 2, y: H / 2, vx: 320, vy: 190 }, s1 = 0, s2 = 0, keys = {}, alive = true;
      function resetPuck(dir) { puck = { x: W / 2, y: H / 2, vx: dir * 320, vy: (Math.random() - 0.5) * 260 }; }
      return {
        onKey: function (k, d) { keys[k] = d; },
        onPointer: function (_x, y) { p1.y = Math.max(46, Math.min(H - 46, y)); },
        update: function (dt) {
          if (!alive) return;
          if (keys.w || keys.W) p1.y -= 420 * dt; if (keys.s || keys.S) p1.y += 420 * dt;
          if (twoP) { if (keys.ArrowUp) p2.y -= 420 * dt; if (keys.ArrowDown) p2.y += 420 * dt; }
          else p2.y += Math.sign(puck.y - p2.y) * Math.min(Math.abs(puck.y - p2.y), 290 * dt);
          p1.y = Math.max(46, Math.min(H - 46, p1.y)); p2.y = Math.max(46, Math.min(H - 46, p2.y));
          puck.x += puck.vx * dt; puck.y += puck.vy * dt;
          if (puck.y < 20 || puck.y > H - 20) { puck.vy *= -1; AFX.bounce(); }
          [p1, p2].forEach(function (m, i) {
            if (Math.hypot(puck.x - m.x, puck.y - m.y) < 42) {
              puck.vx = (i === 0 ? 1 : -1) * Math.min(620, Math.abs(puck.vx) * 1.06 + 40);
              puck.vy = (puck.y - m.y) * 6; AFX.bounce();
            }
          });
          if (puck.x < 0) { s2++; AFX.hit(); resetPuck(1); }
          if (puck.x > W) { s1++; AFX.pickup(); resetPuck(-1); }
          hooks.onHud(s1 * 100, s2);
          if (s1 >= 7 || s2 >= 7) { alive = false; hooks.onGameOver(s1 * 100, s1 > s2 ? 1 : 2); }
        },
        draw: function () {
          ctx.fillStyle = "#e0f2fe"; ctx.fillRect(0, 0, W, H);
          ctx.strokeStyle = "#3b83f7"; ctx.lineWidth = 8; ctx.strokeRect(6, 6, W - 12, H - 12);
          ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(W / 2, 6); ctx.lineTo(W / 2, H - 6); ctx.stroke();
          ctx.beginPath(); ctx.arc(W / 2, H / 2, 64, 0, 6.28); ctx.stroke();
          ctx.fillStyle = "#0f172a"; ctx.font = "900 36px sans-serif"; ctx.textAlign = "center"; ctx.fillText(s1 + "  -  " + s2, W / 2, 54);
          ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(p1.x, p1.y, 28, 0, 6.28); ctx.fill(); ctx.strokeStyle = "#fff"; ctx.lineWidth = 4; ctx.stroke();
          ctx.fillStyle = "#22c55e"; ctx.beginPath(); ctx.arc(p2.x, p2.y, 28, 0, 6.28); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(puck.x, puck.y, 16, 0, 6.28); ctx.fill();
        }
      };
    });
  });

  // 18. DÖRTLÜ SIRA (Connect 4 — 1K / 2K)
  E.register("dortlu-sira", function (container, hooks) {
    const R = 6, C = 7;
    let twoP = false, board = [], turn = 1, over = false, msg = "";
    container.innerHTML = `<div class="dom-game c4-wrap"><div class="mode-bar"><button type="button" class="mini-pill-btn is-on" data-m="1">1K (Bot)</button><button type="button" class="mini-pill-btn" data-m="2">2K (Arkadaş)</button><span id="c4-msg"></span></div><div class="c4-grid" id="c4g"></div></div>`;
    const grid = container.querySelector("#c4g"), mEl = container.querySelector("#c4-msg");
    container.querySelectorAll("[data-m]").forEach(function (b) { b.addEventListener("click", function () { twoP = b.getAttribute("data-m") === "2"; container.querySelectorAll("[data-m]").forEach(x => x.classList.toggle("is-on", x === b)); init(); }); });
    function init() { board = Array.from({ length: R }, function () { return Array(C).fill(0); }); turn = 1; over = false; msg = "Sıra: 🔴 Oyuncu 1"; draw(); }
    function win(p) {
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
        if (board[r][c] !== p) continue;
        if (c + 3 < C && board[r][c + 1] === p && board[r][c + 2] === p && board[r][c + 3] === p) return true;
        if (r + 3 < R && board[r + 1][c] === p && board[r + 2][c] === p && board[r + 3][c] === p) return true;
        if (r + 3 < R && c + 3 < C && board[r + 1][c + 1] === p && board[r + 2][c + 2] === p && board[r + 3][c + 3] === p) return true;
        if (r + 3 < R && c - 3 >= 0 && board[r + 1][c - 1] === p && board[r + 2][c - 2] === p && board[r + 3][c - 3] === p) return true;
      }
      return false;
    }
    function drop(col) {
      if (over) return false;
      for (let r = R - 1; r >= 0; r--) {
        if (!board[r][col]) {
          board[r][col] = turn; AFX.click();
          if (win(turn)) { over = true; msg = (turn === 1 ? "🔴 Oyuncu 1" : "🟡 Oyuncu 2") + " kazandı!"; AFX.levelUp(); hooks.onGameOver(turn === 1 ? 500 : 150, 1); }
          else { turn = turn === 1 ? 2 : 1; msg = "Sıra: " + (turn === 1 ? "🔴 Oyuncu 1" : "🟡 Oyuncu 2"); }
          draw();
          return true;
        }
      }
      return false;
    }
    function bot() {
      if (over || turn !== 2 || twoP) return;
      const valid = []; for (let c = 0; c < C; c++) if (!board[0][c]) valid.push(c);
      if (!valid.length) return;
      setTimeout(function () { drop(valid[Math.floor(Math.random() * valid.length)]); }, 280);
    }
    function draw() {
      mEl.textContent = msg;
      let html = "";
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
        const v = board[r][c];
        html += `<button type="button" class="c4-cell ${v === 1 ? "p1" : v === 2 ? "p2" : ""}" data-col="${c}"></button>`;
      }
      grid.innerHTML = html;
      grid.querySelectorAll("button").forEach(function (b) { b.addEventListener("click", function () { if (drop(Number(b.getAttribute("data-col"))) && !twoP) bot(); }); });
    }
    init();
    return { pause: function () {}, resume: function () {}, restart: init, destroy: function () {} };
  });
})();
