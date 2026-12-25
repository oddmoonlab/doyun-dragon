'use strict';
/* =========================================================
   도윤 크래프트 — 놀이 (플레이어·전투·건축·제작·도감·NPC·저장)
   ========================================================= */
const $=id=>document.getElementById(id);

/* ================= 저장 ================= */
const SAVE_KEY='doyun-craft-v2', OLD_KEY='doyun-blockcraft-v1';
let S, saveDirty=false;
function defaultSave(){ return {v:2,map:'meadow',maps:{},hp:20,food:10,inv:{wsword:1,wpick:1,net:1,bread:3},hot:['i:wsword','i:wpick','i:net','b:PLANK','b:COBBLE','b:GLASS','b:DOOR','b:BED','b:CAMPFIRE'],sel:0,time:.06,
  dex:{},set:{zom:true,sound:true,music:true,sens:1,view:1,easy:true},xp:0,lvl:1,quests:{},stats:{kill:{},kind:{},boss:{},craft:{},build:0,tame:0},bosses:[],pets:[],outfit:'basic',outfits:['basic'],armor:null,visited:['meadow'],dexRw:0,style:'wood',first:true}; }
function loadSave(){ const d=defaultSave();
  let oldS=null; try{ oldS=JSON.parse(localStorage.getItem(OLD_KEY)); }catch(e){}
  try{ const s=JSON.parse(localStorage.getItem(SAVE_KEY)); if(s&&s.v===2&&(s.played||!oldS||oldS.v!==1)){ const o=Object.assign(d,s); o.set=Object.assign(defaultSave().set,s.set||{}); o.stats=Object.assign(defaultSave().stats,s.stats||{}); return o; } }catch(e){}
  try{ if(oldS&&oldS.v===1) return migrate(oldS,d); }catch(e){}
  return d; }
function migrate(old,d){ // 예전 「블록 대모험」 기록을 그대로 이어받기
  const oW=96,oD=96; d.map=MAP_ORDER.includes(old.map)?old.map:'meadow';
  Object.keys(old.maps||{}).forEach(id=>{ if(!MAPS[id]) return; const m=old.maps[id], nm={e:{}};
    for(const k in (m.e||{})){ const i=+k, y=Math.floor(i/(oW*oD)), r=i%(oW*oD), z=Math.floor(r/oW), x=r%oW; const nx=x+16,ny=y+2,nz=z+16; if(ny<H) nm.e[nx+nz*W+ny*W*D]=m.e[k]; }
    if(m.p) nm.p=[m.p[0]+16,m.p[1]+2,m.p[2]+16,m.p[3]||0]; if(m.sp) nm.sp=[m.sp[0]+16,m.sp[1]+2,m.sp[2]+16]; d.maps[id]=nm; if(!d.visited.includes(id)) d.visited.push(id); });
  Object.assign(d.inv,old.inv||{}); Object.keys(old.dex||{}).forEach(k=>{ const t=k==='husk'?'mummy':k; if(MOBS[t]&&old.dex[k].n>0) d.dex[t]={n:old.dex[k].n}; });
  d.time=old.time||d.time; d.food=old.food||10; if(old.set){ d.set.zom=old.set.zom!==false; d.set.sound=old.set.sound!==false; d.set.sens=old.set.sens||1; }
  d.first=false; d.migrated=true; return d; }
function save(){ try{ storePlayer(); localStorage.setItem(SAVE_KEY,JSON.stringify(S)); }catch(e){} saveDirty=false; }
function mapState(id){ const m=S.maps[id]||(S.maps[id]={e:{}}); if(!m.ch) m.ch={}; return m; }
S=loadSave(); if(S.set.easy===undefined) S.set.easy=true; if(!S.camV2){ S.camV2=true; S.set.view=2; }
function inv(k){ return S.inv[k]||0; }
function addItem(k,n){ S.inv[k]=inv(k)+n; if(S.inv[k]<=0) delete S.inv[k]; saveDirty=true; }
function stat(kind,k){ const st=S.stats; if(kind==='kill') st.kill[k]=(st.kill[k]||0)+1; else if(kind==='kind') st.kind[k]=(st.kind[k]||0)+1; else if(kind==='boss') st.boss[k]=(st.boss[k]||0)+1; else if(kind==='craft') st.craft[k]=(st.craft[k]||0)+1; else if(kind==='build') st.build++; else if(kind==='tame') st.tame++; questCheck(); }

/* ================= 아이콘 ================= */
const iconCache={};
function line(x,x0,y0,x1,y1,c){ x.fillStyle=c; const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1; let e=dx+dy; for(let i=0;i<64;i++){ x.fillRect(x0,y0,1,1); if(x0===x1&&y0===y1) break; const e2=2*e; if(e2>=dy){ e+=dy; x0+=sx; } if(e2<=dx){ e+=dx; y0+=sy; } } }
function shade(hex,f){ const n=parseInt(hex.slice(1),16); const r=Math.min(255,((n>>16)&255)*f)|0,g=Math.min(255,((n>>8)&255)*f)|0,b=Math.min(255,(n&255)*f)|0; return `rgb(${r},${g},${b})`; }
function itemIcon(id){ if(iconCache[id]) return iconCache[id]; const it=ITEMS[id]; const c=document.createElement('canvas');
  if(it&&it.ic){ c.width=c.height=16; const x=c.getContext('2d'); const col=it.c, dk=shade(col,.65), hi=shade(col,1.25), wood='#6a4422';
    if(it.ic==='sword'){ line(x,5,10,13,2,col); line(x,6,10,14,2,dk); line(x,5,9,12,2,hi); line(x,3,8,7,12,'#4a3018'); line(x,2,13,5,10,wood); x.fillStyle='#4a3018'; x.fillRect(1,14,2,1); }
    else if(it.ic==='pick'){ line(x,3,13,11,5,wood); line(x,4,13,12,5,'#4a3018'); line(x,6,2,10,2,col); line(x,10,2,13,5,col); line(x,13,5,13,9,col); line(x,6,3,10,3,dk); line(x,11,4,12,5,dk); line(x,12,6,12,9,dk); line(x,4,4,6,2,col); }
    else if(it.ic==='axe'){ line(x,3,13,11,5,wood); line(x,4,13,12,5,'#4a3018'); for(let y=2;y<8;y++){ x.fillStyle=y<4?hi:(y>5?dk:col); x.fillRect(9,y,4+(y===4||y===5?1:0),1); } }
    else if(it.ic==='bow'){ for(let a=-1.5;a<=-0.05;a+=.06){ const px=Math.round(3+Math.cos(a)*11), py=Math.round(13+Math.sin(a)*11); x.fillStyle=a<-.8?col:dk; x.fillRect(px,py,1,1); x.fillRect(px+1,py,1,1); } line(x,4,3,13,12,'#f0f0f0'); }
    else if(it.ic==='staff'){ line(x,3,13,11,5,wood); line(x,4,13,12,5,'#4a3018'); x.fillStyle=col; x.fillRect(11,2,4,4); x.fillStyle=hi; x.fillRect(11,2,2,2); x.fillStyle='#fff'; x.fillRect(14,1,1,1); }
    else if(it.ic==='net'){ line(x,2,14,8,8,wood); x.strokeStyle='#f8f8f8'; x.lineWidth=1; x.beginPath(); x.arc(11,5,4,0,6.3); x.stroke(); line(x,8,5,14,5,'#d8d8d8'); line(x,11,2,11,8,'#d8d8d8'); }
    else if(it.ic==='spear'){ line(x,2,14,12,4,'#7a6a5a'); x.fillStyle=col; x.fillRect(12,1,3,3); x.fillRect(13,0,1,1); x.fillRect(15,3,1,1); line(x,10,2,12,4,col); line(x,12,6,14,4,col); }
    else if(it.ic==='hammer'){ line(x,3,13,9,7,wood); line(x,4,13,10,7,'#4a3018'); x.fillStyle=col; x.fillRect(8,1,7,6); x.fillStyle=dk; x.fillRect(8,5,7,2); x.fillStyle=hi; x.fillRect(8,1,7,1); }
    else if(it.ic==='dagger'){ line(x,7,9,12,4,col); line(x,8,9,13,4,dk); line(x,7,8,11,4,hi); line(x,5,8,8,11,'#4a3018'); line(x,3,13,6,10,wood); }
    else if(it.ic==='scythe'){ line(x,3,14,10,2,wood); line(x,4,14,11,2,'#4a3018'); line(x,10,2,3,2,col); line(x,9,3,4,3,dk); line(x,3,2,1,5,col); x.fillStyle=hi; x.fillRect(5,2,4,1); }
    else if(it.ic==='crossbow'){ line(x,3,13,11,5,wood); line(x,4,13,12,5,'#4a3018'); line(x,5,3,13,11,col); line(x,6,3,14,11,dk); line(x,5,3,9,9,'#f0f0f0'); line(x,9,9,13,11,'#f0f0f0'); x.fillStyle='#ccc'; x.fillRect(11,4,2,2); }
    else if(it.ic==='helmet'){ x.fillStyle=col; x.fillRect(3,3,10,9); x.fillRect(2,6,12,6); x.fillStyle=hi; x.fillRect(4,3,8,2); x.fillStyle=dk; x.fillRect(2,11,12,1); x.clearRect(5,8,6,2); x.fillStyle=dk; x.fillRect(7,8,2,4); }
    else if(it.ic==='boots'){ x.fillStyle=col; x.fillRect(1,5,4,6); x.fillRect(1,10,6,3); x.fillRect(9,5,4,6); x.fillRect(9,10,6,3); x.fillStyle=hi; x.fillRect(1,5,4,1); x.fillRect(9,5,4,1); x.fillStyle=dk; x.fillRect(1,13,6,1); x.fillRect(9,13,6,1); }
    else if(it.ic==='shield'){ x.fillStyle=dk; x.fillRect(2,1,12,9); x.fillRect(3,10,10,2); x.fillRect(5,12,6,2); x.fillRect(7,14,2,1); x.fillStyle=col; x.fillRect(3,2,10,8); x.fillRect(4,10,8,1); x.fillRect(6,11,4,2); x.fillStyle=hi; x.fillRect(7,3,2,8); x.fillRect(4,5,8,2); }
    else if(it.ic==='armor'){ x.fillStyle=col; x.fillRect(2,3,12,3); x.fillRect(4,5,8,9); x.fillStyle=dk; x.fillRect(4,12,8,2); x.fillRect(7,5,2,8); x.clearRect(6,3,4,2); x.fillStyle=hi; x.fillRect(2,3,3,1); }
    if(it.glow){ x.fillStyle='#fff'; x.fillRect(14,0,1,1); x.fillRect(1,1,1,1); }
  } else { c.width=c.height=48; const x=c.getContext('2d'); x.font='38px sans-serif'; x.textAlign='center'; x.textBaseline='middle'; x.fillText(it?it.e:'❓',24,27); }
  return iconCache[id]=c; }
function iconURL(id){ const c=itemIcon(id); return c._url||(c._url=c.toDataURL()); }
function slotInfo(s){ if(!s) return null; const [t,k]=s.split(':'); if(t==='b'){ const id=B[k]; return id?{t:'b',id,name:BD[id].name,icon:BD[id].icon}:null; } const it=ITEMS[k]; return it?{t:'i',id:k,it,name:it.n,icon:iconURL(k),have:inv(k)}:null; }
function held(){ return slotInfo(S.hot[S.sel]); }
function heldItem(){ const h=held(); return h&&h.t==='i'&&h.have>0?h.it:null; }

/* ================= 플레이어 ================= */
const player={pos:new V(64,30,64),vel:new V(),kb:new V(),w:.3,h:1.75,onGround:false};
let yaw=0,pitch=-.1, alive=true, paused=true, started=false, atkCd=0, playerSlow=0, blindT=0, burnT=0, lavaT=0;
function storePlayer(){ if(!S) return; const m=mapState(S.map); m.p=[+player.pos.x.toFixed(2),+player.pos.y.toFixed(2),+player.pos.z.toFixed(2),+yaw.toFixed(2)]; }
function maxHP(){ return Math.min(40,20+2*Math.floor((S.lvl-1)/3)); }
function blocking(){ return false; }
function armorDef(){ return S.armor&&ITEMS[S.armor]&&inv(S.armor)>0?ITEMS[S.armor].def:0; }

/* ================= 드롭·경험치·글자·파티클 ================= */
const drops=[]; const smat={};
function sprMat(id){ if(smat[id]) return smat[id]; const t=new THREE.CanvasTexture(itemIcon(id)); t.magFilter=THREE.NearestFilter; return smat[id]=new THREE.SpriteMaterial({map:t,transparent:true}); }
function spawnDrop(it,x,y,z){ if(!ITEMS[it]) return; const s=new THREE.Sprite(sprMat(it)); s.scale.set(.6,.6,.6); scene.add(s); drops.push({it,s,pos:new V(x+(Math.random()-.5)*.5,y,z+(Math.random()-.5)*.5),vy:3.5,t:Math.random()*6,age:0}); }
function updateDrops(dt){ for(let i=drops.length-1;i>=0;i--){ const d=drops[i]; d.t+=dt; d.age+=dt; d.vy-=14*dt; const ny=d.pos.y+d.vy*dt;
    if(solidFor(Math.floor(d.pos.x),Math.floor(ny-.25),Math.floor(d.pos.z))){ d.vy=0; d.pos.y=Math.floor(ny-.25)+1.25; } else d.pos.y=ny;
    const dd=Math.hypot(d.pos.x-player.pos.x,d.pos.y-(player.pos.y+.8),d.pos.z-player.pos.z);
    if(d.age>.5&&dd<4&&alive){ const k=Math.min(1,dt*7); d.pos.x+=(player.pos.x-d.pos.x)*k; d.pos.z+=(player.pos.z-d.pos.z)*k; if(d.pos.y<player.pos.y+.3) d.pos.y+=(player.pos.y+.3-d.pos.y)*k; }
    d.s.position.set(d.pos.x,d.pos.y+Math.sin(d.t*3)*.08,d.pos.z);
    if((d.age>.6&&dd<1.3&&alive)||d.age>300){ if(d.age<=300){ addItem(d.it,1); toast(`+1 ${ITEMS[d.it].e||'🗡️'} ${ITEMS[d.it].n}`,1.4); sfx('pickup'); updateEat(); renderHot(); questCheck(); } scene.remove(d.s); drops.splice(i,1); } } }
const orbs=[]; const orbMat=new THREE.MeshBasicMaterial({color:0x9aff4a});
function xpOrbs(p,n){ for(let i=0;i<n;i++){ const m=new THREE.Mesh(box1,orbMat); m.scale.setScalar(.14); scene.add(m); orbs.push({m,pos:new V(p.x,p.y+.6,p.z),v:new V((Math.random()-.5)*4,3+Math.random()*2,(Math.random()-.5)*4),t:0}); } }
function updateOrbs(dt){ for(let i=orbs.length-1;i>=0;i--){ const o=orbs[i]; o.t+=dt; if(o.t<.4){ o.v.y-=12*dt; o.pos.addScaledVector(o.v,dt); } else { const tgt=new V(player.pos.x,player.pos.y+1,player.pos.z); o.pos.lerp(tgt,Math.min(1,dt*6)); if(o.pos.distanceTo(tgt)<.5){ scene.remove(o.m); orbs.splice(i,1); sfx('xp',{v:.6}); continue; } } o.m.position.copy(o.pos); o.m.rotation.y+=dt*5; } }
const parts=[]; const pGeo=new THREE.BoxGeometry(.13,.13,.13); const pm={};
function burst(x,y,z,c,n,sp){ for(let i=0;i<n;i++){ if(parts.length>220) break; const m=new THREE.Mesh(pGeo,pm[c]||(pm[c]=new THREE.MeshBasicMaterial({color:c}))); m.position.set(x+(Math.random()-.5)*.6,y+(Math.random()-.5)*.6,z+(Math.random()-.5)*.6); scene.add(m);
    parts.push({m,v:new V((Math.random()-.5)*sp,Math.random()*sp*.9+1,(Math.random()-.5)*sp),l:.5+Math.random()*.5}); } }
function updateParts(dt){ for(let i=parts.length-1;i>=0;i--){ const p=parts[i]; p.l-=dt; p.v.y-=12*dt; p.m.position.addScaledVector(p.v,dt); p.m.scale.setScalar(Math.max(.01,p.l*1.4)); if(p.l<=0){ scene.remove(p.m); parts.splice(i,1); } } }
const floats=[]; const ftCache={};
function floatText(x,y,z,txt,col){ const key=txt+col; let mt=ftCache[key]; if(!mt){ const c=document.createElement('canvas'); c.width=128; c.height=64; const g=c.getContext('2d'); g.font='bold 40px sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.lineWidth=7; g.strokeStyle='rgba(0,0,0,.7)'; if(col){ g.strokeText(txt,64,34); g.fillStyle=col; } g.fillText(txt,64,34); mt=ftCache[key]=new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthTest:false}); }
  const s=new THREE.Sprite(mt); s.scale.set(1,.5,1); s.position.set(x,y,z); s.renderOrder=10; scene.add(s); floats.push({s,l:.9}); }
function updateFloats(dt){ for(let i=floats.length-1;i>=0;i--){ const f=floats[i]; f.l-=dt; f.s.position.y+=dt*1.2; f.s.material.opacity=Math.min(1,f.l*2); if(f.l<=0){ scene.remove(f.s); floats.splice(i,1); } } }
let shakeT=0; function shake(a){ shakeT=Math.max(shakeT,a); }

/* ================= 레벨 ================= */
function needXP(l){ return 30+l*15; }
function gainXP(n){ S.xp+=n; let up=false; while(S.xp>=needXP(S.lvl)){ S.xp-=needXP(S.lvl); S.lvl++; up=true; } if(up){ sfx('levelup'); toast(`⭐ 레벨 업! 레벨 ${S.lvl}${S.lvl%3===1?' · 하트가 늘었어요!':''}`,3); S.hp=maxHP(); burst(player.pos.x,player.pos.y+1,player.pos.z,0xffe14a,24,4); questCheck(); } updateStats(); saveDirty=true; }

/* ================= 행동 ================= */
const target={b:null,m:null,npc:null};
const _o=new V(),_d=new V();
function reach(){ const it=heldItem(); return it&&it.reach?it.reach:4; }
function updateTarget(){ _o.set(player.pos.x,player.pos.y+1.55,player.pos.z); _d.set(0,0,-1).applyQuaternion(fpQuat()); let off=0;
  if(S.set.view>1){ off=camera.position.distanceTo(_o); _o.copy(camera.position); }
  let hb=rayBlock(_o,_d,6+off); if(hb){ if(hb.t<off-.4) hb=null; else hb.t=Math.max(0,hb.t-off); } let best=null,bt=(hb?Math.min(hb.t,reach()+.3):reach()+.3)+off;
  const test=(list,isNpc)=>{ for(const m of list){ if(m.pet&&!isNpc&&!heldTame()) continue; const pad=m.w<.6?.4:.15; const mn=[m.pos.x-m.w-pad,m.pos.y-.1,m.pos.z-m.w-pad], mx=[m.pos.x+m.w+pad,m.pos.y+Math.max(m.h,1)+.1,m.pos.z+m.w+pad]; const oo=[_o.x,_o.y,_o.z],dd=[_d.x,_d.y,_d.z];
      let t0=0,t1=bt,ok=true; for(let a=0;a<3;a++){ if(Math.abs(dd[a])<1e-9){ if(oo[a]<mn[a]||oo[a]>mx[a]){ok=false;break;} } else { let ta=(mn[a]-oo[a])/dd[a], tb=(mx[a]-oo[a])/dd[a]; if(ta>tb){const q=ta;ta=tb;tb=q;} t0=Math.max(t0,ta); t1=Math.min(t1,tb); if(t0>t1){ok=false;break;} } }
      if(ok&&t0<bt){ bt=t0; best={m,isNpc}; } } };
  test(mobs,false); test(npcs,true);
  target.b=hb; target.m=best&&!best.isNpc?best.m:null; target.npc=best&&best.isNpc?best.m:null;
  if(hb&&!best&&hb.t<5.5&&!buildMode){ hl.visible=true; hl.position.set(hb.x+.5,hb.y+.5,hb.z+.5); } else hl.visible=false;
  $('cross').className=target.m?'mob':(target.npc?'npc':''); }
function heldTame(){ const it=held(); return it&&it.t==='i'&&(it.id==='bone'||it.id==='fish'); }
let bowT=-1, swingT=0;
function attackDown(){ if(paused||!alive||buildMode) return; const it=heldItem();
  if(S.set.easy&&it&&(it.t==='bow'||it.t==='staff')) autoAim();
  if(it&&it.t==='bow'){ if(inv('arrow')<=0){ toast('🏹 화살이 없어요! 제작에서 만들 수 있어요'); sfx('ui_error'); return; } bowT=0; sfx('bow_draw'); return; }
  doHit(); }
function attackUp(){ if(bowT>=0){ const p=Math.min(1,.35+bowT/.8); bowT=-1; if(inv('arrow')<=0) return; addItem('arrow',-1); const hi_=heldItem(); const it=hi_&&hi_.t==='bow'?hi_:ITEMS.bow; fireProj('arrow',new V(player.pos.x,player.pos.y+1.45,player.pos.z),_d.clone(),Math.round(it.dmg*p),'player',p); swingT=.25; renderHot(); } }
function autoAim(){ if(target.m||target.npc) return; let best=null,bs=-1; const fx=-Math.sin(yaw), fz=-Math.cos(yaw); const R=reach()+1.5;
  for(const m of mobs){ if(m.pet||m.d.ai==='friend') continue; const dx=m.pos.x-player.pos.x, dz=m.pos.z-player.pos.z, d=Math.hypot(dx,dz); if(d>R||d<.1) continue; if(Math.abs(m.pos.y-player.pos.y)>2.5) continue;
    const dot=(dx*fx+dz*fz)/d; const score=dot*2-d/R+(m.d.k==='monster'||m.d.k==='boss'?1:0); if(dot>-.2&&score>bs){ bs=score; best=m; } }
  if(best){ const dx=best.pos.x-player.pos.x, dz=best.pos.z-player.pos.z, dy=(best.pos.y+best.h*.5)-(player.pos.y+1.55); yaw=Math.atan2(-dx,-dz); pitch=Math.max(-1.2,Math.min(1.2,Math.atan2(dy,Math.hypot(dx,dz)))); camera.rotation.set(pitch,yaw,0); updateTarget(); } }
function doHit(){ if(paused||!alive) return; const it=heldItem(); const cd=it&&it.cd?it.cd:.32; if(atkCd>0) return; if(S.set.easy) autoAim();
  if(it&&it.t==='staff'){ atkCd=cd; swingT=.3; fireProj(it.proj,new V(player.pos.x,player.pos.y+1.45,player.pos.z).addScaledVector(_d,.6),_d.clone(),it.dmg,'player'); return; }
  if(target.npc){ talkTo(target.npc); return; }
  if(target.m){ atkCd=cd; swingT=.3; const m=target.m; let dmg=it?(it.dmg||3):3; let crit=false;
    if(it&&it.t==='net'&&(m.d.k==='insect'||m.d.k==='fish')){ dmg=999; sfx('catch'); }
    else { if(!player.onGround&&player.vel.y<-.5){ dmg=Math.round(dmg*1.5); crit=true; sfx('crit',{v:.9}); burst(m.pos.x,m.pos.y+m.h*.7,m.pos.z,0xffe14a,10,3); } else sfx('hit',{v:.9}); }
    sfx(it&&it.cd>=.7?'swing_heavy':'swing',{v:.6}); damageMob(m,dmg+Math.floor((S.lvl-1)/4),null,{kb:it?it.kb||6:5},crit); if(it&&it.fx) weaponFx(m,it);
    if(it&&it.area) for(const o of mobs) if(o!==m&&!o.pet&&o.pos.distanceTo(m.pos)<3) damageMob(o,Math.round(dmg*.6),null,{kb:10});
    return; }
  const h=target.b; if(!h||h.t>5.5){ atkCd=.25; swingT=.25; sfx('swing',{v:.4}); return; }
  atkCd=.2; swingT=.25; breakBlock(h); }
function breakBlock(h){ const d=BD[h.b]; if(d.hard){ if(h.b===B.CHEST) openChest(h); else toast(h.b===B.ALTAR?'🔮 놓기 버튼을 누르면 보스를 불러요':'이 블록은 부술 수 없어요'); return; }
  const it=heldItem(); const tier=it&&it.t==='tool'?it.tier:0;
  const mat=d.mat||'soft'; sfx(mat==='wood'?'brk_wood':(mat==='stone'?'brk_stone':(mat==='glass'?'brk_glass':'brk_soft')));
  burst(h.x+.5,h.y+.5,h.z+.5,d.pc,10,3);
  if(d.drop){ if(!d.tool||tier>=d.tool){ spawnDrop(d.drop,h.x+.5,h.y+.5,h.z+.5); if(d.ore){ gainXP(d.drop==='diamond'||d.drop==='emerald'?8:(d.drop==='gold'?5:2)); xpOrbs(new V(h.x+.5,h.y,h.z+.5),2); } } else if(d.ore||d.tool) toast(d.ore?`⛏️ ${['나무','돌','철'][d.tool-1]} 곡괭이 이상이 있어야 캘 수 있어요`:'⛏️ 곡괭이가 있으면 조약돌이 나와요',2); }
  if(h.b===B.MELON) for(let i=0;i<3;i++) spawnDrop('melon',h.x+.5,h.y+.5,h.z+.5);
  if((h.b===B.LEAVES||h.b===B.BLEAVES)&&Math.random()<.1) spawnDrop('apple',h.x+.5,h.y+.5,h.z+.5);
  if(h.b===B.SLEAVES&&Math.random()<.15) spawnDrop('berry',h.x+.5,h.y+.5,h.z+.5);
  if(h.b===B.PLEAVES&&Math.random()<.12) spawnDrop('coconut',h.x+.5,h.y+.5,h.z+.5);
  if(h.b===B.CLEAVES&&Math.random()<.08) spawnDrop('honey',h.x+.5,h.y+.5,h.z+.5);
  if(h.b===B.PEDESTAL){ const k=I(h.x,h.y,h.z); removeDisplay(k); const z=mapState(S.map).zoo; if(z) delete z[k]; }
  setBlock(h.x,h.y,h.z,0); updateTarget(); }
function doUse(){ if(paused||!alive) return; if(buildMode){ buildConfirm(); return; }
  if(target.npc){ talkTo(target.npc); return; }
  const h0=held();
  if(target.m&&h0&&h0.t==='i'&&target.m.d.tame===h0.id&&inv(h0.id)>0){ tame(target.m,h0.id); return; }
  if(target.m&&(target.m.d.ai==='friend')){ hearts(target.m); befriend(target.m); return; }
  const h=target.b; if(!h||h.t>5.5) return;
  if(h.b===B.CAMPFIRE){ cook(h); return; }
  if(h.b===B.BED){ sleep(h); return; }
  if(h.b===B.CHEST){ openChest(h); return; }
  if(h.b===B.ALTAR){ askBoss(); return; }
  if(h.b===B.DOOR){ return; }
  if(h.b===B.PEDESTAL){ openZooPick(I(h.x,h.y,h.z)); return; }
  if(BD[h.b].furn){ furnUse(I(h.x,h.y,h.z),BD[h.b].furn); return; }
  if(h.b===B.BOOKS&&(!held()||held().t!=='b')){ readBook(); return; }
  const hs=held(); if(!hs||hs.t!=='b'){ if(hs&&hs.t==='i'&&ITEMS[hs.id].t==='food'){ eat(hs.id); } return; }
  const x=h.x+h.nx,y=h.y+h.ny,z=h.z+h.nz; const cur=get(x,y,z);
  if(cur&&cur!==B.WATER&&cur!==B.LAVA) return; if(x<0||z<0||x>=W||z>=D||y<1||y>=H) return;
  const p=player.pos; if(BD[hs.id].solid&&x+1>p.x-player.w&&x<p.x+player.w&&z+1>p.z-player.w&&z<p.z+player.w&&y+1>p.y&&y<p.y+player.h) return;
  for(const m of mobs) if(BD[hs.id].solid&&x+1>m.pos.x-m.w&&x<m.pos.x+m.w&&z+1>m.pos.z-m.w&&z<m.pos.z+m.w&&y+1>m.pos.y&&y<m.pos.y+m.h) return;
  if(BD[hs.id].furn){ const a=Math.atan2(player.pos.x-(x+.5),player.pos.z-(z+.5)); pendingFRot=((Math.round(a/(Math.PI/2))%4)+4)%4; }
  setBlock(x,y,z,hs.id); sfx('place'); swingT=.2; updateTarget(); }
function tame(o,item){ addItem(item,-1); renderHot(); hearts(o); if(Math.random()<.5){ if(S.pets.length>=3){ toast('친구는 3마리까지 데리고 다닐 수 있어요'); return; }
    o.pet=true; o.angry=false; o.flee=0; S.pets.push(o.type); stat('tame'); befriend(o); sfx('pet'); toast(`💕 ${o.d.e} ${o.d.n}이(가) 친구가 되었어요! 이제 따라다녀요`,3); saveDirty=true; }
  else { toast(`${o.d.e} 조금만 더 주면 친구가 될 것 같아요…`); sfx('ui_select'); } }
function cook(h){ const raw=FOOD_ORDER.find(k=>ITEMS[k].ck&&inv(k)>0);
  if(!raw){ toast('🔥 구울 생고기가 없어요. 동물을 잡아 보세요!'); return; }
  addItem(raw,-1); const c=ITEMS[raw].ck; addItem(c,1); burst(h.x+.5,h.y+1,h.z+.5,0xff9a2a,12,2); sfx('sizzle'); toast(`🔥 지글지글… ${ITEMS[c].e} ${ITEMS[c].n} 완성!`); updateEat(); questCheck(); }
function sleep(h){ const m=mapState(S.map); m.sp=[h.x+.5,h.y+1,h.z+.5];
  if(!isDay()&&!MAPS[S.map].noDay){ S.time=.0; for(let i=mobs.length-1;i>=0;i--) if(mobs[i].d.k==='monster'&&!mobs[i].minion) { removeMob(mobs[i]); dropBar(mobs[i]); } sfx('sleep'); fadeFlash(); toast('😴 쿨쿨… 아침이 됐어요! 여기서 다시 일어나요'); }
  else { sfx('ding'); toast('🛏️ 여기가 도윤이 집! 밤에 누르면 잠을 자요'); } saveDirty=true; }
const LOOT=[['emerald',1,3,1],['bread',1,3,.6],['arrow',4,10,.5],['iron',1,3,.5],['gold',1,2,.35],['apple',1,2,.4],['cookie',2,4,.4],['diamond',1,1,.15],['bone',1,3,.3],['string',1,3,.3],['cake',1,1,.12]];
function openChest(h){ const m=mapState(S.map); const k=I(h.x,h.y,h.z); if(m.ch[k]){ toast('📦 빈 상자예요'); return; } m.ch[k]=1; sfx('chest');
  const tier=1+MAP_ORDER.indexOf(S.map)*.3; let got=[]; LOOT.forEach(([it,a,b,ch])=>{ if(Math.random()<ch){ const n=Math.round((a+Math.floor(Math.random()*(b-a+1)))*(it==='emerald'?tier:1)); for(let i=0;i<n;i++) spawnDrop(it,h.x+.5,h.y+1.2,h.z+.5); got.push(ITEMS[it].e); } });
  burst(h.x+.5,h.y+1,h.z+.5,0xffe14a,16,3); toast('📦 보물 상자! '+got.join(' ')); saveDirty=true; }
function bestFood(){ return FOOD_ORDER.find(k=>inv(k)>0); }
function eat(k){ k=k||bestFood(); if(!k){ toast('🍖 먹을 게 없어요. 동물을 잡아 보세요!'); sfx('ui_error'); return; }
  if(S.food>=10&&S.hp>=maxHP()){ toast('😋 배불러요!'); return; }
  addItem(k,-1); S.food=Math.min(10,S.food+ITEMS[k].f); if(S.food>=10) S.hp=Math.min(maxHP(),S.hp+2); sfx('eat'); if(Math.random()<.25) setTimeout(()=>sfx('burp'),700);
  toast(`냠냠! ${ITEMS[k].e} ${ITEMS[k].n} (+${ITEMS[k].f})`); burst(player.pos.x-Math.sin(yaw)*.6,player.pos.y+1.3,player.pos.z-Math.cos(yaw)*.6,0xd9a066,6,1.5);
  updateStats(); updateEat(); renderHot(); }
let lowWarnT=0;
function hurtPlayer(n,src){ if(!alive||n<=0) return; n=Math.max(1,Math.round(n*(1-armorDef()))); S.hp-=n; if(S.hp>0&&S.hp<=6&&performance.now()-lowWarnT>15000){ lowWarnT=performance.now(); setTimeout(()=>toast('❤️ 체력이 얼마 안 남았어요! 🍖 먹고 잠깐 피해요',3),300); } sfx('hurt'); $('hurt').style.opacity=1; setTimeout(()=>$('hurt').style.opacity=0,180); shake(.15);
  if(src&&src.pos){ const dx=player.pos.x-src.pos.x,dz=player.pos.z-src.pos.z,l=Math.hypot(dx,dz)||1; player.kb.set(dx/l*8,0,dz/l*8); player.vel.y=Math.max(player.vel.y,5); }
  if(S.hp<=0){ S.hp=0; die(); } updateStats(); saveDirty=true; }
function die(){ alive=false; sfx('death'); $('dead').style.display='flex'; }
function respawn(){ $('dead').style.display='none'; alive=true; S.hp=maxHP(); S.food=Math.max(S.food,6); sfx('respawn');
  const m=mapState(S.map); const sp=m.sp&&!hits(m.sp[0],m.sp[1],m.sp[2],player.w,player.h)?m.sp:genInfo.spawn; player.pos.set(sp[0],sp[1],sp[2]); player.vel.set(0,0,0);
  for(let i=mobs.length-1;i>=0;i--){ const o=mobs[i]; if((o.d.k==='monster'&&o.pos.distanceTo(player.pos)<24)||o===bossMob){ removeMob(o); dropBar(o); } if(o.angry) o.angry=false; } bossBarHide(); musicSet(musicKey());
  updateStats(); saveDirty=true; }

/* ================= 시간·빛 ================= */
const DAY_LEN=600;
function lightOf(t){ const M=MAPS[S.map]; if(M.noDay) return M.light||.8; if(t<.6) return 1; if(t<.68) return 1-.42*((t-.6)/.08); if(t<.94) return .58; return .58+.42*((t-.94)/.06); }
function isDay(){ return lightOf(S.time)>.75; }
const skyDay=new THREE.Color(), skyNight=new THREE.Color(0x2a3c78), skyC=new THREE.Color();
function applyLight(){ const M=MAPS[S.map]; let L=lightOf(S.time); const under=colTop[Math.floor(player.pos.x)+Math.floor(player.pos.z)*W]>player.pos.y+3;
  matOp.color.setScalar(L); matTr.color.setScalar(L); matGlow.color.setScalar(1); amb.intensity=.25+.5*L; sunL.intensity=.15+.5*L;
  skyDay.set(M.sky); if(M.noDay) skyC.copy(skyDay); else skyC.copy(skyNight).lerp(skyDay,(L-.58)/.42); if(under&&started) skyC.lerp(new THREE.Color(0x0a0a10),.7);
  scene.background=skyC; scene.fog.color.copy(skyC); scene.fog.far=under?40:(M.surf==='sky'?90:72);
  stars.material.opacity=M.noDay?(M.surf==='sky'?1:0):Math.max(0,1-(L-.58)/.25); stars.position.copy(camera.position);
  const t=S.time; const day=t<.64; const f=day?t/.64:(t-.64)/.36; const a=f*Math.PI; const obj=day?sunM:moonM; sunM.visible=day&&!M.noDay; moonM.visible=!day&&!M.noDay||M.surf==='sky';
  obj.position.set(camera.position.x+Math.cos(a)*100,camera.position.y+Math.sin(a)*100,camera.position.z-30); obj.lookAt(camera.position);
  if(M.surf==='sky'){ moonM.position.set(camera.position.x+40,camera.position.y+60,camera.position.z-70); moonM.lookAt(camera.position); } }
function musicKey(){ if(bossMob) return 'boss'; return S.map+(isDay()||MAPS[S.map].noDay?':d':':n'); }

/* ================= 화면(HUD) ================= */
let toastT=0;
function toast(s,dur){ const t=$('toast'); t.textContent=s; t.classList.add('show'); toastT=dur||2.6; sfx('toast',{v:.5}); }
function fadeFlash(){ const f=$('hurt'); f.style.background='#000'; f.style.opacity=1; setTimeout(()=>{ f.style.opacity=0; setTimeout(()=>f.style.background='',400); },500); }
let lastStats='';
function updateStats(){ const mh=maxHP(); const k=S.hp+','+S.food+','+mh+','+S.xp+','+S.lvl+','+inv('emerald'); if(k===lastStats) return; lastStats=k;
  let h=''; for(let i=0;i<mh/2;i++){ const v=S.hp-i*2; h+=`<i class="${v>=2?'':(v===1?'half':'off')}">❤️</i>`; } let f=''; for(let i=0;i<10;i++) f+=`<i class="${i<S.food?'':'off'}">🍗</i>`;
  $('hearts').innerHTML=h; $('hearts').classList.toggle('two',mh>20); $('hunger').innerHTML=f;
  $('lvl').textContent='Lv '+S.lvl; $('xpbar').style.width=(S.xp/needXP(S.lvl)*100)+'%'; $('em').textContent='💚 '+inv('emerald'); }
function updateEat(){ const k=bestFood(); let n=0; FOOD_ORDER.forEach(q=>n+=inv(q)); $('eatN').textContent=n; $('eatN').style.display=n?'':'none'; $('eatBtn').firstChild.textContent=k?ITEMS[k].e:'🍖'; }
function renderHot(){ const hb=$('hotbar'); hb.innerHTML=''; const bag=document.createElement('button'); bag.id='bagBtn'; bag.innerHTML='🎒<small>가방</small>'; bag.addEventListener('pointerdown',e=>{ e.preventDefault(); e.stopPropagation(); audioInit(); if(paused) return; sfx('ui_click'); openBag('char'); }); hb.appendChild(bag); S.hot.forEach((s,i)=>{ const inf=slotInfo(s); const d=document.createElement('div'); d.className='slot'+(i===S.sel?' sel':'')+(inf&&inf.t==='i'&&inf.have<=0?' none':'');
    d.innerHTML=inf?`<img src="${inf.icon}">${inf.t==='i'&&(ITEMS[inf.id].t==='food'||ITEMS[inf.id].t==='mat'||ITEMS[inf.id].t==='ammo')?`<b>${inf.have}</b>`:''}`:'';
    d.addEventListener('pointerdown',e=>{ e.stopPropagation(); if(S.sel===i){ openBag(); return; } S.sel=i; renderHot(); updateHeld(); sfx('ui_select'); if(inf) toast(inf.name,1.2); saveDirty=true; }); hb.appendChild(d); });
  $('bowHint').style.display=(heldItem()&&heldItem().t==='bow')?'':'none'; if(heldItem()&&heldItem().t==='bow') $('bowHint').textContent='🏹 '+inv('arrow'); }
let lastClock='';
function updateClock(){ const M=MAPS[S.map]; const c=M.noDay?'✨':(isDay()?'☀️ 낮':'🌙 밤'); if(c!==lastClock){ const was=lastClock; lastClock=c; $('clock').textContent=c; if(started&&was&&c==='🌙 밤'&&S.set.zom) toast('🌙 밤이 됐어요! 몬스터를 조심해요 (침대에서 자면 아침!)',3.5); musicSet(musicKey()); } }
// 보스 체력
function bossBarShow(o){ $('boss').style.display='block'; $('bossName').textContent=o.d.e+' '+o.d.n; }
function bossBarSet(o){ $('bossFill').style.width=Math.max(0,o.hp/o.maxhp*100)+'%'; }
function bossBarHide(){ $('boss').style.display='none'; }

/* ================= 퀘스트 ================= */
function qBase(q){ const st=S.stats; switch(q.k){ case 'kill': return st.kill[q.tg]||0; case 'catchk': return st.kind[q.tg]||0; case 'craft': return st.craft[q.tg]||0; case 'build': return st.build; case 'boss': return st.boss[q.tg]||0; case 'tame': return st.tame; default: return 0; } }
function qBaseAlso(q){ return q.also?(S.stats.kill[q.also.tg]||0):0; }
function qProg(q){ const s=S.quests[q.id]; if(!s) return [0,1]; const st=S.stats;
  switch(q.k){ case 'kill': { let a=Math.min(q.n,(st.kill[q.tg]||0)-s.b); if(q.also){ const b2=Math.min(q.also.n,(st.kill[q.also.tg]||0)-(s.b2||0)); return [a+b2,q.n+q.also.n]; } return [a,q.n]; }
    case 'catchk': return [Math.min(q.n,(st.kind[q.tg]||0)-s.b),q.n]; case 'have': return [Math.min(q.n,inv(q.tg)),q.n]; case 'craft': return [Math.min(1,(st.craft[q.tg]||0)-s.b),1];
    case 'build': return [Math.min(1,st.build-s.b),1]; case 'boss': return [Math.min(1,(st.boss[q.tg]||0)-s.b),1]; case 'visit': return [S.visited.includes(q.tg)?1:0,1];
    case 'level': return [Math.min(q.n,S.lvl),q.n]; case 'dex': return [Math.min(q.n,dexCount()),q.n]; case 'tame': return [Math.min(q.n,st.tame-s.b),q.n]; }
  return [0,1]; }
function qDone(q){ const [a,b]=qProg(q); return a>=b; }
function npcQuests(id){ return QUESTS.filter(q=>q.npc===id); }
function npcCurrent(id){ for(const q of npcQuests(id)){ const s=S.quests[q.id]; if(!s||s.st!=='done') return q; } return null; }
function npcState(id){ const q=npcCurrent(id); if(!q) return null; const s=S.quests[q.id]; if(!s) return 'new'; return qDone(q)?'done':null; }
function acceptQuest(q){ S.quests[q.id]={st:'active',b:qBase(q),b2:qBaseAlso(q)}; sfx('ui_open'); toast('📜 '+q.t,3); updateQuestHUD(); saveDirty=true; }
function completeQuest(q){ if(q.k==='have') addItem(q.tg,-q.n); S.quests[q.id].st='done'; const r=q.rw; addItem('emerald',r.em||0); for(const k in (r.it||{})) addItem(k,r.it[k]); sfx('quest'); gainXP(r.xp||0);
  toast(`🎉 퀘스트 완료! 💚 ${r.em||0} · ⭐ ${r.xp||0}`+Object.keys(r.it||{}).map(k=>' '+(ITEMS[k].e||'🗡️')).join(''),3.5); burst(player.pos.x,player.pos.y+2,player.pos.z,0xffe14a,20,4); updateQuestHUD(); updateStats(); renderHot(); saveDirty=true; }
function questCheck(){ updateQuestHUD(); }
let questHUDkey='';
function updateQuestHUD(){ const act=QUESTS.filter(q=>S.quests[q.id]&&S.quests[q.id].st==='active'); let html='';
  act.slice(0,3).forEach(q=>{ const [a,b]=qProg(q); const done=a>=b; html+=`<div class="${done?'ok':''}">${done?'✅':'📜'} ${q.t.length>26?q.t.slice(0,25)+'…':q.t} <b>${done?'완료! '+NPCS[q.npc].e+'에게':a+'/'+b}</b></div>`; });
  if(html!==questHUDkey){ questHUDkey=html; $('quests').innerHTML=html; } }
// 나침반: 할 일 위치
function objective(){ for(const n of npcs){ const st=npcState(n.id); if(st==='done') return {p:n.pos,e:n.n.e,txt:'보상 받기'}; }
  const bq=QUESTS.find(q=>q.k==='boss'&&S.quests[q.id]&&S.quests[q.id].st==='active'&&MAPS[S.map].boss===q.tg); if(bq&&genInfo.altar) return {p:new V(...genInfo.altar),e:'🔮',txt:'보스 제단'};
  for(const n of npcs){ if(npcState(n.id)==='new') return {p:n.pos,e:n.n.e,txt:'새 퀘스트'}; }
  if(genInfo.altar&&!S.bosses.includes(MAPS[S.map].boss)) return {p:new V(...genInfo.altar),e:'🔮',txt:'보스 제단'}; return null; }
function updateCompass(){ const o=objective(); const el=$('compass'); if(!o){ el.style.display='none'; beacon.visible=false; return; } el.style.display='flex';
  const dx=o.p.x-player.pos.x, dz=o.p.z-player.pos.z, dist=Math.hypot(dx,dz); const ang=Math.atan2(dx,dz)-Math.atan2(-Math.sin(yaw),-Math.cos(yaw));
  $('carrow').style.transform=`rotate(${-ang}rad)`; $('ctext').textContent=`${o.e} ${o.txt} ${Math.round(dist)}m`;
  if(genInfo.altar){ beacon.visible=!bossMob; beacon.position.set(genInfo.altar[0],genInfo.altar[1]+28,genInfo.altar[2]); } }

/* ================= 패널 ================= */
function openPanel(title,html,wide){ paused=true; $('ptitle').innerHTML=title; $('pbody').innerHTML=html; $('panel').style.display='flex'; $('pbox').classList.toggle('wide',!!wide); $('pbody').scrollTop=0; resetInput(); sfx('ui_open'); }
function closePanel(){ if($('panel').style.display==='none') return; $('panel').style.display='none'; paused=false; sfx('ui_close'); }
function tabs(list,cur,fn){ return `<div class="tabs">${list.map(([k,n])=>`<button class="tab${k===cur?' on':''}" data-tab="${k}">${n}</button>`).join('')}</div>`; }
function bindTabs(fn){ $('pbody').querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{ sfx('ui_click'); fn(b.dataset.tab); }); }

// ---- 지도 ----
function mapOpen(id){ return S.bosses.length>=MAPS[id].need||S.visited.includes(id); }
function openMap(){ let h='<div class="maps">'; MAP_ORDER.forEach(id=>{ const M=MAPS[id]; const open=mapOpen(id);
    h+=`<div class="mapc${id===S.map?' cur':''}${open?'':' lock'}" data-m="${id}" style="background:${M.bg}"><div class="em">${open?M.e:'🔒'}</div><div class="nm">${M.n}</div><div class="ds">${id===S.map?'⭐ 지금 여기 있어요':(open?M.ds:`보스 ${M.need}마리를 물리치면 열려요 (${S.bosses.length}/${M.need})`)}</div>${S.bosses.includes(M.boss)?'<div class="ds">👑 보스 물리침</div>':''}</div>`; });
  h+='</div><div class="tip">지도마다 지은 집은 그대로 남아 있어요. 보스를 물리칠수록 새 지도가 열려요!</div>';
  openPanel('🗺️ 어디로 모험을 떠날까?',h,1); $('pbody').querySelectorAll('[data-m]').forEach(c=>c.onclick=()=>{ const id=c.dataset.m; if(!mapOpen(id)){ sfx('ui_error'); toast('🔒 아직 잠겨 있어요. 보스를 물리쳐 보세요!'); return; } closePanel(); if(id!==S.map) travel(id); }); }
// ---- 가방 ----
let bagTab='char';
function openBag(tab){ bagTab=tab||bagTab; let h=tabs([['char','🧍 내 캐릭터'],['blocks','🧱 블록'],['furn','🛋️ 가구'],['mats','🪵 재료'],['food','🍖 음식'],['clothes','👕 옷장']],bagTab);
  if(bagTab!=='char') h+=`<div class="sub">고른 칸: ${S.sel+1}번 — 누르면 아래 칸에 들어가요</div>`;
  if(bagTab==='blocks'){ h+='<div class="grid">'; BUILD_KEYS.forEach(k=>{ const id=B[k]; h+=`<div class="cell${S.hot[S.sel]==='b:'+k?' cur':''}" data-s="b:${k}"><img src="${BD[id].icon}"><span>${BD[id].name}</span></div>`; }); h+='</div>'; }
  else if(bagTab==='furn'){ h+='<div class="tip" style="margin:0 0 1.4vmin">가구를 놓고 가까이 가면 버튼이 떠요. 앉기, 켜기, 열어 보기를 해 봐요!</div><div class="grid">'; FURN_KEYS.forEach(k=>{ const id=B[k]; h+=`<div class="cell${S.hot[S.sel]==='b:'+k?' cur':''}" data-s="b:${k}"><img src="${BD[id].icon}"><span>${BD[id].name}</span><span class="cnt">${FURN[k.toLowerCase()].btn}</span></div>`; }); h+='</div>'; }
  else if(bagTab==='char'){ h+=charHTML(); }
  else if(bagTab==='gear'){ const list=Object.keys(ITEMS).filter(k=>['weapon','tool','bow','staff','net','armor'].includes(ITEMS[k].t)&&inv(k)>0); h+='<div class="grid">'; if(!list.length) h+='<div class="tip">아직 없어요. 🔨 제작에서 만들어 보세요!</div>';
    list.forEach(k=>{ const it=ITEMS[k]; const eq=it.t==='armor'&&S.armor===k; h+=`<div class="cell${S.hot[S.sel]==='i:'+k||eq?' cur':''}" data-s="i:${k}"><img class="px" src="${iconURL(k)}"><span>${it.n}</span><span class="cnt">${it.t==='armor'?(eq?'입는 중 · 방어 '+Math.round(it.def*100)+'%':'누르면 입어요'):(it.dmg?'공격 '+it.dmg:'')}</span></div>`; }); h+='</div>'; }
  else if(bagTab==='mats'){ const list=Object.keys(ITEMS).filter(k=>['mat','ammo','special'].includes(ITEMS[k].t)&&inv(k)>0); h+='<div class="grid">'; if(!list.length) h+='<div class="tip">나무를 부수거나 동물·몬스터를 잡으면 재료가 모여요.</div>';
    list.forEach(k=>{ h+=`<div class="cell" data-s="i:${k}"><div class="em">${ITEMS[k].e}</div><span>${ITEMS[k].n}</span><span class="cnt">${inv(k)}개</span></div>`; }); h+='</div>'; }
  else if(bagTab==='food'){ const list=FOOD_ORDER.filter(k=>inv(k)>0); h+='<div class="grid">'; if(!list.length) h+='<div class="tip">동물을 잡으면 고기가 나와요. 🔥 모닥불을 보고 놓기 버튼을 누르면 구워져요.</div>';
    list.forEach(k=>{ h+=`<div class="cell" data-f="${k}"><div class="em">${ITEMS[k].e}</div><span>${ITEMS[k].n}</span><span class="cnt">${inv(k)}개 · +${ITEMS[k].f}</span></div>`; }); h+='</div>'; }
  else if(bagTab==='clothes'){ h+=`<div class="sub">💚 에메랄드 ${inv('emerald')}개 · 👁️ 버튼으로 내 모습을 볼 수 있어요</div><div class="grid">`; OUTFITS.forEach(o=>{ const own=S.outfits.includes(o.id); h+=`<div class="cell${S.outfit===o.id?' cur':''}" data-o="${o.id}"><div class="sw" style="background:linear-gradient(#${o.shirt.toString(16).padStart(6,'0')} 55%,#${o.pants.toString(16).padStart(6,'0')} 55%)"></div><span>${o.n}</span><span class="cnt">${S.outfit===o.id?'입는 중':(own?'입기':'💚 '+o.p)}</span></div>`; }); h+='</div>'; }
  openPanel('🎒 가방',h,1); bindTabs(t=>openBag(t)); if(bagTab==='char') bindChar();
  $('pbody').querySelectorAll('[data-s]').forEach(c=>c.onclick=()=>{ const s=c.dataset.s; const inf=slotInfo(s); if(inf.t==='i'&&inf.it.t==='armor'){ S.armor=S.armor===inf.id?null:inf.id; sfx('shield'); toast(S.armor?`🛡️ ${inf.name}을(를) 입었어요`:'갑옷을 벗었어요'); openBag(); return; }
    const i=S.hot.indexOf(s); if(i>=0) S.sel=i; else S.hot[S.sel]=s; renderHot(); updateHeld(); saveDirty=true; sfx('ui_select'); closePanel(); toast(inf.name,1.2); });
  $('pbody').querySelectorAll('[data-f]').forEach(c=>c.onclick=()=>{ eat(c.dataset.f); openBag(); });
  $('pbody').querySelectorAll('[data-o]').forEach(c=>c.onclick=()=>{ const o=OUTFITS.find(x=>x.id===c.dataset.o); if(!S.outfits.includes(o.id)){ if(inv('emerald')<o.p){ sfx('ui_error'); toast(`💚 에메랄드가 ${o.p-inv('emerald')}개 더 필요해요`); return; } addItem('emerald',-o.p); S.outfits.push(o.id); sfx('coin'); }
    S.outfit=o.id; buildPlayerModel(); sfx('ui_select'); toast(`👕 ${o.n} 옷으로 갈아입었어요!`); saveDirty=true; updateStats(); openBag(); }); }
// ---- 제작 ----
function canCraft(r){ return Object.keys(r[2]).every(k=>inv(k)>=r[2][k]); }
function openCraft(){ let h='<div class="sub">재료가 있으면 초록색! 누르면 만들어져요</div><div class="rlist">';
  RECIPES.forEach((r,i)=>{ const [k,n,need]=r; const ok=canCraft(r); const it=ITEMS[k]; h+=`<div class="rcp${ok?' ok':''}" data-r="${i}"><div class="ri">${it.ic?`<img class="px" src="${iconURL(k)}">`:`<span class="em2">${it.e}</span>`}</div><div class="rt"><b>${it.n}${n>1?' ×'+n:''}</b><span>${Object.keys(need).map(m=>`${ITEMS[m].e} ${ITEMS[m].n} ${inv(m)}/${need[m]}`).join(' · ')}</span></div></div>`; });
  h+='</div>'; openPanel('🔨 제작',h,1);
  $('pbody').querySelectorAll('[data-r]').forEach(c=>c.onclick=()=>{ const r=RECIPES[+c.dataset.r]; if(!canCraft(r)){ sfx('ui_error'); toast('재료가 부족해요'); return; } for(const k in r[2]) addItem(k,-r[2][k]); addItem(r[0],r[1]); sfx('craft'); stat('craft',r[0]);
    toast(`🔨 ${ITEMS[r[0]].n} 완성!`); const it=ITEMS[r[0]]; if(['weapon','tool','bow','staff','net'].includes(it.t)&&!S.hot.includes('i:'+r[0])){ const e=S.hot.findIndex(s=>s.startsWith('b:')); if(e>=0){ S.hot[e]='i:'+r[0]; } } renderHot(); updateEat(); openCraft(); }); }
// ---- 도감 ----
let dexTab='animal';
function dexCount(){ return Object.keys(S.dex).filter(k=>S.dex[k].n>0&&MOBS[k]&&!MOBS[k].nodex).length; }
const DEX_LIST=['animal','insect','fish','monster','boss'].flatMap(kd=>Object.keys(MOBS).filter(k=>!MOBS[k].nodex&&MOBS[k].k===kd));
function whereOf(k){ const out=[]; MAP_ORDER.forEach(id=>{ const M=MAPS[id]; if(M.animals.some(a=>a[0]===k)||M.insects.includes(k)||M.fish.includes(k)||M.monsters.some(a=>a[0]===k)||M.boss===k) out.push(M.e+' '+M.n); }); return out.join(', ')||'???'; }
function openDex(tab){ dexTab=tab||dexTab; const kinds=[['animal','🐾 동물'],['insect','🦋 곤충'],['fish','🐟 물고기'],['monster','👾 몬스터'],['boss','👑 보스']];
  const tot=dexCount(); let h=`<div class="dexhead"><div>📖 모은 친구 <b>${tot}</b> / ${DEX_LIST.length}</div><div class="pbar"><i style="width:${tot/DEX_LIST.length*100}%"></i></div><div class="sub">10종을 모을 때마다 💚 에메랄드 5개 선물!</div></div>`;
  h+=tabs(kinds.map(([k,n])=>{ const all=DEX_LIST.filter(x=>MOBS[x].k===k); const got=all.filter(x=>S.dex[x]&&S.dex[x].n>0).length; return [k,`${n} ${got}/${all.length}`]; }),dexTab);
  h+='<div class="dex">'; const list=DEX_LIST.filter(k=>MOBS[k].k===dexTab);
  list.forEach(k=>{ const d=MOBS[k], r=S.dex[k], got=r&&r.n>0; const no=DEX_LIST.indexOf(k)+1;
    h+=`<div class="dcard${got?'':' unk'} r${d.r}" data-d="${k}"><div class="no">No.${String(no).padStart(3,'0')}</div><img data-th="${k}" data-sil="${got?0:1}" alt=""><div class="nm">${got?d.n:'???'}</div><div class="st">${'★'.repeat(d.r)}${'☆'.repeat(3-d.r)}</div>${got?`<div class="cnt">${d.k==='insect'||d.k==='fish'?'잡은':'만난'} ${r.n}</div>`:''}</div>`; });
  h+='</div>'; openPanel('📖 도윤이의 도감',h,1); bindTabs(t=>openDex(t));
  const imgs=[...$('pbody').querySelectorAll('img[data-th]')]; let i=0; (function step(){ const end=Math.min(imgs.length,i+6); for(;i<end;i++){ const im=imgs[i]; im.src=thumb(im.dataset.th,im.dataset.sil==='1'); } if(i<imgs.length&&$('panel').style.display!=='none') setTimeout(step,16); })();
  $('pbody').querySelectorAll('[data-d]').forEach(c=>c.onclick=()=>dexDetail(c.dataset.d)); }
function dexDetail(k){ const d=MOBS[k], r=S.dex[k], got=r&&r.n>0; sfx('ui_click');
  const h=`<div class="detail"><img src="${thumb(k,!got)}"><div><div class="big2">${got?d.e+' '+d.n:'❓ ???'}</div><div class="st">${'★'.repeat(d.r)}${'☆'.repeat(3-d.r)} ${['','흔해요','조금 귀해요','아주 귀해요'][d.r]}</div>
    <p>${got?d.desc:'아직 만나지 못했어요. 잡거나 친구가 되면 도감에 들어가요!'}</p><p>📍 사는 곳: ${whereOf(k)}</p>${d.k==='monster'&&!d.dayMon&&d.night?'<p>🌙 밤에 나타나요</p>':''}${got?`<p>🏆 ${r.n}번 만났어요</p>`:''}
    <button class="big sm" id="dexBack">← 도감으로</button></div></div>`;
  openPanel('📖 도감',h,1); $('dexBack').onclick=()=>openDex(); }
function newDex(k){ const d=MOBS[k]; sfx('ding'); toast(`📖 도감 등록! ${d.e} ${d.n}`,3); const n=dexCount(); if(Math.floor(n/10)>S.dexRw){ S.dexRw=Math.floor(n/10); addItem('emerald',5); setTimeout(()=>{ sfx('coin'); toast(`🎁 도감 ${S.dexRw*10}종 달성! 💚 에메랄드 5개`,3); },1500); } questCheck(); }
// ---- 설정 ----
function openSet(){ const s=S.set; const sensN=s.sens<.8?'느리게':s.sens>1.2?'빠르게':'보통';
  const h=`<button class="big sm" id="sMain" style="width:100%;margin-bottom:1.6vmin;background:#3a8aff">🏠 처음 화면으로 나가기</button><div class="row"><span>🧟 몬스터 나오기</span><button class="tog${s.zom?'':' off'}" id="sZom">${s.zom?'켜짐':'꺼짐'}</button></div>
  <div class="row"><span>🔊 효과음</span><button class="tog${s.sound?'':' off'}" id="sSnd">${s.sound?'켜짐':'꺼짐'}</button></div>
  <div class="row"><span>🎵 배경 음악</span><button class="tog${s.music?'':' off'}" id="sMus">${s.music?'켜짐':'꺼짐'}</button></div>
  <div class="row"><span>🕹️ 쉬운 조작 (한 손으로 걷고 돌기 · 자동 조준)</span><button class="tog${s.easy?'':' off'}" id="sEasy">${s.easy?'켜짐':'꺼짐'}</button></div>
  <div class="row"><span>👀 둘러보기 속도</span><button class="tog" id="sSens">${sensN}</button></div>
  <div class="row"><span>👨‍👩‍👦 부모님 페이지 (오늘 시간 더 주기·빼기)</span><button class="tog" id="sPar">열기</button></div>
  <div class="row"><span>🏃 시작 지점으로 돌아가기</span><button class="tog" id="sHome">이동</button></div>
  <div class="row"><span>🧹 이 지도 처음 모습으로</span><button class="tog off" id="sReset">다시 만들기</button></div>
  <div class="tip">진행 기록은 이 기기에 자동으로 저장돼요. 레벨 ${S.lvl} · 보스 ${S.bosses.length}/12 · 도감 ${dexCount()}/${DEX_LIST.length}</div>`;
  openPanel('⚙️ 설정',h);
  $('sZom').onclick=()=>{ s.zom=!s.zom; if(!s.zom) for(let i=mobs.length-1;i>=0;i--) if(mobs[i].d.k==='monster'){ dropBar(mobs[i]); removeMob(mobs[i]); } saveDirty=true; openSet(); };
  $('sEasy').onclick=()=>{ s.easy=!s.easy; saveDirty=true; openSet(); updateJoyHint(); };
  $('sSnd').onclick=()=>{ s.sound=!s.sound; applyVolumes(); saveDirty=true; openSet(); };
  $('sMus').onclick=()=>{ s.music=!s.music; applyVolumes(); saveDirty=true; openSet(); };
  $('sSens').onclick=()=>{ s.sens=s.sens<.8?1:s.sens>1.2?.6:1.5; saveDirty=true; openSet(); };
  $('sHome').onclick=()=>{ closePanel(); const sp=genInfo.spawn; player.pos.set(sp[0],sp[1],sp[2]); player.vel.set(0,0,0); };
  $('sReset').onclick=()=>{ const b=$('sReset'); if(!b.dataset.ok){ b.dataset.ok=1; b.textContent='정말? 한 번 더!'; b.classList.remove('off'); b.style.background='#d9443b'; return; } S.maps[S.map]={e:{}}; closePanel(); travel(S.map); }; }
// ---- 마을 사람 ----
function talkTo(o){ const n=o.n; const q=npcCurrent(o.id); const s=q&&S.quests[q.id]; sfx('ui_open');
  let h=`<div class="npc"><div class="face">${n.e}</div><div class="bubble"><b>${n.n}</b><p>${n.hi}</p></div></div>`;
  if(q){ if(!s) h+=`<div class="qbox"><div class="qt">📜 새 부탁</div><p>${q.t}</p><div class="rw">보상: 💚 ${q.rw.em} · ⭐ ${q.rw.xp}${Object.keys(q.rw.it||{}).map(k=>` · ${ITEMS[k].e||'🗡️'} ${ITEMS[k].n}`).join('')}</div><button class="big" id="qAcc">좋아요!</button></div>`;
    else { const [a,b]=qProg(q); h+=`<div class="qbox"><div class="qt">📜 하는 중</div><p>${q.t}</p><div class="pbar"><i style="width:${a/b*100}%"></i></div><div class="rw">${a} / ${b}</div>${a>=b?'<button class="big" id="qDone">🎁 보상 받기</button>':''}</div>`; } }
  else h+=`<div class="qbox"><p>고마워, 도윤아! 우리 동네 부탁은 다 들어줬구나. 🎉</p></div>`;
  if(n.shop||true) h+=`<div class="btnrow">${n.shop?'<button class="big gray" id="shopBuy">🛒 물건 사기</button>':''}<button class="big gray" id="shopSell">💚 재료 팔기</button></div>`;
  openPanel(n.e+' '+n.n,h,1);
  if($('qAcc')) $('qAcc').onclick=()=>{ acceptQuest(q); closePanel(); };
  if($('qDone')) $('qDone').onclick=()=>{ completeQuest(q); talkTo(o); };
  if($('shopBuy')) $('shopBuy').onclick=()=>openShop(o,'buy'); $('shopSell').onclick=()=>openShop(o,'sell'); }
const SELL={wool:4,leather:3,bone:5,string:5,feather:6,scale:2,pearl:1,firegem:1,iron:3,gold:2,rotten:10,coal:8,shell:3,ink:3,star:2,slimeball:4,powder:4,cobble:32,log:24};
function openShop(o,mode){ let h=`<div class="sub">💚 에메랄드 ${inv('emerald')}개</div><div class="rlist">`;
  if(mode==='buy') (SHOPS[o.n.shop]||[]).forEach(([k,n,p],i)=>{ const it=ITEMS[k]; h+=`<div class="rcp${inv('emerald')>=p?' ok':''}" data-b="${i}"><div class="ri">${it.ic?`<img class="px" src="${iconURL(k)}">`:`<span class="em2">${it.e}</span>`}</div><div class="rt"><b>${it.n}${n>1?' ×'+n:''}</b><span>💚 ${p}</span></div></div>`; });
  else Object.keys(SELL).forEach(k=>{ const n=SELL[k]; h+=`<div class="rcp${inv(k)>=n?' ok':''}" data-sl="${k}"><div class="ri"><span class="em2">${ITEMS[k].e}</span></div><div class="rt"><b>${ITEMS[k].n} ${n}개 → 💚 1</b><span>가진 것 ${inv(k)}개</span></div></div>`; });
  h+='</div><button class="big sm gray" id="shBack">← 돌아가기</button>'; openPanel(o.n.e+(mode==='buy'?' 상점':' 재료 팔기'),h,1); $('shBack').onclick=()=>talkTo(o);
  $('pbody').querySelectorAll('[data-b]').forEach(c=>c.onclick=()=>{ const [k,n,p]=SHOPS[o.n.shop][+c.dataset.b]; if(inv('emerald')<p){ sfx('ui_error'); toast('💚 에메랄드가 부족해요'); return; } addItem('emerald',-p); addItem(k,n); sfx('coin'); toast(`🛒 ${ITEMS[k].n} 샀어요!`); renderHot(); updateEat(); updateStats(); openShop(o,'buy'); });
  $('pbody').querySelectorAll('[data-sl]').forEach(c=>c.onclick=()=>{ const k=c.dataset.sl,n=SELL[k]; if(inv(k)<n){ sfx('ui_error'); toast('개수가 부족해요'); return; } addItem(k,-n); addItem('emerald',1); sfx('coin'); updateStats(); openShop(o,'sell'); }); }
// ---- 보스 ----
function askBoss(){ const M=MAPS[S.map]; const d=MOBS[M.boss]; const done=S.bosses.includes(M.boss);
  openPanel('🔮 보스 제단',`<div class="detail"><img src="${thumb(M.boss,false)}"><div><div class="big2">${d.e} ${d.n}</div><p>${d.desc}</p><p>❤️ 체력 ${d.hp} · ${done?'이미 한 번 물리쳤어요! 다시 싸워도 보상이 나와요':'물리치면 새로운 지도가 열려요'}</p><p class="sm2">추천: 좋은 무기와 갑옷, 구운 고기를 챙겨요. 높은 곳에서 뛰어내리며 때리면 💥치명타!</p>
  <div class="btnrow"><button class="big red" id="bGo">⚔️ 싸울래요!</button><button class="big gray" id="bNo">아직이요</button></div></div></div>`,1);
  $('bGo').onclick=()=>{ closePanel(); summonBoss(genInfo.altar); }; $('bNo').onclick=closePanel; }
function onBossWin(type,first){ const before=MAP_ORDER.filter(id=>S.bosses.length-1>=MAPS[id].need); const now=MAP_ORDER.filter(id=>S.bosses.length>=MAPS[id].need); const newly=first?now.filter(x=>!before.includes(x)&&!S.visited.includes(x)):[];
  gainXP(0); questCheck(); musicSet(musicKey()); saveDirty=true; save();
  if(type==='darkdragon'&&first){ sfx('unlock'); openPanel('🏆 모험 완료!',`<div class="ending"><div class="em3">🌟🐲🌟</div><h3>도윤이가 별빛 하늘섬을 구했어요!</h3><p>12개의 세계를 모험하고 보스 12마리를 모두 물리쳤어요.<br>이제 도감을 꽉 채우고, 멋진 집과 성을 마음껏 지어 보세요!</p><p>레벨 ${S.lvl} · 도감 ${dexCount()}/${DEX_LIST.length}</p><button class="big" id="endOk">계속 모험하기</button></div>`,1); $('endOk').onclick=closePanel; return; }
  if(newly.length){ sfx('unlock'); openPanel('🎉 새 지도가 열렸어요!',`<div class="ending"><div class="em3">${newly.map(id=>MAPS[id].e).join(' ')}</div><h3>${newly.map(id=>MAPS[id].n).join(', ')}</h3><p>🗺️ 지도 버튼을 눌러 떠나 보세요!</p><button class="big" id="endOk">좋아요!</button></div>`,1); $('endOk').onclick=closePanel; }
  else toast(`👑 ${MOBS[type].n}을(를) 물리쳤어요!`,3); }

/* ================= 쉬운 건축 ================= */
let buildMode=null, ghost=null, buildQueue=[], undoStack=[], undoT=0;
function openBuild(){ const st=S.style||'wood'; let h=`<div class="sub">벽 재료를 고르고, 짓고 싶은 건물을 눌러요. 도윤이 앞에 미리 보여 줘요!</div><div class="chips">${STYLES.map(s=>`<button class="chip${s.id===st?' on':''}" data-st="${s.id}">${s.e} ${s.n}</button>`).join('')}</div>`;
  [['house','🏠 집과 건물'],['town','🏙️ 우리 동네'],['heritage','🏯 문화유산·명소']].forEach(([c,t])=>{ h+=`<div class="sec">${t}</div><div class="bgrid">`; BLUEPRINTS.filter(b=>(b.cat||'house')===c).forEach(b=>{ h+=`<div class="bcard" data-bp="${b.id}"><img data-bt="${b.id}"><span>${b.e} ${b.n}</span></div>`; }); h+='</div>'; });
  h+='<div class="sec">🛠️ 도우미 도구</div><div class="bgrid">'; HELPERS.forEach(b=>{ h+=`<div class="bcard sm" data-bp="${b.id}"><div class="em">${b.e}</div><span>${b.n}</span></div>`; }); h+='</div>';
  h+=`<button class="big sm" id="rmBtn" style="background:#e05a4a">🧹 지은 건물 없애기</button> `;
  if(undoStack.length) h+=`<button class="big gray sm" id="undoBtn2">↩️ 방금 지은 것 되돌리기</button>`;
  openPanel('🏗️ 쉬운 건축',h,1);
  $('pbody').querySelectorAll('[data-st]').forEach(c=>c.onclick=()=>{ S.style=c.dataset.st; sfx('ui_select'); openBuild(); });
  const imgs=[...$('pbody').querySelectorAll('img[data-bt]')]; let i=0; (function step(){ const end=Math.min(imgs.length,i+3); for(;i<end;i++){ const b=BLUEPRINTS.find(x=>x.id===imgs[i].dataset.bt); imgs[i].src=bpThumb(b,st); } if(i<imgs.length&&$('panel').style.display!=='none') setTimeout(step,16); })();
  $('pbody').querySelectorAll('[data-bp]').forEach(c=>c.onclick=()=>{ const id=c.dataset.bp; closePanel(); startBuild(id); });
  $('rmBtn').onclick=()=>{ closePanel(); startRemove(); };
  if($('undoBtn2')) $('undoBtn2').onclick=()=>{ closePanel(); undoBuild(); }; }
function startBuild(id){ const bp=BLUEPRINTS.find(b=>b.id===id)||HELPERS.find(b=>b.id===id); buildMode={bp,rot:0,style:S.style||'wood'}; makeGhost(); $('buildbar').style.display='flex'; $('hotbar').style.display='none'; $('bbName').textContent=bp.e+' '+bp.n; toast('초록색 미리보기를 보고, 놓을 곳을 바라본 뒤 ✅ 짓기!',3); }
function cancelBuild(){ buildMode=null; if(ghost){ scene.remove(ghost); ghost.traverse(c=>{ if(c.geometry) c.geometry.dispose(); }); ghost=null; } $('buildbar').style.display='none'; $('hotbar').style.display='flex'; }
function cardRot(){ const fx=-Math.sin(yaw), fz=-Math.cos(yaw); if(Math.abs(fx)>Math.abs(fz)) return fx>0?1:3; return fz>0?0:2; }
let ghostKey='';
function makeGhost(){ if(!buildMode) return; const r=(cardRot()+buildMode.rot)%4; const key=buildMode.bp.id+buildMode.style+r; if(key===ghostKey&&ghost) return; ghostKey=key;
  if(ghost){ scene.remove(ghost); ghost.traverse(c=>{ if(c.geometry) c.geometry.dispose(); }); }
  const cells=bpCells(buildMode.bp,buildMode.style,r); const map=new Map(); let mn=[99,99,99],mx=[-99,-99,-99];
  cells.forEach(c=>{ const b=c.b||B.GLASS; if(!c.b&&c.y>=0) return; map.set(c.x+','+c.y+','+c.z,c.b?c.b:0); mn=[Math.min(mn[0],c.x),Math.min(mn[1],c.y),Math.min(mn[2],c.z)]; mx=[Math.max(mx[0],c.x),Math.max(mx[1],c.y),Math.max(mx[2],c.z)]; });
  const getF=(x,y,z)=>map.get(x+','+y+','+z)||0; const [A,Bt,G]=meshVoxels(getF,mn[0],mx[0]+1,mn[1],mx[1]+1,mn[2],mx[2]+1,null,null);
  ghost=new THREE.Group(); const gm=new THREE.MeshBasicMaterial({map:atlasTex,vertexColors:true,transparent:true,opacity:.55,depthWrite:false,color:0xb8ffb8});
  [A,Bt,G].forEach(g=>{ const geo=geoFrom(g); if(geo) ghost.add(new THREE.Mesh(geo,gm)); });
  const bb=new THREE.Box3(new V(mn[0],mn[1],mn[2]),new V(mx[0]+1,mx[1]+1,mx[2]+1)); const helper=new THREE.Box3Helper(bb,0x40ff40); ghost.add(helper); ghost.userData.mn=mn; ghost.userData.mx=mx; scene.add(ghost); }
function ghostAnchor(){ const r=(cardRot()+buildMode.rot)%4; const fx=Math.round(-Math.sin(yaw)), fz=Math.round(-Math.cos(yaw)); const dir=[[0,1],[1,0],[0,-1],[-1,0]][cardRot()];
  const ax=Math.floor(player.pos.x)+dir[0]*2, az=Math.floor(player.pos.z)+dir[1]*2; let ay=Math.floor(player.pos.y+.01);
  return [ax,ay,az,r]; }
function updateGhost(){ if(!buildMode) return; makeGhost(); const [ax,ay,az]=ghostAnchor(); ghost.position.set(ax,ay,az); ghost.children.forEach(c=>{ if(c.material&&c.material.opacity) c.material.opacity=.45+Math.sin(performance.now()/200)*.12; }); }
function buildConfirm(){ if(!buildMode||buildQueue.length) return; const [ax,ay,az,r]=ghostAnchor(); const cells=bpCells(buildMode.bp,buildMode.style,r); if(buildMode.bad){ sfx('ui_error'); toast('🙋 거기엔 마을 사람이 있어요! 빨간색이 초록색이 되게 옆으로 가서 지어요',3); return; } const undo=[]; const q=[];
  const seen=new Set(); const put=(x,y,z,b,fr)=>{ if(x<0||z<0||x>=W||z>=D||y<1||y>=H) return; const k=I(x,y,z); if(seen.has(k)) return; const old=world[k]; if(old&&BD[old].hard) return; if(old===b) return; seen.add(k); undo.push([x,y,z,old]); q.push([x,y,z,b,(r+2+(fr||0))%4]); };
  // 기초
  cells.forEach(c=>{ if(c.y===-1&&c.b){ for(let y=ay-2;y>ay-8;y--){ const x=ax+c.x,z=az+c.z; const g=get(x,y,z); if(g&&BD[g].solid) break; put(x,y,z,B.DIRT); } } });
  cells.sort((a,b)=>a.y-b.y).forEach(c=>put(ax+c.x,ay+c.y,az+c.z,c.b,c.fr));
  if(buildMode.bp.sign){ let my=-9,sx=0,sz=0,n=0; cells.forEach(c=>{ if(c.b){ my=Math.max(my,c.y); sx+=c.x; sz+=c.z; n++; } }); const sg={x:ax+sx/n+.5,y:ay+my+2.2,z:az+sz/n+.5,t:buildMode.bp.sign}; const m=mapState(S.map); m.signs=m.signs||[]; m.signs.push(sg); addSignSprite(sg); undo.sign=sg; }
  // 플레이어가 안에 끼이지 않게
  buildQueue=q; undoStack.push(undo); if(undoStack.length>10) undoStack.shift(); undoT=25; stat('build'); sfx('craft'); const nm=buildMode.bp.n; cancelBuild(); toast(`🏗️ ${nm} 짓는 중…`,2); }
function undoBuild(){ const u=undoStack.pop(); if(!u) return; if(u.sign) removeSign(u.sign); for(let i=u.length-1;i>=0;i--){ const [x,y,z,b]=u[i]; setBlock(x,y,z,b); } sfx('ui_close'); toast('↩️ 되돌렸어요'); undoT=0; }
function updateBuildQueue(dt){ if(!buildQueue.length) return; const n=Math.max(12,Math.ceil(buildQueue.length/40)); for(let i=0;i<n&&buildQueue.length;i++){ const [x,y,z,b,fr]=buildQueue.shift(); if(b&&BD[b].furn) pendingFRot=fr; setBlock(x,y,z,b); if(i===0){ sfx('place',{v:.5}); burst(x+.5,y+.5,z+.5,b?BD[b].pc:0xbbbbbb,2,2); } }
  if(!buildQueue.length){ sfx('ding'); toast(buildQueue.msg||'🎉 완성!'); if(fixNPCs()) setTimeout(()=>toast('🙋 마을 사람이 집 밖으로 나왔어요',2.5),1200); if(hits(player.pos.x,player.pos.y,player.pos.z,player.w,player.h)){ for(let k=0;k<12&&hits(player.pos.x,player.pos.y,player.pos.z,player.w,player.h);k++) player.pos.y+=1; } } }

/* ================= 1인칭 손·3인칭 몸 ================= */
let heldMesh=null, playerModel=null;
const hand=new THREE.Group(); camera.add(hand); hand.position.set(.42,-.4,-.7);
function blockMesh(id){ const d=BD[id]; const geo=new THREE.BoxGeometry(1,1,1); const uv=geo.attributes.uv; const tiles=[d.s,d.s,d.t,d.b,d.s,d.s];
  for(let f=0;f<6;f++){ const t=tiles[f]; for(let v=0;v<4;v++){ const i=f*4+v; const u=uv.getX(i), w=uv.getY(i); uv.setXY(i,(t+(u>.5?.999:.001))/AT,w>.5?.999:.001); } }
  return new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:atlasTex})); }
function updateHeld(){ if(heldMesh){ hand.remove(heldMesh); heldMesh=null; } const h=held(); if(!h) return;
  if(h.t==='b'){ heldMesh=blockMesh(h.id); heldMesh.scale.setScalar(.22); heldMesh.rotation.set(.3,.6,0); }
  else { if(h.have<=0) return; const t=new THREE.CanvasTexture(itemIcon(h.id)); t.magFilter=THREE.NearestFilter; heldMesh=new THREE.Mesh(new THREE.PlaneGeometry(.42,.42),new THREE.MeshBasicMaterial({map:t,transparent:true,alphaTest:.5,side:THREE.DoubleSide})); heldMesh.rotation.set(0,-.4,.1); heldMesh.position.set(0,.08,0); }
  hand.add(heldMesh); if(playerModel) attachHeld3P(); }
function buildPlayerModel(){ if(playerModel){ scene.remove(playerModel.g); } const o=OUTFITS.find(x=>x.id===S.outfit)||OUTFITS[0];
  const m=BUILD.hum({skin:o.skin,shirt:o.shirt,pants:o.pants,arms:'down',hair:o.hair}); const h=m.head; h.children.filter(c=>c.position.y===.2).forEach(c=>{});
  h.children.forEach(c=>{ if(c.scale.x===.11||c.scale.x===.22) c.visible=false; }); bx(h,.08,.08,.01,0x2a2a2a,.12,.02,.256); bx(h,.08,.08,.01,0x2a2a2a,-.12,.02,.256); bx(h,.14,.04,.01,0xc86a5a,0,-.12,.256);
  if(o.helm) { bx(h,.56,.3,.56,o.helm,0,.12,0); if(o.id==='astro') bx(h,.4,.26,.02,0x6ab8f0,0,0,.29); }
  if(o.hat){ bx(h,.6,.08,.6,o.hat,0,.26,0); bx(h,.44,o.tall?.5:.18,.44,o.hat,0,o.tall?.5:.36,0); }
  if(o.hood){ bx(h,.56,.56,.56,o.hood,0,.02,-.02); bx(h,.4,.3,.02,o.skin,0,-.02,.27); bx(h,.08,.08,.01,0x2a2a2a,.1,.0,.29); bx(h,.08,.08,.01,0x2a2a2a,-.1,.0,.29); }
  if(o.spikes) for(let i=0;i<4;i++) bx(m.g,.06,.14,.12,o.spikes,0,1.8-i*.25,-.18-(i>1?.05:0));
  if(o.band) bx(h,.53,.08,.53,o.band,0,.12,0);
  if(o.rainbow){ RAINBOW.forEach((b,i)=>{ const c=BD[b].pc; bx(m.g,.52,.1,.28,c,0,1.4-i*.1,0); }); }
  scene.add(m.g); playerModel=m; m.g.visible=S.set.view>1; attachHeld3P(); }
function attachHeld3P(){ if(!playerModel) return; const arm=playerModel.arms[0]; if(arm.userData.item){ arm.remove(arm.userData.item); arm.userData.item=null; } const h=held(); if(!h) return; let m;
  if(h.t==='b'){ m=blockMesh(h.id); m.scale.setScalar(.25); m.position.set(0,-.7,.1); } else { if(h.have<=0) return; const t=new THREE.CanvasTexture(itemIcon(h.id)); t.magFilter=THREE.NearestFilter; m=new THREE.Mesh(new THREE.PlaneGeometry(.6,.6),new THREE.MeshBasicMaterial({map:t,transparent:true,alphaTest:.5,side:THREE.DoubleSide})); m.position.set(0,-.75,.15); m.rotation.set(0,Math.PI/2,-.8); }
  arm.add(m); arm.userData.item=m; }
function fpQuat(){ const q=new THREE.Quaternion(); q.setFromEuler(new THREE.Euler(pitch,yaw,0,'YXZ')); return q; }

/* ================= 지도 이동·불러오기 ================= */
const _sb=setBlock; setBlock=function(x,y,z,b,n){ miniDirty=true; const idx=I(x,y,z); const old=world[idx]; const r=_sb(x,y,z,b,n);
  if(old&&BD[old]&&BD[old].furn&&old!==b){ removeFurn(idx); const fr=mapState(S.map).frot; if(fr) delete fr[idx]; }
  if(b&&BD[b]&&BD[b].furn){ const m=mapState(S.map); m.frot=m.frot||{}; if(pendingFRot!=null){ m.frot[idx]=pendingFRot; pendingFRot=null; } addFurn(idx,BD[b].furn); }
  return r; };
function travel(id){ $('loading').style.display='flex'; storePlayer(); sfx('portal'); setTimeout(()=>{ S.map=id; if(!S.visited.includes(id)) S.visited.push(id); loadMap(id); $('loading').style.display='none'; save(); toast(`${MAPS[id].e} ${MAPS[id].n}에 도착!`,3); questCheck(); },60); }
function loadMap(id){ const M=MAPS[id]; curTint=M.tint; cancelBuild(); buildQueue=[]; undoStack=[]; gen(id); buildAll();
  while(mobs.length){ dropBar(mobs[0]); removeMob(mobs[0]); } bossMob=null; bossBarHide(); while(drops.length){ scene.remove(drops[0].s); drops.shift(); } while(npcs.length){ scene.remove(npcs[0].g); npcs.shift(); } while(projs.length){ scene.remove(projs[0].m); projs.shift(); }
  const m=mapState(id); let p=m.p; if(!p){ const sp=genInfo.spawn; p=[sp[0],sp[1],sp[2],0]; }
  player.pos.set(p[0],p[1],p[2]); yaw=p[3]||0; player.vel.set(0,0,0);
  let guard=0; while(hits(player.pos.x,player.pos.y,player.pos.z,player.w,player.h)&&guard++<H) player.pos.y+=1;
  if(M.surf==='sky'&&!groundBelow(player.pos.x,player.pos.y,player.pos.z)){ const sp=genInfo.spawn; player.pos.set(sp[0],sp[1],sp[2]); }
  $('mapname').textContent=M.e+' '+M.n; if(typeof stuckP!=='undefined') stuckP.copy(player.pos);
  genInfo.npc.forEach(n=>spawnNPC(n.id,n.p));
  for(let i=0;i<10;i++) spawnAnimal(6,20); for(let i=0;i<8;i++) spawnAnimal(20,45); for(let i=0;i<3;i++) spawnInsect(); for(let i=0;i<4;i++) spawnFish();
  S.pets.forEach(t=>{ const o=spawnMob(t,player.pos.x+1,player.pos.y+.5,player.pos.z+1,{pet:true}); if(o) o.friended=true; });
  loadDisplays(); loadFurn(); loadSigns(); player.sit=null; miniDirty=true; mapDirtyT=0; lastClock=''; applyLight(); musicSet(musicKey()); updateQuestHUD(); }

/* ================= 생물 나오기 ================= */
function pickW(list){ const tot=list.reduce((a,b)=>a+b[1],0); let r=Math.random()*tot; for(const [k,w] of list){ r-=w; if(r<=0) return k; } return list[0][0]; }
function spot(minD,maxD,natural){ for(let k=0;k<14;k++){ const a=Math.random()*6.283, r=minD+Math.random()*(maxD-minD); const x=Math.floor(player.pos.x+Math.cos(a)*r), z=Math.floor(player.pos.z+Math.sin(a)*r); const y=surfaceY(x,z,natural); if(y>0) return [x+.5,y,z+.5]; } return null; }
function spawnAnimal(mn,mx){ const M=MAPS[S.map]; if(!M.animals.length) return; const t=pickW(M.animals); const p=spot(mn||16,mx||40,true); if(p) spawnMob(t,p[0],p[1]+(MOBS[t].fly?2:0),p[2]); }
function spawnInsect(){ const M=MAPS[S.map]; const list=M.insects.filter(k=>MOBS[k].nightOnly?!isDay():isDay()||k==='firefly'); if(!list.length) return; const t=list[Math.random()*list.length|0]; const p=spot(6,22,true); if(p) spawnMob(t,p[0],p[1]+(MOBS[t].fly?1:0),p[2]); }
function spawnFish(){ const M=MAPS[S.map]; if(!M.fish.length) return; for(let k=0;k<10;k++){ const a=Math.random()*6.283, r=8+Math.random()*26; const x=Math.floor(player.pos.x+Math.cos(a)*r), z=Math.floor(player.pos.z+Math.sin(a)*r); const ts=topSolid(x,z); if(ts<1) continue; const y=ts+1; if(get(x,y,z)===B.WATER&&get(x,y+1,z)===B.WATER){ const t=M.fish[Math.random()*M.fish.length|0]; spawnMob(t,x+.5,y+.3,z+.5); return; } }
  if(S.map==='ocean'&&Math.random()<.4){ for(let k=0;k<10;k++){ const x=Math.floor(player.pos.x+(Math.random()-.5)*50), z=Math.floor(player.pos.z+(Math.random()-.5)*50); const ts=topSolid(x,z); if(ts>0&&get(x,ts+1,z)===B.WATER){ spawnMob(Math.random()<.5?'octopus':'dolphin',x+.5,ts+1.3,z+.5); return; } } } }
function spawnMonster(cave){ const M=MAPS[S.map]; let list=M.monsters; if(!cave&&isDay()&&!M.always) list=list.filter(([k])=>(M.dayMon||[]).includes(k)); if(!list.length) return;
  const t=pickW(list); if(cave){ for(let k=0;k<20;k++){ const x=Math.floor(player.pos.x+(Math.random()-.5)*30), z=Math.floor(player.pos.z+(Math.random()-.5)*30), y=Math.floor(player.pos.y+(Math.random()-.5)*8); if(Math.hypot(x-player.pos.x,z-player.pos.z)<9) continue; if(!get(x,y,z)&&!get(x,y+1,z)&&solidFor(x,y-1,z)&&colTop[x+z*W]>y+3){ spawnMob(t,x+.5,y,z+.5); return; } } return; }
  const p=spot(14,30,true); if(p) spawnMob(t,p[0],p[1]+(MOBS[t].fly?2:0),p[2]); }

/* ================= 터치 조작 ================= */
const joy={id:null,ox:0,oy:0,x:0,y:0}, look={id:null,lx:0,ly:0}; let lookT=0;
const joyEl=$('joy'),knob=$('knob'),touchEl=$('touch');
const JR=()=>Math.min(innerWidth,innerHeight)*.11;
touchEl.addEventListener('pointerdown',e=>{ if(paused) return; e.preventDefault(); audioInit();
  if(e.clientX<innerWidth*.42&&joy.id===null){ joy.id=e.pointerId; joy.ox=e.clientX; joy.oy=e.clientY; joy.x=joy.y=0; joyEl.style.display='block'; joyEl.style.left=e.clientX+'px'; joyEl.style.top=e.clientY+'px'; knob.style.transform='translate(-50%,-50%)'; $('joyHint').style.display='none'; }
  else if(look.id===null){ look.id=e.pointerId; look.lx=e.clientX; look.ly=e.clientY; }
  try{ touchEl.setPointerCapture(e.pointerId); }catch(_){} });
touchEl.addEventListener('pointermove',e=>{ if(e.pointerId===joy.id){ let dx=e.clientX-joy.ox,dy=e.clientY-joy.oy; const r=JR(),l=Math.hypot(dx,dy); if(l>r){dx*=r/l;dy*=r/l;} joy.x=dx/r; joy.y=dy/r; knob.style.transform=`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px))`; }
  else if(e.pointerId===look.id){ const k=.0055*S.set.sens*(900/Math.max(600,Math.min(innerWidth,innerHeight)*1.2)); yaw-=(e.clientX-look.lx)*k; pitch-=(e.clientY-look.ly)*k; const pl=S.set.easy?[-.6,.42]:[-1.5,1.5]; pitch=Math.max(pl[0],Math.min(pl[1],pitch)); lookT=performance.now(); look.lx=e.clientX; look.ly=e.clientY; } });
function endPtr(e){ if(e.pointerId===joy.id){ joy.id=null; joy.x=joy.y=0; joyEl.style.display='none'; } if(e.pointerId===look.id) look.id=null; }
touchEl.addEventListener('pointerup',endPtr); touchEl.addEventListener('pointercancel',endPtr);
let jumpHeld=false, breakTimer=null;
function resetInput(){ joy.id=null; joy.x=joy.y=0; joyEl.style.display='none'; look.id=null; jumpHeld=false; clearInterval(breakTimer); bowT=-1; }
function holdBtn(el,down,up){ el.addEventListener('pointerdown',e=>{ e.preventDefault(); e.stopPropagation(); audioInit(); el.classList.add('on'); down(); try{el.setPointerCapture(e.pointerId);}catch(_){} });
  const u=()=>{ if(!el.classList.contains('on')) return; el.classList.remove('on'); up&&up(); }; el.addEventListener('pointerup',u); el.addEventListener('pointercancel',u); el.addEventListener('lostpointercapture',u); }
holdBtn($('bJump'),()=>jumpHeld=true,()=>jumpHeld=false);
holdBtn($('bBreak'),()=>{ attackDown(); clearInterval(breakTimer); if(bowT<0) breakTimer=setInterval(()=>{ if(bowT<0) doHit(); },300); },()=>{ clearInterval(breakTimer); attackUp(); });
holdBtn($('bPlace'),()=>doUse());
holdBtn($('eatBtn'),()=>eat());
$('bView').onclick=()=>{ S.set.view=S.set.view>1?1:2; if(playerModel) playerModel.g.visible=S.set.view>1; hand.visible=S.set.view===1; sfx('ui_click'); toast(S.set.view>1?'👁️ 내 모습 보기':'👁️ 도윤이 눈으로 보기',1.2); saveDirty=true; };
$('bbRot').onclick=()=>{ if(buildMode){ buildMode.rot=(buildMode.rot+1)%4; sfx('ui_select'); } };
$('bbOk').onclick=()=>buildConfirm(); $('bbNo').onclick=()=>{ cancelBuild(); sfx('ui_close'); };
$('rescueBtn').onclick=()=>{ const m=mapState(S.map); const sp=m.sp&&!hits(m.sp[0],m.sp[1],m.sp[2],player.w,player.h)?m.sp:genInfo.spawn; player.pos.set(sp[0],sp[1],sp[2]); player.vel.set(0,0,0); stuckP.copy(player.pos); $('rescueBtn').style.display='none'; sfx('portal'); toast('🆘 집으로 돌아왔어요!'); };
$('undoBtn').onclick=()=>{ undoBuild(); $('undoBtn').style.display='none'; };
document.querySelectorAll('[data-p]').forEach(b=>b.addEventListener('click',()=>{ audioInit(); sfx('ui_click'); ({map:openMap,bag:()=>openBag(),craft:openCraft,build:openBuild,dex:()=>openDex(),set:openSet})[b.dataset.p](); }));
$('pclose').onclick=closePanel;
$('panel').addEventListener('pointerdown',e=>{ if(e.target.id==='panel') closePanel(); });
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('gesturestart',e=>e.preventDefault());
const keys={};
addEventListener('keydown',e=>{ keys[e.code]=true; if(e.code==='Escape') closePanel(); if(paused) return; if(e.code==='Space') jumpHeld=true; if(e.code==='KeyF') attackDown(); if(e.code==='KeyR') doUse(); if(e.code==='KeyQ') eat(); if(/^Digit[1-9]$/.test(e.code)){ S.sel=+e.code.slice(5)-1; renderHot(); updateHeld(); } });
addEventListener('keyup',e=>{ keys[e.code]=false; if(e.code==='Space') jumpHeld=false; if(e.code==='KeyF') attackUp(); });


/* ================= 하루 1시간 시간 지키기 ================= */
const LIMIT=3600; let timeEnded=false, lastTimerTxt='';
function today(){ const d=new Date(); return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(); }
function playState(){ if(!S.play||S.play.day!==today()) S.play={day:today(),used:0,warn:0,start:{lvl:S.lvl,dex:dexCount(),kills:totalKills()}}; return S.play; }
function totalKills(){ return Object.values(S.stats.kind).reduce((a,b)=>a+b,0); }
function fmt(s){ s=Math.max(0,Math.ceil(s)); return Math.floor(s/60)+':'+String(s%60).padStart(2,'0'); }
function tickTimer(dt){ const p=playState(); const left=lim()-p.used; const txt='⏰ '+fmt(left); if(txt!==lastTimerTxt){ lastTimerTxt=txt; $('timer').textContent=txt; $('timer').className=left<=300?'red':(left<=600?'warn':''); }
  if(!started||timeEnded||document.hidden) return; p.used+=dt; saveDirty=true;
  if(left<=600&&p.warn<1){ p.warn=1; timeMsg('⏰ 10분 남았어요!','이제 슬슬 마무리할 준비를 해요.<br>짓던 집을 완성하고 침대에서 쉬어 볼까요? 🛏️'); }
  else if(left<=300&&p.warn<2){ p.warn=2; timeMsg('⏰ 5분 남았어요!','지금 스스로 <b>⏹️ 그만하기</b>를 누르면<br>칭찬 메달 🏅과 에메랄드 선물을 받아요!'); }
  else if(left<=60&&p.warn<3){ p.warn=3; chime(3); toast('⏰ 1분 남았어요! 마무리해요',4); }
  if(left<=0) timeUp(); }
function chime(n){ if(!AC) return; for(let i=0;i<n;i++){ const t=AC.currentTime+i*.45; [880,1175].forEach((f,j)=>{ const o=AC.createOscillator(),g=AC.createGain(); o.type='sine'; o.frequency.value=f; g.gain.setValueAtTime(0,t+j*.15); g.gain.linearRampToValueAtTime(.25,t+j*.15+.01); g.gain.exponentialRampToValueAtTime(.001,t+j*.15+.4); o.connect(g); g.connect(AC.destination); o.start(t+j*.15); o.stop(t+j*.15+.45); }); } }
function alarm(){ if(!AC) return; for(let i=0;i<12;i++){ const t=AC.currentTime+i*.32; const o=AC.createOscillator(),g=AC.createGain(); o.type='square'; o.frequency.value=i%2?784:1046; g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(.12,t+.01); g.gain.setValueAtTime(.12,t+.22); g.gain.linearRampToValueAtTime(0,t+.26); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t+.3); } }
function timeMsg(t,p){ paused=true; resetInput(); chime(3); $('tmT').innerHTML=t; $('tmP').innerHTML=p; $('tmsg').style.display='flex'; }
$('tmOk').onclick=()=>{ $('tmsg').style.display='none'; if($('panel').style.display==='none') paused=false; sfx('ui_click'); };
function todaySummary(){ const p=playState(), s=p.start||{lvl:S.lvl,dex:dexCount(),kills:totalKills()}; const mins=Math.round(p.used/60);
  return `오늘 ${mins}분 모험 · 레벨 +${S.lvl-s.lvl} · 도감 +${dexCount()-s.dex}종 · 물리친 몬스터·동물 ${totalKills()-s.kills}마리`; }
function endGame(){ timeEnded=true; paused=true; resetInput(); closePanel(); musicSet(''); cancelBuild(); save(); }
function timeUp(){ endGame(); alarm(); $('tuT').textContent='⏰ 오늘 게임 시간이 다 됐어요!'; $('tuP').innerHTML='오늘 모험은 여기까지!<br>알람을 듣고 멈추는 도윤이, 약속을 지키는 멋진 용사예요 👍<br>모험한 것은 모두 저장됐어요.'; $('tuToday').textContent=todaySummary(); $('timeup').style.display='flex'; }
const PRAISE=['스스로 멈추는 건 어른도 어려운 일인데, 도윤이는 해냈어요!','게임을 잘하는 것보다 멈출 줄 아는 게 훨씬 더 대단해요!','약속을 지키는 진짜 용사! 🦸 드래곤보다 더 강한 마음이에요.','도윤이의 마음 근육이 쑥쑥 자라고 있어요 💪','시간을 다스리는 진짜 마법사! 🧙 별빛 마법사도 깜짝 놀랐대요.','엄마 아빠가 정말 자랑스러워할 거예요 💕','더 하고 싶은 마음을 꾹 참았구나. 정말 멋져요!','촌장 할아버지가 그러는데, 이런 용사는 처음 본대요! 👴✨','스스로 그만하는 도윤이는 보스 12마리를 이긴 것보다 더 대단해요 👑','오늘의 최고 업적: 스스로 멈추기! 🏆'];
function selfStop(){ const p=playState(); const left=lim()-p.used; S.selfStops=(S.selfStops||0)+1; addItem('emerald',3); endGame();
  sfx('quest'); setTimeout(()=>sfx('levelup'),900); setTimeout(()=>chime(2),1800);
  const a=PRAISE[Math.floor(Math.random()*PRAISE.length)]; let b=PRAISE[Math.floor(Math.random()*PRAISE.length)]; if(b===a) b=PRAISE[(PRAISE.indexOf(a)+3)%PRAISE.length];
  $('prMain').innerHTML=`<b>스스로 시간을 지켰어요!</b> 🎉<br>${a}`; $('prSub').innerHTML=`${b}<br>${left>300?`알람이 울리기 ${Math.floor(left/60)}분 전에 멈췄어요. 대단해요! ⏰`:'알람이 울리기 전에 멈췄어요! ⏰'}<br>🎁 선물: 💚 에메랄드 3개 (다음에 왔을 때 가방에 있어요)`;
  $('prMedals').textContent='🏅'.repeat(Math.min(20,S.selfStops))+(S.selfStops>20?' +'+(S.selfStops-20):''); $('prToday').textContent=`스스로 멈춘 횟수 ${S.selfStops}번 · `+todaySummary();
  $('againBtn').textContent=`남은 ${Math.max(0,Math.floor(left/60))}분 더 하기`; $('againBtn').style.display=left>60?'':'none';
  $('praise').style.display='flex'; save(); const pr=$('praise'); for(let i=0;i<40;i++){ const c=document.createElement('div'); c.className='conf'; c.textContent=['🎉','⭐','🏅','💚','✨','🎊'][i%6]; c.style.left=Math.random()*100+'vw'; c.style.animationDuration=(2.5+Math.random()*3)+'s'; c.style.animationDelay=(Math.random()*2)+'s'; pr.appendChild(c); setTimeout(()=>c.remove(),8000); } }
$('stopBtn').onclick=()=>{ if(!started||timeEnded) return; audioInit(); sfx('ui_open'); openPanel('⏹️ 오늘은 여기까지?',`<div class="ending"><div class="em3">🛏️</div><h3>오늘 모험을 여기서 멈출까요?</h3><p>스스로 멈추면 칭찬 메달 🏅과 💚 에메랄드 3개를 받아요!<br>모험한 것은 모두 저장돼요.</p><div class="btnrow" style="justify-content:center"><button class="big" id="ssYes">네, 그만할래요!</button><button class="big gray" id="ssNo">조금 더 할래요</button></div></div>`,1);
  $('ssYes').onclick=selfStop; $('ssNo').onclick=closePanel; };
$('againBtn').onclick=()=>{ $('praise').style.display='none'; timeEnded=false; paused=false; musicSet(musicKey()); };
$('parentBtn').onclick=()=>{ const a=6+Math.floor(Math.random()*4), b=7+Math.floor(Math.random()*3), c=10+Math.floor(Math.random()*20); const ans=a*b+c;
  $('tuT').textContent='👨‍👩‍👦 부모님 확인'; $('tuP').innerHTML=`${a} × ${b} + ${c} = ?<br><input id="pin" inputmode="numeric" autocomplete="off"><br><button class="big sm" id="pinOk">30분 더 주기</button>`; $('tuToday').textContent='';
  $('pinOk').onclick=()=>{ if(+$('pin').value===ans){ playState().used=Math.max(0,LIMIT-1800); playState().warn=0; $('timeup').style.display='none'; timeEnded=false; if(started){ paused=false; musicSet(musicKey()); } save(); toast('⏰ 30분이 더 생겼어요',3); } else { $('pin').value=''; $('pin').placeholder='다시'; } }; };
if(playState().used>=lim()){ timeEnded=true; $('tuT').textContent='⏰ 오늘 시간은 다 썼어요'; $('tuP').innerHTML='오늘 모험은 끝! 약속을 지키는 도윤이 최고예요 👍<br>내일 또 신나게 모험해요!'; $('tuToday').textContent=todaySummary(); $('timeup').style.display='flex'; }

/* ================= 동물 전시 (전시대) ================= */
const displays=[];
function spawnDisplay(idx,type){ const d=MOBS[type]; if(!d) return; const x=idx%W, z=Math.floor(idx/W)%D, y=Math.floor(idx/(W*D));
  const m=buildModel(d.m); const s=Math.min(1,2.3/d.h,2.4/(d.w*2+.4)); m.g.scale.multiplyScalar(s);
  m.g.position.set(x+.5,y+1,z+.5); scene.add(m.g); const tag=textSprite(d.e+' '+d.n,'rgba(0,0,0,.55)','#fff',.55); tag.position.set(x+.5,y+1+Math.min(d.h,2.3)+.45,z+.5); scene.add(tag);
  displays.push(Object.assign({idx,type,tag,t:Math.random()*6,d},m)); }
function removeDisplay(idx){ for(let i=displays.length-1;i>=0;i--) if(displays[i].idx===idx){ scene.remove(displays[i].g); scene.remove(displays[i].tag); displays.splice(i,1); } }
function loadDisplays(){ while(displays.length){ scene.remove(displays[0].g); scene.remove(displays[0].tag); displays.shift(); } const z=mapState(S.map).zoo||{}; for(const k in z){ if(world[+k]===B.PEDESTAL) spawnDisplay(+k,z[k]); else delete z[k]; } }
function updateDisplays(dt){ for(const o of displays){ o.t+=dt; o.g.rotation.y=Math.sin(o.t*.5)*1.2; const sw=Math.sin(o.t*3)*.35;
    if(o.legs&&o.legs.length===4){ o.legs[0].rotation.x=sw; o.legs[3].rotation.x=sw; o.legs[1].rotation.x=-sw; o.legs[2].rotation.x=-sw; } else if(o.legs&&o.legs.length===2){ o.legs[0].rotation.x=sw; o.legs[1].rotation.x=-sw; }
    if(o.wings&&o.wings.length){ const f=Math.sin(o.t*(o.bug?30:6))*.5; o.wings[0].rotation.z=f; o.wings[1].rotation.z=-f; } if(o.tent) o.tent.forEach((t,i)=>t.rotation.x=Math.sin(o.t*3+i)*.3);
    if(o.d.fly||o.bug||o.ghost) o.g.position.y=Math.floor(o.idx/(W*D))+1.3+Math.sin(o.t*2)*.15; } }
function openZooPick(idx){ const caught=DEX_LIST.filter(k=>S.dex[k]&&S.dex[k].n>0); const cur=(mapState(S.map).zoo||{})[idx];
  let h=`<div class="sub">도감에 있는 친구를 골라 전시대에 올려요. 몬스터도 전시대 위에서는 얌전해요!</div>`;
  if(!caught.length) h+='<div class="tip">아직 도감에 아무도 없어요. 동물이나 몬스터를 잡으면 여기에 전시할 수 있어요!</div>';
  h+='<div class="dex">'+caught.map(k=>`<div class="dcard r${MOBS[k].r}${k===cur?' cur':''}" data-z="${k}"><img data-th="${k}"><div class="nm">${MOBS[k].n}</div></div>`).join('')+'</div>';
  if(cur) h+='<button class="big gray sm" id="zooClear">전시대 비우기</button>';
  openPanel('🦁 전시대에 누구를 올릴까?',h,1);
  const imgs=[...$('pbody').querySelectorAll('img[data-th]')]; let i=0; (function st(){ const end=Math.min(imgs.length,i+6); for(;i<end;i++) imgs[i].src=thumb(imgs[i].dataset.th,false); if(i<imgs.length&&$('panel').style.display!=='none') setTimeout(st,16); })();
  $('pbody').querySelectorAll('[data-z]').forEach(c=>c.onclick=()=>{ const m=mapState(S.map); m.zoo=m.zoo||{}; removeDisplay(idx); m.zoo[idx]=c.dataset.z; spawnDisplay(idx,c.dataset.z); saveDirty=true; closePanel(); sfx('pet'); const x=idx%W,z=Math.floor(idx/W)%D,y=Math.floor(idx/(W*D)); burst(x+.5,y+1.5,z+.5,0xffe14a,16,3); toast(`🦁 ${MOBS[c.dataset.z].e} ${MOBS[c.dataset.z].n}을(를) 전시했어요!`); });
  if($('zooClear')) $('zooClear').onclick=()=>{ removeDisplay(idx); delete mapState(S.map).zoo[idx]; saveDirty=true; closePanel(); }; }
function nearPedestal(){ const px=Math.floor(player.pos.x),py=Math.floor(player.pos.y),pz=Math.floor(player.pos.z); let best=null,bd=9;
  for(let y=py-2;y<=py+1;y++) for(let z=pz-3;z<=pz+3;z++) for(let x=px-3;x<=px+3;x++){ if(get(x,y,z)===B.PEDESTAL){ const d=(x+.5-player.pos.x)**2+(z+.5-player.pos.z)**2; if(d<bd){ bd=d; best=I(x,y,z); } } } return best; }

/* ================= 바닥의 빛나는 길 안내 화살표 ================= */
const arrowMat=new THREE.MeshBasicMaterial({color:0x4fd8ff,transparent:true,opacity:.85,depthWrite:false,side:THREE.DoubleSide,fog:false});
const arrowGeo=(()=>{ const s=new THREE.Shape(); s.moveTo(0,.55); s.lineTo(.5,.05); s.lineTo(.22,.05); s.lineTo(.22,-.5); s.lineTo(-.22,-.5); s.lineTo(-.22,.05); s.lineTo(-.5,.05); s.lineTo(0,.55); const g=new THREE.ShapeGeometry(s); g.rotateX(-Math.PI/2); return g; })();
const arrowGlow=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.55,depthWrite:false,side:THREE.DoubleSide,fog:false});
const arrows=[]; for(let i=0;i<5;i++){ const m=new THREE.Mesh(arrowGeo,arrowMat); m.visible=false; m.renderOrder=4; const gl=new THREE.Mesh(arrowGeo,arrowGlow); gl.scale.setScalar(1.25); gl.position.y=-.01; gl.renderOrder=3; m.add(gl); scene.add(m); arrows.push(m); }
function groundAt(x,z,y0){ const ix=Math.floor(x),iz=Math.floor(z); for(let y=Math.floor(y0)+2;y>Math.floor(y0)-6;y--){ const b=get(ix,y,iz); if(b&&BD[b].solid&&!get(ix,y+1,iz)) return y+1; if(b===B.WATER&&!get(ix,y+1,iz)) return y+1; } return null; }
function updateArrows(o){ const t=performance.now()/1000; if(!o||buildMode){ arrows.forEach(a=>a.visible=false); return; }
  const dx=o.p.x-player.pos.x, dz=o.p.z-player.pos.z, dist=Math.hypot(dx,dz); if(dist<4){ arrows.forEach(a=>a.visible=false); return; }
  const ux=dx/dist, uz=dz/dist, ang=Math.atan2(ux,uz); const flow=(t*1.6)%1.6;
  arrows.forEach((a,i)=>{ const r=1.6+i*1.6+flow; if(r>dist-1){ a.visible=false; return; } const x=player.pos.x+ux*r, z=player.pos.z+uz*r; const gy=groundAt(x,z,player.pos.y+1); if(gy==null){ a.visible=false; return; }
    a.visible=true; a.position.set(x,gy+.06,z); a.rotation.y=ang; const f=1-Math.abs(r-4)/6; a.scale.setScalar(1.35+.15*Math.sin(t*5+i)); });
  arrowMat.opacity=.7+.2*Math.sin(t*4); arrowGlow.opacity=.35+.25*Math.sin(t*4); }

/* ================= 미니맵·전체 지도 ================= */
const miniC=$('miniC'), mctx=miniC.getContext('2d'), bigC=$('bigC'), bctx=bigC.getContext('2d');
const mapImg=document.createElement('canvas'); mapImg.width=W; mapImg.height=D; const mi=mapImg.getContext('2d'); let mapDirtyT=0;
function drawMapBase(){ const img=mi.createImageData(W,D); for(let z=0;z<D;z++) for(let x=0;x<W;x++){ let y=H-1,b=0; for(;y>0;y--){ b=world[I(x,y,z)]; if(b) break; } const k=(z*W+x)*4;
    if(!b){ img.data[k]=20; img.data[k+1]=16; img.data[k+2]=40; img.data[k+3]=255; continue; } let c=BD[b].pc; if(b===B.WATER) c=0x3a78e0; if(b===B.LAVA) c=0xff7a1a; if(LEAFY.includes(b)) c=0x3a8a2a;
    const f=.7+Math.min(.5,y/60); img.data[k]=Math.min(255,((c>>16)&255)*f); img.data[k+1]=Math.min(255,((c>>8)&255)*f); img.data[k+2]=Math.min(255,(c&255)*f); img.data[k+3]=255; }
  mi.putImageData(img,0,0); }
function markers(){ const out=[]; npcs.forEach(n=>out.push({x:n.pos.x,z:n.pos.z,e:n.n.e,c:'#ffe14a'})); if(genInfo.altar) out.push({x:genInfo.altar[0],z:genInfo.altar[2],e:'🔮',c:'#c060ff'});
  const sp=mapState(S.map).sp; if(sp) out.push({x:sp[0],z:sp[2],e:'🛏️',c:'#ff6a6a'}); mobs.forEach(m=>{ if(m.pet) out.push({x:m.pos.x,z:m.pos.z,e:'💕',c:'#ff9ad8'}); }); if(bossMob) out.push({x:bossMob.pos.x,z:bossMob.pos.z,e:'👑',c:'#ff3030'}); return out; }
function drawPlayer(ctx,px,py,sz){ const fx=-Math.sin(yaw), fz=-Math.cos(yaw); const a=Math.atan2(fz,fx); ctx.save(); ctx.translate(px,py); ctx.rotate(a+Math.PI/2); ctx.fillStyle='#ffffff'; ctx.strokeStyle='#e0442a'; ctx.lineWidth=sz*.25;
  ctx.beginPath(); ctx.moveTo(0,-sz); ctx.lineTo(sz*.75,sz*.8); ctx.lineTo(0,sz*.35); ctx.lineTo(-sz*.75,sz*.8); ctx.closePath(); ctx.stroke(); ctx.fill(); ctx.restore(); }
function drawMini(){ const w=miniC.width, R=24, s=w/(R*2); mctx.imageSmoothingEnabled=false; mctx.fillStyle='#141028'; mctx.fillRect(0,0,w,w);
  mctx.drawImage(mapImg,player.pos.x-R,player.pos.z-R,R*2,R*2,0,0,w,w);
  const ob=objective(); mctx.font=`${w*.11}px sans-serif`; mctx.textAlign='center'; mctx.textBaseline='middle';
  markers().forEach(m=>{ const x=(m.x-player.pos.x+R)*s, y=(m.z-player.pos.z+R)*s; if(x<0||y<0||x>w||y>w) return; mctx.fillText(m.e,x,y); });
  if(ob){ let x=(ob.p.x-player.pos.x+R)*s, y=(ob.p.z-player.pos.z+R)*s; const inside=x>=0&&y>=0&&x<=w&&y<=w; if(!inside){ const a=Math.atan2(y-w/2,x-w/2); x=w/2+Math.cos(a)*w*.44; y=w/2+Math.sin(a)*w*.44; } mctx.fillStyle='#7fe8ff'; mctx.beginPath(); mctx.arc(x,y,w*.045,0,6.3); mctx.fill(); mctx.strokeStyle='#fff'; mctx.lineWidth=2; mctx.stroke(); }
  drawPlayer(mctx,w/2,w/2,w*.06); }
function drawBig(){ const w=bigC.width, s=w/W; bctx.imageSmoothingEnabled=false; bctx.drawImage(mapImg,0,0,w,w); bctx.font=`${w*.04}px sans-serif`; bctx.textAlign='center'; bctx.textBaseline='middle';
  markers().forEach(m=>bctx.fillText(m.e,m.x*s,m.z*s)); const ob=objective(); if(ob){ bctx.fillStyle='#7fe8ff'; bctx.beginPath(); bctx.arc(ob.p.x*s,ob.p.z*s,w*.018,0,6.3); bctx.fill(); bctx.strokeStyle='#fff'; bctx.lineWidth=3; bctx.stroke(); }
  drawPlayer(bctx,player.pos.x*s,player.pos.z*s,w*.025); }
let miniT=0;
function updateMini(dt){ mapDirtyT-=dt; if(mapDirtyT<=0&&miniDirty){ miniDirty=false; drawMapBase(); mapDirtyT=3; } miniT-=dt; if(miniT>0) return; miniT=.12; if(S.set.mini!==false) drawMini(); if($('bigmap').style.display==='flex') drawBig(); }
let miniDirty=true;
function setMini(on){ S.set.mini=on; $('mini').style.display=on?'':'none'; $('miniShow').style.display=on?'none':''; saveDirty=true; }
$('miniX').addEventListener('pointerdown',e=>{ e.stopPropagation(); e.preventDefault(); sfx('ui_close'); setMini(false); });
$('miniShow').addEventListener('pointerdown',e=>{ e.stopPropagation(); e.preventDefault(); sfx('ui_open'); setMini(true); });
$('miniC').addEventListener('pointerdown',e=>{ e.stopPropagation(); e.preventDefault(); if(paused) return; sfx('ui_open'); paused=true; resetInput(); $('bigmap').style.display='flex'; $('bigTitle').textContent=MAPS[S.map].e+' '+MAPS[S.map].n+' 전체 지도'; drawBig(); });

/* ================= 가구 ================= */
const furnModels=new Map(); let pendingFRot=null; const furnState={}; const fridgeT={};
function buildFurnModel(key){ const F=FURN[key]; const g=new THREE.Group(); const ref={g,screens:[],blades:[],drum:null,fish:[],light:null,flower:null,water:null};
  F.parts.forEach(([w,h,d,c,x,y,z,fl])=>{ fl=fl||''; let m;
    if(fl.includes('t')) m=new THREE.Mesh(box1,new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.35,depthWrite:false}));
    else if(fl.includes('g')||fl.includes('s')||fl.includes('l')||fl.includes('w')) m=new THREE.Mesh(box1,new THREE.MeshBasicMaterial({color:c}));
    else m=new THREE.Mesh(box1,mat(c));
    m.scale.set(w,h,d); m.position.set(x,y,z);
    if(fl.includes('b')){ const piv=new THREE.Group(); piv.position.set(x,y,z); m.position.set(0,0,0); piv.add(m); g.add(piv); ref.blades.push(piv); return; }
    if(fl.includes('d')){ const piv=new THREE.Group(); piv.position.set(x,y,z); m.position.set(0,0,0); piv.add(m); bx(piv,.08,.4,.01,0xffffff,0,0,.012); g.add(piv); ref.drum=piv; return; }
    if(fl.includes('s')) ref.screens.push(m); if(fl.includes('l')) ref.light=m; if(fl.includes('f')) ref.fish.push(m); if(fl.includes('c')){ ref.flower=m; m.visible=false; } if(fl.includes('w')) ref.water=m;
    g.add(m); });
  if(key==='tv') ref.screens[0].material.color.setHex(0x111418);
  return ref; }
function furnPos(idx){ return [idx%W, Math.floor(idx/(W*D)), Math.floor(idx/W)%D]; }
function addFurn(idx,key){ removeFurn(idx); const r=buildFurnModel(key); const [x,y,z]=furnPos(idx); const fr=mapState(S.map).frot||{}; r.g.position.set(x+.5,y,z+.5); r.g.rotation.y=(fr[idx]||0)*Math.PI/2; r.key=key; r.t=Math.random()*5; scene.add(r.g); furnModels.set(idx,r); }
function removeFurn(idx){ const r=furnModels.get(idx); if(r){ scene.remove(r.g); furnModels.delete(idx); } }
function loadFurn(){ furnModels.forEach(r=>scene.remove(r.g)); furnModels.clear(); for(let i=0;i<world.length;i++){ const b=world[i]; if(b&&BD[b].furn) addFurn(i,BD[b].furn); } }
function updateFurn(dt){ furnModels.forEach((r,idx)=>{ r.t+=dt; const st=furnState[idx]||{};
    if(r.blades.length&&st.on) r.blades.forEach(b=>b.rotation.z+=dt*18);
    if(r.drum&&st.spin>0){ st.spin-=dt; r.drum.rotation.z+=dt*14; }
    r.fish.forEach((f,i)=>{ f.position.x=Math.sin(r.t*(.7+i*.3)+i)*.3; f.rotation.y=Math.cos(r.t*(.7+i*.3)+i)>0?0:Math.PI; });
    if(r.key==='tv'&&st.on){ st.tt=(st.tt||0)-dt; if(st.tt<=0){ st.tt=3; const list=DEX_LIST.filter(k=>S.dex[k]&&S.dex[k].n>0); const pool=list.length?list:['pig','chicken','cow']; const url=thumb(pool[Math.random()*pool.length|0],false);
        if(url) new THREE.TextureLoader().load(url,t=>{ const m=r.screens[0].material; if(!st.on) return; if(m.map) m.map.dispose(); m.map=t; m.color.setHex(0xffffff); m.needsUpdate=true; }); } }
    if(r.water&&st.bath>0){ st.bath-=dt; if(Math.random()<dt*8){ const [x,y,z]=furnPos(idx); burst(x+.5,y+.6,z+.5,0xffffff,1,1); } }
  }); }
function furnUse(idx,key){ const F=FURN[key], st=furnState[idx]||(furnState[idx]={}); const [x,y,z]=furnPos(idx); const r=furnModels.get(idx);
  switch(F.act){
    case 'sit': player.sit={idx,x,y,z}; player.vel.set(0,0,0); sfx('ui_select'); toast(`${F.e} 푹신푹신 쉬는 중… (걷기를 밀면 일어나요)`,3); break;
    case 'meal': { const k=bestFood(); if(k){ eat(k); S.food=Math.min(10,S.food+2); S.hp=Math.min(maxHP(),S.hp+2); updateStats(); toast('🍽️ 식탁에서 먹으니 더 맛있어요! (보너스 +2)',2.5); }
      else { const t=fridgeT.meal||0; if(Date.now()-t>180000){ fridgeT.meal=Date.now(); addItem('bread',1); toast('🍚 밥이 차려졌어요! 빵 1개'); sfx('pickup'); updateEat(); } else toast('🍽️ 먹을 게 없어요. 냉장고를 열어 봐요'); } break; }
    case 'tv': st.on=!st.on; sfx(st.on?'ding':'ui_close'); if(!st.on&&r){ const m=r.screens[0].material; if(m.map){ m.map.dispose(); m.map=null; } m.color.setHex(0x111418); m.needsUpdate=true; } else { st.tt=0; toast('📺 동물 방송! 도감에 모은 친구들이 나와요',3); } break;
    case 'quests': openQuestList(); break;
    case 'bigmap': sfx('ui_open'); paused=true; resetInput(); $('bigmap').style.display='flex'; $('bigTitle').textContent=MAPS[S.map].e+' '+MAPS[S.map].n+' 전체 지도'; drawBig(); break;
    case 'game': openMiniGame(); break;
    case 'fridge': { const t=fridgeT[idx]||0; sfx('door'); if(Date.now()-t<90000){ toast('🧊 텅 비었어요. 조금 있다 다시 열어 봐요'); break; } fridgeT[idx]=Date.now(); const pool=['apple','apple','cookie','bread','melon','carrot','honey','cake']; const it=pool[Math.random()*pool.length|0]; spawnDrop(it,x+.5,y+1,z+.5); toast(`🧊 냉장고에 ${ITEMS[it].e} ${ITEMS[it].n}이(가) 있었어요!`); break; }
    case 'lamp': st.on=!st.on; if(r&&r.light) r.light.material.color.setHex(st.on?0xffffa0:0x8a8060); sfx('ui_click'); if(st.on) burst(x+.5,y+.8,z+.5,0xffffa0,6,1); break;
    case 'piano': { const sc=[0,2,4,5,7,9,11,12]; let deg=0; for(let i=0;i<8;i++){ deg=Math.max(0,Math.min(7,deg+Math.round((Math.random()-.5)*3))); const f=523*Math.pow(2,sc[deg]/12);
        if(AC&&S.set.sound){ const t=AC.currentTime+i*.22, o=AC.createOscillator(), gn=AC.createGain(); o.type='triangle'; o.frequency.value=f; gn.gain.setValueAtTime(0,t); gn.gain.linearRampToValueAtTime(.18,t+.01); gn.gain.exponentialRampToValueAtTime(.001,t+.5); o.connect(gn); gn.connect(sfxGain); o.start(t); o.stop(t+.55); }
        setTimeout(()=>floatText(x+.5+(Math.random()-.5)*.6,y+1.3,z+.5,'🎵',''),i*220); } break; }
    case 'clock': { const d=new Date(); const left=Math.max(0,lim()-playState().used); sfx('ding'); toast(`🕰️ 지금 ${d.getHours()}시 ${d.getMinutes()}분 · 오늘 남은 게임 시간 ${Math.floor(left/60)}분`,4); break; }
    case 'cook': cook({x,y,z}); break;
    case 'washer': st.spin=3; sfx('splash'); setTimeout(()=>{ sfx('ding'); toast('🫧 뽀득뽀득 빨래 끝!'); },3000); break;
    case 'plant': if(r&&r.flower) r.flower.visible=!r.flower.visible; sfx('splash',{v:.4}); burst(x+.5,y+.9,z+.5,0x6ac8ff,6,1); toast(r&&r.flower&&r.flower.visible?'🌸 꽃이 활짝 피었어요!':'💧 물을 줬어요'); break;
    case 'fan': st.on=!st.on; sfx(st.on?'swing':'ui_click'); toast(st.on?'🌀 시원해요~':'선풍기를 껐어요',1.5); break;
    case 'bath': st.bath=4; S.hp=maxHP(); updateStats(); sfx('splash'); toast('🛁 뽀글뽀글 목욕 완료! 체력이 가득 찼어요',3); break;
    case 'dex': openDex(); break;
    case 'craft': openCraft(); break;
    case 'clothes': openBag('clothes'); break;
    case 'toy': { const toys=['🧸 곰인형','🚗 자동차','🦖 공룡 인형','🪀 요요','🧩 퍼즐','🎈 풍선','🚀 로켓 장난감','🤖 로봇']; sfx('pop'); burst(x+.5,y+.8,z+.5,0xffe14a,10,2); toast(`${toys[Math.random()*toys.length|0]}을(를) 가지고 놀았어요!`); break; }
    case 'fish': sfx('pop'); for(let i=0;i<6;i++) setTimeout(()=>burst(x+.5,y+.9,z+.5,0xffffff,1,.6),i*120); toast('🐠 물고기들이 먹이를 냠냠!'); break;
  } }
const FACTS=['🐙 문어는 심장이 3개예요!','🦋 나비는 발로 맛을 봐요.','🐧 펭귄은 날지 못하지만 물속에서는 아주 빨라요.','🦕 트리케라톱스는 "뿔이 세 개 달린 얼굴"이라는 뜻이에요.','🐝 꿀벌은 춤을 춰서 꽃이 있는 곳을 친구들에게 알려 줘요.',
  '🐬 돌고래는 뇌의 반쪽씩 번갈아 잠을 자요.','🐻‍❄️ 북극곰은 하얀 털 아래 피부가 까만색이에요.','🦈 상어는 이빨이 빠져도 새 이빨이 계속 나요.','✨ 반딧불이는 친구를 찾으려고 빛을 내요.','🐞 무당벌레는 진딧물을 먹어서 식물을 지켜 줘요.',
  '🪰 매미는 땅속에서 여러 해를 살다가 밖으로 나와요.','🦖 진짜 랩터(벨로키랍토르)는 칠면조만 한 크기였어요.','🪼 해파리는 뇌가 없어요.','🦔 고슴도치 등에는 가시가 수천 개나 있어요.','🐌 달팽이는 작은 이빨이 아주아주 많아요.',
  '🦕 브라키오사우루스는 목이 길어서 높은 나무의 잎을 먹었어요.','🐜 개미는 자기 몸보다 훨씬 무거운 것도 옮길 수 있어요.','🦒 기린의 혀는 보라색이고 아주 길어요.','🦉 부엉이는 고개를 아주 많이 돌릴 수 있어요.','🦎 도마뱀 중에는 꼬리가 끊어져도 다시 자라는 친구가 있어요.'];
function readBook(){ sfx('ui_open'); const f=FACTS[Math.random()*FACTS.length|0]; openPanel('📚 책을 읽었어요',`<div class="ending"><div class="em3">📖</div><h3>알고 있었니?</h3><p style="font-size:4vmin">${f}</p><button class="big" id="bkNext">다른 책 읽기</button></div>`,1); $('bkNext').onclick=readBook; gainXP(1); }
function openQuestList(){ const act=QUESTS.filter(q=>S.quests[q.id]&&S.quests[q.id].st==='active'); let h='<div class="sub">💻 지금 하고 있는 부탁이에요</div>';
  if(!act.length) h+='<div class="tip">하고 있는 부탁이 없어요. 머리 위에 ❗가 있는 사람에게 가 보세요!</div>';
  act.forEach(q=>{ const [a,b]=qProg(q); const N=NPCS[q.npc]; h+=`<div class="qbox"><div class="qt">${N.e} ${N.n} · ${MAPS[N.map].e} ${MAPS[N.map].n}</div><p>${q.t}</p><div class="pbar"><i style="width:${a/b*100}%"></i></div><div class="rw">${a} / ${b}${a>=b?' · ✅ 보상 받으러 가요!':''}</div></div>`; });
  openPanel('💻 할 일 목록',h,1); }
function openMiniGame(){ const E=['🐷','🐔','🐮','🦋','🐞','⭐','🍎','🦖']; let score=0, time=20;
  openPanel('🎮 친구 잡기 게임',`<div class="sub">20초 동안 튀어나오는 친구를 톡톡 눌러요! 10점 넘으면 에메랄드 선물</div><div id="gmTop" style="font-size:4vmin;font-weight:900">점수 0 · ⏱️ 20</div><div id="gmArea" style="position:relative;height:52vmin;background:#1a2a4a;border-radius:2vmin;overflow:hidden;touch-action:none"></div>`,1);
  const area=$('gmArea'); const spawn=()=>{ const b=document.createElement('div'); b.textContent=E[Math.random()*E.length|0]; b.style.cssText=`position:absolute;font-size:9vmin;left:${5+Math.random()*80}%;top:${5+Math.random()*70}%;cursor:pointer;transition:transform .15s`;
    b.onpointerdown=ev=>{ ev.preventDefault(); if(time<=0) return; score++; sfx('pop'); b.style.transform='scale(1.6)'; setTimeout(()=>b.remove(),120); $('gmTop').textContent=`점수 ${score} · ⏱️ ${time}`; }; area.appendChild(b); setTimeout(()=>b.remove(),1300); };
  const spawnI=setInterval(()=>{ if($('panel').style.display==='none'||!$('gmArea')){ clearInterval(spawnI); clearInterval(timer); return; } if(time>0) spawn(); },550);
  const timer=setInterval(()=>{ time--; if($('gmTop')) $('gmTop').textContent=`점수 ${score} · ⏱️ ${Math.max(0,time)}`; if(time<=0){ clearInterval(timer); clearInterval(spawnI); const p=playState(); p.gm=p.gm||0; let gift='';
      if(score>=10&&p.gm<3){ p.gm++; addItem('emerald',1); gift='💚 에메랄드 1개 선물!'; } else if(score>=10) gift='(오늘 선물은 다 받았어요)'; gainXP(score); sfx('quest');
      if($('gmArea')) $('gmArea').innerHTML=`<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;font-size:5vmin;font-weight:900">🎉 ${score}점!<div style="font-size:3vmin;margin-top:2vmin">${gift}</div></div>`; updateStats(); } },1000); }
function nearFurn(){ let best=null,bd=6.5; furnModels.forEach((r,idx)=>{ const [x,y,z]=furnPos(idx); if(Math.abs(y-player.pos.y)>2) return; const d=(x+.5-player.pos.x)**2+(z+.5-player.pos.z)**2; if(d<bd){ bd=d; best={idx,key:r.key}; } }); return best; }
function sitUpdate(dt){ const s=player.sit; if(!s) return false; if(!furnModels.has(s.idx)){ player.sit=null; return false; }
  player.pos.set(s.x+.5,s.y+.05,s.z+.5); player.vel.set(0,0,0); regenT+=dt*2;
  if(Math.hypot(joy.x,joy.y)>.4||jumpHeld||keys.KeyW||keys.KeyS){ player.sit=null; let ok=false; for(const [a,b] of [[0,1],[1,0],[0,-1],[-1,0]]){ if(!hits(s.x+a+.5,s.y,s.z+b+.5,player.w,player.h)){ player.pos.set(s.x+a+.5,s.y,s.z+b+.5); ok=true; break; } } if(!ok) player.pos.set(s.x+.5,s.y+1,s.z+.5); sfx('ui_click'); return false; }
  return true; }

/* ================= 건물 이름표 ================= */
const signSprites=[];
function loadSigns(){ signSprites.forEach(s=>scene.remove(s)); signSprites.length=0; (mapState(S.map).signs||[]).forEach(addSignSprite); }
function addSignSprite(sg){ const s=textSprite(sg.t,'rgba(20,30,60,.78)','#fff',1.3); s.position.set(sg.x,sg.y,sg.z); s.userData.sg=sg; scene.add(s); signSprites.push(s); }
function removeSign(sg){ const m=mapState(S.map); m.signs=(m.signs||[]).filter(x=>x!==sg); for(let i=signSprites.length-1;i>=0;i--) if(signSprites[i].userData.sg===sg){ scene.remove(signSprites[i]); signSprites.splice(i,1); } }
function updateSigns(){ signSprites.forEach(s=>{ s.visible=s.position.distanceTo(player.pos)<45; }); }
/* ================= 가까이 가면 뜨는 큰 버튼 ================= */
let nearObj=null, nearKey='';
function updateNear(){ let best=null,bd=4.2;
  for(const n of npcs){ const d=Math.hypot(n.pos.x-player.pos.x,n.pos.z-player.pos.z); if(d<bd&&Math.abs(n.pos.y-player.pos.y)<3){ bd=d; best={k:'npc',o:n}; } }
  if(!best){ const pi=nearPedestal(); if(pi!=null) best={k:'ped',idx:pi}; }
  if(!best&&!player.sit){ const f=nearFurn(); if(f) best={k:'furn',idx:f.idx,key:f.key}; }
  if(!best&&genInfo.altar&&!bossMob){ const a=genInfo.altar; if(Math.hypot(a[0]-player.pos.x,a[2]-player.pos.z)<4.5&&Math.abs(a[1]-player.pos.y)<4) best={k:'altar'}; }
  nearObj=buildMode||!alive?null:best; const el=$('talkBtn');
  const key=nearObj?(nearObj.k==='npc'?nearObj.o.id+(npcState(nearObj.o.id)||''):nearObj.k+(nearObj.idx||'')):'';
  if(key!==nearKey){ nearKey=key; if(!nearObj) el.style.display='none'; else { el.style.display=''; if(nearObj.k==='npc'){ const n=nearObj.o.n, st=npcState(nearObj.o.id); el.innerHTML=`${n.e} <b>${st==='done'?'🎁 보상 받기':(st==='new'?'❗ 부탁 듣기':'💬 이야기하기')}</b><small>${n.n}</small>`; el.className=st?'hot':''; } else if(nearObj.k==='furn'){ const F=FURN[nearObj.key]; el.innerHTML=`${F.e} <b>${F.btn}</b><small>${F.n}</small>`; el.className='zoo'; } else if(nearObj.k==='ped'){ const cur=(mapState(S.map).zoo||{})[nearObj.idx]; el.innerHTML=`🦁 <b>${cur?'전시 바꾸기':'전시하기'}</b><small>${cur?MOBS[cur].n:'빈 전시대'}</small>`; el.className='zoo'; } else { el.innerHTML='🔮 <b>보스 부르기</b><small>보스 제단</small>'; el.className='boss'; } } } }
$('talkBtn').addEventListener('pointerdown',e=>{ e.preventDefault(); e.stopPropagation(); audioInit(); if(!nearObj||paused) return; if(nearObj.k==='npc'){ const o=nearObj.o; o.yaw=Math.atan2(player.pos.x-o.pos.x,player.pos.z-o.pos.z); talkTo(o); } else if(nearObj.k==='ped') openZooPick(nearObj.idx); else if(nearObj.k==='furn') furnUse(nearObj.idx,nearObj.key); else askBoss(); });

function updateJoyHint(){ $('joyHint').innerHTML=S.set.easy?'밀면<br>걷고<br>돌아요':'여기를<br>밀어서<br>걷기'; }
updateJoyHint();
/* ================= 메인 루프 ================= */
const stuckP=new V(); let stuckT=0;
let last=performance.now(), saveT=0, hungerT=0, regenT=0, spawnT=0, monT=0, insT=0, fishT=0, stepT=0, introSpin=0, hungryWarn=false, fallStart=null;
function step(dt){
  if(toastT>0){ toastT-=dt; if(toastT<=0) $('toast').classList.remove('show'); }
  if(!started){ introSpin+=dt*.06; camera.position.set(64+Math.cos(introSpin)*34,34,64+Math.sin(introSpin)*34); camera.lookAt(64,18,64); applyLight(); return; }
  if(paused) return;
  atkCd-=dt; playerSlow=Math.max(0,playerSlow-dt); blindT=Math.max(0,blindT-dt); if(bowT>=0) bowT+=dt; swingT=Math.max(0,swingT-dt);
  if(!MAPS[S.map].noDay) S.time=(S.time+dt/DAY_LEN)%1; applyLight(); updateClock();
  // 움직임
  let mx=joy.x,my=joy.y; if(keys.KeyW) my=-1; if(keys.KeyS) my=1; if(keys.KeyA) mx=-1; if(keys.KeyD) mx=1;
  if(keys.ArrowLeft) yaw+=dt*2; if(keys.ArrowRight) yaw-=dt*2; if(keys.ArrowUp) pitch=Math.min(1.5,pitch+dt*1.5); if(keys.ArrowDown) pitch=Math.max(-1.5,pitch-dt*1.5);
  if(S.set.easy&&joy.id!==null){ // 쉬운 조작: 왼쪽 막대를 옆으로 밀면 몸이 돌아요
    const turn=Math.abs(mx)>.2?mx:0; yaw-=turn*2.3*dt*Math.min(1,Math.abs(mx)*1.3); mx=0; if(my>-.25&&Math.abs(turn)>.5) my=Math.min(my,0)*0; }
  if(S.set.easy){ pitch=Math.max(-.6,Math.min(.42,pitch)); // 쉬운 조작: 너무 위·아래를 못 보게
    const idle=performance.now()-lookT>(joy.id!==null?300:1200); if(look.id===null&&idle&&!target.m&&!buildMode) pitch+=(-.12-pitch)*Math.min(1,dt*(joy.id!==null?3:1.8)); }
  const ml=Math.hypot(mx,my); if(ml>1){ mx/=ml; my/=ml; }
  const sitting=sitUpdate(dt);
  const liq=liquidAt(player.pos.x,player.pos.y+.4,player.pos.z); const wet=!!liq;
  const SP=(wet?2.6:4.4)*(alive?1:0)*(playerSlow>0?.5:1)*(bowT>=0?.5:1)*(1+eqSpd()); const fw=-my, st=mx, sy=Math.sin(yaw), cy=Math.cos(yaw);
  player.vel.x=(-sy*fw+cy*st)*SP+player.kb.x; player.vel.z=(-cy*fw-sy*st)*SP+player.kb.z; player.kb.multiplyScalar(Math.max(0,1-dt*8));
  player.vel.y-=(wet?6:26)*dt; const liqFeet=liquidAt(player.pos.x,player.pos.y+.05,player.pos.z);
  if(wet){ player.vel.y=Math.max(player.vel.y,-2.5); if(jumpHeld) player.vel.y=3.6; }
  if(liqFeet&&jumpHeld&&!liquidAt(player.pos.x,player.pos.y+1.3,player.pos.z)) player.vel.y=Math.max(player.vel.y,6.5); // 물 밖으로 폴짝
  player.vel.y=Math.max(player.vel.y,-28);
  if(jumpHeld&&player.onGround&&!wet){ player.vel.y=8.2; sfx('jump',{v:.5}); }
  const moving=ml>.2; const wasGround=player.onGround;
  if(!sitting) moveBody(player,dt,false); else { player.vel.set(0,0,0); player.onGround=true; player.blocked=false; }
  if(player.blocked&&moving&&(player.onGround||liqFeet)) player.vel.y=Math.max(player.vel.y,player.onGround?8.2:6.8); // 벽 앞에서 자동 점프 (물속에서도)
  // 갇혔는지 살펴보기 → 꺼내 줘 버튼
  if(moving&&alive){ stuckT+=dt; if(stuckT>3){ const mv=Math.hypot(player.pos.x-stuckP.x,player.pos.z-stuckP.z); if(mv<.6) $('rescueBtn').style.display=''; else $('rescueBtn').style.display='none'; stuckT=0; stuckP.copy(player.pos); } } 
  if(!wasGround&&player.onGround){ const v=player.landV||0; if(v<-15&&!wet){ hurtPlayer(Math.round((-v-14)/1.5),null); } if(v<-6) sfx('land',{v:.6}); }
  if(liq&&!player._wet&&player.vel.y<-3) sfx('splash'); player._wet=liq;
  if(liq==='lava'){ lavaT-=dt; player.vel.y=Math.max(player.vel.y,4); if(lavaT<=0){ lavaT=.5; hurtPlayer(2,null); sfx('lava'); toast('🔥 앗 뜨거워! 용암에서 나와요!',1.5); } }
  if(burnT>0){ burnT-=dt; if(Math.random()<dt*2) hurtPlayer(1,null); }
  if(player.pos.y<-6){ if(MAPS[S.map].surf==='sky'){ hurtPlayer(4,null); toast('☁️ 앗! 떨어졌어요. 다리를 놓고 건너요!'); } const sp=mapState(S.map).sp||genInfo.spawn; player.pos.set(sp[0],sp[1],sp[2]); player.vel.set(0,0,0); }
  // 발소리
  if(moving&&player.onGround&&!wet){ stepT-=dt; if(stepT<=0){ stepT=.38; const b=get(Math.floor(player.pos.x),Math.floor(player.pos.y-.5),Math.floor(player.pos.z)); const m=b?(BD[b].mat||'soft'):'soft'; sfx(m==='stone'||m==='wood'||m==='glass'?'step_stone':(m==='sand'?'step_sand':(m==='snow'?'step_snow':'step_grass')),{v:.5,pitch:m==='wood'?4:0}); } }
  // 카메라
  let sx=0,sy2=0; if(shakeT>0){ shakeT-=dt; sx=(Math.random()-.5)*shakeT*.3; sy2=(Math.random()-.5)*shakeT*.3; }
  const eye=new V(player.pos.x,player.pos.y+(player.sit?1.0:1.55),player.pos.z);
  if(S.set.view>1){ const back=new V(Math.sin(yaw)*Math.cos(pitch),-Math.sin(pitch)+.35,Math.cos(yaw)*Math.cos(pitch)).normalize(); const sh=new V(Math.cos(yaw)*.55,0,-Math.sin(yaw)*.55); const base=eye.clone().add(sh); let dist=4.6; const h=rayBlock(base,back,4.6); if(h) dist=Math.max(.6,h.t-.3); camera.position.copy(base).addScaledVector(back,dist); }
  else camera.position.copy(eye);
  camera.rotation.set(pitch+sy2,yaw+sx,0); hand.visible=S.set.view===1;
  if(playerModel){ playerModel.g.visible=S.set.view>1; playerModel.g.position.copy(player.pos); playerModel.g.rotation.y=yaw+Math.PI; playerModel.head.rotation.x=-pitch*.6; const w=moving?Math.sin(performance.now()/120)*.6:0; playerModel.legs[0].rotation.x=w; playerModel.legs[1].rotation.x=-w; playerModel.arms[1].rotation.x=-w*.7; playerModel.arms[0].rotation.x=swingT>0?-1.6+swingT*4:(bowT>=0?-1.5:w*.7); }
  // 손 흔들기
  const bob=moving&&player.onGround?Math.sin(performance.now()/110)*.02:0; hand.position.set(.46,-.44+bob+(bowT>=0?.08:0),-.78); hand.rotation.set(swingT>0?-swingT*3.2:0,swingT>0?swingT*1.5:0,0);
  updateTarget(); updateGhost(); updateRemove();
  // 배고픔
  hungerT+=dt*(moving?1.2:1); if(hungerT>55){ hungerT=0; if(S.food>0){ S.food--; updateStats(); saveDirty=true; } }
  if(S.food<=3&&!hungryWarn){ hungryWarn=true; toast('😣 배고파요! 🍖 먹기 버튼을 눌러요',3); } if(S.food>5) hungryWarn=false;
  regenT+=dt; if(alive&&S.food>=5&&S.hp<maxHP()&&regenT>1.6){ regenT=0; S.hp++; updateStats(); }
  if(alive&&S.food===0&&regenT>9){ regenT=0; if(S.hp>6) hurtPlayer(1,null); }
  // 생물
  for(let i=mobs.length-1;i>=0;i--){ const o=mobs[i]; if(!o.pet&&o!==bossMob&&o.pos.distanceTo(player.pos)>75){ dropBar(o); removeMob(o); continue; } updateMob(o,dt); }
  for(const n of npcs) updateNPC(n,dt);
  const M=MAPS[S.map];
  spawnT+=dt; if(spawnT>5){ spawnT=0; if(mobs.filter(o=>o.d.k==='animal'&&!o.pet).length<16) spawnAnimal(); }
  insT+=dt; if(insT>7){ insT=0; if(mobs.filter(o=>o.d.k==='insect').length<5) spawnInsect(); }
  fishT+=dt; if(fishT>6){ fishT=0; if(mobs.filter(o=>o.d.k==='fish').length<8) spawnFish(); }
  monT+=dt; if(monT>4){ monT=0; const under=colTop[Math.floor(player.pos.x)+Math.floor(player.pos.z)*W]>player.pos.y+4; const nMon=mobs.filter(o=>o.d.k==='monster'&&!o.minion&&!o.pet).length;
    if(S.set.zom&&alive&&!bossMob&&nMon<(isDay()&&!M.always?2:(under?3:4))){ if(under) spawnMonster(true); else if(!isDay()||M.always||(M.dayMon&&Math.random()<.5)) spawnMonster(false); } }
  updateProjs(dt); updateDrops(dt); updateOrbs(dt); updateParts(dt); updateFloats(dt); updateBuildQueue(dt); flushChunks();
  if(undoT>0){ undoT-=dt; $('undoBtn').style.display=undoT>0&&undoStack.length?'':'none'; }
  updateNear(); updateArrows(objective()); updateDisplays(dt); updateMini(dt); updateFurn(dt); updateSigns();
  updateCompass(); updateQuestHUD(); $('blind').style.opacity=blindT>0?Math.min(.85,blindT):0;
  saveT+=dt; if(saveT>6){ saveT=0; if(saveDirty) save(); }
}
function loop(now){ const rdt=Math.min(1,(now-last)/1000); const dt=Math.min(.05,rdt); last=now; try{ tickTimer(rdt); }catch(e){}
  try{ if(dt>.034){ step(dt/2); step(dt/2); } else step(dt); }catch(e){ console.error(e); }
  renderer.render(scene,camera); requestAnimationFrame(loop); }

/* ================= 시작 ================= */
$('startBtn').onclick=()=>{ if(timeEnded) return; audioInit(); setTimeout(()=>sfx('unlock'),150);
  try{ const de=document.documentElement; (de.requestFullscreen||de.webkitRequestFullscreen||function(){}).call(de); }catch(e){}
  try{ screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{}); }catch(e){}
  $('start').style.display='none'; started=true; paused=false; S.played=true; camera.position.set(player.pos.x,player.pos.y+1.55,player.pos.z); applyVolumes(); musicSet(''); musicSet(musicKey());
  if(S.migrated){ S.migrated=false; setTimeout(()=>toast('🎁 예전 모험 기록을 그대로 가져왔어요!',3.5),600); }
  if(S.first){ S.first=false; setTimeout(()=>toast(S.set.easy?'👈 왼쪽 막대를 밀면 걷고, 옆으로 밀면 돌아요':'👈 왼쪽을 밀면 걸어요 · 오른쪽을 밀면 둘러봐요 👉',4),500); setTimeout(()=>toast('❗ 머리 위에 느낌표가 있는 촌장 할아버지에게 가 보세요!',4),5000); }
  else toast(`${MAPS[S.map].e} ${MAPS[S.map].n}에서 이어서 모험해요!`); saveDirty=true; };
$('respawnBtn').onclick=respawn;
document.addEventListener('visibilitychange',()=>{ if(document.hidden) save(); });
addEventListener('pagehide',save);
if(Object.keys(S.maps).length||S.migrated) $('startBtn').textContent='이어서 모험하기!';
if(!mapOpen(S.map)) S.map='meadow';
S.hp=Math.max(1,Math.min(S.hp,maxHP()));
FURN_KEYS.forEach(k=>{ const u=furnThumb(k.toLowerCase()); if(u) BD[B[k]].icon=u; });
loadMap(S.map); setMini(S.set.mini!==false); renderHot(); updateStats(); updateEat(); buildPlayerModel(); updateHeld(); applyLight();
requestAnimationFrame(loop);

/* ================= 장비 (캐릭터 창) ================= */
const GEAR_W=['weapon','bow','staff','net','tool'], EQ_SLOTS=[['weapon','🗡️','무기'],['head','⛑️','머리'],['body','🦺','몸'],['feet','👢','발'],['shield','🛡️','방패']];
const SLOT_T={head:'helmet',body:'armor',feet:'boots',shield:'shield'}; const T_SLOT={helmet:'head',armor:'body',boots:'feet',shield:'shield'};
const HOTN=9; let eqCat='weapon';
S.eq=S.eq||{}; if(S.armor&&!S.eq.body) S.eq.body=S.armor;
function eqItem(sl){ const k=S.eq[sl]; return k&&ITEMS[k]&&inv(k)>0?ITEMS[k]:null; }
function eqSpd(){ const b=eqItem('feet'); return b&&b.spd?b.spd:0; }
function eqAtk(){ const w=eqItem('weapon'); return (w?w.dmg||3:3)+Math.floor((S.lvl-1)/4); }
armorDef=function(){ let d=0; ['head','body','feet','shield'].forEach(s=>{ const it=eqItem(s); if(it) d+=it.def||0; }); return Math.min(.82,d); };
blocking=function(){ const s=eqItem('shield'); return !!(s&&Math.random()<(s.blk||0)); };
function arrangeHot(){ const cur=S.hot[S.sel]; const isG=s=>s&&s.startsWith('i:')&&ITEMS[s.slice(2)]&&GEAR_W.includes(ITEMS[s.slice(2)].t);
  let gear=S.hot.filter(isG).filter(s=>inv(s.slice(2))>0); const rest=S.hot.filter(s=>!isG(s));
  const ew=S.eq.weapon&&inv(S.eq.weapon)>0?'i:'+S.eq.weapon:null; if(ew&&!gear.includes(ew)) gear.unshift(ew);
  const rank=s=>{ if(s===ew) return -1e9; const it=ITEMS[s.slice(2)]; return ({weapon:0,bow:1,staff:1,tool:2,net:3}[it.t])*100-(it.dmg||0); };
  gear=[...new Set(gear)].sort((a,b)=>rank(a)-rank(b)).slice(0,6); S.hot=gear.concat(rest).slice(0,HOTN); while(S.hot.length<HOTN) S.hot.push('b:PLANK');
  const i=S.hot.indexOf(cur); S.sel=i>=0?i:0; saveDirty=true; }
function gotGear(k){ const it=ITEMS[k]; if(!it) return;
  if(GEAR_W.includes(it.t)){ if(it.t==='weapon'&&(!eqItem('weapon')||(eqItem('weapon').dmg||0)<it.dmg)) S.eq.weapon=k; if(!S.hot.includes('i:'+k)) S.hot.unshift('i:'+k); arrangeHot(); renderHot(); updateHeld(); }
  else if(T_SLOT[it.t]){ const sl=T_SLOT[it.t], cur=eqItem(sl); if(!cur||(cur.def||0)<it.def){ S.eq[sl]=k; if(sl==='body') S.armor=k; buildPlayerModel(); toast(`🛡️ ${it.n}을(를) 장착했어요!`,2); } } }
const _addItem=addItem; addItem=function(k,n){ const was=inv(k); _addItem(k,n); if(was<=0&&inv(k)>0&&started&&ITEMS[k]&&(GEAR_W.includes(ITEMS[k].t)||T_SLOT[ITEMS[k].t])) setTimeout(()=>gotGear(k),0); };
const _updateHeld=updateHeld; updateHeld=function(){ const h=held(); if(h&&h.t==='i'&&h.it.t==='weapon'&&h.have>0) S.eq.weapon=h.id; _updateHeld(); };
function dressModel(m){ const p=k=>{ const it=eqItem(k); return it?parseInt(it.c.slice(1),16):null; };
  const hc=p('head'); if(hc!=null){ bx(m.head,.58,.22,.58,hc,0,.2,0); bx(m.head,.6,.06,.6,shadeN(hc),0,.1,0); if(S.eq.head==='ghelm') for(const s of [-.2,0,.2]) bx(m.head,.08,.12,.08,hc,s,.36,.22); }
  const bc=p('body'); if(bc!=null){ bx(m.g,.56,.62,.32,bc,0,1.12,0); bx(m.g,.18,.18,.02,shadeN(bc),0,1.2,.17); m.arms.forEach(a=>bx(a,.28,.2,.28,bc,0,-.04,0)); }
  const fc=p('feet'); if(fc!=null) m.legs.forEach(l=>{ bx(l,.28,.24,.3,fc,0,-.62,.02); });
  const sc=p('shield'); if(sc!=null){ bx(m.arms[1],.07,.52,.44,sc,-.17,-.4,.04); bx(m.arms[1],.08,.16,.16,shadeN(sc),-.2,-.4,.04); } }
function shadeN(c){ return (((c>>16&255)*.65|0)<<16)|(((c>>8&255)*.65|0)<<8)|((c&255)*.65|0); }
const _bpm=buildPlayerModel; buildPlayerModel=function(){ _bpm(); if(playerModel) dressModel(playerModel); };
function charThumb(){ try{ if(!thumbR) thumb('pig'); if(!playerModel) buildPlayerModel(); const g=playerModel.g.clone(); g.position.set(0,0,0); g.rotation.set(0,.45,0); g.visible=true; g.traverse(c=>c.visible=true);
    thumbR.setSize(256,256); thumbScene.add(g); const bb=new THREE.Box3().setFromObject(g); const c=bb.getCenter(new V()), sz=bb.getSize(new V()); const r=Math.max(sz.x,sz.y,sz.z)*.9;
    thumbCam.position.set(c.x+r*.5,c.y+r*.25,c.z+r*2.3); thumbCam.lookAt(c); thumbR.render(thumbScene,thumbCam); const url=thumbR.domElement.toDataURL(); thumbScene.remove(g); thumbR.setSize(128,128); return url; }catch(e){ return ''; } }
function weaponFx(m,it){ if(it.fx==='fire'){ burst(m.pos.x,m.pos.y+m.h*.6,m.pos.z,0xff7a1a,10,2); for(let i=1;i<=3;i++) setTimeout(()=>{ if(!m.dead&&mobs.includes(m)){ damageMob(m,2,null,{kb:0}); burst(m.pos.x,m.pos.y+m.h*.6,m.pos.z,0xff5a1a,5,1); } },i*600); }
  else if(it.fx==='ice'){ m.slow=3; burst(m.pos.x,m.pos.y+m.h*.6,m.pos.z,0x9fe8ff,10,2); } }
function charHTML(){ const atk=eqAtk(), def=Math.round(armorDef()*100), spd=Math.round(eqSpd()*100);
  let h=`<div class="charwin"><div class="charL"><img id="charImg"><div class="cstat">⚔️ 공격 <b>${atk}</b> · 🛡️ 방어 <b>${def}%</b>${spd?` · 👟 빠르기 <b>+${spd}%</b>`:''}</div></div><div class="charR">`;
  EQ_SLOTS.forEach(([sl,e,n])=>{ const k=S.eq[sl], it=eqItem(sl); h+=`<div class="eqs${eqCat===sl?' on':''}" data-eqc="${sl}">${it?`<img class="px" src="${iconURL(k)}">`:`<div class="em">${e}</div>`}<span><b>${n}</b><br>${it?it.n:'비어 있어요'}</span></div>`; });
  h+='</div></div>';
  const list=Object.keys(ITEMS).filter(k=>inv(k)>0&&(eqCat==='weapon'?GEAR_W.includes(ITEMS[k].t):ITEMS[k].t===SLOT_T[eqCat]));
  const nm=EQ_SLOTS.find(x=>x[0]===eqCat); h+=`<div class="sub">${nm[1]} ${nm[2]} — 누르면 장착해요${eqCat==='weapon'?' · 무기는 아래 칸 맨 앞에 놓여요':''}</div><div class="grid">`;
  if(!list.length) h+='<div class="tip">아직 없어요. 🔨 제작에서 만들거나 대장장이에게 사 보세요!</div>';
  list.forEach(k=>{ const it=ITEMS[k]; const on=eqCat==='weapon'?S.hot[S.sel]==='i:'+k:S.eq[eqCat]===k;
    const info=it.def!=null?`방어 ${Math.round(it.def*100)}%${it.spd?' · 빠르기':''}${it.blk?' · 막기':''}`:(it.dmg?`공격 ${it.dmg}${it.fx==='fire'?' 🔥':it.fx==='ice'?' ❄️':''}${it.area?' 💥':''}`:(it.t==='tool'?'곡괭이':''));
    h+=`<div class="cell${on?' cur':''}" data-eq="${k}"><img class="px" src="${iconURL(k)}"><span>${it.n}</span><span class="cnt">${on?'✅ 장착 중':info}</span></div>`; });
  return h+'</div>'; }
function bindChar(){ const im=$('charImg'); if(im) setTimeout(()=>{ im.src=charThumb(); },10);
  $('pbody').querySelectorAll('[data-eqc]').forEach(c=>c.onclick=()=>{ eqCat=c.dataset.eqc; sfx('ui_select'); openBag('char'); });
  $('pbody').querySelectorAll('[data-eq]').forEach(c=>c.onclick=()=>{ const k=c.dataset.eq, it=ITEMS[k];
    if(GEAR_W.includes(it.t)){ if(it.t==='weapon') S.eq.weapon=k; if(!S.hot.includes('i:'+k)) S.hot.unshift('i:'+k); arrangeHot(); S.sel=S.hot.indexOf('i:'+k); renderHot(); updateHeld(); sfx('ui_select'); toast(`${it.n}을(를) 손에 들었어요!`,1.5); }
    else { const sl=T_SLOT[it.t]; S.eq[sl]=S.eq[sl]===k?null:k; if(sl==='body') S.armor=S.eq.body; sfx('shield'); toast(S.eq[sl]?`🛡️ ${it.n} 장착!`:`${it.n}을(를) 벗었어요`,1.5); }
    buildPlayerModel(); saveDirty=true; openBag('char'); }); }

/* ================= 집 안은 안전해요 (몬스터 못 들어옴) ================= */
function roofed(x,y,z){ const ed=mapState(S.map).e; const xi=Math.floor(x), zi=Math.floor(z), yi=Math.floor(y); if(xi<0||zi<0||xi>=W||zi>=D) return false;
  for(let dy=1;dy<=12;dy++){ const yy=yi+dy; if(yy>=H) break; const v=ed[I(xi,yy,zi)]; if(v&&BD[v]&&BD[v].solid&&v!==B.WATER) return true; } return false; }
const keepOut=o=>!o.pet&&!o.friended&&(o.d.k==='monster'||o.d.k==='boss');
const _updateMob=updateMob; updateMob=function(o,dt){ const ko=keepOut(o); const px=o.pos.x,pz=o.pos.z; const was=ko&&roofed(px,o.pos.y,pz); _updateMob(o,dt);
  if(ko&&!o.dead&&roofed(o.pos.x,o.pos.y,o.pos.z)){ if(!was){ o.pos.x=px; o.pos.z=pz; o.blocked=true; o.g.position.copy(o.pos); } else if(o.d.k!=='boss'&&o.burn<0){ o.burn=.05; } } };
const _spawnMob=spawnMob; spawnMob=function(type,x,y,z,opt){ const d=MOBS[type]; if(d&&d.k==='monster'&&!(opt&&opt.pet)&&roofed(x,y,z)) return null; return _spawnMob(type,x,y,z,opt); };
const _hurtPlayer=hurtPlayer; hurtPlayer=function(n,src){ if(src&&src.pos&&roofed(player.pos.x,player.pos.y,player.pos.z)&&!roofed(src.pos.x,src.pos.y,src.pos.z)) return; return _hurtPlayer(n,src); };

/* ================= 마을 사람은 집 밖에 ================= */
function covered(x,y,z){ const xi=Math.floor(x), zi=Math.floor(z), yi=Math.floor(y); for(let dy=2;dy<=12;dy++){ const b=get(xi,yi+dy,zi); if(b&&!LEAFY.includes(b)&&BD[b].solid&&!BD[b].transp) return true; } return false; }
function freeSpot(cx,cz){ for(let r=1;r<34;r++) for(let a=0;a<r*8;a++){ const x=Math.round(cx+Math.cos(a/(r*8)*6.283)*r), z=Math.round(cz+Math.sin(a/(r*8)*6.283)*r); const y=surfaceY(x,z,false); if(y>0&&!covered(x+.5,y,z+.5)&&!npcs.some(n=>Math.hypot(n.home.x-x-.5,n.home.z-z-.5)<1.5)) return [x+.5,y,z+.5]; } return null; }
function fixNPC(n){ if(!covered(n.home.x,n.home.y,n.home.z)&&!hits(n.home.x,n.home.y,n.home.z,n.w,n.h)) return false; const p=freeSpot(n.home.x,n.home.z); if(!p) return false; n.home.set(p[0],p[1],p[2]); n.pos.copy(n.home); n.g.position.copy(n.pos); burst(p[0],p[1]+1,p[2],0xffe14a,8,2); return true; }
function fixNPCs(){ let moved=0; npcs.forEach(n=>{ if(fixNPC(n)) moved++; }); return moved; }
const _updateNPC=updateNPC; updateNPC=function(o,dt){ const px=o.pos.x,pz=o.pos.z; const was=covered(px,o.pos.y,pz); _updateNPC(o,dt);
  if(covered(o.pos.x,o.pos.y,o.pos.z)){ if(!was){ o.pos.x=px; o.pos.z=pz; if(o.wd) o.wd=[-o.wd[0],-o.wd[1]]; o.g.position.copy(o.pos); } else if(Math.random()<dt) fixNPC(o); } };
const _loadMap=loadMap; loadMap=function(id){ _loadMap(id); fixNPCs(); };
function npcInBox(x0,z0,x1,z1){ return npcs.find(n=>n.pos.x>x0-1.2&&n.pos.x<x1+1.2&&n.pos.z>z0-1.2&&n.pos.z<z1+1.2); }
const _updateGhost=updateGhost; updateGhost=function(){ _updateGhost(); if(!buildMode||!ghost||!ghost.userData.mn) return; const [ax,,az]=ghostAnchor(); const mn=ghost.userData.mn, mx=ghost.userData.mx;
  const bad=!!npcInBox(ax+mn[0],az+mn[2],ax+mx[0]+1,az+mx[2]+1); ghost.children.forEach(c=>{ if(c.material&&c.material.color&&c.isMesh) c.material.color.setHex(bad?0xff7070:0xb8ffb8); }); buildMode.bad=bad; };

/* ================= 지은 건물 없애기 ================= */
let rmMode=null;
function startRemove(){ cancelBuild(); rmMode={key:-2,cells:null,arm:false,helper:null}; $('buildbar').style.display='flex'; $('hotbar').style.display='none'; $('bbRot').style.display='none'; $('bbOk').textContent='🧹 없애기'; $('bbName').textContent='🧹 없앨 건물을 바라봐요'; toast('없애고 싶은 건물을 바라보면 빨간 상자가 나와요. 그다음 🧹 없애기!',3.5); }
function endRemove(){ if(!rmMode) return; if(rmMode.helper) scene.remove(rmMode.helper); rmMode=null; $('bbRot').style.display=''; $('bbOk').textContent='✅ 짓기'; $('buildbar').style.display='none'; $('hotbar').style.display='flex'; }
const _cancelBuild=cancelBuild; cancelBuild=function(){ _cancelBuild(); if(rmMode) endRemove(); };
function floodBuild(start){ const ed=mapState(S.map).e; const [sx,sy,sz]=furnPos(start); const set=new Set([start]); const st=[start]; const mn=[sx,sy,sz],mx=[sx,sy,sz];
  while(st.length&&set.size<9000){ const k=st.pop(); const [x,y,z]=furnPos(k); for(let dx=-1;dx<=1;dx++) for(let dy=-1;dy<=1;dy++) for(let dz=-1;dz<=1;dz++){ if(!dx&&!dy&&!dz) continue; const nx=x+dx,ny=y+dy,nz=z+dz;
      if(nx<0||nz<0||nx>=W||nz>=D||ny<1||ny>=H||Math.abs(nx-sx)>26||Math.abs(nz-sz)>26) continue; const nk=I(nx,ny,nz); if(set.has(nk)) continue; const v=ed[nk]; if(!v||v===B.WATER||v===B.LAVA) continue;
      set.add(nk); st.push(nk); mn[0]=Math.min(mn[0],nx); mn[1]=Math.min(mn[1],ny); mn[2]=Math.min(mn[2],nz); mx[0]=Math.max(mx[0],nx); mx[1]=Math.max(mx[1],ny); mx[2]=Math.max(mx[2],nz); } }
  return {set,mn,mx}; }
function updateRemove(){ if(!rmMode) return; const hb=target.b; let idx=hb&&hb.t<8?I(hb.x,hb.y,hb.z):-1; const ed=mapState(S.map).e;
  if(idx>=0&&!(ed[idx]&&ed[idx]!==B.WATER)) idx=-1; if(idx===rmMode.key) return; if(idx>=0&&rmMode.cells&&rmMode.cells.set.has(idx)){ rmMode.key=idx; return; }
  rmMode.key=idx; rmMode.arm=false; $('bbOk').textContent='🧹 없애기'; if(rmMode.helper){ scene.remove(rmMode.helper); rmMode.helper=null; }
  if(idx<0){ rmMode.cells=null; $('bbName').textContent='🧹 도윤이가 지은 건물을 바라봐요'; return; }
  const c=floodBuild(idx); rmMode.cells=c; rmMode.helper=new THREE.Box3Helper(new THREE.Box3(new V(c.mn[0]-.02,c.mn[1]-.02,c.mn[2]-.02),new V(c.mx[0]+1.02,c.mx[1]+1.02,c.mx[2]+1.02)),0xff3030); scene.add(rmMode.helper);
  $('bbName').textContent=`🧹 빨간 상자 안 블록 ${c.set.size}개`; }
function removeConfirm(){ if(!rmMode) return; if(buildQueue.length){ toast('잠깐! 아직 짓는 중이에요',1.5); return; } const c=rmMode.cells; if(!c){ sfx('ui_error'); toast('도윤이가 지은 건물을 바라봐요 (원래 있던 땅과 마을 집은 못 없애요)',3); return; }
  if(!rmMode.arm){ rmMode.arm=true; $('bbOk').textContent='정말? 한 번 더!'; sfx('ui_select'); return; }
  const col={}; c.set.forEach(k=>{ const [x,y,z]=furnPos(k); const ck=x+','+z; col[ck]=col[ck]==null?y:Math.min(col[ck],y); });
  const cnt={}; Object.values(col).forEach(y=>cnt[y]=(cnt[y]||0)+1); const floorY=+Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0];
  const ring={}; let tot=0,sol=0; for(let x=c.mn[0]-1;x<=c.mx[0]+1;x++) for(let z=c.mn[2]-1;z<=c.mx[2]+1;z++){ if(x>c.mn[0]-1&&x<c.mx[0]+1&&z>c.mn[2]-1&&z<c.mx[2]+1) continue; const k=I(x,floorY,z); if(c.set.has(k)) continue; tot++; const b=get(x,floorY,z); if(b&&BD[b].solid&&b!==B.WATER){ sol++; ring[b]=(ring[b]||0)+1; } }
  const ground=tot&&sol/tot>.5; const fill=+(Object.keys(ring).sort((a,b)=>ring[b]-ring[a])[0]||B.GRASS);
  const cells=[...c.set].map(furnPos).sort((a,b)=>b[1]-a[1]); const q=[], undo=[];
  cells.forEach(([x,y,z])=>{ if(y<floorY) return; const nb=(y===floorY&&ground)?fill:0; const old=get(x,y,z); if(old===nb) return; undo.push([x,y,z,old]); q.push([x,y,z,nb,0]); });
  const m=mapState(S.map); const rs=(m.signs||[]).filter(sg=>sg.x>=c.mn[0]-1&&sg.x<=c.mx[0]+2&&sg.z>=c.mn[2]-1&&sg.z<=c.mx[2]+2&&sg.y>=c.mn[1]); rs.forEach(removeSign); undo.rsigns=rs;
  q.msg='🧹 깨끗하게 없앴어요!'; buildQueue=q; undoStack.push(undo); if(undoStack.length>10) undoStack.shift(); undoT=25; sfx('craft'); endRemove(); toast('🧹 슥삭슥삭 없애는 중…',2); }
const _undoBuild=undoBuild; undoBuild=function(){ const u=undoStack[undoStack.length-1]; if(u&&u.rsigns){ const m=mapState(S.map); m.signs=m.signs||[]; u.rsigns.forEach(sg=>{ m.signs.push(sg); addSignSprite(sg); }); } _undoBuild(); };
$('bbOk').onclick=()=>rmMode?removeConfirm():buildConfirm(); $('bbNo').onclick=()=>{ if(rmMode){ endRemove(); sfx('ui_close'); return; } cancelBuild(); sfx('ui_close'); };

/* ================= 지도에서 순간이동 ================= */
let tpPin=null;
function tpReset(){ tpPin=null; $('tpGo').classList.add('dim'); $('tpGo').textContent='👆 지도를 눌러 갈 곳을 골라요'; }
const _drawBig=drawBig; drawBig=function(){ _drawBig(); if(tpPin){ const w=bigC.width, s=w/W; const t=performance.now()/300; bctx.font=`${w*.07}px sans-serif`; bctx.textAlign='center'; bctx.textBaseline='bottom'; bctx.fillText('📍',tpPin[0]*s,tpPin[2]*s+Math.sin(t)*4); bctx.strokeStyle='#7fe8ff'; bctx.lineWidth=3; bctx.beginPath(); bctx.arc(tpPin[0]*s,tpPin[2]*s,w*.03+Math.sin(t)*3,0,6.3); bctx.stroke(); bctx.textBaseline='middle'; } };
function closeBig(){ sfx('ui_close'); $('bigmap').style.display='none'; tpReset(); if($('panel').style.display==='none'&&!timeEnded) paused=false; }
function teleportTo(p,label){ $('bigmap').style.display='none'; tpReset(); player.sit=null; player.pos.set(p[0],p[1]+.05,p[2]); player.vel.set(0,0,0); let g=0; while(hits(player.pos.x,player.pos.y,player.pos.z,player.w,player.h)&&g++<H) player.pos.y+=1;
  if(typeof stuckP!=='undefined') stuckP.copy(player.pos); mobs.forEach(m=>{ if(m.pet){ m.pos.set(player.pos.x+(Math.random()-.5)*2,player.pos.y+.5,player.pos.z+(Math.random()-.5)*2); m.vel.set(0,0,0); } });
  sfx('portal'); for(let i=0;i<3;i++) burst(player.pos.x,player.pos.y+1,player.pos.z,[0x7fe8ff,0xffffff,0xc890ff][i],14,4); toast(label||'✨ 슝! 순간이동!',2); if($('panel').style.display==='none'&&!timeEnded) paused=false; storePlayer(); saveDirty=true; }
$('bigmap').addEventListener('pointerdown',e=>{ e.preventDefault(); e.stopImmediatePropagation(); const t=e.target;
  if(t.id==='bigC'){ const r=t.getBoundingClientRect(); const x=Math.floor((e.clientX-r.left)/r.width*W), z=Math.floor((e.clientY-r.top)/r.height*D); const p=findSurface(x,z,false);
    if(!p){ sfx('ui_error'); toast('거기는 발 디딜 곳이 없어요. 다른 곳을 눌러요',2); return; } tpPin=[p[0]+.5,p[1],p[2]+.5]; sfx('ui_select'); $('tpGo').classList.remove('dim'); $('tpGo').textContent='✨ 여기로 순간이동!'; drawBig(); return; }
  if(t.id==='tpGo'){ if(tpPin) teleportTo(tpPin); else { sfx('ui_error'); toast('먼저 지도에서 갈 곳을 눌러요',1.5); } return; }
  if(t.id==='tpHome'){ const sp=mapState(S.map).sp; const p=sp?[sp[0],sp[1],sp[2]]:genInfo.spawn; teleportTo(p,sp?'🛏️ 우리 집으로 슝!':'🏘️ 처음 자리로 슝!'); return; }
  if(t.id==='tpAltar'){ if(!genInfo.altar){ toast('이 지도엔 보스 제단이 없어요'); return; } const p=findSurface(Math.floor(genInfo.altar[0])+3,Math.floor(genInfo.altar[2])+3,false); if(p) teleportTo([p[0]+.5,p[1],p[2]+.5],'🔮 보스 제단 앞으로 슝!'); return; }
  closeBig(); },true);

/* ================= 부모님 페이지 ================= */
delete S.limit;
function lim(){ return 3600+(playState().bonus||0); }
function minTxt(m){ return m>=60?(Math.floor(m/60)+'시간'+(m%60?' '+m%60+'분':'')):m+'분'; }
function openParent(){ const a=6+Math.floor(Math.random()*4), b=7+Math.floor(Math.random()*3), c=10+Math.floor(Math.random()*20); const ans=a*b+c;
  $('ppCard').innerHTML=`<h2>👨‍👩‍👦 부모님 페이지</h2><p>어른 확인 문제예요<br><b style="font-size:5vmin">${a} × ${b} + ${c} = ?</b></p><input id="pin" inputmode="numeric" autocomplete="off"><div class="btnrow" style="justify-content:center;margin-top:2vmin"><button class="big sm" id="pinOk">확인</button><button class="big gray sm" id="ppX">닫기</button></div>`;
  $('parentPg').style.display='flex'; paused=true; resetInput(); setTimeout(()=>$('pin').focus(),50);
  $('ppX').onclick=closeParent; $('pinOk').onclick=()=>{ if(+$('pin').value===ans) parentHome(); else { $('pin').value=''; $('pin').placeholder='다시'; sfx('ui_error'); } }; }
function parentHome(){ const p=playState(); const used=Math.floor(p.used/60), left=Math.max(0,Math.ceil((lim()-p.used)/60));
  $('ppCard').innerHTML=`<h2>👨‍👩‍👦 부모님 페이지</h2>
  <div class="ppbox"><div class="ppst">오늘 <b>${minTxt(used)}</b> 했어요 · 남은 시간 <b>${minTxt(left)}</b>${p.bonus?` (오늘 ${p.bonus>0?'더 준':'뺀'} 시간 ${minTxt(Math.round(Math.abs(p.bonus)/60))})`:''}</div></div>
  <div class="pph">⏰ 하루 게임 시간은 1시간이에요</div>
  <div class="pph">🎁 오늘만 시간 더 주기·빼기 (내일은 다시 1시간)</div><div class="ppbtns">${[10,15,30,60].map(m=>`<button class="chip" data-add="${m}">+${minTxt(m)}</button>`).join('')}</div><div class="ppbtns" style="margin-top:1vmin">${[10,15,30].map(m=>`<button class="chip" data-add="-${m}">−${minTxt(m)}</button>`).join('')}</div>
  <div class="pph">🎁 엄마 선물 주기 (무기·방패·장비·음식)</div><div class="ppbtns"><button class="chip" id="ppGift" style="background:#ff8ad8;color:#2a1a2a">🎁 선물 고르기</button></div>
  <div class="pph">✏️ 이름 (칭찬·안내에 나와요)</div><div class="ppbtns"><input id="ppName" maxlength="6" value="${S.name||'도윤'}" style="font-size:3.4vmin;width:28vmin"><button class="chip" id="ppNameOk">바꾸기</button></div>
  <div class="pph">🔁 오늘 쓴 시간</div><div class="ppbtns"><button class="chip" id="ppReset">처음부터 다시 (0분으로)</button></div>
  <p class="ppnote">10분·5분 전에 미리 알려 주고, 시간이 다 되면 알람이 울리며 멈춰요. 스스로 멈춘 횟수: 🏅 ${S.selfStops||0}번</p>
  <button class="big" id="ppDone">다 됐어요</button>`;
  const after=()=>{ const q=playState(), l=lim()-q.used; if(l>600) q.warn=0; else if(l>300) q.warn=Math.min(q.warn,1); else if(l>60) q.warn=Math.min(q.warn,2); lastTimerTxt=''; save(); parentHome(); };
  $('ppCard').querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{ const q=playState(); q.bonus=Math.max(-3600,(q.bonus||0)+(+b.dataset.add)*60); sfx(+b.dataset.add>0?'coin':'ui_click'); toast(+b.dataset.add>0?`🎁 오늘 ${minTxt(+b.dataset.add)} 더!`:`오늘 ${minTxt(-b.dataset.add)} 줄였어요`,2); after(); });
  $('ppNameOk').onclick=()=>{ const v=$('ppName').value.trim(); if(!v) return; S.name=v; save(); sfx('ui_select'); location.reload(); };
  $('ppGift').onclick=()=>parentGift('weapon');
  $('ppReset').onclick=()=>{ const q=playState(); q.used=0; q.warn=0; sfx('ui_select'); after(); };
  $('ppDone').onclick=closeParent; }
function closeParent(){ $('parentPg').style.display='none'; const left=lim()-playState().used;
  if(left>0&&timeEnded){ timeEnded=false; $('timeup').style.display='none'; $('praise').style.display='none'; if(started){ paused=false; musicSet(musicKey()); } toast(`⏰ 남은 시간 ${minTxt(Math.ceil(left/60))}`,3); }
  else if($('panel').style.display==='none'&&!timeEnded&&started) paused=false; }
$('parentBtn').onclick=openParent;
arrangeHot(); renderHot();
const _openSet=openSet; openSet=function(){ _openSet(); const b=$('sPar'); if(b) b.onclick=()=>{ closePanel(); openParent(); }; };

/* ================= 이름 (친구 태블릿) ================= */
if(!S.name&&(S.played||S.migrated||S.xp>0||S.lvl>1||Object.keys(S.dex).length)) S.name='도윤';
function nameFix(t){ const N=S.name||'도윤'; if(N.includes('도윤')) return t; const c=N.charCodeAt(N.length-1); const jong=c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28!==0;
  return t.replace(/도윤이/g,jong?N+'이':N).replace(/도윤아/g,jong?N+'아':N+'야').replace(/도윤/g,N); }
function fixNode(n){ if(n.nodeType===3){ if(n.nodeValue.includes('도윤')) n.nodeValue=nameFix(n.nodeValue); } else if(n.nodeType===1&&n.tagName!=='SCRIPT'&&n.tagName!=='STYLE'){ if(n.placeholder&&n.placeholder.includes('도윤')) n.placeholder=nameFix(n.placeholder); n.childNodes.forEach(fixNode); } }
let nameObs=null;
function applyName(){ const N=S.name||'도윤'; if(N.includes('도윤')) return; document.title=nameFix(document.title); fixNode(document.body);
  if(!nameObs){ nameObs=new MutationObserver(ms=>{ ms.forEach(m=>{ if(m.type==='characterData') fixNode(m.target); else m.addedNodes.forEach(fixNode); }); }); nameObs.observe(document.body,{childList:true,subtree:true,characterData:true}); } }
if(S.name) applyName();
else { $('nameBox').style.display=''; const _st=$('startBtn').onclick;
  $('startBtn').onclick=function(e){ const v=$('nameIn').value.trim(); if(!v){ $('nameIn').placeholder='이름을 써 줘요!'; $('nameIn').focus(); sfx('ui_error'); return; }
    S.name=v; $('nameBox').style.display='none'; const ob=OUTFITS.find(o=>o.id==='basic'); if(ob) ob.n='기본 '+v; applyName(); save(); _st.call(this,e); }; }
if(S.name){ const ob=OUTFITS.find(o=>o.id==='basic'); if(ob) ob.n='기본 '+S.name; }

/* 슬라임은 크게, 몹이 몰리면 밀어내기 */
const _spawnMob2=spawnMob; spawnMob=function(type,x,y,z,opt){ const d=MOBS[type]; if(d&&d.ai==='slime'&&!(opt&&opt.size)) opt=Object.assign({},opt||{},{size:1.6}); return _spawnMob2(type,x,y,z,opt); };
let pushCd=0;
const _hurtPlayer2=hurtPlayer; hurtPlayer=function(n,src){ const r=_hurtPlayer2(n,src); const now=performance.now()/1000;
  const near=mobs.filter(o=>keepOut(o)&&o.d.k!=='boss'&&o.pos.distanceTo(player.pos)<4); if(near.length>=3&&now>pushCd){ pushCd=now+7;
    near.forEach(o=>{ const d=o.pos.clone().sub(player.pos); d.y=0; d.normalize(); o.kb.set(d.x*16,0,d.z*16); o.vel.y=5; o.atk=Math.max(o.atk||0,2); o.slow=2.5; });
    sfx('swing_heavy'); burst(player.pos.x,player.pos.y+1,player.pos.z,0xffffff,24,5); toast('💨 휘익! 몰려든 몬스터를 밀어냈어요. 지금 빠져나가요!',2.5); }
  return r; };

/* ================= 엄마 선물 ================= */
let giftCart={};
const GIFT_CATS=[['weapon','⚔️ 무기',k=>['weapon','bow','staff'].includes(ITEMS[k].t)],['guard','🛡️ 방패·갑옷',k=>['shield','armor','helmet','boots'].includes(ITEMS[k].t)],
  ['tool','⛏️ 도구',k=>['tool','net'].includes(ITEMS[k].t)||k==='arrow'],['food','🍰 음식',k=>ITEMS[k].t==='food'||ITEMS[k].f],['mat','💎 보석·재료',k=>['emerald','diamond','gold','iron','star','firegem','pearl','scale'].includes(k)]];
function giftIcon(k){ const it=ITEMS[k]; return it.ic?`<img class="px" src="${iconURL(k)}" style="width:8vmin;height:8vmin;image-rendering:pixelated">`:`<div style="font-size:6vmin">${it.e||'🎁'}</div>`; }
function parentGift(cat){ const C=GIFT_CATS.find(c=>c[0]===cat); const list=Object.keys(ITEMS).filter(k=>{ try{ return C[2](k); }catch(e){ return false; } });
  const n=Object.values(giftCart).reduce((a,b)=>a+b,0);
  let h=`<h2>🎁 엄마 선물 고르기</h2><div class="ppbtns" style="justify-content:center">${GIFT_CATS.map(c=>`<button class="chip${c[0]===cat?' on':''}" data-gc="${c[0]}">${c[1]}</button>`).join('')}</div>
  <p style="font-size:2.6vmin;margin:1.4vmin 0">누를 때마다 1개씩 담겨요 · 담은 선물 <b>${n}개</b></p><div class="grid" style="max-height:44vh;overflow:auto">`;
  list.forEach(k=>{ const it=ITEMS[k]; const c=giftCart[k]||0; const info=it.dmg?`공격 ${it.dmg}`:it.def!=null?`방어 ${Math.round(it.def*100)}%`:''; h+=`<div class="cell${c?' cur':''}" data-gk="${k}">${giftIcon(k)}<span>${it.n}</span><span class="cnt">${c?'🎁 '+c+'개':info||'가진 것 '+inv(k)}</span></div>`; });
  h+=`</div><div class="btnrow" style="justify-content:center"><button class="big sm" id="gSend"${n?'':' disabled style="opacity:.5"'}>🎁 선물 보내기</button><button class="big gray sm" id="gClear">비우기</button><button class="big gray sm" id="gBack">← 돌아가기</button></div>`;
  $('ppCard').innerHTML=h;
  $('ppCard').querySelectorAll('[data-gc]').forEach(b=>b.onclick=()=>parentGift(b.dataset.gc));
  $('ppCard').querySelectorAll('[data-gk]').forEach(b=>b.onclick=()=>{ const k=b.dataset.gk; giftCart[k]=Math.min(99,(giftCart[k]||0)+(ITEMS[k].t==='food'||k==='arrow'?5:1)); sfx('pop'); parentGift(cat); });
  $('gClear').onclick=()=>{ giftCart={}; parentGift(cat); }; $('gBack').onclick=parentHome;
  $('gSend').onclick=()=>{ const g=giftCart; giftCart={}; if(!Object.keys(g).length) return; Object.entries(g).forEach(([k,c])=>addItem(k,c)); save(); closeParent(); setTimeout(()=>showGift(g),300); }; }
function showGift(g){ sfx('quest'); for(let i=0;i<3;i++) setTimeout(()=>sfx('coin'),300+i*200); burst(player.pos.x,player.pos.y+1.5,player.pos.z,0xff8ad8,30,5);
  let h='<div class="ending"><div class="em3">🎁</div><h3>엄마가 선물을 보냈어요!</h3><div class="grid">';
  Object.entries(g).forEach(([k,c])=>{ h+=`<div class="cell cur">${giftIcon(k)}<span>${ITEMS[k].n}</span><span class="cnt">${c}개</span></div>`; });
  h+='</div><p style="font-size:3vmin">무기와 장비는 🎒 가방 → 🧍 내 캐릭터에서 장착할 수 있어요. 엄마한테 고맙다고 말해요! 💕</p><button class="big" id="gOk">고마워요!</button></div>';
  openPanel('🎁 선물 도착!',h,1); $('gOk').onclick=()=>{ closePanel(); openBag('char'); }; }

/* ================= 처음 화면으로 ================= */
function goMain(){ closePanel(); cancelBuild(); player.sit=null; storePlayer(); save(); started=false; paused=true; resetInput(); musicSet(''); sfx('ui_close');
  $('startBtn').textContent='이어서 모험하기!'; $('start').style.display='flex'; }
const _openSet2=openSet; openSet=function(){ _openSet2(); const b=$('sMain'); if(b) b.onclick=goMain; };
