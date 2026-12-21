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
  version: "v2.1.0",
  // Sayfa başına gösterilecek maksimum oyun (binlerce oyun için sayfalama)
  pageSize: 24,
  // GameDistribution embed URL'lerine otomatik eklenen onaylı referans adres
  gdReferrerUrl: "https://web3.dekomim.app/",
  // Çoklu yayıncı kataloğu: GameDistribution, GameMonetize, GamePix veya özel JSON.
  // Yayıncı hesabınız onaylandığında ilgili satırı açıp kendi ID/URL bilginizi yazın:
  externalFeeds: [
    // { provider: "gamemonetize", url: "https://gamemonetize.com/rssfeed.php?format=json&category=All&type=html5&popularity=best&amount=100" },
    // { provider: "gamedistribution", url: "./external-feed.json" },
    // { provider: "gamepix", url: "https://games.gamepix.com/games?sid=YOUR_SID&limit=100&offset=0" }
  ],
  // Geriye dönük tekli JSON besleme yolu (ör. "./external-feed.json")
  externalFeedUrl: ""
};
