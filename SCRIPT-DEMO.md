# Naskah Demo — Pendaftaran Ekskul Futsal

Dokumen ini dipakai untuk merekam video demo dan menyusun bukti. Total durasi
target **3 menit**. Penanda menit di sini sama dengan yang dipakai saat
menyerahkan bukti, jadi penonton bisa melompat langsung ke bagian yang
dimaksud.

---

## 1. Persiapan sebelum merekam (10 menit)

1. **Ukuran jendela.** Siapkan dua ukuran: laptop (lebar ±1280 px) dan HP
   (±375 px). Di Chrome: buka DevTools (`F12` / `Ctrl+Shift+I`) → ikon
   *Toggle device toolbar* (`Ctrl+Shift+M`) → pilih iPhone SE atau atur lebar
   manual 375 px.
2. **Tab yang dibuka:** `index.html` di browser, dan editor berisi
   `index.html` + `style.css` (untuk segmen struktur halaman).
3. **Sheet:** tutup atau sembunyikan tab Google Sheet asli. Kalau perlu
   menunjukkan hasil tersimpan, siapkan Sheet **duplikat** berisi data contoh
   saja.
4. **Data contoh sudah disiapkan** (lihat bagian 4) supaya tidak ada salah
   ketik saat merekam.
5. **Matikan notifikasi** dan tutup tab lain agar layar bersih.
6. **Rekam resolusi 1920×1080** (atau 1280×720 kalau file terlalu besar).
   Zoom browser 100% supaya teks terbaca.

Sebelum mulai, uji sekali dari awal sampai akhir tanpa merekam.

---

## 2. Peta menit

| Waktu | Segmen | Isi |
|---|---|---|
| **0:00** | Masalah awal | Kenapa pendaftaran lewat chat bermasalah |
| **0:40** | Struktur halaman | Susunan bagian + markup + CSS responsif |
| **1:30** | Isian salah dan pesan validasinya | Isi salah → error → perbaiki → berhasil |
| **2:20** | Tampilan HP vs laptop | Layar sempit lalu lebar, hal yang sama |
| **2:50** | Penutup | Hasil, privasi, satu pelajaran |

---

## 3. Naskah per segmen

### 0:00 — Masalah awal (40 detik)

**Di layar:** halaman dalam keadaan normal di ukuran laptop, belum di-scroll.
Boleh juga membuka tangkapan layar chat lama (disamarkan) sebagai pembanding.

**Narasi:**

> "Dulu pendaftaran ekskul Futsal lewat chat. Masalahnya tiga: pesan
> tenggelam jadi ada yang tidak tercatat, isiannya tidak seragam — ada yang
> cuma tulis nama panggilan atau nomor tanpa awalan nol delapan — dan panitia
> harus menyalin ulang ke spreadsheet. Sekarang pendaftaran pindah ke satu
> halaman seperti ini."

**Aksi:** scroll pelan dari hero ke bagian Info, tunjukkan jadwal dan syarat.

---

### 0:40 — Struktur halaman (50 detik)

**Di layar:** editor dengan `index.html`, lalu `style.css`.

**Narasi:**

> "Halamannya satu file HTML, satu CSS, satu JavaScript. Urutannya: header
> berisi navigasi dan ajakan daftar, lalu bagian info berisi jadwal dan
> syarat, bagian alur tiga langkah, galeri dokumentasi, lalu formulir, dan
> footer kontak panitia.
>
> Semuanya pakai elemen semantik: header, main, section, form. Tiap isian
> punya label yang benar-benar terhubung ke input-nya, dan pesan error punya
> `aria-live` supaya dibacakan pembaca layar.
>
> Untuk tata letak saya mobile-first: gaya dasar untuk layar sempit, lalu
> `min-width` untuk layar lebar. Kartu info jadi dua kolom di atas 720 px,
> langkah alur jadi tiga kolom, dan formulir dibatasi 640 px supaya barisnya
> tetap nyaman dibaca."

**Aksi:** sorot `header.hero`, `#info`, `#alur`, `#galeri`, `#daftar` di `index.html`;
lalu di `style.css` sorot blok `:root` (token warna) dan dua media query
`@media (max-width: 560px)` dan `@media (min-width: 720px)`.

---

### 1:30 — Isian salah dan pesan validasinya (50 detik)

**Di layar:** formulir `#daftar`, kursor di isian Nama. Lakukan berurutan dan
beri jeda satu detik setelah tiap error muncul.

**Narasi:**

> "Sekarang saya coba isi dengan sengaja salah."
>
> *(klik Kirim dengan semua kosong)* "Kalau semuanya kosong, muncul tiga pesan
> sekaligus dan kursor langsung pindah ke isian pertama yang salah."
>
> *(Nama: `Al`)* "Nama terlalu pendek, minimal tiga huruf."
>
> *(Nama: `Budi123`)* "Angka tidak diterima di nama."
>
> *(WA: `12345`)* "Nomor harus diawali nol delapan atau plus enam dua delapan.
> Spasi dan strip tetap boleh, jadi `0812-3456-7890` diterima."
>
> *(Kelas: `=1+1`)* "Kelas tidak boleh berisi simbol, jadi isian seperti ini
> tidak akan pernah dibaca Sheet sebagai rumus."

**Lalu isi benar:**

| Isian | Nilai |
|---|---|
| Nama lengkap | `Budi Santoso` |
| Nomor WhatsApp | `0812-3456-7890` |
| Kelas | `XI IPA 2` |

**Narasi:**

> "Kalau sudah benar, pesan error hilang sendiri dan tombol kirim jalan.
> Selama proses, tombol dinonaktifkan supaya tidak terkirim dua kali. Hasilnya
> pesan hijau: pendaftaran berhasil, dan formulir kembali kosong."

**Aksi:** klik Kirim, tunggu sampai pesan hijau muncul (±2 detik). Pesan
berhasilnya berbunyi "Pendaftaran berhasil. Sampai ketemu di latihan!" dan
formulir langsung dikosongkan.

Kalau ingin menunjukkan penolakan nomor ganda: setelah formulir dikosongkan,
isi ulang ketiga isian dengan nomor yang sama persis, lalu kirim lagi. Pesan
merahnya "Nomor ini sudah terdaftar. Hubungi panitia kalau ada yang perlu
diubah." Penolakan ini hanya muncul kalau halaman benar-benar tersambung ke
Sheet — di mode contoh tidak ada data pembanding.

> Kalau sambungan ke Sheet asli tidak ingin dipakai saat merekam, kosongkan
> `URL_PENYIMPANAN` di `script.js` lebih dulu. Validasi dan semua pesan error
> tetap sama, tetapi kiriman yang benar berhenti di pesan "Mode contoh: isian
> sudah benar, tapi data BELUM dikirim atau disimpan." — jadi lompati bagian
> nomor ganda. Sebutkan itu apa adanya di narasi, jangan diklaim tersimpan.

---

### 2:20 — Tampilan HP vs laptop (30 detik)

**Di layar:** DevTools dengan mode perangkat, lebar ±375 px.

**Narasi:**

> "Di layar HP, menu turun ke baris sendiri dan rata kiri, tombol jadi selebar
> layar, dan kartu-kartu menumpuk satu kolom. Tidak ada teks yang terpotong
> dan tidak ada scroll ke samping. Kalau layarnya dipersempit lagi sampai ±320
> px, fakta di hero ikut jadi satu kolom."

**Aksi:** tampilkan bagian hero, kartu info, dan formulir di 375 px. Lalu lepas
mode perangkat dan tampilkan tiga bagian yang sama di ukuran laptop untuk
perbandingan. Bisa juga pakai *responsive mode* DevTools untuk menunjukkan
perpindahan 2 kolom → 1 kolom.

---

### 2:50 — Penutup (10 detik)

**Narasi:**

> "Semua data masuk ke satu Google Sheet yang hanya dibagikan ke panitia, dan
> setelah acara datanya dihapus. Pelajaran paling berguna: memeriksa isian di
> browser itu untuk kenyamanan, tapi pemeriksaan yang menentukan tetap harus
> di server."

---

## 4. Data contoh

**Isian salah** (tidak pernah terkirim, aman diulang):

| Isian | Nilai | Pesan yang muncul |
|---|---|---|
| Nama | *(kosong)* | Nama belum diisi. |
| Nama | `Al` | Nama minimal 3 huruf. |
| Nama | `Budi123` | Nama hanya boleh huruf, spasi, titik, apostrof, dan strip. |
| WA | `12345` | Nomor belum benar. Awali dengan 08 atau +628… |
| Kelas | `=1+1` | Kelas hanya boleh huruf, angka, spasi, titik, dan strip. |

**Isian benar** (kirim paling banyak sekali dengan data contoh):

| Isian | Nilai |
|---|---|
| Nama | `Budi Santoso` |
| WA | `0812-3456-7890` |
| Kelas | `XI IPA 2` |

---

## 5. Daftar bukti yang dikumpulkan

- [ ] Video demo 3 menit dengan penanda menit 0:00 / 0:40 / 1:30 / 2:20.
- [ ] Tangkapan layar `index.html` dan `style.css` (boleh potongan, asal
      bagian struktur dan media query terlihat).
- [ ] Tangkapan layar tiga error sekaligus (semua isian kosong).
- [ ] Tangkapan layar isian benar + pesan hijau berhasil.
- [ ] Tangkapan layar tampilan 375 px dan 1280 px.
- [ ] Tangkapan layar baris data contoh di Sheet **duplikat** (opsional).
- [ ] Riwayat commit (`git log --oneline`) atau tabel di README bagian 9.
- [ ] Artikel studi kasus (kerangka di bagian 7).

---

## 6. Aturan penyamaran data

- Jangan tampilkan nomor WhatsApp asli pendaftar. Ganti dengan `0812-3456-7890`
  atau tutup kolomnya dengan kotak.
- Jangan tampilkan nama lengkap asli; pakai `Budi Santoso`, `Siti Rahma`, dst.
- Kalau memperlihatkan Sheet, pakai file duplikat berisi data contoh, bukan
  Sheet yang dipakai panitia.
- Jangan tampilkan URL Web App Apps Script di video (cukup bilang "sudah
  tersambung").
- Data pendaftar disimpan di Sheet yang hanya bisa dibuka panitia; video dan
  tangkapan layar tidak boleh memperlihatkan isinya yang asli.

---

## 7. Kerangka artikel studi kasus ("Ceritakan")

Tulis 400–600 kata. Isi angka dan kutipan yang benar-benar terjadi; bagian
dalam `[...]` wajib diganti, jangan dibiarkan.

### Judul

Dari chat yang tenggelam ke satu formulir: memindahkan pendaftaran ekskul
Futsal

### 1. Masalah

- Pendaftaran lewat chat: berapa grup/percakapan yang dipakai?
- Akibat konkret: ada pendaftar yang tidak tercatat? Isian yang paling sering
  keliru apa?
- Waktu yang habis untuk menyalin ulang data: sekitar `[...]` menit per
  pendaftar?

### 2. Keputusan saya

- **Tiga isian saja** (nama, WhatsApp, kelas) — alasan: pendaftar anak sekolah
  membuka halaman dari HP, makin sedikit isian makin kecil kemungkinan
  ditinggalkan di tengah.
- **Aturan validasi** dan alasannya: nama minimal 3 huruf, hanya huruf dan
  tanda baca nama; nomor harus `08`/`628`/`+628` lalu 7–11 angka; kelas tanpa
  simbol. Sebutkan satu aturan yang sempat kamu ubah dan kenapa.
- **Pesan error yang menjelaskan cara memperbaiki**, bukan hanya "tidak
  valid" — sebutkan contohnya.
- **Validasi ganda**: di browser untuk kecepatan, di server karena browser
  bisa dilewati.
- **Nomor sebagai kunci** untuk menolak pendaftaran ganda, dengan
  `LockService` supaya kiriman bersamaan tidak dobel.
- **Privasi sejak awal**: Sheet hanya untuk panitia, data dihapus setelah
  acara.

### 3. Hasil

- Jumlah pendaftar: `[...]` orang dalam `[...]` hari.
- Berapa yang sebelumnya tidak tercatat lewat chat: `[...]`.
- Berapa kiriman ganda yang tertolak otomatis: `[...]`.
- Waktu yang dihemat panitia: `[...]`.
- Kutipan panitia (1–2 kalimat, dengan izin): _"[...]"_
- Masalah yang masih tersisa: misalnya belum ada pembatas spam.

### 4. Yang saya pelajari

- Hal teknis yang baru dipahami (mis. `aria-describedby`, `finally` untuk
  mengembalikan tombol, kenapa balasan Google bisa berupa HTML).
- Hal non-teknis (mis. memilih aturan validasi yang tidak menolak nama wajar).
- Yang akan diubah kalau dilanjutkan: `[...]`.

---

## 8. Kalau ada yang tidak berjalan saat merekam

| Gejala | Cek |
|---|---|
| Muncul "Mode contoh" | `URL_PENYIMPANAN` di `script.js` kosong — isi URL `/exec` |
| Muncul "URL penyimpanan belum benar…" | Isinya bukan alamat Web App utuh — harus diawali `https://script.google.com/macros/s/` dan diakhiri `/exec` |
| Muncul "Server sibuk, coba lagi sebentar." | Ada kiriman hampir bersamaan; tunggu sebentar lalu kirim ulang |
| Muncul "datanya tidak terbaca" | Akses deployment bukan **Anyone**, atau deployment belum versi terbaru |
| Tombol kirim tidak bisa diklik | JavaScript gagal dimuat; buka Console browser dan muat ulang |
| Pesan error tidak muncul | Pastikan menguji file lewat browser, bukan pratinjau editor |

Panduan lengkap: [PANDUAN-PENYIMPANAN.md](PANDUAN-PENYIMPANAN.md).
