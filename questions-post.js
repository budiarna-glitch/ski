// ====== BANK SOAL POST SURVEY / AFTER FEELING ======
window.SURVEY_CONFIG = Object.assign(window.SURVEY_CONFIG || {}, {
  PHASE: "POST",
  LOBBY: {
    kicker: "MISI PENUTUP OUTBOUND",
    title: "GG WP, Hero! Sebelum pulang, ceritakan after feeling kamu.",
    stages: "6", minutes: "±10",
    rules: [
      "<b class=\"gold\">Isi nama lengkap dan tanggal lahir yang sama</b> seperti survey awal, supaya Hero ID kamu tersambung.",
      "Jujur saja, kritik juga boleh. Masukanmu bikin outbound dan latihan berikutnya lebih seru.",
      "Masukan untuk trainer dan pelatih dibaca Tim Fasilitator dulu sebelum disampaikan.",
      "Isi sendiri ya, jangan nyontek jawaban teman."
    ]
  },
  VICTORY_NOTE: "Terima kasih, Hero! Hero ID ini sama dengan survey awal kamu."
});

const STAR5 = [["⭐ 1",1],["⭐ 2",2],["⭐ 3",3],["⭐ 4",4],["⭐ 5",5]];

window.STAGES = [
{
  key:"checkin", name:"HERO CHECK-IN", icon:"🛡️", rank:"WARRIOR", desc:"Login hero kamu lagi. Pakai nama lengkap dan tanggal lahir yang sama dengan survey awal.",
  qs:[
    {id:"nama", type:"text", q:"Nama lengkap kamu", ph:"Sama seperti survey awal"},
    {id:"panggilan", type:"text", q:"Nama panggilan", ph:"Contoh: Dimas"},
    {id:"tgl_lahir", type:"date", q:"Tanggal lahir"},
    {id:"cabor", type:"single", q:"Cabor utamamu", opts:[["Ski Air"],["Dayung"],["Renang"]]}
  ]
},
{
  key:"rate", name:"RATE THE MATCH", icon:"⭐", rank:"EPIC", desc:"Kasih rating untuk outbound kemarin. Jujur ya, ini bukan ujian.",
  qs:[
    {id:"puas", type:"slider", q:"Secara keseluruhan, seberapa PUAS kamu dengan Outbound Ski Air ini?", min:1, max:10, lo:"Kecewa", hi:"Puas banget"},
    {id:"rating", type:"grid", q:"Kasih bintang untuk tiap bagian outbound", opts:STAR5, rows:[
      {id:"games", t:"Permainan / games"},
      {id:"pesan", t:"Pesan dan pelajaran dari tiap permainan"},
      {id:"fasil", t:"Trainer / fasilitator"},
      {id:"tempat", t:"Tempat (Villa Diandra 2, Tawangmangu)"},
      {id:"makan", t:"Makanan"},
      {id:"jadwal", t:"Jadwal dan waktu istirahat"},
      {id:"kompak", t:"Kekompakan tim selama outbound"}
    ]},
    {id:"rasa", type:"multi", q:"Perasaanmu setelah outbound", sub:"Pilih maksimal 3", max:3, opts:[["Semangat",2],["Senang",2],["Lebih kompak dengan tim",2],["Lebih percaya diri",2],["Lebih paham diri sendiri",2],["Capek",0],["Biasa saja",0],["Bingung",-1],["Kecewa",-2]]},
    {id:"momen_top", type:"textarea", q:"Momen PALING seru atau berkesan buat kamu?", ph:"Ceritakan singkat"},
    {id:"momen_kurang", type:"textarea", q:"Bagian yang paling KURANG seru, membosankan, atau bikin nggak nyaman?", ph:"Boleh jujur, ini untuk perbaikan"},
    {id:"ikut_lagi", type:"single", q:"Kalau ada outbound seperti ini lagi, kamu:", opts:[["Pasti ikut, dan ajak teman",3],["Mau ikut lagi",2],["Mungkin, lihat dulu",1],["Tidak mau ikut lagi",0]]}
  ]
},
{
  key:"niat", name:"NIAT DARI DALAM", icon:"🔥", rank:"LEGEND", desc:"Ingat lagi malam tes kekuatan otot tangan, saat kamu menyampaikan motivasimu.",
  qs:[
    {id:"motivasi_tulis", type:"textarea", q:"Tulis ulang motivasimu ikut Ski Air / cabormu (Dayung, Renang), seperti yang kamu sampaikan saat tes kekuatan otot tangan di malam hari.", ph:"Aku latihan ski air / dayung / renang karena…"},
    {id:"sumber", type:"single", shuffle:true, q:"Motivasi yang kamu tulis itu PALING banyak datang dari:", opts:[["Diri sendiri"],["Orang tua"],["Pelatih"],["Teman satu tim"],["Hadiah / bonus"],["Belum ada yang bikin semangat"]], fixLast:true},
    {id:"niat_berubah", type:"single", q:"Dibanding sebelum outbound, niatmu untuk latihan sekarang:", opts:[["Jauh lebih kuat",3],["Sedikit lebih kuat",2],["Sama saja",1],["Malah turun",0]]},
    {id:"senang", type:"slider", q:"Jujur, seberapa SENANG kamu dengan Ski Air / cabormu (Dayung, Renang) saat ini?", min:1, max:10, lo:"Nggak senang", hi:"Senang banget"},
    {id:"fc1", type:"fc", q:"Mulai sekarang, aku berangkat latihan terutama karena…", opts:[["Aku menikmati rasanya meluncur di atas air","IM"],["Latihan bikin aku makin jago, dan itu penting buatku","ID"],["Aku nggak enak hati kalau nggak datang","IJ"],["Disuruh orang tua / pelatih, kalau nggak datang bisa dimarahi","EX"]]},
    {id:"fc2", type:"fc", q:"Waktu berhasil menguasai teknik baru, yang paling bikin aku senang:", opts:[["Rasa puas karena akhirnya bisa","IM"],["Aku selangkah lebih dekat ke target","ID"],["Bisa membuktikan ke orang lain kalau aku nggak kalah","IJ"],["Dapat pujian atau hadiah","EX"]]},
    {id:"fc3", type:"fc", q:"Kalau ikut lomba, alasan utamaku:", opts:[["Mengukur kemampuan dan belajar dari atlet lain","ID"],["Malu kalau teman-teman ikut tapi aku nggak","IJ"],["Dapat bonus, uang saku, atau hadiah","EX"],["Sebenarnya nggak tahu, ikut saja karena didaftarkan","AM"]]},
    {id:"fc4", type:"fc", q:"Saat latihan berat dan capek banget, aku tetap lanjut karena:", opts:[["Aku suka tantangannya","IM"],["Aku tahu ini bagian dari proses jadi atlet bagus","ID"],["Takut dihukum atau dimarahi kalau berhenti","EX"],["Kadang aku juga nggak tahu kenapa masih lanjut","AM"]]},
    {id:"fc5", type:"fc", q:"Yang paling sering aku pikirkan tentang Ski Air / cabormu (Dayung, Renang):", opts:[["Pengen cepat-cepat main air lagi","IM"],["Jangan sampai mengecewakan orang tua","IJ"],["Hadiah atau fasilitas yang bisa aku dapat","EX"],["Rasanya buang waktu, mending main yang lain","AM"]]},
    {id:"fc6", type:"fc", q:"Kalau TIDAK ADA lomba dan hadiah sama sekali, aku:", opts:[["Tetap pengen latihan ski air / cabormu karena seru","IM"],["Tetap latihan biar badan dan mentalku kuat","ID"],["Mungkin tetap ikut biar nggak dibilang malas","IJ"],["Kemungkinan besar berhenti","AM"]]}
  ]
},
{
  key:"loot", name:"LOOT & SKILL", icon:"🎒", rank:"MYTHIC", desc:"Item dan skill apa yang kamu bawa pulang dari outbound?",
  qs:[
    {id:"skill", type:"multi", q:"Skill yang kamu dapat dari outbound", sub:"Boleh pilih lebih dari satu (maks 6)", max:6, opts:[["Kerja sama tim"],["Komunikasi"],["Kepemimpinan"],["Disiplin dan tepat waktu"],["Tenang dan atur emosi saat tegang"],["Percaya diri"],["Mengatasi over confidence"],["Mengatasi pikiran blank / buntu"],["Menemukan motivasi"],["Fokus dan konsentrasi"],["Pantang menyerah"],["Menghargai teman"],["Lainnya",null,"other"]]},
    {id:"ilmu_utama", type:"textarea", q:"SATU ilmu paling penting yang kamu bawa pulang:", ph:"Contoh: ternyata kalau kompak, misi jadi lebih gampang"},
    {id:"ilmu_pakai", type:"textarea", q:"Kapan dan di mana ilmu itu akan kamu pakai?", ph:"Contoh: waktu latihan Minggu, saat jatuh berkali-kali"}
  ]
},
{
  key:"feedback", name:"FEEDBACK ROOM", icon:"💬", rank:"MYTHICAL", desc:"Masukanmu sangat berarti. Tulis yang sebenarnya, dengan bahasa yang sopan.",
  qs:[
    {id:"saran_trainer", type:"textarea", q:"Masukan untuk Trainer / Fasilitator outbound", sub:"Apa yang sudah bagus? Apa yang perlu ditambah atau diubah?", ph:"Tulis di sini"},
    {id:"saran_pelatih", type:"textarea", q:"Masukan untuk Pelatih Ski Air / cabormu (Dayung, Renang)", sub:"Tentang cara melatih, jadwal, komunikasi, atau apa saja.", ph:"Tulis di sini"},
    {id:"butuh_bantuan", type:"multi", q:"Supaya makin semangat latihan, kamu butuh dukungan dari:", sub:"Boleh lebih dari satu", max:5, opts:[["Orang tua"],["Pelatih"],["Teman satu tim"],["Guru / sekolah"],["Tidak perlu, aku bisa sendiri",null,"none"]]}
  ]
},
{
  key:"next", name:"NEXT SEASON", icon:"🏆", rank:"MYTHICAL GLORY", desc:"Misi terakhir: perbaikan apa yang akan kamu lakukan setelah ini?",
  qs:[
    {id:"perbaikan", type:"multi", q:"Perbaikan yang akan kamu lakukan mulai minggu ini", sub:"Pilih maksimal 3 yang paling penting", max:3, opts:[["Tidur sebelum jam 22.00"],["Batasi HP maksimal 2–3 jam sehari"],["Tidak nongkrong malam sebelum latihan"],["Datang latihan tepat waktu"],["Latihan mandiri minimal 3 kali seminggu"],["Sarapan sebelum latihan dan sekolah"],["Atur waktu belajar supaya nilai aman"],["Lebih berani cerita kalau ada masalah"],["Lainnya",null,"other"]]},
    {id:"janji", type:"textarea", q:"Tulis SATU janji perbaikanmu dengan kalimatmu sendiri", sub:"Mulai kapan, dan bagaimana caranya?", ph:"Contoh: Mulai Senin, HP aku taruh di luar kamar jam 21.30"},
    {id:"target_baru", type:"text", q:"Target terdekatmu di Ski Air / cabormu (Dayung, Renang)", ph:"Contoh: bisa trick 360 / catatan waktu lebih cepat sebelum Porprov 2027"},
    {id:"yakin", type:"slider", q:"Seberapa YAKIN kamu bisa menjalankan janji itu?", min:1, max:10, lo:"Ragu", hi:"Yakin banget"},
    {id:"jujur", type:"single", q:"Terakhir: seberapa jujur kamu mengisi survey ini?", sub:"Jawaban ini tidak akan membuatmu dimarahi.", opts:[["100% jujur",2],["Sebagian besar jujur",1],["Ada yang asal isi",0]]}
  ]
}
];

// Skor otomatis untuk POST
window.COMPUTE = function(h){
  const {A,Q,sc,lab,avg} = h, out = {};
  const cnt={IM:0,ID:0,IJ:0,EX:0,AM:0};
  ["fc1","fc2","fc3","fc4","fc5","fc6"].forEach(id=>{const q=Q(id); if(A[id]!=null) cnt[q.opts[A[id]][1]]++;});
  out.mot_intrinsik=cnt.IM; out.mot_identified=cnt.ID; out.mot_introjeksi=cnt.IJ; out.mot_eksternal=cnt.EX; out.mot_amotivasi=cnt.AM;
  out.mot_RAI=2*cnt.IM+cnt.ID-cnt.IJ-2*cnt.EX-2*cnt.AM;
  out.mot_otonom_pct=Math.round((cnt.IM+cnt.ID)/6*100);
  out.mot_profil = cnt.AM>=2?"Amotivasi (perlu perhatian)": (cnt.IM+cnt.ID)>=5?"Internal kuat":(cnt.IM+cnt.ID)>=3?"Campuran":"Dominan eksternal";
  out.mot_sumber_utama=lab("sumber");
  out.senang_ski=A.senang;
  out.puas_total=A.puas;
  const r=A.rating||{}; const keys=["games","pesan","fasil","tempat","makan","jadwal","kompak"];
  keys.forEach(k=>out["bintang_"+k]= r[k]==null?"":r[k]+1);
  const rv=keys.map(k=>r[k]==null?null:r[k]+1).filter(v=>v!=null);
  out.bintang_rata=rv.length?Math.round(rv.reduce((a,b)=>a+b,0)/rv.length*10)/10:"";
  const pz = A.puas!=null?(A.puas-1)/9:null, st = rv.length?(out.bintang_rata-1)/4:null, ik = sc("ikut_lagi")!=null?sc("ikut_lagi")/3:null;
  const k=avg([pz,st,ik]); out.kepuasan_idx = k==null?"":Math.round(k*100);
  out.niat_berubah_skor=sc("niat_berubah");
  out.yakin_janji=A.yakin;
  out.durasi_detik=Math.round((Date.now()-(h.S.started||Date.now()))/1000);
  out.val_jujur_self=lab("jujur");
  const flags=[]; if(out.durasi_detik<180) flags.push("terlalu cepat"); if(sc("jujur")===0) flags.push("ngaku asal isi");
  out.validitas = flags.length?"Cek: "+flags.join(", "):"OK";
  return out;
};
