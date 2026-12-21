// Global Life Play — Hibrit Oyun Portalı Yapılandırması
window.GLG_PLAY_CONFIG = {
  brandName: "GLOBAL LIFE PLAY",
  taglineTr: "ÜCRETSİZ ONLİNE OYUNLAR OYNA",
  taglineEn: "PLAY FREE ONLINE GAMES",
  publisher: "Global Life Grup",
  web3Domain: "globallifegrup.web3",
  polygonChainId: 137,
  walletAddress: "0x2A6FDf0a589de5280D53E7284dE04768c36978De",
  updatedAtTr: "21 Aralık 2026",
  updatedAtEn: "December 21, 2026",
  version: "v2.3.0",
  // Sayfa başına gösterilecek maksimum oyun (binlerce oyun için sayfalama)
  pageSize: 24,
  // GameDistribution embed URL'lerine otomatik eklenen onaylı referans adres
  gdReferrerUrl: "https://web3.dekomim.app/",
  // Çoklu yayıncı kataloğu: gm-catalog.json Cloudflare Edge CDN üzerinden
  // anında (0 HTTP 429 hatasıyla) 1.500+ gerçek GameMonetize oyununu yükler.
  externalFeeds: [
    { provider: "GameMonetize", url: "./gm-catalog.json?v=2.3.0" }
  ],
  // Geriye dönük tekli JSON besleme yolu (opsiyonel)
  externalFeedUrl: "",
  // "+200 Oyun Daha Yükle" düğmesi 1-3 sayfaları zaten gm-catalog.json'da olduğu için 4'ten başlar
  gmNextPageStart: 4,
  gmCacheHours: 6
};
