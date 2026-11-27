/* Jembatan iklan rewarded AdMob untuk Raja Buah.
   Di browser biasa file ini tidak melakukan apa-apa (game memakai iklan simulasi).
   Di aplikasi Android (Capacitor) file ini memasang window.MB_ADS.showRewarded(selesai). */
(function () {
  // ===== PENGATURAN =====
  var USE_TEST = true; // WAJIB true saat mengembangkan. Ubah ke false hanya saat rilis.
  var AD_UNIT_TEST = "ca-app-pub-3940256099942544/5224354917"; // ID uji resmi Google (rewarded, Android)
  var AD_UNIT_PROD = "GANTI-DENGAN-ID-UNIT-IKLAN-REWARDED-MILIKMU"; // contoh bentuk: ca-app-pub-xxxxxxxxxxxxxxxx/yyyyyyyyyy
  // ======================

  var cap = window.Capacitor;
  if (!cap || !cap.isNativePlatform || !cap.isNativePlatform()) return;
  var AdMob = cap.Plugins && cap.Plugins.AdMob;
  if (!AdMob) { console.warn("Plugin AdMob tidak ditemukan"); return; }

  var busy = false;
  var ready = (async function () {
    try {
      await AdMob.initialize({ initializeForTesting: USE_TEST });
      try { // formulir persetujuan (UMP) bila diwajibkan
        var ci = await AdMob.requestConsentInfo();
        if (ci && ci.canRequestAds === false && ci.isConsentFormAvailable) await AdMob.showConsentForm();
      } catch (e) { console.warn("Consent:", e); }
    } catch (e) { console.warn("AdMob gagal dimulai:", e); }
  })();

  window.MB_ADS = {
    showRewarded: async function (selesai) {
      if (busy) return;
      busy = true;
      try {
        if (window.toast) toast("Memuat iklan…");
        await ready;
        await AdMob.prepareRewardVideoAd({
          adId: USE_TEST ? AD_UNIT_TEST : AD_UNIT_PROD,
          isTesting: USE_TEST
        });
        var hadiah = await AdMob.showRewardVideoAd(); // selesai hanya jika pemain berhak atas hadiah
        if (hadiah) selesai();
      } catch (e) {
        console.warn("Iklan gagal:", e);
        if (window.toast) toast("Iklan belum tersedia, coba lagi nanti");
      } finally { busy = false; }
    }
  };
})();
