// ===== V0.90 : journal des versions + page « NOUVEAUTÉS » (affichée à la première ouverture après une mise à jour, automatique ou manuelle) =====
// À CHAQUE VERSION : ajouter une entrée EN TÊTE de CHANGES (la page lit ce tableau ; docs/releases/vX.XX.md reste le texte de la release GitHub).
const CHANGES=[
 {v:'0.97',t:'Skin et arme de l\'Avent secrets',l:[
  'Le skin et l\'arme exclusive du calendrier sont maintenant cachés (silhouette et « ? ») jusqu\'à ce que tu les débloques.',
  'Ils n\'apparaissent plus ni dans l\'arsenal ni dans les notes de version avant d\'être gagnés.']},
 {v:'0.96',t:'Calendrier : surprises cachées',l:[
  'Les cases fermées du calendrier de l\'Avent affichent un « ? » : plus de récompense dévoilée avant l\'ouverture.',
  'L\'arme surprise reste cachée dans l\'arsenal tant que tu ne l\'as pas gagnée.']},
 {v:'0.95',t:'Signature By C02',l:[
  'L\'installateur Windows et l\'APK Android sont maintenant signés au nom de l\'éditeur « By C02 » (C02 Team).']},
 {v:'0.94',t:'Applications Windows et Android + bouton Avent',l:[
  'Installateur Windows (.exe) et application Android (APK) à télécharger sur la page des releases GitHub : le jeu est embarqué, il marche hors ligne.',
  'Nouveau bouton du calendrier de l\'Avent : un petit calendrier-cadeau rouge et or, avec guirlande qui clignote et mini-cases qui s\'allument selon ta progression.']},
 {v:'0.93',t:'Anti-triche 1.3 et petits boutons du menu',l:[
  'Nouveau menu : cinq petits boutons en bas à droite (nouveautés, mise à jour, langue en drapeau, plein écran, quitter). Le nom s\'affiche au survol.',
  'Anti-triche C02 v1.3 : contrôle du calendrier (une case ne s\'ouvre pas avant son jour), du skin et des armes exclusives, protection des fonctions et des données de l\'Avent.',
  'Le coffre de sauvegarde ne prend plus de retard quand on enregistre plusieurs fois de suite (évite de perdre la dernière case ouverte si on quitte vite).']},
 {v:'0.92',t:'Bouton INSTALLER toujours visible',l:[
  'Le bouton INSTALLER est maintenant toujours dans le menu : il explique quoi faire selon ton appareil, et indique « INSTALLÉ » une fois le jeu installé.',
  'Ouvert depuis un fichier local, il te dit d\'ouvrir le jeu depuis son adresse web (l\'installation et le hors ligne en ont besoin).']},
 {v:'0.91',t:'Correctif iPhone : touches décalées',l:[
  'Calendrier de l\'Avent et page Nouveautés : sur les écrans larges (iPhone, téléphones récents), le toucher tombait à côté de la case visée. C\'est corrigé.']},
 {v:'0.90',t:'Hors ligne, installation et page Nouveautés',l:[
  'Le jeu fonctionne maintenant sans connexion : une fois ouvert en ligne, tout est gardé sur ton appareil.',
  'Installable sur n\'importe quel appareil (téléphone, tablette, PC) : bouton INSTALLER dans le menu.',
  'La sauvegarde reste dans le stockage interne de l\'appareil (protégée contre l\'effacement quand c\'est possible).',
  'Cette page s\'affiche à chaque mise à jour pour te dire ce qui a changé. Retrouve-la avec le bouton NOUVEAUTÉS.']},
 {v:'0.89',t:'Calendrier jusqu\'au 1er janvier + une surprise',l:[
  'Le calendrier de l\'Avent passe à 32 cases : jusqu\'au 1er janvier.',
  'Une arme exclusive surprise est cachée dans une des nouvelles cases. À toi de la trouver !']},
 {v:'0.88',t:'Skin exclusif de l\'Avent complet',l:[
  'Le skin exclusif existe en versions homme, femme et exagérées, avec ses propres animations.',
  'Une arme exclusive l\'accompagne.']},
 {v:'0.87',t:'Calendrier de l\'Avent et skin exclusif',l:[
  'Calendrier de l\'Avent : une case par jour, avec une surprise dans chacune.',
  'Un skin exclusif surprise pour ceux qui ouvrent au moins 3 cases avant le 25 décembre.',
  'iPhone : le son marche avec le mode silencieux, volume de la musique, aide d\'installation sur l\'écran d\'accueil.']},
 {v:'0.86',t:'Le jeu web devient 100 % 2D',l:[
  'La version 3D et VR quitte le jeu web : elle devient un projet séparé.',
  'Le jeu 2D est plus léger et plus rapide à charger.']},
];
const WN={page:0,list:[],from:'',to:''};
function wnOpen(from){                                                    // from : ancienne version (affiche tout ce qui est plus récent) ; vide : les dernières nouveautés
  const L=from?CHANGES.filter(c=>verCmp(c.v,from)>0&&verCmp(c.v,GAME_VERSION)<=0):CHANGES.slice(0,4);
  if(!L.length) return false;
  save.seenNews=GAME_VERSION;try{persist()}catch(e){}
  WN.list=L.slice(0,6);WN.page=0;WN.from=from||'';WN.to=GAME_VERSION;state='whatsnew';return true;
}
function wnWrap(txt,w){const out=[];let line='';for(const word of txt.split(' ')){const t=line?line+' '+word:word;if(ctx.measureText(t).width>w&&line){out.push(line);line=word}else line=t}if(line) out.push(line);return out}
function drawWhatsNew(){
  ctx.fillStyle='#000000e6';ctx.fillRect(0,0,W,H);barbed(0,W,12,.8);ctx.textAlign='left';
  ctx.fillStyle='#000';ctx.font='400 40px '+TITLE;ctx.fillText('NOUVEAUTÉS',43,71);ctx.fillStyle='#e9e1d0';ctx.fillText('NOUVEAUTÉS',40,68);ctx.fillStyle='#7a2c1c';ctx.fillRect(40,76,170,3);
  const n=WN.list.length,e=WN.list[Math.min(WN.page,n-1)];
  ctx.fillStyle='#b9b1a6';ctx.font='500 15px '+FONT;
  ctx.fillText(WN.from?'Mise à jour installée : V'+WN.from+'  →  V'+WN.to:'Version actuelle : V'+GAME_VERSION,40,100,W-80);
  if(!e) return;
  const bx=40,by=116,bw=W-80,bh=H-116-100;
  panel(bx,by,bw,bh,{grunge:.8,norivets:true,edge:'#e0a526'});
  ctx.fillStyle='#e0a526';ctx.font='400 30px '+TITLE;ctx.fillText('V'+e.v,bx+24,by+46);
  ctx.fillStyle='#f2efe8';ctx.font='700 22px '+FONT;ctx.fillText(e.t,bx+120,by+44,bw-150);
  ctx.fillStyle='#4a3a2e';ctx.fillRect(bx+24,by+58,bw-48,2);
  let y=by+92;ctx.font='500 17px '+FONT;
  for(const it of e.l){
    const ls=wnWrap(it,bw-90);ctx.fillStyle='#e0a526';ctx.fillText('▸',bx+26,y);ctx.fillStyle='#e9e1d0';
    for(const s of ls){ctx.fillText(s,bx+52,y);y+=25}
    y+=8;
  }
  if(n>1){
    ctx.fillStyle='#8a8178';ctx.font='500 14px '+FONT;ctx.fillText('Version '+(WN.page+1)+' sur '+n+(WN.page===0?'  ·  la plus récente':''),270,H-60,260);
    btn(menuRects,40,H-84,90,44,'◀',{act:()=>{WN.page=(WN.page+n-1)%n},size:20});
    btn(menuRects,140,H-84,90,44,'▶',{act:()=>{WN.page=(WN.page+1)%n},size:20});
  }
  btn(menuRects,W-250,H-86,210,44,'CONTINUER',{act:()=>{state='menu';ctx.textAlign='left'},size:20});
}
