// Dépôt des images du Trophée Assurever 2026 · Google Apps Script
// À coller dans script.google.com, puis Déployer › Nouveau déploiement › Application Web
// (Exécuter en tant que : Moi · Accès : Tout le monde).

const ROOT_NAME = 'Trophée Assurever 2026 · Images voyageurs';
const DAYS = ['J1 Delhi-Agra', 'J2 Taj et Ranthambore', 'J3 Jaipur-Samode', 'J4 Amber', 'J5 Delhi', 'J6 Retour', 'Autre'];
const ORIGIN = 'https://valentindrouet-dev.github.io';

function root_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('ROOT');
  if (id) { try { return DriveApp.getFolderById(id); } catch (e) {} }
  const f = DriveApp.createFolder(ROOT_NAME);
  props.setProperty('ROOT', f.getId());
  return f;
}

function dayFolder_(i) {
  const r = root_();
  const it = r.getFoldersByName(DAYS[i]);
  return it.hasNext() ? it.next() : r.createFolder(DAYS[i]);
}

// À lancer une fois dans l'éditeur : crée les dossiers et affiche le lien du dossier.
function setup() {
  DAYS.forEach((_, i) => dayFolder_(i));
  Logger.log(root_().getUrl());
}

function doGet() {
  return out_({ ok: true, days: DAYS });
}

function doPost(e) {
  try {
    const q = JSON.parse(e.postData.contents);
    const i = Number(q.day);
    if (!(i >= 0 && i < DAYS.length)) throw new Error('Jour inconnu');
    if (!q.consent) throw new Error('Accord manquant');
    const who = String(q.name || '').replace(/[\\/:*?"<>|]/g, '').trim().slice(0, 40) || 'Anonyme';
    const fname = String(q.filename || 'fichier').replace(/[\\/]/g, '_').slice(0, 120);
    const size = Number(q.size) || 0;
    if (size <= 0 || size > 10 * 1024 * 1024 * 1024) throw new Error('Taille de fichier refusée');
    const folder = dayFolder_(i);
    const meta = { name: who + ' · ' + fname, parents: [folder.getId()], description: 'Déposé par ' + who + ' · accord pour la vidéo Assurever' };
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
