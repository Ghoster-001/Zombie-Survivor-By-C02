<p align="center"><a href="https://ghoster-001.github.io/Zombie-Survivor-By-C02/"><img src="assets/logo.png" width="260" alt="The Infected Grounds - Zombies Siege - cliquer pour jouer"></a></p>

# The Infected Grounds — Zombies Siege

*By C02*

<p align="center"><a href="https://ghoster-001.github.io/Zombie-Survivor-By-C02/"><b>▶ JOUER AU JEU</b></a></p>

Shooter de survie zombie en vue de côté, jouable dans le navigateur (HTML5 canvas, JavaScript pur, découpé en modules dans `js/`).

## Les trois jeux

Le projet est découpé en trois jeux séparés :

| Jeu | Où | État |
|---|---|---|
| **2D web** (ce dépôt, branche `main`) | navigateur, mobile | terminé ; mises à jour plus tard |
| **3D PC** (Rust / Bevy, Steam) | branche `rust-3d` (à déplacer dans son propre dépôt) | en développement |
| **VR** | plus tard | — |

L'ancien mode 3D/VR du navigateur (jusqu'à la V0.85) est conservé sur la branche `archive-web-3d`.

## Lancer le jeu
Joue en ligne : https://ghoster-001.github.io/Zombie-Survivor-By-C02/

Ou télécharge le dépôt et ouvre `index.html` dans un navigateur moderne (le dossier `js/` doit rester à côté).

## Structure du projet

`index.html` contient la page, le style et la liste des scripts ; le code est dans `js/` (scripts classiques chargés dans l'ordre, ils partagent la même portée globale, donc aucun serveur ni bundler n'est nécessaire).

| Fichier | Contenu |
|---|---|
| `core`, `weapons-data`, `maps` | base du jeu, armes, cartes et difficultés |
| `anticheat`, `vault` | C02 Anti-Cheat et coffre chiffré de la sauvegarde |
| `events`, `items-shop`, `audio`, `gameplay`, `update`, `render2d` | événements, boutique, sons, combat, boucle de jeu, rendu 2D |
| `ui-theme`, `xmas-theme`, `weapon-art`, `boosts`, `controls`, `nightmare`, `playhub` | interface, armes dessinées, boosts, commandes tactiles/manettes, Nightmare, page Jouer |
| `advent` | calendrier de l'Avent (1er décembre → 1er janvier) et skin exclusif surprise |
| `multiplayer`, `remote-play`, `profile`, `updater` | multijoueur 2D, écran partagé, profil, mises à jour |
| `main` | optimisations et démarrage |

Changer de version : `python3 tools/bump-version.py 0.78` (met à jour `GAME_VERSION` et le `?v=` des scripts pour éviter les fichiers périmés en cache).

## Contenu
- **Skin et arme de l'Avent secrets (V0.97)** : silhouette et « ? » jusqu'au déblocage
- **Calendrier : surprises cachées (V0.96)** : « ? » sur les cases fermées, récompenses non dévoilées
- **Signature By C02 (V0.95)** : éditeur « By C02 » sur l'installateur Windows et l'APK
- **Applications Windows (.exe) et Android (APK) (V0.94)** : compilées par GitHub à chaque release (`.github/workflows/build-apps.yml`, voir `docs/APPS.md`) ; nouveau bouton du calendrier de l'Avent
- **Anti-triche v1.3 et petits boutons (V0.93)** : calendrier, skin et armes exclusives contrôlés ; coffre sans retard ; nouveautés, mise à jour, langue, plein écran et quitter en petites icônes
- **INSTALLER toujours visible (V0.92)** : explique la marche à suivre selon l'appareil (installé, fichier local, iPhone, navigateur)
- **Correctif écrans larges (V0.91)** : le toucher du calendrier de l'Avent était décalé sur iPhone, corrigé
- **Hors ligne, installation, Nouveautés (V0.90)** : service worker (`sw.js`) pour jouer sans connexion, bouton INSTALLER (Chrome/Edge/Android, aide iPhone/Safari/Firefox), page « Nouveautés » à chaque mise à jour (journal dans `js/changelog.js` : ajouter une entrée à chaque version)
- **Calendrier jusqu'au 1er janvier (V0.89)** : 32 cases ; une arme exclusive surprise est cachée dans l'une d'elles
- **Skin exclusif de l'Avent complet (V0.88)** : animations propres au personnage, versions homme/femme/exagérées, arme exclusive qui l'accompagne
- **Calendrier de l'Avent (V0.87)** : 25 cases du 1er au 25 décembre (une surprise dans chaque case) ; une case s'ouvre à partir de son jour et reste ouvrable jusqu'au 25 ; **skin exclusif surprise** pour tous ceux qui ouvrent au moins 3 cases, à réclamer à partir du 25 décembre 2026 ; la date de référence est protégée (horloge reculée ignorée, heure du serveur en ligne)
- **iPhone (V0.87)** : le son passe même avec le commutateur silencieux, le volume de la musique fonctionne, bouton d'aide « Sur l'écran d'accueil » à la place du plein écran (absent sur iPhone), jeu installable en plein écran avec icône (manifeste + balises Apple)
- Couteau en arme principale, armes à feu trouvées dans des caisses larguées du ciel (munitions ou durée limitée)
- ~100 armes à débloquer par niveau et par prix, 4 améliorations par arme, skins de couleur
- Zombies de plus en plus forts à chaque vague, vie max améliorable dans le menu
- Personnalisation du personnage : 7 tenues homme / femme (morphologie normale ou exagérée), couleurs de peau, cheveux et vêtements
- Sons synthétisés : chaque arme a son propre son, inspiré de son calibre, de son canon et de son mécanisme (réglage du volume dans Options)
- Musique de fond en boucle (curseur de volume et bouton on/off dans Options)
- 8 bonus lâchés par les zombies : soin, bouclier, dégâts x2, cadence, gel, frappe aérienne, tourelle, butin
- Menu pause (Échap : continuer, paramètres, quitter avec confirmation) ; P fige le jeu sans menu
- Mode Entraînement : toutes les armes au maximum, arme principale au choix, rien n'est sauvegardé
- Deux barres d'XP : niveau de jeu (global) et niveau du personnage (par partie) ; chaque niveau donne un bonus stocké, utilisable à la demande (touche Q)
- Caisses du ciel : tirage au sort uniforme parmi les armes à feu débloquées, le kit de soin et le bouclier
- 25 langues (détection automatique de la langue de l'appareil, changement depuis le menu principal avec les drapeaux)
- Mobile : boutons tactiles (déplacement, saut, tir), toucher sur les caisses et les bonus ; la zone de jeu s'adapte au format de l'écran (jusqu'aux bords, sans bandes noires)
- Manettes : onglet « Manettes connectées » pour activer / désactiver chaque manette (volant, casque, périphérique virtuel…), calibrage automatique au repos
- C02 Anti-Cheat v1.1 : contrôle des données des armes et zombies
- **Matériaux réalistes (V0.78, profils ÉLEVÉ et plus)** : relief des briques, du béton, de l'asphalte et des trottoirs (cartes de relief générées par code), rugosité, pools et cônes de lumière sous les lampadaires, éblouissement du soleil quand il est visible
- **Décor destructible (V0.85)** : voitures (explosion, réaction en chaîne, épave calcinée qui brûle), feux tricolores, lampadaires (la lumière s'éteint), bouches d'incendie (jet d'eau), bancs, poubelles, bennes, cartons, buissons, tonneaux (les tonneaux en feu explosent), arbres et meubles ; les murs des immeubles restent intacts ; balles, explosions et coups de mêlée ; synchronisé en multijoueur
- **Optimisation (V0.82)** : objets fixes fusionnés (3 à 4,5 fois moins d'appels de rendu), zombies allégés, distance de vue, résolution, ombres et effets adaptés à chaque profil graphique pour les petits appareils
- **8 nouvelles tenues (V0.81)** : médecin, pompier, policier, agent, bûcheron, pilote, punk, camouflage neige
- Menu principal simplifié (Jouer, Personnalisation, Boutique, Options, Quitter) : la page **JOUER** propose Solo, Multijoueur, Nightmare solo, Nightmare multi (coop), Entraînement et Arsenal
- **Mode NIGHTMARE** (dispo dès le début) : une arme par catégorie changée à la molette (haut = suivante, bas = précédente, configurable), munitions illimitées, vagues infinies de zombies ultra forts ; bonus désactivables (gains ×10 sans, ×9 avec)
- **Skins** : tous les zombies (et animaux) jouables, skin Sapin de Noël aux guirlandes clignotantes, personnage plus détaillé
- **C02 Anti-Cheat v1.2** : coffre chiffré de la sauvegarde (AES-GCM, clé non extractable liée à l'appareil) — un éditeur de sauvegarde peut modifier le fichier mais la modification est annulée au démarrage ; exports signés par l'appareil (les sauvegardes d'une mise à jour antérieure restent importables) ; contrôle des données des armes et zombies
- Visée souris ou tir dans la direction du déplacement, touches configurables, pause (Échap / P)
- Cartes (6), difficultés, boss toutes les 5 manches, manche finale du magicien qui débloque la carte suivante
- Boosts améliorables (24 types : barricade, nounours piégé, mines, drone, molotov…), roulette du jour, Seconde vie
- Graphismes : profils AUTO / ÉCO à EXTRÊME, limite de FPS jusqu'au taux de l'écran, compteur FPS déplaçable, animations réductibles, luminosité
- Commandes : boutons tactiles personnalisables (mode immortel), manettes (Xbox, PlayStation, Switch Pro), téléphone utilisable comme manette
- **Multijoueur coopératif (2 à 4 joueurs)** : un hôte crée un salon (code), les invités le rejoignent et se mettent « prêt » ; l'hôte choisit la carte et la difficulté ; chacun garde sa progression ; caisses au premier arrivé, cadeaux de Noël partagés
- **Remote Play** : 2 à 4 joueurs sur le même écran (non divisé, carte fixe), chacun avec son téléphone (code par joueur, choix du personnage parmi 53 avatars) ; vie, armes et bonus s'affichent sur chaque téléphone ; XP et crédits reviennent au compte principal
- Profil : 53 avatars prédéfinis et pseudo modifiable depuis le menu principal
- Mises à jour : bouton de recherche et d'installation, recherche automatique à chaque passage par le menu, progression conservée
- **C02 Anti-Cheat** : signature de la sauvegarde, détection des valeurs impossibles et des modifications en partie, horloge surveillée, profil et gains signés en multijoueur (page dédiée dans Options → Données)

Jeu et graphismes originaux, inspirés par le genre des shooters de survie.

## Crédits

