// ============================================================================
// SERVER PUSAT GRATIS MENGGUNAKAN GOOGLE SHEETS + GOOGLE APPS SCRIPT
// ============================================================================
// Cara Pasang (3 Menit):
// 1. Buka Google Sheets baru (sheets.new) -> beri nama sheet: "RekapNilai"
// 2. Klik menu: Ekstensi (Extensions) -> Apps Script
// 3. Hapus semua kode bawaan, tempel seluruh kode di bawah ini, lalu Simpan.
// 4. Klik: Terapkan (Deploy) -> Deployment Baru (New deployment)
//    - Jenis: Aplikasi Web (Web app)
//    - Jalankan sebagai (Execute as): Saya (Me)
//    - Yang memiliki akses (Who has access): Siapa saja (Anyone)
// 5. Klik Terapkan -> Izinkan akses -> Salin "URL Aplikasi Web" (https://script.google.com/macros/s/.../exec)
// 6. Tempel URL tersebut ke Panel Admin di media (atau isi di file config.js sebelum push ke GitHub).
// ============================================================================

const SHEET_ROSTER = "RekapNilai";
const SHEET_CONFIG = "Pengaturan";

function getOrCreateSheet(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    if (headers && headers.length) sh.appendRow(headers);
  }
  return sh;
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || "list";

  if (action === "ping") {
    return jsonOut({ ok: true, message: "Server Rekap Nilai aktif!" });
  }

  if (action === "getConfig") {
    const sh = getOrCreateSheet(SHEET_CONFIG, ["key", "value"]);
    const rows = sh.getDataRange().getValues();
    let cfg = { announcement: "", locks: {} };
    for (let i = 1; i < rows.length; i++) {
      if (rows[i][0] === "admin_config") {
        try { cfg = JSON.parse(rows[i][1]); } catch (err) {}
      }
    }
    return jsonOut({ ok: true, config: cfg });
  }

  // Default: list rekap siswa
  const sh = getOrCreateSheet(SHEET_ROSTER, [
    "Key", "Absen", "Nama", "Kelas", "Kuis A", "Kuis B", "Kuis C", "Evaluasi Akhir", "Game 2D", "XP", "Lencana", "Update"
  ]);
  const rows = sh.getDataRange().getValues();
  const list = [];
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    if (!r[0]) continue;
    list.push({
      key: String(r[0]),
      absen: String(r[1]),
      name: String(r[2]),
      kelas: String(r[3]),
      scoreA: r[4] === "" ? null : Number(r[4]),
      scoreB: r[5] === "" ? null : Number(r[5]),
      scoreC: r[6] === "" ? null : Number(r[6]),
      scoreAll: r[7] === "" ? null : Number(r[7]),
      gameBest: Number(r[8] || 0),
      xp: Number(r[9] || 0),
      badges: Number(r[10] || 0),
      updatedAt: String(r[11] || "")
    });
  }
  return jsonOut({ ok: true, roster: list });
}

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const action = body.action || "upsert";

    if (action === "saveConfig") {
      const sh = getOrCreateSheet(SHEET_CONFIG, ["key", "value"]);
      const rows = sh.getDataRange().getValues();
      const val = JSON.stringify(body.config || {});
      let foundRow = -1;
      for (let i = 1; i < rows.length; i++) {
        if (rows[i][0] === "admin_config") { foundRow = i + 1; break; }
      }
      if (foundRow > 0) sh.getRange(foundRow, 2).setValue(val);
      else sh.appendRow(["admin_config", val]);
      return jsonOut({ ok: true });
    }

    const sh = getOrCreateSheet(SHEET_ROSTER, [
      "Key", "Absen", "Nama", "Kelas", "Kuis A", "Kuis B", "Kuis C", "Evaluasi Akhir", "Game 2D", "XP", "Lencana", "Update"
    ]);
    const rows = sh.getDataRange().getValues();

    if (action === "delete") {
      const targetKey = body.key;
      for (let i = rows.length - 1; i >= 1; i--) {
        if (String(rows[i][0]) === String(targetKey)) {
          sh.deleteRow(i + 1);
        }
      }
      return jsonOut({ ok: true });
    }

    if (action === "clear") {
      if (rows.length > 1) sh.deleteRows(2, rows.length - 1);
      return jsonOut({ ok: true });
    }

    // Default: upsert siswa
    const d = body.student || {};
    if (!d.key) return jsonOut({ ok: false, error: "Key siswa kosong" });

    const rowValues = [
      d.key,
      d.absen || "",
      d.name || "",
      d.kelas || "",
      d.scoreA !== null && d.scoreA !== undefined ? d.scoreA : "",
      d.scoreB !== null && d.scoreB !== undefined ? d.scoreB : "",
      d.scoreC !== null && d.scoreC !== undefined ? d.scoreC : "",
      d.scoreAll !== null && d.scoreAll !== undefined ? d.scoreAll : "",
      d.gameBest || 0,
      d.xp || 0,
      d.badges || 0,
      d.updatedAt || new Date().toLocaleString("id-ID")
    ];

    let foundRow = -1;
    for (let i = 1; i < rows.length; i++) {
      if (String(rows[i][0]) === String(d.key)) { foundRow = i + 1; break; }
    }

    if (foundRow > 0) {
      sh.getRange(foundRow, 1, 1, rowValues.length).setValues([rowValues]);
    } else {
      sh.appendRow(rowValues);
    }
    return jsonOut({ ok: true });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  }
}
