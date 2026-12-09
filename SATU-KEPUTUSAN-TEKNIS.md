# Satu Keputusan Teknis — C1, C3, dan C4

Tiga paragraf di bawah siap ditempel ke bagian **"Satu keputusan teknis"** pada
dokumen penilaian. Masing-masing 4 kalimat: apa yang dipilih, mengapa, dan
bagaimana dicek. Baris bukti di bawahnya jangan ikut ditempel ke paragraf,
taruh di tabel bukti atau di kolom "berkas / baris / bagian".

## Peta lokasi bukti

| Kemampuan | Berkas | Baris | Bagian | Video |
|---|---|---|---|---|
| C1 Struktur semantik | `index.html` | 12–215 | header, nav, main, section, article, ol, footer | 0:40–1:30 |
| C3 Tata letak responsif | `style.css` | 522–545, 746–871 | galeri, `@media`, formulir 640 px | 2:20–2:50 |
| C4 Formulir dan validasi | `index.html`, `script.js` | 168–207, 38–58 | form, label, `type="tel"`, aturan validasi | 1:30–2:20 |

---

## C1 — Struktur halaman dengan markup semantik

> **Struktur:** saya memakai `<header>` untuk kepala halaman, `<nav>` untuk
> menu utama, `<main>` untuk seluruh isi, `<section aria-labelledby>` untuk
> tiap bagian, `<article>` untuk dua kartu info, `<ol>` untuk tiga langkah
> berurutan, dan `<footer>` untuk kontak panitia. Elemen itu saya pilih
> daripada `<div>` karena `<nav>`, `<main>`, dan `<footer>` memberi nama
> bagian yang dikenali pembaca layar, sehingga pengguna bisa melompat
> langsung ke menu atau ke isi utama, sedangkan `<div>` tidak menjelaskan apa
> pun. Hierarki judulnya satu `<h1>` di hero, `<h2>` untuk tiap bagian, dan
> `<h3>` hanya untuk isi bagian seperti kartu dan langkah, jadi tidak ada
> tingkat yang terlewat. Cara memeriksanya: buka panel Accessibility di
> DevTools lalu tekan Tab; landmark header, navigation, main, dan footer
> muncul berurutan, dan fokus berpindah dari tautan lompat ke navigasi, isi,
> formulir, lalu footer.

**Lokasi bukti C1**

- `index.html` baris **12** — tautan lompat ke formulir (dilewati kalau tidak
  perlu, tapi menunjukkan urutan baca).
- `index.html` baris **14–55** — `<header>`, di dalamnya `<nav aria-label="Navigasi utama">`
  (16–33), `<ul class="nav-links">` (27), dan `<h1>` (37).
- `index.html` baris **57–210** — `<main>` berisi empat `<section>`: `#info`
  (58), `#alur` (105), `#galeri` (130), `#daftar` (161).
- `index.html` baris **66** dan **87** — dua `<article class="card">` untuk
  jadwal dan syarat; baris **111** `<ol class="steps">` karena langkahnya
  berurutan.
- `index.html` baris **138–158** — `<figure>` dengan `<figcaption>` untuk
  galeri; baris **168–207** `<form>`; baris **212–215** `<footer>`.
- Hierarki judul: `<h1>` baris 37; `<h2>` baris 61, 108, 133, 164; `<h3>`
  baris 73, 94, 114, 119, 124. Tidak ada `<h3>` yang muncul sebelum `<h2>`.
- Video **0:40–1:30** — struktur `index.html` disorot berurutan dari
  `header.hero` sampai `footer`.

**Cara mengisi kolom "berkas / baris / bagian"**

| Kolom | Isi |
|---|---|
| Berkas | `index.html` |
| Baris | 14–55 (header + nav), 57–210 (main), 212–215 (footer) |
| Bagian | 3.4.2 Struktur halaman (sesuaikan nomor bagian laporanmu) |

---

## C3 — Tata letak yang menyesuaikan ukuran layar

> **Tata letak:** saya memakai pendekatan *mobile first*: gaya dasar ditulis
> untuk layar sempit, lalu `min-width` 560 px membuat galeri dua kolom, dan
> 720 px membuat kartu info dua kolom serta galeri tiga kolom, sementara
> formulir dibatasi 640 px supaya baris teksnya tetap nyaman dibaca. Alasannya,
> calon pendaftar membuka halaman dari HP, jadi versi HP harus menjadi dasar,
> bukan hasil susulan setelah versi laptop selesai. Saya juga memberi
> `min-width: 0` pada tiap `figure` galeri dan `height: auto` pada gambarnya,
> karena tanpa itu foto 16:9 bisa memaksa kolom melebar dan memunculkan geser
> ke samping. Saya mengeceknya di mode perangkat Chrome pada lebar 375, 600,
> dan 1000 px: galeri berubah dari 1 ke 2 lalu 3 kolom, dan `scrollWidth`
> selalu lebih kecil dari lebar layar, jadi tidak ada scroll ke samping.

**Lokasi bukti C3**

- Video **2:20–2:50** — jendela dikecilkan sampai ±375 px, lalu dilepas ke
  ukuran laptop; galeri dan kartu terlihat berubah kolom.
- Video **0:40–1:30** — blok `@media` di `style.css` disorot di editor.
- `style.css` baris **522–545** (galeri + foto 16:9), **746–799** (≤560 px),
  **803–808** (galeri 2 kolom mulai 560 px), **812–820** (≤360 px),
  **831–871** (2 kolom info dan 3 kolom galeri mulai 720 px), **555**
  (formulir maksimal 640 px).
- Bukti ukur: pada 375 px galeri 1 kolom (320×180), pada 600 px 2 kolom
  (264×149), pada 1000 px 3 kolom (294×165), tanpa scroll horizontal.

**Yang dilakukan di video**

1. Buka halaman di lebar laptop, scroll pelan sampai galeri.
2. Buka mode perangkat (`Ctrl+Shift+M`), pilih 375 px, tunjukkan galeri dan
   formulir.
3. Lepas mode perangkat, kembali ke lebar laptop, tunjukkan bagian yang sama.

---

## C4 — Formulir: label, jenis input, pesan validasi

> **Formulir:** saya memilih `type="tel"` dengan `inputmode="tel"` untuk nomor
> WhatsApp, bukan `type="number"`, karena nomor bisa diawali `+` dan berisi
> strip atau spasi, sedangkan `number` membuang nol di depan dan menampilkan
> tombol panah yang tidak berguna di sini. Nama dan kelas tetap `type="text"`,
> dan ketiga isian punya `<label for>` serta `aria-describedby` yang menunjuk
> ke petunjuk dan pesan errornya, jadi pembaca layar membacakan keduanya.
> Aturan nomor saya batasi ke awalan `08`, `628`, atau `+628` lalu 7–11 angka,
> tetapi spasi, titik, dan strip dibersihkan dulu sebelum diperiksa, supaya
> orang tidak ditolak hanya karena cara menulisnya. Saya mengeceknya dengan
> mengirim formulir kosong, lalu mengisi `Al`, `Budi123`, `12345`, dan
> `=1+1`: tiap pesan muncul di isian yang tepat, hilang saat isian diperbaiki,
> dan data benar berakhir di pesan hijau "Pendaftaran berhasil".

**Lokasi bukti C4**

- Video **1:30–2:20** — formulir dikirim kosong, lalu diisi salah satu per
  satu, diperbaiki, dan berhasil.
- `index.html` baris **168–207** — `form`, tiga `label for`, `type="tel"` +
  `inputmode="tel"`, `aria-describedby`, `aria-live` pada pesan error.
- `script.js` baris **38–58** — tiga aturan validasi dan pesan yang
  menjelaskan cara memperbaiki.
- `style.css` baris **635–642** — tampilan isian saat `aria-invalid="true"`
  (garis merah), supaya salah isian terlihat, bukan hanya terbaca.
- `apps-script.gs` — validasi ulang di server, karena JavaScript di browser
  bisa dilewati.

**Yang dilakukan di video**

1. Klik **Kirim** saat semua kosong: tiga pesan muncul, kursor pindah ke
   isian pertama.
2. Isi `Al` → `Budi123` → nomor `12345` → kelas `=1+1`, tunjukkan pesannya.
3. Isi data benar (`Budi Santoso`, `0812-3456-7890`, `XI IPA 2`), kirim, dan
   tunjukkan pesan hijau.

---

## Catatan saat menilai

- Jangan hanya menunjuk video. Tunjukkan juga **baris stylesheet** dan
  **baris HTML form**, karena verifier meminta aturan tata letak ditunjuk di
  stylesheet dan alasan dicek di layar sempit serta lebar.
- Jangan tampilkan nomor atau nama pendaftar asli. Data contoh di video sudah
  memakai angka dan nama palsu.
- Kalau verifier meminta "menit di video", pakai **2:20–2:50** untuk C3 dan
  **1:30–2:20** untuk C4; dua rentang itu sudah ada di `SCRIPT-DEMO.md`.
