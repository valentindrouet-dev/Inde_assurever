// Dépôt des images du Trophée Assurever 2026 · Google Apps Script
// À coller dans script.google.com, puis Déployer › Nouveau déploiement › Application Web
// (Exécuter en tant que : Moi · Accès : Tout le monde).

const ROOT_NAME = 'Trophée Assurever 2026 · Images voyageurs';
const ORIGIN = 'https://valentindrouet-dev.github.io';

function root_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('ROOT');
  if (id) { try { return DriveApp.getFolderById(id); } catch (e) {} }
  const f = DriveApp.createFolder(ROOT_NAME);
  props.setProperty('ROOT', f.getId());
  return f;
}

// Un dossier par voyageur, créé à son premier envoi (verrou : envois en parallèle).
function personFolder_(who) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const r = root_();
    const it = r.getFoldersByName(who);
    return it.hasNext() ? it.next() : r.createFolder(who);
  } finally { lock.releaseLock(); }
}

// À lancer une fois dans l'éditeur : crée le dossier et affiche son lien.
function setup() {
  Logger.log(root_().getUrl());
}

function doGet() {
  return out_({ ok: true });
}

function doPost(e) {
  try {
    const q = JSON.parse(e.postData.contents);
    if (!q.consent) throw new Error('Accord manquant');
    const who = String(q.name || '').replace(/[\\/:*?"<>|]/g, '').trim().slice(0, 40) || 'Anonyme';
    const fname = String(q.filename || 'fichier').replace(/[\\/]/g, '_').slice(0, 120);
    const size = Number(q.size) || 0;
    if (size <= 0 || size > 10 * 1024 * 1024 * 1024) throw new Error('Taille de fichier refusée');
    const folder = personFolder_(who);
    const meta = { name: fname, parents: [folder.getId()], description: 'Déposé par ' + who + ' · accord pour la vidéo Assurever' };
    const res = UrlFetchApp.fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable', {
      method: 'post',
      contentType: 'application/json; charset=UTF-8',
      payload: JSON.stringify(meta),
      headers: {
        Authorization: 'Bearer ' + ScriptApp.getOAuthToken(),
        'X-Upload-Content-Type': String(q.mimeType || 'application/octet-stream'),
        'X-Upload-Content-Length': String(size),
        Origin: ORIGIN
      },
      muteHttpExceptions: true
    });
    if (res.getResponseCode() !== 200) throw new Error('Drive ' + res.getResponseCode());
    const h = res.getHeaders();
    return out_({ ok: true, url: h.Location || h.location });
  } catch (err) {
    return out_({ ok: false, error: String(err.message || err) });
  }
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
// Autorisation Drive complète (DriveApp.createFile) nécessaire pour l'envoi direct.
