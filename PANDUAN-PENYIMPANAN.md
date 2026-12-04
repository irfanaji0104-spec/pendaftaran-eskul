# Panduan menyambungkan formulir ke Google Sheet

Tujuan tahap ini: data pendaftar yang lolos validasi benar-benar tersimpan di
Google Sheet yang hanya bisa dibuka panitia, bukan hilang di browser.

Waktu: sekitar 20–30 menit. Yang dibutuhkan: akun Google (akun sekolah boleh).

---

## 1. Buat Google Sheet

1. Buka <https://sheets.new>.
2. Ganti nama file (kiri atas) menjadi **Pendaftaran Ekskul Futsal**.
3. Biarkan satu sheet bernama `Sheet1`. Baris judul kolom akan dibuat otomatis
   oleh skrip (`Waktu | Nama | WhatsApp | Kelas`).

## 2. Tempel skrip ke Apps Script

1. Di Sheet, klik menu **Extensions → Apps Script**. Tab baru terbuka.
2. Di file `Code.gs`, **hapus semua isinya**.
3. Buka `apps-script.gs` dari folder proyek ini, salin **seluruh** isinya,
   tempel ke `Code.gs`.
4. Simpan: `Ctrl + S`. Ganti nama proyek (kiri atas) jadi
   **Pendaftaran Futsal** kalau mau rapi.

## 3. Deploy sebagai Web App

1. Klik **Deploy → New deployment**.
2. Klik ikon **⚙ (gerigi)** di sebelah "Select type", pilih **Web app**.
3. Isi:
   - **Description**: `v1`
   - **Execute as**: **Me (email kamu)**
   - **Who has access**: **Anyone**  ← harus "Anyone", bukan "Anyone with Google account"
4. Klik **Deploy**.
5. Google minta izin: **Authorize access** → pilih akunmu →
   *Advanced* → **Go to Pendaftaran Futsal (unsafe)** → **Allow**.
   (Tulisan "unsafe" muncul karena skrip ini buatan sendiri, bukan aplikasi
   terverifikasi Google. Wajar.)
6. Salin **Web app URL**. Bentuknya:
   `https://script.google.com/macros/s/AKfycb.../exec` (diakhiri **/exec**).

### Kalau muncul "Google hasn't verified this app"

Ini **normal**, bukan error. Peringatan itu keluar untuk semua Apps Script
buatan sendiri, karena verifikasi Google hanya untuk aplikasi publik. Skripnya
ada di akunmu sendiri, jadi aman dilanjutkan:

1. Klik **Advanced** (teks kecil di kiri bawah).
2. Klik **Go to \<nama project\> (unsafe)**.
3. Klik **Allow** pada layar izin berikutnya.

Kalau karena suatu hal layar itu tidak bisa dilewati, alternatifnya: buka
`https://script.google.com` → project **Pendaftaran Futsal** → **Run** satu kali
untuk memicu izin, lalu ulangi Deploy.

Kalau tombol **Advanced** tidak ada sama sekali (jarang, biasanya karena login
di beberapa akun sekaligus), keluar dari semua akun Google lalu login hanya
dengan akun pemilik Sheet, kemudian ulangi Deploy.

## 4. Tempel URL ke halaman

1. Buka `script.js`.
2. Di baris ke-3 ada `const URL_PENYIMPANAN = "";` — tempel URL tadi di antara
   tanda kutip:

   ```js
   const URL_PENYIMPANAN = "https://script.google.com/macros/s/AKfycb.../exec";
   ```

3. Simpan file, lalu muat ulang halaman pendaftaran.

## 5. Uji sampai yakin

Lakukan berurutan, jangan lompat:

| Uji | Cara | Hasil yang benar |
|---|---|---|
| 1. Kirim normal | Isi nama "Budi Santoso", WA `081234567890`, kelas `XI IPA 2` → Kirim | Pesan hijau "Pendaftaran berhasil…", formulir kosong lagi |
| 2. Masuk ke Sheet | Buka Sheet, muat ulang | Ada 1 baris baru: waktu, nama, `6281234567890`, kelas |
| 3. Nomor ganda | Kirim lagi nomor yang sama | Pesan merah "Nomor ini sudah terdaftar…" dan **tidak** menambah baris |
| 4. Data salah | WA `12345` | Pesan "Nomor belum benar…", tidak ada baris baru |
| 5. Dari HP | Buka halaman dari HP (lihat langkah hosting) | Sama seperti di laptop |

Kalau uji 1–4 lolos, tahap penyimpanan **selesai**. Hapus baris data uji di
Sheet sebelum dipakai sungguhan.

---

## Kalau ada masalah

| Gejala di halaman | Penyebab | Perbaikan |
|---|---|---|
| "Mode contoh: … BELUM dikirim" | `URL_PENYIMPANAN` masih kosong | Tempel URL `/exec` (langkah 4) |
| "URL penyimpanan belum benar…" | URL terpotong / bukan `/exec` | Salin ulang URL dari **Deploy → Manage deployments** |
| "Server membalas, tapi datanya tidak terbaca" | Akses bukan **Anyone**, atau deployment belum versi terbaru | Edit deployment, set access **Anyone**, Deploy |
| "Server sibuk, coba lagi sebentar" | Dua kiriman bertabrakan | Tunggu 5 detik, kirim ulang (data tidak dobel karena ada kunci) |
| "Belum bisa memastikan data terkirim" | Internet putus / URL salah total | Cek koneksi; cek URL di `script.js` |
| Halaman menampilkan HTML/login saat diuji lewat curl | Normal untuk akses terbatas | Fokus uji lewat form di halaman, bukan curl |

**Setiap kali kamu mengubah `apps-script.gs`, deploy ulang:**
Deploy → Manage deployments → ikon ✏️ → **Version: New version** → Deploy.
Tanpa ini, Google masih menjalankan versi lama.

---

## Soal privasi (wajib untuk misi ini)

- Sheet **hanya dibagikan ke email panitia** (tombol Share). URL Web App memang
  bisa dipakai siapa pun yang tahu, tapi isinya tidak terbuka untuk publik.
- Yang dikumpulkan hanya nama, nomor WhatsApp, kelas. Tidak ada NIK atau alamat.
- **Setelah acara selesai**: hapus isi Sheet (data pendaftar), lalu
  Deploy → Manage deployments → **Archive** supaya formulir berhenti menerima
  kiriman. Ini memenuhi syarat "hapus setelah acara".
