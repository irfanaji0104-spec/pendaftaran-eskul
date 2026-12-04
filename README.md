# Pendaftaran Ekskul

## File
- `index.html` : struktur halaman
- `style.css` : tampilan, termasuk aturan responsif (`@media`)
- `script.js` : validasi dan pengiriman
- `apps-script.gs` : penyimpanan ke Google Sheet
- `PANDUAN-PENYIMPANAN.md` : langkah menyambungkan penyimpanan + daftar masalah

## Yang harus diganti
Cari tanda `[` di `index.html` (mudah lewat pencarian `[`), lalu ganti kontak panitia di bagian footer. Periksa juga jadwal latihan dan syarat supaya cocok dengan ekskul yang sebenarnya.

## Menyambungkan penyimpanan
Panduan rinci beserta cara menguji dan mengatasi error: **[PANDUAN-PENYIMPANAN.md](PANDUAN-PENYIMPANAN.md)**. Ringkasnya:
1. Buat Google Sheet baru. Bagikan hanya ke panitia.
2. Buka **Extensions > Apps Script**, tempel isi `apps-script.gs`, simpan.
3. **Deploy > New deployment > Web app**. Execute as: **Me**. Who has access: **Anyone**. Ikuti izin yang diminta.
4. Salin URL Web App ke `URL_PENYIMPANAN` di `script.js`.

"Anyone" berarti siapa pun bisa mengirim ke skrip. Sheet tetap tertutup selama tidak dibagikan ke publik. Belum ada perlindungan dari spam.

## Daftar uji
| Isian | Yang diharapkan |
|---|---|
| Semua kosong, klik kirim | Tiga pesan error, kursor ke Nama |
| Nama `Al` | Minimal 3 huruf |
| Nama `Budi123` | Hanya huruf |
| WA `12345` | Nomor belum benar |
| WA `0812-3456-7890` | Diterima |
| Kelas `=1+1` | Ditolak |
| Nomor yang sama dikirim dua kali (setelah tersambung) | Ditolak sebagai sudah terdaftar |

Pakai data contoh saat menguji dan merekam. Hapus data di Sheet setelah acara.
