// Dijalankan di Google Apps Script yang menempel pada Google Sheet panitia.
function balas(ok, pesan) {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: ok, pesan: pesan }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const data = (e && e.parameter) || {};
  const nama = String(data.nama || "").trim();
  const kelas = String(data.kelas || "").trim();
  // Samakan format: 08xx, 628xx, +628xx menjadi 628xx
  const wa = String(data.wa || "").replace(/[\s.()+-]/g, "").replace(/^0/, "62");

  // Cek ulang di server, karena pengecekan di browser bisa dilewati
  if (nama.length < 3 || nama.length > 60 || !/^\p{L}[\p{L} .'’-]*$/u.test(nama) ||
      !/^628\d{7,11}$/.test(wa) ||
      kelas.length > 20 || !/^[A-Za-z0-9][A-Za-z0-9 .-]*$/.test(kelas)) {
    return balas(false, "Data tidak valid. Periksa lagi isianmu.");
  }

  // Kunci: dua kiriman bersamaan diproses bergantian
  const kunci = LockService.getScriptLock();
  if (!kunci.tryLock(10000)) return balas(false, "Server sibuk, coba lagi sebentar.");

  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(["Waktu", "Nama", "WhatsApp", "Kelas"]);

    const sudahAda = sheet.getDataRange().getValues()
      .some((baris) => String(baris[2]) === wa);
    if (sudahAda) return balas(false, "Nomor ini sudah terdaftar. Hubungi panitia kalau ada yang perlu diubah.");

    // Tanda ' membuat Sheet menyimpan isian sebagai teks
    sheet.appendRow([new Date(), "'" + nama, "'" + wa, "'" + kelas]);
    SpreadsheetApp.flush();
    return balas(true, "Pendaftaran berhasil. Sampai ketemu di latihan!");
  } finally {
    kunci.releaseLock();
  }
}
