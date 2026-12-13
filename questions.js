// ====== BANK SOAL SURVEY AWAL (PRE) ======
// Setiap opsi: [label, skor]. Skor dipakai untuk indeks otomatis dan tidak ditampilkan ke atlet.
// tag (pada forced-choice): IM = intrinsik, ID = teridentifikasi, IJ = introjeksi, EX = eksternal, AM = amotivasi.

const FREQ4 = [["Tidak pernah",0],["1–3 hari",1],["Lebih dari separuh hari",2],["Hampir tiap hari",3]];

window.STAGES = [
{
  key:"hero", name:"HERO PROFILE", icon:"🛡️", rank:"WARRIOR", desc:"Daftarkan hero kamu dulu. Isi biodata dengan benar ya.",
  qs:[
    {id:"nama", type:"text", q:"Nama lengkap kamu", ph:"Sesuai akta / rapor"},
    {id:"panggilan", type:"text", q:"Nama panggilan (nickname hero kamu)", ph:"Contoh: Dimas"},
    {id:"gender", type:"single", q:"Jenis kelamin", opts:[["Laki-laki"],["Perempuan"]]},
    {id:"tgl_lahir", type:"date", q:"Tanggal lahir"},
    {id:"foto", type:"photo", q:"Upload foto hero kamu", sub:"Selfie sekarang atau pilih foto terbaikmu. Wajah harus jelas."},
    {id:"sekolah", type:"text", q:"Nama sekolah", ph:"Contoh: SMPN 1 Ngawi"},
    {id:"kelas", type:"single", q:"Kelas berapa sekarang?", opts:[["7"],["8"],["9"],["10"],["11"],["12"]], cols:3},
    {id:"alamat", type:"text", q:"Desa dan kecamatan tempat tinggal", ph:"Contoh: Bringin, Kec. Bringin"},
    {id:"wa", type:"text", q:"Nomor WA kamu", ph:"08xxxx", optional:true, inputmode:"tel"},
    {id:"fisik", type:"fields", q:"Tinggi dan berat badan (kira-kira)", fields:[{id:"tinggi",label:"Tinggi (cm)"},{id:"berat",label:"Berat (kg)"}]},
    {id:"lama_ski", type:"single", q:"Sudah berapa lama ikut latihan ski air?", opts:[["Kurang dari 6 bulan"],["6–12 bulan"],["1–2 tahun"],["2–3 tahun"],["Lebih dari 3 tahun"]]},
    {id:"nomor", type:"multi", q:"Nomor / kelas yang kamu tekuni", sub:"Boleh pilih lebih dari satu", max:5, opts:[["Slalom"],["Trick"],["Jump"],["Wakeboard"],["Lainnya",null,"other"]]},
    {id:"prestasi", type:"single", q:"Prestasi tertinggi kamu sejauh ini", opts:[["Belum pernah ikut lomba",0],["Pernah lomba, belum juara",1],["Juara tingkat kabupaten / lokal",2],["Juara tingkat provinsi (Kejurprov / POPDA)",3],["Juara tingkat nasional",4]]},
    {id:"prestasi_detail", type:"textarea", q:"Tuliskan prestasimu: juara berapa, di kejuaraan apa, tahun berapa", sub:"Kalau lebih dari satu, tulis per baris.", ph:"Contoh: Juara 2 Slalom, Kejurprov Jatim, 2026", showIf:A=>A.prestasi>=2}
  ]
},
{
  key:"base", name:"HOME BASE", icon:"🏠", rank:"ELITE", desc:"Ceritakan markas kamu: keluarga dan rumah.",
  qs:[
    {id:"tinggal", type:"single", q:"Sehari-hari kamu tinggal bersama siapa?", opts:[["Ayah dan Ibu"],["Ibu saja"],["Ayah saja"],["Kakek / Nenek"],["Saudara lain"],["Asrama / kos"]]},
    {id:"saudara", type:"fields", q:"Kamu anak ke berapa?", fields:[{id:"anak_ke",label:"Anak ke-"},{id:"jml_saudara",label:"Dari ... bersaudara"}]},
    {id:"kerja_ayah", type:"single", q:"Pekerjaan ayah", opts:[["PNS / TNI / Polri"],["Pegawai swasta"],["Wiraswasta / pedagang"],["Petani / peternak"],["Buruh / ojek / kerja harian"],["Kerja di luar kota / luar negeri"],["Tidak bekerja"],["Sudah meninggal / tidak tahu"]]},
    {id:"kerja_ibu", type:"single", q:"Pekerjaan ibu", opts:[["Ibu rumah tangga"],["PNS / TNI / Polri"],["Pegawai swasta"],["Wiraswasta / pedagang"],["Petani / peternak"],["Buruh / kerja harian"],["Kerja di luar kota / luar negeri"],["Sudah meninggal / tidak tahu"]]},
    {id:"ortu_nonton", type:"single", q:"Sebulan terakhir (sekitar 4 kali latihan hari Minggu), berapa kali orang tua / wali datang melihat kamu latihan atau lomba?", opts:[["Tidak pernah",0],["1 kali",1],["2–3 kali",2],["Setiap Minggu",3]]},
    {id:"ortu_kalah", type:"single", shuffle:true, q:"Waktu kamu kalah atau hasilnya jelek, yang PALING SERING dilakukan orang tua:", opts:[["Menghibur, bilang nggak apa-apa","Mendukung"],["Ngajak ngobrol apa yang bisa diperbaiki","Mendukung-otonomi"],["Marah atau kelihatan kecewa berat","Menekan"],["Membandingkan aku dengan anak lain","Menekan"],["Biasa saja, jarang membahas ski air","Kurang terlibat"]]},
    {id:"ngobrol_ortu", type:"single", q:"Seminggu terakhir, berapa kali kamu ngobrol santai (lebih dari 10 menit) dengan orang tua?", opts:[["Tidak pernah",0],["1–2 kali",1],["3–5 kali",2],["Hampir tiap hari",3]]},
    {id:"uang_saku", type:"single", q:"Uang saku kamu per hari kira-kira", opts:[["Kurang dari Rp10 ribu"],["Rp10–20 ribu"],["Rp20–50 ribu"],["Lebih dari Rp50 ribu"],["Tidak tentu"]]},
    {id:"tugas_rumah", type:"single", q:"Di rumah, kamu punya tugas rutin? (nyapu, cuci piring, bantu jualan, dll)", opts:[["Ya, hampir tiap hari",2],["Kadang-kadang",1],["Tidak ada",0]]}
  ]
},
{
  key:"academy", name:"ACADEMY", icon:"🎓", rank:"MASTER", desc:"Laporan dari markas belajar: sekolah kamu.",
  qs:[
    {id:"rapor", type:"single", q:"Nilai rata-rata rapor terakhir kira-kira", opts:[["Di bawah 75"],["75–80"],["81–85"],["86–90"],["Di atas 90"],["Lupa"]], cols:2},
    {id:"mapel_suka", type:"text", q:"Pelajaran yang paling kamu suka", ph:"Contoh: IPA"},
    {id:"mapel_sulit", type:"text", q:"Pelajaran yang paling sulit buat kamu", ph:"Contoh: Matematika"},
    {id:"izin_sekolah", type:"single", q:"Semester ini, berapa kali kamu izin tidak masuk sekolah karena latihan atau lomba?", opts:[["Tidak pernah"],["1–2 kali"],["3–5 kali"],["Lebih dari 5 kali"]]},
    {id:"teman_sekolah", type:"single", q:"Di sekolah, kamu paling sering:", opts:[["Punya geng / teman dekat yang solid"],["Punya 1–2 teman dekat saja"],["Lebih sering sendiri"],["Sering ada masalah dengan teman"]]},
    {id:"guru", type:"single", q:"Guru dan sekolah terhadap kegiatan ski air kamu:", opts:[["Mendukung dan bangga"],["Biasa saja"],["Kadang mempersulit izin"],["Tidak tahu aku atlet"]]},
    {id:"ekskul", type:"multi", q:"Ekskul / kegiatan lain yang kamu ikuti", sub:"Boleh pilih lebih dari satu", max:6, opts:[["Pramuka"],["Olahraga lain"],["Seni / musik"],["OSIS"],["Keagamaan"],["Lainnya",null,"other"],["Tidak ikut",null,"none"]]}
  ]
},
{
  key:"daily", name:"DAILY GRIND", icon:"⏰", rank:"GRANDMASTER", desc:"Kebiasaan harian kamu. Ingat-ingat 7 hari terakhir, bukan yang ideal ya.",
  qs:[
    {id:"tidur", type:"single", q:"Hari sekolah, jam berapa kamu BENAR-BENAR tidur (HP sudah ditaruh)?", opts:[["Sebelum 21.00",0],["21.00–22.00",1],["22.00–23.00",2],["23.00–24.00",3],["Lewat jam 24.00",4]]},
    {id:"bangun", type:"single", q:"Hari sekolah, jam berapa biasanya bangun?", opts:[["Sebelum 04.30",0],["04.30–05.00",1],["05.00–05.30",2],["05.30–06.00",3],["Setelah 06.00",4]]},
    {id:"screen", type:"single", q:"Buka Screen Time / Digital Wellbeing di HP kamu. Rata-rata sehari berapa jam?", sub:"Lihat angkanya dulu, jangan menebak.", opts:[["Kurang dari 2 jam",0],["2–4 jam",1],["4–6 jam",2],["6–8 jam",3],["Lebih dari 8 jam",4],["Tidak bisa cek / tidak punya HP",null]]},
    {id:"apps", type:"multi", q:"3 aplikasi yang PALING lama kamu buka", max:3, opts:[["TikTok"],["Instagram"],["YouTube"],["WhatsApp"],["Mobile Legends"],["Game lain (FF, PUBG, dll)"],["Nonton film / drama"],["Aplikasi belajar"],["Aplikasi lain",null,"other"]]},
    {id:"game_jam", type:"single", q:"Hari libur, berapa jam kamu main game?", opts:[["Tidak main game",0],["Kurang dari 1 jam",1],["1–3 jam",2],["3–5 jam",3],["Lebih dari 5 jam",4]]},
    {id:"malam", type:"single", q:"Dalam 7 hari terakhir, berapa MALAM kamu masih di luar rumah (nongkrong, main, cafe) lewat jam 21.00?", opts:[["0 malam",0],["1 malam",1],["2–3 malam",2],["4 malam atau lebih",3]], cols:2},
    {id:"cafe", type:"single", q:"Sebulan terakhir, berapa kali kamu nongkrong di cafe / warkop / angkringan?", opts:[["Tidak pernah",0],["1–2 kali",1],["3–5 kali",2],["6–10 kali",3],["Lebih dari 10 kali",4]]},
    {id:"sarapan", type:"single", q:"Dalam 7 hari terakhir, berapa kali kamu sarapan sebelum berangkat?", opts:[["0–1 kali",3],["2–3 kali",2],["4–5 kali",1],["6–7 kali",0]], cols:2},
    {id:"latihan_mandiri", type:"single", q:"2 minggu terakhir, berapa kali kamu latihan sendiri (lari, push up, stretching) TANPA disuruh?", opts:[["Tidak pernah",0],["1–2 kali",1],["3–5 kali",2],["Lebih dari 5 kali",3]]},
    {id:"telat", type:"single", q:"Dari 10 latihan hari Minggu terakhir, berapa kali kamu telat datang atau izin?", opts:[["0 kali",3],["1–2 kali",2],["3–4 kali",1],["5 kali atau lebih",0]], cols:2},
    {id:"bolos_alasan", type:"single", shuffle:true, q:"Kalau pernah telat / bolos latihan, alasan yang PALING sering:", opts:[["Sakit",0],["Acara sekolah / keluarga",0],["Ketiduran / kesiangan",2],["Malas atau capek",2],["Diajak teman main / nongkrong",3],["Keasyikan main game / HP",3],["Tidak pernah telat / bolos",0]], fixLast:true},
    {id:"rokok", type:"single", q:"Di lingkungan nongkrong kamu, ada yang merokok / vape?", opts:[["Tidak ada",0],["Ada 1–2 orang",1],["Hampir semua",2],["Aku tidak nongkrong",0]]},
    {id:"dana", type:"single", shuffle:true, q:"Kalau tiba-tiba dapat Rp1.000.000, PALING BANYAK kamu pakai untuk:", opts:[["Beli / upgrade HP atau gadget",3],["Baju, sepatu, aksesoris bermerek",3],["Top up game / diamond",3],["Nongkrong dan traktir teman",3],["Alat latihan / perlengkapan ski",0],["Ditabung",0],["Diberikan ke orang tua",0]]}
  ]
},
{
  key:"origin", name:"ORIGIN STORY", icon:"🌊", rank:"EPIC", desc:"Kisah awal kamu dan ski air. Jujur saja, semua jawaban boleh.",
  qs:[
    {id:"kenal", type:"single", q:"Pertama kali kenal ski air dari:", opts:[["Orang tua / keluarga"],["Teman"],["Sekolah / guru"],["Pelatih yang mencari bibit"],["Lihat sendiri di Waduk Pondok / medsos"]]},
    {id:"alasan_awal", type:"multi", q:"Alasan AWAL kamu ikut ski air", sub:"Pilih maksimal 2", max:2, shuffle:true, opts:[["Seru dan penasaran"],["Disuruh / diajak orang tua"],["Ikut teman"],["Pengen juara dan terkenal"],["Biar dapat beasiswa / uang / bonus"],["Biar badan sehat"],["Diminta sekolah / pelatih"],["Alasan lain",null,"other"]], fixLast:true},
    {id:"senang", type:"slider", q:"Jujur, seberapa SENANG kamu dengan ski air saat ini?", min:1, max:10, lo:"Nggak senang", hi:"Senang banget"},
    {id:"batal", type:"single", q:"Kalau latihan tiba-tiba dibatalkan, perasaan PERTAMA kamu:", opts:[["Lega, bisa istirahat atau main",0],["Biasa saja",1],["Agak kecewa",2],["Kecewa banget, pengen tetap latihan",3]]},
    {id:"video", type:"single", q:"Sebulan terakhir, berapa kali kamu nonton video ski air / wakeboard atas kemauan sendiri?", opts:[["Tidak pernah",0],["1–2 kali",1],["3–5 kali",2],["Lebih dari 5 kali",3]]},
    {id:"berhenti", type:"single", q:"Kalau besok orang tua dan pelatih bilang \"boleh berhenti ski air, nggak apa-apa\", kamu akan:", opts:[["Mungkin langsung berhenti",0],["Mikir dulu, bisa jadi berhenti",1],["Lanjut, tapi lebih santai",2],["Tetap lanjut, ini pilihanku sendiri",3]]},
    {id:"passion_lain", type:"multi", q:"Di luar ski air, kegiatan yang bikin kamu LUPA WAKTU:", sub:"Pilih maksimal 3", max:3, opts:[["Main game"],["Olahraga lain"],["Musik / nyanyi"],["Gambar / desain / edit video"],["Bikin konten medsos"],["Otomotif / modif motor"],["Masak"],["Baca / nulis"],["Ibadah / kajian"],["Bantu usaha keluarga"],["Nongkrong bareng teman"]]},
    {id:"pilih_satu", type:"single", q:"Kalau 1 tahun ke depan harus pilih SATU fokus, kamu pilih:", opts:[["Ski air",3],["Kegiatan lain yang aku suka",0],["Fokus sekolah",1],["Belum tahu",1],["Lainnya (tulis sendiri)",null,"other"]]},
    {id:"kesulitan", type:"textarea", q:"Apa saja kesulitan yang kamu rasakan sebagai atlet Ski Air Ngawi?", ph:"Contoh: susah bagi waktu dengan sekolah, capek, biaya, takut jatuh…"}
  ]
},
{
  key:"war", name:"WAR ROOM", icon:"⚔️", rank:"LEGEND", desc:"Semua pilihan di sini BAGUS. Pilih satu yang PALING mirip kamu, bukan yang paling keren.",
  qs:[
    {id:"fc1", type:"fc", q:"Aku berangkat latihan terutama karena…", opts:[["Aku menikmati rasanya meluncur di atas air","IM"],["Latihan bikin aku makin jago, dan itu penting buatku","ID"],["Aku nggak enak hati kalau nggak datang","IJ"],["Disuruh orang tua / pelatih, kalau nggak datang bisa dimarahi","EX"]]},
    {id:"fc2", type:"fc", q:"Waktu berhasil menguasai teknik baru, yang paling bikin aku senang:", opts:[["Rasa puas karena akhirnya bisa","IM"],["Aku selangkah lebih dekat ke target","ID"],["Bisa membuktikan ke orang lain kalau aku nggak kalah","IJ"],["Dapat pujian atau hadiah","EX"]]},
    {id:"fc3", type:"fc", q:"Kalau ikut lomba, alasan utamaku:", opts:[["Mengukur kemampuan dan belajar dari atlet lain","ID"],["Malu kalau teman-teman ikut tapi aku nggak","IJ"],["Dapat bonus, uang saku, atau hadiah","EX"],["Sebenarnya nggak tahu, ikut saja karena didaftarkan","AM"]]},
    {id:"fc4", type:"fc", q:"Saat latihan berat dan capek banget, aku tetap lanjut karena:", opts:[["Aku suka tantangannya","IM"],["Aku tahu ini bagian dari proses jadi atlet bagus","ID"],["Takut dihukum atau dimarahi kalau berhenti","EX"],["Kadang aku juga nggak tahu kenapa masih lanjut","AM"]]},
    {id:"fc5", type:"fc", q:"Yang paling sering aku pikirkan tentang ski air:", opts:[["Pengen cepat-cepat main air lagi","IM"],["Jangan sampai mengecewakan orang tua","IJ"],["Hadiah atau fasilitas yang bisa aku dapat","EX"],["Rasanya buang waktu, mending main yang lain","AM"]]},
    {id:"fc6", type:"fc", q:"Kalau TIDAK ADA lomba dan hadiah sama sekali, aku:", opts:[["Tetap pengen main ski air karena seru","IM"],["Tetap latihan biar badan dan mentalku kuat","ID"],["Mungkin tetap ikut biar nggak dibilang malas","IJ"],["Kemungkinan besar berhenti","AM"]]},
    {id:"sumber", type:"single", shuffle:true, q:"Saat ini, siapa / apa yang PALING membuat kamu semangat latihan?", opts:[["Diri sendiri"],["Orang tua"],["Pelatih"],["Teman satu tim"],["Hadiah / bonus"],["Belum ada yang bikin semangat"]], fixLast:true}
  ]
},
{
  key:"arena", name:"MENTAL ARENA", icon:"🧠", rank:"MYTHIC", desc:"Situasi nyata di lapangan. Pilih yang BIASANYA kamu lakukan, bukan yang seharusnya.",
  qs:[
    {id:"sjt1", type:"single", shuffle:true, q:"5 menit sebelum giliran lomba, jantung deg-degan kencang. Biasanya kamu:", opts:[["Tarik napas pelan dan bayangkan gerakan yang benar",3],["Ngobrol / bercanda dengan teman biar lupa",2],["Kepikiran terus \"gimana kalau aku jatuh?\"",0],["Main HP biar nggak kepikiran",1]]},
    {id:"sjt2", type:"single", shuffle:true, q:"Kamu jatuh di run pertama dan banyak orang melihat. Yang ada di kepalamu:", opts:[["Oke, tadi salah di mana? Perbaiki di run berikutnya",3],["Malu banget, pengen cepat selesai",0],["Kesal, menyalahkan air / perahu / alat",1],["Santai saja, nanti juga lupa",1]]},
    {id:"sjt3", type:"single", shuffle:true, q:"Pelatih menegur kamu dengan keras di depan teman-teman. Biasanya kamu:", opts:[["Mendengarkan, lalu coba lakukan yang diminta",2],["Diam, tapi dalam hati kesal dan jadi malas",1],["Membalas atau membela diri",0],["Setelah latihan, tanya baik-baik maksudnya",3]]},
    {id:"sjt4", type:"single", shuffle:true, q:"Malam sebelum latihan pagi, teman mengajak nongkrong sampai jam 11 malam. Kamu:", opts:[["Ikut sebentar, pulang jam 9",2],["Menolak, bilang besok latihan",3],["Ikut sampai selesai, besok lihat nanti",0],["Ikut, nanti izin latihan saja",0]]},
    {id:"sjt5", type:"single", shuffle:true, q:"Alarm bunyi jam 04.30 untuk latihan, badan masih capek. Biasanya kamu:", opts:[["Langsung bangun walau berat",3],["Tunda 10 menit, lalu bangun",2],["Tidur lagi, nanti bilang kesiangan",0],["Tergantung mood hari itu",1]]},
    {id:"sjt6", type:"single", shuffle:true, q:"Teman satu tim lebih bagus dan dipuji pelatih. Kamu:", opts:[["Ikut senang dan tanya tipsnya",3],["Diam-diam latihan lebih keras",2],["Iri dan jadi kurang semangat",0],["Biasa saja, bukan urusanku",1]]},
    {id:"mental", type:"grid", q:"Dalam 2 MINGGU terakhir, seberapa sering kamu mengalami ini?", opts:FREQ4, rows:[
      {id:"m1", t:"Susah tidur atau tidur nggak nyenyak"},
      {id:"m2", t:"Capek atau lemas walau nggak banyak kegiatan"},
      {id:"m9", t:"Merasa bangga dengan diri sendiri", rev:true},
      {id:"m3", t:"Cemas atau khawatir berlebihan (lomba, sekolah, rumah)"},
      {id:"m4", t:"Mudah marah atau tersinggung"},
      {id:"v_att", t:"Untuk baris ini, pilih \"Lebih dari separuh hari\"", check:2},
      {id:"m5", t:"Sedih, bosan, atau nggak semangat ngapa-ngapain"},
      {id:"m6", t:"Susah konsentrasi waktu belajar atau latihan"},
      {id:"m10", t:"Bangun tidur dengan semangat", rev:true},
      {id:"m7", t:"Kepikiran terus omongan / komentar orang tentang aku"},
      {id:"m8", t:"Merasa sendirian, nggak ada yang mengerti aku"}
    ]},
    {id:"khawatir", type:"textarea", q:"Apa kekhawatiran terbesarmu yang paling bikin kamu overthinking atau insecure saat ini?", sub:"Boleh tentang apa saja: ski air, sekolah, keluarga, teman, penampilan, masa depan. Jawabanmu aman.", ph:"Tulis jujur, tidak akan dibagikan ke teman"},
    {id:"podium", type:"single", q:"Kalau ada 10 lomba ke depan, menurutmu berapa kali kamu bisa naik podium?", opts:[["0 kali",0],["1–3 kali",1],["4–6 kali",2],["7–10 kali",3]], cols:2},
    {id:"curhat", type:"multi", q:"Kalau ada masalah berat, biasanya kamu cerita ke:", sub:"Pilih maksimal 2", max:2, opts:[["Orang tua"],["Saudara"],["Teman"],["Pelatih"],["Guru / BK"],["Medsos"],["Dipendam sendiri"]]}
  ]
},
{
  key:"future", name:"FUTURE QUEST", icon:"🏆", rank:"MYTHICAL GLORY", desc:"Misi terakhir: cita-cita dan rencana masa depan kamu.",
  qs:[
    {id:"cita", type:"text", q:"Cita-cita kamu (pekerjaan / profesi) apa?", ph:"Contoh: Polisi, dokter, atlet nasional"},
    {id:"cita_alasan", type:"text", q:"Kenapa ingin jadi itu?", ph:"Tulis singkat"},
    {id:"rencana", type:"single", q:"5 tahun lagi kamu paling ingin:", opts:[["Kuliah"],["Jadi atlet nasional / PON"],["Kerja atau buka usaha"],["Masuk TNI / Polri / sekolah kedinasan"],["Belum tahu"]]},
    {id:"target_ski", type:"single", q:"Target ski air kamu tahun depan:", opts:[["Medali Porprov"],["Juara Kejurprov / POPDA"],["Masuk Pelatda / Timnas"],["Ikut saja, yang penting senang"],["Belum punya target"]]},
    {id:"target_tulis", type:"single", q:"Target itu sudah pernah kamu tulis atau bahas dengan pelatih?", opts:[["Sudah ditulis dan ada langkah-langkahnya",3],["Pernah dibahas dengan pelatih",2],["Cuma ada di kepala",1],["Belum punya target",0]]},
    {id:"skor_tahu", type:"single", q:"Kamu tahu skor / hasil terbaikmu sendiri di lomba terakhir?", opts:[["Tahu persis angkanya",2],["Kira-kira",1],["Tidak tahu / belum pernah lomba",0]]},
    {id:"ski_cita", type:"single", q:"Buat cita-citamu, ski air itu:", opts:[["Jalan utama"],["Membantu (prestasi / beasiswa)"],["Tidak ada hubungannya"],["Malah mengganggu"]]},
    {id:"cek", type:"grid", q:"Jawab cepat: BENAR atau TIDAK untuk kamu?", opts:[["Benar",1],["Tidak",0]], rows:[
      {id:"L1", t:"Aku tidak pernah sekali pun malas latihan"},
      {id:"L2", t:"Aku belum pernah bohong ke orang tua, sekecil apa pun"},
      {id:"I1", t:"Aku pernah latihan ski air di bulan (yang di langit)"},
      {id:"L3", t:"Aku selalu senang kalau dikritik pelatih"},
      {id:"L4", t:"Aku tidak pernah marah ke siapa pun"}
    ]},
    {id:"semangat_open", type:"textarea", q:"Satu hal yang PALING bikin kamu semangat latihan:"},
    {id:"malas_open", type:"textarea", q:"Satu hal yang PALING bikin kamu malas latihan:"},
    {id:"harap_teman", type:"textarea", q:"Apa harapanmu terhadap teman-teman sesama atlet di Ski Air Ngawi?", ph:"Contoh: lebih kompak, saling semangatin…"},
    {id:"harap", type:"textarea", q:"Apa yang kamu harapkan dari outbound ini?", optional:true},
    {id:"jujur", type:"single", q:"Terakhir: seberapa jujur kamu mengisi survey ini?", sub:"Jawaban ini tidak akan membuatmu dimarahi.", opts:[["100% jujur",2],["Sebagian besar jujur",1],["Ada yang asal isi",0]]}
  ]
}
];
