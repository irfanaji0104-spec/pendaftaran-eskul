// Tempel URL Web App dari Google Apps Script di sini (lihat PANDUAN-PENYIMPANAN.md).
// Bentuk yang benar: https://script.google.com/macros/s/AKfycb.../exec
const URL_PENYIMPANAN = "https://script.google.com/macros/s/AKfycbxXaqHK3Jk47Oj03-ApAdHvgzO68lFw6i-H1L7bGNC07BVhIQFpzDW199uEY5Xg-DHe/exec";

// Penyimpanan dianggap siap kalau URL diisi dan bentuknya alamat Web App (/exec).
function penyimpananSiap() {
  return /^https:\/\/script\.google\.com\/macros\/s\/.+\/exec$/.test(URL_PENYIMPANAN.trim());
}

const form = document.getElementById("form-daftar");
const tombol = document.getElementById("tombol-kirim");
const statusKirim = document.getElementById("status");

// Tampilkan pesan status dengan jenisnya: "ok", "gagal", atau "info".
function tampilkanStatus(pesan, jenis) {
  statusKirim.textContent = pesan;
  if (jenis) {
    statusKirim.dataset.jenis = jenis;
  } else {
    delete statusKirim.dataset.jenis;
  }
}

// Bersihkan semua pesan error dan tanda tidak valid.
function bersihkanError() {
  Object.keys(aturan).forEach((nama) => {
    document.getElementById("error-" + nama).textContent = "";
    form.elements[nama].removeAttribute("aria-invalid");
  });
}

// Buang spasi, titik, strip, kurung: "0812-3456 7890" -> "081234567890"
function rapikanNomor(nomor) {
  return nomor.replace(/[\s.()-]/g, "");
}

// Tiap fungsi mengembalikan pesan error, atau "" kalau isian sudah benar.
const aturan = {
  nama(nilai) {
    if (nilai === "") return "Nama belum diisi.";
    if (nilai.length < 3) return "Nama minimal 3 huruf.";
    if (!/^\p{L}[\p{L} .'’-]*$/u.test(nilai)) return "Nama hanya boleh huruf, spasi, titik, apostrof, dan strip.";
    return "";
  },
  wa(nilai) {
    if (nilai === "") return "Nomor WhatsApp belum diisi.";
    // Diawali 08, 628, atau +628, lalu 7 sampai 11 angka
    if (!/^(08|628|\+628)\d{7,11}$/.test(rapikanNomor(nilai))) {
      return "Nomor belum benar. Awali dengan 08 atau +628, contoh: 081234567890.";
    }
    return "";
  },
  kelas(nilai) {
    if (nilai === "") return "Kelas belum diisi.";
    if (!/^[A-Za-z0-9][A-Za-z0-9 .-]*$/.test(nilai)) return "Kelas hanya boleh huruf, angka, spasi, titik, dan strip.";
    return "";
  },
};

// Periksa satu field, tampilkan pesannya, kembalikan true kalau benar.
function periksa(nama) {
  const input = form.elements[nama];
  const pesan = aturan[nama](input.value.trim());
  document.getElementById("error-" + nama).textContent = pesan;
  input.setAttribute("aria-invalid", pesan !== "");
  return pesan === "";
}

Object.keys(aturan).forEach((nama) => {
  const input = form.elements[nama];
  // Cek saat pindah field (kalau sudah diisi)
  input.addEventListener("blur", () => {
    if (input.value !== "") periksa(nama);
  });
  // Kalau sedang error, cek ulang tiap ketikan supaya pesannya cepat hilang
  input.addEventListener("input", () => {
    if (input.getAttribute("aria-invalid") === "true") periksa(nama);
  });
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  tampilkanStatus("", null);

  const salah = Object.keys(aturan).filter((nama) => !periksa(nama));
  if (salah.length > 0) {
    form.elements[salah[0]].focus(); // lompat ke isian pertama yang salah
    return;
  }

  if (!penyimpananSiap()) {
    tampilkanStatus(
      URL_PENYIMPANAN.trim() === ""
        ? "Mode contoh: isian sudah benar, tapi data BELUM dikirim atau disimpan."
        : "URL penyimpanan belum benar. Harus diawali https://script.google.com/macros/s/ dan diakhiri /exec.",
      "info"
    );
    return;
  }

  tombol.disabled = true; // cegah klik dua kali
  tombol.textContent = "Mengirim...";
  tampilkanStatus("Mengirim...", "info");

  try {
    const respons = await fetch(URL_PENYIMPANAN.trim(), {
      method: "POST",
      body: new URLSearchParams({
        nama: form.elements.nama.value.trim(),
        wa: rapikanNomor(form.elements.wa.value.trim()),
        kelas: form.elements.kelas.value.trim(),
      }),
    });

    // Google bisa membalas halaman HTML (mis. halaman login) kalau
    // pengaturan deploy belum "Anyone". Itu bukan JSON, jadi dicek dulu.
    let hasil = null;
    try {
      hasil = JSON.parse(await respons.text());
    } catch (e) {
      hasil = null;
    }

    if (!hasil || typeof hasil.ok !== "boolean") {
      tampilkanStatus(
        "Server membalas, tapi datanya tidak terbaca. Pastikan Web App di-deploy dengan akses \"Anyone\" dan URL-nya diakhiri /exec.",
        "gagal"
      );
      return;
    }

    tampilkanStatus(hasil.pesan, hasil.ok ? "ok" : "gagal");
    if (hasil.ok) {
      form.reset();
      bersihkanError();
    }
  } catch (error) {
    tampilkanStatus("Belum bisa memastikan data terkirim. Cek internet lalu coba lagi, atau hubungi panitia.", "gagal");
  } finally {
    tombol.disabled = false;
    tombol.textContent = "Kirim pendaftaran";
  }
});

// JavaScript sudah siap: pakai pesan error buatan sendiri, lalu aktifkan tombol
form.noValidate = true;
tombol.disabled = false;
