// Global Life Play — 60 FPS Canvas Oyun Motoru & Web Audio Sentezleyici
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
      if (ctx && ctx.state === "suspended") {
        ctx.resume().catch(function () {});
      }
      return ctx;
    }

    function tone(freq, duration, type, gainVal) {
      const c = ensure();
      if (!c) return;
      try {
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = type || "triangle";
        osc.frequency.setValueAtTime(freq, c.currentTime);
        g.gain.setValueAtTime(gainVal || 0.08, c.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + (duration || 0.12));
        osc.connect(g);
        g.connect(c.destination);
        osc.start();
        osc.stop(c.currentTime + (duration || 0.12));
      } catch (_e) {
        // ignore audio errors
      }
    }

    return {
      setEnabled: function (v) { enabled = Boolean(v); },
      isEnabled: function () { return enabled; },
      pickup: function () { tone(740, 0.09, "sine", 0.08); setTimeout(function () { tone(1040, 0.1, "sine", 0.07); }, 50); },
      shoot: function () { tone(520, 0.05, "square", 0.04); },
      hit: function () { tone(240, 0.09, "sawtooth", 0.06); },
      bounce: function () { tone(440, 0.05, "triangle", 0.06); },
      levelUp: function () { tone(523, 0.08, "triangle", 0.07); setTimeout(function () { tone(659, 0.08, "triangle", 0.07); }, 70); setTimeout(function () { tone(784, 0.14, "triangle", 0.08); }, 140); },
      fail: function () { tone(180, 0.24, "sawtooth", 0.08); setTimeout(function () { tone(120, 0.3, "sawtooth", 0.07); }, 120); },
      note: function (idx) { const freqs = [262, 294, 330, 349, 392, 440, 494, 523, 587]; tone(freqs[idx % freqs.length], 0.14, "sine", 0.08); }
    };
  })();

  function startHeroDemo(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    const stars = Array.from({ length: 42 }, function () {
      return { x: Math.random() * W, y: Math.random() * H * 0.55, r: Math.random() * 1.6 + 0.4, s: Math.random() * 0.5 + 0.2 };
    });
    let t = 0;

    function loop() {
      t += 0.025;
      ctx.fillStyle = "#060410";
      ctx.fillRect(0, 0, W, H);

      const sky = ctx.createLinearGradient(0, 0, 0, H * 0.6);
      sky.addColorStop(0, "#12082b");
      sky.addColorStop(1, "#060410");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H * 0.6);

      stars.forEach(function (st) {
        st.y += st.s * 0.35;
        if (st.y > H * 0.55) { st.y = 0; st.x = Math.random() * W; }
        ctx.fillStyle = "rgba(255,255,255,0.65)";
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
      });

      const horizon = H * 0.46;
      const sunGrad = ctx.createRadialGradient(W / 2, horizon, 8, W / 2, horizon, 78);
      sunGrad.addColorStop(0, "rgba(244,63,94,0.85)");
      sunGrad.addColorStop(0.5, "rgba(168,85,247,0.45)");
      sunGrad.addColorStop(1, "rgba(168,85,247,0)");
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(W / 2, horizon, 78, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(34, 211, 238, 0.35)";
      ctx.lineWidth = 1.2;
      for (let i = -5; i <= 5; i++) {
        ctx.beginPath();
        ctx.moveTo(W / 2 + i * 22, horizon);
        ctx.lineTo(W / 2 + i * 115, H);
        ctx.stroke();
      }
      for (let j = 0; j < 9; j++) {
        const p = ((j / 9) + (t * 0.25)) % 1;
        const y = horizon + Math.pow(p, 1.8) * (H - horizon);
        ctx.strokeStyle = "rgba(168, 85, 247, " + (0.15 + p * 0.5) + ")";
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      const shipX = W / 2 + Math.sin(t * 1.4) * 95;
      const shipY = H - 56;
      ctx.save();
      ctx.translate(shipX, shipY);
      ctx.shadowColor = "#22d3ee";
      ctx.shadowBlur = 18;
      ctx.fillStyle = "#22d3ee";
      ctx.beginPath();
      ctx.moveTo(0, -24);
      ctx.lineTo(20, 16);
      ctx.lineTo(0, 8);
      ctx.lineTo(-20, 16);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#f43f5e";
      ctx.beginPath();
      ctx.arc(0, 14, 5 + Math.sin(t * 12) * 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      window.requestAnimationFrame(loop);
    }
    window.requestAnimationFrame(loop);
  }

  function createNeonDrift(canvas, hooks) {
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    let player = { x: W / 2, y: H - 68, w: 34, h: 42, speed: 420 };
    let obstacles = [];
    let orbs = [];
    let particles = [];
    let score = 0;
    let level = 1;
    let elapsed = 0;
    let spawnObs = 0;
    let spawnOrb = 0;
    let gridOffset = 0;
    let alive = true;
    const keys = { left: false, right: false };

    function burst(x, y, color, count) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 80 + Math.random() * 190;
        particles.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0.45 + Math.random() * 0.25, color: color });
      }
    }

    function update(dt) {
      if (!alive) return;
      elapsed += dt;
      level = 1 + Math.floor(elapsed / 12);
      const roadSpeed = 230 + level * 32;
      score += dt * (18 + level * 4);
      gridOffset = (gridOffset + roadSpeed * dt) % 44;

      if (keys.left) player.x -= player.speed * dt;
      if (keys.right) player.x += player.speed * dt;
      player.x = Math.max(48, Math.min(W - 48, player.x));

      spawnObs -= dt;
      if (spawnObs <= 0) {
        const w = 52 + Math.random() * 58;
        obstacles.push({ x: 40 + Math.random() * (W - 80 - w), y: -26, w: w, h: 20 });
        spawnObs = Math.max(0.36, 0.95 - level * 0.06);
      }

      spawnOrb -= dt;
      if (spawnOrb <= 0) {
        orbs.push({ x: 55 + Math.random() * (W - 110), y: -20, r: 10 });
        spawnOrb = 1.15;
      }

      for (let i = obstacles.length - 1; i >= 0; i--) {
        const o = obstacles[i];
        o.y += roadSpeed * dt;
        if (player.x + 14 > o.x && player.x - 14 < o.x + o.w && player.y + 14 > o.y && player.y - 16 < o.y + o.h) {
          alive = false;
          burst(player.x, player.y, "#f43f5e", 26);
          AudioFX.fail();
          hooks.onGameOver(Math.floor(score), level);
          return;
        }
        if (o.y > H + 40) obstacles.splice(i, 1);
      }

      for (let i = orbs.length - 1; i >= 0; i--) {
        const b = orbs[i];
        b.y += roadSpeed * 0.92 * dt;
        const dx = player.x - b.x;
        const dy = player.y - b.y;
        if (dx * dx + dy * dy < 30 * 30) {
          score += 60;
          burst(b.x, b.y, "#facc15", 14);
          AudioFX.pickup();
          orbs.splice(i, 1);
          continue;
        }
        if (b.y > H + 30) orbs.splice(i, 1);
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;
        if (p.life <= 0) particles.splice(i, 1);
      }

      hooks.onHud(Math.floor(score), level);
    }

    function draw() {
      ctx.fillStyle = "#060410";
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = "rgba(168, 85, 247, 0.22)";
      ctx.lineWidth = 1;
      for (let x = 40; x <= W - 40; x += 68) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let y = gridOffset; y < H; y += 44) {
        ctx.beginPath();
        ctx.moveTo(40, y);
        ctx.lineTo(W - 40, y);
        ctx.stroke();
      }

      ctx.strokeStyle = "#22d3ee";
      ctx.lineWidth = 2.5;
      ctx.strokeRect(36, 4, W - 72, H - 8);

      obstacles.forEach(function (o) {
        ctx.save();
        ctx.shadowColor = "#f43f5e";
        ctx.shadowBlur = 14;
        ctx.fillStyle = "#f43f5e";
        ctx.fillRect(o.x, o.y, o.w, o.h);
        ctx.fillStyle = "#ffe4e6";
        ctx.fillRect(o.x + 4, o.y + 5, o.w - 8, 4);
        ctx.restore();
      });

      orbs.forEach(function (b) {
        ctx.save();
        ctx.shadowColor = "#facc15";
        ctx.shadowBlur = 16;
        ctx.fillStyle = "#facc15";
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      if (alive) {
        ctx.save();
        ctx.translate(player.x, player.y);
        ctx.shadowColor = "#22d3ee";
        ctx.shadowBlur = 18;
        ctx.fillStyle = "#22d3ee";
        ctx.beginPath();
        ctx.moveTo(0, -22);
        ctx.lineTo(18, 18);
        ctx.lineTo(0, 10);
        ctx.lineTo(-18, 18);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.moveTo(0, -12);
        ctx.lineTo(6, 4);
        ctx.lineTo(-6, 4);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      particles.forEach(function (p) {
        ctx.globalAlpha = Math.max(0, p.life * 2);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x - 2, p.y - 2, 4, 4);
      });
      ctx.globalAlpha = 1;
    }

    return {
      update: update,
      draw: draw,
      setKey: function (dir, state) { keys[dir] = state; },
      setPointerX: function (x) { player.x = Math.max(48, Math.min(W - 48, x)); },
      fire: function () {}
    };
  }

  function createAsteroidPulse(canvas, hooks) {
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    let ship = { x: W / 2, y: H - 54, speed: 420, hp: 3 };
    let bullets = [];
    let rocks = [];
    let particles = [];
    let score = 0;
    let level = 1;
    let fireCd = 0;
    let spawnCd = 0.4;
    let elapsed = 0;
    let alive = true;
    const keys = { left: false, right: false, fire: false };

    function spawnBurst(x, y, color, n) {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const s = 60 + Math.random() * 170;
        particles.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 0.45, color: color });
      }
    }

    function shootNow() {
      if (!alive || fireCd > 0) return;
      bullets.push({ x: ship.x, y: ship.y - 22, vy: -560 });
      fireCd = 0.16;
      AudioFX.shoot();
    }

    function update(dt) {
      if (!alive) return;
      elapsed += dt;
      level = 1 + Math.floor(score / 320);
      if (keys.left) ship.x -= ship.speed * dt;
      if (keys.right) ship.x += ship.speed * dt;
      ship.x = Math.max(34, Math.min(W - 34, ship.x));

      fireCd -= dt;
      if (fireCd <= 0) shootNow(); // smooth auto-fire + manual boost

      spawnCd -= dt;
      if (spawnCd <= 0) {
        const r = 16 + Math.random() * 18;
        const hp = r > 26 ? 2 : 1;
        rocks.push({
          x: r + 16 + Math.random() * (W - r * 2 - 32),
          y: -r,
          vx: (Math.random() - 0.5) * 65,
          vy: 95 + level * 18 + Math.random() * 55,
          r: r,
          hp: hp,
          rot: Math.random() * Math.PI,
          vrot: (Math.random() - 0.5) * 2.4
        });
        spawnCd = Math.max(0.32, 0.92 - level * 0.06);
      }

      for (let i = bullets.length - 1; i >= 0; i--) {
        bullets[i].y += bullets[i].vy * dt;
        if (bullets[i].y < -16) bullets.splice(i, 1);
      }

      for (let i = rocks.length - 1; i >= 0; i--) {
        const k = rocks[i];
        k.x += k.vx * dt;
        k.y += k.vy * dt;
        k.rot += k.vrot * dt;
        if (k.x < k.r || k.x > W - k.r) k.vx *= -1;

        let destroyed = false;
        for (let j = bullets.length - 1; j >= 0; j--) {
          const b = bullets[j];
          const dx = k.x - b.x;
          const dy = k.y - b.y;
          if (dx * dx + dy * dy < (k.r + 6) * (k.r + 6)) {
            bullets.splice(j, 1);
            k.hp -= 1;
            spawnBurst(b.x, b.y, "#22d3ee", 6);
            if (k.hp <= 0) {
              score += 45;
              spawnBurst(k.x, k.y, "#a855f7", 16);
              AudioFX.hit();
              rocks.splice(i, 1);
              destroyed = true;
            }
            break;
          }
        }
        if (destroyed) continue;

        const dxs = k.x - ship.x;
        const dys = k.y - ship.y;
        if (dxs * dxs + dys * dys < (k.r + 16) * (k.r + 16) || k.y > H + k.r) {
          rocks.splice(i, 1);
          ship.hp -= 1;
          spawnBurst(ship.x, ship.y, "#f43f5e", 18);
          if (ship.hp <= 0) {
            alive = false;
            AudioFX.fail();
            hooks.onGameOver(score, level);
            return;
          } else {
            AudioFX.hit();
          }
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;
        if (p.life <= 0) particles.splice(i, 1);
      }

      hooks.onHud(score, level);
    }

    function draw() {
      ctx.fillStyle = "#060410";
      ctx.fillRect(0, 0, W, H);

      // Shield hearts indicator
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = i < ship.hp ? "#4ade80" : "rgba(255,255,255,0.12)";
        ctx.fillRect(16 + i * 26, 14, 18, 7);
      }

      bullets.forEach(function (b) {
        ctx.save();
        ctx.shadowColor = "#22d3ee";
        ctx.shadowBlur = 10;
        ctx.fillStyle = "#22d3ee";
        ctx.fillRect(b.x - 2, b.y - 10, 4, 16);
        ctx.restore();
      });

      rocks.forEach(function (k) {
        ctx.save();
        ctx.translate(k.x, k.y);
        ctx.rotate(k.rot);
        ctx.strokeStyle = k.hp > 1 ? "#facc15" : "#a855f7";
        ctx.fillStyle = k.hp > 1 ? "rgba(250,204,21,0.16)" : "rgba(168,85,247,0.18)";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let s = 0; s < 6; s++) {
          const ang = (s / 6) * Math.PI * 2;
          const rad = k.r * (s % 2 === 0 ? 1 : 0.82);
          if (s === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
          else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      });

      if (alive) {
        ctx.save();
        ctx.translate(ship.x, ship.y);
        ctx.shadowColor = "#f43f5e";
        ctx.shadowBlur = 16;
        ctx.fillStyle = "#f43f5e";
        ctx.beginPath();
        ctx.moveTo(0, -22);
        ctx.lineTo(18, 16);
        ctx.lineTo(0, 9);
        ctx.lineTo(-18, 16);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      particles.forEach(function (p) {
        ctx.globalAlpha = Math.max(0, p.life * 2);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x - 2, p.y - 2, 4, 4);
      });
      ctx.globalAlpha = 1;
    }

    return {
      update: update,
      draw: draw,
      setKey: function (dir, state) { keys[dir] = state; },
      setPointerX: function (x) { ship.x = Math.max(34, Math.min(W - 34, x)); },
      fire: shootNow
    };
  }

  function createCyberBreaker(canvas, hooks) {
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    let paddle = { x: W / 2 - 58, y: H - 34, w: 116, h: 13, speed: 520 };
    let ball = { x: W / 2, y: H - 60, vx: 210, vy: -270, r: 8 };
    let bricks = [];
    let score = 0;
    let level = 1;
    let lives = 3;
    let alive = true;
    const keys = { left: false, right: false };
    const palette = ["#f43f5e", "#a855f7", "#22d3ee", "#facc15", "#4ade80"];

    function buildWave() {
      bricks = [];
      const rows = 5;
      const cols = 9;
      const gap = 8;
      const padX = 34;
      const bw = (W - padX * 2 - gap * (cols - 1)) / cols;
      const bh = 20;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          bricks.push({ x: padX + c * (bw + gap), y: 52 + r * (bh + gap), w: bw, h: bh, color: palette[r % palette.length], alive: true });
        }
      }
    }

    buildWave();

    function update(dt) {
      if (!alive) return;
      if (keys.left) paddle.x -= paddle.speed * dt;
      if (keys.right) paddle.x += paddle.speed * dt;
      paddle.x = Math.max(12, Math.min(W - paddle.w - 12, paddle.x));

      ball.x += ball.vx * dt;
      ball.y += ball.vy * dt;

      if (ball.x - ball.r < 0) { ball.x = ball.r; ball.vx = Math.abs(ball.vx); AudioFX.bounce(); }
      if (ball.x + ball.r > W) { ball.x = W - ball.r; ball.vx = -Math.abs(ball.vx); AudioFX.bounce(); }
      if (ball.y - ball.r < 0) { ball.y = ball.r; ball.vy = Math.abs(ball.vy); AudioFX.bounce(); }

      if (ball.vy > 0 && ball.y + ball.r >= paddle.y && ball.y - ball.r <= paddle.y + paddle.h && ball.x >= paddle.x - 6 && ball.x <= paddle.x + paddle.w + 6) {
        const hitPos = (ball.x - (paddle.x + paddle.w / 2)) / (paddle.w / 2);
        const speed = Math.min(490, Math.hypot(ball.vx, ball.vy) * 1.02);
        const angle = hitPos * 1.15;
        ball.vx = Math.sin(angle) * speed;
        ball.vy = -Math.cos(angle) * speed;
        ball.y = paddle.y - ball.r - 1;
        AudioFX.bounce();
      }

      let remaining = 0;
      for (let i = 0; i < bricks.length; i++) {
        const b = bricks[i];
        if (!b.alive) continue;
        remaining++;
        if (ball.x + ball.r > b.x && ball.x - ball.r < b.x + b.w && ball.y + ball.r > b.y && ball.y - ball.r < b.y + b.h) {
          b.alive = false;
          remaining--;
          ball.vy *= -1;
          score += 30 * level;
          AudioFX.pickup();
          break;
        }
      }

      if (remaining === 0) {
        level += 1;
        score += 150;
        AudioFX.levelUp();
        buildWave();
        ball.x = W / 2;
        ball.y = H - 64;
        ball.vx = (Math.random() > 0.5 ? 1 : -1) * (220 + level * 20);
        ball.vy = -(280 + level * 22);
      }

      if (ball.y > H + 20) {
        lives -= 1;
        if (lives <= 0) {
          alive = false;
          AudioFX.fail();
          hooks.onGameOver(score, level);
          return;
        }
        AudioFX.hit();
        ball.x = paddle.x + paddle.w / 2;
        ball.y = paddle.y - 18;
        ball.vx = 200;
        ball.vy = -260;
      }

      hooks.onHud(score, level);
    }

    function draw() {
      ctx.fillStyle = "#060410";
      ctx.fillRect(0, 0, W, H);

      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = i < lives ? "#22d3ee" : "rgba(255,255,255,0.12)";
        ctx.beginPath();
        ctx.arc(24 + i * 20, 22, 6, 0, Math.PI * 2);
        ctx.fill();
      }

      bricks.forEach(function (b) {
        if (!b.alive) return;
        ctx.fillStyle = b.color;
        ctx.fillRect(b.x, b.y, b.w, b.h);
        ctx.fillStyle = "rgba(255,255,255,0.22)";
        ctx.fillRect(b.x + 2, b.y + 2, b.w - 4, 4);
      });

      ctx.save();
      ctx.shadowColor = "#22d3ee";
      ctx.shadowBlur = 14;
      ctx.fillStyle = "#22d3ee";
      ctx.fillRect(paddle.x, paddle.y, paddle.w, paddle.h);
      ctx.restore();

      ctx.save();
      ctx.shadowColor = "#ffffff";
      ctx.shadowBlur = 12;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    return {
      update: update,
      draw: draw,
      setKey: function (dir, state) { keys[dir] = state; },
      setPointerX: function (x) { paddle.x = Math.max(12, Math.min(W - paddle.w - 12, x - paddle.w / 2)); },
      fire: function () {}
    };
  }

  window.GLG_GAMES = {
    AudioFX: AudioFX,
    startHeroDemo: startHeroDemo,
    createCanvasGame: function (id, canvas, hooks) {
      if (id === "neon-drift") return createNeonDrift(canvas, hooks);
      if (id === "asteroid-pulse") return createAsteroidPulse(canvas, hooks);
      if (id === "cyber-breaker") return createCyberBreaker(canvas, hooks);
      return null;
    }
  };
})();
