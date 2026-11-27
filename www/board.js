/* Papan peringkat ONLINE (opsional) untuk Raja Buah.
   Selama ENABLED = false, game hanya memakai peringkat di perangkat.
   Panduan lengkap: PERINGKAT-ONLINE.md */
(function () {
  // Alamat halaman game kamu (dipakai tombol "Bagikan skor"). Ganti sesuai alamat aslinya.
  window.MB_SHARE_URL = "https://farhan-nur-ramadhan.itch.io/raja-buah";

  var ENABLED = false;                                  // ubah ke true setelah diisi
  var URL = "https://GANTI-PROJECT.supabase.co";        // Project URL dari Supabase
  var KEY = "GANTI-DENGAN-KUNCI-ANON-PUBLIK";           // anon/publishable key (BUKAN service_role!)
  var TABLE = "scores";

  if (!ENABLED) return;
  var H = { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json" };

  window.MB_BOARD = {
    submit: function (e) {
      return fetch(URL + "/rest/v1/" + TABLE, {
        method: "POST",
        headers: Object.assign({ Prefer: "return=minimal" }, H),
        body: JSON.stringify({
          name: String(e.name).slice(0, 14),
          score: e.score | 0,
          mode: e.mode,
          tier: e.tier | 0,
          rid: String(e.rid)
        })
      }).then(function (r) { if (!r.ok) throw new Error("submit"); });
    },
    fetch: function (mode) {
      return fetch(URL + "/rest/v1/" + TABLE + "?mode=eq." + encodeURIComponent(mode) +
        "&select=name,score&order=score.desc&limit=10", { headers: H })
        .then(function (r) { if (!r.ok) throw new Error("fetch"); return r.json(); })
        .then(function (rows) { return rows.map(function (x) { return { n: x.name, s: x.score }; }); });
    }
  };
})();
