// Programme du Trophée Assurever Inde 2026 (programme SITA + plan de tournage).
// Pour modifier le contenu de base : éditer ce fichier, puis commit + push.
// Les ajouts faits sur l'iPhone (plans, notes, horaires) sont gardés à part dans l'appli.

window.PROGRAMME = {
  titre: 'Trophée Assurever · Inde',
  cameras: ['A7S-A', 'iPhone'],
  ssd: ['SSD Rushs', 'SSD Sécurité'],
  cartes: [
    { id: 'SD1', nom: 'SD 256 Go · n°1 (A7S III)' },
    { id: 'SD2', nom: 'SD 256 Go · n°2 (A7S III)' },
    { id: 'SD3', nom: 'SD 256 Go · n°3 (A7S III)' },
    { id: 'PSSD1', nom: 'Phone SSD 1 To · n°1 (iPhone)' },
    { id: 'PSSD2', nom: 'Phone SSD 1 To · n°2 (iPhone)' },
    { id: 'SSD2TO', nom: 'SSD 2 To (iPhone)' }
  ],
  // Carte (vue Jour › Carte) : lieux (lat/lon) et trajets de chaque jour.
  // pos = côté de l'étiquette (n, s, e, o, ne, no, se, so). mode = route, train, avion ou jeep.
  carte: {
    lieux: [
      { id: 'delhi', nom: 'Delhi', lat: 28.61, lon: 77.21, pos: 'e' },
      { id: 'agra', nom: 'Agra', lat: 27.17, lon: 78.02, pos: 'ne' },
      { id: 'kalakho', nom: 'Umaid Palace', lat: 26.83, lon: 76.68, pos: 's' },
      { id: 'ranth', nom: 'Ranthambore', lat: 26.02, lon: 76.38, pos: 'e' },
      { id: 'jaipur', nom: 'Jaipur', lat: 26.91, lon: 75.79, pos: 'so' },
      { id: 'amber', nom: 'Amber', lat: 26.99, lon: 75.85, pos: 'e' },
      { id: 'samode', nom: 'Samode', lat: 27.20, lon: 75.82, pos: 'no' }
    ],
    trajets: {
      j1: [{ de: 'delhi', a: 'agra', mode: 'train', moment: 'j1-train' }],
      j2: [{ de: 'agra', a: 'kalakho', mode: 'route', moment: 'j2-route' },
        { de: 'kalakho', a: 'ranth', mode: 'route', moment: 'j2-umaid' }],
      j3: [{ de: 'ranth', a: 'jaipur', mode: 'route', moment: 'j3-route' },
        { de: 'jaipur', a: 'samode', mode: 'route', moment: 'j3-samode' }],
      j4: [{ de: 'samode', a: 'amber', mode: 'jeep', moment: 'j4-jeeps' },
        { de: 'amber', a: 'jaipur', mode: 'route', moment: 'j4-vol' },
        { de: 'jaipur', a: 'delhi', mode: 'avion', moment: 'j4-vol' }],
      j5: [],
      j6: [{ de: 'delhi', a: 'paris', mode: 'avion', moment: 'j6-vol' }]
    }
  },
  jours: [
    {
      id: 'j1', date: '2026-12-06', court: 'J1', label: 'dimanche 6 déc.', titre: 'Delhi → Agra', soleil: '≈ 7h05 · 17h25',
      moments: [
        { id: 'j1-arrivee', heure: '10h40', fin: '12h00', lum: 'EXT JOUR', cam: 'A7S iPhone', titre: 'Arrivée à Delhi, vol AI 142', sous: 'Accueil par les guides SITA et rituel Mouli', chapitre: '1 · Arrivée', alerte: 'Valises en camion jusqu’à Agra : garder tout le matériel dans le car.', plans: [
          { id: 'j1p1', label: 'Le groupe qui sort de l’aéroport, valises à la main' },
          { id: 'j1p2', label: 'Rituel Mouli : fil rouge noué au poignet, sourires' },
          { id: 'j1p7', label: 'Panneau d’accueil SITA, guides qui attendent le groupe' } ] },
        { id: 'j1-dej', heure: '12h00', fin: '13h00', lum: 'INT JOUR', cam: 'A7S', titre: 'JW Marriott Aerocity, déjeuner au K3', sous: 'Transfert 15 min · déjeuner à 12h15', chapitre: '1 · Arrivée', alerte: 'Déjeuner très court : ne pas compter dessus pour filmer.', plans: [
          { id: 'j1p8', label: 'Ambiance du K3 : buffet, premiers échanges du groupe' } ] },
        { id: 'j1-gare', heure: '13h00', fin: '14h15', lum: 'TRAJET', cam: 'A7S iPhone', titre: 'Transfert vers la gare Hazrat Nizamuddin', sous: '22 km · 1h15', chapitre: '1 · Arrivée', plans: [
          { id: 'j1p9', label: 'Trafic de Delhi par la vitre du car : klaxons, tuk-tuks' },
          { id: 'j1p10', label: 'Arrivée à la gare Nizamuddin, foule et porteurs' } ] },
        { id: 'j1-train', heure: '14h40', fin: '16h15', lum: 'TRAJET', cam: 'A7S iPhone', titre: 'Train Vande Bharat vers Agra', sous: 'Arrivée à Agra à 16h16', chapitre: '1 · Arrivée', note: 'Bon moment pour une première interview d’agence.', plans: [
          { id: 'j1p3', label: 'Quai et arrivée du train' },
          { id: 'j1p4', label: 'Dans le train : paysages par la vitre, groupe qui discute' },
          { id: 'j1p11', label: 'Collation servie à bord, détails du Vande Bharat' } ] },
        { id: 'j1-hotel', heure: '17h00', fin: '18h00', lum: 'INT JOUR', cam: 'A7S', titre: 'Arrivée à l’hôtel Taj Agra', sous: 'Accueil traditionnel, remise des clés', chapitre: '1 · Arrivée', alerte: 'Rig interdit dans les hôtels.', plans: [
          { id: 'j1p5', label: 'Accueil : verre de bienvenue, clés' },
          { id: 'j1p12', label: 'Façade et hall du Taj Agra, plan d’ensemble' } ] },
        { id: 'j1-diner', heure: '19h15', fin: '21h00', lum: 'INT NUIT', cam: 'A7S', titre: 'Dîner au Peshawari, ITC Mughal', sous: 'Départ en autocar à 19h00 · retour 21h00', chapitre: '1 · Arrivée', plans: [
          { id: 'j1p6', label: 'Dîner : mains, plats, tables du groupe' },
          { id: 'j1p13', label: 'Cuisine ouverte du Peshawari : tandoor, pains naan' } ] }
      ]
    },
    {
      id: 'j2', date: '2026-12-07', court: 'J2', label: 'lundi 7 déc.', titre: 'Agra → Ranthambore', soleil: '≈ 7h00 · 17h30',
      moments: [
        { id: 'j2-pdj', heure: '05h45', fin: '06h30', lum: 'INT NUIT', cam: 'A7S', titre: 'Petit-déjeuner, bagages chargés', sous: 'Collations dans le lobby · petit-déjeuner à emporter après le Taj', chapitre: '2 · Taj Mahal', alerte: 'Batteries chargées la veille : chargeurs interdits au Taj.', plans: [
          { id: 'j2p10', label: 'Bagages chargés dans le car à l’aube' } ] },
        { id: 'j2-carts', heure: '06h30', fin: '06h35', lum: 'EXT NUIT', cam: 'A7S iPhone', titre: 'Golf carts vers le Taj Mahal', sous: '6 golf carts · 800 m', chapitre: '2 · Taj Mahal', plans: [
          { id: 'j2p1', label: 'Golf carts dans la nuit bleue' },
          { id: 'j2p11', label: 'Départ des golf carts, phares dans la nuit' } ] },
        { id: 'j2-taj', heure: '06h35', fin: '08h30', lum: 'EXT JOUR', cam: 'iPhone', titre: 'Visite du Taj Mahal', sous: 'Contrôle de sécurité à l’entrée · retour 08h30', chapitre: '2 · Taj Mahal', alerte: 'Interdits : chargeurs et accessoires photo (rig, pied). Caméra interdite après la plateforme d’entrée. Droit caméra sur place.', plans: [
          { id: 'j2p2', label: 'File et contrôle, groupe emmitouflé' },
          { id: 'j2p3', label: 'Découverte du Taj : plan large depuis la porte, puis réactions' },
          { id: 'j2p4', label: 'Lever du soleil sur le marbre, reflets dans le bassin' },
          { id: 'j2p5', label: 'Détails : incrustations, mains sur le marbre, surchaussures' },
          { id: 'j2p6', label: 'Photo de groupe sur le banc face au Taj' },
          { id: 'j2p12', label: 'Le groupe de dos qui marche vers le Taj (transition)' } ] },
        { id: 'j2-route', heure: '09h00', fin: '12h30', lum: 'TRAJET', cam: 'A7S iPhone', titre: 'Route vers Umaid Palace, Kalakho', sous: '175 km · 3h30', chapitre: '3 · Route', plans: [
          { id: 'j2p7', label: 'La route depuis l’autocar : villages, camions, chameaux' },
          { id: 'j2p13', label: 'Arrêt en route : chai, étal, vie de village' } ] },
        { id: 'j2-umaid', heure: '12h30', fin: '13h15', lum: 'EXT JOUR', cam: 'A7S', titre: 'Déjeuner sur la terrasse d’Umaid Palace', sous: 'Départ vers Ranthambore à 13h15 · 160 km · 2h', chapitre: '3 · Route', plans: [
          { id: 'j2p8', label: 'Déjeuner sur la terrasse' },
          { id: 'j2p14', label: 'Façade et cour d’Umaid Palace, plan d’ensemble' } ] },
        { id: 'j2-safari', heure: '15h15', fin: '18h00', lum: 'EXT JOUR', cam: 'A7S', titre: 'Safari en canter', sous: 'Parc de Ranthambore · 4 canters · retour 18h00', chapitre: '4 · Safaris', alerte: 'Rig et téléphones interdits au safari. A7S III + télé, passeport sur soi.', plans: [
          { id: 'j2p9', label: 'Montée dans les canters, poussière, jumelles, attente' },
          { id: 'j2p15', label: 'Paysage du parc : ruines, lac, lumière de fin de journée' },
          { id: 'j2p16', label: 'Coucher de soleil depuis le canter' } ] },
        { id: 'j2-diner', heure: '19h30', fin: '21h00', lum: 'INT NUIT', cam: 'A7S', titre: 'Dîner buffet au Machan', sous: 'Hôtel Taj Sawai', chapitre: '4 · Safaris', plans: [
          { id: 'j2p17', label: 'Lanternes et feu du Machan, ambiance du soir' } ] }
      ]
    },
    {
      id: 'j3', date: '2026-12-08', court: 'J3', label: 'mardi 8 déc.', titre: 'Ranthambore → Samode', soleil: '≈ 7h05 · 17h35',
      moments: [
        { id: 'j3-the', heure: '06h00', fin: '06h30', lum: 'INT NUIT', cam: 'A7S', titre: 'Thé et café au Machan', sous: 'Matinée vers 8 °C', chapitre: '4 · Safaris', alerte: 'Caméra froide : attention à la condensation en rentrant.', plans: [
          { id: 'j3p13', label: 'Mains autour des tasses fumantes, groupe emmitouflé' } ] },
        { id: 'j3-safari', heure: '06h30', fin: '08h45', lum: 'EXT JOUR', cam: 'A7S', titre: 'Safari du matin en canter', sous: 'Retour à 08h45', chapitre: '4 · Safaris', alerte: 'Rig et téléphones interdits au safari. A7S III + télé, passeport sur soi.', plans: [
          { id: 'j3p1', label: 'Brume, lumière rasante, souffle des participants dans le froid' },
          { id: 'j3p2', label: 'L’animal : tigre si possible, sinon cerfs, singes, oiseaux' },
          { id: 'j3p3', label: 'Le guide qui montre du doigt, réactions du groupe' },
          { id: 'j3p14', label: 'Retour des canters, visages contents' } ] },
        { id: 'j3-route', heure: '10h15', fin: '13h45', lum: 'TRAJET', cam: 'A7S iPhone', titre: 'Départ vers Jaipur', sous: '185 km · 3h30 · déjeuner à Samode Haveli à 14h00', chapitre: '5 · Jaipur', plans: [
          { id: 'j3p15', label: 'Paysages par la vitre : champs de moutarde, forts, villages' } ] },
        { id: 'j3-tuktuk', heure: '15h15', fin: '16h15', lum: 'EXT JOUR', cam: 'A7S iPhone', titre: 'Pink tuk-tuks dans Jaipur', sous: 'Visite d’orientation · 1 h', chapitre: '5 · Jaipur', plans: [
          { id: 'j3p4', label: 'Tuk-tuks roses qui démarrent en file' },
          { id: 'j3p5', label: 'Façades roses de Jaipur' },
          { id: 'j3p16', label: 'Hawa Mahal depuis le tuk-tuk' } ] },
        { id: 'j3-samode', heure: '17h45', fin: '18h30', lum: 'EXT NUIT', cam: 'A7S iPhone', titre: 'Arrivée à Samode Palace', sous: 'Transfert 1h30 depuis 16h15', chapitre: '6 · Samode', alerte: 'Rig autorisé partout à Samode (lieu privatisé).', note: 'Repérer un point haut pour le logo en riz et le feu d’artifice.', plans: [
          { id: 'j3p6', label: 'Arrivée au palais, découverte des tenues dans les chambres' },
          { id: 'j3p17', label: 'Le palais illuminé à la tombée de la nuit, plan large' } ] },
        { id: 'j3-sari', heure: '19h15', fin: '19h45', lum: 'INT NUIT', cam: 'A7S iPhone', titre: 'Habillage des saris', sous: 'Avec les femmes du village', chapitre: '6 · Samode', plans: [
          { id: 'j3p7', label: 'Habillage des saris' },
          { id: 'j3p18', label: 'Détails : drapé, bijoux, miroir, sourires' } ] },
        { id: 'j3-gala', heure: '19h45', fin: '22h00', lum: 'EXT NUIT', cam: 'A7S iPhone', titre: 'Accueil Rajput et dîner au palais', sous: 'Sheesh Mahal, terrasse du Durbar Hall, danses, sitar et tabla', chapitre: '6 · Samode', alerte: 'iPhone calé en plan large, A7S III à l’épaule.', plans: [
          { id: 'j3p8', label: 'Accueil Rajput : dromadaires, chevaux parés, pétales' },
          { id: 'j3p9', label: 'Sheesh Mahal : la salle des miroirs, le groupe en tenue' },
          { id: 'j3p10', label: 'Le logo Assurever en grains de riz, vu d’en haut' },
          { id: 'j3p11', label: 'Danses, puis la danse des bâtons avec les participants' },
          { id: 'j3p19', label: 'Musiciens sitar et tabla en gros plan' } ] },
        { id: 'j3-feu', heure: '22h00', fin: '22h15', lum: 'EXT NUIT', cam: 'A7S iPhone', titre: 'Feu d’artifice sur le fort', sous: 'Au plus tard à 22h00 · 2-3 min', chapitre: '6 · Samode', plans: [
          { id: 'j3p12', label: 'Feu d’artifice sur la montagne et les remparts' },
          { id: 'j3p20', label: 'Visages du groupe éclairés par le feu d’artifice' } ] }
      ]
    },
    {
      id: 'j4', date: '2026-12-09', court: 'J4', label: 'mercredi 9 déc.', titre: 'Amber → Delhi', soleil: '≈ 7h10 · 17h35',
      moments: [
        { id: 'j4-pdj', heure: '06h30', fin: '08h00', lum: 'INT NUIT', cam: 'A7S iPhone', titre: 'Petit-déjeuner, bagages devant la chambre', sous: 'Samode Palace', chapitre: '7 · Amber', alerte: 'Les bagages partent par camion : garder tout le matériel sur soi.', plans: [
          { id: 'j4p6', label: 'Le palais au matin : terrasse et cour (transition)' } ] },
        { id: 'j4-jeeps', heure: '09h15', fin: '10h00', lum: 'EXT JOUR', cam: 'A7S iPhone', titre: 'Jeeps vers le Fort d’Amber', sous: 'Départ de Samode à 08h00 · 16 jeeps', chapitre: '7 · Amber', plans: [
          { id: 'j4p1', label: 'Le convoi des 16 jeeps qui monte vers le fort' },
          { id: 'j4p7', label: 'Le fort qui apparaît depuis la jeep' } ] },
        { id: 'j4-fort', heure: '10h00', fin: '11h00', lum: 'EXT JOUR', cam: 'A7S', titre: 'Visite du Fort d’Amber', sous: 'Retour aux jeeps à 11h00', chapitre: '7 · Amber', alerte: 'Pas de rig à l’intérieur du site. Droit caméra possible.', plans: [
          { id: 'j4p2', label: 'Remparts, cour, vue sur le lac' },
          { id: 'j4p8', label: 'Porte Ganesh et Sheesh Mahal d’Amber, détails' } ] },
        { id: 'j4-dera', heure: '11h45', fin: '14h00', lum: 'EXT JOUR', cam: 'A7S', titre: 'Carnaval à Dera Amer', sous: 'Accueil des éléphants, déjeuner privé', chapitre: '7 · Amber', note: 'Journée très colorée : bonne pour l’intro et le final.', plans: [
          { id: 'j4p3', label: 'Accueil par les éléphants' },
          { id: 'j4p4', label: 'Henné, chiromancien, potier, magicien, funambule, tir aux ballons' },
          { id: 'j4p9', label: 'Déjeuner privé sous la tente, tablées du groupe' } ] },
        { id: 'j4-vol', heure: '17h05', fin: '18h10', lum: 'TRAJET', cam: 'A7S iPhone', titre: 'Vol IX 1370 Jaipur → Delhi', sous: 'Départ vers l’aéroport à 14h00 · arrivée 18h10', chapitre: '7 · Amber', alerte: 'Franchise cabine du vol intérieur souvent plus faible.', plans: [
          { id: 'j4p5', label: 'Embarquement ou décollage (raccord pour la carte animée)' },
          { id: 'j4p10', label: 'Hublot : le Rajasthan vu d’en haut' } ] },
        { id: 'j4-imperial', heure: '20h00', fin: '22h00', lum: 'INT NUIT', cam: 'A7S', titre: 'Arrivée à The Imperial', sous: 'Transfert 1 h · dîner au 1911 à 21h00', chapitre: '8 · Delhi', plans: [
          { id: 'j4p11', label: 'Façade et allée de palmiers de l’Imperial le soir' } ] }
      ]
    },
    {
      id: 'j5', date: '2026-12-10', court: 'J5', label: 'jeudi 10 déc.', titre: 'Delhi', soleil: '≈ 7h05 · 17h25',
      moments: [
        { id: 'j5-pdj', heure: '06h30', fin: '08h15', lum: 'INT NUIT', cam: 'A7S', titre: 'Petit-déjeuner au 1911', sous: 'Départ pour Old Delhi à 08h15', chapitre: '8 · Delhi', alerte: 'Tenue pudique : manches longues, pantalon long.', plans: [
          { id: 'j5p10', label: 'Le 1911 : service, café, détails coloniaux' } ] },
        { id: 'j5-jama', heure: '08h45', fin: '09h30', lum: 'EXT JOUR', cam: 'A7S', titre: 'Mosquée Jama Masjid', sous: 'Old Delhi', chapitre: '8 · Delhi', alerte: 'Pas de rig à l’intérieur. Demander avant de filmer, droit caméra possible.', plans: [
          { id: 'j5p1', label: 'La cour, les escaliers, les pigeons' },
          { id: 'j5p11', label: 'Vue sur Old Delhi depuis les marches' } ] },
        { id: 'j5-cyclo', heure: '09h30', fin: '10h15', lum: 'EXT JOUR', cam: 'A7S iPhone', titre: 'Balade en cyclo-pousse', sous: '31 cyclo-pousses · 30-40 min', chapitre: '8 · Delhi', plans: [
          { id: 'j5p2', label: 'Cyclo-pousses dans les ruelles, en subjectif et de côté' },
          { id: 'j5p12', label: 'Échoppes, épices et fils électriques de Chandni Chowk' } ] },
        { id: 'j5-newdelhi', heure: '10h30', fin: '11h00', lum: 'TRAJET', cam: 'A7S iPhone', titre: 'Tour de New Delhi en autocar', sous: 'Palais du gouvernement, Porte de l’Inde', chapitre: '8 · Delhi', plans: [
          { id: 'j5p3', label: 'Porte de l’Inde depuis l’autocar' },
          { id: 'j5p13', label: 'Avenue Kartavya Path et palais présidentiel par la vitre' } ] },
        { id: 'j5-sikh', heure: '11h00', fin: '12h15', lum: 'EXT JOUR', cam: 'A7S', titre: 'Temple sikh Bangla Sahib', sous: 'Déjeuner au Kwality à 12h15', chapitre: '8 · Delhi', alerte: 'Tête couverte, pieds nus. Pas de rig à l’intérieur, demander avant de filmer.', plans: [
          { id: 'j5p4', label: 'Têtes couvertes, pieds nus, bassin' },
          { id: 'j5p5', label: 'La cuisine du langar' },
          { id: 'j5p14', label: 'Le bassin et le dôme doré, plan large' } ] },
        { id: 'j5-libre', heure: '13h30', fin: '18h00', lum: 'INT JOUR', cam: 'A7S', titre: 'Après-midi libre à l’hôtel', sous: 'Ou visite de la tombe d’Humayun', chapitre: 'Interviews', note: 'Créneau idéal pour les interviews des dirigeants et des commerciaux.', plans: [
          { id: 'j5p6', label: 'Interviews à l’Imperial' },
          { id: 'j5p15', label: 'Plans de coupe : jardin et piscine de l’Imperial' } ] },
        { id: 'j5-cloture', heure: '18h30', fin: '22h00', lum: 'INT NUIT', cam: 'A7S', titre: 'Soirée de gala au Ballroom', sous: 'Présentation SITA 15 min · musique jusqu’à 22h · costume ou smoking', chapitre: '9 · Clôture', alerte: 'Dans l’hôtel : pas de rig, A7S III.', plans: [
          { id: 'j5p7', label: 'Tenues de gala, arrivée des participants' },
          { id: 'j5p8', label: 'Discours' },
          { id: 'j5p9', label: 'Piste de danse' },
          { id: 'j5p16', label: 'Remerciements finaux et applaudissements' } ] }
      ]
    },
    {
      id: 'j6', date: '2026-12-11', court: 'J6', label: 'vendredi 11 déc.', titre: 'Delhi → Paris', soleil: '≈ 7h05 · 17h25',
      moments: [
        { id: 'j6-checkout', heure: '08h30', fin: '08h45', lum: 'INT JOUR', cam: 'A7S', titre: 'Check-out', sous: 'Petit-déjeuner à 06h30 · bagages devant la chambre', chapitre: 'Final', plans: [
          { id: 'j6p1', label: 'Valises alignées à la réception, check-out' },
          { id: 'j6p4', label: 'Dernier café, au revoir au personnel' } ] },
        { id: 'j6-aeroport', heure: '08h45', fin: '09h45', lum: 'TRAJET', cam: 'A7S iPhone', titre: 'Transfert vers l’aéroport', sous: '1 h · pas de camion de bagages', chapitre: 'Final', plans: [
          { id: 'j6p2', label: 'Derniers regards depuis l’autocar, aéroport' },
          { id: 'j6p5', label: 'Le groupe au contrôle, dernier regard en arrière' } ] },
        { id: 'j6-vol', heure: '12h45', fin: '13h45', lum: 'TRAJET', cam: 'A7S iPhone', titre: 'Vol AI 143 vers Paris', sous: 'Décollage à 12h45 · heure d’arrivée à vérifier sur le billet · e-tickets papier', chapitre: 'Final', plans: [
          { id: 'j6p3', label: 'L’avion ou le hublot, pour fermer le film' },
          { id: 'j6p6', label: 'Hublot au décollage : fin du voyage (plan final)' } ] }
      ]
    }
  ],
  // Checklist avant départ (onglet Technique › Prépa départ). Départ le samedi 5 déc. au soir.
  prepa: [
    { id: 'reg', titre: 'Réglages à décider d’abord', items: [
      { id: 'reg1', label: 'Cadence : 50 i/s partout (A7S III et iPhone), ralentis en 100 i/s' },
      { id: 'reg2', label: 'A7S III : XAVC HS 4K 50p, 4:2:2 10 bits' },
      { id: 'reg3', label: 'A7S III : S-Log3 / S-Gamut3.Cine, ISO de base 640 ou 12 800' },
      { id: 'reg4', label: 'iPhone : Blackmagic Camera, Apple Log, 50 i/s, obturateur 180°' },
      { id: 'reg5', label: 'iPhone : ProRes 422 HQ Apple Log sur SSD, HEVC Apple Log 10 bits en interne quand le SSD n’est pas branché' },
      { id: 'reg6', label: 'Heure : toutes les caméras passées à l’heure indienne à l’atterrissage, en même temps' },
      { id: 'reg7', label: 'A7S III en mode PAL (Sélecteur NTSC/PAL) sur les deux boîtiers, cartes reformatées' },
      { id: 'reg8', label: 'Obturateur 1/100 s en 50 i/s ; à 100 i/s, garder 1/100 s sous lumière artificielle' } ] },
    { id: 'orga', titre: 'Assurever et SITA', items: [
      { id: 'orga8', label: 'Visa : noms et prénoms identiques au passeport et au billet' },
      { id: 'orga9', label: 'Copie du visa envoyée à Assurever par mail' },
      { id: 'orga10', label: 'Visio formalités (e-Arrival + déclaration sanitaire), ven. 4 déc. à 9h00 ou 13h00, obligatoire' },
      { id: 'orga11', label: 'Formulaire « Je renseigne mes coordonnées » rempli' },
      { id: 'orga12', label: 'Location du matériel supplémentaire confirmée' },
      { id: 'orga13', label: 'Monnaie en roupies pour les droits caméra (20 à 200 INR par site)' },
      { id: 'orga3', label: 'Confirmer si je suis compté dans les 61 (places en jeep et en cyclo-pousse)' },
      { id: 'orga4', label: 'Signaler le déjeuner du 6 déc. facturé deux fois' },
      { id: 'orga5', label: 'Liste des dirigeants à interviewer, et s’ils sont du voyage' },
      { id: 'orga6', label: 'Noms des agences, commerciaux et VIP à interviewer' },
      { id: 'orga7', label: 'Demander si une déclaration du matériel pro est demandée à la douane indienne' } ] },
    { id: 'sony', titre: 'Sony A7S III, sur les deux boîtiers', items: [
      { id: 'sony1', label: 'Même version de firmware sur les deux, puis ne plus y toucher' },
      { id: 'sony2', label: 'Régler un boîtier, enregistrer ses réglages sur carte, les charger dans l’autre' },
      { id: 'sony3', label: 'Même format, cadence, profil, balance des blancs et boutons perso' },
      { id: 'sony4', label: 'Timecode en Free Run calé sur l’heure, même heure et fuseau' },
      { id: 'sony5', label: 'Enregistrement proxy activé et lu sur le Mac' },
      { id: 'sony6', label: 'Exposition S-Log3 : zébras ou fausses couleurs, ISO 640 de jour, 12 800 en basse lumière' },
      { id: 'sony7', label: 'Test de nuit façon Samode : 2 min à ISO 12 800, juger le bruit sur le Mac' },
      { id: 'sony8', label: 'Test de chauffe : 30 min en 4K, coupure auto en température sur « Élevée »' },
      { id: 'sony9', label: 'Autofocus : suivi des visages et des yeux, personne qui marche' },
      { id: 'sony10', label: 'Stabilisation : comparer « Standard » et « Active »' },
      { id: 'sony11', label: 'Téléobjectif safari : zoom max à main levée, point sur un sujet lointain' },
      { id: 'sony12', label: 'Ralenti 100 i/s vérifié dans DaVinci' },
      { id: 'sony13', label: 'Cartes formatées dans le boîtier, 5 min au débit max sans coupure' },
      { id: 'sony14', label: 'Poids d’une minute de rush mesuré, espace disque du voyage calculé' },
      { id: 'sony15', label: 'Batteries NP-FZ100 chargées, numérotées, recharge USB-C testée' },
      { id: 'sony16', label: 'Batterie au froid : une nuit au frigo, puis autonomie mesurée' },
      { id: 'sony17', label: 'Capteur et objectifs nettoyés, bouchons et pare-soleil' } ] },
    { id: 'iph', titre: 'iPhone 17 Pro', items: [
      { id: 'iph1', label: 'Au moins 200 Go libres, ou SSD externe en USB-C' },
      { id: 'iph2', label: 'Blackmagic Camera : Apple Log, 25 i/s, balance en Kelvin, expo verrouillée, timecode' },
      { id: 'iph3', label: 'ProRes Log sur le SSD externe : 5 min sans coupure' },
      { id: 'iph4', label: 'iPhone + SSD + micro : test de chauffe après 15 min d’enregistrement' },
      { id: 'iph5', label: 'Verrouillage auto, mode économie et notifications coupés pendant les prises' },
      { id: 'iph6', label: 'Import sur le Mac par câble : temps mesuré pour 10 Go' },
      { id: 'iph7', label: 'Cette appli installée sur l’écran d’accueil et ouverte une fois avec du réseau' },
      { id: 'iph8', label: 'Changer les lentilles de l’iPhone' } ] },
    { id: 'son', titre: 'Son', items: [
      { id: 'son1', label: 'Micros sans fil chargés, appairés avec l’A7S III et l’iPhone' },
      { id: 'son2', label: 'Interview test dans un lieu bruyant, piste de sécurité à -6 dB' },
      { id: 'son3', label: 'Niveaux autour de -12 dB, vérifiés au casque' },
      { id: 'son4', label: 'Bonnettes anti-vent pour le safari et les jeeps' },
      { id: 'son5', label: 'Le son du micro arrive bien dans le fichier vidéo, sur les deux canaux' } ] },
    { id: 'mac', titre: 'MacBook et stockage', items: [
      { id: 'mac1', label: '2 SSD (Rushs et Sécurité), chacun au moins aussi grand que le total calculé' },
      { id: 'mac2', label: 'SSD formatés, dossiers par jour puis par caméra (A7S-A, iPhone)' },
      { id: 'mac3', label: 'Lecteur de cartes testé avec les vraies cartes, vitesse de copie mesurée' },
      { id: 'mac4', label: 'Copie avec vérification (Clone Tool de DaVinci ou logiciel avec checksum)' },
      { id: 'mac5', label: 'Mises à jour de macOS et des logiciels faites, puis plus aucune' },
      { id: 'mac6', label: 'Une heure de travail hors connexion testée' },
      { id: 'mac7', label: 'Chargeurs marqués 100-240 V vérifiés' } ] },
    { id: 'dav', titre: 'DaVinci Resolve', items: [
      { id: 'dav1', label: 'Licence qui fonctionne hors connexion' },
      { id: 'dav2', label: 'Projet test 4K UHD à 50 i/s, gestion des couleurs activée' },
      { id: 'dav3', label: 'Rushs S-Log3 et Apple Log importés, conversion vérifiée par caméra' },
      { id: 'dav4', label: 'Lecture fluide en 4K 10 bits, sinon proxys ou médias optimisés' },
      { id: 'dav5', label: 'Plan 100 i/s ralenti dans une timeline à 50 i/s' },
      { id: 'dav6', label: 'Synchro du son par timecode et par forme d’onde' },
      { id: 'dav7', label: 'Import des métadonnées CSV sur 10 rushs, puis Smart Bin' },
      { id: 'dav8', label: 'MOV avec fond transparent importé, transparence vérifiée' },
      { id: 'dav9', label: 'Export test en H.264 et en ProRes, lu sur un autre écran' },
      { id: 'dav10', label: 'Base de projets sauvegardée, emplacement noté' } ] },
    { id: 'rac', titre: 'Raccord entre les caméras', items: [
      { id: 'rac1', label: 'Clap filmé par les 2 caméras, timecodes comparés dans DaVinci' },
      { id: 'rac2', label: 'Même scène en lumière du jour : charte ou feuille blanche et visages' },
      { id: 'rac3', label: 'Même chose en lumière chaude d’intérieur' },
      { id: 'rac4', label: 'Captures envoyées à Claude pour mesurer les écarts' },
      { id: 'rac5', label: 'Exposition identique entre l’A7S III et l’iPhone' } ] },
    { id: 'out', titre: 'Suno et outils', items: [
      { id: 'out1', label: 'Abonnement Suno payant actif, conditions d’usage commercial vérifiées' },
      { id: 'out2', label: 'Morceau test généré, téléchargé et importé dans DaVinci' },
      { id: 'out3', label: 'Carte animée : itinéraire validé' },
      { id: 'out4', label: 'Programme SITA et plan de tournage disponibles hors ligne sur l’iPhone' } ] },
    { id: 'rep', titre: 'Répétition générale, vendredi 4 déc.', items: [
      { id: 'rep1', label: 'Filmer 30 min comme une vraie journée : extérieur, intérieur, interview, ralenti' },
      { id: 'rep2', label: 'Vider les cartes sur les 2 SSD avec vérification' },
      { id: 'rep3', label: 'Importer dans DaVinci, synchroniser, étalonner un plan par caméra' },
      { id: 'rep4', label: 'Monter 1 minute et l’exporter' },
      { id: 'rep5', label: 'Formater les cartes, recharger toutes les batteries' },
      { id: 'rep6', label: 'Noter le temps total : c’est le temps à prévoir chaque soir' } ] },
    { id: 'mat', titre: 'Matériel à emporter', items: [
      { id: 'mat1', label: 'Téléobjectif pour le safari' },
      { id: 'mat2', label: 'Objectif lumineux pour Samode' },
      { id: 'mat3', label: 'Feu d’artifice : repérer un appui pour caler la caméra (muret, table)' },
      { id: 'mat4', label: 'Micro-cravate HF pour les interviews' },
      { id: 'mat5', label: '2 adaptateurs universels (prises C, D et M)' },
      { id: 'mat6', label: 'Multiprise française' },
      { id: 'mat7', label: 'Kit de nettoyage, housses anti-poussière, sachets anti-humidité' },
      { id: 'mat8', label: 'Tenue sobre (safari, temples) et tenue de gala pour le 10 déc.' },
      { id: 'mat9', label: 'Chargeur externe (batterie)' },
      { id: 'mat10', label: 'Lanière de cou pour l’iPhone' } ] },
    { id: 'voy', titre: 'Voyage et douane', items: [
      { id: 'voy1', label: 'Liste du matériel avec numéros de série, photos et factures, papier + téléphone' },
      { id: 'voy2', label: 'Assurance du matériel valable en Inde' },
      { id: 'voy3', label: 'Batteries et batteries externes en cabine uniquement' },
      { id: 'voy4', label: 'Franchise cabine du vol Jaipur-Delhi du 9 déc. vérifiée' },
      { id: 'voy5', label: 'Pas de drone' } ] },
    { id: 'veille', titre: 'Veille du départ', items: [
      { id: 'veille1', label: 'Toutes les batteries chargées' },
      { id: 'veille2', label: 'Cartes vides et formatées' },
      { id: 'veille3', label: 'Réglages des caméras vérifiés une dernière fois' },
      { id: 'veille4', label: 'Sac caméra en cabine, sous la limite de poids' },
      { id: 'veille5', label: 'Export « Tout le voyage » fait une fois depuis l’appli (test de sauvegarde)' } ] },
    { id: 'retour', titre: 'Au retour : rushs et préparation du montage', items: [
      { id: 'retour1', label: 'Copier tous les rushs sur le disque de montage, rangés par jour' },
      { id: 'retour2', label: 'Faire une deuxième copie sur un autre disque avant d’effacer cartes et SSD' },
      { id: 'retour3', label: 'Lire quelques clips de chaque jour pour vérifier les copies' },
      { id: 'retour4', label: 'Récupérer les photos et vidéos des voyageurs (page de dépôt) dans un dossier « Voyageurs »' },
      { id: 'retour5', label: 'Tri avec Claude, un jour par session : inventaire, flou, sombre, trop court, sans son' },
      { id: 'retour6', label: 'Rattacher chaque clip au moment du programme et au chapitre de l’ours' },
      { id: 'retour7', label: 'Extraire 1 à 2 stills par clip (meilleure image, LUT vers Rec.709), dossier « Stills » par jour' },
      { id: 'retour8', label: 'Sélectionner 30 à 50 photos du voyage à livrer à Assurever' },
      { id: 'retour9', label: 'Transcrire les interviews et faire le montage papier (meilleures phrases dans l’ordre de l’ours)' },
      { id: 'retour10', label: 'Créer le projet DaVinci : UHD 50 i/s, DaVinci Wide Gamut, sortie Rec.709 Gamma 2.4' },
      { id: 'retour11', label: 'Chutiers par jour et par moment, import des rushs avec les mots-clés et notes du tri' },
      { id: 'retour12', label: 'Espace couleur d’entrée par caméra : S-Log3 / S-Gamut3.Cine et Apple Log' },
      { id: 'retour13', label: 'Créer des médias optimisés ou proxys avant de monter' },
      { id: 'retour14', label: 'Timeline « Ours » avec les 12 blocs et leurs durées cibles' },
      { id: 'retour15', label: 'Musique Suno générée par séquence' },
      { id: 'retour16', label: 'Fairlight : compresseur sidechain sur la musique, déclenché par les voix' },
      { id: 'retour17', label: 'Pack motion design validé et rendu en 4K (titres, cartouches, transitions)' } ] }
  ],
  // Onglet Astuces : l'essentiel des réglages, à relire sur place.
  astuces: [
    { id: 'reg', titre: 'Réglages de base', items: [
      'Tout en 50 i/s, mode PAL. Ralentis en 100 i/s.',
      'Obturateur 1/100 s (180°) sur les deux caméras.',
      'A7S III : XAVC HS 4K 50p, 4:2:2 10 bits, S-Log3 / S-Gamut3.Cine.',
      'iPhone + SSD : ProRes 422 HQ, Apple Log.',
      'iPhone à la main : HEVC Apple Log 10 bits, en interne.',
      'iPhone : Vidéo HDR désactivée, tout filmer dans Blackmagic Camera.' ] },
    { id: 'sony', titre: 'Exposition Sony', items: [
      'Gamma Display Assist activé pour voir l’image contrastée.',
      'Zébra C1 « 94+ » : hautes lumières cramées. Toujours actif.',
      'Zébra C2 « Stdrd+Gamme 55 ± 5 » : peau claire, côté éclairé du visage.',
      'De jour : ISO 640, exposition +0,5 à +1 diaph.',
      'Peaux foncées : 40 à 50 %, normal qu’elles n’aient pas de zébra.',
      'Scène contrastée : protéger d’abord les hautes lumières.',
      'Plein soleil : filtre ND variable pour rester vers f/2.8-f/4.' ] },
    { id: 'iph', titre: 'Exposition iPhone', items: [
      'Verrouiller ISO et obturateur, jamais d’exposition auto.',
      'LUT d’affichage Apple Log → Rec.709.',
      'Fausses couleurs : rose = peau, vert = gris moyen, rouge = cramé.',
      'Zébra de départ : 50 à 60 % sur la peau (à caler sur le Sony).',
      'ISO jusqu’à ~400 propre, ~800 correct, 1600 en dépannage.',
      'Basse lumière : objectif principal seulement, sinon l’A7S III.',
      'Pas de diaphragme : filtre ND sur l’objectif en plein soleil.' ] },
    { id: 'nuit', titre: 'Basse lumière Sony', items: [
      'ISO 12 800 (2e ISO natif), plus propre que 3200 ou 6400.',
      'Jusqu’à ~25 600, voire 51 200 en dépannage.',
      'Ouverture maximale, objectif lumineux.',
      '1/100 s ; 1/50 s possible sur un plan fixe.',
      'Exposition neutre, ne jamais sous-exposer.',
      'Feu d’artifice : ISO 640 à 1600, caméra calée, zébra C1.' ] },
    { id: 'kelvin', titre: 'Température de couleur', items: [
      'Plein soleil : 5600 K.',
      'Ombre, ciel couvert : 6000 à 6500 K.',
      'Lever et coucher du soleil : 5600 K, sans corriger.',
      'Intérieur chaud : 3200 à 3600 K.',
      'Mixte, LED, néons : 4300 à 5000 K.',
      'Nuit, feu, bougies : 3600 à 4000 K.',
      'Teinte à 0. Même valeur sur les deux caméras, en même temps.' ] },
    { id: 'raccord', titre: 'Raccord entre caméras', items: [
      'Même Kelvin, même obturateur, même cadence.',
      'Feuille blanche ou charte, 5 s par caméra, à chaque nouveau lieu.',
      'Clap au début de la journée pour la synchro.',
      'Heure des caméras calée à la seconde (heure indienne).' ] },
    { id: 'af', titre: 'Autofocus Sony', items: [
      'AF-C, zone Large ou Zone, détection des yeux humains.',
      'Suivi tactile : toucher le visage sur l’écran.',
      'Vitesse de transition AF : 3 ou 4.',
      'Sensibilité au changement de sujet : 3.',
      'Annuler le suivi : icône X ou centre de la molette.' ] },
    { id: 'stab', titre: 'Stabilisation', items: [
      'Sony à main levée : SteadyShot Active (léger recadrage).',
      'Sony posé ou calé : SteadyShot Off.',
      'iPhone posé ou calé : Standard.',
      'iPhone à main levée : Cinématique.',
      'Éviter la stabilisation dans DaVinci : trop lourde.' ] },
    { id: 'touches', titre: 'Touches Sony', items: [
      'C1 : zébras oui / non.',
      'C2 : niveau de zébra (C1 ↔ C2).',
      'C3 : Gamma Display Assist.',
      'Mêmes réglages sur les deux boîtiers (Enreg./Charger réglages).' ] },
    { id: 'photo', titre: 'Photos de groupe', items: [
      'iPhone de préférence : 48 Mpx, bon HDR, partage immédiat.',
      'Sur petit pied, retardateur + rafale.',
      'A7S III au safari (téléphones interdits) et la nuit.' ] }
  ],
  // Technique › Inventaire : matériel emporté, coché au départ et au retour.
  // Les objets ajoutés sur le téléphone sont gardés à part dans l'appli.
  categoriesInventaire: ['Documents', 'Caméras', 'Alimentation', 'Stockage', 'Lumière', 'Son', 'Informatique', 'Sacs', 'Perso'],
  inventaire: [
    { id: 'inv-iphone', nom: 'iPhone 17 Pro', qte: 1, cat: 'Caméras' },
    { id: 'inv-a7s', nom: 'Sony Alpha 7S III', qte: 1, cat: 'Caméras' },
    { id: 'inv-sigma', nom: 'Objectif Sigma 24-70 (monté sur l’A7S III)', qte: 1, cat: 'Caméras' },
    { id: 'inv-batt-a7s', nom: 'Batteries Sony A7S III', qte: 9, cat: 'Alimentation' },
    { id: 'inv-batt-ext', nom: 'Batterie externe', qte: 1, cat: 'Alimentation' },
    { id: 'inv-chg-sony', nom: 'Chargeur de batteries Sony', qte: 3, cat: 'Alimentation' },
    { id: 'inv-chg-ipad', nom: 'Chargeur iPad + câble', qte: 1, cat: 'Alimentation' },
    { id: 'inv-chg-iphone', nom: 'Chargeur iPhone + câble', qte: 1, cat: 'Alimentation' },
    { id: 'inv-chg-mac', nom: 'Chargeur 96 W (hub, iPad) + câble USB-C', qte: 1, cat: 'Alimentation' },
    { id: 'inv-adapt-inde', nom: 'Adaptateur électrique Inde', qte: 1, cat: 'Alimentation' },
    { id: 'inv-sd', nom: 'Cartes SD Tough 256 Go', qte: 3, cat: 'Stockage' },
    { id: 'inv-phone-ssd', nom: 'Phone SSD 1 To (iPhone)', qte: 2, cat: 'Stockage' },
    { id: 'inv-ssd-2to', nom: 'SSD 2 To (iPhone)', qte: 1, cat: 'Stockage' },
    { id: 'inv-derusher', nom: 'Derusher', qte: 3, cat: 'Stockage' },
    { id: 'inv-minette', nom: 'Minette LED', qte: 1, cat: 'Lumière' },
    { id: 'inv-djimic', nom: 'DJI Mic Pro', qte: 1, cat: 'Son' },
    { id: 'inv-ipad', nom: 'iPad', qte: 1, cat: 'Informatique' },
    { id: 'inv-hub', nom: 'Hub USB-C', qte: 1, cat: 'Informatique' },
    { id: 'inv-adapt-usbc', nom: 'Adaptateur USB-C', qte: 1, cat: 'Informatique' },
    { id: 'inv-sac-a7s', nom: 'Sac Alpha 7S III', qte: 1, cat: 'Sacs' },
    { id: 'inv-housse-ipad', nom: 'Housse iPad', qte: 1, cat: 'Sacs' },
    { id: 'inv-switch', nom: 'Switch', qte: 1, cat: 'Perso' },
    { id: 'inv-airpods', nom: 'AirPods', qte: 1, cat: 'Perso' },
    { id: 'inv-ecouteurs', nom: 'Écouteurs filaires', qte: 1, cat: 'Perso' },
    { id: 'inv-lunettes', nom: 'Lunettes', qte: 1, cat: 'Perso' },
    { id: 'inv-lunettes-soleil', nom: 'Lunettes de soleil', qte: 1, cat: 'Perso' },
    { id: 'inv-casquette', nom: 'Casquette', qte: 1, cat: 'Perso' },
    { id: 'inv-visa', nom: 'Visa', qte: 1, cat: 'Documents' },
    { id: 'inv-billet', nom: 'Billet d’avion', qte: 1, cat: 'Documents' }
  ],
  // Technique › Infos
  infos: {
    documents: [
      { titre: 'Programme définitif', fichier: 'docs/programme-trophee-2026-def.pdf', detail: 'PDF · 8 pages · version du 5 déc. · disponible hors connexion' },
      { titre: 'Carnet de voyage', fichier: 'docs/carnet-voyage-trophee-2026.pdf', detail: 'PDF · 8 pages · disponible hors connexion' },
      { titre: 'Liste du matériel (douane)', fichier: 'docs/liste-materiel-tournage.pdf', detail: 'PDF · 1 page · FR/EN · valeur estimée 9 329 €' }
    ],
    vols: [
      { sens: 'Aller · samedi 5 déc.', vol: 'AI 142', trajet: 'Paris CDG 20h35 → Delhi 10h40 (+1)' },
      { sens: 'Retour · vendredi 11 déc.', vol: 'AI 143', trajet: 'Delhi 12h45 → Paris CDG (arrivée à vérifier sur le billet)' }
    ],
    volsNote: 'Horaires susceptibles d’être modifiés par la compagnie.',
    contacts: [
      { titre: 'Premier hôtel · Taj Agra', lignes: ['Taj East Gate Road, 282001 Agra', '+91 56223 35555'] },
      { titre: 'Réceptif SITA', lignes: ['Tower B, Delta Square, M.G. Road, Sector 25', 'Gurgaon 122001, Haryana'] },
      { titre: 'Contacts sur place', lignes: ['Morgane David · 06 37 03 27 33', 'Sasha Pereira · 06 30 94 25 87', 'Jean-Noël Esteve · 06 40 47 35 79'] }
    ],
    regles: [
      'Caméra non pro autorisée sur tout le parcours, sauf après la plateforme d’entrée du Taj Mahal.',
      'Rig autorisé seulement dans les lieux publics et à Samode Palace (privatisé).',
      'Rig interdit dans les hôtels, à l’intérieur des sites visités et pendant les safaris.',
      'Téléphones interdits au safari de Ranthambore (règle officielle, pas de fouille).',
      'Droit caméra à payer sur place : 20 à 200 INR par site, soit environ 0,20 à 1,85 € (1 € = 108 INR).',
      'Drone interdit dans les lieux publics en Inde.'
    ],
    reglesSource: 'Réponses de SITA par mail, 2 et 8 octobre 2026.',
    formalites: [
      'Visa : noms et prénoms exactement comme sur le passeport. Le passeport reste la référence.',
      'Passeport, visa et billet d’avion doivent être strictement identiques.',
      'Envoyer une copie du visa à Assurever dès son obtention.',
      'Formulaire e-Arrival et Self Declaration Form à remplir avant l’arrivée.',
      'Visio obligatoire le vendredi 4 déc., session à 9h00 ou à 13h00.'
    ]
  },
  // Onglet Montage : l'ours. Durées en secondes. « chapitre » relie aux moments de data.jours.
  montage: [
    { id: 'intro', titre: 'Intro bande-annonce', duree: 25, desc: 'Plans d’1 s calés sur la musique, pris dans tout le voyage.', pepites: true },
    { id: 'dirigeants', titre: 'Interview dirigeants', duree: 40, desc: 'Le sens du Trophée, les enjeux, un merci.', chapitres: ['Interviews'], interviews: ['Dirigeant'] },
    { id: 'c1', titre: '1 · Arrivée, train pour Agra', duree: 30, chapitres: ['1 · Arrivée'] },
    { id: 'c2', titre: '2 · Taj Mahal à l’aube', duree: 50, fort: true, chapitres: ['2 · Taj Mahal'] },
    { id: 'c3', titre: '3 · Route du Rajasthan', duree: 15, chapitres: ['3 · Route'] },
    { id: 'c4', titre: '4 · Safaris Ranthambore', duree: 55, fort: true, chapitres: ['4 · Safaris'] },
    { id: 'c5', titre: '5 · Jaipur en tuk-tuk rose', duree: 25, chapitres: ['5 · Jaipur'] },
    { id: 'c6', titre: '6 · Soirée Rajput à Samode', duree: 55, fort: true, chapitres: ['6 · Samode'] },
    { id: 'c7', titre: '7 · Amber et Dera Amer', duree: 45, chapitres: ['7 · Amber'] },
    { id: 'c8', titre: '8 · Vieux Delhi et temples', duree: 40, chapitres: ['8 · Delhi'] },
    { id: 'c9', titre: '9 · Soirée de clôture', duree: 25, chapitres: ['9 · Clôture'] },
    { id: 'final', titre: 'Final et retour', duree: 35, desc: 'Apothéose des meilleures images, puis le retour.', chapitres: ['Final'], pepites: true }
  ],
  interviews: [
    { id: 'i1', nom: '[NOM]', cat: 'Agence', role: 'Agence de voyage, [VILLE]', ou: 'Train Delhi → Agra', jour: 'j1' },
    { id: 'i2', nom: '[NOM]', cat: 'VIP', role: '[FONCTION]', ou: 'Terrasse d’Umaid Palace', jour: 'j2' },
    { id: 'i3', nom: '[NOM]', cat: 'Agence', role: 'Agence de voyage, [VILLE]', ou: 'Retour de safari', jour: 'j2' },
    { id: 'i4', nom: '[NOM]', cat: 'VIP', role: '[FONCTION]', ou: 'Dera Amer', jour: 'j4' },
    { id: 'i5', nom: '[NOM]', cat: 'Dirigeant', role: 'Direction Assurever', ou: 'The Imperial, après-midi', jour: 'j5' },
    { id: 'i6', nom: '[NOM]', cat: 'Dirigeant', role: 'Direction Assurever', ou: 'The Imperial, après-midi', jour: 'j5' },
    { id: 'i7', nom: '[NOM]', cat: 'Commercial', role: 'Commercial Assurever', ou: 'The Imperial, après-midi', jour: 'j5' }
  ]
};
