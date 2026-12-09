// ===== V0.87 : calendrier de l'Avent (1er décembre → 1er janvier : 32 cases ; V0.88 : case 26 = arme exclusive) + skin exclusif GARDIEN DE NOËL =====
// Une case par jour, ouvrable à partir de son jour et jusqu'au 25 décembre (rattrapage possible).
// Skin exclusif : 3 cases ouvertes minimum, réclamable à partir du 25 décembre 2026.
const ADV_YEAR=2026,ADV_SKIN='noel26',ADV_MIN=3;
const ADV_R=[                                                            // cadeau de chaque jour (index 0 = 1er décembre)
  {t:'money',v:100},{t:'xp',v:100},{t:'money',v:150},{t:'spin'},{t:'money',v:200},
  {t:'xp',v:150},{t:'money',v:250},{t:'spin'},{t:'money',v:300},{t:'xp',v:200},
  {t:'money',v:350},{t:'gold'},{t:'money',v:400},{t:'xp',v:250},{t:'spin'},
  {t:'money',v:450},{t:'xp',v:300},{t:'money',v:500},{t:'spin'},{t:'money',v:600},
  {t:'xp',v:400},{t:'gold'},{t:'money',v:800},{t:'money',v:1500},{t:'money',v:2500},
  {t:'gun'},{t:'money',v:500},{t:'xp',v:500},{t:'spin'},{t:'money',v:700},{t:'gold'},{t:'money',v:3000}];   // 26 déc. : arme exclusive · 27 → 31 déc. · 32 = 1er janvier
const ADV_N=32,ADV_CANE='Canne Lance-Rennes',advCaneIdx=()=>WEAPONS.findIndex(w=>w.name===ADV_CANE);
const advDayLab=d=>d<=31?String(d):'1 JAN',advDayDate=d=>d<=31?d+' décembre':'1er janvier';
const ADV={off:0,fake:null,pop:null,popT:0,sel:0,msg:'',msgT:0,synced:false};
const advRName=r=>r.t==='money'?'$'+r.v:r.t==='xp'?'+'+r.v+' XP':r.t==='spin'?'TIRAGE':r.t==='gun'?'ARME':'BOOST OR';
const advRText=r=>r.t==='money'?'+$'+r.v+' ajoutés à ta banque':r.t==='xp'?'+'+r.v+' XP de niveau de jeu':r.t==='spin'?'Un tirage gratuit de la roulette du jour':r.t==='gun'?'Arme exclusive : CANNE LANCE-RENNES (1 munition, tombe rarement du ciel)':'Un boost doré pour ta prochaine partie (niveau +2)';

// Heure du serveur (en ligne) : empêche d'ouvrir les cases à l'avance en avançant l'horloge de l'appareil
function advSync(){
  if(ADV.synced||!/^https?:/.test(location.protocol)||typeof fetch!=='function') return;
  ADV.synced=true;
  try{fetch(location.pathname,{method:'HEAD',cache:'no-store'}).then(r=>{const d=Date.parse(r.headers.get('date')||'');if(d&&isFinite(d)){const o=d-Date.now();ADV.off=Math.abs(o)>6e5?o:0}}).catch(()=>{})}catch(e){}
}
function advDate(){                                                      // date de référence {y,m,d}
  if(ADV.fake&&(location.protocol==='file:'||/^(localhost|127\.)/.test(location.hostname))) return ADV.fake;
  let ts=Date.now()+ADV.off;const a=save.adv;
  if(a&&a.seen&&ts<a.seen-216e5) ts=a.seen;                               // horloge reculée : on garde la dernière date vue
  const d=new Date(ts);return{y:d.getFullYear(),m:d.getMonth()+1,d:d.getDate()};
}
const advDayNum=t=>t.y*10000+t.m*100+t.d;
function advIdx(t){                                                      // numéro de la dernière case ouvrable ce jour-là (0 avant le 1er déc., 32 le 1er janvier)
  t=t||advDate();const n=advDayNum(t);
  if(n<ADV_YEAR*10000+1201) return 0;
  if(n<=ADV_YEAR*10000+1231) return t.d;
  return n===(ADV_YEAR+1)*10000+101?ADV_N:99;
}
function advPhase(t){                                                    // 'wait' (avant le 1er déc.) · 'open' (1er déc. → 1er janv.) · 'over' (après)
  const i=advIdx(t);return i===0?'wait':i<=ADV_N?'open':'over';
}
function advRoll(){                                                      // nouvelle année : le calendrier repart de zéro
  const t=advDate(),a=save.adv;if(advPhase(t)==='open'&&a.y!==ADV_YEAR){a.y=ADV_YEAR;a.o={}}
}
const advCount=()=>Object.keys(save.adv.o||{}).length,advCount25=()=>Object.keys(save.adv.o||{}).filter(k=>k<=25).length;   // le skin ne compte que les cases du 1er au 25
const advSkinIdx=()=>OUTFITS.findIndex(o=>o.id===ADV_SKIN);
const ADV_GUN='Sceptre de Givre',advGunIdx=()=>WEAPONS.findIndex(w=>w.name===ADV_GUN);
const advSkinOwned=()=>!!save.skinsOwned[ADV_SKIN];
function advSkinReady(t){t=t||advDate();return t.y>ADV_YEAR||(t.y===ADV_YEAR&&t.m===12&&t.d>=25)}
function advGrantGun(){                                                  // l'arme exclusive vient avec le skin
  if(advSkinOwned()&&advGunIdx()>=0&&!save.own[ADV_GUN]){save.own[ADV_GUN]=true;persist()}
}
function advStartGear(){                                                 // le Gardien de Noël démarre chaque partie avec son Sceptre de Givre (50 charges)
  if(training||(typeof NM!=='undefined'&&NM.on)||!advSkinOwned()||save.look.outfit!==advSkinIdx()) return;
  advGrantGun();const wi=advGunIdx();if(wi<0) return;
  player.gun={w:wi,ammo:50,time:0,a0:50,t0:0};player.w=wi;
}
function advCaneRoll(c){                                                 // caisse du ciel : rarement (3,5 %) la Canne Lance-Rennes, une seule munition, seulement si la case du 26 a été ouverte
  const i=advCaneIdx();
  if(i>=0&&save.own[ADV_CANE]&&!training&&!c.sup&&Math.random()<.035){c.w=i;c.ammo=1;c.time=0;return true}
  return false}
const advSkinOK=()=>save.adv.y===ADV_YEAR&&advCount25()>=ADV_MIN;
function advCanOpen(day){const t=advDate();return advPhase(t)==='open'&&day>=1&&day<=ADV_N&&day<=advIdx(t)&&!save.adv.o[day]}
function advNotif(){                                                     // pastille rouge dans le menu : une case à ouvrir ou le skin à réclamer
  try{const t=advDate();if(advPhase(t)==='open'){for(let d=1;d<=advIdx(t)&&d<=ADV_N;d++) if(!save.adv.o[d]) return true}
    return advSkinReady(t)&&advSkinOK()&&!advSkinOwned()}catch(e){return false}
}
const advVisible=()=>{try{const t=advDate();return advPhase(t)==='open'||advNotif()}catch(e){return false}};

function advPop(title,sub,col){ADV.pop={title,sub,col:col||'#ffd45a'};ADV.popT=0}
function advOpen(day){
  if(!advCanOpen(day)){
    const t=advDate();ADV.msg=advPhase(t)==='wait'?'Le calendrier ouvre le 1er décembre':save.adv.o[day]?'Case déjà ouverte':advPhase(t)==='over'?'Le calendrier est terminé':'Pas encore : cette case s\'ouvre le '+advDayDate(day);
    ADV.msgT=140;sfx('hurt');return}
  advRoll();const r=ADV_R[day-1],t=advDate();let txt=advRText(r);
  if(r.t==='money') save.bank+=r.v;
  else if(r.t==='xp') save.xp+=r.v;
  else if(r.t==='spin') save.daily.last=0;
  else if(r.t==='gun'){save.own[ADV_CANE]=true}
  else{                                                                  // boost doré : seulement si aucun boost du jour n'attend, sinon l'équivalent en argent
    const ids=BKEYS();
    if(!save.daily.pend&&ids.length){const id=ids[Math.floor(Math.random()*ids.length)];save.daily.pend={id,gold:true};txt='Boost doré du jour : '+id.toUpperCase()+' (niveau +2 à ta prochaine partie)'}
    else{save.bank+=300;txt='+$300 (un boost du jour attend déjà)'}
  }
  save.adv.o[day]=advIdx(t)||day;save.adv.seen=Math.max(save.adv.seen|0,Date.now());
  persist();sfx('buy');
  advPop('CASE '+day+' OUVERTE',advRName(r)+'  ·  '+txt);
}
function advClaimSkin(){
  const t=advDate(),i=advSkinIdx();
  if(advSkinOwned()){const L=save.look;L.outfit=i;L.top=L.pants=L.hat=L.shoes=null;prevO=-1;persist();sfx('click');ADV.msg='Gardien de Noël équipé !';ADV.msgT=140;return}
  if(!advSkinReady(t)){ADV.msg='Le skin se réclame à partir du 25 décembre';ADV.msgT=140;sfx('hurt');return}
  if(!advSkinOK()){ADV.msg='Il fallait ouvrir '+ADV_MIN+' cases minimum : rendez-vous l\'année prochaine';ADV.msgT=180;sfx('hurt');return}
  save.skinsOwned[ADV_SKIN]=true;save.own[ADV_GUN]=true;const L=save.look;L.outfit=i;L.top=L.pants=L.hat=L.shoes=null;prevO=-1;persist();sfx('buy');
  advPop('SKIN EXCLUSIF DÉBLOQUÉ','GARDIEN DE NOËL 2026  ·  + arme exclusive : SCEPTRE DE GIVRE  ·  skin équipé (PERSONNALISATION › FÊTES)','#9fd8ff');
}

// ----- écran du calendrier -----
function advDoor(x,y,w,h,day){
  const t=advDate(),open=!!save.adv.o[day],can=advCanOpen(day),today=advPhase(t)==='open'&&advIdx(t)===day,r=ADV_R[day-1];
  const hot=mouse.x>=x&&mouse.x<=x+w&&mouse.y>=y&&mouse.y<=y+h,pu=.5+.5*Math.sin(tick*.12);
  menuRects.push({x,y,w,h,act:()=>{ADV.sel=day;advOpen(day)}});
  const base=day>25?(day%2?'#1f3f6a':'#2a5a7a'):day%2?'#7a1a1c':'#1f5a34';
  if(open) panel(x,y,w,h,{top:'#1c2a1c',bot:'#0e160e',edge:'#4f7d3a',norivets:true});
  else if(can) panel(x,y,w,h,{top:hot?shade(base,.2):base,bot:shade(base,-.4),edge:today?'#ffd45a':hot?'#ff8a5a':'#a8553a',norivets:true});
  else panel(x,y,w,h,{top:'#26211e',bot:'#14100e',edge:'#3a2e26',norivets:true});
  if(today&&!open){ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(255,212,90,'+(.25+.35*pu).toFixed(2)+')';ctx.lineWidth=3;ctx.strokeRect(x-1,y-1,w+2,h+2);ctx.restore()}
  if(!open&&can){                                                        // ruban doré et nœud
    ctx.fillStyle='#e0b030';ctx.fillRect(x+w/2-5,y+2,10,h-4);ctx.fillRect(x+2,y+h/2-4,w-4,8);
    ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(x+w/2-5,y+2,3,h-4);
    ctx.fillStyle='#ffd45a';ctx.beginPath();ctx.ellipse(x+w/2-8,y+7,8,5,-.5,0,7);ctx.ellipse(x+w/2+8,y+7,8,5,.5,0,7);ctx.fill();ctx.fillStyle='#b8860b';ctx.beginPath();ctx.arc(x+w/2,y+8,3.5,0,7);ctx.fill()}
  ctx.textAlign='center';
  if(open){ctx.fillStyle='#9fd18a';ctx.font='700 13px '+FONT;ctx.fillText(day>25?advDayLab(day):'JOUR '+day,x+w/2,y+19);
    ctx.fillStyle='#f2efe8';ctx.font='700 '+(advRName(r).length>7?15:20)+'px '+FONT;ctx.fillText(advRName(r),x+w/2,y+h/2+(r.t==='gun'?10:12),w-10);
    ctx.fillStyle='#9fd18a';ctx.font='700 14px '+FONT;ctx.fillText('✓',x+w-12,y+17)}
  else{                                                                  // case fermée : la récompense reste secrète (?) ; le jour est écrit en petit
    const lock=!can,dl=advDayLab(day);ctx.strokeStyle='#000';ctx.lineWidth=4;
    ctx.font='700 13px '+FONT;ctx.fillStyle=lock?'#8a8178':'#fff3d6';ctx.textAlign='left';ctx.strokeText(dl,x+7,y+h-7);ctx.fillText(dl,x+7,y+h-7);ctx.textAlign='center';
    ctx.font='700 32px '+TITLE;ctx.fillStyle=lock?'#5a514a':'#fff';
    if(!lock){ctx.strokeText('?',x+w/2,y+h/2+12);ctx.fillText('?',x+w/2,y+h/2+12)}
    else{ctx.fillText('?',x+w/2,y+h/2+10);ctx.fillStyle='#4a4038';ctx.fillRect(x+w-20,y+h-18,13,9);ctx.strokeStyle='#4a4038';ctx.lineWidth=2.2;ctx.beginPath();ctx.arc(x+w-13.5,y+h-18,4.5,Math.PI,0);ctx.stroke()}}
  ctx.textAlign='left';
}
function drawAdvent(){
  advRoll();advSync();advGrantGun();
  const t=advDate(),ph=advPhase(t),L=save.look,n=advCount(),n25=advCount25(),i=advSkinIdx();
  ctx.fillStyle='#000000d8';ctx.fillRect(0,0,W,H);ctx.textAlign='left';barbed(0,W,12,.8);
  ctx.fillStyle='#000';ctx.font='400 38px '+TITLE;ctx.fillText('CALENDRIER DE L\'AVENT',43,61);ctx.fillStyle='#e9e1d0';ctx.fillText('CALENDRIER DE L\'AVENT',40,58);ctx.fillStyle='#7a2c1c';ctx.fillRect(40,66,200,3);
  ctx.textAlign='right';ctx.fillStyle='#e0a526';ctx.font='700 22px '+FONT;ctx.fillText('$'+save.bank,W-40,50);ctx.textAlign='left';
  ctx.fillStyle='#b9b1a6';ctx.font='500 15px '+FONT;
  ctx.fillText(ph==='open'?'Aujourd\'hui : '+advDayDate(advIdx(t))+'  ·  '+n+' case'+(n>1?'s':'')+' sur '+ADV_N+'  ·  cases manquées ouvrables jusqu\'au 1er janvier':ph==='wait'?'Le calendrier ouvre le 1er décembre.':'Le calendrier est terminé : '+n+' case'+(n>1?'s':'')+' ouverte'+(n>1?'s':'')+' sur '+ADV_N+'.',40,86,560);
  const gw=86,gh=58,gx=40,gy=98,pad=8;
  for(let d=1;d<=ADV_N;d++){const c=(d-1)%6,r=Math.floor((d-1)/6);advDoor(gx+c*(gw+pad),gy+r*(gh+pad-2),gw,gh,d)}
  // vitrine du skin exclusif
  const px=612,py=88,pw=308,ph2=380,own=advSkinOwned();
  panel(px,py,pw,ph2,{grunge:.8,norivets:true,edge:own?'#9fd8ff':'#4a3a2e'});
  const g=ctx.createRadialGradient(px+pw/2,py+200,10,px+pw/2,py+200,170);g.addColorStop(0,'rgba(120,200,255,.28)');g.addColorStop(1,'rgba(120,200,255,0)');ctx.fillStyle=g;ctx.fillRect(px+1,py+1,pw-2,ph2-2);
  ctx.fillStyle='#9fd8ff';ctx.font='700 14px '+FONT;ctx.textAlign='center';ctx.fillText('SKIN EXCLUSIF  ·  AVENT 2026',px+pw/2,py+22);
  ctx.fillStyle='#f2efe8';ctx.font='400 26px '+TITLE;ctx.fillText(own?(L.sex==='f'?'GARDIENNE DE NOËL':'GARDIEN DE NOËL'):'? ? ?  SECRET  ? ? ?',px+pw/2,py+50,pw-20);
  ctx.save();ctx.beginPath();ctx.rect(px+2,py+56,pw-4,214);ctx.clip();
  if(!own){                                                              // skin secret : silhouette sombre et point d'interrogation, révélé à la réclamation
    const cx=px+pw/2,pu=.5+.5*Math.sin(tick*.06);ctx.fillStyle='#0b1220';ctx.strokeStyle='rgba(159,216,255,'+(.35+.3*pu).toFixed(2)+')';ctx.lineWidth=2.5;
    ctx.beginPath();ctx.arc(cx,py+110,26,0,7);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(cx-34,py+150);ctx.quadraticCurveTo(cx,py+132,cx+34,py+150);ctx.lineTo(cx+40,py+250);ctx.lineTo(cx-40,py+250);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.moveTo(cx-30,py+86);ctx.quadraticCurveTo(cx-8,py+56,cx+34,py+84);ctx.lineTo(cx+26,py+96);ctx.lineTo(cx-26,py+96);ctx.closePath();ctx.fill();ctx.stroke();    // bonnet
    ctx.textAlign='center';ctx.font='400 80px '+TITLE;ctx.fillStyle='rgba(255,212,90,'+(.75+.25*pu).toFixed(2)+')';ctx.strokeStyle='#000';ctx.lineWidth=5;ctx.strokeText('?',cx,py+205);ctx.fillText('?',cx,py+205);
  } else
  {const kp=prevO,k0=[L.outfit,L.top,L.pants,L.hat,L.shoes];prevO=i;L.outfit=i;L.top=L.pants=L.hat=L.shoes=null;
   menuP.x=px+pw/2;menuP.y=GROUND;menuP.face=1;menuP.aim=.04;menuP.w=advGunIdx()>=0?advGunIdx():MENU_GUN;menuP.cd=0;menuP.swing=0;menuP.step=0;menuP.muz0=menuP.muz1=0;
   ctx.translate(px+pw/2,py+262);ctx.scale(1.9,1.9);ctx.translate(-(px+pw/2),-GROUND);drawSoldier(menuP);
   prevO=kp;[L.outfit,L.top,L.pants,L.hat,L.shoes]=k0}
  ctx.restore();
  {const wi=advGunIdx();if(!own){ctx.fillStyle='#9fd8ff';ctx.font='700 11px '+FONT;ctx.textAlign='right';ctx.fillText('ARME EXCLUSIVE',px+pw-14,py+222);ctx.textAlign='center';panel(px+pw-110,py+228,96,40,{norivets:true,edge:'#4a3a2e'});ctx.fillStyle='rgba(255,212,90,.9)';ctx.font='400 30px '+TITLE;ctx.fillText('?',px+pw-62,py+258)}else if(wi>=0){ctx.save();ctx.globalAlpha=own?1:.9;drawWeaponIcon(wi,px+pw-70,py+246,112,40);ctx.restore();ctx.fillStyle='#9fd8ff';ctx.font='700 11px '+FONT;ctx.textAlign='right';ctx.fillText('ARME EXCLUSIVE',px+pw-14,py+222);ctx.textAlign='center'}}
  ctx.fillStyle='#d8d2c8';ctx.font='500 14px '+FONT;ctx.textAlign='center';
  const ok=advSkinOK();
  if(own){ctx.fillText('Débloqué : il est à toi pour toujours.',px+pw/2,py+290,pw-20);ctx.fillStyle='#9fd8ff';ctx.fillText('Tu démarres chaque partie avec le Sceptre de Givre',px+pw/2,py+308,pw-20)}
  else{ctx.fillText('Ouvre au moins '+ADV_MIN+' cases avant le 25 décembre',px+pw/2,py+286,pw-20);ctx.fillStyle='#9fd8ff';ctx.fillText('+ une arme exclusive',px+pw/2,py+302,pw-20);
    for(let k=0;k<ADV_MIN;k++){const cx=px+pw/2+(k-(ADV_MIN-1)/2)*34;ctx.fillStyle=k<n25?'#ffd45a':'#2a2522';ctx.strokeStyle=k<n25?'#fff3b8':'#4a3a2e';ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,py+324,10,0,7);ctx.fill();ctx.stroke();
      if(k<n25){ctx.fillStyle='#5a3a00';ctx.font='700 13px '+FONT;ctx.fillText('✓',cx,py+329)}}}
  let lab,act=advClaimSkin,dim=false,sub='';
  if(own){lab=L.outfit===i?'ÉQUIPÉ  ✓':'ÉQUIPER';dim=L.outfit===i}
  else if(advSkinReady(t)&&ok){lab='RÉCLAMER LE SKIN'}
  else if(advSkinReady(t)){lab='NON DISPONIBLE';dim=true;sub='moins de '+ADV_MIN+' cases ouvertes'}
  else{lab='LE 25 DÉCEMBRE';dim=true;sub=ok?'condition remplie !':'encore '+Math.max(0,ADV_MIN-n25)+' case'+(ADV_MIN-n25>1?'s':'')+' à ouvrir'}
  btn(menuRects,px+20,py+ph2-46,pw-40,38,lab,{act,size:18,dim,sub});
  btn(menuRects,40,484,170,44,'RETOUR',{act:()=>state='menu',size:20});
  if(ADV.msgT>0){ADV.msgT--;ctx.fillStyle='#ffd45a';ctx.font='700 18px '+FONT;ctx.textAlign='left';ctx.fillText(ADV.msg.toUpperCase(),230,512,380)}
  else{ctx.fillStyle='#8a8178';ctx.font='500 14px '+FONT;ctx.textAlign='left';ctx.fillText('Ouvre une case par jour : chaque case cache une surprise.',230,512,380)}
  if(ADV.pop){                                                           // fenêtre de récompense (un clic pour fermer)
    ADV.popT++;menuRects.length=0;menuRects.push({x:0,y:0,w:W,h:H,act:()=>{if(ADV.popT>12) ADV.pop=null}});
    ctx.fillStyle='rgba(0,0,0,.72)';ctx.fillRect(0,0,W,H);
    const bw=520,bh=190,bx=(W-bw)/2,by=(H-bh)/2-10,s=Math.min(1,.6+ADV.popT/14);
    ctx.save();ctx.translate(W/2,by+bh/2);ctx.scale(s,s);ctx.translate(-W/2,-(by+bh/2));
    panel(bx,by,bw,bh,{norivets:true,edge:ADV.pop.col});
    ctx.save();ctx.globalCompositeOperation='lighter';for(let k=0;k<16;k++){const a=tick*.02+k*.4,r=60+(k%4)*28,x=W/2+Math.cos(a)*r*1.6,y=by+bh/2+Math.sin(a*1.4)*r*.55,al=.25+.25*Math.sin(tick*.1+k);ctx.fillStyle='rgba(255,230,150,'+al.toFixed(2)+')';ctx.beginPath();ctx.arc(x,y,2+(k%3),0,7);ctx.fill()}ctx.restore();
    ctx.textAlign='center';ctx.fillStyle=ADV.pop.col;ctx.font='400 34px '+TITLE;ctx.fillText(ADV.pop.title,W/2,by+62,bw-30);
    ctx.fillStyle='#f2efe8';ctx.font='700 19px '+FONT;
    const words=ADV.pop.sub.split('  ·  ');words.forEach((w,k)=>ctx.fillText(w,W/2,by+104+k*28,bw-40));
    ctx.fillStyle='#8a8178';ctx.font='500 14px '+FONT;ctx.fillText('Touche l\'écran pour continuer',W/2,by+bh-18);
    ctx.restore();ctx.textAlign='left'}
}

// ----- V0.94 : bouton du menu : petit calendrier-cadeau (rouge et or, ruban, guirlande qui clignote, mini-cases qui s'allument selon ta progression) -----
function drawAdventBtn(x,y,w,h,ph,t,n){
  const hot=mouse.x>=x&&mouse.x<=x+w&&mouse.y>=y&&mouse.y<=y+h,note=advNotif(),pu=.5+.5*Math.sin(tick*.1);
  menuRects.push({x,y,w,h,act:()=>{ADV.msgT=0;state='advent'}});
  ctx.save();
  if(hot||note){ctx.shadowColor=note?'rgba(255,212,90,'+(.5+.4*pu).toFixed(2)+')':'rgba(255,120,80,.7)';ctx.shadowBlur=hot?22:14}
  const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,hot?'#b3262b':'#8f1d22');g.addColorStop(1,hot?'#5a0f13':'#430c10');
  ctx.fillStyle=g;ctx.beginPath();ctx.roundRect?ctx.roundRect(x,y,w,h,8):ctx.rect(x,y,w,h);ctx.fill();ctx.shadowBlur=0;
  ctx.lineWidth=2.5;ctx.strokeStyle=hot||note?'#ffd45a':'#d6a63a';ctx.stroke();
  ctx.clip();                                                            // tout le reste reste dans le cadre arrondi
  // ruban doré vertical (à gauche) et bande de lumière qui passe
  ctx.fillStyle='#e0b030';ctx.fillRect(x+10,y,12,h);ctx.fillStyle='rgba(255,255,255,.28)';ctx.fillRect(x+10,y,4,h);
  const sh=((tick*1.2)%(w*2.4))-w*.7;ctx.save();ctx.globalCompositeOperation='lighter';const lg=ctx.createLinearGradient(x+sh,0,x+sh+46,0);lg.addColorStop(0,'rgba(255,255,255,0)');lg.addColorStop(.5,'rgba(255,240,200,'+(hot?.32:.16)+')');lg.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=lg;ctx.fillRect(x,y,w,h);ctx.restore();
  // guirlande d'ampoules en haut
  for(let k=0;k<9;k++){const bx=x+16+k*(w-32)/8,on=((tick>>4)+k)%3,col=['#ff4a4a','#ffd45a','#5ad06a'][k%3];ctx.fillStyle=on===0?col:shade(col,-.55);ctx.beginPath();ctx.arc(bx,y+6+(k%2?2:0),2.6,0,7);ctx.fill()}
  // mini-cases : 8 petites portes, allumées quand tu en as ouvert
  const nOpen=Math.min(8,Math.ceil(n/(ADV_N/8)));
  for(let k=0;k<8;k++){const mx=x+30+(k%4)*13,my=y+17+Math.floor(k/4)*13;ctx.fillStyle=k<nOpen?'#ffd45a':'rgba(0,0,0,.35)';ctx.fillRect(mx,my,10,10);ctx.strokeStyle=k<nOpen?'#fff3b8':'rgba(255,255,255,.2)';ctx.lineWidth=1;ctx.strokeRect(mx+.5,my+.5,9,9);
    if(k<nOpen){ctx.fillStyle='#8f1d22';ctx.fillRect(mx+4,my+1,2,8);ctx.fillRect(mx+1,my+4,8,2)}}
  ctx.restore();
  // textes
  ctx.textAlign='left';ctx.fillStyle='#000';ctx.font='400 20px '+TITLE;ctx.fillText('L\'AVENT',x+95,y+31);ctx.fillStyle='#fff3d6';ctx.fillText('L\'AVENT',x+94,y+30);
  ctx.fillStyle='#ffd45a';ctx.font='700 13px '+FONT;
  ctx.fillText(ph==='open'?'jour '+advIdx(t)+' · '+n+'/'+ADV_N:advSkinOwned()?'skin débloqué':'skin exclusif',x+94,y+50,w-100);
  if(note){const p2=1+.14*Math.sin(tick*.2);ctx.fillStyle='#e2542e';ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x+w-6,y+4,10*p2,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#fff';ctx.font='900 14px '+FONT;ctx.textAlign='center';ctx.fillText('!',x+w-6,y+9);ctx.textAlign='left'}
}
