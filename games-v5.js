// Global Life Play v5.0.0 — Özgün Oyun: Çöp Adam Parkur (60fps, Çift Zıplama, Kombo & Parallax)
(function () {
  "use strict";
  if (!window.GLG_CATALOG || !window.GLG_ENGINES) return;

  function makeSvg(body, w, h) {
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`
    );
  }

  function cover(mode) {
    const W = mode === "hero" ? 780 : mode === "wide" ? 328 : 300;
    const H = mode === "hero" ? 320 : mode === "wide" ? 200 : 300;
    const s = mode === "hero" ? 1.15 : mode === "wide" ? 0.72 : 1;
    const cx = W * 0.48, cy = H * 0.56;
    const body =
      `<defs><linearGradient id="sp-${mode}" x1="0" y1="0" x2="0" y2="1">` +
      `<stop offset="0%" stop-color="#0f172a"/><stop offset="52%" stop-color="#4c1d95"/><stop offset="100%" stop-color="#f97316"/>` +
      `</linearGradient></defs>` +
      `<rect width="${W}" height="${H}" fill="url(#sp-${mode})"/>` +
      `<circle cx="${W*0.76}" cy="${H*0.28}" r="${44*s}" fill="#fde047" opacity="0.92"/>` +
      `<rect x="0" y="${H*0.78}" width="${W*0.42}" height="${H*0.25}" rx="8" fill="#1e293b"/>` +
      `<rect x="${W*0.56}" y="${H*0.66}" width="${W*0.46}" height="${H*0.38}" rx="8" fill="#0f172a"/>` +
      `<rect x="0" y="${H*0.78}" width="${W*0.42}" height="${7*s}" fill="#38bdf8"/>` +
      `<rect x="${W*0.56}" y="${H*0.66}" width="${W*0.46}" height="${7*s}" fill="#facc15"/>` +
      `<circle cx="${W*0.50}" cy="${H*0.48}" r="${12*s}" fill="#fde047" stroke="#fff" stroke-width="3"/>` +
      `<circle cx="${W*0.60}" cy="${H*0.42}" r="${12*s}" fill="#fde047" stroke="#fff" stroke-width="3"/>` +
      `<g transform="translate(${cx-18*s},${cy-12*s}) rotate(-14) scale(${s})" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none">` +
      `<circle cx="0" cy="-34" r="11" fill="#22d3ee" stroke="#fff" stroke-width="4"/>` +
      `<line x1="0" y1="-22" x2="0" y2="12"/>` +
      `<path d="M0,-12 L-22,-22"/><path d="M0,-12 L24,-24"/>` +
      `<path d="M0,12 L-22,28"/><path d="M0,12 L22,18 L34,34"/>` +
      `<path d="M-4,-20 Q-28,-26 -42,-12" stroke="#f43f5e" stroke-width="6"/>` +
      `</g>` +
      `<rect x="0" y="0" width="${W}" height="${H}" fill="none" stroke="#fff" stroke-opacity="0.25" stroke-width="4"/>`;
    return makeSvg(body, W, H);
  }

  window.GLG_CATALOG.GAMES.unshift({
    id: "stick-parkour",
    slug: "cop-adam-parkur",
    title: "Çöp Adam Parkur",
    engine: "v5",
    provider: "Global Life Play (v5)",
    isBuiltin: true,
    isExternal: false,
    width: 840,
    height: 520,
    isPortrait: false,
    aspectRatio: "840 / 520",
    primaryCategory: "platform",
    categories: ["platform", "macera", "aksiyon", "beceri", "arcade"],
    collections: ["recommended", "popular", "new"],
    featured: true,
    descTr: "Çatılar üzerinde çift zıplama yap, kırmızı lazer dikenlerden sıyrıl, altınları toplayarak kombo rekoru kır! (v5.0 özel oyun — sıfır reklam).",
    descEn: "Double-jump across neon sunset rooftops, dodge spikes, grab coins and rack up parkour combos! (v5.0 exclusive — zero ads).",
    controlsTr: "Boşluk / ↑ / W / Tıklama zıpla (2x havada takla)",
    controlsEn: "Space / ↑ / W / Click to jump (double-jump flip)",
    releaseDate: "2026-12-21",
    basePlays: 23140,
    baseLikes: 2040,
    baseDislikes: 92,
    ageRating: "6+",
    thumbSquare: cover("square"),
    thumbWide: cover("wide"),
    thumbHero: cover("hero"),
    fallbackThumb: cover("square")
  });

  window.GLG_ENGINES.register("stick-parkour", function (container, hooks) {
    const cv = window.GLG_ENGINES.makeCanvas(container, 840, 520);
    const fx = window.GLG_ENGINES.AudioFX;
    return window.GLG_ENGINES.bindCanvasLoop(cv, hooks, function (canvas) {
      const ctx = canvas.getContext("2d");
      const W = canvas.width, H = canvas.height;
      let plats = [
        { x: -20, y: 390, w: 460, h: 180, c: "#38bdf8", spike: false },
        { x: 520, y: 360, w: 320, h: 210, c: "#facc15", spike: false },
        { x: 930, y: 320, w: 340, h: 250, c: "#4ade80", spike: true }
      ];
      let coins = [], parts = [], pops = [], scarf = [];
      let py = 320, px = 175, vy = 0, jumps = 0, grounded = true, coyote = 0, jumpBuf = 0;
      let speed = 320, dist = 0, score = 0, combo = 1, comboT = 0, runAnim = 0, spin = 0;
      let alive = true, cloudOff = 0;

      function spawnCoinsFor(p) {
        const n = 2 + Math.floor(Math.random() * 3);
        const startX = p.x + 48;
        const arc = Math.random() > 0.45 ? 1 : 0;
        for (let i = 0; i < n; i++) {
          coins.push({
            x: startX + i * 44,
            y: p.y - 48 - (arc ? Math.sin((i / Math.max(1, n - 1)) * Math.PI) * 58 : 10),
            r: 11,
            got: false
          });
        }
      }
      spawnCoinsFor(plats[1]);
      spawnCoinsFor(plats[2]);

      function burst(x, y, col, n) {
        for (let i = 0; i < n; i++) {
          const a = Math.random() * Math.PI * 2;
          const sp = 60 + Math.random() * 170;
          parts.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 40, life: 0.45, c: col });
        }
      }

      function wantJump() { jumpBuf = 0.14; }
      function doJump() {
        if (grounded || coyote > 0) {
          vy = -565; grounded = false; coyote = 0; jumps = 1; jumpBuf = 0;
          burst(px, py + 28, "#e2e8f0", 8); fx.bounce();
        } else if (jumps < 2) {
          vy = -520; jumps = 2; jumpBuf = 0; spin = 0.01;
          burst(px, py + 24, "#22d3ee", 12); fx.pickup();
        }
      }

      return {
        onKey: function (k, d) {
          if (d && (k === " " || k === "ArrowUp" || k === "w" || k === "W")) wantJump();
        },
        fire: function () { wantJump(); },
        onPointer: function (_x, _y, kind) { if (kind === "down") wantJump(); },
        update: function (dt) {
          if (!alive) return;
          dist += speed * dt;
          speed = Math.min(620, 320 + dist * 0.011);
          score += dt * (speed / 28);
          cloudOff = (cloudOff + speed * 0.12 * dt) % W;
          runAnim += dt * (speed / 28);
          if (comboT > 0) { comboT -= dt; if (comboT <= 0) combo = 1; }
          if (jumpBuf > 0) { jumpBuf -= dt; doJump(); }
          if (grounded) coyote = 0.1; else if (coyote > 0) coyote -= dt;

          const prevY = py;
          vy += 1520 * dt;
          py += vy * dt;
          if (spin > 0) { spin += dt * 13; if (spin >= Math.PI * 2) spin = 0; }

          grounded = false;
          for (let i = plats.length - 1; i >= 0; i--) {
            const p = plats[i];
            p.x -= speed * dt;
            if (vy >= 0 && px + 14 > p.x && px - 14 < p.x + p.w && prevY + 28 <= p.y + 12 && py + 28 >= p.y) {
              py = p.y - 28; vy = 0; grounded = true; jumps = 0; spin = 0;
            }
            if (p.spike && px + 9 > p.x + p.w * 0.56 - 14 && px - 9 < p.x + p.w * 0.56 + 14 && py + 26 > p.y - 22 && py - 24 < p.y) {
              alive = false; burst(px, py, "#f43f5e", 28); fx.fail(); hooks.onGameOver(Math.floor(score)); return;
            }
            if (p.x + p.w < -80) plats.splice(i, 1);
          }

          while (plats.length < 4) {
            const last = plats[plats.length - 1];
            const gap = 95 + Math.random() * Math.min(145, 70 + speed * 0.14);
            const ny = Math.max(255, Math.min(420, last.y + (Math.random() - 0.48) * 105));
            const nw = 240 + Math.random() * 200;
            const pal = ["#38bdf8", "#facc15", "#4ade80", "#f472b6"];
            const np = { x: last.x + last.w + gap, y: ny, w: nw, h: 260, c: pal[Math.floor(Math.random() * pal.length)], spike: dist > 900 && nw > 290 && Math.random() > 0.48 };
            plats.push(np);
            spawnCoinsFor(np);
          }

          for (let i = coins.length - 1; i >= 0; i--) {
            const c = coins[i];
            c.x -= speed * dt;
            if (!c.got && Math.hypot(c.x - px, c.y - py) < 30) {
              c.got = true;
              const gain = 15 * combo;
              score += gain;
              combo = Math.min(6, combo + 1);
              comboT = 2.4;
              pops.push({ x: c.x, y: c.y - 10, t: "+" + gain, life: 0.7 });
              burst(c.x, c.y, "#fde047", 10);
              fx.pickup();
            }
            if (c.got || c.x < -30) coins.splice(i, 1);
          }

          scarf.unshift({ x: px - 2, y: py - 12 });
          for (let i = 0; i < scarf.length; i++) scarf[i].x -= speed * dt * 0.55;
          if (scarf.length > 10) scarf.pop();

          for (let i = parts.length - 1; i >= 0; i--) {
            const pt = parts[i]; pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.vy += 400 * dt; pt.life -= dt;
            if (pt.life <= 0) parts.splice(i, 1);
          }
          for (let i = pops.length - 1; i >= 0; i--) {
            pops[i].y -= 42 * dt; pops[i].life -= dt;
            if (pops[i].life <= 0) pops.splice(i, 1);
          }

          if (py > H + 60) {
            alive = false; fx.fail(); hooks.onGameOver(Math.floor(score)); return;
          }
          hooks.onHud(Math.floor(score));
        },
        draw: function () {
          const sky = ctx.createLinearGradient(0, 0, 0, H);
          sky.addColorStop(0, "#0b1120"); sky.addColorStop(0.55, "#4c1d95"); sky.addColorStop(1, "#f97316");
          ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);

          // Glowing sunset disc
          ctx.fillStyle = "rgba(253, 224, 71, 0.9)";
          ctx.beginPath(); ctx.arc(650, 145, 58, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "rgba(253, 224, 71, 0.18)";
          ctx.beginPath(); ctx.arc(650, 145, 92, 0, Math.PI * 2); ctx.fill();

          // Parallax city silhouettes
          ctx.fillStyle = "rgba(15, 23, 42, 0.42)";
          for (let i = -1; i < 11; i++) {
            const bx = ((i * 96) - cloudOff * 0.6) % (W + 192) - 48;
            const bh = 120 + ((i * 47) & 63);
            ctx.fillRect(bx, H - bh, 72, bh);
          }

          // Platforms + neon trim + spikes
          plats.forEach(function (p) {
            ctx.fillStyle = "#0f172a";
            ctx.fillRect(p.x, p.y, p.w, p.h);
            ctx.fillStyle = p.c;
            ctx.fillRect(p.x, p.y, p.w, 8);
            if (p.spike) {
              const sx = p.x + p.w * 0.56;
              ctx.fillStyle = "#f43f5e";
              ctx.beginPath();
              ctx.moveTo(sx - 16, p.y); ctx.lineTo(sx - 6, p.y - 24); ctx.lineTo(sx + 4, p.y);
              ctx.moveTo(sx - 2, p.y); ctx.lineTo(sx + 8, p.y - 24); ctx.lineTo(sx + 18, p.y);
              ctx.fill();
            }
          });

          // Coins
          coins.forEach(function (c) {
            ctx.fillStyle = "#fde047";
            ctx.beginPath(); ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = "#fff"; ctx.lineWidth = 2.5; ctx.stroke();
          });

          // Scarf trail
          if (scarf.length > 1) {
            ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 6; ctx.lineCap = "round";
            ctx.beginPath(); ctx.moveTo(scarf[0].x, scarf[0].y);
            for (let i = 1; i < scarf.length; i++) ctx.lineTo(scarf[i].x, scarf[i].y);
            ctx.stroke();
          }

          // Stickman player
          ctx.save();
          ctx.translate(px, py);
          if (spin > 0) ctx.rotate(spin);
          ctx.strokeStyle = "#fff"; ctx.lineWidth = 5.5; ctx.lineCap = "round";
          const sw = grounded ? Math.sin(runAnim) * 14 : 11;
          ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(0, 12); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(0, -4); ctx.lineTo(sw, 6); ctx.moveTo(0, -4); ctx.lineTo(-sw, 6); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(0, 12); ctx.lineTo(sw, 28); ctx.moveTo(0, 12); ctx.lineTo(-sw, 28); ctx.stroke();
          ctx.fillStyle = "#22d3ee";
          ctx.beginPath(); ctx.arc(0, -17, 10, 0, Math.PI * 2); ctx.fill();
          ctx.lineWidth = 3; ctx.stroke();
          ctx.restore();

          // Particles & score pops
          parts.forEach(function (pt) {
            ctx.globalAlpha = Math.max(0, pt.life * 2);
            ctx.fillStyle = pt.c; ctx.fillRect(pt.x - 3, pt.y - 3, 6, 6);
          });
          ctx.globalAlpha = 1;
          ctx.font = "900 18px Arial, sans-serif";
          pops.forEach(function (pp) {
            ctx.globalAlpha = Math.max(0, pp.life * 1.4);
            ctx.fillStyle = "#fef08a";
            ctx.fillText(pp.t, pp.x - 14, pp.y);
          });
          ctx.globalAlpha = 1;

          // Subtle top-left hint (no overlap with top-right HUD pills)
          ctx.fillStyle = "rgba(15,23,42,0.58)";
          ctx.fillRect(12, 10, 320, 26);
          ctx.fillStyle = "#e2e8f0";
          ctx.font = "700 13px Arial, sans-serif";
          ctx.fillText("Boşluk / ↑ / Tık: Çift Zıpla · Kombo: x" + combo, 22, 27);
        }
      };
    });
  });
})();
