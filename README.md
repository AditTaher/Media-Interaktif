# Media Pembelajaran Interaktif — Informatika Kelas 8 Bab 8

Materi **Dampak Sosial Informatika** (Kurikulum Merdeka):
- **A. Media Sosial** (Klasifikasi, Simulasi Algoritma, Evolusi, Neraca Dampak, Pengatur Waktu Layar)
- **B. Mengkaji Kritis Informasi Media Sosial** (5 Langkah B.1–B.5, Lab Cek Fakta, Simulasi Penyebaran)
- **C. Cyberbullying** (Perlakuan, Bercanda vs Bullying, Reframing Empati, Tanya-Jawab a–e, Audit Info Pribadi)
- **4 Game 2D** berbeda (`Sortir Sosmed`, `Cek Fakta Shooter`, `Labirin Anti-Bullying`, `Digital Runner`)
- **Kuis per Bagian (A, B, C, Evaluasi Akhir)** + **Sertifikat PNG** + **Panel Admin / Guru**

## Cara Menghubungkan ke Google Sheets (Satu Server Pusat + Kunci Materi Lintas Perangkat)
1. Buka https://sheets.new untuk membuat Google Spreadsheet baru.
2. Klik menu **Ekstensi (Extensions) → Apps Script**.
3. Hapus kode bawaan, salin seluruh isi berkas `server-apps-script.gs`, lalu tempel dan simpan (**Ctrl+S**).
4. Klik **Terapkan (Deploy) → Deployment baru (New deployment)**:
   - Pilih jenis: **Aplikasi web (Web app)**.
   - **Jalankan sebagai**: *Saya (Me)*.
   - **Yang memiliki akses**: **Siapa saja (Anyone)**.
5. Klik **Terapkan**, izinkan akses, lalu salin **URL Aplikasi Web** (`https://script.google.com/macros/s/.../exec`).
6. Tempel URL tersebut ke `defaultServerUrl` di berkas `config.js` sebelum *upload* ke GitHub Pages **ATAU** tempel di **Panel Admin → Koneksi Satu Server Pusat → Simpan & Tes** lalu klik **Salin Link Siswa** untuk dibagikan ke HP siswa.

Setelah terhubung:
- Nilai kuis, game 2D, XP, dan identitas siswa (Nama, Absen, Kelas) dari semua HP siswa otomatis masuk ke Google Sheets dan tampil di Panel Admin.
- Saat Guru mengunci/membuka modul atau menyimpan pengumuman di Panel Admin, pengaturan tersebut otomatis berlaku di semua HP siswa (dicek otomatis setiap 15 detik).
