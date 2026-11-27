# Membuat APK Raja Buah lewat GitHub (tanpa Android Studio)

Kamu butuh: akun GitHub gratis dan browser. Tidak perlu memasang apa pun di komputer.

## Langkah
1. Masuk ke github.com, klik **New repository**. Nama: `raja-buah`. Pilih **Private** (privat) atau Public, lalu **Create repository**.
2. Ekstrak ZIP ini di komputer. Unggah isinya ke repository:
   - Klik **uploading an existing file**, lalu seret SEMUA isi folder (termasuk folder `www`, `assets`, `scripts`, dan `.github`).
   - Folder `.github` bersifat tersembunyi. Kalau tidak ikut terunggah, buat manual:
     **Add file > Create new file**, ketik nama `.github/workflows/build-apk.yml`, lalu tempel isi file itu.
   - Klik **Commit changes**.
3. Buka tab **Actions**. Kalau ada tombol untuk mengaktifkan workflow, klik.
4. Pilih **Build APK Raja Buah** di kiri, klik **Run workflow**. Tunggu sekitar 5 sampai 15 menit sampai ada tanda centang hijau.
5. Klik hasil run tersebut, gulir ke bagian **Artifacts**, unduh **raja-buah-apk** (berupa ZIP berisi file `.apk`).

## Memasang di HP
1. Kirim file APK ke HP (WhatsApp, Drive, kabel).
2. Buka filenya. Android akan meminta izin **pasang dari sumber tidak dikenal** untuk aplikasi yang kamu pakai membukanya. Izinkan.
3. Kalau muncul peringatan Play Protect, pilih "Tetap instal" (karena APK ini kamu buat sendiri).

## Catatan penting
- APK ini adalah **APK uji (debug)**. Cukup untuk dicoba dan dibagikan ke teman, tapi **tidak bisa diunggah ke Google Play**. Untuk Play Store dibutuhkan file AAB yang ditandatangani dengan keystore milikmu (langkah terpisah).
- Iklan di APK ini adalah **iklan uji** Google, belum menghasilkan uang.
- ID aplikasi sementara: `com.farhannur.rajabuah` (di `capacitor.config.json`). Ganti sebelum rilis ke Play Store, karena tidak bisa diubah setelah terbit.
- Kalau build gagal (tanda silang merah), buka run-nya, klik langkah yang berwarna merah, salin pesan errornya, dan kirim ke saya. Saya belum bisa menguji alur ini langsung, jadi sangat mungkin perlu penyesuaian kecil, misalnya karena versi Capacitor atau plugin AdMob.
