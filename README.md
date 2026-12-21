# Global Life Play v2.1.0 — Web3 & Çoklu Yayıncı HTML5 Oyun Portalı

**Canlı Adresler:**
- Web2 HTTPS (Cloudflare Pages): `https://web3.dekomim.app/`
- Web3 Alan Adı (Polygon / Unstoppable Domains): `globallifegrup.web3`

## İçerik
- **20 Özgün HTML5 Oyun:** `games.js`, `games-arcade.js`, `games-puzzle.js`, `games-multi.js`, `games-creative.js` (sıfır CDN, sıfır reklam, tam IPFS uyumlu).
- **4 Doğrulanmış MIT Lisanslı Açık Kaynak Efsane Oyun** (tek dosya, sıfır harici istek, lisanslar `./LICENSES.md`):
  - **UNDERRUN 3D** (`mit-underrun.html`, Dominic Szablewski — MIT)
  - **Radius Raid** (`mit-radius-raid.html`, Jack Rugile — MIT)
  - **2048 Orijinal** (`mit-2048.html`, Gabriele Cirulli — MIT)
  - **Klasik Tetris** (`mit-tetris.html`, Jake Gordon — MIT)
- **Çoklu Yayıncı Katalog Motoru:** `GameDistribution`, `GameMonetize`, `GamePix` ve özel JSON beslemeleri için otomatik şema algılama, Türkçe kategori eşleme, `gd_sdk_referrer_url` parametresi, sayfalama (`24` oyun/sayfa) ve `ads.txt` hazırlığı.

## Yayıncı Feed Bağlama
1. **GameDistribution** veya **GameMonetize** ücretsiz yayıncı hesabınız onaylandığında aldığınız yetkili satıcı satırlarını `ads.txt` dosyasına ekleyin.
2. JSON katalog URL'sini `config.js` içindeki `externalFeeds` dizisine ekleyin veya arayüzdeki **Yayıncı API (JSON)** penceresinden doğrudan test edin.
