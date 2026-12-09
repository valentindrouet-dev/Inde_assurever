# Appli de tournage Inde · Assurever

Petite appli web installable sur iPhone (PWA), hors connexion, pour le tournage du Trophée Assurever en Inde (6-11 déc. 2026). Utilisateur unique : Valentin.

## Structure

- `data.js` : programme SITA jour par jour, plans à tourner, alertes, interviews, cartes. Modifier le contenu de base ici.
- `app.js` : logique et rendu (JS sans framework, sans build). L'état utilisateur est dans `localStorage` (clé `inde-assurever-v1`) : plans cochés (avec l'heure), plans ajoutés, horaires décalés, notes, interviews, cartes, copies SSD, rushs par jour (`rushs` : nombre de plans et Go, Sony A7S / iPhone, saisis dans Bilan).
- `style.css` : style « carnet d'aventure » (parchemin, rouge #B0141D, IM Fell English SC + Instrument Sans, polices hébergées dans `fonts/`).
- `sw.js` : service worker, cache de tous les fichiers pour le hors connexion.
- `version.js` : numéro de version affiché en bas de chaque écran.
- `docs/` : PDF consultables hors connexion (Technique › Infos).

Onglets : Jour (moments colorés selon la lumière INT/EXT JOUR/NUIT, trajets en car, train ou avion en gris (TRAJET), appui long sur un plan pour modifier son texte, cartouche de la caméra autorisée sous l'heure : champ `cam` = 'A7S', 'iPhone' ou 'A7S iPhone', d'après les règles SITA), Interviews, Montage (l'ours, défini dans `data.montage`, relié aux moments par `chapitre`), Technique (Sur place, Prépa départ, Inventaire avec checklist départ/retour, Infos), Astuces (aide-mémoire réglages, `data.astuces`), Bilan.

## Version

La version change automatiquement à chaque push sur `main` : le workflow `.github/workflows/deploy.yml` réécrit `version.js` (`v1.<numéro de run>` + date + commit) et remplace `__VERSION__` dans `sw.js`, ce qui force la mise à jour du cache sur l'iPhone. Ne pas éditer ces valeurs à la main. Pour un changement majeur, passer `v1.` à `v2.` dans le workflow.

Tout nouveau fichier servi doit être ajouté à la liste `FILES` de `sw.js` et à l'étape « Préparer le site » du workflow.

## Règles

- Ne jamais changer la clé `localStorage` ni renommer les `id` de `data.js` (jours, moments, plans, interviews, cartes) : les données cochées sur le téléphone seraient perdues.
- Interface en français, cibles tactiles de 44 px minimum.
- Tester sur un iPhone simulé (Playwright) avant de pousser.

## Page de dépôt des voyageurs (`depot/`)

Page séparée (hors appli, hors cache du service worker) où les voyageurs envoient leurs photos et vidéos en qualité d'origine dans le Google Drive de Valentin, sans compte. `depot/Code.gs` est le script Google Apps Script à déployer en application Web ; son URL va dans `depot/config.js`.
