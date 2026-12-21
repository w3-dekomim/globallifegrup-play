// Global Life Play — Arcade, Araba & Beceri Oyunları (Otoyol Yarışı, Park Ustası, Meyve Yılanı, Gökyüzü Zıplayışı, Meyve Kesme)
(function () {
  "use strict";
  const E = window.GLG_ENGINES;
  const AFX = E.AudioFX;

  // 5. OTOYOL YARIŞI
  E.register("otoyol-yarisi", function (container, hooks) {
    const canvas = E.makeCanvas(container, 840, 560);
    return E.bindCanvasLoop(canvas, hooks, function (cv) {
      const ctx = cv.getContext("2d"), W = cv.width, H = cv.height;
      const roadL = 170, roadW = 500, lanes = 4, laneW = roadW / lanes;
      let lane = 1, px = roadL + laneW * 1.5, py = H - 102, cars = [], coins = [], score = 0, lv = 1, nitro = false, scroll = 0, spT = 0, cT = 0, t = 0, alive = true;
      const colors = ["#22c55e", "#f59e0b", "#8b5cf6", "#06b6d4", "#ec4899"];
      function targetX(l) { return roadL + l * laneW + laneW / 2; }
      return {
        onKey: function (k, d) {
          if (d && (k === "ArrowLeft" || k === "a" || k === "A" || k === "left")) lane = Math.max(0, lane - 1);
          if (d && (k === "ArrowRight" || k === "d" || k === "D" || k === "right")) lane = Math.min(lanes - 1, lane + 1);
          if (k === "ArrowUp" || k === "w" || k === "W" || k === " ") nitro = d;
        },
        onPointer: function (x, _y, type) { if (type === "down" || type === "move") { const l = Math.floor((x - roadL) / laneW); if (l >= 0 && l < lanes) lane = l; } },
        fire: function () { nitro = true; setTimeout(function () { nitro = false; }, 350); },
        update: function (dt) {
          if (!alive) return;
          t += dt; lv = 1 + Math.floor(t / 15);
          const spd = (290 + lv * 36) * (nitro ? 1.55 : 1);
          scroll = (scroll + spd * dt) % 64;
          score += dt * (nitro ? 38 : 20);
          px += (targetX(lane) - px) * Math.min(1, dt * 14);
          spT -= dt;
          if (spT <= 0) {
            const cl = Math.floor(Math.random() * lanes);
            if (!cars.some(function (c) { return c.lane === cl && c.y < 140; })) {
              cars.push({ lane: cl, x: targetX(cl), y: -90, h: 86, w: 50, spd: 80 + Math.random() * 90, col: colors[Math.floor(Math.random() * colors.length)], passed: false });
            }
            spT = Math.max(0.45, 1.05 - lv * 0.06);
          }
          cT -= dt;
          if (cT <= 0) { const cl = Math.floor(Math.random() * lanes); coins.push({ x: targetX(cl), y: -24 }); cT = 1.6; }
          for (let i = cars.length - 1; i >= 0; i--) {
            const c = cars[i]; c.y += (spd - c.spd) * dt;
            if (Math.abs(px - c.x) < 42 && Math.abs(py - c.y) < 76) { alive = false; AFX.fail(); hooks.onGameOver(Math.floor(score), lv); return; }
            if (!c.passed && c.y > py + 50) { c.passed = true; score += 25; }
            if (c.y > H + 110) cars.splice(i, 1);
          }
          for (let i = coins.length - 1; i >= 0; i--) {
            const b = coins[i]; b.y += spd * dt;
            if ((px - b.x) ** 2 + (py - b.y) ** 2 < 36 * 36) { score += 100; AFX.pickup(); coins.splice(i, 1); }
            else if (b.y > H + 40) coins.splice(i, 1);
          }
          hooks.onHud(Math.floor(score), lv);
        },
        draw: function () {
          ctx.fillStyle = "#3ba55d"; ctx.fillRect(0, 0, W, H);
          ctx.fillStyle = "#334155"; ctx.fillRect(roadL, 0, roadW, H);
          ctx.fillStyle = "#facc15"; ctx.fillRect(roadL - 10, 0, 10, H); ctx.fillRect(roadL + roadW, 0, 10, H);
          ctx.strokeStyle = "rgba(255,255,255,0.72)"; ctx.lineWidth = 4; ctx.setLineDash([28, 36]); ctx.lineDashOffset = -scroll;
          for (let l = 1; l < lanes; l++) { ctx.beginPath(); ctx.moveTo(roadL + l * laneW, 0); ctx.lineTo(roadL + l * laneW, H); ctx.stroke(); }
          ctx.setLineDash([]);
          coins.forEach(function (b) { ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(b.x, b.y, 14, 0, 6.28); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = "bold 14px sans-serif"; ctx.textAlign = "center"; ctx.fillText("★", b.x, b.y + 5); });
          cars.forEach(function (c) {
            ctx.fillStyle = c.col; ctx.beginPath(); ctx.roundRect(c.x - 26, c.y - 44, 52, 88, 12); ctx.fill();
            ctx.fillStyle = "#bae6fd"; ctx.beginPath(); ctx.roundRect(c.x - 19, c.y - 20, 38, 22, 6); ctx.fill();
            ctx.fillStyle = "#fef08a"; ctx.fillRect(c.x - 20, c.y + 38, 10, 5); ctx.fillRect(c.x + 10, c.y + 38, 10, 5);
          });
          ctx.fillStyle = nitro ? "#f97316" : "#ef4444"; ctx.beginPath(); ctx.roundRect(px - 27, py - 46, 54, 92, 13); ctx.fill();
          ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.roundRect(px - 20, py - 24, 40, 24, 6); ctx.fill();
          ctx.fillStyle = "rgba(255,255,255,0.28)"; ctx.fillRect(px - 7, py - 45, 14, 90);
          ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.fillRect(16, 16, 136, 36); ctx.fillStyle = "#fff"; ctx.font = "bold 14px sans-serif"; ctx.textAlign = "left";
          ctx.fillText(nitro ? "TURBO AKTİF!" : "TURBO: ↑ / Boşluk", 26, 39);
        }
      };
    });
  });

  // 6. PARK USTASI
  E.register("park-ustasi", function (container, hooks) {
    const canvas = E.makeCanvas(container, 840, 560);
    const levels = [
      { start: { x: 140, y: 420, a: -1.57 }, bay: { x: 640, y: 120, w: 92, h: 132 }, walls: [{ x: 320, y: 190, w: 46, h: 250 }, { x: 520, y: 90, w: 42, h: 150 }] },
      { start: { x: 130, y: 140, a: 0 }, bay: { x: 660, y: 390, w: 96, h: 130 }, walls: [{ x: 260, y: 240, w: 300, h: 46 }, { x: 560, y: 370, w: 36, h: 150 }] },
      { start: { x: 420, y: 470, a: -1.57 }, bay: { x: 160, y: 110, w: 96, h: 130 }, walls: [{ x: 290, y: 160, w: 280, h: 44 }, { x: 120, y: 300, w: 210, h: 42 }, { x: 520, y: 300, w: 210, h: 42 }] },
      { start: { x: 120, y: 460, a: 0 }, bay: { x: 680, y: 110, w: 92, h: 128 }, walls: [{ x: 270, y: 100, w: 42, h: 240 }, { x: 440, y: 220, w: 42, h: 240 }, { x: 600, y: 90, w: 36, h: 190 }] }
    ];
    return E.bindCanvasLoop(canvas, hooks, function (cv) {
      const ctx = cv.getContext("2d"), W = cv.width, H = cv.height;
      let lv = 1, score = 0, car = { x: 140, y: 420, a: -1.57, v: 0 }, hold = 0, keys = { u: false, d: false, l: false, r: false }, alive = true;
      function load(n) { const L = levels[(n - 1) % levels.length]; car = { x: L.start.x, y: L.start.y, a: L.start.a, v: 0 }; hold = 0; }
      load(lv);
      return {
        onKey: function (k, d) {
          if (k === "ArrowUp" || k === "w" || k === "W") keys.u = d;
          if (k === "ArrowDown" || k === "s" || k === "S") keys.d = d;
          if (k === "ArrowLeft" || k === "a" || k === "A" || k === "left") keys.l = d;
          if (k === "ArrowRight" || k === "d" || k === "D" || k === "right") keys.r = d;
        },
        update: function (dt) {
          if (!alive) return;
          const L = levels[(lv - 1) % levels.length];
          if (keys.u) car.v = Math.min(220, car.v + 360 * dt);
          else if (keys.d) car.v = Math.max(-130, car.v - 340 * dt);
          else car.v *= Math.pow(0.08, dt);
          if (Math.abs(car.v) > 8) {
            const dir = car.v >= 0 ? 1 : -1;
            if (keys.l) car.a -= 2.4 * dir * dt;
            if (keys.r) car.a += 2.4 * dir * dt;
          }
          car.x += Math.cos(car.a) * car.v * dt;
          car.y += Math.sin(car.a) * car.v * dt;
          let hit = car.x < 26 || car.x > W - 26 || car.y < 26 || car.y > H - 26;
          L.walls.forEach(function (w) { if (car.x + 22 > w.x && car.x - 22 < w.x + w.w && car.y + 22 > w.y && car.y - 22 < w.y + w.h) hit = true; });
          if (hit) { AFX.hit(); car.v = -car.v * 0.4; car.x += Math.cos(car.a) * car.v * dt * 2; car.y += Math.sin(car.a) * car.v * dt * 2; }
          const inBay = car.x > L.bay.x && car.x < L.bay.x + L.bay.w && car.y > L.bay.y && car.y < L.bay.y + L.bay.h && Math.abs(car.v) < 28;
          if (inBay) {
            hold += dt;
            if (hold >= 0.9) {
              score += 250 * lv; AFX.levelUp();
              if (lv >= levels.length) { alive = false; hooks.onGameOver(score, lv); return; }
              lv++; load(lv);
            }
          } else hold = 0;
          hooks.onHud(score, lv);
        },
        draw: function () {
          const L = levels[(lv - 1) % levels.length];
          ctx.fillStyle = "#64748b"; ctx.fillRect(0, 0, W, H);
          ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 4; ctx.strokeRect(14, 14, W - 28, H - 28);
          ctx.fillStyle = hold > 0 ? "rgba(74,222,128,0.45)" : "rgba(34,197,94,0.25)";
          ctx.fillRect(L.bay.x, L.bay.y, L.bay.w, L.bay.h);
          ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 5; ctx.strokeRect(L.bay.x, L.bay.y, L.bay.w, L.bay.h);
          ctx.fillStyle = "#bbf7d0"; ctx.font = "900 42px sans-serif"; ctx.textAlign = "center"; ctx.fillText("P", L.bay.x + L.bay.w / 2, L.bay.y + L.bay.h / 2 + 14);
          L.walls.forEach(function (w) { ctx.fillStyle = "#ef4444"; ctx.fillRect(w.x, w.y, w.w, w.h); ctx.fillStyle = "#fff"; for (let sx = w.x; sx < w.x + w.w; sx += 28) ctx.fillRect(sx, w.y, 12, 8); });
          ctx.save(); ctx.translate(car.x, car.y); ctx.rotate(car.a);
          ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.roundRect(-34, -19, 68, 38, 9); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#0ea5e9"; ctx.fillRect(4, -13, 16, 26);
          ctx.fillStyle = "#fef08a"; ctx.fillRect(30, -14, 5, 8); ctx.fillRect(30, 6, 5, 8);
          ctx.restore();
          ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.fillRect(24, 24, 220, 34); ctx.fillStyle = "#fff"; ctx.font = "bold 14px sans-serif"; ctx.textAlign = "left";
          ctx.fillText(hold > 0 ? "SABİT DUR... " + Math.round(hold * 110) + "%" : "↑↓ Gaz/Geri · ←→ Direksiyon", 34, 46);
        }
      };
    });
  });

  // 7. MEYVE YILANI
  E.register("meyve-yilani", function (container, hooks) {
    const canvas = E.makeCanvas(container, 840, 560);
    return E.bindCanvasLoop(canvas, hooks, function (cv) {
      const ctx = cv.getContext("2d"), W = cv.width, H = cv.height, cell = 28, cols = Math.floor(W / cell), rows = Math.floor(H / cell);
      let snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }], dir = { x: 1, y: 0 }, next = { x: 1, y: 0 };
      let apple = { x: 18, y: 10 }, score = 0, lv = 1, acc = 0, alive = true;
      function place() { apple = { x: Math.floor(Math.random() * cols), y: Math.floor(Math.random() * rows) }; if (snake.some(function (s) { return s.x === apple.x && s.y === apple.y; })) place(); }
      return {
        onKey: function (k, d) {
          if (!d) return;
          if ((k === "ArrowUp" || k === "w" || k === "W") && dir.y === 0) next = { x: 0, y: -1 };
          if ((k === "ArrowDown" || k === "s" || k === "S") && dir.y === 0) next = { x: 0, y: 1 };
          if ((k === "ArrowLeft" || k === "a" || k === "A" || k === "left") && dir.x === 0) next = { x: -1, y: 0 };
          if ((k === "ArrowRight" || k === "d" || k === "D" || k === "right") && dir.x === 0) next = { x: 1, y: 0 };
        },
        update: function (dt) {
          if (!alive) return;
          acc += dt; const step = Math.max(0.065, 0.145 - (lv - 1) * 0.01);
          if (acc < step) return; acc = 0; dir = next;
          const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
          if (head.x < 0 || head.x >= cols || head.y < 0 || head.y >= rows || snake.some(function (s) { return s.x === head.x && s.y === head.y; })) {
            alive = false; AFX.fail(); hooks.onGameOver(score, lv); return;
          }
          snake.unshift(head);
          if (head.x === apple.x && head.y === apple.y) { score += 50; lv = 1 + Math.floor(score / 250); AFX.pickup(); place(); }
          else snake.pop();
          hooks.onHud(score, lv);
        },
        draw: function () {
          for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) { ctx.fillStyle = (x + y) % 2 === 0 ? "#84cc16" : "#78c112"; ctx.fillRect(x * cell, y * cell, cell, cell); }
          ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(apple.x * cell + cell / 2, apple.y * cell + cell / 2, cell * 0.42, 0, 6.28); ctx.fill();
          ctx.fillStyle = "#166534"; ctx.fillRect(apple.x * cell + 12, apple.y * cell + 1, 5, 7);
          snake.forEach(function (s, i) { ctx.fillStyle = i === 0 ? "#0f766e" : "#15803d"; ctx.beginPath(); ctx.roundRect(s.x * cell + 2, s.y * cell + 2, cell - 4, cell - 4, 8); ctx.fill(); });
          const h = snake[0]; ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(h.x * cell + 9, h.y * cell + 10, 3.5, 0, 6.28); ctx.arc(h.x * cell + 19, h.y * cell + 10, 3.5, 0, 6.28); ctx.fill();
        }
      };
    });
  });

  // 8. GÖKYÜZÜ ZIPLAYIŞI
  E.register("gokyuzu-ziplayisi", function (container, hooks) {
    const canvas = E.makeCanvas(container, 840, 560);
    return E.bindCanvasLoop(canvas, hooks, function (cv) {
      const ctx = cv.getContext("2d"), W = cv.width, H = cv.height;
      let p = { x: W / 2, y: H - 120, vx: 0, vy: -520 }, plats = [], maxAlt = 0, score = 0, lv = 1, alive = true, keys = { l: false, r: false };
      for (let i = 0; i < 11; i++) plats.push({ x: i === 0 ? W / 2 - 55 : 50 + Math.random() * (W - 210), y: H - 40 - i * 52, w: 112, type: i > 2 && Math.random() < 0.22 ? "spring" : (i > 3 && Math.random() < 0.2 ? "move" : "normal"), dir: 1 });
      return {
        onKey: function (k, d) { if (k === "ArrowLeft" || k === "a" || k === "A" || k === "left") keys.l = d; if (k === "ArrowRight" || k === "d" || k === "D" || k === "right") keys.r = d; },
        onPointer: function (x) { p.x = Math.max(20, Math.min(W - 20, x)); },
        update: function (dt) {
          if (!alive) return;
          if (keys.l) p.x -= 440 * dt; if (keys.r) p.x += 440 * dt;
          if (p.x < -16) p.x = W + 16; if (p.x > W + 16) p.x = -16;
          p.vy += 1080 * dt; p.y += p.vy * dt;
          plats.forEach(function (pl) { if (pl.type === "move") { pl.x += pl.dir * 95 * dt; if (pl.x < 16 || pl.x + pl.w > W - 16) pl.dir *= -1; } });
          if (p.vy > 0) {
            plats.forEach(function (pl) {
              if (p.x + 16 > pl.x && p.x - 16 < pl.x + pl.w && p.y + 22 >= pl.y && p.y + 22 <= pl.y + 18) {
                p.vy = pl.type === "spring" ? -860 : -570;
                if (pl.type === "spring") AFX.levelUp(); else AFX.bounce();
              }
            });
          }
          if (p.y < H * 0.44) {
            const diff = H * 0.44 - p.y; p.y = H * 0.44; maxAlt += diff; score = Math.floor(maxAlt / 4); lv = 1 + Math.floor(score / 250);
            plats.forEach(function (pl) { pl.y += diff; });
            plats = plats.filter(function (pl) { return pl.y < H + 30; });
            while (plats.length < 11) {
              const topY = Math.min.apply(null, plats.map(function (pl) { return pl.y; }));
              plats.push({ x: 30 + Math.random() * (W - 170), y: topY - (48 + Math.random() * 34), w: 112, type: Math.random() < 0.16 ? "spring" : (Math.random() < 0.25 ? "move" : "normal"), dir: Math.random() > 0.5 ? 1 : -1 });
            }
          }
          if (p.y > H + 50) { alive = false; AFX.fail(); hooks.onGameOver(score, lv); }
          hooks.onHud(score, lv);
        },
        draw: function () {
          const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#38bdf8"); g.addColorStop(1, "#e0f2fe"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
          plats.forEach(function (pl) {
            ctx.fillStyle = pl.type === "spring" ? "#f59e0b" : (pl.type === "move" ? "#3b83f7" : "#22c55e");
            ctx.beginPath(); ctx.roundRect(pl.x, pl.y, pl.w, 16, 8); ctx.fill();
            if (pl.type === "spring") { ctx.fillStyle = "#ef4444"; ctx.fillRect(pl.x + pl.w / 2 - 14, pl.y - 8, 28, 8); }
          });
          ctx.fillStyle = "#ff6b6b"; ctx.strokeStyle = "#fff"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(p.x, p.y, 22, 0, 6.28); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#111"; ctx.beginPath(); ctx.arc(p.x - 7, p.y - 4, 3.5, 0, 6.28); ctx.arc(p.x + 7, p.y - 4, 3.5, 0, 6.28); ctx.fill();
        }
      };
    });
  });

  // 9. MEYVE KESME
  E.register("meyve-kesme", function (container, hooks) {
    const canvas = E.makeCanvas(container, 840, 560);
    return E.bindCanvasLoop(canvas, hooks, function (cv) {
      const ctx = cv.getContext("2d"), W = cv.width, H = cv.height;
      let items = [], trail = [], score = 0, lives = 3, lv = 1, spT = 0.4, alive = true, slicing = false;
      const kinds = [{ c: "#ef4444", r: 28, pts: 15 }, { c: "#f97316", r: 26, pts: 15 }, { c: "#22c55e", r: 32, pts: 20 }, { c: "#facc15", r: 24, pts: 25 }];
      function sliceAt(x, y) {
        trail.push({ x: x, y: y, life: 0.2 });
        for (let i = items.length - 1; i >= 0; i--) {
          const it = items[i];
          if ((it.x - x) ** 2 + (it.y - y) ** 2 < (it.r + 16) ** 2) {
            if (it.bomb) { alive = false; AFX.fail(); hooks.onGameOver(score, lv); return; }
            score += it.pts; lv = 1 + Math.floor(score / 250); AFX.pickup(); items.splice(i, 1);
          }
        }
      }
      return {
        onPointer: function (x, y, type, down) { if (type === "down") slicing = true; if (type === "up") slicing = false; if (slicing || down) sliceAt(x, y); },
        update: function (dt) {
          if (!alive) return;
          spT -= dt;
          if (spT <= 0) {
            const count = 1 + (Math.random() < 0.45 ? 1 : 0);
            for (let i = 0; i < count; i++) {
              const isBomb = Math.random() < 0.16;
              const k = kinds[Math.floor(Math.random() * kinds.length)];
              items.push({ x: 110 + Math.random() * (W - 220), y: H + 30, vx: (Math.random() - 0.5) * 180, vy: -(560 + Math.random() * 140), r: isBomb ? 26 : k.r, c: isBomb ? "#111827" : k.c, pts: k.pts, bomb: isBomb });
            }
            spT = Math.max(0.65, 1.35 - lv * 0.08);
          }
          for (let i = items.length - 1; i >= 0; i--) {
            const it = items[i]; it.x += it.vx * dt; it.y += it.vy * dt; it.vy += 590 * dt;
            if (it.y > H + 60 && it.vy > 0) {
              items.splice(i, 1);
              if (!it.bomb) { lives--; AFX.hit(); if (lives <= 0) { alive = false; AFX.fail(); hooks.onGameOver(score, lv); return; } }
            }
          }
          for (let i = trail.length - 1; i >= 0; i--) { trail[i].life -= dt; if (trail[i].life <= 0) trail.splice(i, 1); }
          hooks.onHud(score, lv);
        },
        draw: function () {
          const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#7c2d12"); g.addColorStop(1, "#b45309"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
          for (let i = 0; i < 3; i++) { ctx.fillStyle = i < lives ? "#4ade80" : "rgba(255,255,255,0.2)"; ctx.beginPath(); ctx.arc(30 + i * 26, 28, 9, 0, 6.28); ctx.fill(); }
          items.forEach(function (it) {
            ctx.fillStyle = it.c; ctx.beginPath(); ctx.arc(it.x, it.y, it.r, 0, 6.28); ctx.fill();
            ctx.strokeStyle = it.bomb ? "#ef4444" : "#fff"; ctx.lineWidth = 3; ctx.stroke();
            if (it.bomb) { ctx.fillStyle = "#ef4444"; ctx.font = "bold 20px sans-serif"; ctx.textAlign = "center"; ctx.fillText("💣", it.x, it.y + 7); }
          });
          if (trail.length > 1) { ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 6; ctx.lineCap = "round"; ctx.beginPath(); trail.forEach(function (t, i) { if (!i) ctx.moveTo(t.x, t.y); else ctx.lineTo(t.x, t.y); }); ctx.stroke(); }
        }
      };
    });
  });
})();
