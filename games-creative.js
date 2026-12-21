// Global Life Play — Yaratıcı, Kız & Çocuk Oyunları (Stil Atölyesi & Piksel Sanat)
(function () {
  "use strict";
  const E = window.GLG_ENGINES;
  const AFX = E.AudioFX;

  // 19. STİL ATÖLYESİ (Katmanlı SVG Moda / Avatar Stüdyosu + PNG İndirme)
  E.register("stil-atolyesi", function (container, hooks) {
    const skins = ["#fde6c4", "#f5cba7", "#d9a074", "#8d5524"];
    const hairs = ["#1f2937", "#7c3aed", "#d97706", "#ec4899", "#b91c1c", "#0ea5e9"];
    const outfits = ["#ec4899", "#3b83f7", "#22c55e", "#f59e0b", "#a855f7", "#ef4444"];
    const bgs = ["#fbcfe8", "#bae6fd", "#fef3c7", "#ddd6fe", "#bbf7d0"];
    const accs = ["Yok", "Taç", "Fiyonk", "Gözlük", "Yıldız"];
    const st = { skin: 0, hair: 1, hairStyle: 0, outfit: 0, bg: 0, acc: 1 };
    const tr = hooks.lang !== "en";

    container.innerHTML = `<div class="dom-game studio-wrap">
      <div class="studio-preview" id="st-prev"></div>
      <div class="studio-controls">
        <h3>${tr ? "Stil Atölyesi" : "Style Studio"}</h3>
        <div class="st-row"><span>${tr ? "Ten" : "Skin"}</span><div id="st-skin" class="swatches"></div></div>
        <div class="st-row"><span>${tr ? "Saç Rengi" : "Hair Color"}</span><div id="st-hair" class="swatches"></div></div>
        <div class="st-row"><span>${tr ? "Saç Modeli" : "Hairstyle"}</span><button type="button" class="mini-pill-btn" id="st-hs">${tr ? "Değiştir" : "Switch"}</button></div>
        <div class="st-row"><span>${tr ? "Kıyafet" : "Outfit"}</span><div id="st-out" class="swatches"></div></div>
        <div class="st-row"><span>${tr ? "Arka Plan" : "Backdrop"}</span><div id="st-bg" class="swatches"></div></div>
        <div class="st-row"><span>${tr ? "Aksesuar" : "Accessory"}</span><button type="button" class="mini-pill-btn" id="st-acc">Taç</button></div>
        <div class="st-actions"><button type="button" class="mini-pill-btn" id="st-rnd">🎲 ${tr ? "Rastgele" : "Random"}</button><button type="button" class="mini-pill-btn is-on" id="st-dl">⬇ PNG ${tr ? "İndir" : "Save"}</button></div>
      </div>
    </div>`;

    function buildSvg() {
      const h = hairs[st.hair], sk = skins[st.skin], o = outfits[st.outfit], bg = bgs[st.bg];
      const backHair = st.hairStyle === 0
        ? `<path d="M90 155 C75 60 225 60 210 155 L215 245 C175 265 125 265 85 245 Z" fill="${h}"/>`
        : st.hairStyle === 1
        ? `<circle cx="92" cy="145" r="34" fill="${h}"/><circle cx="208" cy="145" r="34" fill="${h}"/><path d="M94 140 C86 68 214 68 206 140 Z" fill="${h}"/>`
        : `<path d="M92 150 C88 62 212 62 208 150 L200 185 L100 185 Z" fill="${h}"/>`;
      const accSvg = st.acc === 1 ? `<polygon points="122,82 135,54 150,74 165,54 178,82" fill="#facc15" stroke="#b45309" stroke-width="3"/>`
        : st.acc === 2 ? `<circle cx="190" cy="86" r="14" fill="#ef4444"/><circle cx="212" cy="96" r="14" fill="#ef4444"/><circle cx="201" cy="91" r="6" fill="#facc15"/>`
        : st.acc === 3 ? `<rect x="116" y="136" width="30" height="20" rx="6" fill="none" stroke="#1f2937" stroke-width="4"/><rect x="154" y="136" width="30" height="20" rx="6" fill="none" stroke="#1f2937" stroke-width="4"/><line x1="146" y1="146" x2="154" y2="146" stroke="#1f2937" stroke-width="4"/>`
        : st.acc === 4 ? `<text x="190" y="96" font-size="34">⭐</text>` : "";
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 340" width="280" height="318"><rect width="300" height="340" rx="28" fill="${bg}"/><circle cx="150" cy="170" r="118" fill="rgba(255,255,255,0.45)"/>${backHair}<path d="M84 328 L108 214 L192 214 L216 328 Z" fill="${o}" stroke="#fff" stroke-width="5"/><rect x="136" y="186" width="28" height="36" fill="${sk}"/><circle cx="150" cy="146" r="54" fill="${sk}" stroke="#fff" stroke-width="4"/><path d="M100 132 C120 82 180 82 200 132 C170 112 130 112 100 132 Z" fill="${h}"/><circle cx="131" cy="146" r="5.5" fill="#1f2937"/><circle cx="169" cy="146" r="5.5" fill="#1f2937"/><circle cx="118" cy="162" r="7" fill="#fb7185" opacity="0.45"/><circle cx="182" cy="162" r="7" fill="#fb7185" opacity="0.45"/><path d="M137 170 Q150 183 163 170" fill="none" stroke="#e11d48" stroke-width="4" stroke-linecap="round"/>${accSvg}</svg>`;
    }

    function render() {
      container.querySelector("#st-prev").innerHTML = buildSvg();
      container.querySelector("#st-acc").textContent = accs[st.acc];
      hooks.onHud(100, st.hairStyle + 1);
    }

    function fillSw(sel, arr, key) {
      const box = container.querySelector(sel);
      box.innerHTML = arr.map((c, i) => `<button type="button" class="swatch" style="background:${c}" data-i="${i}"></button>`).join("");
      box.querySelectorAll("button").forEach(function (b) { b.addEventListener("click", function () { st[key] = Number(b.getAttribute("data-i")); AFX.click(); render(); }); });
    }
    fillSw("#st-skin", skins, "skin");
    fillSw("#st-hair", hairs, "hair");
    fillSw("#st-out", outfits, "outfit");
    fillSw("#st-bg", bgs, "bg");
    container.querySelector("#st-hs").addEventListener("click", function () { st.hairStyle = (st.hairStyle + 1) % 3; AFX.click(); render(); });
    container.querySelector("#st-acc").addEventListener("click", function () { st.acc = (st.acc + 1) % accs.length; AFX.click(); render(); });
    container.querySelector("#st-rnd").addEventListener("click", function () {
      st.skin = Math.floor(Math.random() * skins.length); st.hair = Math.floor(Math.random() * hairs.length);
      st.hairStyle = Math.floor(Math.random() * 3); st.outfit = Math.floor(Math.random() * outfits.length);
      st.bg = Math.floor(Math.random() * bgs.length); st.acc = Math.floor(Math.random() * accs.length);
      AFX.pickup(); render();
    });
    container.querySelector("#st-dl").addEventListener("click", function () {
      const img = new Image();
      const svg = buildSvg();
      img.onload = function () {
        const cv = document.createElement("canvas"); cv.width = 300; cv.height = 340;
        cv.getContext("2d").drawImage(img, 0, 0);
        const a = document.createElement("a"); a.download = "global-life-play-stil.png"; a.href = cv.toDataURL("image/png"); a.click();
      };
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
      AFX.levelUp();
    });
    render();
    return { pause: function () {}, resume: function () {}, restart: render, destroy: function () {} };
  });

  // 20. PİKSEL SANAT (12x12 Boyama + 5 Şablon + PNG İndirme)
  E.register("piksel-sanat", function (container, hooks) {
    const pal = ["#ffffff", "#0f172a", "#ef4444", "#f97316", "#facc15", "#22c55e", "#06b6d4", "#3b83f7", "#a855f7", "#ec4899", "#92400e", "#94a3b8"];
    const TEMPLATES = {
      Kalp: ["000000000000","002220022200","022222222220","022222222220","022222222220","002222222200","000222222000","000022220000","000002200000","000000000000","000000000000","000000000000"],
      Roket: ["000002200000","000020020000","000026620000","000206602000","000200002000","000201102000","002200002200","022222222220","000034430000","000004400000","000004000000","000000000000"],
      Ev: ["000002200000","000022220000","000222222000","002222222200","022222222220","004444444400","004466444400","00446644a400","00444444a400","00444444a400","055555555550","055555555550"],
      Kedi: ["001100001100","001910019100","001111111100","001111111100","001161161100","001119911100","000111111000","000111111000","001111111100","001111111110","000110011010","000000000000"],
      Araba: ["000000000000","000000000000","000000000000","000777777000","007766667700","077777777770","777777777777","771177771177","001100001100","000000000000","000000000000","000000000000"]
    };
    let color = "#ef4444", cells = Array(144).fill("#ffffff"), drawing = false, painted = 0;
    container.innerHTML = `<div class="dom-game px-wrap">
      <div class="px-side">
        <div class="px-pal" id="px-pal"></div>
        <div class="px-tpls" id="px-tpls"></div>
        <button type="button" class="mini-pill-btn" id="px-clr">Temizle</button>
        <button type="button" class="mini-pill-btn is-on" id="px-dl">⬇ PNG İndir</button>
      </div>
      <div class="px-grid" id="px-grid"></div>
    </div>`;
    const grid = container.querySelector("#px-grid"), palEl = container.querySelector("#px-pal"), tpls = container.querySelector("#px-tpls");
    palEl.innerHTML = pal.map(c => `<button type="button" class="swatch ${c === color ? "is-sel" : ""}" style="background:${c}" data-c="${c}"></button>`).join("");
    palEl.querySelectorAll("button").forEach(function (b) { b.addEventListener("click", function () { color = b.getAttribute("data-c"); palEl.querySelectorAll("button").forEach(x => x.classList.toggle("is-sel", x === b)); }); });
    tpls.innerHTML = Object.keys(TEMPLATES).map(n => `<button type="button" class="mini-pill-btn" data-t="${n}">${n}</button>`).join("");
    function paintGrid() {
      grid.innerHTML = cells.map((c, i) => `<button type="button" class="px-cell" style="background:${c}" data-i="${i}"></button>`).join("");
      grid.querySelectorAll("button").forEach(function (b) {
        const apply = function () { const i = Number(b.getAttribute("data-i")); cells[i] = color; b.style.background = color; painted++; hooks.onHud(painted, 1); };
        b.addEventListener("pointerdown", function () { drawing = true; apply(); AFX.click(); });
        b.addEventListener("pointerenter", function () { if (drawing) apply(); });
      });
    }
    const up = function () { drawing = false; };
    document.addEventListener("pointerup", up);
    tpls.querySelectorAll("button").forEach(function (b) {
      b.addEventListener("click", function () {
        const rows = TEMPLATES[b.getAttribute("data-t")];
        rows.forEach(function (row, r) { row.split("").forEach(function (ch, c) { cells[r * 12 + c] = pal[parseInt(ch, 16)] || "#ffffff"; }); });
        AFX.pickup(); paintGrid();
      });
    });
    container.querySelector("#px-clr").addEventListener("click", function () { cells = Array(144).fill("#ffffff"); paintGrid(); });
    container.querySelector("#px-dl").addEventListener("click", function () {
      const cv = document.createElement("canvas"); cv.width = 360; cv.height = 360; const ctx = cv.getContext("2d");
      cells.forEach(function (c, i) { ctx.fillStyle = c; ctx.fillRect((i % 12) * 30, Math.floor(i / 12) * 30, 30, 30); });
      const a = document.createElement("a"); a.download = "global-life-play-piksel.png"; a.href = cv.toDataURL("image/png"); a.click(); AFX.levelUp();
    });
    // Varsayılan Kalp şablonu ile başlat
    TEMPLATES.Kalp.forEach(function (row, r) { row.split("").forEach(function (ch, c) { cells[r * 12 + c] = pal[parseInt(ch, 16)] || "#ffffff"; }); });
    paintGrid();
    return { pause: function () {}, resume: function () {}, restart: function () { cells = Array(144).fill("#ffffff"); paintGrid(); }, destroy: function () { document.removeEventListener("pointerup", up); } };
  });
})();
