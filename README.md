# PUSH RANK KE PORPROV · Survey Hero Ski Air Ngawi

Web app survey awal (PRE) atlet Ski Air Ngawi untuk Outbound "Niat dari Dalam", bergaya game adventure / MOBA.

- `index.html` · tampilan dan logika survey (satu halaman, offline-safe: jawaban tersimpan di HP sampai terkirim)
- `questions.js` · bank soal 8 stage (bisa diedit tanpa menyentuh kode)
- `config.js` · URL Apps Script + fase (`PRE` / `POST`)
- `apps-script/Code.gs` · backend Google Sheet + simpan foto ke Google Drive

## Peta isi survey
| Stage | Isi | Indeks otomatis |
|---|---|---|
| 1 Hero Profile | Biodata, foto, sekolah, lama latihan, prestasi | Hero ID |
| 2 Base Camp | Keluarga, pola dukungan orang tua, uang saku | dukungan_ortu_tipe, keterlibatan_ortu |
| 3 Academy | Sekolah, nilai, PR, teman, guru | (masuk disiplin) |
| 4 Daily Grind | Tidur, screen time, nongkrong malam, cafe, game, belanja | risiko_gaya_hidup_idx, disiplin_idx |
| 5 Origin Story | Asal masuk ski air, rasa senang, passion lain | passion_idx |
| 6 War Room | 6 set forced-choice motivasi (SDT) | mot_profil, mot_otonom_pct, mot_RAI |
| 7 Mental Arena | 6 situasi lapangan + 10 kondisi mental 2 minggu | coping_idx, distres_skor, distres_label |
| 8 Future Quest | Cita-cita, target, harapan camp, cek kejujuran | orientasi_masa_depan, validitas |

**Anti faking good:** forced-choice (semua opsi terdengar baik), pertanyaan frekuensi perilaku nyata (angka, 7 hari terakhir, screen time dicek di HP), situasi lapangan dengan opsi diacak, 4 butir lie scale, 1 butir infrequency, 1 attention check, deteksi jawaban seragam, durasi pengisian, dan pengakuan kejujuran.

**Hero ID** = `NGW-DDMMYY-3 huruf nama depan` (dari nama + tanggal lahir), sehingga post-test nanti otomatis tersambung ke data pre.

Indeks adalah alat skrining untuk fasilitator, bukan diagnosis klinis. Atlet dengan `distres_label = Prioritas ngobrol 1-on-1` sebaiknya diajak bicara secara pribadi.

## Post test / after feeling
- `post.html` · salinan `index.html` yang memuat `questions-post.js` (fase POST: kepuasan, motivasi ditulis ulang, ilmu & skill, masukan trainer & pelatih, janji perbaikan, plus 6 soal motivasi yang sama untuk PRE vs POST).
- Kalau `index.html` diubah, buat ulang `post.html` dengan mengganti `questions.js` → `questions-post.js`.
