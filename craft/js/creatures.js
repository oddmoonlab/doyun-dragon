'use strict';
/* =========================================================
   도윤 크래프트 — 생물 모양·움직임·보스·발사체·친구(펫)·마을 사람
   ========================================================= */
const V=THREE.Vector3;
const box1=new THREE.BoxGeometry(1,1,1);
const mcache={}, gcache={};
function mat(c,glow){ if(glow) return gcache[c]||(gcache[c]=new THREE.MeshBasicMaterial({color:c})); return mcache[c]||(mcache[c]=new THREE.MeshLambertMaterial({color:c})); }
const redMat=new THREE.MeshLambertMaterial({color:0xff3030,emissive:0x661010});
const whiteMat=new THREE.MeshBasicMaterial({color:0xffffff});
function bx(p,w,h,d,c,x,y,z,glow){ const m=new THREE.Mesh(box1,mat(c,glow)); m.scale.set(w,h,d); m.position.set(x,y,z); m.userData.m=m.material; p.add(m); return m; }
function grp(p,x,y,z){ const g=new THREE.Group(); g.position.set(x,y,z); p.add(g); return g; }
function leg(p,w,h,c,x,y,z){ const g=grp(p,x,y,z); bx(g,w,h,w,c,0,-h/2,0); return g; }
function eyes(h,hs,ez,dark,eye){ const ex=hs[0]*.27,ey=hs[1]*.12; for(const s of [1,-1]){ if(!dark&&!eye) bx(h,.12,.11,.01,0xffffff,s*ex,ey,ez); bx(h,eye?.09:.06,eye?.07:.08,.01,eye||0x151515,s*ex-(eye?0:s*.025),ey,ez+.006,!!eye); } }
function crown(p,y,s){ const g=grp(p,0,y,0); bx(g,s,.12,s,0xf5c518,0,0,0,1); for(const [a,b] of [[1,1],[-1,1],[1,-1],[-1,-1],[0,1],[0,-1],[1,0],[-1,0]]) bx(g,.08,.16,.08,0xf5c518,a*s*.42,.13,b*s*.42,1); bx(g,.1,.1,.02,0xe02040,0,0,s/2+.01,1); }
function extras(ex,parts){ (ex||[]).forEach(([k,w,h,d,c,x,y,z])=>{ const p=parts[k]; if(p) bx(p.g,w,h,d,c,x,y+(p.y||0),z); }); }

const BUILD={
  quad(o){ const g=new THREE.Group(),legs=[]; const by=o.lh+o.s[1]/2;
    bx(g,o.s[0],o.s[1],o.s[2],o.c,0,by,0);
    const lx=o.s[0]/2-o.lw/2,lz=o.s[2]/2-o.lw/2;
    [[1,1],[-1,1],[1,-1],[-1,-1]].forEach(([sx,sz])=>legs.push(leg(g,o.lw,o.lh,o.lc||o.c,sx*lx,o.lh,sz*lz)));
    const head=grp(g,0,by+o.s[1]*.3+(o.hy||0),o.s[2]/2+(o.hz!=null?o.hz:o.hs[2]*.3));
    bx(head,o.hs[0],o.hs[1],o.hs[2],o.hc||o.c,0,0,0); const ez=o.hs[2]/2+.006; eyes(head,o.hs,ez,o.dark,o.eye);
    extras(o.ex,{h:{g:head},b:{g,y:by},g:{g}}); if(o.crown) crown(head,o.hs[1]/2+.06,o.hs[0]*.8);
    return {g,legs,head}; },
  bird(o){ let c=o.c,wc=o.wc; if(o.pal){ const p=o.pal[Math.random()*o.pal.length|0]; c=p[0]; wc=p[1]; }
    const g=new THREE.Group(),legs=[]; const by=o.lh+o.s[1]/2;
    bx(g,o.s[0],o.s[1],o.s[2],c,0,by,0,o.glow);
    for(const s of [1,-1]) legs.push(leg(g,.06,o.lh,o.lc,s*o.s[0]*.25,o.lh,0));
    const wings=[]; for(const s of [1,-1]){ const w=grp(g,s*(o.s[0]/2+.02),by+o.s[1]*.3,0); bx(w,.04,o.s[1]*.7,o.s[2]*.75,wc||c,0,-o.s[1]*.3,0,o.glow); wings.push(w); }
    let hy=by+o.s[1]/2+o.hs[1]/2-.06; if(o.neck){ bx(g,.08,o.neck,.08,c,0,by+o.s[1]/2+o.neck/2,o.s[2]/2-.05); hy+=o.neck; }
    const head=grp(g,0,hy,o.s[2]/2-o.hs[2]*.1); bx(head,o.hs[0],o.hs[1],o.hs[2],o.hc||c,0,0,0,o.glow);
    const ez=o.hs[2]/2+.006; for(const s of [1,-1]) bx(head,.05,.05,.01,0x111111,s*o.hs[0]*.3,o.hs[1]*.15,ez);
    bx(head,.09,.07,.12,o.beak,0,-.01,ez+.05); extras(o.ex,{h:{g:head},b:{g,y:by},g:{g}});
    return {g,legs,head,wings}; },
  up(o){ const g=new THREE.Group(); const legs=[leg(g,.12,.08,o.beak,.1,.08,.05),leg(g,.12,.08,o.beak,-.1,.08,.05)];
    bx(g,o.s[0],o.s[1],o.s[2],o.c,0,.08+o.s[1]/2,0); bx(g,o.s[0]*.7,o.s[1]*.78,.02,o.belly,0,.06+o.s[1]/2,o.s[2]/2+.01);
    const wings=[]; for(const s of [1,-1]){ const w=grp(g,s*(o.s[0]/2+.03),.08+o.s[1]*.85,0); bx(w,.06,o.s[1]*.65,o.s[2]*.6,o.c,0,-o.s[1]*.3,0); wings.push(w); }
    const head=grp(g,0,.08+o.s[1]+o.hs[1]/2-.02,.02); bx(head,o.hs[0],o.hs[1],o.hs[2],o.c,0,0,0); bx(head,o.hs[0]*.72,o.hs[1]*.55,.01,o.belly,0,-.02,o.hs[2]/2+.005);
    const ez=o.hs[2]/2+.012; for(const s of [1,-1]){ if(o.eyes){ bx(head,.1,.1,.01,o.eyes,s*.08,.03,ez); } bx(head,.05,.05,.01,0x111111,s*.08,.03,ez+.004); }
    bx(head,.1,.06,.12,o.beak,0,-.06,ez+.05); return {g,legs,head,wings,waddle:1}; },
  hum(o){ const g=new THREE.Group(); const lw=o.bony?.14:.24, aw=o.bony?.13:.22;
    const legs=[leg(g,lw,.72,o.pants,.13,.72,0),leg(g,lw,.72,o.pants,-.13,.72,0)];
    bx(g,o.bony?.34:.5,.72,o.bony?.16:.26,o.shirt,0,1.08,0); if(o.bony){ for(let i=0;i<3;i++) bx(g,.46,.05,.18,o.skin,0,1.2-i*.14,0); }
    const arms=[]; for(const s of [1,-1]){ const a=grp(g,s*(o.bony?.28:.37),1.38,0); a.rotation.x=o.arms==='down'?0:-Math.PI/2*.92; if(o.arms==='bow'&&s<0) a.rotation.x=-Math.PI/2*.6; bx(a,aw,.7,aw,o.skin,0,-.3,0); arms.push(a); }
    if(o.arms==='bow'){ bx(arms[0],.04,.6,.04,0x6a4a2a,0,-.62,.1); }
    const head=grp(g,0,1.69,0); bx(head,.5,.5,.5,o.skin,0,0,0);
    if(o.cyclops){ bx(head,.2,.14,.01,0xffffff,0,.06,.256,1); bx(head,.09,.11,.01,o.cyclops,0,.06,.262,1); }
    else if(o.bony){ bx(head,.12,.1,.01,0x1a1a1a,.12,.04,.256); bx(head,.12,.1,.01,0x1a1a1a,-.12,.04,.256); bx(head,.3,.04,.01,0x1a1a1a,0,-.13,.256); }
    else { bx(head,.11,.07,.01,0x1a1a1a,.12,.04,.256); bx(head,.11,.07,.01,0x1a1a1a,-.12,.04,.256); bx(head,.22,.05,.01,0x3a2a1a,0,-.12,.256); }
    if(o.hair) bx(head,.52,.14,.52,o.hair,0,.2,0);
    extras(o.ex,{h:{g:head},b:{g,y:1.08},g:{g}}); if(o.crown) crown(head,.31,.44);
    return {g,legs,head,arms}; },
  spi(o){ const g=new THREE.Group(),legs=[]; bx(g,.7,.5,.8,o.c,0,.45,-.35); const head=grp(g,0,.45,.2); bx(head,.5,.4,.4,o.c,0,0,0);
    for(const s of [1,-1]){ bx(head,.08,.08,.01,o.eye,s*.12,.06,.206,1); bx(head,.06,.06,.01,o.eye,s*.06,-.04,.206,1); }
    for(let i=0;i<4;i++) for(const s of [1,-1]){ const l=grp(g,s*.25,.45,.15-i*.18); l.rotation.z=s*.6; bx(l,.9,.07,.07,o.c,s*.45,0,0); legs.push(l); }
    if(o.tail){ let t=g; for(let i=0;i<4;i++){ t=grp(t,0,i?.18:.55,i?-.04:-.75); t.rotation.x=-.6; bx(t,.16,.2,.16,o.c,0,.1,0); } bx(t,.1,.18,.1,0x3a1a10,0,.3,.05); for(const s of [1,-1]) bx(head,.14,.12,.3,o.c,s*.28,-.05,.3); }
    if(o.crown) crown(head,.26,.36); return {g,legs,head,spider:1}; },
  sli(o){ const g=new THREE.Group(); const m=new THREE.Mesh(box1,new THREE.MeshLambertMaterial({color:o.c,transparent:true,opacity:.75})); m.userData.m=m.material; m.scale.set(1,1,1); m.position.y=.5; g.add(m);
    bx(g,.5,.5,.5,o.inner||o.c,0,.45,0,!!o.inner); const head=grp(g,0,.55,.5); bx(head,.14,.14,.01,0x1a1a1a,.2,.1,.005); bx(head,.14,.14,.01,0x1a1a1a,-.2,.1,.005); bx(head,.12,.06,.01,0x1a1a1a,0,-.15,.005);
    return {g,legs:[],head,body:m,slime:1}; },
  shroom(o){ const g=new THREE.Group(); const legs=[leg(g,.18,.35,o.c2,.12,.35,0),leg(g,.18,.35,o.c2,-.12,.35,0)];
    bx(g,.45,.6,.45,o.c2,0,.65,0); const head=grp(g,0,1.05,0); bx(head,.9,.35,.9,o.c,0,.05,0); bx(head,.7,.15,.7,o.c,0,.28,0);
    for(const [a,b] of [[.3,.2],[-.25,-.3],[.05,.35],[-.35,.1],[.2,-.25]]) bx(head,.14,.04,.14,0xffffff,a,.37,b);
    bx(g,.08,.12,.01,0x1a1a1a,.1,.75,.23); bx(g,.08,.12,.01,0x1a1a1a,-.1,.75,.23); bx(g,.16,.05,.01,0x1a1a1a,0,.58,.23);
    if(o.crown) crown(head,.4,.4); return {g,legs,head}; },
  rabbit(o){ const c=o.c; return BUILD.quad({c,s:[.32,.3,.45],lh:.12,lw:.1,hs:[.28,.26,.26],hy:.08,eye:o.glow?0xffe060:0,ex:[['h',.07,.28,.04,c,.07,.26,-.05],['h',.07,.28,.04,c,-.07,.26,-.05],['h',.08,.05,.01,0xf0a0b0,0,-.06,.14],['b',.12,.12,.08,0xffffff,0,.17,-.25]]}); },
  bug(o){ const g=new THREE.Group(); const legs=[], wings=[]; const head=grp(g,0,.12,.12);
    if(o.t==='butterfly'){ bx(g,.04,.04,.22,0x1a1a1a,0,.15,0); for(const s of [1,-1]){ const w=grp(g,s*.02,.15,0); bx(w,.22,.01,.2,o.c,s*.11,0,.04); bx(w,.16,.011,.12,o.c2,s*.1,0,-.1); bx(w,.05,.012,.05,o.c2,s*.16,0,.08); wings.push(w); } bx(head,.05,.15,.01,0x1a1a1a,.03,.06,.02); bx(head,.05,.15,.01,0x1a1a1a,-.03,.06,.02); }
    else if(o.t==='lady'){ bx(g,.18,.1,.2,o.c,0,.06,0); bx(g,.01,.1,.2,0x111111,0,.07,0); for(const [a,b] of [[.05,.04],[-.05,-.04],[.05,-.06],[-.05,.06]]) bx(g,.04,.02,.04,o.c2,a,.115,b); bx(head,.1,.06,.06,0x111111,0,-.04,0); }
    else if(o.t==='bee'){ bx(g,.12,.12,.2,o.c,0,.15,0); bx(g,.125,.125,.04,o.c2,0,.15,-.03); bx(g,.125,.125,.04,o.c2,0,.15,.05); for(const s of [1,-1]){ const w=grp(g,s*.04,.22,0); bx(w,.14,.01,.08,0xe8f4ff,s*.07,0,0); wings.push(w); } bx(head,.09,.09,.06,o.c2,0,.03,0); }
    else if(o.t==='beetle'){ bx(g,.2,.12,.26,o.c,0,.08,0); bx(g,.01,.13,.26,o.c2,0,.08,0); bx(head,.12,.08,.08,o.c2,0,-.04,0); if(o.horn){ bx(head,.04,.04,.18,o.c,0,.02,.12); bx(head,.04,.1,.04,o.c,0,.06,.2); } if(o.jaws){ bx(head,.03,.03,.16,o.c2,.05,-.03,.1); bx(head,.03,.03,.16,o.c2,-.05,-.03,.1); } for(let i=0;i<3;i++) for(const s of [1,-1]) legs.push(leg(g,.02,.06,o.c2,s*.11,.06,.06-i*.08)); }
    else if(o.t==='fly'){ bx(g,.05,.05,.4,o.c,0,.15,0); for(const s of [1,-1]){ const w=grp(g,s*.02,.17,.05); bx(w,.3,.01,.06,o.c2,s*.15,0,0); bx(w,.26,.01,.05,o.c2,s*.13,0,-.08); wings.push(w); } bx(head,.09,.07,.07,o.c,0,.03,.08); }
    else if(o.t==='hop'){ bx(g,.08,.08,.26,o.c,0,.1,0); for(const s of [1,-1]){ const l=grp(g,s*.05,.12,-.06); l.rotation.x=.6; bx(l,.03,.18,.03,o.c2,0,-.08,0); legs.push(l); } bx(head,.07,.09,.07,o.c,0,.0,.04); }
    else if(o.t==='firefly'){ bx(g,.06,.06,.12,o.c,0,.15,0); bx(g,.07,.07,.07,o.c2,0,.15,-.08,1); for(const s of [1,-1]){ const w=grp(g,s*.03,.18,0); bx(w,.1,.01,.06,0xd8f0ff,s*.05,0,0); wings.push(w); } }
    return {g,legs,head,wings,bug:1}; },
  fish(o){ const g=new THREE.Group(); const [w,h,l]=o.s; bx(g,w,h,l,o.c,0,h/2,0); const tail=grp(g,0,h/2,-l/2); bx(tail,.02,h*.8,h*.6,o.c2,0,0,-h*.3);
    if(o.stripe){ bx(g,w+.01,h+.01,.05,0xffffff,0,h/2,.05); bx(g,w+.01,h+.01,.05,0xffffff,0,h/2,-.08); }
    if(o.dolphin){ bx(g,.04,.2,.2,o.c,0,h+.08,0); bx(g,.15,.08,.25,o.c,0,h*.35,l/2+.1); bx(g,w*.9,.05,l*.6,0xe8f0f8,0,.02,0); }
    if(o.puff) for(const [a,b,c] of [[1,0,0],[-1,0,0],[0,1,0],[0,0,1],[0,-1,0]]) bx(g,.04,.04,.04,0xf8f0d0,a*w/2,h/2+b*h/2,c*l/2);
    const head=grp(g,0,h/2,l/2); for(const s of [1,-1]) bx(head,.01,.05,.05,0x111111,s*(w/2+.005),.02,-.06); return {g,legs:[],head,tail,fish:1}; },
  rap(o){ const g=new THREE.Group(); const legs=[]; bx(g,.45,.5,.9,o.c,0,1.0,0); bx(g,.46,.3,.6,o.c2,0,.88,.05);
    for(const s of [1,-1]){ const l=grp(g,s*.18,.95,-.05); bx(l,.18,.5,.22,o.c,0,-.2,0); bx(l,.12,.45,.12,o.c,0,-.65,.05); bx(l,.16,.06,.26,o.c2,0,-.9,.1); legs.push(l); }
    const tail=grp(g,0,1.05,-.45); bx(tail,.3,.3,.6,o.c,0,0,-.3); bx(tail,.18,.18,.6,o.c,0,-.03,-.85);
    bx(g,.25,.3,.35,o.c,0,1.35,.5); const head=grp(g,0,1.55,.75); bx(head,.38,.36,.6,o.c,0,0,0); bx(head,.34,.12,.5,o.c2,0,-.16,.05); for(const s of [1,-1]){ bx(head,.01,.09,.09,0xf0d040,s*.195,.08,.1); bx(head,.01,.05,.05,0x111111,s*.2,.08,.12); }
    for(let i=0;i<4;i++) bx(head,.04,.06,.03,0xffffff,(i%2?.1:-.1),-.12,.2-i*.08);
    for(const s of [1,-1]){ const a=grp(g,s*.24,1.0,.4); a.rotation.x=-.8; bx(a,.07,.28,.07,o.c,0,-.12,0); }
    if(o.crest) bx(head,.1,.15,.7,o.crest,0,.25,-.35); if(o.frill) bx(head,.8,.5,.04,o.frill,0,0,-.2);
    return {g,legs,head,tail}; },
  drg(o){ const g=new THREE.Group(); const legs=[]; bx(g,.7,.6,1.5,o.c,0,.9,0); bx(g,.71,.2,1.3,o.c2,0,.65,0);
    if(!o.ptera) for(const [a,b] of [[1,1],[-1,1],[1,-1],[-1,-1]]) legs.push(leg(g,.18,.6,o.c,a*.25,.6,b*.5));
    for(let i=0;i<4;i++) bx(g,.08,.2,.15,o.c2,0,1.27,.5-i*.35);
    const neck=grp(g,0,1.1,.7); neck.rotation.x=-.5; bx(neck,.3,.3,.7,o.c,0,0,.35);
    const head=grp(g,0,1.45,1.25); bx(head,.45,.35,.6,o.c,0,0,0); bx(head,.35,.15,.35,o.c,0,-.12,.4); for(const s of [1,-1]){ bx(head,.08,.25,.08,o.c2,s*.15,.28,-.2); bx(head,.1,.06,.01,0xffe040,s*.12,.08,.305,1); }
    if(o.ptera) bx(head,.06,.2,.6,o.c2,0,.2,-.4);
    const tail=grp(g,0,.95,-.75); bx(tail,.35,.3,.8,o.c,0,0,-.4); bx(tail,.2,.2,.8,o.c,0,0,-1.1); bx(tail,.04,.3,.3,o.c2,0,.1,-1.5);
    const wings=[]; for(const s of [1,-1]){ const w=grp(g,s*.35,1.15,.1); bx(w,1.6,.05,.9,o.c2,s*.8,0,0); bx(w,.08,.08,1,o.c,s*1.6,0,0); wings.push(w); }
    return {g,legs,head,wings,tail,dragon:1}; },
  oct(o){ const g=new THREE.Group(); const head=grp(g,0,.55,0); bx(head,.5,.5,.5,o.c,0,.1,0); for(const s of [1,-1]){ bx(head,.1,.1,.01,0xffffff,s*.12,.05,.256); bx(head,.05,.07,.01,0x111111,s*.12,.05,.262); }
    const tent=[]; for(let i=0;i<8;i++){ const a=i/8*6.283; const t=grp(g,Math.cos(a)*.17,.32,Math.sin(a)*.17); bx(t,.09,.45,.09,o.c,0,-.2,0); tent.push(t); } return {g,legs:[],head,tent}; },
  turtle(o){ const r=BUILD.quad({c:o.c2,s:[.6,.15,.7],lh:.12,lw:.14,hs:[.22,.18,.26],hz:.2,ex:[['b',.7,.25,.8,o.c,0,.15,0],['b',.5,.1,.6,0x3a6a3a,0,.31,0]]}); return r; },
  crab(o){ const g=new THREE.Group(),legs=[]; bx(g,.5,.2,.35,o.c,0,.22,0); for(let i=0;i<3;i++) for(const s of [1,-1]){ const l=grp(g,s*.25,.2,-.1+i*.1); l.rotation.z=s*.7; bx(l,.25,.04,.04,o.c,s*.1,0,0); legs.push(l); }
    const head=grp(g,0,.3,.18); for(const s of [1,-1]){ bx(head,.04,.12,.04,o.c,s*.08,.06,0); bx(head,.06,.06,.06,0x111111,s*.08,.13,0); bx(head,.14,.1,.14,o.c,s*.28,-.06,.1); } return {g,legs,head}; },
  snail(o){ const g=new THREE.Group(); bx(g,.2,.14,.5,o.c,0,.07,0); bx(g,.32,.32,.32,o.c2,0,.28,-.05); bx(g,.2,.2,.33,0x8a5a2a,0,.28,-.05); const head=grp(g,0,.14,.22); for(const s of [1,-1]){ bx(head,.03,.16,.03,o.c,s*.05,.08,0); bx(head,.05,.05,.05,0x111111,s*.05,.17,0); } return {g,legs:[],head}; },
  snake(o){ const g=new THREE.Group(); const segs=[]; for(let i=0;i<6;i++){ const s=grp(g,0,.1,.4-i*.22); bx(s,.18,.16,.24,i%2?o.c:o.c2,0,0,0); segs.push(s); } const head=grp(g,0,.14,.58); bx(head,.24,.18,.24,o.c,0,0,0); for(const s of [1,-1]) bx(head,.04,.04,.01,0xffe040,s*.07,.04,.125,1); bx(head,.03,.02,.12,0xe02020,0,-.04,.17); return {g,legs:[],head,segs}; },
  bat(o){ const g=new THREE.Group(); bx(g,.16,.2,.14,o.c,0,.2,0); const head=grp(g,0,.36,0); bx(head,.16,.14,.14,o.c,0,0,0); bx(head,.04,.08,.02,o.c,.05,.1,0); bx(head,.04,.08,.02,o.c,-.05,.1,0); bx(head,.03,.03,.01,0xff3030,.04,.02,.072,1); bx(head,.03,.03,.01,0xff3030,-.04,.02,.072,1);
    const wings=[]; for(const s of [1,-1]){ const w=grp(g,s*.08,.24,0); bx(w,.3,.02,.18,o.c,s*.15,0,0); wings.push(w); } return {g,legs:[],head,wings}; },
  ghost(o){ const g=new THREE.Group(); const m=new THREE.Mesh(box1,new THREE.MeshBasicMaterial({color:o.c,transparent:true,opacity:o.flame?.85:.7})); m.userData.m=m.material; m.scale.set(.6,.7,.6); m.position.y=.55; g.add(m);
    if(o.flame){ bx(g,.4,.4,.4,0xffffff,0,.55,0,1); bx(g,.3,.3,.3,o.c,0,.98,0,1); bx(g,.15,.2,.15,o.c,0,1.2,0,1); }
    for(let i=0;i<3;i++) bx(g,.18,.2,.6,o.c,-.2+i*.2,.12,0,1);
    const head=grp(g,0,.65,.31); bx(head,.1,.14,.01,0x1a1a2a,.12,0,0); bx(head,.1,.14,.01,0x1a1a2a,-.12,0,0); bx(head,.14,.1,.01,0x1a1a2a,0,-.18,0); return {g,legs:[],head,body:m,ghost:1}; },
  jelly(o){ const g=new THREE.Group(); const m=new THREE.Mesh(box1,new THREE.MeshBasicMaterial({color:o.c,transparent:true,opacity:.7})); m.userData.m=m.material; m.scale.set(.6,.4,.6); m.position.y=.75; g.add(m); bx(g,.3,.2,.3,0xffffff,0,.75,0,1);
    const tent=[]; for(let i=0;i<6;i++){ const a=i/6*6.283; const t=grp(g,Math.cos(a)*.18,.55,Math.sin(a)*.18); bx(t,.05,.5,.05,o.c,0,-.25,0,1); tent.push(t); } const head=grp(g,0,.75,.31); bx(head,.06,.06,.01,0x1a1a1a,.1,0,0); bx(head,.06,.06,.01,0x1a1a1a,-.1,0,0); return {g,legs:[],head,tent}; },
  golem(o){ const g=new THREE.Group(); const legs=[leg(g,.4,.8,o.c,.25,.8,0),leg(g,.4,.8,o.c,-.25,.8,0)]; bx(g,1.1,.9,.6,o.c,0,1.25,0); bx(g,.6,.3,.62,0x5a8a3a,.2,1.55,0);
    const arms=[]; for(const s of [1,-1]){ const a=grp(g,s*.7,1.6,0); bx(a,.35,1.2,.35,o.c,0,-.55,0); arms.push(a); }
    const head=grp(g,0,1.95,.05); bx(head,.5,.45,.45,o.c,0,0,0); bx(head,.1,.08,.01,0xff8a20,.12,.04,.23,1); bx(head,.1,.08,.01,0xff8a20,-.12,.04,.23,1); bx(head,.12,.2,.1,o.c,0,-.08,.27);
    if(o.crown) crown(head,.3,.44); return {g,legs,head,arms}; },

  imp(o){ const g=new THREE.Group(); const legs=[leg(g,.12,.3,o.c2,.08,.3,0),leg(g,.12,.3,o.c2,-.08,.3,0)]; bx(g,.34,.36,.22,o.c,0,.48,0);
    const arms=[]; for(const s of [1,-1]){ const a=grp(g,s*.22,.62,0); bx(a,.09,.3,.09,o.c,0,-.13,0); arms.push(a); }
    const head=grp(g,0,.86,0); bx(head,.42,.38,.36,o.c,0,0,0); for(const s of [1,-1]){ bx(head,.11,.1,.01,0xffe040,s*.1,.04,.185,1); bx(head,.05,.06,.01,0x111111,s*.1,.04,.19); bx(head,.07,.16,.07,o.c2,s*.15,.24,0); }
    bx(head,.16,.05,.01,0x1a1a1a,0,-.1,.185); bx(head,.06,.06,.12,o.c,0,-.02,.22);
    const wings=[]; if(o.wing) for(const s of [1,-1]){ const w=grp(g,s*.08,.62,-.13); w.rotation.y=s*.4; bx(w,.4,.3,.02,o.wing,s*.2,0,0); wings.push(w); }
    return {g,legs,head,arms,wings}; },
  eye(o){ const g=new THREE.Group(); const head=grp(g,0,.45,0); bx(head,.56,.56,.56,0xf8f8f4,0,0,0); bx(head,.32,.32,.02,o.c,0,0,.285); bx(head,.14,.14,.02,0x111111,0,0,.3); bx(head,.06,.06,.01,0xffffff,.06,.06,.312,1);
    for(let i=0;i<3;i++) bx(head,.04,.04,.01,0xd04040,-.2+i*.15,.18-i*.12,.282);
    const wings=[]; for(const s of [1,-1]){ const w=grp(g,s*.28,.5,0); bx(w,.45,.03,.28,o.c2,s*.22,0,0); wings.push(w); } const tent=[]; for(let i=0;i<3;i++){ const t=grp(g,-.12+i*.12,.18,0); bx(t,.05,.3,.05,o.c2,0,-.15,0); tent.push(t); }
    return {g,legs:[],head,wings,tent}; },
  mimic(o){ const g=new THREE.Group(); bx(g,.8,.45,.6,o.c,0,.24,0); bx(g,.82,.06,.62,0x5a3a1a,0,.1,0); const head=grp(g,0,.46,-.3); const lid=grp(head,0,0,.3); bx(lid,.8,.2,.6,o.c,0,.1,0); bx(lid,.14,.12,.02,o.c2,0,.02,.31,1);
    for(let i=0;i<5;i++){ bx(lid,.06,.08,.04,0xffffff,-.3+i*.15,-.03,.25); bx(g,.06,.08,.04,0xffffff,-.3+i*.15,.5,.27); } bx(g,.3,.05,.3,0xd84a5a,0,.47,.05);
    for(const s of [1,-1]) bx(lid,.1,.08,.01,0xffe040,s*.22,.13,.31,1); return {g,legs:[],head,lid,mimic:1}; },
  plant(o){ const g=new THREE.Group(); bx(g,.14,.85,.14,o.c2,0,.42,0); for(const s of [1,-1]) bx(g,.4,.04,.18,o.c2,s*.25,.3,0);
    const head=grp(g,0,1.05,.05); bx(head,.55,.45,.45,o.c,0,0,0); for(const [a,b] of [[.3,0],[-.3,0],[0,.3]]) bx(head,.3,.3,.1,0xffe0e8,a,b,-.1); bx(head,.4,.12,.02,0x2a0a10,0,-.05,.23);
    for(let i=0;i<4;i++) bx(head,.05,.07,.02,0xffffff,-.15+i*.1,.02,.235); for(const s of [1,-1]) bx(head,.08,.08,.01,0xffe040,s*.14,.14,.226,1); return {g,legs:[],head,plantM:1}; },
  treant(o){ const g=new THREE.Group(); const legs=[leg(g,.26,.8,o.c,.17,.8,0),leg(g,.26,.8,o.c,-.17,.8,0)]; bx(g,.7,1.1,.5,o.c,0,1.35,0);
    for(const s of [1,-1]){ bx(g,.1,.12,.01,0xffe040,s*.14,1.55,.255,1); } bx(g,.3,.08,.01,0x2a1a0a,0,1.3,.255);
    const arms=[]; for(const s of [1,-1]){ const a=grp(g,s*.45,1.7,0); bx(a,.18,.9,.18,o.c,0,-.4,0); bx(a,.3,.3,.3,o.c2,0,-.85,0); arms.push(a); }
    const head=grp(g,0,2.1,0); bx(head,1.2,.7,1,o.c2,0,.1,0); bx(head,.8,.4,.7,o.c2,0,.55,0); return {g,legs,head,arms}; },
  snowman(){ const g=new THREE.Group(); bx(g,.7,.6,.7,0xf8fbff,0,.3,0); bx(g,.55,.5,.55,0xf8fbff,0,.85,0); const head=grp(g,0,1.35,0); bx(head,.45,.45,.45,0xf8fbff,0,0,0);
    bx(head,.07,.07,.01,0x1a1a1a,.1,.06,.23); bx(head,.07,.07,.01,0x1a1a1a,-.1,.06,.23); bx(head,.07,.07,.2,0xf08a1a,0,-.03,.32); bx(head,.5,.08,.5,0xc82a2a,0,-.2,0); bx(head,.4,.25,.4,0x1a1a1a,0,.3,0);
    const arms=[]; for(const s of [1,-1]){ const a=grp(g,s*.28,1,0); a.rotation.z=s*-1; bx(a,.05,.5,.05,0x6a4a2a,0,-.25,0); arms.push(a); } return {g,legs:[],head,arms}; },
};
function buildModel(spec){ const r=BUILD[spec.m](spec); if(spec.sc){ r.g.scale.setScalar(spec.sc); } return r; }

/* ================= 생물 ================= */
const mobs=[];
let bossMob=null;
function spawnMob(type,x,y,z,opt){ const d=MOBS[type]; if(!d) return null; const m=buildModel(d.m); opt=opt||{};
  const o=Object.assign({type,d,pos:new V(x,y,z),vel:new V(),kb:new V(),w:d.w,h:d.h,hp:d.hp,maxhp:d.hp,yaw:Math.random()*6.28,ty:0,t:Math.random()*10,wt:0,wd:null,flee:0,angry:false,atk:0,hurt:0,onGround:false,burn:-1,fuse:-1,slow:0,size:1},m,opt);
  if(opt.size&&opt.size!==1){ o.g.scale.multiplyScalar(opt.size); o.w*=opt.size; o.h*=opt.size; o.hp=o.maxhp=Math.max(2,Math.round(d.hp*opt.size)); }
  if(d.fly) o.hover=1.5+Math.random()*2.5;
  o.ty=o.yaw; scene.add(o.g); mobs.push(o); hpBar(o); return o; }
function removeMob(o){ scene.remove(o.g); const i=mobs.indexOf(o); if(i>=0) mobs.splice(i,1); if(o===bossMob){ bossMob=null; } }
function setFlash(o,on){ o.g.traverse(c=>{ if(c.isMesh&&c.userData.m) c.material=on?redMat:c.userData.m; }); }
// 머리 위 체력 막대
const barBg=new THREE.MeshBasicMaterial({color:0x222222,depthTest:false}), barFg=new THREE.MeshBasicMaterial({color:0xff4040,depthTest:false});
function hpBar(o){ if(o.d.k==='insect'||o.d.k==='boss') return; const g=new THREE.Group(); const bg=new THREE.Mesh(new THREE.PlaneGeometry(.8,.1),barBg), fg=new THREE.Mesh(new THREE.PlaneGeometry(.76,.06),barFg); fg.position.z=.001; g.add(bg,fg); g.visible=false; g.renderOrder=5; bg.renderOrder=5; fg.renderOrder=6; scene.add(g); o.bar=g; o.barFg=fg; }
function updateBar(o){ if(!o.bar) return; const show=o.hp<o.maxhp&&!o.d.ai.startsWith('friend'); o.bar.visible=show; if(!show) return; o.bar.position.set(o.pos.x,o.pos.y+o.h+.35,o.pos.z); o.bar.quaternion.copy(camera.quaternion); const f=Math.max(0,o.hp/o.maxhp); o.barFg.scale.x=f; o.barFg.position.x=-(1-f)*.38; }
function dropBar(o){ if(o.bar){ scene.remove(o.bar); o.bar=null; } }

function playerDist(o){ return Math.hypot(player.pos.x-o.pos.x,player.pos.z-o.pos.z); }
function inWater(o){ return liquidAt(o.pos.x,o.pos.y+.3,o.pos.z)==='water'; }
function animalSnd(o){ if(o.d.snd) sfx(o.d.snd,{pos:o.pos,v:.7,pitch:o.size<1?5:(o.d.k==='boss'?-5:0)}); }

function updateMob(o,dt){
  o.t+=dt; o.atk-=dt; o.slow=Math.max(0,o.slow-dt);
  if(o.hurt>0){ o.hurt-=dt; if(o.hurt<=0) setFlash(o,false); }
  const d=o.d; const dx=player.pos.x-o.pos.x, dz=player.pos.z-o.pos.z, dy=player.pos.y-o.pos.y, dist=Math.hypot(dx,dz)||.01;
  let tx=0,tz=0,sp=0,ty=null;
  const peace=!S.set.zom&&d.k==='monster';
  const hostile=!peace&&!o.pet&&(!d.calm||o.angry||o.minion)&&(d.ai==='melee'||d.ai==='ranged'||d.ai==='bomber'||d.ai==='slime'||d.ai==='boss'||o.angry||(d.bite&&inWater(player)));
  const wet=inWater(o);
  if(Math.random()<dt*.04&&dist<20&&d.snd&&d.k!=='boss') animalSnd(o);
  // --- 친구(펫) ---
  if(o.pet){ let tgt=null; if(d.fights){ let bd=10; for(const m of mobs){ if(m.d.k==='monster'||m.d.k==='boss'){ const q=m.pos.distanceTo(o.pos); if(q<bd){ bd=q; tgt=m; } } } }
    if(tgt){ const ex=tgt.pos.x-o.pos.x, ez=tgt.pos.z-o.pos.z, l=Math.hypot(ex,ez)||1; tx=ex/l; tz=ez/l; sp=d.sp*1.5; if(l<1.6&&o.atk<=0){ o.atk=.9; damageMob(tgt,4,o,false); } }
    else if(dist>3.5){ tx=dx/dist; tz=dz/dist; sp=Math.min(5,d.sp*1.8); }
    if(dist>22){ o.pos.set(player.pos.x+1,player.pos.y+.5,player.pos.z+1); o.vel.set(0,0,0); }
  }
  // --- 보스 ---
  else if(d.ai==='boss'){ bossAI(o,dt,dist,dx,dz); return; }
  else if(hostile&&dist<(o.angry?18:14)&&alive){
    tx=dx/dist; tz=dz/dist; sp=o.angry?Math.max(d.sp,2.8):d.sp; if(d.sp===0) sp=0;
    if(d.ai==='ranged'){ if(dist<6){ tx=-tx; tz=-tz; sp=d.sp*.7; } else if(dist<12) sp=0; if(dist<15&&o.atk<=0&&canSee(o)){ o.atk=2.8+Math.random()*1.2; shootAt(o,d.proj,d.dmg); } }
    if(d.ai==='bomber'){ if(dist<2.2&&o.fuse<0){ o.fuse=1.9; sfx('fuse',{pos:o.pos}); } }
    if(d.ai==='slime'){ sp=o.onGround?0:d.sp*1.4; if(o.onGround&&o.atk<=0){ o.vel.y=6.5*Math.min(1,o.size+.3); o.atk=.9; sfx('slime',{pos:o.pos,v:.6,pitch:o.size<1?5:0}); } }
    if(d.ai!=='ranged'&&dist<o.w+.85&&Math.abs(dy)<1.7&&o.atk<=0&&d.ai!=='bomber'){ o.atk=1.5; hurtPlayer(d.dmg||1,o); }
    if(d.fly){ ty=player.pos.y+1; }
  } else if(o.flee>0){ o.flee-=dt; tx=-dx/dist; tz=-dz/dist; sp=d.sp*2.3; }
  else if(d.ai==='bug'&&dist<3){ tx=-dx/dist; tz=-dz/dist; sp=d.sp*1.6; }
  else { o.wt-=dt; if(o.wt<=0){ o.wt=2+Math.random()*4; if(Math.random()<.35) o.wd=null; else { const a=Math.random()*6.283; o.wd=[Math.sin(a),Math.cos(a)]; } }
    if(o.wd){ tx=o.wd[0]; tz=o.wd[1]; sp=d.sp; } }
  // 폭탄 심지
  if(o.fuse>=0){ o.fuse-=dt; sp*=.3; const s=1+Math.sin(o.t*30)*.08*(1.4-o.fuse); o.g.scale.setScalar((d.m.sc||1)*s); if(Math.floor(o.t*10)%2) setFlash(o,true); else if(o.hurt<=0) setFlash(o,false);
    if(o.fuse<0){ explode(o.pos.x,o.pos.y+.6,o.pos.z,3.2,d.dmg); removeMob(o); dropBar(o); return; } }
  if(o.slow>0) sp*=.45;
  // 물고기
  if(d.ai==='swim'){ if(wet){ if(o.wt<=0||!o.sw){ o.sw=new V(Math.random()-.5,(Math.random()-.5)*.5,Math.random()-.5).normalize(); o.wt=2+Math.random()*3; }
      if(d.bite&&inWater(player)&&dist<10){ o.sw.set(dx,dy+.5,dz).normalize(); if(dist<1.2&&o.atk<=0){ o.atk=1.2; hurtPlayer(d.dmg,o); } }
      const nx=o.pos.x+o.sw.x*.6, ny=o.pos.y+o.sw.y*.6+.2, nz=o.pos.z+o.sw.z*.6; if(liquidAt(nx,ny,nz)!=='water') { o.sw.multiplyScalar(-1); o.sw.y=-Math.abs(o.sw.y)*.5; }
      o.vel.set(o.sw.x*d.sp+o.kb.x,o.sw.y*d.sp,o.sw.z*d.sp+o.kb.z); o.pos.addScaledVector(o.vel,dt); o.wt-=dt; o.yaw=Math.atan2(o.sw.x,o.sw.z);
      if(o.tail) o.tail.rotation.y=Math.sin(o.t*10)*.5; if(o.tent) o.tent.forEach((t,i)=>t.rotation.x=Math.sin(o.t*4+i)*.4); }
    else { o.vel.y-=20*dt; moveBody(o,dt,true); if(o.onGround&&Math.random()<dt*4) o.vel.y=3; }
    o.kb.multiplyScalar(Math.max(0,1-dt*6)); o.g.position.copy(o.pos); o.g.rotation.y=o.yaw; updateBar(o); return; }
  o.vel.x=tx*sp+o.kb.x; o.vel.z=tz*sp+o.kb.z; o.kb.multiplyScalar(Math.max(0,1-dt*7));
  // 날기
  if(d.fly){ const gy=groundBelow(o.pos.x,o.pos.y+.5,o.pos.z); const target=ty!=null?ty:gy+(o.hover||2)+Math.sin(o.t*1.3)*.4; o.vel.y=(target-o.pos.y)*2;
    if(d.ai==='bug'&&!o.wd&&sp===0){ o.vel.x=Math.sin(o.t*.9+o.yaw)*.4; o.vel.z=Math.cos(o.t*.7)*.4; } }
  else { o.vel.y-=(wet?5:24)*dt; if(wet) o.vel.y=Math.min(Math.max(o.vel.y,-1.5),1.6)+dt*8; if(d.flut) o.vel.y=Math.max(o.vel.y,-2.5); if(d.climb&&o.blocked&&sp>0) o.vel.y=3.5; }
  o.vel.y=Math.max(o.vel.y,-20);
  moveBody(o,dt,true);
  if(liquidAt(o.pos.x,o.pos.y+.2,o.pos.z)==='lava'&&!['salamander','strider','magmaslime','firespirit','hellhound','phoenix','firedragon'].includes(o.type)){ o.vel.y=5; if(Math.random()<dt*2) damageMob(o,2,null,false); }
  if(!d.fly&&sp>0&&o.onGround&&(o.blocked||(d.hop&&Math.random()<dt*3))){ o.vel.y=d.hop&&!o.blocked?5:7.6; if(o.blocked&&!hostile&&o.flee<=0&&Math.random()<.3) o.wt=0; }
  if(sp>0) o.ty=Math.atan2(tx,tz);
  let dyaw=o.ty-o.yaw; while(dyaw>Math.PI) dyaw-=6.283; while(dyaw<-Math.PI) dyaw+=6.283; o.yaw+=dyaw*Math.min(1,dt*8);
  animate(o,sp,dt);
  o.g.position.copy(o.pos); o.g.rotation.y=o.yaw; updateBar(o);
  if(o.pos.y<-8){ removeMob(o); dropBar(o); return; }
  if(d.undead&&isDay()&&o.burn<0&&!o.pet&&colTop[Math.floor(o.pos.x)+Math.floor(o.pos.z)*W]<=o.pos.y+1) o.burn=Math.random()*8;
  if(o.burn>=0){ o.burn-=dt; if(Math.random()<dt*6) burst(o.pos.x,o.pos.y+o.h,o.pos.z,0x666666,1,1); if(o.burn<0){ burst(o.pos.x,o.pos.y+1,o.pos.z,0x888888,12,2); sfx('fire',{pos:o.pos,v:.5}); removeMob(o); dropBar(o); } }
}
function animate(o,sp,dt){ const sw=sp>0?Math.sin(o.t*(o.d.hop?6:9))*.6:0;
  if(o.spider){ o.legs.forEach((l,i)=>l.rotation.x=sp>0?Math.sin(o.t*14+i)*.4:0); }
  else if(o.legs.length===4){ o.legs[0].rotation.x=sw; o.legs[3].rotation.x=sw; o.legs[1].rotation.x=-sw; o.legs[2].rotation.x=-sw; }
  else if(o.legs.length===2){ o.legs[0].rotation.x=sw; o.legs[1].rotation.x=-sw; }
  else if(o.legs.length>4) o.legs.forEach((l,i)=>l.rotation.y=sp>0?Math.sin(o.t*14+i)*.3:0);
  if(o.wings&&o.wings.length){ const fast=o.d.fly||o.bug; const f=(fast||!o.onGround||o.flee>0)?Math.sin(o.t*(o.bug?40:(o.dragon?5:22)))*(o.dragon?.5:.7):0; o.wings[0].rotation.z=f; o.wings[1].rotation.z=-f; }
  if(o.waddle) o.g.rotation.z=sp>0?Math.sin(o.t*8)*.12:0;
  if(o.arms&&o.d.m.arms==='fwd'){ const s=Math.sin(o.t*4)*.08; o.arms[0].rotation.x=-1.45+s; o.arms[1].rotation.x=-1.45-s; }
  if(o.tail&&!o.fish) o.tail.rotation.y=Math.sin(o.t*3)*.25;
  if(o.tent) o.tent.forEach((t,i)=>t.rotation.x=Math.sin(o.t*3+i)*.3);
  if(o.segs) o.segs.forEach((s,i)=>s.position.x=Math.sin(o.t*6-i*.8)*.1*(sp>0?1:.3));
  if(o.slime){ const k=o.onGround?1:1.15; o.body.scale.set(1/k,k,1/k); }
  if(o.ghost) o.g.position.y+=Math.sin(o.t*2)*.05;
  if(o.mimic) o.lid.rotation.x=-Math.abs(Math.sin(o.t*(sp>0?8:2)))*(sp>0?.7:.15);
  if(o.plantM){ o.head.rotation.x=Math.sin(o.t*3)*.15; o.head.scale.y=1+Math.abs(Math.sin(o.t*6))*.1; }
}
function groundBelow(x,y,z){ const ix=Math.floor(x),iz=Math.floor(z); for(let yy=Math.min(H-1,Math.floor(y)+2);yy>0;yy--){ const b=get(ix,yy,iz); if(b&&b!==B.WATER) return yy+1; } return 0; }
function canSee(o){ const a=new V(o.pos.x,o.pos.y+o.h*.8,o.pos.z), b=new V(player.pos.x,player.pos.y+1.5,player.pos.z); const dir=b.clone().sub(a); const L=dir.length(); dir.normalize(); const h=rayBlock(a,dir,L); return !h; }

/* 피해 */
function damageMob(o,dmg,src,byPlayer,crit){ if(o.dead) return;
  if(o.d.ai==='friend'||o.d.nohurt){ if(byPlayer){ hearts(o); befriend(o); } return; }
  if(o.pet) return;
  o.hp-=dmg; o.hurt=.22; setFlash(o,true);
  const sx=src?src.pos.x:player.pos.x, sz=src?src.pos.z:player.pos.z; const dx=o.pos.x-sx, dz=o.pos.z-sz, l=Math.hypot(dx,dz)||1;
  const kb=(byPlayer&&byPlayer.kb)||6; const res=o.d.k==='boss'?.15:1; o.kb.set(dx/l*kb*res,0,dz/l*kb*res); if(!o.d.fly&&o.d.k!=='boss') o.vel.y=4.2;
  if(o.d.ai==='passive'||o.d.ai==='bug') o.flee=4; if(o.d.ai==='neutral'||o.d.calm) o.angry=true;
  if(byPlayer) floatText(o.pos.x,o.pos.y+o.h+.2,o.pos.z,(crit?'💥':'')+'-'+dmg,crit?'#ffe14a':'#ffffff');
  if(o.hp<=0) killMob(o,!!byPlayer);
}
function befriend(o){ const r=S.dex[o.type]||(S.dex[o.type]={n:0}); if(!o.friended){ o.friended=true; r.n++; stat('kill',o.type); stat('kind',o.d.k); if(r.n===1) newDex(o.type); else toast(`💕 ${o.d.e} ${o.d.n}와(과) 놀았어요`); sfx('pet'); gainXP(o.d.xp); saveDirty=true; } }
function hearts(o){ for(let i=0;i<4;i++) floatText(o.pos.x+(Math.random()-.5),o.pos.y+o.h+.2+Math.random()*.4,o.pos.z+(Math.random()-.5),'💗',''); }
function killMob(o,byPlayer){ if(o.dead) return; o.dead=true;
  burst(o.pos.x,o.pos.y+o.h/2,o.pos.z,0xffffff,14,3); burst(o.pos.x,o.pos.y+o.h/2,o.pos.z,0xbbbbbb,8,2); sfx(o.d.k==='insect'?'catch':'brk_soft',{pos:o.pos});
  if(o.d.k==='boss') bossDefeated(o);
  (o.d.drop||[]).forEach(([it,mn,mx,ch])=>{ if(ch!=null&&Math.random()>ch) return; const n=mn+Math.floor(Math.random()*(mx-mn+1)); for(let i=0;i<n;i++) spawnDrop(it,o.pos.x,o.pos.y+.4,o.pos.z); });
  if(byPlayer){ gainXP(Math.max(1,Math.round(o.d.xp*(o.size||1)))); xpOrbs(o.pos,Math.min(8,1+o.d.xp/4|0)); if(!o.d.nodex){ const r=S.dex[o.type]||(S.dex[o.type]={n:0}); r.n++; if(r.n===1) newDex(o.type); } stat('kill',o.type); stat('kind',o.d.k); }
  if(o.d.ai==='slime'&&o.size>1){ for(let i=0;i<2;i++) spawnMob(o.type,o.pos.x+(Math.random()-.5),o.pos.y+.3,o.pos.z+(Math.random()-.5),{size:.85,angry:true}); }
  removeMob(o); dropBar(o); saveDirty=true; }
function explode(x,y,z,r,dmg){ sfx('explode',{pos:new V(x,y,z)}); for(let i=0;i<3;i++) burst(x,y,z,[0xffa020,0x555555,0xffe060][i],14,6);
  const d=Math.hypot(player.pos.x-x,player.pos.y+.8-y,player.pos.z-z); if(d<r+1) hurtPlayer(Math.round(dmg*(1-d/(r+1.5))),{pos:new V(x,y,z)});
  for(const m of mobs) if(m.d.k!=='boss'&&!m.pet&&m.pos.distanceTo(new V(x,y,z))<r) damageMob(m,6,{pos:new V(x,y,z)},false); shake(.4); }

/* ================= 보스 ================= */
function bossAI(o,dt,dist,dx,dz){ const d=o.d; o.atkT=(o.atkT==null?2.5:o.atkT)-dt;
  const rage=o.hp<o.maxhp*.5; const sp=d.sp*(rage?1.25:1)*(o.slow>0?.5:1);
  let tx=dx/dist,tz=dz/dist,moveSp=dist>3?sp:0;
  if(o.mode==='charge'){ o.mt-=dt; moveSp=sp*3; tx=o.cd[0]; tz=o.cd[1]; if(dist<o.w+1.4&&o.atk<=0){ o.atk=.8; hurtPlayer(d.dmg+2,o); } if(o.mt<=0||o.blocked) o.mode=null; }
  else if(o.mode==='slam'){ o.mt-=dt; moveSp=0; if(o.mt<=0){ o.mode=null; slamWave(o); } }
  else if(o.mode==='dive'){ o.mt-=dt; tx=dx/dist; tz=dz/dist; moveSp=sp*2.4; if(dist<o.w+1.6&&o.atk<=0){ o.atk=1; hurtPlayer(d.dmg,o); o.mode=null; } if(o.mt<=0) o.mode=null; }
  if(o.atkT<=0&&!o.mode&&alive){ o.atkT=(rage?2.6:3.8)+Math.random(); const list=d.atk; const a=list[o.ai_i=(o.ai_i==null?0:o.ai_i+1)%list.length]; const [kind,arg]=a.split(':');
    if(kind==='slam'){ o.mode='slam'; o.mt=.6; o.vel.y=d.fly?0:9; sfx('swing_heavy',{pos:o.pos}); }
    else if(kind==='charge'){ o.mode='charge'; o.mt=1.3; o.cd=[tx,tz]; sfx('roar',{pos:o.pos,v:.7}); }
    else if(kind==='dive'){ o.mode='dive'; o.mt=2.2; sfx('swing_heavy',{pos:o.pos}); }
    else if(kind==='summon'){ const n=mobs.filter(m=>m.minion).length; if(n<6) for(let i=0;i<(rage?3:2);i++){ const a2=Math.random()*6.283; const mm=spawnMob(arg,o.pos.x+Math.cos(a2)*3,o.pos.y+1,o.pos.z+Math.sin(a2)*3,{minion:true,angry:true}); if(mm) burst(mm.pos.x,mm.pos.y+1,mm.pos.z,0x8a2ae0,10,3); } sfx('portal',{pos:o.pos,v:.8}); }
    else if(kind==='teleport'){ burst(o.pos.x,o.pos.y+1,o.pos.z,0x2a1a3a,20,4); const nx=player.pos.x+Math.sin(yaw)*4, nz=player.pos.z+Math.cos(yaw)*4; const gy=groundBelow(nx,player.pos.y+3,nz); if(!hits(nx,gy,nz,o.w,o.h,true)) o.pos.set(nx,d.fly?gy+5:gy,nz); burst(o.pos.x,o.pos.y+1,o.pos.z,0x8a2ae0,20,4); sfx('portal',{pos:o.pos}); }
    else if(kind==='shoot'){ const many=arg.endsWith('3'); const t=arg.replace('3',''); const n=many?(rage?5:3):1; for(let i=0;i<n;i++) shootAt(o,t,d.dmg-2,(i-(n-1)/2)*.22); sfx(t==='fireball'?'fire':'zap',{pos:o.pos}); }
    if(!o.roared||Math.random()<.2){ o.roared=true; sfx('roar',{pos:o.pos,v:.8}); } }
  o.vel.x=tx*moveSp+o.kb.x; o.vel.z=tz*moveSp+o.kb.z; o.kb.multiplyScalar(Math.max(0,1-dt*7));
  if(d.fly){ const gy=groundBelow(o.pos.x,o.pos.y,o.pos.z); const target=o.mode==='dive'?player.pos.y+.5:Math.max(gy+4,player.pos.y+5)+Math.sin(o.t)*.8; o.vel.y=(target-o.pos.y)*1.8;
    if(o.mode!=='dive'&&dist<8){ o.vel.x=-tz*sp+tx*-.5; o.vel.z=tx*sp+tz*-.5; } }
  else { o.vel.y-=24*dt; if(d.swimOk&&inWater(o)) o.vel.y=Math.max(o.vel.y,(player.pos.y-o.pos.y)*1.5); if(d.climb&&o.blocked) o.vel.y=4; }
  o.vel.y=Math.max(o.vel.y,-20); const wasAir=!o.onGround; moveBody(o,dt,true);
  if(o.blocked&&o.onGround&&!d.fly) o.vel.y=9;
  if(dist<o.w+1.2&&o.atk<=0&&Math.abs(player.pos.y-o.pos.y)<o.h){ o.atk=1.7; hurtPlayer(d.dmg,o); }
  o.ty=Math.atan2(dx,dz); let dyaw=o.ty-o.yaw; while(dyaw>Math.PI) dyaw-=6.283; while(dyaw<-Math.PI) dyaw+=6.283; o.yaw+=dyaw*Math.min(1,dt*5);
  animate(o,moveSp,dt); o.g.position.copy(o.pos); o.g.rotation.y=o.yaw;
  if(o.pos.y<-8||o.pos.distanceTo(player.pos)>90){ removeMob(o); bossBarHide(); toast('보스가 제단으로 돌아갔어요. 다시 도전해요!'); }
  bossBarSet(o); }
function slamWave(o){ shake(.6); sfx('explode',{pos:o.pos,v:.8}); for(let a=0;a<20;a++){ const ang=a/20*6.283; burst(o.pos.x+Math.cos(ang)*3,o.pos.y+.3,o.pos.z+Math.sin(ang)*3,0x8a7a6a,2,3); }
  const d=Math.hypot(player.pos.x-o.pos.x,player.pos.z-o.pos.z); if(d<6&&player.onGround) hurtPlayer(o.d.dmg,o); }
function summonBoss(altar){ const M=MAPS[S.map]; if(bossMob){ toast('보스가 이미 나타났어요!'); return; }
  const id=M.boss; const d=MOBS[id]; const a=altar; const o=spawnMob(id,a[0]+(Math.random()<.5?4:-4),a[1]+(d.fly?4:.5),a[2]+4,{boss:1}); if(!o) return;
  bossMob=o; for(let i=0;i<40;i++) burst(o.pos.x,o.pos.y+2,o.pos.z,0x8a2ae0,1,8); sfx('roar'); shake(.8); musicSet('boss'); bossBarShow(o);
  toast(`⚠️ ${d.e} ${d.n} 등장!`); }
function bossDefeated(o){ bossBarHide(); sfx('boss_die'); shake(1); for(let i=0;i<4;i++) setTimeout(()=>burst(o.pos.x,o.pos.y+2,o.pos.z,[0xffe14a,0xff40ff,0xffffff,0x40e0ff][i],25,7),i*250);
  const first=!S.bosses.includes(o.type); if(first) S.bosses.push(o.type); stat('boss',o.type);
  setTimeout(()=>onBossWin(o.type,first),1200); musicSet(''); }

/* ================= 발사체 ================= */
const projs=[];
const PROJ={
  arrow:{c:0x8a5a2b,s:[.06,.06,.5],sp:24,g:9,snd:'bow_shoot'}, icearrow:{c:0x8fe3ff,s:[.06,.06,.5],sp:22,g:9,slow:2.5,snd:'bow_shoot'},
  snowball:{c:0xffffff,s:[.25,.25,.25],sp:16,g:10,snd:'swing'}, fireball:{c:0xff7a1a,s:[.45,.45,.45],sp:14,g:0,glow:1,fire:1,snd:'fire'},
  spit:{c:0x8ae040,s:[.2,.2,.2],sp:15,g:7,glow:1,slow:1.5,snd:'slime'}, sand:{c:0xe8d090,s:[.4,.4,.4],sp:14,g:2,snd:'swing'},
  web:{c:0xf8f8f8,s:[.5,.5,.1],sp:14,g:2,slow:3,snd:'swing'}, frost:{c:0xa8e8ff,s:[.4,.4,.4],sp:16,g:0,glow:1,slow:2,snd:'ice'},
  boulder:{c:0x7a7a80,s:[.9,.9,.9],sp:13,g:10,snd:'swing_heavy',big:1}, ink:{c:0x1a1a2a,s:[.45,.45,.45],sp:14,g:4,blind:1,snd:'slime'},
  spore:{c:0xe04040,s:[.35,.35,.35],sp:12,g:6,glow:1,snd:'slime'}, shuriken:{c:0xa8a8b8,s:[.35,.05,.35],sp:22,g:0,spin:1,snd:'swing'},
  orb:{c:0xb040ff,s:[.5,.5,.5],sp:13,g:0,glow:1,snd:'zap'},
  bomb:{c:0x1a1a1a,s:[.35,.35,.35],sp:11,g:10,mboom:1,snd:'fuse'}, potion:{c:0x7ae040,s:[.25,.3,.25],sp:12,g:9,glow:1,slow:2.5,snd:'swing'},
  iceball:{c:0x8fe3ff,s:[.3,.3,.3],sp:22,g:0,glow:1,slow:3,snd:'ice'}, pfire:{c:0xff7a1a,s:[.4,.4,.4],sp:22,g:0,glow:1,fire:1,snd:'fire'},
  pstar:{c:0xffe14a,s:[.35,.35,.35],sp:26,g:0,glow:1,pierce:1,snd:'zap'}, pspore:{c:0xe04040,s:[.35,.35,.35],sp:20,g:2,glow:1,boom:1,snd:'slime'},
};
function shootAt(o,type,dmg,spread){ const P=PROJ[type]||PROJ.arrow; const from=new V(o.pos.x,o.pos.y+o.h*.75,o.pos.z); const to=new V(player.pos.x,player.pos.y+1.1,player.pos.z);
  const dir=to.clone().sub(from); const L=dir.length(); dir.normalize(); if(spread){ dir.applyAxisAngle(new V(0,1,0),spread); }
  dir.y+=P.g*L/(P.sp*P.sp)*.5; dir.normalize(); fireProj(type,from,dir,dmg,'mob'); }
function fireProj(type,from,dir,dmg,owner,power){ const P=PROJ[type]||PROJ.arrow; const m=new THREE.Mesh(box1,mat(P.c,P.glow)); m.scale.set(...P.s); m.position.copy(from); scene.add(m);
  projs.push({type,P,m,pos:from.clone(),vel:dir.clone().multiplyScalar(P.sp*(power||1)),dmg,owner,life:4,hit:new Set()}); if(owner==='player'||Math.random()<.7) sfx(P.snd,{pos:from,v:.7}); }
function updateProjs(dt){ for(let i=projs.length-1;i>=0;i--){ const p=projs[i]; p.life-=dt; p.vel.y-=p.P.g*dt; p.pos.addScaledVector(p.vel,dt); p.m.position.copy(p.pos);
    if(p.P.spin) p.m.rotation.y+=dt*20; else p.m.lookAt(p.pos.clone().add(p.vel));
    if(p.P.glow&&Math.random()<dt*20) burst(p.pos.x,p.pos.y,p.pos.z,p.P.c,1,.5);
    let done=p.life<=0;
    if(!done&&solidFor(Math.floor(p.pos.x),Math.floor(p.pos.y),Math.floor(p.pos.z),false)){ done=true; sfx('arrow_hit',{pos:p.pos,v:.6}); if(p.P.boom) explodeP(p); if(p.P.mboom) explode(p.pos.x,p.pos.y,p.pos.z,2.2,p.dmg); burst(p.pos.x,p.pos.y,p.pos.z,p.P.c,5,2); }
    if(!done&&p.owner==='mob'){ const q=p.pos; if(q.x>player.pos.x-.45&&q.x<player.pos.x+.45&&q.z>player.pos.z-.45&&q.z<player.pos.z+.45&&q.y>player.pos.y&&q.y<player.pos.y+1.85){ done=true;
        if(p.P.mboom){ explode(p.pos.x,p.pos.y,p.pos.z,2.2,p.dmg); } else if(blocking()){ sfx('shield'); toast('🛡️ 막았다!'); } else { hurtPlayer(p.dmg,{pos:p.pos.clone().sub(p.vel)}); if(p.P.slow) playerSlow=p.P.slow; if(p.P.blind) blindT=2; if(p.P.fire) burnT=2; } } }
    if(!done&&p.owner==='player'){ for(const m of mobs){ if(p.hit.has(m)||m.pet) continue; if(p.pos.x>m.pos.x-m.w-.15&&p.pos.x<m.pos.x+m.w+.15&&p.pos.z>m.pos.z-m.w-.15&&p.pos.z<m.pos.z+m.w+.15&&p.pos.y>m.pos.y&&p.pos.y<m.pos.y+m.h){
          p.hit.add(m); damageMob(m,p.dmg,{pos:p.pos.clone().sub(p.vel)},{kb:4}); sfx('hit',{pos:p.pos}); if(p.P.slow) m.slow=p.P.slow; if(p.P.fire) m.burnHit=2; if(p.P.boom) explodeP(p); if(!p.P.pierce){ done=true; break; } } } }
    if(done){ scene.remove(p.m); projs.splice(i,1); } } }
function explodeP(p){ for(const m of mobs) if(!m.pet&&m.pos.distanceTo(p.pos)<3) damageMob(m,p.dmg,{pos:p.pos},{kb:5}); burst(p.pos.x,p.pos.y,p.pos.z,0xe04040,14,4); sfx('explode',{pos:p.pos,v:.5}); }

/* ================= 마을 사람 ================= */
const npcs=[];
function textSprite(txt,bg,fg,scale){ const c=document.createElement('canvas'); c.width=256; c.height=64; const x=c.getContext('2d'); x.font='bold 34px sans-serif'; x.textAlign='center'; x.textBaseline='middle';
  if(bg){ const w=Math.min(250,x.measureText(txt).width+28); x.fillStyle=bg; x.beginPath(); x.roundRect?x.roundRect(128-w/2,6,w,52,18):x.rect(128-w/2,6,w,52); x.fill(); }
  x.fillStyle=fg||'#fff'; x.fillText(txt,128,34); const t=new THREE.CanvasTexture(c); const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthTest:false})); s.scale.set(2*(scale||1),.5*(scale||1),1); s.renderOrder=9; return s; }
const markMats={};
function markSprite(ch){ if(!markMats[ch]){ const c=document.createElement('canvas'); c.width=c.height=64; const x=c.getContext('2d'); x.fillStyle=ch==='?'?'#5ad85a':'#ffd23a'; x.beginPath(); x.arc(32,32,28,0,6.3); x.fill(); x.lineWidth=5; x.strokeStyle='#0008'; x.stroke(); x.fillStyle=ch==='?'?'#0a3a0a':'#5a3a00'; x.font='bold 44px sans-serif'; x.textAlign='center'; x.textBaseline='middle'; x.fillText(ch,32,35); markMats[ch]=new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthTest:false}); }
  const s=new THREE.Sprite(markMats[ch]); s.scale.set(.55,.55,1); s.renderOrder=9; return s; }
function spawnNPC(id,p){ const n=NPCS[id]; const m=BUILD.hum({skin:n.skin,shirt:n.shirt,pants:n.pants,arms:'down',ex:[]});
  const h=m.head; if(n.hat) { bx(h,.56,.12,.56,n.hat,0,.27,0); bx(h,.4,.2,.4,n.hat,0,.38,0); } if(n.beard) bx(h,.4,.22,.06,0xf0f0f0,0,-.2,.26); if(n.glasses){ bx(h,.4,.04,.01,0x1a1a1a,0,.05,.262); } if(n.apron) bx(m.g,.46,.6,.02,n.apron,0,1.0,.14);
  bx(h,.13,.11,.01,0xffffff,.12,.04,.258); bx(h,.13,.11,.01,0xffffff,-.12,.04,.258); bx(h,.06,.08,.01,0x2a1a10,.1,.03,.264); bx(h,.06,.08,.01,0x2a1a10,-.1,.03,.264); bx(h,.2,.05,.01,0xc86a5a,0,-.12,.258);
  const tag=textSprite(n.n,'rgba(0,0,0,.55)','#fff',.62); tag.position.y=2.2; m.g.add(tag); const mark=markSprite('!'); mark.position.y=2.75; m.g.add(mark);
  const o=Object.assign({id,n,pos:new V(p[0],p[1],p[2]),home:new V(p[0],p[1],p[2]),vel:new V(),w:.3,h:1.9,yaw:0,t:Math.random()*5,wt:0,wd:null,mark,npc:1},m); scene.add(o.g); npcs.push(o); return o; }
function updateNPC(o,dt){ o.t+=dt; const dx=player.pos.x-o.pos.x, dz=player.pos.z-o.pos.z, dist=Math.hypot(dx,dz); let tx=0,tz=0,sp=0;
  if(dist<4){ o.yaw=Math.atan2(dx,dz); } else { o.wt-=dt; if(o.wt<=0){ o.wt=3+Math.random()*4; if(Math.random()<.5) o.wd=null; else { const a=Math.random()*6.283; o.wd=[Math.sin(a),Math.cos(a)]; } }
    if(o.wd){ const hx=o.pos.x+o.wd[0]-o.home.x, hz=o.pos.z+o.wd[1]-o.home.z; if(Math.hypot(hx,hz)>4){ o.wd=[-o.wd[0],-o.wd[1]]; } tx=o.wd[0]; tz=o.wd[1]; sp=.9; o.yaw=Math.atan2(tx,tz); } }
  o.vel.x=tx*sp; o.vel.z=tz*sp; o.vel.y-=24*dt; moveBody(o,dt,true); if(o.blocked&&o.onGround) o.vel.y=7.6;
  const sw=sp>0?Math.sin(o.t*8)*.5:0; o.legs[0].rotation.x=sw; o.legs[1].rotation.x=-sw; o.arms[0].rotation.x=-sw*.6; o.arms[1].rotation.x=sw*.6;
  const st=npcState(o.id); o.mark.visible=!!st; if(st){ if(o.mark.userData.st!==st){ o.mark.userData.st=st; o.mark.material=markSprite(st==='done'?'?':'!').material; } o.mark.position.y=2.75+Math.sin(o.t*3)*.08; }
  o.g.children.forEach(c=>{ if(c.isSprite&&c!==o.mark) c.visible=dist>1.6&&dist<16; });
  if(o.pos.y<-5) o.pos.copy(o.home);
  o.g.position.copy(o.pos); o.g.rotation.y=o.yaw; }

/* ================= 도감 그림 (진짜 모양을 찍어서) ================= */
let thumbR=null, thumbScene=null, thumbCam=null; const thumbCache={};
function thumb(type,silhouette){ const key=type+(silhouette?'_s':''); if(thumbCache[key]) return thumbCache[key];
  try{ if(!thumbR){ thumbR=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true}); thumbR.setSize(128,128); thumbScene=new THREE.Scene(); thumbScene.add(new THREE.AmbientLight(0xffffff,.75)); const dl=new THREE.DirectionalLight(0xffffff,.6); dl.position.set(1,2,2); thumbScene.add(dl); thumbCam=new THREE.PerspectiveCamera(30,1,.1,100); }
    const d=MOBS[type]; const m=buildModel(d.m); const g=m.g; if(silhouette) g.traverse(c=>{ if(c.isMesh) c.material=new THREE.MeshBasicMaterial({color:0x10131a}); });
    thumbScene.add(g); g.rotation.y=.7; const bb=new THREE.Box3().setFromObject(g); const c=bb.getCenter(new V()), sz=bb.getSize(new V()); const r=Math.max(sz.x,sz.y,sz.z)*.95+.05;
    thumbCam.position.set(c.x+r*.9,c.y+r*.55,c.z+r*2.2); thumbCam.lookAt(c); thumbR.render(thumbScene,thumbCam); const url=thumbR.domElement.toDataURL(); thumbScene.remove(g);
    return thumbCache[key]=url; }catch(e){ return ''; } }
function bpThumb(bp,style){ const key='bp_'+bp.id+'_'+style; if(thumbCache[key]) return thumbCache[key];
  try{ if(!thumbR) thumb('pig'); const cells=bpCells(bp,style,0).filter(c=>c.b); const map=new Map(); cells.forEach(c=>map.set(c.x+','+c.y+','+c.z,c.b)); let mn=[99,99,99],mx=[-99,-99,-99]; cells.forEach(c=>{ mn=[Math.min(mn[0],c.x),Math.min(mn[1],c.y),Math.min(mn[2],c.z)]; mx=[Math.max(mx[0],c.x),Math.max(mx[1],c.y),Math.max(mx[2],c.z)]; });
    const getF=(x,y,z)=>map.get(x+','+y+','+z)||0; const [A,Bt,G]=meshVoxels(getF,mn[0],mx[0]+1,mn[1],mx[1]+1,mn[2],mx[2]+1,null,null); const grp_=new THREE.Group();
    [[A,matOp],[Bt,matTr],[G,matGlow]].forEach(([g,mt])=>{ const geo=geoFrom(g); if(geo) grp_.add(new THREE.Mesh(geo,mt.clone())); }); grp_.traverse(c=>{ if(c.material) c.material.color.setScalar(1); });
    thumbScene.add(grp_); const bb=new THREE.Box3().setFromObject(grp_); const c=bb.getCenter(new V()), sz=bb.getSize(new V()); const r=Math.max(sz.x,sz.y,sz.z);
    thumbCam.position.set(c.x+r*1.1,c.y+r*.9,c.z-r*1.6); thumbCam.lookAt(c); thumbR.render(thumbScene,thumbCam); const url=thumbR.domElement.toDataURL(); thumbScene.remove(grp_); grp_.traverse(c=>{ if(c.geometry) c.geometry.dispose(); });
    return thumbCache[key]=url; }catch(e){ return ''; } }

function furnThumb(key){ const k='furn_'+key; if(thumbCache[k]) return thumbCache[k]; try{ if(!thumbR) thumb('pig'); const r=buildFurnModel(key); r.g.rotation.y=-.6; thumbScene.add(r.g);
  const bb=new THREE.Box3().setFromObject(r.g); const c=bb.getCenter(new V()); thumbCam.position.set(c.x+1.1,c.y+1.0,c.z+1.9); thumbCam.lookAt(c); thumbR.render(thumbScene,thumbCam); const url=thumbR.domElement.toDataURL(); thumbScene.remove(r.g); return thumbCache[k]=url; }catch(e){ return ''; } }
