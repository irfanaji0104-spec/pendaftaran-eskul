# Satu Keputusan Teknis — C3 dan C4

Dua paragraf di bawah siap ditempel ke bagian **"Satu keputusan teknis"** pada
dokumen penilaian. Masing-masing 4 kalimat: apa yang dipilih, mengapa, dan
bagaimana dicek. Baris bukti di bawahnya jangan ikut ditempel ke paragraf,
taruh sebagai catatan di tabel bukti.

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
