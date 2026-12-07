# Naskah Narasi TTS untuk ClipCamp

Teks ini khusus untuk fitur **text to speech** di ClipCamp, bukan untuk dibaca
manusia. Semua blok di bawah sudah dibersihkan dari simbol markdown, tanda
kutip, `±`, dan singkatan yang sering salah dibaca mesin.

Total bicara ±2 menit 30 detik. Dengan jeda antar blok, hasilnya pas untuk
video demo **3 menit** dengan penanda 0:00 / 0:40 / 1:30 / 2:20 / 2:50.

---

## 1. Setelan di ClipCamp

1. **Bahasa suara:** pilih Indonesian / `id-ID`. Kalau ClipCamp hanya punya
   English, jangan dipakai — pelafalannya akan aneh untuk kata seperti
   "panitia" dan "pendaftaran".
2. **Kecepatan:** 1.0. Kalau terasa lambat, 1.05–1.1 masih aman. Jangan
   lebih dari 1.2, angka dan kata teknis jadi tidak jelas.
3. **Volume narasi:** normal. Musik latar (kalau ada) cukup −24 dB atau
   matikan saja; video ini isinya penjelasan.
4. **Jeda:** beri hening 0.3–0.5 detik di akhir tiap blok. Di ClipCamp,
   lebih mudah membuat satu klip audio per blok, lalu menggesernya mengikuti
   gerakan di layar.
5. **Dengarkan ulang** minimal bagian "nol delapan" (segmen 0:00 dan 1:30)
   dan "piksel" (segmen 0:40 dan 2:20). Itu dua tempat yang paling sering
   salah baca.

---

## 2. Naskah per segmen

Tempel **satu blok per generate**, jangan digabung, supaya gampang digeser
kalau ada bagian yang molor.

### 2.1 — 0:00 Masalah awal (target 40 detik)

**Blok 1**

> Dulu, pendaftaran ekskul Futsal lewat chat. Masalahnya tiga. Pesan
> tenggelam, jadi ada yang tidak tercatat. Isiannya tidak seragam: ada yang
> cuma menulis nama panggilan, ada nomor tanpa awalan nol delapan. Dan
> panitia harus menyalin ulang semuanya ke spreadsheet. Kalau ada yang
> terlewat, orangnya bisa tidak ikut latihan pertama.

**Blok 2**

> Sekarang, pendaftaran pindah ke satu halaman seperti ini. Cukup tiga
> isian: nama, WhatsApp, dan kelas. Aturannya dijaga dari awal, jadi panitia
> tidak perlu menebak lagi.

*(±30 detik bicara. Sisanya untuk scroll pelan dari hero ke bagian Info.)*

---

### 2.2 — 0:40 Struktur halaman (target 50 detik)

**Blok 1**

> Halamannya cuma tiga file: satu HTML, satu CSS, satu JavaScript.

**Blok 2**

> Urutannya: header dengan navigasi dan tombol daftar, bagian info berisi
> jadwal dan syarat, alur tiga langkah, galeri dokumentasi, formulir, lalu
> footer kontak panitia.

**Blok 3**

> Semua bagian pakai elemen semantik, jadi strukturnya kebaca mesin maupun
> pembaca layar. Tiap isian punya label yang benar-benar terhubung ke
> input-nya, dan pesan error punya atribut aria live supaya langsung
> dibacakan.

**Blok 4**

> Tata letaknya mobile first. Gaya dasar untuk layar sempit, lalu media
> query min width untuk layar lebar. Kartu info jadi dua kolom di atas tujuh
> ratus dua puluh piksel, alur jadi tiga kolom, dan formulir dibatasi enam
> ratus empat puluh piksel supaya barisnya nyaman dibaca.

*(±44 detik bicara.)*

---

### 2.3 — 1:30 Isian salah dan validasi (target 50 detik)

**Blok 1**

> Sekarang saya coba isi dengan sengaja salah.

**Blok 2**

> Semua kosong. Muncul tiga pesan sekaligus, dan kursor langsung pindah ke
> isian pertama yang salah.

**Blok 3**

> Nama terlalu pendek. Minimal tiga huruf. Nama juga tidak boleh berisi
> angka.

**Blok 4**

> Nomor harus diawali nol delapan, atau plus enam dua delapan. Spasi dan
> strip tetap boleh, jadi nol delapan satu dua, tiga empat lima enam, tujuh
> delapan sembilan nol diterima.

**Blok 5**

> Kelas tidak boleh berisi simbol. Jadi isian seperti ini tidak akan pernah
> dibaca Sheet sebagai rumus.

**Blok 6**

> Kalau sudah benar, pesan error hilang sendiri, dan tombol kirim jalan.
> Selama proses, tombol dinonaktifkan supaya tidak terkirim dua kali.
> Hasilnya, pesan hijau: pendaftaran berhasil, dan formulir kembali kosong.

*(±45 detik. Beri jeda satu detik setelah tiap error muncul di layar.)*

---

### 2.4 — 2:20 Tampilan HP vs laptop (target 30 detik)

**Blok 1**

> Di layar HP, menu turun ke baris sendiri dan rata kiri. Tombol jadi
> selebar layar, dan kartu-kartu menumpuk satu kolom. Tidak ada teks
> terpotong, dan tidak ada scroll ke samping. Kalau layarnya dipersempit
> lagi sampai tiga ratus dua puluh piksel, fakta di hero ikut jadi satu
> kolom.

**Blok 2**

> Sekarang saya lepas mode perangkat. Ukuran laptop, isi yang sama, tata
> letak yang lebih lebar.

*(±27 detik.)*

---

### 2.5 — 2:50 Penutup (target 10 detik)

> Data disimpan di Sheet khusus panitia, dan dihapus setelah acara. Validasi
> di browser itu untuk kenyamanan, pemeriksaan yang menentukan tetap di
> server.

*(±11 detik. Kalau kepanjangan, buang kalimat pertama; tapi jangan hapus
kalimat soal privasi kalau video ini dipakai sebagai bukti tugas.)*

---

## 3. Versi sekali tempel (satu suara, tanpa dipotong)

Kalau ClipCamp-mu lebih enak menerima satu paragraf panjang:

> Dulu, pendaftaran ekskul Futsal lewat chat. Masalahnya tiga. Pesan
> tenggelam, jadi ada yang tidak tercatat. Isiannya tidak seragam: ada yang
> cuma menulis nama panggilan, ada nomor tanpa awalan nol delapan. Dan
> panitia harus menyalin ulang semuanya ke spreadsheet. Kalau ada yang
> terlewat, orangnya bisa tidak ikut latihan pertama. Sekarang, pendaftaran
> pindah ke satu halaman seperti ini. Cukup tiga isian: nama, WhatsApp, dan
> kelas. Aturannya dijaga dari awal, jadi panitia tidak perlu menebak lagi.
>
> Halamannya cuma tiga file: satu HTML, satu CSS, satu JavaScript.
> Urutannya: header dengan navigasi dan tombol daftar, bagian info berisi
> jadwal dan syarat, alur tiga langkah, galeri dokumentasi, formulir, lalu
> footer kontak panitia. Semua bagian pakai elemen semantik, jadi
> strukturnya kebaca mesin maupun pembaca layar. Tiap isian punya label yang
> benar-benar terhubung ke input-nya, dan pesan error punya atribut aria live
> supaya langsung dibacakan. Tata letaknya mobile first. Gaya dasar untuk
> layar sempit, lalu media query min width untuk layar lebar. Kartu info jadi
> dua kolom di atas tujuh ratus dua puluh piksel, alur jadi tiga kolom, dan
> formulir dibatasi enam ratus empat puluh piksel supaya barisnya nyaman
> dibaca.
>
> Sekarang saya coba isi dengan sengaja salah. Semua kosong. Muncul tiga
> pesan sekaligus, dan kursor langsung pindah ke isian pertama yang salah.
> Nama terlalu pendek. Minimal tiga huruf. Nama juga tidak boleh berisi
> angka. Nomor harus diawali nol delapan, atau plus enam dua delapan. Spasi
> dan strip tetap boleh, jadi nol delapan satu dua, tiga empat lima enam,
> tujuh delapan sembilan nol diterima. Kelas tidak boleh berisi simbol. Jadi
> isian seperti ini tidak akan pernah dibaca Sheet sebagai rumus. Kalau sudah
> benar, pesan error hilang sendiri, dan tombol kirim jalan. Selama proses,
> tombol dinonaktifkan supaya tidak terkirim dua kali. Hasilnya, pesan hijau:
> pendaftaran berhasil, dan formulir kembali kosong.
>
> Di layar HP, menu turun ke baris sendiri dan rata kiri. Tombol jadi selebar
> layar, dan kartu-kartu menumpuk satu kolom. Tidak ada teks terpotong, dan
> tidak ada scroll ke samping. Kalau layarnya dipersempit lagi sampai tiga
> ratus dua puluh piksel, fakta di hero ikut jadi satu kolom. Sekarang saya
> lepas mode perangkat. Ukuran laptop, isi yang sama, tata letak yang lebih
> lebar.
>
> Data disimpan di Sheet khusus panitia, dan dihapus setelah acara. Validasi
> di browser itu untuk kenyamanan, pemeriksaan yang menentukan tetap di
> server.

Kalau hasil satu tarikan ini terlalu cepat atau terlalu lambat, potong per
segmen seperti di bagian 2 — jauh lebih mudah disinkronkan.

---

## 4. Catatan pelafalan

| Di layar | Yang diucapkan | Kenapa |
|---|---|---|
| `08…`, `+628…` | "nol delapan", "plus enam dua delapan" | TTS sering membaca "08" sebagai "delapan" |
| `0812-3456-7890` | "nol delapan satu dua, tiga empat lima enam, tujuh delapan sembilan nol" | Strip bisa dibaca "minus" atau dilewati |
| `375 px` | "tiga ratus tujuh puluh lima piksel" | "px" kadang dieja "pe eks" |
| `2×` | "dua kali" | Simbol kali sering hilang |
| `aria-live` | "atribut aria live" | Tanda hubung bikin terbaca "aria minus live" |
| `CSS` / `HTML` | "si es es" / "ha te em el" | Biar tidak jadi satu kata aneh |
| `Sheet` | "Sheet" (biarkan) | Sudah lazim diucapkan "syit" |
| `±` | "sekitar" | Simbol tidak terbaca |
| `[...]` | jangan pernah masuk naskah | Placeholder, bukan suara |

Jangan menambahkan emoji, tanda bintang, atau penomoran ke dalam teks yang
ditempel. Beberapa TTS membacanya sebagai "bintang" atau berhenti di situ.

---

## 5. Kalau durasi meleset

- **Narasi lebih panjang dari slot:** buang kalimat contoh, jangan buang
  angka. "tiga isian", "dua kolom", "tiga langkah" itu yang bikin video
  terasa konkret.
- **Narasi lebih pendek:** tambah hening, jangan tambah kalimat baru yang
  tidak ada di layar. Penonton akan bingung mendengar hal yang tidak
  terlihat.
- **Suara terasa datar:** generate ulang blok yang sama dengan tanda koma
  lebih banyak. TTS memakai koma sebagai jeda napas.
- **Angka terbaca aneh:** tulis ulang angka jadi kata di blok itu saja,
  jangan ubah seluruh naskah.
