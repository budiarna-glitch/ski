/**
 * BACKEND SURVEY HERO SKI AIR NGAWI (Google Apps Script)
 * Cara pakai: buka Google Sheet baru > Extensions > Apps Script > tempel file ini >
 * jalankan fungsi setup() sekali > Deploy > New deployment > Web app
 * (Execute as: Me, Who has access: Anyone) > salin URL /exec.
 */
const PHOTO_FOLDER = 'Survey Ski Air Ngawi - Foto Atlet';
const SUMMARY_COLS = ['hero_id','nama','panggilan','kelas','sekolah','foto_link','senang_ski','passion_idx',
  'mot_profil','mot_otonom_pct','mot_RAI','mot_sumber_utama','disiplin_idx','risiko_gaya_hidup_idx','risiko_label',
  'coping_idx','distres_skor','distres_label','dukungan_ortu_tipe','efikasi_podium','validitas','submitted_at'];

function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  ['PRE','POST','Ringkasan_PRE'].forEach(n => { if (!ss.getSheetByName(n)) ss.insertSheet(n); });
  const s1 = ss.getSheetByName('Sheet1'); if (s1 && ss.getSheets().length > 1 && s1.getLastRow() === 0) ss.deleteSheet(s1);
  getFolder_();
  ss.rename(ss.getName() === 'Untitled spreadsheet' || ss.getName() === 'Spreadsheet tanpa judul' ? 'Survey Hero Ski Air Ngawi' : ss.getName());
  return 'Setup OK';
}

function doGet(e) {
  if (e && e.parameter && e.parameter.action === 'dash') return dash_(e);
  if (e && e.parameter && e.parameter.id) { // cek apakah Hero ID sudah ada (untuk post-test)
    const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('PRE');
    const found = sh && sh.getLastRow() > 1 && sh.getDataRange().getValues().some(r => r.indexOf(e.parameter.id) > -1);
    return json_({ ok: true, exists: !!found });
  }
  return json_({ ok: true, msg: 'Markas Hero Ski Air Ngawi online' });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const data = JSON.parse(e.postData.contents);
    const phase = (data.phase || 'PRE').toUpperCase();
    // simpan foto ke Drive
    let fotoLink = '';
    if (data.photo_b64 && String(data.photo_b64).indexOf('base64,') > -1) {
      const parts = data.photo_b64.split('base64,');
      const mime = (parts[0].match(/data:(.*?);/) || [, 'image/jpeg'])[1];
      const blob = Utilities.newBlob(Utilities.base64Decode(parts[1]), mime,
        (data.hero_id || 'hero') + '_' + phase + '_' + (data.panggilan || '') + '.jpg');
      const file = getFolder_().createFile(blob);
      fotoLink = file.getUrl();
    }
    delete data.photo_b64;
    data.foto_link = fotoLink;

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(phase) || ss.insertSheet(phase);
    let header = sh.getLastRow() > 0 ? sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0] : [];
    const preferred = ['hero_id','submitted_at','nama','panggilan','foto_link'];
    if (header.length === 0) {
      header = preferred.concat(Object.keys(data).filter(k => preferred.indexOf(k) < 0));
      sh.getRange(1, 1, 1, header.length).setValues([header]).setFontWeight('bold').setBackground('#0f1733').setFontColor('#f6c445');
      sh.setFrozenRows(1); sh.setFrozenColumns(3);
    } else {
      const extra = Object.keys(data).filter(k => header.indexOf(k) < 0);
      if (extra.length) {
        sh.getRange(1, header.length + 1, 1, extra.length).setValues([extra]).setFontWeight('bold').setBackground('#0f1733').setFontColor('#f6c445');
        header = header.concat(extra);
      }
    }
    // satu baris per Hero ID per fase: kalau kirim ulang, timpa baris lama
    const row = header.map(h => data[h] === undefined ? '' : data[h]);
    let target = sh.getLastRow() + 1;
    if (sh.getLastRow() > 1) {
      const ids = sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues().map(r => r[0]);
      const idx = ids.indexOf(data.hero_id);
      if (idx > -1) target = idx + 2;
    }
    sh.getRange(target, 1, 1, row.length).setValues([row]);
    if (phase === 'PRE') refreshSummary_();
    return json_({ ok: true, hero_id: data.hero_id, row: target });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function refreshSummary_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const src = ss.getSheetByName('PRE');
  const dst = ss.getSheetByName('Ringkasan_PRE') || ss.insertSheet('Ringkasan_PRE');
  const v = src.getDataRange().getValues();
  if (v.length < 2) return;
  const h = v[0];
  const idx = SUMMARY_COLS.map(c => h.indexOf(c));
  const rows = v.slice(1).map(r => idx.map(i => i > -1 ? r[i] : ''));
  dst.clear(); dst.clearConditionalFormatRules();
  dst.getRange(1, 1, 1, SUMMARY_COLS.length).setValues([SUMMARY_COLS]).setFontWeight('bold').setBackground('#0f1733').setFontColor('#f6c445');
  dst.getRange(2, 1, rows.length, SUMMARY_COLS.length).setValues(rows);
  // baris rata-rata tim
  const avgRow = rows.length + 3;
  dst.getRange(avgRow, 1).setValue('RATA-RATA TIM').setFontWeight('bold');
  ['senang_ski','passion_idx','mot_otonom_pct','mot_RAI','disiplin_idx','risiko_gaya_hidup_idx','coping_idx','distres_skor','efikasi_podium'].forEach(c => {
    const col = SUMMARY_COLS.indexOf(c) + 1; const L = colLetter_(col);
    dst.getRange(avgRow, col).setFormula('=IFERROR(ROUND(AVERAGE(' + L + '2:' + L + (rows.length + 1) + '),1),"")').setFontWeight('bold');
  });
  dst.setFrozenRows(1); dst.setFrozenColumns(2);
  // warna otomatis
  const n = rows.length; const rules = [];
  const grad = (c, lowGood) => {
    const r = dst.getRange(2, SUMMARY_COLS.indexOf(c) + 1, n, 1);
    const b = SpreadsheetApp.newConditionalFormatRule().setRanges([r]);
    return lowGood ? b.setGradientMinpoint('#57bb8a').setGradientMidpointWithValue('#ffd666', SpreadsheetApp.InterpolationType.PERCENT, '50').setGradientMaxpoint('#e67c73').build()
                   : b.setGradientMinpoint('#e67c73').setGradientMidpointWithValue('#ffd666', SpreadsheetApp.InterpolationType.PERCENT, '50').setGradientMaxpoint('#57bb8a').build();
  };
  ['passion_idx','mot_otonom_pct','disiplin_idx','coping_idx'].forEach(c => rules.push(grad(c, false)));
  ['risiko_gaya_hidup_idx','distres_skor'].forEach(c => rules.push(grad(c, true)));
  const valR = dst.getRange(2, SUMMARY_COLS.indexOf('validitas') + 1, n, 1);
  rules.push(SpreadsheetApp.newConditionalFormatRule().whenTextStartsWith('Rendah').setBackground('#f4c7c3').setRanges([valR]).build());
  rules.push(SpreadsheetApp.newConditionalFormatRule().whenTextStartsWith('Cek').setBackground('#fce8b2').setRanges([valR]).build());
  const disR = dst.getRange(2, SUMMARY_COLS.indexOf('distres_label') + 1, n, 1);
  rules.push(SpreadsheetApp.newConditionalFormatRule().whenTextStartsWith('Prioritas').setBackground('#f4c7c3').setBold(true).setRanges([disR]).build());
  dst.setConditionalFormatRules(rules);
  dst.autoResizeColumns(1, SUMMARY_COLS.length);
}

/** DASHBOARD: data hanya keluar kalau PIN benar (PIN disimpan di Script Properties, tidak ada di GitHub). */
function dash_(e) {
  const cache = CacheService.getScriptCache();
  const fails = Number(cache.get('pin_fail') || 0);
  if (fails >= 10) return json_({ ok: false, error: 'Terlalu banyak percobaan. Coba lagi 10 menit lagi.' });
  const pin = PropertiesService.getScriptProperties().getProperty('DASH_PIN');
  if (!pin || String(e.parameter.pin || '') !== pin) {
    cache.put('pin_fail', String(fails + 1), 600);
    Utilities.sleep(1500);
    return json_({ ok: false, error: 'Password salah' });
  }
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const read = n => {
    const sh = ss.getSheetByName(n);
    if (!sh || sh.getLastRow() < 2) return [];
    const v = sh.getDataRange().getValues(); const h = v[0];
    return v.slice(1).filter(r => r[0]).map(r => { const o = {}; h.forEach((k, i) => o[k] = r[i] instanceof Date ? Utilities.formatDate(r[i], 'Asia/Jakarta', 'yyyy-MM-dd') : r[i]); return o; });
  };
  const pre = read('PRE'), post = read('POST');
  const photos = {};
  if (e.parameter.photos !== '0') {
    pre.concat(post).forEach(o => {
      if (!o.foto_link || photos[o.hero_id]) return;
      try {
        const id = (String(o.foto_link).match(/\/d\/([^/]+)/) || [])[1];
        const b = DriveApp.getFileById(id).getBlob();
        photos[o.hero_id] = 'data:' + b.getContentType() + ';base64,' + Utilities.base64Encode(b.getBytes());
      } catch (err) {}
    });
  }
  return json_({ ok: true, pre: pre, post: post, photos: photos, at: new Date().toISOString() });
}

/** Jalankan sekali dari editor untuk mengatur PIN dashboard. Ganti angkanya kalau mau. */
function setPin() {
  PropertiesService.getScriptProperties().setProperty('DASH_PIN', 'GANTI_PIN_INI');
  return 'PIN tersimpan';
}

function getFolder_() {
  const it = DriveApp.getFoldersByName(PHOTO_FOLDER);
  return it.hasNext() ? it.next() : DriveApp.createFolder(PHOTO_FOLDER);
}
function colLetter_(n) { let s = ''; while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/** Uji cepat dari editor: jalankan testPost() lalu cek sheet PRE. */
function testPost() {
  const r = doPost({ postData: { contents: JSON.stringify({ phase: 'PRE', hero_id: 'NGW-TEST-001', nama: 'Tes Hero', panggilan: 'Tes', passion_idx: 70, validitas: 'OK' }) } });
  Logger.log(r.getContent());
}
