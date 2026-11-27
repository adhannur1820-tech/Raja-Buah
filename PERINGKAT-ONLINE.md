# Mengaktifkan peringkat online (Supabase)

Secara bawaan peringkat hanya tersimpan di perangkat pemain. Supaya pemain bisa saling berlomba,
skor harus disimpan di server. Panduan ini memakai Supabase (ada paket gratis; cek batasnya di situs mereka).
Layanan lain seperti Firebase juga bisa, tapi `board.js` sudah disiapkan untuk Supabase.

## 1. Buat proyek
1. Daftar di supabase.com, buat proyek baru.
2. Di menu **SQL Editor**, jalankan:

```sql
create table scores (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 14),
  score int not null check (score between 0 and 2000000),
  mode text not null check (mode ~ '^(santai|normal|sulit|harian-[0-9]{4}-[0-9]{1,2}-[0-9]{1,2})$'),
  tier int,
  rid text,
  created_at timestamptz default now()
);
create index scores_mode_score on scores (mode, score desc);

alter table scores enable row level security;
create policy "semua boleh baca" on scores for select using (true);
create policy "semua boleh kirim skor" on scores for insert with check (true);
-- Sengaja TIDAK ada kebijakan update/delete: pemain tidak bisa mengubah atau menghapus skor.
```

Catatan: mode **Harian** dikirim dengan nama seperti `harian-2026-11-27`, jadi peringkat harian
otomatis terpisah tiap tanggal. Tanggal memakai jam di HP pemain, jadi di zona waktu berbeda
hari bisa bergeser beberapa jam.

## 2. Isi board.js
Di **Project Settings > API** salin **Project URL** dan kunci **anon/publishable**.
Isi `URL` dan `KEY` di `board.js`, ubah `ENABLED` menjadi `true`.
Jangan pernah memakai kunci `service_role` di dalam game.

## 3. Pasang file
- itch.io: ZIP harus berisi `index.html` dan `board.js` di akar.
- Android: `board.js` sudah ada di folder `www`. Jalankan `npx cap sync android`.

## Penting: soal curang
Skor dihitung di HP pemain, jadi pemain yang paham teknis bisa mengirim skor palsu.
Pengamanan dasar yang sudah ada: batas skor maksimal 2.000.000 dan panjang nama 14 huruf.
Langkah tambahan yang bisa kamu lakukan:
- Pantau tabel `scores` di dasbor Supabase dan hapus skor yang tidak masuk akal atau nama yang kasar.
- Kalau peringkat sudah ramai, tambahkan validasi di server (Supabase Edge Function) yang memeriksa skor
  sebelum disimpan. Ini perlu pengerjaan terpisah.
Nama pemain diketik bebas, jadi siapkan cara menghapus nama yang tidak pantas.

## Privasi
Begitu peringkat online aktif, nama dan skor pemain dikirim ke server. Tambahkan hal ini ke
kebijakan privasi sebelum mengaktifkannya (minta saya memperbarui halaman kebijakannya).
