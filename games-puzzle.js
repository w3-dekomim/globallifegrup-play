// Global Life Play — Bulmaca, Birleştirme, Kelime & Eğitici Oyunlar (2048, Blok Kule, Renkli Balonlar, Kelime Avı, Matematik Roketi)
(function () {
  "use strict";
  const E = window.GLG_ENGINES;
  const AFX = E.AudioFX;

  // 10. SAYI BİRLEŞTİR 2048
  E.register("sayi-2048", function (container, hooks) {
    let grid = [], prev = null, score = 0, over = false;
    const tr = hooks.lang !== "en";
    const col = { 0: "#cdc1b4", 2: "#eee4da", 4: "#ede0c8", 8: "#f2b179", 16: "#f59563", 32: "#f67c5f", 64: "#f65e3b", 128: "#edcf72", 256: "#edcc61", 512: "#edc850", 1024: "#edc53f", 2048: "#edc22e" };
    container.innerHTML = `<div class="dom-game p2048-wrap"><div class="p2048-tools"><button type="button" class="mini-pill-btn" id="u2048">↶ ${tr ? "Geri Al" : "Undo"}</button><span>${tr ? "Ok tuşları veya aşağıdaki butonlar" : "Arrow keys or buttons below"}</span></div><div class="p2048-board" id="b2048"></div><div class="p2048-pad"><button type="button" data-d="up">▲</button><div><button type="button" data-d="left">◀</button><button type="button" data-d="down">▼</button><button type="button" data-d="right">▶</button></div></div></div>`;
    const board = container.querySelector("#b2048");
    function addTile() {
      const emp = [];
      for (let i = 0; i < 16; i++) if (!grid[i]) emp.push(i);
      if (emp.length) grid[emp[Math.floor(Math.random() * emp.length)]] = Math.random() < 0.88 ? 2 : 4;
    }
    function init() { grid = Array(16).fill(0); score = 0; over = false; prev = null; addTile(); addTile(); render(); hooks.onHud(0, 1); }
    function render() {
      board.innerHTML = grid.map(function (v) {
        return `<div class="t2048" style="background:${col[v] || "#3c3a32"};color:${v <= 4 ? "#776e65" : "#fff"}">${v || ""}</div>`;
      }).join("");
      const mx = Math.max.apply(null, grid);
      hooks.onHud(score, Math.max(1, Math.round(Math.log2(Math.max(2, mx)))));
    }
    function slideLine(arr) {
      let a = arr.filter(Boolean), gain = 0;
      for (let i = 0; i < a.length - 1; i++) {
        if (a[i] === a[i + 1]) { a[i] *= 2; gain += a[i]; a.splice(i + 1, 1); }
      }
      while (a.length < 4) a.push(0);
      return { line: a, gain: gain };
    }
    function move(d) {
      if (over) return;
      const snap = grid.slice(), oldScore = score;
      let changed = false;
      for (let i = 0; i < 4; i++) {
        let line = [];
        for (let j = 0; j < 4; j++) {
          if (d === "left") line.push(grid[i * 4 + j]);
          if (d === "right") line.push(grid[i * 4 + (3 - j)]);
          if (d === "up") line.push(grid[j * 4 + i]);
          if (d === "down") line.push(grid[(3 - j) * 4 + i]);
        }
        const res = slideLine(line);
        score += res.gain;
        for (let j = 0; j < 4; j++) {
          const idx = d === "left" ? i * 4 + j : d === "right" ? i * 4 + (3 - j) : d === "up" ? j * 4 + i : (3 - j) * 4 + i;
          if (grid[idx] !== res.line[j]) changed = true;
          grid[idx] = res.line[j];
        }
      }
      if (changed) {
        prev = { grid: snap, score: oldScore };
        addTile(); AFX.click(); render();
        if (!grid.includes(0)) {
          let canMove = false;
          for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
            const v = grid[r * 4 + c];
            if ((c < 3 && v === grid[r * 4 + c + 1]) || (r < 3 && v === grid[(r + 1) * 4 + c])) canMove = true;
          }
          if (!canMove) { over = true; AFX.fail(); hooks.onGameOver(score, 1); }
        }
      }
    }
    container.querySelector("#u2048").addEventListener("click", function () { if (prev) { grid = prev.grid; score = prev.score; prev = null; render(); } });
    container.querySelectorAll("[data-d]").forEach(function (b) { b.addEventListener("click", function () { move(b.getAttribute("data-d")); }); });
    function onKey(ev) {
      if (ev.target && /INPUT|TEXTAREA|SELECT/.test(ev.target.tagName)) return;
      const m = { ArrowLeft: "left", a: "left", A: "left", ArrowRight: "right", d: "right", D: "right", ArrowUp: "up", w: "up", W: "up", ArrowDown: "down", s: "down", S: "down" };
      if (m[ev.key]) { ev.preventDefault(); move(m[ev.key]); }
    }
    document.addEventListener("keydown", onKey);
    init();
    return { pause: function () {}, resume: function () {}, restart: init, destroy: function () { document.removeEventListener("keydown", onKey); } };
  });

  // 11. BLOK KULE (Tetris Tarzı)
  E.register("blok-kule", function (container, hooks) {
    const canvas = E.makeCanvas(container, 840, 560);
    const SHAPES = [[[1,1,1,1]], [[1,1],[1,1]], [[0,1,0],[1,1,1]], [[1,0,0],[1,1,1]], [[0,0,1],[1,1,1]], [[1,1,0],[0,1,1]], [[0,1,1],[1,1,0]]];
    const COLORS = ["#22d3ee", "#facc15", "#a855f7", "#3b83f7", "#f97316", "#ef4444", "#22c55e"];
    return E.bindCanvasLoop(canvas, hooks, function (cv) {
      const ctx = cv.getContext("2d"), W = cv.width, H = cv.height, cols = 10, rows = 20, cs = 26, ox = (W - cols * cs) / 2, oy = 20;
      let board = Array.from({ length: rows }, function () { return Array(cols).fill(0); }), cur = null, acc = 0, score = 0, lines = 0, lv = 1, alive = true;
      function spawn() {
        const idx = Math.floor(Math.random() * SHAPES.length);
        cur = { m: SHAPES[idx].map(function (r) { return r.slice(); }), c: COLORS[idx], x: 3, y: 0 };
        if (collide(cur.m, cur.x, cur.y)) { alive = false; AFX.fail(); hooks.onGameOver(score, lv); }
      }
      function collide(m, x, y) {
        for (let r = 0; r < m.length; r++) for (let c = 0; c < m[r].length; c++) {
          if (!m[r][c]) continue;
          const nx = x + c, ny = y + r;
          if (nx < 0 || nx >= cols || ny >= rows || (ny >= 0 && board[ny][nx])) return true;
        }
        return false;
      }
      function rot(m) { return m[0].map(function (_, i) { return m.map(function (row) { return row[i]; }).reverse(); }); }
      function lock() {
        cur.m.forEach(function (row, r) { row.forEach(function (v, c) { if (v && cur.y + r >= 0) board[cur.y + r][cur.x + c] = cur.c; }); });
        let clr = 0;
        for (let r = rows - 1; r >= 0; r--) {
          if (board[r].every(Boolean)) { board.splice(r, 1); board.unshift(Array(cols).fill(0)); clr++; r++; }
        }
        if (clr) { lines += clr; score += clr * clr * 100 * lv; lv = 1 + Math.floor(lines / 8); AFX.levelUp(); }
        else AFX.bounce();
        spawn();
      }
      spawn();
      return {
        onKey: function (k, d) {
          if (!d || !alive || !cur) return;
          if ((k === "ArrowLeft" || k === "a" || k === "left") && !collide(cur.m, cur.x - 1, cur.y)) cur.x--;
          if ((k === "ArrowRight" || k === "d" || k === "right") && !collide(cur.m, cur.x + 1, cur.y)) cur.x++;
          if (k === "ArrowDown" || k === "s") { if (!collide(cur.m, cur.x, cur.y + 1)) cur.y++; else lock(); }
          if (k === "ArrowUp" || k === "w") { const rm = rot(cur.m); if (!collide(rm, cur.x, cur.y)) cur.m = rm; }
          if (k === " ") { while (!collide(cur.m, cur.x, cur.y + 1)) cur.y++; lock(); }
        },
        fire: function () { if (alive && cur) { const rm = rot(cur.m); if (!collide(rm, cur.x, cur.y)) cur.m = rm; } },
        update: function (dt) {
          if (!alive) return;
          acc += dt; const wait = Math.max(0.14, 0.62 - (lv - 1) * 0.055);
          if (acc >= wait) { acc = 0; if (!collide(cur.m, cur.x, cur.y + 1)) cur.y++; else lock(); }
          hooks.onHud(score, lv);
        },
        draw: function () {
          ctx.fillStyle = "#171133"; ctx.fillRect(0, 0, W, H);
          ctx.fillStyle = "#0b0820"; ctx.fillRect(ox - 4, oy - 4, cols * cs + 8, rows * cs + 8);
          ctx.strokeStyle = "#22d3ee"; ctx.lineWidth = 3; ctx.strokeRect(ox - 4, oy - 4, cols * cs + 8, rows * cs + 8);
          for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
            if (board[r][c]) { ctx.fillStyle = board[r][c]; ctx.fillRect(ox + c * cs + 1, oy + r * cs + 1, cs - 2, cs - 2); }
            else { ctx.strokeStyle = "rgba(255,255,255,0.05)"; ctx.strokeRect(ox + c * cs, oy + r * cs, cs, cs); }
          }
          if (cur) cur.m.forEach(function (row, r) { row.forEach(function (v, c) { if (v) { ctx.fillStyle = cur.c; ctx.fillRect(ox + (cur.x + c) * cs + 1, oy + (cur.y + r) * cs + 1, cs - 2, cs - 2); } }); });
        }
      };
    });
  });

  // 12. RENKLİ BALONLAR (Bubble Shooter)
  E.register("renkli-balonlar", function (container, hooks) {
    const canvas = E.makeCanvas(container, 840, 560);
    return E.bindCanvasLoop(canvas, hooks, function (cv) {
      const ctx = cv.getContext("2d"), W = cv.width, H = cv.height, R = 22, cols = 12, ox = (W - cols * R * 2) / 2;
      const colsPal = ["#ef4444", "#22c55e", "#3b83f7", "#facc15", "#a855f7"];
      let balls = [], aim = -Math.PI / 2, shot = null, curCol = colsPal[0], nextCol = colsPal[1], score = 0, lv = 1, alive = true;
      function randCol() { return colsPal[Math.floor(Math.random() * colsPal.length)]; }
      for (let r = 0; r < 5; r++) for (let c = 0; c < cols; c++) balls.push({ x: ox + c * R * 2 + R, y: 42 + r * (R * 1.85), c: randCol() });
      function shoot() { if (shot || !alive) return; shot = { x: W / 2, y: H - 44, vx: Math.cos(aim) * 620, vy: Math.sin(aim) * 620, c: curCol }; curCol = nextCol; nextCol = randCol(); AFX.shoot(); }
      function popCluster(seed) {
        const group = [seed], seen = new Set([seed]);
        for (let i = 0; i < group.length; i++) {
          balls.forEach(function (b) {
            if (!seen.has(b) && b.c === seed.c && (b.x - group[i].x) ** 2 + (b.y - group[i].y) ** 2 < (R * 2.45) ** 2) { seen.add(b); group.push(b); }
          });
        }
        if (group.length >= 3) {
          balls = balls.filter(function (b) { return !seen.has(b); });
          score += group.length * 40; AFX.pickup();
        }
        if (balls.length === 0) { lv++; score += 300; AFX.levelUp(); for (let r = 0; r < 5; r++) for (let c = 0; c < cols; c++) balls.push({ x: ox + c * R * 2 + R, y: 42 + r * (R * 1.85), c: randCol() }); }
      }
      return {
        onPointer: function (x, y, type) { aim = Math.min(-0.2, Math.max(-Math.PI + 0.2, Math.atan2(y - (H - 44), x - W / 2))); if (type === "down") shoot(); },
        fire: shoot,
        update: function (dt) {
          if (!alive) return;
          if (shot) {
            shot.x += shot.vx * dt; shot.y += shot.vy * dt;
            if (shot.x < ox + R || shot.x > W - ox - R) shot.vx *= -1;
            const hitBall = balls.some(function (b) { return (b.x - shot.x) ** 2 + (b.y - shot.y) ** 2 < (R * 1.9) ** 2; });
            if (hitBall || shot.y < 36) {
              const placed = { x: shot.x, y: Math.max(42, shot.y), c: shot.c };
              balls.push(placed); shot = null; popCluster(placed);
              if (placed.y > H - 90) { alive = false; AFX.fail(); hooks.onGameOver(score, lv); return; }
            }
          }
          hooks.onHud(score, lv);
        },
        draw: function () {
          const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#0ea5e9"); g.addColorStop(1, "#1e3a8a"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
          ctx.fillStyle = "rgba(255,255,255,0.08)"; ctx.fillRect(ox, 0, W - ox * 2, H);
          balls.forEach(function (b) { ctx.fillStyle = b.c; ctx.beginPath(); ctx.arc(b.x, b.y, R - 1, 0, 6.28); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.beginPath(); ctx.arc(b.x - 6, b.y - 6, 6, 0, 6.28); ctx.fill(); });
          ctx.strokeStyle = "rgba(255,255,255,0.7)"; ctx.lineWidth = 3; ctx.setLineDash([8, 8]); ctx.beginPath(); ctx.moveTo(W / 2, H - 44); ctx.lineTo(W / 2 + Math.cos(aim) * 140, H - 44 + Math.sin(aim) * 140); ctx.stroke(); ctx.setLineDash([]);
          if (shot) { ctx.fillStyle = shot.c; ctx.beginPath(); ctx.arc(shot.x, shot.y, R - 1, 0, 6.28); ctx.fill(); }
          ctx.fillStyle = curCol; ctx.beginPath(); ctx.arc(W / 2, H - 44, R, 0, 6.28); ctx.fill(); ctx.strokeStyle = "#fff"; ctx.lineWidth = 3; ctx.stroke();
          ctx.fillStyle = nextCol; ctx.beginPath(); ctx.arc(W / 2 + 64, H - 36, 13, 0, 6.28); ctx.fill();
        }
      };
    });
  });

  // 13. KELİME AVI (5 Harfli TR/EN)
  E.register("kelime-avi", function (container, hooks) {
    const tr = hooks.lang !== "en";
    const TR_WORDS = ["OYUNU", "KALEM", "DENIZ", "KEDIY", "BULUT", "MASAL", "SEKER", "GUNES", "KITAP", "ARABA", "CICEK", "ROKET", "BALON", "ELMAS", "DUNYA", "MEYVE", "BILGI", "YILDZ", "BAHCE", "SAHIL", "BEYAZ", "MAVIE", "PILOT", "OKYAN", "SEHIR", "CEVIZ", "KUPON", "ZAMAN", "LIMON", "PASTA"].filter(function (w) { return w.length === 5; });
    const TR_CLEAN = ["KALEM", "DENIZ", "BULUT", "MASAL", "SEKER", "GUNES", "KITAP", "ARABA", "CICEK", "ROKET", "BALON", "ELMAS", "DUNYA", "MEYVE", "BILGI", "BAHCE", "SAHIL", "BEYAZ", "PILOT", "SEHIR", "CEVIZ", "KUPON", "ZAMAN", "LIMON", "PASTA", "MUTLU", "KABLO", "RENKL", "KAVUN", "NAREN"].filter(function (w) { return ["RENKL", "NAREN"].indexOf(w) === -1; });
    const EN_WORDS = ["APPLE", "SPACE", "ROBOT", "CLOUD", "BRAIN", "OCEAN", "MUSIC", "TRAIN", "MAGIC", "HAPPY", "QUEST", "TIGER", "FLAME", "STARR", "BERRY", "PIZZA", "SMILE", "LASER", "DREAM", "BLOCK"].filter(function (w) { return w !== "STARR"; });
    const pool = tr ? TR_CLEAN : EN_WORDS;
    let secret = "", guesses = [], cur = "", over = false, score = 0;

    container.innerHTML = `<div class="dom-game word-wrap"><div class="word-msg" id="wm">${tr ? "5 harfli gizli kelimeyi 6 denemede bul!" : "Guess the 5-letter word in 6 tries!"}</div><div class="word-grid" id="wg"></div><div class="word-kb" id="wkb"></div></div>`;
    const wg = container.querySelector("#wg"), wm = container.querySelector("#wm"), wkb = container.querySelector("#wkb");
    const keys = "QWERTYUIOPASDFGHJKLZXCVBNM".split("");
    function pick() { secret = pool[Math.floor(Math.random() * pool.length)]; guesses = []; cur = ""; over = false; wm.textContent = tr ? "5 harfli gizli kelimeyi bul!" : "Guess the 5-letter word!"; draw(); }
    function draw() {
      let html = "";
      for (let r = 0; r < 6; r++) {
        const g = guesses[r] || (r === guesses.length ? cur : "");
        for (let c = 0; c < 5; c++) {
          const ch = g[c] || "";
          let cls = "";
          if (r < guesses.length) {
            if (ch === secret[c]) cls = "exact";
            else if (secret.includes(ch)) cls = "close";
            else cls = "miss";
          }
          html += `<div class="wcell ${cls}">${ch}</div>`;
        }
      }
      wg.innerHTML = html;
      wkb.innerHTML = keys.map(k => `<button type="button" class="wk" data-k="${k}">${k}</button>`).join("") + `<button type="button" class="wk wide" data-k="BACK">⌫</button><button type="button" class="wk wide ok" data-k="ENTER">OK</button>`;
      wkb.querySelectorAll("button").forEach(function (b) { b.addEventListener("click", function () { handle(b.getAttribute("data-k")); }); });
    }
    function handle(k) {
      if (over) return;
      if (k === "BACK" || k === "Backspace") { cur = cur.slice(0, -1); draw(); return; }
      if (k === "ENTER" || k === "Enter") {
        if (cur.length !== 5) return;
        guesses.push(cur);
        if (cur === secret) { over = true; score = Math.max(100, (7 - guesses.length) * 150); wm.textContent = (tr ? "Tebrikler! Kelime: " : "You win! Word: ") + secret; AFX.levelUp(); hooks.onHud(score, 1); hooks.onGameOver(score, 1); }
        else if (guesses.length >= 6) { over = true; wm.textContent = (tr ? "Bilemedin! Doğru kelime: " : "Out of tries! Word: ") + secret; AFX.fail(); hooks.onGameOver(0, 1); }
        else AFX.click();
        cur = ""; draw(); return;
      }
      if (/^[A-Z]$/i.test(k) && cur.length < 5) { cur += k.toUpperCase(); draw(); }
    }
    function onKey(ev) {
      if (ev.target && /INPUT|TEXTAREA|SELECT/.test(ev.target.tagName)) return;
      if (/^[a-zA-Z]$/.test(ev.key) || ev.key === "Backspace" || ev.key === "Enter") handle(ev.key);
    }
    document.addEventListener("keydown", onKey);
    pick();
    return { pause: function () {}, resume: function () {}, restart: pick, destroy: function () { document.removeEventListener("keydown", onKey); } };
  });

  // 14. MATEMATİK ROKETİ
  E.register("matematik-roketi", function (container, hooks) {
    const tr = hooks.lang !== "en";
    let score = 0, lv = 1, timeLeft = 45, ans = 0, over = false, paused = false, tid = null;
    container.innerHTML = `<div class="dom-game math-wrap"><div class="math-top"><span id="mt-time">⏱ 45s</span><div class="math-rocket" id="mt-rk">🚀</div><span id="mt-streak">Lv 1</span></div><div class="math-q" id="mt-q">3 + 4 = ?</div><div class="math-opts" id="mt-opts"></div></div>`;
    const qEl = container.querySelector("#mt-q"), optsEl = container.querySelector("#mt-opts"), timeEl = container.querySelector("#mt-time"), rkEl = container.querySelector("#mt-rk"), stEl = container.querySelector("#mt-streak");
    function nextQ() {
      const ops = lv < 2 ? ["+", "-"] : ["+", "-", "×"];
      const op = ops[Math.floor(Math.random() * ops.length)];
      let a = 2 + Math.floor(Math.random() * (8 + lv * 4)), b = 2 + Math.floor(Math.random() * (6 + lv * 3));
      if (op === "-" && b > a) { const t = a; a = b; b = t; }
      if (op === "×") { a = 2 + Math.floor(Math.random() * 9); b = 2 + Math.floor(Math.random() * 9); }
      ans = op === "+" ? a + b : op === "-" ? a - b : a * b;
      qEl.textContent = `${a} ${op} ${b} = ?`;
      const set = new Set([ans]);
      while (set.size < 4) set.add(Math.max(0, ans + Math.floor((Math.random() - 0.5) * 14)));
      const arr = Array.from(set).sort(function () { return Math.random() - 0.5; });
      optsEl.innerHTML = arr.map(n => `<button type="button" class="math-btn" data-n="${n}">${n}</button>`).join("");
      optsEl.querySelectorAll("button").forEach(function (b) {
        b.addEventListener("click", function () {
          if (over || paused) return;
          if (Number(b.getAttribute("data-n")) === ans) {
            score += 40 * lv; lv = 1 + Math.floor(score / 240); timeLeft = Math.min(60, timeLeft + 2);
            rkEl.style.transform = "translateY(-14px)"; setTimeout(function () { rkEl.style.transform = "translateY(0)"; }, 220);
            AFX.pickup(); hooks.onHud(score, lv); stEl.textContent = "Lv " + lv; nextQ();
          } else { timeLeft = Math.max(0, timeLeft - 3); AFX.hit(); b.style.background = "#ef4444"; }
        });
      });
    }
    function start() {
      if (tid) clearInterval(tid);
      score = 0; lv = 1; timeLeft = 45; over = false; paused = false;
      timeEl.textContent = "⏱ " + timeLeft + "s"; stEl.textContent = "Lv 1"; hooks.onHud(0, 1); nextQ();
      tid = setInterval(function () {
        if (paused || over) return;
        timeLeft--; timeEl.textContent = "⏱ " + timeLeft + "s";
        if (timeLeft <= 0) { over = true; clearInterval(tid); AFX.fail(); hooks.onGameOver(score, lv); }
      }, 1000);
    }
    start();
    return { pause: function () { paused = true; }, resume: function () { paused = false; }, restart: start, destroy: function () { if (tid) clearInterval(tid); } };
  });
})();
