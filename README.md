# Pendaftaran Ekskul Futsal — SMKN 5 Surakarta

Satu halaman untuk mendaftar ekskul Futsal tanpa lewat chat panitia.
Pendaftar mengisi tiga isian (nama, nomor WhatsApp, kelas), halaman memeriksa
isian itu sebelum dikirim, lalu data yang lolos disimpan ke Google Sheet yang
hanya dibuka panitia.

Halaman statis: HTML + CSS + JavaScript biasa, tanpa build tool dan tanpa
framework. Penyimpanan memakai Google Apps Script yang menempel di Sheet.

---

## 1. Masalah yang diselesaikan

Pendaftaran sebelumnya lewat chat. Akibatnya:

- Pesan tenggelam di antara obrolan lain, ada pendaftar yang tidak tercatat.
- Isian tidak seragam: ada yang hanya menulis nama panggilan, nomor tanpa
  awalan `08`, atau kelas tanpa jurusan.
- Nomor ganda sulit dicek karena data tersebar di beberapa chat.
- Panitia harus menyalin ulang ke spreadsheet secara manual.

Halaman ini memindahkan pendaftaran ke satu formulir: isian wajib, format
diperiksa di browser **dan** di server, nomor ganda ditolak otomatis, dan
semua data masuk ke satu Sheet.

---

## 2. Cara menjalankan

Tidak perlu instalasi apa pun:

1. Buka `index.html` di browser (klik dua kali), atau
2. Jalankan server statis kalau ingin mengujinya seperti di hosting:

   ```bash
   python3 -m http.server 8000
   # lalu buka http://localhost:8000
   ```

Penyimpanan ke Sheet sudah tersambung — URL Web App ada di baris ke-3
`script.js` (`URL_PENYIMPANAN`). Kalau URL itu dikosongkan, halaman tetap
berjalan dalam **mode contoh**: validasi tetap jalan, tetapi data tidak
dikirim ke mana pun dan muncul pesan "Mode contoh".

Langkah menyambungkan Sheet dari nol, cara menguji, dan daftar error:
**[PANDUAN-PENYIMPANAN.md](PANDUAN-PENYIMPANAN.md)**.

---

## 3. Struktur file

| File | Isi |
|---|---|
| `index.html` | Struktur halaman: hero, info, alur, formulir, footer |
| `style.css` | Tampilan, token warna, dan aturan responsif (`@media`) |
| `script.js` | Aturan validasi, pesan error, pengiriman ke Sheet |
| `apps-script.gs` | Skrip di Google Apps Script: validasi ulang, cek nomor ganda, tulis baris |
| `PANDUAN-PENYIMPANAN.md` | Panduan menyambungkan Sheet + tabel troubleshooting |
| `SCRIPT-DEMO.md` | Naskah demo video + penanda menit + kerangka artikel studi kasus |
| `NARASI-TTS.md` | Teks narasi siap tempel ke text-to-speech (ClipCamp) + catatan pelafalan |
| `SATU-KEPUTUSAN-TEKNIS.md` | Paragraf "Satu keputusan teknis" untuk C1, C3, C4 + peta lokasi bukti |
| `README.md` | File ini |

---

## 4. Struktur dan tata letak halaman

### Urutan bagian

1. **`.skip-link`** — tautan "Langsung ke formulir" untuk pengguna keyboard,
   tersembunyi sampai difokus.
2. **`header.hero` (`#atas`)** — latar biru navy dengan dua *radial gradient*
   dan pola garis halus, berisi navigasi (`Info`, `Galeri`, `Alur daftar`, `Daftar`),
   judul, satu paragraf pengantar, dua tombol, dan tiga fakta singkat
   (2× latihan, gratis, terbuka untuk semua kelas).
3. **`#info`** — dua kartu: *Jadwal latihan* dan *Syarat*.
4. **`#alur`** — tiga langkah bernomor: isi formulir → dapat balasan →
   datang ke latihan.
5. **`#galeri`** — tiga foto dokumentasi dengan caption: latihan rutin, analisis
   taktik, dan pertandingan. Ketiganya dipotong 16:9 (landscape); galeri satu
   kolom di HP, dua kolom mulai 560 px, dan tiga kolom mulai 720 px.
6. **`#daftar`** — satu kartu formulir di tengah, maksimal 640 px.
7. **`footer`** — kontak panitia dan catatan kecil.

### Markup

- Elemen semantik: `header`, `nav`, `main`, `section`, `article`, `form`,
  `footer`; tiap bagian punya `aria-labelledby` ke judulnya.
- Tiap isian memakai `<label for>` yang terhubung ke `<input>`, ditambah
  `aria-describedby` ke wadah pesan error. Nama hanya menunjuk wadah error,
  sedangkan WhatsApp dan Kelas menunjuk teks petunjuk **dan** wadah error
  (`petunjuk-wa error-wa`, `petunjuk-kelas error-kelas`).
- Wadah error memakai `aria-live="polite"` supaya pembaca layar membacakan
  pesan validasi tanpa memindahkan fokus.
- Input yang salah diberi `aria-invalid="true"` (dipakai juga oleh CSS untuk
  memberi garis merah), bukan hanya teks pesan.
- Formulir memakai `novalidate` + `form.noValidate = true` karena pesan error
  dibuat sendiri agar seragam dan berbahasa Indonesia.
- Tombol kirim awalnya `disabled` dan baru dinyalakan oleh JS; kalau JS gagal
  dimuat, halaman tidak menampilkan tombol yang tidak berfungsi.

### Tata letak dan gaya

- **Mobile-first.** Gaya dasar untuk layar sempit, lalu `min-width` untuk
  layar lebar. Tidak ada `float` atau tabel untuk layout; semuanya Grid dan
  Flexbox.
- Warna dan ukuran didefinisikan sekali di `:root` (`--navy-800`, `--blue-500`,
  `--danger`, radius, bayangan), jadi tema bisa diubah dari satu tempat.
- Lebar teks dibatasi (`max-width` 1060 px untuk kontainer, `58ch` untuk
  kepala bagian, dan 660 px untuk kolom teks hero) supaya baris tidak terlalu
  panjang di layar besar.
- `.detail-list` memakai flex `space-between` untuk baris hari/jam;
  `.check-list` memakai ikon centang SVG inline (data URI) agar tidak perlu
  file gambar.
- `prefers-reduced-motion` mematikan animasi dan *smooth scroll* bagi pengguna
  yang memintanya.

### Breakpoint

Semua aturan `@media` yang ada di `style.css`: `max-width: 560px`,
`max-width: 360px`, `min-width: 720px`, `min-width: 960px`,
`min-width: 1280px`, dan `prefers-reduced-motion: reduce` (bukan breakpoint,
lihat butir sebelumnya).

| Lebar | Yang berubah |
|---|---|
| dasar (semua lebar) | Satu kolom: kartu info, langkah alur, dan isian menumpuk; fakta hero 3 kolom; judul panjang turun baris (`overflow-wrap`) |
| ≤ 360 px | Fakta hero jadi satu kolom dan tiap fakta berbaris mendatar (`flex-direction: row`) |
| ≤ 560 px | Menu turun ke baris sendiri dan rata kiri; tombol jadi selebar layar; padding kartu dan formulir dirapatkan |
| ≥ 720 px | Kartu info 2 kolom; langkah alur 3 kolom; padding halaman dan kartu formulir diperlebar; teks privasi rata kiri |
| ≥ 960 px | Kolom teks hero diperlebar (660 → 720 px) |
| ≥ 1280 px | Padding bawah hero ditambah (88 px); fakta hero dibatasi 620 px |

---

## 5. Aturan validasi

Isian dirapikan dulu (spasi di awal/akhir dibuang), lalu diperiksa dengan
aturan berikut. Pesan muncul saat pindah field (kalau sudah diisi), diperbarui
setiap ketikan setelah field ditandai salah, dan saat tombol kirim ditekan
fokus langsung lompat ke isian pertama yang salah.

| Isian | Aturan | Pesan error |
|---|---|---|
| Nama lengkap | Wajib; 3–60 karakter; diawali huruf; hanya huruf, spasi, titik, apostrof, strip | "Nama belum diisi." / "Nama minimal 3 huruf." / "Nama hanya boleh huruf, spasi, titik, apostrof, dan strip." |
| Nomor WhatsApp | Wajib; spasi, titik, strip, dan kurung dibuang dulu; harus `08…`, `628…`, atau `+628…` diikuti 7–11 angka | "Nomor WhatsApp belum diisi." / "Nomor belum benar. Awali dengan 08 atau +628, contoh: 081234567890." |
| Kelas | Wajib; maksimal 20 karakter; diawali huruf/angka; hanya huruf, angka, spasi, titik, strip | "Kelas belum diisi." / "Kelas hanya boleh huruf, angka, spasi, titik, dan strip." |

**Kenapa aturannya seperti ini**

- Nama minimal 3 huruf menolak isian seperti "Al" atau inisial, tetapi tetap
  menerima nama dengan titik dan apostrof (`M. Rizky`, `Nur A'isyah`).
- Huruf non-Latin tetap diterima (`\p{L}`), jadi nama dengan aksara lain tidak
  ditolak.
- Nomor dibatasi ke awalan Indonesia karena panitia menghubungi lewat
  WhatsApp; format `+62` dan `628` dinormalkan supaya nomor yang sama tidak
  masuk dua kali dengan tulisan berbeda.
- Kelas dibatasi 20 karakter dan tanpa simbol karena isian ini nanti dipakai
  panitia untuk mengelompokkan peserta; tanda `=` di depan juga tertolak,
  sehingga tidak ada isian yang bisa dibaca Sheet sebagai rumus.
- Validasi di browser hanya untuk kenyamanan. **Server memeriksa ulang**
  (`apps-script.gs`) karena permintaan bisa dikirim tanpa melewati halaman.

### Pengiriman

- Tombol dinonaktifkan dan berubah jadi "Mengirim..." selama proses, lalu
  dikembalikan lagi di `finally` — mencegah kiriman ganda karena klik berulang.
- Balasan Google bisa berupa halaman HTML (mis. halaman login) kalau akses
  deployment bukan "Anyone". Karena itu balasan dicoba di-`JSON.parse`; kalau
  gagal, muncul pesan agar pengaturan deploy diperiksa.
- Status memakai `data-jenis` (`ok` / `gagal` / `info`) sehingga warna pesan
  mengikuti hasilnya, dan `role="status"` agar dibacakan pembaca layar.
- Kalau berhasil, formulir direset dan semua tanda error dibersihkan.

---

## 6. Penyimpanan dan privasi

- Data masuk ke Google Sheet panitia lewat Web App Apps Script. Kolom:
  `Waktu | Nama | WhatsApp | Kelas`, dibuat otomatis pada kiriman pertama.
- Nomor dinormalkan menjadi `628…` sebelum disimpan dan dicek; nomor yang
  sudah ada ditolak dengan pesan "Nomor ini sudah terdaftar. Hubungi panitia
  kalau ada yang perlu diubah."
- `LockService` menahan dua kiriman yang datang bersamaan supaya tidak ada
  baris dobel; kalau kunci tidak didapat, muncul "Server sibuk, coba lagi
  sebentar."
- Isian disimpan sebagai teks (diawali `'`) supaya Sheet tidak mengubahnya
  jadi angka atau rumus.
- **Sheet hanya dibagikan ke email panitia.** URL Web App memang bisa dipakai
  siapa pun yang tahu alamatnya, tetapi isi Sheet tidak terbuka untuk publik.
- Yang dikumpulkan hanya nama, nomor WhatsApp, dan kelas. Tidak ada NIK,
  alamat, atau nilai.
- **Setelah acara:** hapus isi Sheet, lalu *Deploy → Manage deployments →
  Archive* supaya formulir berhenti menerima kiriman.
- **Belum ada perlindungan spam.** Siapa pun yang tahu URL bisa mengirim data
  yang lolos validasi. Untuk pemakaian lebih luas, perlu pembatas kiriman per
  nomor atau token.

Saat merekam demo atau mengambil tangkapan layar, pakai data contoh. Data
pendaftar asli hanya boleh dilihat di Sheet panitia dan tidak ditampilkan di
video.

---

## 7. Bukti dan demo

Naskah lengkap beserta penanda menit, daftar data contoh, dan kerangka artikel
studi kasus ada di **[SCRIPT-DEMO.md](SCRIPT-DEMO.md)**.

| Bukti | Di mana |
|---|---|
| Source halaman + penjelasan struktur & tata letak | `index.html`, `style.css`, bagian 4 README ini |
| Video demo layar sempit dan lebar | Ikuti segmen 0:40 dan 2:20 di `SCRIPT-DEMO.md` |
| Demo isian salah lalu benar + pesan validasi | Ikuti segmen 1:30; daftar isian uji di bagian 8 |
| Riwayat commit / catatan aktivitas | Bagian 9 di bawah |
| Artikel studi kasus | Kerangka "Ceritakan" di `SCRIPT-DEMO.md` |

Catatan jujur untuk demo: sambungan ke Sheet berisi data asli, jadi saat
merekam sebaiknya kirim **satu** pendaftaran dengan data contoh, lalu
samarkan/hapus barisnya. Isian salah tidak pernah terkirim, jadi aman
ditampilkan berkali-kali.

---

## 8. Daftar uji manual

| Isian | Yang diharapkan |
|---|---|
| Semua kosong, klik kirim | Tiga pesan error, kursor pindah ke Nama |
| Nama `Al` | "Nama minimal 3 huruf." |
| Nama `Budi123` | "Nama hanya boleh huruf…" |
| Nama `M. Rizky` | Diterima |
| WA `12345` | "Nomor belum benar…" |
| WA `0812-3456-7890` | Diterima (disimpan sebagai `6281234567890`) |
| WA `+62 812 3456 7890` | Diterima |
| Kelas `=1+1` | Ditolak |
| Kelas kosong | "Kelas belum diisi." |
| Nomor yang sama dikirim dua kali | Ditolak sebagai sudah terdaftar |
| Klik kirim dua kali cepat | Hanya satu baris di Sheet |
| Jendela dipersempit sampai ±320 px | Tidak ada teks terpotong, tidak ada scroll ke samping |

---

## 9. Riwayat commit

Repo lokal saat ini berisi dua commit:

```
2fb7cda  Halaman pendaftaran ekskul futsal   (2026-12-04)
0cdc977  Dokumentasikan halaman pendaftaran sesuai kode dan tambah naskah demo   (2026-12-07)
```

Untuk keperluan bukti, sebaiknya pecah pekerjaan berikutnya menjadi commit
kecil yang mencerminkan alurnya, misalnya:

```
tambah formulir dan aturan validasi dasar
perbaiki pesan error nama dan nomor WhatsApp
sambungkan formulir ke Google Apps Script
tambah pengecekan nomor ganda dan kunci kiriman
rapikan tampilan untuk layar HP
```

Perubahan galeri dan penyesuaian dokumen ini sudah masuk commit `1b33fa8`
(2026-12-07).

Isi tabel ini dengan commit yang benar-benar ada di repo:

| Commit | Tanggal | Perubahan |
|---|---|---|
| _(hash)_ | _(tanggal)_ | _(ringkas)_ |

Pakai data contoh saat menguji dan merekam. Hapus data uji di Sheet setelah
acara.

---

## 10. Yang perlu diganti sebelum dipakai

1. **Kontak panitia di footer.** Di `index.html` masih ada penanda kurung siku:
   `[ Pak Dodi | 081779846166 ]` — ganti dengan kontak yang benar.
2. **Jadwal latihan dan syarat** di bagian `#info`, jika berbeda dari yang
   tertulis (Rabu 15.30–17.00, Sabtu 08.00–10.00).
3. **Nama sekolah/ekskul** di judul, hero, dan footer kalau dipakai untuk
   ekskul lain.
4. **Foto dokumentasi di `#galeri`.** Berkasnya ada di `foto/`:
   `latihan-rutin.webp`, `analisis-taktik.webp`, dan `pertandingan.webp`.
   Untuk menggantinya, timpa berkas dengan nama yang sama atau ubah `src` pada
   `<img>` di `index.html`, lalu perbarui `alt`, `width`, dan `height`-nya.
   Pakai nama file tanpa spasi.
5. Cari tanda `[` di `index.html` untuk menemukan placeholder yang tersisa.
