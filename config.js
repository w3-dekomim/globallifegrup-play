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
  version: "v2.2.1",
  // Sayfa başına gösterilecek maksimum oyun (binlerce oyun için sayfalama)
  pageSize: 24,
  // GameDistribution embed URL'lerine otomatik eklenen onaylı referans adres
  gdReferrerUrl: "https://web3.dekomim.app/",
  // Çoklu yayıncı kataloğu: rate-limit (429) yememek için ilk açılışta tek bir 200 oyunluk
  // resmi GameMonetize beslemesi çekilir ve 6 saat localStorage önbelleğinde tutulur.
  externalFeeds: [
    { provider: "GameMonetize", url: "https://gamemonetize.com/feed.php?format=0&num=200&page=1" }
  ],
  // Geriye dönük tekli JSON besleme yolu (opsiyonel)
  externalFeedUrl: "",
  // GameMonetize sonraki sayfalar için dinamik yükleme desteği ("+200 Oyun Daha Yükle")
  gmNextPageStart: 2,
  gmCacheHours: 6
};
