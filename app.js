// Appli de tournage Inde · Assurever
// Données de base : data.js. Tout ce qui est fait sur le téléphone est gardé dans localStorage.
(() => {
  'use strict';
  const P = window.PROGRAMME;
  const VERSION = window.APP_VERSION || 'dev';
  const BUILD = window.APP_BUILD || '';
  const KEY = 'inde-assurever-v1';
  const ETATS = ['En caméra', 'Pleine', 'Copiée ×2', 'Formatée'];
  const ETAT_COUL = ['#2B1D10', '#B0141D', '#3F6131', '#6B5233'];
  const CATS = ['Dirigeant', 'Agence', 'Commercial', 'VIP'];

  // ---------- État ----------
  const vide = () => ({
    done: {},        // planId -> heure ISO à laquelle il a été coché
    extras: {},      // momentId -> [{id,label}] plans ajoutés
    heures: {},      // momentId -> "HHhMM" horaire décalé
    notes: {},       // jourId -> texte
    itvDone: {},     // interviewId -> heure ISO
    itvCam: {},      // interviewId -> ['A7S', 'iPhone'] caméras utilisées
    itvEdits: {},    // interviewId -> champs modifiés (ou {supprime:true})
    itvExtra: [],    // interviews ajoutées
    cartes: {},      // carteId -> index d'état
    cartesExtra: [], // cartes ajoutées
    copies: {},      // jourId -> { camera: [ssd1, ssd2] }
    planEdits: {},   // planId -> texte modifié (appui long)
    prepa: {},       // itemId de la checklist départ -> heure ISO
    prepaExtra: [],  // points ajoutés à la checklist départ
    prepaFerme: {},  // sectionId -> true si repliée
    astOuvert: {},   // astuceId -> true si dépliée
    inv: { depart: {}, retour: {} }, // objetId -> heure ISO, coché au départ / au retour
    invExtra: [],    // objets ajoutés
    invEdits: {},    // objetId -> champs modifiés (ou {supprime:true})
    invMode: 'depart',
    rushs: {},       // jourId -> { A7S: {n, go}, iPhone: {n, go} } (texte saisi)
    tab: 'jour', jour: 'j1', filtre: 'Tous', techSub: 'place', jourVue: 'liste'
  });
  let S = vide();
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { /* stockage vide */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Sauvegarde impossible sur ce téléphone'); } };
  let edit = null; // formulaire ouvert : {type, id}

  // Jour du voyage selon l'heure indienne
  const todayIndia = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
  const jourAuj = P.jours.find((j) => j.date === todayIndia);
  if (jourAuj) S.jour = jourAuj.id;
  if (!P.jours.some((j) => j.id === S.jour)) S.jour = 'j1';

  // ---------- Utilitaires ----------
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (id) => document.getElementById(id);
  const uid = () => Math.random().toString(36).slice(2, 9);
  const minutes = (h) => { const m = /^(\d{1,2})h(\d{2})$/.exec(h || ''); return m ? +m[1] * 60 + +m[2] : 0; };
  const toInput = (h) => { const m = /^(\d{1,2})h(\d{2})$/.exec(h || ''); return m ? m[1].padStart(2, '0') + ':' + m[2] : ''; };
  const fromInput = (v) => { const m = /^(\d{2}):(\d{2})$/.exec(v || ''); return m ? m[1] + 'h' + m[2] : null; };
  const hhmm = (iso) => { try { return new Date(iso).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }).replace(':', 'h'); } catch (e) { return ''; } };
  const jour = () => P.jours.find((j) => j.id === S.jour);
  const plansDe = (m) => [...m.plans, ...(S.extras[m.id] || []).map((p) => ({ ...p, ajoute: true }))]
    .map((p) => (S.planEdits[p.id] !== undefined ? { ...p, label: S.planEdits[p.id] } : p));
  // Caméra autorisée selon les règles SITA : 'A7S', 'iPhone' (rig) ou les deux
  const CAMS = { A7S: { img: 'icons/cam-a7s3.png', alt: 'Sony Alpha 7S III' }, iPhone: { img: 'icons/cam-iphone.png', alt: 'iPhone' } };
  const camsDe = (m) => (m.cam ? `<div class="cams">${m.cam.split(' ').filter((c) => CAMS[c]).map((c) => `<img src="${CAMS[c].img}" alt="${CAMS[c].alt}" width="60" height="20">`).join('')}</div>` : '');
  const lumClass = (l) => 'lum-' + (l || '').toLowerCase().replace(/\s+/g, '-');
  const heureDe = (m) => S.heures[m.id] || m.heure;
  const momentsDe = (j) => [...j.moments].sort((a, b) => minutes(heureDe(a)) - minutes(heureDe(b)));
  const compte = (j) => { let t = 0, d = 0; j.moments.forEach((m) => plansDe(m).forEach((p) => { t++; if (S.done[p.id]) d++; })); return { t, d }; };
  const interviews = () => [...P.interviews, ...S.itvExtra]
    .map((i) => ({ ...i, ...(S.itvEdits[i.id] || {}) }))
    .filter((i) => !i.supprime);
  const cartes = () => [...P.cartes, ...S.cartesExtra];
  const copiesDe = (jid) => {
    const c = S.copies[jid] || {};
    return P.cameras.map((cam) => ({ cam, v: c[cam] || [false, false] }));
  };
  const sectionsPrepa = () => [...P.prepa, { id: 'perso', titre: 'Mes ajouts', items: S.prepaExtra.map((i) => ({ ...i, ajoute: true })) }];
  const comptePrepa = () => { let t = 0, d = 0; sectionsPrepa().forEach((s) => s.items.forEach((i) => { t++; if (S.prepa[i.id]) d++; })); return { t, d }; };
  const departTexte = () => {
    const paris = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(new Date());
    const n = Math.round((Date.parse('2026-12-05') - Date.parse(paris)) / 86400000);
    if (n > 1) return `Départ samedi 5 déc. · dans ${n} jours`;
    if (n === 1) return 'Départ demain, samedi 5 déc.';
    if (n === 0) return 'Départ ce soir';
    return 'Départ passé : bon tournage';
  };
  const versionLine = () => `<p class="version">Version ${esc(VERSION)}${BUILD ? ' · ' + esc(BUILD) : ''}</p>`;

  function toast(msg, actionLabel, action) {
    const t = $('toast');
    t.innerHTML = `<span>${esc(msg)}</span>` + (actionLabel ? `<button type="button">${esc(actionLabel)}</button>` : '');
    t.hidden = false;
    if (actionLabel) t.querySelector('button').onclick = action;
    clearTimeout(toast.timer);
    if (!actionLabel) toast.timer = setTimeout(() => { t.hidden = true; }, 2600);
  }

  // ---------- En-têtes ----------
  const dayPills = () => `<div class="days" role="group" aria-label="Jours">${P.jours.map((j) =>
    `<button type="button" data-act="day" data-id="${j.id}" aria-current="${j.id === S.jour}" class="${jourAuj && jourAuj.id === j.id ? 'today' : ''}">${j.court}</button>`).join('')}</div>`;

  function header() {
    const j = jour();
    if (S.tab === 'jour') {
      const { t, d } = compte(j);
      const vue = ['agenda', 'carte'].includes(S.jourVue) ? S.jourVue : 'liste';
      return `<div class="meta"><span>${j.court} · ${esc(j.label)}</span><span>soleil ${esc(j.soleil)}</span></div>
        <h1>${esc(j.titre)}</h1>${dayPills()}
        <div class="progress"><div class="seg2" role="group" aria-label="Affichage">
          <button type="button" data-act="vue" data-id="liste" aria-pressed="${vue === 'liste'}">Liste</button>
          <button type="button" data-act="vue" data-id="agenda" aria-pressed="${vue === 'agenda'}">Agenda</button>
          <button type="button" data-act="vue" data-id="carte" aria-pressed="${vue === 'carte'}">Carte</button></div>
          <div class="bar"><i style="width:${t ? Math.round(d / t * 100) : 0}%"></i></div>${d} / ${t} plans</div>`;
    }
    if (S.tab === 'interviews') {
      const all = interviews();
      const n = all.filter((i) => S.itvDone[i.id]).length;
      return `<div class="meta"><span>${n} faite${n > 1 ? 's' : ''} sur ${all.length}</span></div><h1>Interviews</h1>
        <div class="chips">${['Tous', ...CATS].map((c) => `<button type="button" data-act="filtre" data-id="${c}" aria-pressed="${S.filtre === c}">${c}</button>`).join('')}</div>`;
    }
    if (S.tab === 'astuces') return `<div class="meta"><span>L'essentiel du tournage</span></div><h1>Astuces</h1>`;
    if (S.tab === 'montage') {
      const { blocs, duree } = montageData();
      const t = blocs.reduce((n, b) => n + b.total, 0), d = blocs.reduce((n, b) => n + b.faits, 0);
      return `<div class="meta"><span>Ours · ${fmtTc(duree)} prévues · ${blocs.length} blocs</span></div><h1>Montage</h1>
        <div class="progress"><div class="bar"><i style="width:${t ? Math.round(d / t * 100) : 0}%"></i></div>${d} / ${t} tournés</div>`;
    }
    if (S.tab === 'technique') {
      const sub = ['prepa', 'infos', 'inventaire'].includes(S.techSub) ? S.techSub : 'place';
      const seg = `<div class="seg seg4" role="group" aria-label="Partie">
        <button type="button" data-act="sub" data-id="place" aria-pressed="${sub === 'place'}">Sur place</button>
        <button type="button" data-act="sub" data-id="prepa" aria-pressed="${sub === 'prepa'}">Prépa départ</button>
        <button type="button" data-act="sub" data-id="inventaire" aria-pressed="${sub === 'inventaire'}">Inventaire</button>
        <button type="button" data-act="sub" data-id="infos" aria-pressed="${sub === 'infos'}">Infos</button></div>`;
      if (sub === 'infos') return `<div class="meta"><span>Vols, contacts, règles de tournage</span></div><h1>Technique</h1>${seg}`;
      if (sub === 'inventaire') {
        const mode = S.invMode === 'retour' ? 'retour' : 'depart';
        const items = inventaire();
        const n = items.filter((i) => S.inv[mode][i.id]).length;
        const pieces = items.reduce((t, i) => t + (+i.qte || 1), 0);
        return `<div class="meta"><span>${items.length} lignes · ${pieces} pièces</span></div><h1>Technique</h1>${seg}
          <div class="progress"><div class="seg2" role="group" aria-label="Checklist">
            <button type="button" data-act="invmode" data-id="depart" aria-pressed="${mode === 'depart'}">Départ</button>
            <button type="button" data-act="invmode" data-id="retour" aria-pressed="${mode === 'retour'}">Retour</button></div>
            <div class="bar"><i style="width:${items.length ? Math.round(n / items.length * 100) : 0}%"></i></div>${n} / ${items.length}</div>`;
      }
      if (S.techSub === 'prepa') {
        const { t, d } = comptePrepa();
        return `<div class="meta"><span>${esc(departTexte())}</span></div><h1>Technique</h1>${seg}
          <div class="progress"><div class="bar"><i style="width:${t ? Math.round(d / t * 100) : 0}%"></i></div>${d} / ${t} faits</div>`;
      }
      return `<div class="meta"><span>${j.court} · ${esc(j.label)}</span></div><h1>Technique</h1>${seg}${dayPills()}`;
    }
    return `<div class="meta"><span>${j.court} · ${esc(j.label)}</span></div><h1>Bilan du jour</h1>${dayPills()}`;
  }

  // ---------- Vue Jour ----------
  // Heure actuelle en Inde et à Paris
  const heureLieu = (tz) => new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: tz }).replace(':', 'h');
  const clockText = () => `<b>Inde ${heureLieu('Asia/Kolkata')}</b><span>Paris ${heureLieu('Europe/Paris')}</span>`;
  const minutesInde = () => { const [h, m] = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' }).split(':'); return +h * 60 + +m; };

  // Vue agenda façon Google Agenda : un bloc par moment, de son heure à celle du suivant
  function vueAgenda() {
    const j = jour();
    const ms = momentsDe(j);
    const PX = 64; // pixels par heure
    const blocs = ms.map((m, i) => {
      const deb = minutes(heureDe(m));
      const decalage = deb - minutes(m.heure); // un horaire décalé décale aussi la fin
      const suiv = ms[i + 1] ? minutes(heureDe(ms[i + 1])) : deb + 90;
      const fin = m.fin ? minutes(m.fin) + decalage : Math.min(suiv, deb + 120);
      return { m, deb, fin: Math.max(deb + 5, fin) };
    });
    const h0 = Math.floor(Math.min(...blocs.map((b) => b.deb)) / 60);
    const h1 = Math.ceil(Math.max(...blocs.map((b) => b.fin)) / 60);
    const y = (min) => ((min - h0 * 60) / 60) * PX;
    const fmt = (min) => `${String(Math.floor(min / 60) % 24).padStart(2, '0')}h${String(min % 60).padStart(2, '0')}`;
    const lignes = [];
    for (let h = h0; h <= h1; h++) lignes.push(`<div class="ag-h" style="top:${y(h * 60)}px"><span>${String(h % 24).padStart(2, '0')}h</span></div>`);
    let basPrec = -Infinity;
    const cases = blocs.map(({ m, deb, fin }) => {
      const pl = plansDe(m), n = pl.filter((p) => S.done[p.id]).length;
      const top = Math.max(y(deb) + 1, basPrec + 2); // un bloc très court ne chevauche pas le suivant
      const haut = Math.max(26, y(fin) - top - 2);
      basPrec = top + haut;
      const court = haut < 46;
      return `<a href="#m-${m.id}" role="button" class="ag-b ${lumClass(m.lum)}${court ? ' court' : ''}" style="top:${top}px;height:${haut}px" data-act="goto" data-id="${m.id}">
        <span class="ag-t">${esc(m.titre)}</span>
        <span class="ag-s">${fmt(deb)} – ${fmt(fin)}${pl.length ? ` · ${n}/${pl.length} plans` : ''}${m.lum ? ` · ${esc(m.lum)}` : ''}</span>
        ${haut >= 110 && m.alerte ? `<span class="ag-a">${esc(m.alerte)}</span>` : ''}</a>`;
    }).join('');
    const maintenant = jourAuj && jourAuj.id === j.id ? minutesInde() : null;
    const ligneNow = maintenant !== null && maintenant >= h0 * 60 && maintenant <= h1 * 60 ? `<div class="ag-now" style="top:${y(maintenant)}px" aria-label="Maintenant"></div>` : '';
    return `<div class="agenda" style="margin-top:16px;height:${(h1 - h0) * PX + 12}px">${lignes.join('')}${cases}${ligneNow}</div>` + versionLine();
  }

  // ---------- Carte : la zone du voyage, trajets du jour en rouge ----------
  const MODES = { route: 'Route', train: 'Train', avion: 'Avion', jeep: 'Jeeps' };
  function vueCarte() {
    const j = jour();
    const C = P.carte || { lieux: [], trajets: {} };
    const W = 360, H = 360, LAT1 = 29.15, LON0 = 74.95, K = 109, CO = 0.89;
    const xy = (lat, lon) => [(lon - LON0) * CO * K, (LAT1 - lat) * K];
    const pt = {};
    C.lieux.forEach((l) => { const [x, y] = xy(l.lat, l.lon); pt[l.id] = { x, y, l }; });
    pt.paris = { x: 118, y: 10 };
    const r1 = (n) => Math.round(n * 10) / 10;
    const ligne = (pts) => 'M' + pts.map(([la, lo]) => xy(la, lo).map(r1).join(' ')).join(' L');
    // Fonds : rivières, collines, forêt, rose des vents, échelle
    const deco = `
      <path d="${ligne([[29.15, 77.18], [28.75, 77.24], [28.45, 77.32], [28.1, 77.45], [27.75, 77.62], [27.45, 77.72], [27.2, 77.98], [27.05, 78.35], [26.85, 78.75]])}" class="cr-riv"/>
      <path d="${ligne([[25.85, 76.05], [25.97, 76.55], [26.25, 77.2], [26.55, 77.85], [26.7, 78.4], [26.78, 78.75]])}" class="cr-riv"/>
      <text x="${r1(xy(28.0, 77.55)[0])}" y="${r1(xy(28.0, 77.55)[1])}" class="cr-it">Yamuna</text>
      <text x="${r1(xy(26.42, 77.62)[0])}" y="${r1(xy(26.42, 77.62)[1])}" class="cr-it">Chambal</text>
      ${[[27.75, 76.45], [27.55, 76.2], [27.95, 76.7], [27.7, 76.05], [28.1, 76.9]].map(([la, lo]) => { const [x, y] = xy(la, lo); return `<path d="M${r1(x - 7)} ${r1(y + 4)} L${r1(x)} ${r1(y - 4)} L${r1(x + 7)} ${r1(y + 4)}" class="cr-hill"/>`; }).join('')}
      <text x="${r1(xy(27.42, 75.88)[0])}" y="${r1(xy(27.42, 75.88)[1])}" class="cr-it">Aravalli</text>
      ${[[26.12, 76.18], [25.98, 76.22], [26.1, 76.02], [25.95, 76.05]].map(([la, lo]) => { const [x, y] = xy(la, lo); return `<circle cx="${r1(x)}" cy="${r1(y)}" r="4" class="cr-tree"/>`; }).join('')}
      <text x="10" y="300" class="cr-it">Désert du Thar ←</text>
      <g transform="translate(334 40)"><circle r="16" class="cr-rose"/><path d="M0 -14 L4 0 L0 4 L-4 0 Z" class="cr-n"/><text y="-19" class="cr-nl">N</text></g>
      <g transform="translate(250 348)"><path d="M0 0 H98 M0 -4 V4 M49 -3 V3 M98 -4 V4" class="cr-scale"/><text x="49" y="-7" class="cr-sc">100 km</text></g>`;
    const tracer = (t, actif) => {
      const a = pt[t.de], b = pt[t.a];
      if (!a || !b) return '';
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, dx = b.x - a.x, dy = b.y - a.y;
      const f = t.mode === 'avion' ? 0.22 : 0.1;
      const d = `M${r1(a.x)} ${r1(a.y)} Q${r1(mx - dy * f)} ${r1(my + dx * f)} ${r1(b.x)} ${r1(b.y)}`;
      const c = actif ? 'on' : 'off';
      if (t.mode === 'train') return `<path d="${d}" class="cr-t ${c} train"/><path d="${d}" class="cr-t ${c} rail"/>`;
      return `<path d="${d}" class="cr-t ${c} ${t.mode}"/>`;
    };
    const tous = Object.entries(C.trajets || {});
    const duJour = (C.trajets && C.trajets[j.id]) || [];
    const traits = tous.filter(([id]) => id !== j.id).flatMap(([, ts]) => ts.map((t) => tracer(t, false))).join('')
      + duJour.map((t) => tracer(t, true)).join('');
    const actifs = new Set(duJour.flatMap((t) => [t.de, t.a]));
    if (!duJour.length && j.id === 'j5') actifs.add('delhi');
    const POS = { n: [0, -9, 'middle'], s: [0, 17, 'middle'], e: [8, 4, 'start'], o: [-8, 4, 'end'], ne: [6, -6, 'start'], no: [-6, -6, 'end'], se: [6, 14, 'start'], so: [-6, 14, 'end'] };
    const points = C.lieux.map((l) => {
      const p = pt[l.id], [ox, oy, an] = POS[l.pos] || POS.e, on = actifs.has(l.id);
      return `<circle cx="${r1(p.x)}" cy="${r1(p.y)}" r="${on ? 5 : 3.5}" class="cr-p${on ? ' on' : ''}"/>
        <text x="${r1(p.x + ox)}" y="${r1(p.y + oy)}" text-anchor="${an}" class="cr-l${on ? ' on' : ''}">${esc(l.nom)}</text>`;
    }).join('');
    const paris = duJour.some((t) => t.a === 'paris') ? `<text x="112" y="16" text-anchor="end" class="cr-l on">Paris</text>` : '';
    const svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Carte du voyage, trajets du ${esc(j.label)} en rouge">
      <rect x="1" y="1" width="${W - 2}" height="${H - 2}" class="cr-cadre"/>${deco}${traits}${points}${paris}</svg>`;
    const vus = new Set();
    const rows = duJour.filter((t) => !vus.has(t.moment) && vus.add(t.moment)).map((t) => {
      const m = momentsDe(j).find((x) => x.id === t.moment);
      if (!m) return '';
      const modes = [...new Set(duJour.filter((u) => u.moment === t.moment).map((u) => MODES[u.mode] || u.mode))].join(' + ');
      return `<a href="#m-${m.id}" role="button" class="tj" data-act="goto" data-id="${m.id}">
        <span class="tj-h">${esc(heureDe(m))}</span>
        <span class="tj-b"><span class="tj-m">${esc(modes)}</span><span class="tj-t">${esc(m.titre)}</span>${m.sous ? `<span class="tj-s">${esc(m.sous)}</span>` : ''}</span></a>`;
    }).join('');
    const legende = `<div class="cr-leg"><span><i class="lg route"></i>Route</span><span><i class="lg train"></i>Train</span><span><i class="lg jeep"></i>Jeeps</span><span><i class="lg avion"></i>Avion</span><span><i class="lg off"></i>Autres jours</span></div>`;
    return `<div class="carte">${svg}</div>${legende}
      <h2>Trajets du jour</h2>${rows || '<p class="sub">Pas de long trajet : visites dans Old Delhi et New Delhi en cyclo-pousse et en autocar.</p>'}` + versionLine();
  }

  function vueJour() {
    if (S.jourVue === 'agenda') return vueAgenda();
    if (S.jourVue === 'carte') return vueCarte();
    const j = jour();
    const html = momentsDe(j).map((m) => {
      const h = heureDe(m);
      const decale = S.heures[m.id] && S.heures[m.id] !== m.heure;
      const timeCell = edit && edit.type === 'time' && edit.id === m.id
        ? `<div></div>`
        : `<button type="button" class="time" data-act="edit-time" data-id="${m.id}" aria-label="Décaler l'horaire">${esc(h)}${decale ? `<small>${esc(m.heure)}</small>` : ''}</button>`;
      const timeForm = edit && edit.type === 'time' && edit.id === m.id ? `
        <form class="form" data-form="time" data-id="${m.id}">
          <label class="f">Nouvel horaire<input type="time" name="h" value="${toInput(h)}" required></label>
          <div class="row"><button type="button" class="cancel" data-act="cancel">Annuler</button>${decale ? `<button type="button" class="cancel" data-act="reset-time" data-id="${m.id}">Horaire SITA</button>` : ''}<button class="ok">OK</button></div>
        </form>` : '';
      const plans = plansDe(m).map((p) => {
        const on = !!S.done[p.id];
        if (edit && edit.type === 'editplan' && edit.id === p.id) {
          const modifie = !p.ajoute && S.planEdits[p.id] !== undefined;
          return `<form class="form" data-form="editplan" data-id="${p.id}" data-m="${m.id}">
            <label class="f">Texte du plan<input type="text" name="label" value="${esc(p.label)}" required autocomplete="off"></label>
            <div class="row"><button type="button" class="cancel" data-act="cancel">Annuler</button>${modifie ? `<button type="button" class="cancel" data-act="reset-plan" data-id="${p.id}">Texte d'origine</button>` : ''}<button class="ok">OK</button></div></form>`;
        }
        return `<div class="plan"><button type="button" class="check" data-act="plan" data-long="plan" data-id="${p.id}" aria-pressed="${on}">
            <span class="dot">${on ? '✓' : ''}</span><span class="lbl">${esc(p.label)}</span>${on ? `<span class="when">${hhmm(S.done[p.id])}</span>` : ''}</button>
            ${p.ajoute ? `<button type="button" class="del" data-act="del-plan" data-m="${m.id}" data-id="${p.id}" aria-label="Supprimer ce plan">×</button>` : ''}</div>`;
      }).join('');
      const addForm = edit && edit.type === 'plan' && edit.id === m.id ? `
        <form class="form" data-form="plan" data-id="${m.id}">
          <input type="text" name="label" placeholder="Plan ou note à ajouter" required autocomplete="off">
          <div class="row"><button type="button" class="cancel" data-act="cancel">Annuler</button><button class="ok">Ajouter</button></div>
        </form>` : `<button type="button" class="ghost small" style="margin-top:8px" data-act="add-plan" data-id="${m.id}">+ plan</button>`;
      const lum = m.lum || '';
      const camsHtml = camsDe(m);
      return `<section class="moment ${lumClass(lum)}" id="m-${m.id}"><div class="tcol">${timeCell}${camsHtml}</div><div>
          <div class="mt">${esc(m.titre)}</div><div class="ms">${esc(m.sous || '')}</div>
          <div class="tags">${lum ? `<span class="lumtag">${esc(lum)}</span>` : ''}${m.chapitre ? `<span class="chap">${esc(m.chapitre)}</span>` : ''}</div>
          ${timeForm}
          ${m.alerte ? `<div class="alert">${esc(m.alerte)}</div>` : ''}
          ${m.note ? `<div class="note">${esc(m.note)}</div>` : ''}
          ${plans}${addForm}</div></section>`;
    }).join('');
    return html + `<h2>Notes du jour</h2>
      <textarea id="notes" data-jour="${j.id}" placeholder="Lumière, imprévus, idées de montage…">${esc(S.notes[j.id] || '')}</textarea>` + versionLine();
  }

  // ---------- Vue Interviews ----------
  function formPersonne(i) {
    return `<form class="form" data-form="itv" data-id="${i ? i.id : ''}">
      <label class="f">Nom<input type="text" name="nom" value="${esc(i && i.nom !== '[NOM]' ? i.nom : '')}" required autocomplete="off"></label>
      <label class="f">Fonction<input type="text" name="role" value="${esc(i ? i.role : '')}" autocomplete="off"></label>
      <div class="row">
        <label class="f" style="flex:1">Profil<select name="cat">${CATS.map((c) => `<option${i && i.cat === c ? ' selected' : ''}>${c}</option>`).join('')}</select></label>
        <label class="f" style="flex:1">Jour<select name="jour">${P.jours.map((j) => `<option value="${j.id}"${(i ? i.jour : S.jour) === j.id ? ' selected' : ''}>${j.court} · ${esc(j.label)}</option>`).join('')}</select></label>
      </div>
      <label class="f">Où<input type="text" name="ou" value="${esc(i ? i.ou : '')}" autocomplete="off"></label>
      <div class="row">${i ? `<button type="button" class="cancel" data-act="del-itv" data-id="${i.id}">Supprimer</button>` : ''}<button type="button" class="cancel" data-act="cancel">Annuler</button><button class="ok">OK</button></div>
    </form>`;
  }
  function vueInterviews() {
    const list = interviews().filter((i) => S.filtre === 'Tous' || i.cat === S.filtre);
    const rows = list.map((i) => {
      if (edit && edit.type === 'itv' && edit.id === i.id) return `<div style="padding:8px 0">${formPersonne(i)}</div>`;
      const on = !!S.itvDone[i.id];
      const j = P.jours.find((x) => x.id === i.jour);
      return `<div class="person">
        <button type="button" class="round" data-act="itv" data-id="${i.id}" aria-pressed="${on}" aria-label="Interview faite">${on ? '✓' : ''}</button>
        <div class="pinfo">
          <div class="pname"><span>${esc(i.nom)}</span></div>
          <div class="prole">${esc(i.role || '')}</div>
          <div class="pwhere">${esc(i.ou || '')}${j ? ' · ' + j.court + ' ' + esc(j.label) : ''}${on ? ' · faite à ' + hhmm(S.itvDone[i.id]) : ''}</div>
          <button type="button" class="link" data-act="edit-itv" data-id="${i.id}">Modifier</button>
        </div>
        <div class="pside"><span class="tag">${esc(i.cat)}</span>
          <div class="camchoix" role="group" aria-label="Caméra utilisée">${Object.keys(CAMS).map((c) => { const sel = (S.itvCam[i.id] || []).includes(c); return `<button type="button" data-act="itvcam" data-id="${i.id}" data-cam="${c}" aria-pressed="${sel}" aria-label="${CAMS[c].alt}"><img src="${CAMS[c].img}" alt="" width="60" height="20"></button>`; }).join('')}</div>
        </div></div>`;
    }).join('') || '<p class="hint">Personne dans ce profil.</p>';
    const add = edit && edit.type === 'itv' && edit.id === '' ? formPersonne(null) : `<button type="button" class="ghost" data-act="add-itv">+ Ajouter une personne</button>`;
    return rows + add + versionLine();
  }

  // ---------- Vue Technique ----------
  function vuePrepa() {
    const secs = sectionsPrepa().map((s) => {
      const n = s.items.filter((i) => S.prepa[i.id]).length;
      if (s.id === 'perso' && !s.items.length && !(edit && edit.type === 'prepa')) return '';
      const ouvert = S.prepaFerme[s.id] === undefined ? n < s.items.length : !S.prepaFerme[s.id];
      const items = s.items.map((i) => {
        const on = !!S.prepa[i.id];
        return `<div class="plan"><button type="button" class="check" data-act="prepa" data-id="${i.id}" aria-pressed="${on}">
          <span class="dot">${on ? '✓' : ''}</span><span class="lbl">${esc(i.label)}</span></button>
          ${i.ajoute ? `<button type="button" class="del" data-act="del-prepa" data-id="${i.id}" aria-label="Supprimer ce point">×</button>` : ''}</div>`;
      }).join('');
      return `<details class="sec" data-sec="${s.id}"${ouvert ? ' open' : ''}>
        <summary><span>${esc(s.titre)}</span><span class="cnt${n === s.items.length && n ? ' done' : ''}">${n}/${s.items.length}</span></summary>${items}</details>`;
    }).join('');
    const add = edit && edit.type === 'prepa' ? `
      <form class="form" data-form="prepa"><input type="text" name="label" placeholder="Point à ajouter" required autocomplete="off">
      <div class="row"><button type="button" class="cancel" data-act="cancel">Annuler</button><button class="ok">Ajouter</button></div></form>`
      : `<button type="button" class="ghost" data-act="add-prepa">+ Ajouter un point</button>`;
    return `${secs}${add}` + versionLine();
  }

  // ---------- Inventaire ----------
  const inventaire = () => [...P.inventaire, ...S.invExtra.map((i) => ({ ...i, ajoute: true }))]
    .map((i) => ({ ...i, ...(S.invEdits[i.id] || {}) }))
    .filter((i) => !i.supprime);
  const categoriesInv = () => {
    const extra = [...new Set(inventaire().map((i) => i.cat))].filter((c) => !P.categoriesInventaire.includes(c)).sort((a, b) => a.localeCompare(b, 'fr'));
    return [...P.categoriesInventaire, ...extra];
  };
  function formObjet(i) {
    const cats = categoriesInv();
    return `<form class="form" data-form="inv" data-id="${i ? i.id : ''}">
      <label class="f">Objet<input type="text" name="nom" value="${esc(i ? i.nom : '')}" required autocomplete="off"></label>
      <div class="row">
        <label class="f" style="flex:0 0 84px">Quantité<input type="number" name="qte" min="1" max="999" inputmode="numeric" value="${esc(i ? i.qte : 1)}" required></label>
        <label class="f" style="flex:1">Catégorie<select name="cat">${cats.map((c) => `<option${i && i.cat === c ? ' selected' : ''}>${esc(c)}</option>`).join('')}<option value="__new">Nouvelle catégorie…</option></select></label>
      </div>
      <label class="f" data-newcat hidden>Nom de la catégorie<input type="text" name="newcat" autocomplete="off"></label>
      <div class="row">${i ? `<button type="button" class="cancel" data-act="del-inv" data-id="${i.id}">Supprimer</button>` : ''}<button type="button" class="cancel" data-act="cancel">Annuler</button><button class="ok">OK</button></div>
    </form>`;
  }
  function vueInventaire() {
    const mode = S.invMode === 'retour' ? 'retour' : 'depart';
    const coche = S.inv[mode];
    const items = inventaire();
    const secs = categoriesInv().map((c) => {
      const list = items.filter((i) => i.cat === c);
      if (!list.length) return '';
      const n = list.filter((i) => coche[i.id]).length;
      const rows = list.map((i) => {
        if (edit && edit.type === 'inv' && edit.id === i.id) return formObjet(i);
        const on = !!coche[i.id];
        const autre = mode === 'retour' && !S.inv.depart[i.id] ? '<span class="when wrap">pas coché au départ</span>' : '';
        return `<div class="plan"><button type="button" class="check" data-act="inv" data-long="inv" data-id="${i.id}" aria-pressed="${on}">
          <span class="dot">${on ? '✓' : ''}</span><span class="qte">${esc(i.qte)}×</span><span class="lbl">${esc(i.nom)}</span>${on ? `<span class="when">${hhmm(coche[i.id])}</span>` : autre}</button></div>`;
      }).join('');
      return `<section class="invcat"><div class="invh"><span>${esc(c)}</span><span class="cnt${n === list.length ? ' done' : ''}">${n}/${list.length}</span></div>${rows}</section>`;
    }).join('');
    const add = edit && edit.type === 'inv' && edit.id === '' ? formObjet(null) : `<button type="button" class="ghost" data-act="add-inv">+ Ajouter un objet</button>`;
    const manque = mode === 'retour' ? items.filter((i) => S.inv.depart[i.id] && !S.inv.retour[i.id]) : [];
    const alerte = manque.length ? `<div class="warn" style="margin-top:12px">Parti mais pas encore coché au retour : ${manque.map((i) => esc(i.nom)).join(', ')}.</div>` : '';
    return `${alerte}${secs}${add}
      <button type="button" class="secondary" data-act="reset-inv">Tout décocher (${mode === 'depart' ? 'départ' : 'retour'})</button>` + versionLine();
  }

  // ---------- Astuces ----------
  function vueAstuces() {
    return P.astuces.map((a) => `<details class="sec ast" data-ast="${a.id}"${S.astOuvert[a.id] ? ' open' : ''}>
      <summary><span>${esc(a.titre)}</span></summary><ul class="rules">${a.items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></details>`).join('') + versionLine();
  }

  function vueInfos() {
    const I = P.infos;
    const docs = I.documents.map((d) => `<a class="doc" href="${esc(d.fichier)}" target="_blank" rel="noopener">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h7M9 17h7"/></svg>
      <span><b>${esc(d.titre)}</b><small>${esc(d.detail)}</small></span></a>`).join('');
    const vols = I.vols.map((v) => `<div class="item"><div class="s">${esc(v.sens)}</div><div class="t">${esc(v.vol)} · ${esc(v.trajet)}</div></div>`).join('');
    const contacts = I.contacts.map((c) => `<div class="item"><div class="t">${esc(c.titre)}</div>${c.lignes.map((l) => `<div class="s">${esc(l)}</div>`).join('')}</div>`).join('');
    const liste = (arr) => `<ul class="rules">${arr.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>`;
    return `<h2>Documents</h2>${docs}
      <h2>Vols</h2>${vols}
      <h2>Règles de tournage</h2>${liste(I.regles)}
      <h2>Formalités</h2>${liste(I.formalites)}
      <h2>Adresses</h2>${contacts}` + versionLine();
  }

  function vueTechnique() {
    if (S.techSub === 'prepa') return vuePrepa();
    if (S.techSub === 'infos') return vueInfos();
    if (S.techSub === 'inventaire') return vueInventaire();
    const j = jour();
    const cards = cartes().map((c) => {
      const s = S.cartes[c.id] || 0;
      return `<button type="button" class="card" data-act="carte" data-id="${c.id}">
        <span class="l1"><b>${esc(c.nom)}</b><span class="st" style="color:${ETAT_COUL[s]}">${ETATS[s]}</span></span>
        <span class="steps">${ETATS.map((_, k) => `<i class="${k <= s ? 'on' : ''}"></i>`).join('')}</span></button>`;
    }).join('');
    const addCard = edit && edit.type === 'carte' ? `
      <form class="form" data-form="carte"><input type="text" name="nom" placeholder="Ex. A7S-A · carte 3" required autocomplete="off">
      <div class="row"><button type="button" class="cancel" data-act="cancel">Annuler</button><button class="ok">Ajouter</button></div></form>`
      : `<button type="button" class="ghost" data-act="add-carte">+ Ajouter une carte</button>`;
    const grid = copiesDe(j.id).map(({ cam, v }) => `<span class="cam">${esc(cam)}</span>` +
      v.map((on, k) => `<button type="button" class="sq" data-act="copie" data-cam="${esc(cam)}" data-k="${k}" aria-pressed="${on}" aria-label="${esc(cam)} sur ${esc(P.ssd[k])}">${on ? '✓' : ''}</button>`).join('')).join('');
    return `<h2>Cartes mémoire</h2>
      <div class="legend">${ETATS.map((e) => `<span>${e}</span>`).join('')}</div>${cards}${addCard}
      <h2>Copies du soir · ${j.court}</h2>
      <div class="grid3"><span></span>${P.ssd.map((s) => `<span class="h">${esc(s)}</span>`).join('')}${grid}</div>` + versionLine();
  }

  // ---------- Vue Montage (l'ours) ----------
  const fmtTc = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  function montageData() {
    const tous = [];
    P.jours.forEach((j) => momentsDe(j).forEach((m) => plansDe(m).forEach((p) => tous.push({ j, m, p, on: !!S.done[p.id] }))));
    const itv = interviews();
    let t = 0;
    const blocs = P.montage.map((b) => {
      const plans = tous.filter((x) => (b.chapitres || []).includes(x.m.chapitre));
      const its = itv.filter((i) => (b.interviews || []).includes(i.cat));
      const debut = t; t += b.duree;
      const total = plans.length + its.length;
      const faits = plans.filter((x) => x.on).length + its.filter((i) => S.itvDone[i.id]).length;
      return { ...b, plans, its, debut, fin: t, total, faits };
    });
    return { blocs, duree: t, tous, autresItv: itv.filter((i) => i.cat !== 'Dirigeant') };
  }
  function vueMontage() {
    const { blocs, duree, tous, autresItv } = montageData();
    const nTournes = tous.filter((x) => x.on).length;
    const strip = `<div class="strip" role="img" aria-label="Ours du montage, ${fmtTc(duree)}">${blocs.map((b) => {
      const pct = b.total ? b.faits / b.total : (b.pepites ? Math.min(1, nTournes / Math.max(1, tous.length)) : 0);
      return `<a href="#ours-${b.id}" class="seg-ours${b.fort ? ' fort' : ''}" style="flex:${b.duree}" title="${esc(b.titre)}"><i style="height:${Math.round(pct * 100)}%"></i></a>`;
    }).join('')}</div>
      <div class="strip-axis"><span>0:00</span><span>${fmtTc(Math.round(duree / 2))}</span><span>${fmtTc(duree)}</span></div>`;
    const cards = blocs.map((b) => {
      const lignes = b.plans.map(({ j, m, p, on }) => `<li class="${on ? 'on' : ''}"><span class="mk">${on ? '✓' : ''}</span><span class="pl">${esc(p.label)}</span><span class="wh">${j.court} ${esc(heureDe(m))}</span></li>`).join('');
      const itvs = b.its.map((i) => { const on = !!S.itvDone[i.id]; return `<li class="${on ? 'on' : ''}"><span class="mk">${on ? '✓' : ''}</span><span class="pl">Interview · ${esc(i.nom)}, ${esc(i.role || i.cat)}</span><span class="wh">${(P.jours.find((x) => x.id === i.jour) || {}).court || ''}</span></li>`; }).join('');
      const pep = '';
      return `<section class="ours${b.fort ? ' fort' : ''}" id="ours-${b.id}">
        <div class="ours-h"><span class="ours-t">${esc(b.titre)}</span><span class="ours-d">${b.duree} s</span></div>
        <div class="ours-m">${fmtTc(b.debut)} → ${fmtTc(b.fin)}${b.total ? ` · ${b.faits}/${b.total} tournés` : ''}</div>
        ${b.desc ? `<p class="sub" style="margin:6px 0 0">${esc(b.desc)}</p>` : ''}${pep}
        ${lignes || itvs ? `<ul class="ours-l">${itvs}${lignes}</ul>` : ''}</section>`;
    }).join('');
    const autres = autresItv.map((i) => { const on = !!S.itvDone[i.id]; return `<li class="${on ? 'on' : ''}"><span class="mk">${on ? '✓' : ''}</span><span class="pl">${esc(i.nom)} · ${esc(i.cat)}</span><span class="wh">${(P.jours.find((x) => x.id === i.jour) || {}).court || ''}</span></li>`; }).join('');
    return strip + cards +
      `<section class="ours"><div class="ours-h"><span class="ours-t">Interviews à répartir</span></div><ul class="ours-l">${autres}</ul></section>` + versionLine();
  }

  // ---------- Rushs : nombre de plans et Go par jour et par caméra ----------
  const RUSH_CAMS = [{ k: 'A7S', nom: 'Sony A7S III', court: 'Sony' }, { k: 'iPhone', nom: 'iPhone', court: 'iPhone' }];
  const num = (v) => { const x = parseFloat(String(v ?? '').replace(',', '.').replace(/\s/g, '')); return isFinite(x) && x > 0 ? x : 0; };
  const fmt = (x) => x.toLocaleString('fr-FR', { maximumFractionDigits: 1 });
  const rushDe = (jid, cam) => ((S.rushs[jid] || {})[cam] || {});
  const rushJour = (jid) => {
    const r = {}; let n = 0, go = 0;
    RUSH_CAMS.forEach(({ k }) => { const x = rushDe(jid, k); r[k] = { n: num(x.n), go: num(x.go) }; n += r[k].n; go += r[k].go; });
    return { ...r, n, go, saisi: n > 0 || go > 0 };
  };
  function rushTotaux() {
    const t = { n: 0, go: 0, jours: 0 };
    RUSH_CAMS.forEach(({ k }) => { t[k] = { n: 0, go: 0 }; });
    P.jours.forEach((j) => {
      const r = rushJour(j.id);
      if (r.saisi) t.jours++;
      RUSH_CAMS.forEach(({ k }) => { t[k].n += r[k].n; t[k].go += r[k].go; });
      t.n += r.n; t.go += r.go;
    });
    return t;
  }
  const cell = (n, go) => (n || go ? `<b>${fmt(n)}</b><span>${fmt(go)} Go</span>` : '<span class="vide">·</span>');
  function bilanVoyage() {
    const t = rushTotaux();
    const lignes = P.jours.map((j) => {
      const r = rushJour(j.id);
      return `<div class="rj${j.id === S.jour ? ' cur' : ''}">${esc(j.court)}</div>` +
        RUSH_CAMS.map(({ k }) => `<div>${cell(r[k].n, r[k].go)}</div>`).join('') + `<div class="tot">${cell(r.n, r.go)}</div>`;
    }).join('');
    const pct = (x) => (t.go ? Math.round((x / t.go) * 100) + ' %' : '–');
    const [totV, totU] = t.go >= 1000 ? [fmt(t.go / 1000), 'To'] : [fmt(t.go), 'Go'];
    return `<div class="stats">
        <div class="stat"><b>${fmt(t.n)}</b><span>plans au total</span></div>
        <div class="stat"><b>${totV}</b><span>${totU} de rushs</span></div>
        <div class="stat"><b>${t.jours ? fmt(t.go / t.jours) : '0'}</b><span>Go par jour (moy.)</span></div></div>
      <div class="rtab">
        <div class="h">Jour</div>${RUSH_CAMS.map(({ court }) => `<div class="h">${court}</div>`).join('')}<div class="h">Total</div>
        ${lignes}
        <div class="rj tot">Voyage</div>${RUSH_CAMS.map(({ k }) => `<div class="tot">${cell(t[k].n, t[k].go)}</div>`).join('')}<div class="tot">${cell(t.n, t.go)}</div>
        <div class="pct">Part</div>${RUSH_CAMS.map(({ k }) => `<div class="pct">${pct(t[k].go)}</div>`).join('')}<div class="pct"></div>
      </div>
      <p class="rnote">Par case : nombre de plans, puis gigas.</p>`;
  }
  function saisieRushs(j) {
    return `<div class="rsaisie">
      <span></span><span class="h">Plans</span><span class="h">Go</span>
      ${RUSH_CAMS.map(({ k, nom }) => { const x = rushDe(j.id, k); return `<span class="cam">${nom}</span>
        <input type="text" inputmode="numeric" data-rush="${k}" data-champ="n" data-jour="${j.id}" value="${esc(x.n || '')}" placeholder="0" aria-label="${nom} : nombre de plans du ${esc(j.court)}">
        <input type="text" inputmode="decimal" data-rush="${k}" data-champ="go" data-jour="${j.id}" value="${esc(x.go || '')}" placeholder="0" aria-label="${nom} : gigas du ${esc(j.court)}">`; }).join('')}
    </div>`;
  }

  // ---------- Vue Bilan ----------
  function bilanData(j) {
    const { t, d } = compte(j);
    const restants = [];
    momentsDe(j).forEach((m) => plansDe(m).forEach((p) => { if (!S.done[p.id]) restants.push({ m, p }); }));
    const itvJour = interviews().filter((i) => i.jour === j.id);
    const itvFaites = itvJour.filter((i) => S.itvDone[i.id]);
    const cps = copiesDe(j.id);
    const nCopies = cps.reduce((n, c) => n + c.v.filter(Boolean).length, 0);
    const manque = cps.filter((c) => !c.v[0] || !c.v[1]).map((c) => {
      if (!c.v[0] && !c.v[1]) return `${c.cam} : aucune copie faite.`;
      return `${c.cam} : copie sur le ${!c.v[0] ? P.ssd[0] : P.ssd[1]} à faire.`;
    });
    const pleines = cartes().filter((c) => (S.cartes[c.id] || 0) === 1).map((c) => `${c.nom} pleine, pas encore copiée.`);
    return { t, d, restants, itvJour, itvFaites, nCopies, totalCopies: cps.length * 2, manque: [...manque, ...pleines] };
  }
  function vueBilan() {
    const j = jour();
    const b = bilanData(j);
    const itvRest = b.itvJour.filter((i) => !S.itvDone[i.id]).map((i) => `<div class="item"><div class="t">Interview ${esc(i.cat)} · ${esc(i.nom)}</div><div class="s">${esc(i.ou || '')}</div></div>`).join('');
    const dormir = b.manque.length ? `<div class="warn">${b.manque.map(esc).join('<br>')}</div>` : '<div class="ok-line">Toutes les copies sont faites.</div>';
    return `<div class="stats">
        <div class="stat"><b>${b.d}/${b.t}</b><span>plans faits</span></div>
        <div class="stat"><b>${b.itvFaites.length}/${b.itvJour.length}</b><span>interviews</span></div>
        <div class="stat"><b>${b.nCopies}/${b.totalCopies}</b><span>copies SSD</span></div></div>
      <h2>Rushs du ${esc(j.court)}</h2>${saisieRushs(j)}
      <h2>Bilan du voyage</h2><div id="bilan-voyage">${bilanVoyage()}</div>
      ${itvRest ? '<h2>Interviews à faire</h2>' + itvRest : ''}
      <h2>Avant de dormir</h2>${dormir}
      <h2>Notes du jour</h2><textarea id="notes" data-jour="${j.id}" placeholder="Lumière, imprévus, idées de montage…">${esc(S.notes[j.id] || '')}</textarea>
      <h2>Pour Claude</h2>
      <button type="button" class="primary" data-act="export-jour">Exporter ${j.court} pour Claude</button>
      <button type="button" class="secondary" data-act="copy-jour">Copier le bilan en texte</button>
      <button type="button" class="secondary" data-act="export-tout">Exporter tout le voyage</button>
      <h2>Sauvegarde</h2>
      <label class="secondary" style="display:flex;align-items:center;justify-content:center">Restaurer une sauvegarde<input type="file" id="restore" accept="application/json,.json" hidden></label>` + versionLine();
  }

  // ---------- Exports ----------
  function exportJour(j) {
    const b = bilanData(j);
    return {
      moments: momentsDe(j).map((m) => ({
        heure: heureDe(m), heure_prevue: m.heure, titre: m.titre, chapitre: m.chapitre || '', lumiere: m.lum || '', cameras: (m.cam || '').split(' ').filter(Boolean),
        plans: plansDe(m).map((p) => ({ plan: p.label, fait: !!S.done[p.id], coche_a: S.done[p.id] || null, ajoute_sur_place: !!p.ajoute }))
      })),
      interviews: b.itvJour.map((i) => ({ nom: i.nom, profil: i.cat, fonction: i.role, ou: i.ou, faite: !!S.itvDone[i.id], faite_a: S.itvDone[i.id] || null, cameras: S.itvCam[i.id] || [] })),
      copies: Object.fromEntries(copiesDe(j.id).map((c) => [c.cam, { [P.ssd[0]]: c.v[0], [P.ssd[1]]: c.v[1] }])),
      rushs: (() => { const r = rushJour(j.id); return Object.fromEntries([...RUSH_CAMS.map(({ k, nom }) => [nom, { plans: r[k].n, go: r[k].go }]), ['total', { plans: r.n, go: r.go }]]); })(),
      notes: S.notes[j.id] || ''
    };
  }
  const entete = () => ({ appli: 'Tournage Inde Assurever', version: VERSION, build: BUILD, exporte_le: new Date().toISOString(), fuseau_horaires_coches: 'heure ISO (UTC), Inde = UTC+5h30' });
  function texteJour(j) {
    const e = exportJour(j);
    const l = [`Bilan ${j.court} · ${j.label} · ${j.titre} (appli ${VERSION})`, ''];
    e.moments.forEach((m) => {
      l.push(`${m.heure}${m.heure !== m.heure_prevue ? ' (prévu ' + m.heure_prevue + ')' : ''} · ${m.titre} [${m.chapitre}]`);
      m.plans.forEach((p) => l.push(`  ${p.fait ? '[x]' : '[ ]'} ${p.plan}${p.coche_a ? ' · ' + hhmm(p.coche_a) : ''}${p.ajoute_sur_place ? ' (ajouté)' : ''}`));
    });
    l.push('', 'Interviews :');
    e.interviews.forEach((i) => l.push(`  ${i.faite ? '[x]' : '[ ]'} ${i.nom} · ${i.profil} · ${i.ou}`));
    l.push('', 'Copies :');
    Object.entries(e.copies).forEach(([cam, v]) => l.push(`  ${cam} : ${Object.entries(v).map(([s, ok]) => s + ' ' + (ok ? 'OK' : 'non')).join(', ')}`));
    l.push('', 'Rushs :');
    Object.entries(e.rushs).forEach(([cam, v]) => l.push(`  ${cam} : ${fmt(v.plans)} plans · ${fmt(v.go)} Go`));
    l.push('', 'Notes :', e.notes || '(aucune)');
    return l.join('\n');
  }
  async function partager(nom, obj) {
    const json = JSON.stringify(obj, null, 2);
    const file = new File([json], nom, { type: 'application/json' });
    try {
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: nom }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(file); a.download = nom;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }

  // ---------- Rendu ----------
  function render() {
    const main = $('main');
    const y = main.scrollTop;
    // L'heure se place à droite du titre, sous la ligne du soleil
    $('top').innerHTML = header().replace(/<h1>([\s\S]*?)<\/h1>/, (_, t) => `<div class="titrow"><h1>${t}</h1><div class="clock" id="clock" aria-label="Heure en Inde et à Paris">${clockText()}</div></div>`);
    if (!['jour', 'interviews', 'montage', 'technique', 'astuces', 'bilan'].includes(S.tab)) S.tab = 'jour';
    main.innerHTML = { jour: vueJour, interviews: vueInterviews, montage: vueMontage, technique: vueTechnique, astuces: vueAstuces, bilan: vueBilan }[S.tab]();
    main.scrollTop = y;
    document.querySelectorAll('.nav button').forEach((b) => b.setAttribute('aria-current', b.dataset.tab === S.tab ? 'page' : 'false'));
    const f = main.querySelector('form input, form select');
    if (f && edit) f.focus();
  }
  const go = () => { save(); render(); };

  // ---------- Actions ----------
  document.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-act]');
    if (!el) return;
    const { act, id } = el.dataset;
    switch (act) {
      case 'tab': S.tab = el.dataset.tab; edit = null; save(); render(); $('main').scrollTop = 0; return;
      case 'day': S.jour = id; edit = null; save(); render(); $('main').scrollTop = 0; return;
      case 'filtre': S.filtre = id; return go();
      case 'plan': if (S.done[id]) delete S.done[id]; else S.done[id] = new Date().toISOString(); return go();
      case 'add-plan': edit = { type: 'plan', id }; return render();
      case 'del-plan': S.extras[el.dataset.m] = (S.extras[el.dataset.m] || []).filter((p) => p.id !== id); delete S.done[id]; return go();
      case 'edit-time': edit = { type: 'time', id }; return render();
      case 'reset-time': delete S.heures[id]; edit = null; return go();
      case 'vue': S.jourVue = id; edit = null; save(); render(); $('main').scrollTop = 0; return;
      case 'goto': {
        ev.preventDefault();
        S.jourVue = 'liste'; save(); render();
        const el = document.getElementById('m-' + id);
        if (el) $('main').scrollTop = el.offsetTop - $('main').offsetTop - 8;
        return;
      }
      case 'reset-plan': delete S.planEdits[id]; edit = null; return go();
      case 'cancel': edit = null; return render();
      case 'itvcam': {
        const cam = el.dataset.cam, l = S.itvCam[id] || [];
        S.itvCam[id] = l.includes(cam) ? l.filter((c) => c !== cam) : [...l, cam];
        return go();
      }
      case 'itv': if (S.itvDone[id]) delete S.itvDone[id]; else S.itvDone[id] = new Date().toISOString(); return go();
      case 'edit-itv': edit = { type: 'itv', id }; return render();
      case 'add-itv': edit = { type: 'itv', id: '' }; return render();
      case 'del-itv':
        if (!confirm('Supprimer cette personne ?')) return;
        if (S.itvExtra.some((i) => i.id === id)) S.itvExtra = S.itvExtra.filter((i) => i.id !== id);
        else S.itvEdits[id] = { ...(S.itvEdits[id] || {}), supprime: true };
        delete S.itvDone[id]; edit = null; return go();
      case 'sub': S.techSub = id; edit = null; save(); render(); $('main').scrollTop = 0; return;
      case 'invmode': S.invMode = id; edit = null; return go();
      case 'inv': { const c = S.inv[S.invMode === 'retour' ? 'retour' : 'depart']; if (c[id]) delete c[id]; else c[id] = new Date().toISOString(); return go(); }
      case 'add-inv': edit = { type: 'inv', id: '' }; return render();
      case 'del-inv':
        if (!confirm('Supprimer cet objet de l’inventaire ?')) return;
        if (S.invExtra.some((i) => i.id === id)) S.invExtra = S.invExtra.filter((i) => i.id !== id);
        else S.invEdits[id] = { ...(S.invEdits[id] || {}), supprime: true };
        delete S.inv.depart[id]; delete S.inv.retour[id]; edit = null; return go();
      case 'reset-inv': {
        const m = S.invMode === 'retour' ? 'retour' : 'depart';
        if (!confirm(`Décocher tout l’inventaire ${m === 'depart' ? 'du départ' : 'du retour'} ?`)) return;
        S.inv[m] = {}; return go();
      }
      case 'prepa': if (S.prepa[id]) delete S.prepa[id]; else S.prepa[id] = new Date().toISOString(); return go();
      case 'add-prepa': edit = { type: 'prepa' }; return render();
      case 'del-prepa': S.prepaExtra = S.prepaExtra.filter((i) => i.id !== id); delete S.prepa[id]; return go();
      case 'carte': S.cartes[id] = ((S.cartes[id] || 0) + 1) % ETATS.length; return go();
      case 'add-carte': edit = { type: 'carte' }; return render();
      case 'copie': {
        const j = S.jour, cam = el.dataset.cam, k = +el.dataset.k;
        S.copies[j] = S.copies[j] || {};
        const v = (S.copies[j][cam] || [false, false]).slice(); v[k] = !v[k]; S.copies[j][cam] = v;
        return go();
      }
      case 'export-jour': { const j = jour(); return partager(`inde-${j.court}-${j.date}.json`, { ...entete(), jour: { id: j.id, date: j.date, titre: j.titre }, ...exportJour(j) }); }
      case 'export-tout': return partager(`inde-voyage-${new Date().toISOString().slice(0, 10)}.json`, {
        ...entete(), jours: P.jours.map((j) => ({ id: j.id, date: j.date, titre: j.titre, ...exportJour(j) })),
        bilan_rushs: (() => { const t = rushTotaux(); return Object.fromEntries([...RUSH_CAMS.map(({ k, nom }) => [nom, { plans: t[k].n, go: t[k].go }]), ['total', { plans: t.n, go: t.go }]]); })(),
        cartes: cartes().map((c) => ({ carte: c.nom, etat: ETATS[S.cartes[c.id] || 0] })),
        inventaire: inventaire().map((i) => ({ objet: i.nom, quantite: i.qte, categorie: i.cat, depart: !!S.inv.depart[i.id], retour: !!S.inv.retour[i.id] })),
        sauvegarde: S
      });
      case 'copy-jour': {
        const txt = texteJour(jour());
        if (navigator.clipboard) navigator.clipboard.writeText(txt).then(() => toast('Bilan copié'), () => toast('Copie impossible'));
        else toast('Copie impossible');
        return;
      }
    }
  });

  // Appui long : carte -> remise « En caméra » ; plan -> modifier son texte
  let pressTimer = null, pressStart = null, pressFiredAt = 0;
  const longPress = (el) => {
    pressFiredAt = Date.now();
    if (navigator.vibrate) { try { navigator.vibrate(15); } catch (e) { /* pas de vibreur */ } }
    if (el.dataset.act === 'carte') { S.cartes[el.dataset.id] = 0; go(); toast('Carte remise en caméra'); return; }
    if (el.dataset.long === 'plan') { edit = { type: 'editplan', id: el.dataset.id }; render(); }
    if (el.dataset.long === 'inv') { edit = { type: 'inv', id: el.dataset.id }; render(); }
  };
  document.addEventListener('pointerdown', (ev) => {
    pressFiredAt = 0; // un nouvel appui annule l'appui long précédent
    const el = ev.target.closest('[data-act="carte"], [data-long]');
    if (!el) return;
    pressStart = { x: ev.clientX, y: ev.clientY };
    clearTimeout(pressTimer);
    pressTimer = setTimeout(() => longPress(el), 550);
  });
  document.addEventListener('pointermove', (ev) => {
    if (pressStart && Math.hypot(ev.clientX - pressStart.x, ev.clientY - pressStart.y) > 10) { clearTimeout(pressTimer); pressStart = null; }
  });
  ['pointerup', 'pointercancel'].forEach((t) => document.addEventListener(t, () => { clearTimeout(pressTimer); pressStart = null; }));
  document.addEventListener('contextmenu', (ev) => { if (ev.target.closest('[data-long], [data-act="carte"]')) ev.preventDefault(); });
  document.addEventListener('click', (ev) => {
    if (pressFiredAt) { pressFiredAt = 0; ev.stopImmediatePropagation(); ev.preventDefault(); }
  }, true);

  document.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const f = ev.target, kind = f.dataset.form, id = f.dataset.id, d = Object.fromEntries(new FormData(f));
    if (kind === 'plan') {
      const label = (d.label || '').trim();
      if (label) (S.extras[id] = S.extras[id] || []).push({ id: 'x' + uid(), label });
    } else if (kind === 'time') {
      const h = fromInput(d.h);
      if (h) S.heures[id] = h;
    } else if (kind === 'itv') {
      const champs = { nom: (d.nom || '').trim() || '[NOM]', role: (d.role || '').trim(), cat: d.cat, jour: d.jour, ou: (d.ou || '').trim() };
      if (!id) S.itvExtra.push({ id: 'p' + uid(), ...champs });
      else if (S.itvExtra.some((i) => i.id === id)) S.itvExtra = S.itvExtra.map((i) => (i.id === id ? { ...i, ...champs } : i));
      else S.itvEdits[id] = { ...(S.itvEdits[id] || {}), ...champs };
    } else if (kind === 'editplan') {
      const label = (d.label || '').trim();
      const extras = S.extras[f.dataset.m] || [];
      const extra = extras.find((p) => p.id === id);
      if (label && extra) extra.label = label;
      else if (label) {
        const base = P.jours.flatMap((j) => j.moments).flatMap((m) => m.plans).find((p) => p.id === id);
        if (base && base.label === label) delete S.planEdits[id]; else S.planEdits[id] = label;
      }
    } else if (kind === 'inv') {
      const cat = d.cat === '__new' ? (d.newcat || '').trim() || 'Divers' : d.cat;
      const champs = { nom: (d.nom || '').trim(), qte: Math.max(1, parseInt(d.qte, 10) || 1), cat };
      if (champs.nom) {
        if (!id) S.invExtra.push({ id: 'o' + uid(), ...champs });
        else if (S.invExtra.some((i) => i.id === id)) S.invExtra = S.invExtra.map((i) => (i.id === id ? { ...i, ...champs } : i));
        else S.invEdits[id] = { ...(S.invEdits[id] || {}), ...champs };
      }
    } else if (kind === 'prepa') {
      const label = (d.label || '').trim();
      if (label) { S.prepaExtra.push({ id: 'u' + uid(), label }); S.prepaFerme.perso = false; }
    } else if (kind === 'carte') {
      const nom = (d.nom || '').trim();
      if (nom) S.cartesExtra.push({ id: 'c' + uid(), nom });
    }
    edit = null; go();
  });

  // Sections de la checklist départ : on retient celles repliées à la main
  document.addEventListener('click', (ev) => {
    const sum = ev.target.closest('details.sec > summary');
    if (!sum) return;
    const d = sum.parentElement;
    if (d.dataset.ast) { S.astOuvert[d.dataset.ast] = !d.open; save(); return; }
    S.prepaFerme[d.dataset.sec] = d.open; // le clic va inverser l'état
    save();
  });

  document.addEventListener('input', (ev) => {
    if (ev.target.id === 'notes') { S.notes[ev.target.dataset.jour] = ev.target.value; save(); }
    const rk = ev.target.dataset && ev.target.dataset.rush;
    if (rk) {
      const jid = ev.target.dataset.jour;
      S.rushs[jid] = S.rushs[jid] || {};
      S.rushs[jid][rk] = { ...(S.rushs[jid][rk] || {}), [ev.target.dataset.champ]: ev.target.value.trim() };
      save();
      const box = $('bilan-voyage'); if (box) box.innerHTML = bilanVoyage();
    }
  });

  document.addEventListener('change', (ev) => {
    if (ev.target.name === 'cat' && ev.target.closest('form[data-form=inv]')) {
      const box = ev.target.closest('form').querySelector('[data-newcat]');
      box.hidden = ev.target.value !== '__new';
      if (!box.hidden) box.querySelector('input').focus();
      return;
    }
    if (ev.target.id !== 'restore' || !ev.target.files[0]) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const data = JSON.parse(r.result);
        const s = data.sauvegarde || data;
        if (!s || typeof s.done !== 'object') throw new Error('format');
        if (!confirm('Remplacer toutes les données de l’appli par cette sauvegarde ?')) return;
        S = Object.assign(vide(), s); go(); toast('Sauvegarde restaurée');
      } catch (e) { toast('Ce fichier n’est pas une sauvegarde de l’appli'); }
    };
    r.readAsText(ev.target.files[0]);
  });

  render();

  // Horloge : mise à jour toutes les 20 s, et l'agenda chaque minute (ligne « maintenant »)
  let derniereMinute = minutesInde();
  setInterval(() => {
    const c = $('clock'); if (c) c.innerHTML = clockText();
    const mn = minutesInde();
    if (mn !== derniereMinute) { derniereMinute = mn; if (S.tab === 'jour' && S.jourVue === 'agenda' && !edit) render(); }
  }, 20000);

  // ---------- Hors connexion et mises à jour ----------
  // Demande au navigateur de ne jamais effacer les données de l'appli pour gagner de la place.
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (e) {}
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    const hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register('sw.js').then((reg) => {
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
    }).catch(() => {});
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (hadController) toast('Nouvelle version installée', 'Recharger', () => location.reload());
    });
  }
})();
