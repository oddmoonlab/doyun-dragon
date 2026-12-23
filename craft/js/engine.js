'use strict';
/* =========================================================
   도윤 크래프트 — 엔진 (텍스처·세계 만들기·그리기·물리·소리·음악)
   ========================================================= */
const W=128, D=128, H=48, CS=16, NCX=W/CS, NCZ=D/CS;
const world=new Uint8Array(W*H*D);
const colTop=new Int16Array(W*D);
const I=(x,y,z)=>x+z*W+y*W*D;
function get(x,y,z){ if(x<0||z<0||x>=W||z>=D||y<0||y>=H) return 0; return world[I(x,y,z)]; }
function setB(x,y,z,b){ if(x<0||z<0||x>=W||z>=D||y<0||y>=H) return; world[I(x,y,z)]=b; }
function setIfAir(x,y,z,b){ if(get(x,y,z)===0) setB(x,y,z,b); }

/* ================= 텍스처 아틀라스 ================= */
const TS=16, AT=128;
const atlas=document.createElement('canvas'); atlas.width=TS*AT; atlas.height=TS;
const ac=atlas.getContext('2d');
let rs=7; const rr=()=>{ rs=(rs*16807)%2147483647; return (rs-1)/2147483646; };
function rgb(hex,f=1,a=1){ const r=Math.min(255,((hex>>16)&255)*f)|0, g=Math.min(255,((hex>>8)&255)*f)|0, b=Math.min(255,(hex&255)*f)|0; return a<1?`rgba(${r},${g},${b},${a})`:`rgb(${r},${g},${b})`; }
let _ti=0;
function P(x,y,hex,f=1,a=1){ ac.fillStyle=rgb(hex,f,a); ac.fillRect(_ti*TS+x,y,1,1); }
function each(fn){ for(let y=0;y<TS;y++) for(let x=0;x<TS;x++) fn(x,y); }
function noiseT(hex,amt,a=1){ each((x,y)=>P(x,y,hex,1-amt/2+rr()*amt,a)); }
function speck(hex,n,c){ for(let k=0;k<n;k++) P(rr()*16|0,rr()*16|0,c===undefined?hex:c); }
function ring(c1,c2,bark){ each((x,y)=>{ const d=Math.max(Math.abs(x-7.5),Math.abs(y-7.5)); if(d>6.5) P(x,y,bark,.9+rr()*.2); else P(x,y,(Math.floor(d)%2)?c1:c2,.9+rr()*.15); }); }
function bark(hex,stripe=4,dk=.72){ each((x,y)=>P(x,y,hex,((x%stripe===0)?dk:1)*(.85+rr()*.25))); }
function leafT(hex,dark,hole=.12){ each((x,y)=>{ if(rr()<hole) P(x,y,dark); else P(x,y,hex,.7+rr()*.5); }); }
function topEdge(base,top,h0=3){ noiseT(base,.3); for(let x=0;x<16;x++){ const h=h0+(rr()<.5?1:0)+(rr()<.2?1:0); for(let y=0;y<h;y++) P(x,y,top,.85+rr()*.3); } }
function ore(dot){ noiseT(0x8c8c8c,.18); for(let k=0;k<6;k++){ const x=1+rr()*13|0,y=1+rr()*13|0; P(x,y,dot); P(x+1,y,dot,.85); P(x,y+1,dot,.8); if(rr()<.5) P(x+1,y+1,dot,1.1); } }
function edged(hex,hi=1.15,lo=.72){ each((x,y)=>{ let f=.9+rr()*.12; if(x===0||y===0) f=hi; if(x===15||y===15) f=lo; P(x,y,hex,f); }); }
const T={};
const TILE_FNS={
  grassTop:()=>noiseT(0x6dbb3c,.32), dirt:()=>{ noiseT(0x8a5a32,.3); speck(0,12,0x5e3b1f); }, grassSide:()=>topEdge(0x8a5a32,0x6dbb3c),
  stone:()=>{ noiseT(0x8c8c8c,.18); speck(0,16,0x6a6a6a); }, sand:()=>noiseT(0xe6d59c,.14),
  logSide:()=>bark(0x6e4b2a), logTop:()=>ring(0xb98f55,0xa27a45,0x6e4b2a), leaves:()=>leafT(0x4a9a32,0x1f4d14),
  plank:()=>each((x,y)=>{ let f=.9+rr()*.15; if(y%4===3) f=.66; const off=(Math.floor(y/4)%2)*8; if((x+off)%16===0) f=.7; P(x,y,0xb98a52,f); }),
  dplank:()=>each((x,y)=>{ let f=.9+rr()*.15; if(y%4===3) f=.66; const off=(Math.floor(y/4)%2)*8; if((x+off)%16===0) f=.7; P(x,y,0x5a3a22,f); }),
  glass:()=>each((x,y)=>{ const e=x===0||y===0||x===15||y===15; if(e) P(x,y,0xe8f6ff,1,.95); else if((x-y===4||x-y===5)&&x<11) P(x,y,0xffffff,1,.55); else P(x,y,0xbfe6ff,1,.12); }),
  brick:()=>each((x,y)=>{ const row=Math.floor(y/4), off=row%2?4:0; const m=y%4===3||(x+off)%8===7; P(x,y,m?0xcfc6bc:0xa5452f,m?.95+rr()*.1:.85+rr()*.25); }),
  nbrick:()=>each((x,y)=>{ const row=Math.floor(y/4), off=row%2?4:0; const m=y%4===3||(x+off)%8===7; P(x,y,m?0x2a1010:0x5a1a1a,m?1:.85+rr()*.25); }),
  snow:()=>noiseT(0xf4f8ff,.07), snowSide:()=>topEdge(0x8a5a32,0xf4f8ff,4),
  ice:()=>each((x,y)=>{ let f=.94+rr()*.1; if((x+y*2)%11===0) f=1.12; P(x,y,0xb4e0fa,f,.9); }),
  cactusSide:()=>each((x,y)=>{ let c=0x3f8f3a,f=.9+rr()*.15; if(x===0||x===15) f=.7; if(x%5===2) f=.8; if(x%5===2&&y%4===1){c=0xeeeec8;f=1;} P(x,y,c,f); }),
  cactusTop:()=>each((x,y)=>{ const d=Math.max(Math.abs(x-7.5),Math.abs(y-7.5)); P(x,y,0x5aa84a,d>6.5?.75:(d<2?1.12:.95+rr()*.1)); }),
  jlogSide:()=>{ bark(0x5b4a22,3,.75); speck(0,10,0x4a6a20); }, jleaves:()=>leafT(0x36a028,0x14400c,.1),
  water:()=>each((x,y)=>P(x,y,0x3a78e0,.9+rr()*.2,.62)),
  slogSide:()=>bark(0x3f2a16,4,.7), sleaves:()=>leafT(0x2f6040,0x12301c),
  ssSide:()=>each((x,y)=>{ let f=.95+rr()*.08; if(y<3) f=1.05; if(y===3||y===10) f=.82; P(x,y,0xd8c38a,f); }), ssTop:()=>noiseT(0xe2cd94,.08),
  campSide:()=>each((x,y)=>{ if(y>=10) P(x,y,(y===12)?0x4a3018:0x6e4b2a,.85+rr()*.2); else if(rr()<(y/10)*.85+.1) P(x,y,rr()<.5?0xff8a1e:0xffd23a); else P(x,y,0x2a1e14); }),
  campTop:()=>each((x,y)=>P(x,y,[0xff5a1a,0xff9a2a,0xffd23a][rr()*3|0],.9+rr()*.2)),
  cobble:()=>{ noiseT(0x7e7e7e,.35); for(let k=0;k<20;k++){ const x=rr()*16|0,y=rr()*16|0; P(x,y,0x555555); P((x+1)%16,y,0x555555); } },
  mossy:()=>{ noiseT(0x7e7e7e,.35); for(let k=0;k<40;k++) P(rr()*16|0,rr()*16|0,0x4a8a2a,.8+rr()*.4); },
  woolW:()=>noiseT(0xf0f0f0,.12), woolR:()=>noiseT(0xd8392f,.15), woolB:()=>noiseT(0x3651bd,.15), woolY:()=>noiseT(0xf4c430,.15),
  woolG:()=>noiseT(0x4ca63a,.15), woolP:()=>noiseT(0xf08cc0,.15), woolK:()=>noiseT(0x2a2a2e,.2), woolO:()=>noiseT(0xf0802a,.15), woolV:()=>noiseT(0x8a3ac0,.15), woolC:()=>noiseT(0x5ac8f0,.15),
  bedrock:()=>noiseT(0x4a4a4a,.8),
  door:()=>each((x,y)=>{ let c=0xa8783e,f=.9+rr()*.12; if(x===0||x===15||y===0||y===15||y===8) f=.62; if(y>1&&y<7&&x>2&&x<13&&x!==7&&x!==8){c=0xbfe6ff;f=1;} if(x===12&&(y===10||y===11)){c=0x333333;f=1;} P(x,y,c,f); }),
  bedTop:()=>each((x,y)=>{ if(y<5) P(x,y,0xf6f6f6,.92+rr()*.08); else P(x,y,0xc92a2a,.9+rr()*.15); }),
  bedSide:()=>each((x,y)=>{ if(y<7) P(x,y,0xc92a2a,.9+rr()*.15); else if(y<9) P(x,y,0xf6f6f6); else P(x,y,0xb98a52,(x%5===0)?.6:.85+rr()*.1); }),
  melonSide:()=>each((x,y)=>P(x,y,(x%5<2)?0x3a7a1a:0x6aaa2e,.9+rr()*.15)), melonTop:()=>each((x,y)=>{ const d=Math.max(Math.abs(x-7.5),Math.abs(y-7.5)); P(x,y,0x5e9a28,d<2?.75:.95+rr()*.1); }),
  gold:()=>edged(0xf5c518), diamond:()=>each((x,y)=>{ let f=.9+rr()*.12,c=0x6fe8e0; if(x===0||y===0) f=1.15; if(x===15||y===15) f=.72; if(rr()<.07) c=0xffffff; P(x,y,c,f); }),
  pumpkin:()=>each((x,y)=>P(x,y,0xe0861c,(x%4===0)?.75:.92+rr()*.12)),
  pumpkinFace:()=>each((x,y)=>{ let c=0xe0861c,f=(x%4===0)?.75:.92+rr()*.12; const eye=(y>=4&&y<=6)&&((x>=3&&x<=5)||(x>=10&&x<=12)); const mouth=(y>=10&&y<=11&&x>=3&&x<=12)||(y===9&&(x===4||x===7||x===10)); if(eye||mouth){c=0xffe04a;f=1;} P(x,y,c,f); }),
  bookshelf:()=>each((x,y)=>{ if(y<2||y>13||y===7||y===8) P(x,y,0xb98a52,.85+rr()*.1); else { const col=[0xc0392b,0x2e86c1,0x27ae60,0xf1c40f,0x8e44ad][(x>>1)%5]; P(x,y,col,(x%2)?.8:1); } }),
  birchSide:()=>each((x,y)=>{ P(x,y,0xe8e4d8,.9+rr()*.1); if(rr()<.08||((y*3+x)%11===0&&x%5<2)) P(x,y,0x2a2a2a); }), bleaves:()=>leafT(0x7ab84a,0x3a6a1a),
  acaciaSide:()=>bark(0x6a5a4a,3,.8), aleaves:()=>leafT(0x8ab83a,0x4a6a1a,.15),
  cherrySide:()=>bark(0x4a2a2a,4,.75), cleaves:()=>each((x,y)=>{ const r=rr(); P(x,y,r<.12?0xd85a8a:(r<.2?0xfff0f6:0xf8a8c8),.85+rr()*.25); }),
  palmSide:()=>each((x,y)=>P(x,y,0x9a7a4a,(y%4===0)?.7:.9+rr()*.15)), pleaves:()=>leafT(0x4ab83a,0x1a5a1a,.08),
  mstem:()=>noiseT(0xe8e0c8,.1), mred:()=>each((x,y)=>{ P(x,y,0xc82a2a,.9+rr()*.15); if(rr()<.07) P(x,y,0xf8f0e8); }), mbrown:()=>noiseT(0x9a6a4a,.18),
  mycelTop:()=>{ noiseT(0x7a6a7a,.3); speck(0,14,0xb8a8c8); }, mycelSide:()=>topEdge(0x8a5a32,0x7a6a7a),
  coalOre:()=>ore(0x1a1a1a), ironOre:()=>ore(0xd8a888), goldOre:()=>ore(0xf8d830), diaOre:()=>ore(0x5ce6e0), emerOre:()=>ore(0x2ad860),
  lava:()=>each((x,y)=>{ const r=rr(); P(x,y,r<.15?0xffe060:(r<.5?0xff8a1a:0xe0501a),.9+rr()*.15); }),
  nether:()=>{ noiseT(0x7a2a24,.35); speck(0,14,0x4a1010); }, basaltTop:()=>ring(0x4a4a50,0x3a3a40,0x2a2a30), basaltSide:()=>bark(0x4a4a50,3,.7),
  obsidian:()=>{ noiseT(0x1a1028,.4); speck(0,8,0x5a3a8a); }, glowstone:()=>each((x,y)=>P(x,y,rr()<.3?0xfff0a0:0xe8b84a,.9+rr()*.2)),
  endstone:()=>noiseT(0xe8e4b0,.16), starTop:()=>{ noiseT(0x6a4ab8,.3); speck(0,10,0xfff080); }, starSide:()=>topEdge(0xe8e4b0,0x6a4ab8),
  purpur:()=>each((x,y)=>{ const m=(x%8===0)||(y%8===0); P(x,y,0xa87ab8,m?.8:.92+rr()*.1); }),
  lantern:()=>each((x,y)=>{ const e=x<2||x>13||y<2||y>13; P(x,y,e?0x3a3a3a:(rr()<.3?0xfff6c0:0xffc860),e?1:.95+rr()*.1); }),
  altarTop:()=>each((x,y)=>{ const d=Math.hypot(x-7.5,y-7.5); P(x,y,d<3?0xff40ff:(d<5?0x8a2ae0:0x2a1040),.9+rr()*.2); }),
  altarSide:()=>each((x,y)=>{ P(x,y,(y<3||y>12)?0x8a2ae0:0x1a1028,.9+rr()*.2); if((x+y)%5===0&&y>3&&y<12) P(x,y,0xff40ff); }),
  chestTop:()=>each((x,y)=>{ const e=x===0||x===15||y===0||y===15; P(x,y,e?0x5a3a1a:0xa8783e,.9+rr()*.12); }),
  chestFront:()=>each((x,y)=>{ let c=0xa8783e,f=.9+rr()*.12; if(x===0||x===15||y===0||y===15||y===5) c=0x5a3a1a; if(x>=6&&x<=9&&y>=4&&y<=7) c=0xf5c518; P(x,y,c,f); }),
  fence:()=>each((x,y)=>{ const post=x<3||x>12; const rail=(y>=3&&y<=5)||(y>=10&&y<=12); P(x,y,(post||rail)?0xb98a52:0x8a6a3a,(post||rail)?.9+rr()*.15:.55); }),
  hayTop:()=>each((x,y)=>P(x,y,0xd8b840,.85+rr()*.25)), haySide:()=>each((x,y)=>P(x,y,(y===4||y===11)?0x8a6a1a:0xd8b840,.85+rr()*.25)),
  flowerTop:()=>{ noiseT(0x6dbb3c,.32); for(let k=0;k<7;k++){ const x=1+rr()*13|0,y=1+rr()*13|0,c=[0xff4a6a,0xffe04a,0xffffff,0x9a6aff,0xff9a2a][k%5]; P(x,y,c); P(x+1,y,c); P(x,y+1,c); P(x+1,y+1,0xffe060); } },
  coralP:()=>{ noiseT(0xf06aa8,.3); speck(0,10,0xffd0e8); }, coralB:()=>{ noiseT(0x3a6ae8,.3); speck(0,10,0xa0c8ff); }, coralY:()=>{ noiseT(0xf0d040,.3); speck(0,10,0xfff0a0); },
  prism:()=>each((x,y)=>{ const m=(x%8===0)||(y%8===0); P(x,y,m?0x2a7a6a:0x5ab8a8,.9+rr()*.15); }), terra:()=>noiseT(0xb8602a,.15),
  gravel:()=>each((x,y)=>P(x,y,[0x8a8080,0x6a6262,0xa8a0a0][rr()*3|0],.9+rr()*.15)), quartz:()=>noiseT(0xf4f0ea,.06),
  boneTop:()=>each((x,y)=>{ const d=Math.max(Math.abs(x-7.5),Math.abs(y-7.5)); P(x,y,0xe8e0c8,d<3?.8:.95+rr()*.08); }), boneSide:()=>each((x,y)=>P(x,y,0xe8e0c8,(x%5===0)?.85:.95+rr()*.08)),
  pedTop:()=>each((x,y)=>{ const d=Math.max(Math.abs(x-7.5),Math.abs(y-7.5)); P(x,y,d>6.5?0xf5c518:(d>5.5?0xd8a810:0xf4f0ea),.92+rr()*.08); }),
  pedSide:()=>each((x,y)=>{ P(x,y,(y<2||y>13)?0xf5c518:((y===3||y===12)?0xd8a810:0xf4f0ea),.92+rr()*.08); }),
  giwa:()=>each((x,y)=>{ const row=y%4; let f=.85+rr()*.12; if(row===3) f=.55; if((x+(Math.floor(y/4)%2)*4)%8===0) f=.7; P(x,y,0x4a5568,f); }),
  giwaSide:()=>each((x,y)=>{ let f=.85+rr()*.12; if(y%4===3) f=.55; P(x,y,0x3a4558,f); }),
  concrete:()=>{ noiseT(0xb8bcc0,.1); for(let x=0;x<16;x++) P(x,15,0x9a9ea2); },
  whitewall:()=>noiseT(0xf4f2ec,.05),
  ironbeam:()=>each((x,y)=>{ const l=x===0||x===15||y===0||y===15||x===y||x===15-y; P(x,y,l?0x7a5a3a:0x5a4030,l?.95+rr()*.1:.55); }),
  asphalt:()=>{ noiseT(0x3a3a3e,.25); speck(0,12,0x5a5a5e); },
  plastY:()=>each((x,y)=>P(x,y,0xf8d030,(x<2||y<2)?1.12:.97+rr()*.04)), plastR:()=>each((x,y)=>P(x,y,0xe8403a,(x<2||y<2)?1.12:.97+rr()*.04)), plastB:()=>each((x,y)=>P(x,y,0x3a7ae8,(x<2||y<2)?1.12:.97+rr()*.04)),
  cloud:()=>noiseT(0xfafcff,.05), crate:()=>each((x,y)=>{ const e=x<2||x>13||y<2||y>13||x===y||x===15-y; P(x,y,e?0x8a5a2a:0xc8985a,.9+rr()*.12); }),
};
Object.keys(TILE_FNS).forEach((k,i)=>{ T[k]=i; _ti=i; TILE_FNS[k](); });
const atlasTex=new THREE.CanvasTexture(atlas);
atlasTex.magFilter=THREE.NearestFilter; atlasTex.minFilter=THREE.NearestFilter; atlasTex.generateMipmaps=false;

/* ================= 블록 등록 ================= */
const BD=[{name:'공기',solid:false,transp:true}];
const B={};
BLOCK_DEFS.forEach(([key,name,t,s,b,o])=>{ const d=Object.assign({key,name,t:T[t],s:T[s||t],b:T[b||t],solid:true,transp:false},o||{}); if(d.solid===0) d.solid=false; if(d.transp===1) d.transp=true; BD.push(d); B[key]=BD.length-1; });
const LEAFY=[B.LEAVES,B.JLEAVES,B.SLEAVES,B.BLEAVES,B.ALEAVES,B.CLEAVES,B.PLEAVES];
const NATURAL=new Set([B.GRASS,B.SAND,B.SNOW,B.SNOWGRASS,B.ICE,B.MYCEL,B.STARGRASS,B.NETHER,B.ENDSTONE,B.DIRT,B.GRAVEL,B.STONE,B.FLOWERS,B.CLOUD]);
(function(){ // 블록 평균 색 + 아이콘
  const data=ac.getImageData(0,0,atlas.width,TS).data;
  BD.forEach((d,id)=>{ if(!id) return; let r=0,g=0,b=0; const t=d.s;
    for(let y=0;y<TS;y++) for(let x=0;x<TS;x++){ const k=(y*atlas.width+t*TS+x)*4; r+=data[k]; g+=data[k+1]; b+=data[k+2]; }
    const n=TS*TS; d.pc=((r/n)<<16)|((g/n)<<8)|(b/n|0);
    const c=document.createElement('canvas'); c.width=c.height=40; const x=c.getContext('2d'); x.imageSmoothingEnabled=false;
    // 작은 입체 아이콘
    x.save(); x.transform(1,.5,-1,.5,20,2); x.drawImage(atlas,d.t*TS,0,TS,TS,0,0,18,18); x.restore();
    x.save(); x.transform(1,.5,0,1,2,11); x.drawImage(atlas,d.s*TS,0,TS,TS,0,0,18,20); x.fillStyle='rgba(0,0,0,.18)'; x.fillRect(0,0,18,20); x.restore();
    x.save(); x.transform(1,-.5,0,1,20,20); x.drawImage(atlas,d.s*TS,0,TS,TS,0,0,18,20); x.fillStyle='rgba(0,0,0,.32)'; x.fillRect(0,0,18,20); x.restore();
    d.icon=c.toDataURL();
  });
})();
const RAINBOW=[B.WOOL_R,B.WOOL_O,B.WOOL_Y,B.WOOL_G,B.WOOL_C,B.WOOL_B,B.WOOL_V];

/* ================= 노이즈 ================= */
function hash(x,z,s){ let h=Math.imul(x,374761393)+Math.imul(z,668265263)+Math.imul(s,982451653); h=Math.imul(h^(h>>>13),1274126177); h^=h>>>16; return (h>>>0)/4294967295; }
function hash3(x,y,z,s){ return hash(x+Math.imul(y,7919),z-Math.imul(y,104729),s); }
function vn(x,z,s){ const xi=Math.floor(x),zi=Math.floor(z),xf=x-xi,zf=z-zi; const u=xf*xf*(3-2*xf),v=zf*zf*(3-2*zf);
  const a=hash(xi,zi,s),b=hash(xi+1,zi,s),c=hash(xi,zi+1,s),d=hash(xi+1,zi+1,s); return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v; }
function vn3(x,y,z,s){ const xi=Math.floor(x),yi=Math.floor(y),zi=Math.floor(z),xf=x-xi,yf=y-yi,zf=z-zi; const u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf),w=zf*zf*(3-2*zf);
  const L=(a,b,t)=>a+(b-a)*t; const h=(i,j,k)=>hash3(xi+i,yi+j,zi+k,s);
  return L(L(L(h(0,0,0),h(1,0,0),u),L(h(0,1,0),h(1,1,0),u),v),L(L(h(0,0,1),h(1,0,1),u),L(h(0,1,1),h(1,1,1),u),v),w); }
function fbm(x,z,s){ return vn(x/30,z/30,s)*.55+vn(x/14,z/14,s+1)*.3+vn(x/6,z/6,s+2)*.15; }
function mulberry(a){ return function(){ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }

/* ================= 청사진 놓기 (건축 + 마을 만들기 공용) ================= */
const FCHAR={'1':'SOFA','2':'CHAIR','3':'TABLE','4':'TV','5':'FRIDGE','6':'COMPUTER','7':'DESK','8':'TOYBOX','9':'LAMP','0':'PLANT','!':'WASHER','@':'OVEN','#':'BATH','$':'WARDROBE','%':'PIANO','^':'AQUARIUM','&':'GAMEBOX','*':'LAPTOP','(':'TABLET',')':'CLOCK','~':'FAN'};
function bpCells(bp,style,rot){ // → [{x,y,z,b}] 상대 좌표 (rot 0~3, 앞쪽 z)
  const st=STYLES.find(s=>s.id===style)||STYLES[0]; const cells=new Map(); const [w,d]=bp.sz;
  bp.f((x,y,z,ch)=>{ cells.set(x+','+y+','+z,[x,y,z,ch]); });
  const out=[]; let ri=0;
  cells.forEach(([x,y,z,ch])=>{ let b;
    switch(ch){ case ' ': b=0; break; case 'W': b=st.W==='RAINBOW'?RAINBOW[(y+100)%7]:B[st.W]; break; case 'F': b=B[st.F]; break; case 'R': b=B[st.R]; break; case 'L': b=B[st.L]; break;
      case 'G': b=B.GLASS; break; case 'D': b=B.DOOR; break; case 'B': b=B.BED; break; case 'C': b=B.CAMPFIRE; break; case 'T': b=B.LANTERN; break; case 'K': b=B.CHEST; break;
      case 'H': b=B.HAY; break; case 'f': b=B.FENCE; break; case 'w': b=B.WATER; break; case 'l': b=B.LEAVES; break; case 'g': b=B.GRASS; break; case 'P': b=B.FLOWERS; break;
      case 'Q': b=B.QUARTZ; break; case 'X': b=B.GLOWSTONE; break; case 's': b=B.SANDSTONE; break; case 'n': b=B.SNOW; break; case 'M': b=B.MELON; break; case 'U': b=B.PUMPKIN; break;
      case 'r': b=B.WOOL_R; break; case 'o': b=B.WOOL_O; break; case 'y': b=B.WOOL_Y; break; case 'c': b=B.WOOL_C; break; case 'b': b=B.WOOL_B; break; case 'v': b=B.WOOL_V; break; case 'k': b=B.WOOL_K; break; case 'E': b=B.PEDESTAL; break; case 'j': b=B.GIWA; break; case 'm': b=B.CONCRETE; break; case 'h': b=B.WHITEWALL; break; case 'i': b=B.IRONBEAM; break; case 'a': b=B.ASPHALT; break;
      case 'Y': b=B.PLAST_Y; break; case 'Z': b=B.PLAST_R; break; case 'V': b=B.PLAST_B; break; case 'e': b=B.BOOKS; break; case 'd': b=B.SAND; break; case 'x': b=B.STONE; break; case 'u': b=B.COBBLE; break; case 'q': b=B.DPLANK; break; case '+': b=B.BRICK; break;
      default: { const fk=FCHAR[ch]; if(fk){ b=B[fk]; break; } return; } }
    const fr=(bp.frot&&bp.frot[ch])||0;
    // 회전: 기준은 가운데
    const cx=x-(w-1)/2, cz=z; let rx,rz;
    if(rot===0){ rx=cx; rz=cz; } else if(rot===1){ rx=cz; rz=-cx; } else if(rot===2){ rx=-cx; rz=-cz; } else { rx=-cz; rz=cx; }
    out.push({x:Math.round(rx),y,z:Math.round(rz),b,fr}); });
  return out;
}
function placeBPGen(id,style,ax,ay,az,rot){ const bp=BLUEPRINTS.find(b=>b.id===id)||HELPERS.find(b=>b.id===id); const cells=bpCells(bp,style,rot);
  // 기초: 바닥(y=-1) 아래 빈칸을 채움
  cells.forEach(c=>{ if(c.y===-1&&c.b){ for(let y=ay-2;y>ay-8;y--){ const x=ax+c.x,z=az+c.z; const g=get(x,y,z); if(g&&BD[g].solid&&g!==B.WATER) break; setB(x,y,z,B.DIRT); } } });
  cells.forEach(c=>setB(ax+c.x,ay+c.y,az+c.z,c.b)); }

/* ================= 세계 만들기 ================= */
const hm=new Int16Array(W*D);
let genInfo={}; // spawn, altar, npcSpots
function gen(id){
  const M=MAPS[id]; world.fill(0); const s=M.seed; const R=mulberry(s*7+3);
  const cx0=W/2, cz0=D/2;
  genInfo={spawn:null,altar:null,npc:[],chests:[]};
  // ---------- 땅 ----------
  for(let z=0;z<D;z++) for(let x=0;x<W;x++){
    const n=fbm(x,z,s); let h=M.base+Math.round((n-.5)*2*M.amp);
    const dc=Math.hypot(x-cx0,z-cz0);
    if(M.surf==='mountain'){ const r=vn(x/40,z/40,s+9); h=M.base+Math.round((n-.5)*14+Math.max(0,r-.45)*55); }
    if(M.surf==='island'){ h=Math.round(M.base+(n-.5)*2*M.amp+Math.max(0,9-dc/5)+(vn(x/18,z/18,s+5)>.62?7:0)); }
    if(dc<12&&M.surf!=='sky') h=Math.round(h*.4+(M.water?Math.max(M.water+2,h):h)*.6); // 시작 지점은 평평하게
    h=Math.max(3,Math.min(H-14,h)); hm[x+z*W]=h;
    if(M.surf==='sky') continue;
    const wet=M.water&&h<=M.water;
    for(let y=0;y<=h;y++){
      let b=B.STONE; const dep=h-y;
      if(y===0) b=B.BEDROCK;
      else if(M.surf==='sand') b=dep<4?B.SAND:(dep<9?B.SANDSTONE:B.STONE);
      else if(M.surf==='snow') b=wet?B.STONE:(dep<3?B.SNOW:B.STONE);
      else if(M.surf==='snowgrass') b=dep===0?(wet?B.SAND:B.SNOWGRASS):(dep<4?B.DIRT:B.STONE);
      else if(M.surf==='mycel') b=dep===0?(wet?B.SAND:B.MYCEL):(dep<4?B.DIRT:B.STONE);
      else if(M.surf==='nether') b=dep<5?B.NETHER:(y<4?B.BASALT:B.NETHER);
      else if(M.surf==='island') b=dep===0?(h>M.water+1?B.GRASS:(h>M.water-6?B.SAND:B.GRAVEL)):(dep<4?(h>M.water+2?B.DIRT:B.SAND):B.STONE);
      else if(M.surf==='mountain') b=dep===0?(h>33?B.SNOW:(wet?B.GRAVEL:B.GRASS)):(dep<3&&h<=33?B.DIRT:B.STONE);
      else b=dep===0?(wet?B.SAND:B.GRASS):(dep<4?(wet?B.SAND:B.DIRT):B.STONE);
      setB(x,y,z,b);
    }
    if(M.water&&h<M.water){ for(let y=h+1;y<=M.water;y++) setB(x,y,z,M.lavaSea?B.LAVA:((M.freeze&&y===M.water)?B.ICE:B.WATER)); }
  }
  if(M.surf==='sky') genSky(s,R);
  // ---------- 동굴·광석 ----------
  const caveAmt=M.caves?.075:.035;
  for(let z=1;z<D-1;z++) for(let x=1;x<W-1;x++){ const h=hm[x+z*W]; if(M.surf==='sky') continue;
    for(let y=1;y<h-3;y++){ const b=world[I(x,y,z)]; if(b!==B.STONE&&b!==B.NETHER&&b!==B.SANDSTONE) continue;
      const c=vn3(x/13,y/8,z/13,s+3); if(Math.abs(c-.5)<caveAmt&&y>2){ world[I(x,y,z)]=(y<5&&M.cave)?B.LAVA:0; continue; }
      if(M.surf==='nether'){ if(hash3(x,y,z,s+4)<.004) world[I(x,y,z)]=B.GLOWSTONE; else if(hash3(x,y,z,s+5)<.004) world[I(x,y,z)]=B.GOLD_ORE; continue; }
      const r=hash3(x,y,z,s+7), m=M.caves?2:1;
      if(r<.011*m&&y<h-2) world[I(x,y,z)]=B.COAL_ORE;
      else if(r<.018*m&&y<26) world[I(x,y,z)]=B.IRON_ORE;
      else if(r<.0215*m&&y<16) world[I(x,y,z)]=B.GOLD_ORE;
      else if(r<.0235*m&&y<10) world[I(x,y,z)]=B.DIA_ORE;
      else if(M.caves&&r<.026&&y>16) world[I(x,y,z)]=B.EMER_ORE;
    } }
  // ---------- 시작 지점 ----------
  const sp=findSurface(cx0,cz0,true)||[cx0,hm[cx0+cz0*W]+1,cz0];
  // ---------- 구조물 ----------
  STRUCT[id]&&STRUCT[id](s,R,sp);
  // ---------- 나무·장식 ----------
  for(let z=3;z<D-3;z++) for(let x=3;x<W-3;x++){
    const top=topSolid(x,z); if(top<1) continue; const tb=get(x,top,z), y=top+1;
    if(Math.hypot(x-cx0,z-cz0)<9) continue;
    if(get(x,y,z)) continue;
    if(genInfo.altar&&Math.hypot(x-genInfo.altar[0],z-genInfo.altar[2])<10) continue;
    const r=R();
    let acc=0; for(const [t,f] of M.trees){ acc+=f; if(r<acc){ if(TREE_OK(t,tb)) TREES[t](x,y,z,R); break; } }
    if(r>=acc){ const r2=R();
      if(tb===B.GRASS&&r2<.02) setB(x,top,z,B.FLOWERS);
      else if(id==='desert'&&tb===B.SAND&&r2<.006&&!get(x+1,y,z)&&!get(x-1,y,z)&&!get(x,y,z+1)&&!get(x,y,z-1)){ const n=2+(R()*2|0); for(let i=0;i<n;i++) setB(x,y+i,z,B.CACTUS); }
      else if(id==='jungle'&&tb===B.GRASS&&r2<.006) setB(x,y,z,B.MELON);
      else if(id==='meadow'&&tb===B.GRASS&&r2<.0025) setB(x,y,z,B.PUMPKIN);
      else if(id==='arctic'&&(tb===B.SNOW||tb===B.ICE)&&r2<.004) iceSpike(x,y,z,R);
      else if(id==='ocean'&&(tb===B.SAND||tb===B.GRAVEL)&&get(x,y,z)===B.WATER&&r2<.08){ const c=[B.CORAL_P,B.CORAL_B,B.CORAL_Y][R()*3|0]; const n=1+(R()*3|0); for(let i=0;i<n;i++) if(get(x,y+i,z)===B.WATER) setB(x,y+i,z,c); }
      else if(id==='dino'&&tb===B.GRASS&&r2<.0015) fossil(x,y,z,R);
      else if(id==='volcano'&&tb===B.NETHER&&r2<.004){ const n=3+(R()*6|0); for(let i=0;i<n;i++) setB(x,y+i,z,B.BASALT); }
      else if(id==='mushroom'&&tb===B.MYCEL&&r2<.01) setB(x,y,z,R()<.5?B.MRED:B.MBROWN);
    }
  }
  // ---------- 저장된 변경 ----------
  const ed=mapState(id).e; for(const k in ed) world[+k]=ed[k];
  for(let z=0;z<D;z++) for(let x=0;x<W;x++) calcColTop(x,z);
  genInfo.spawn=genInfo.spawn||[sp[0]+.5,sp[1],sp[2]+.5];
}
function topSolid(x,z){ for(let y=H-1;y>0;y--){ const b=world[I(x,y,z)]; if(b&&b!==B.WATER&&b!==B.LAVA) return y; } return -1; }
function calcColTop(x,z){ let t=0; for(let y=H-1;y>0;y--){ const b=world[I(x,y,z)]; if(b&&!BD[b].transp&&b!==B.LAVA){ t=y; break; } } colTop[x+z*W]=t; }
function findSurface(cx,cz,natural){ for(let r=0;r<40;r++) for(let a=0;a<Math.max(1,r*6);a++){ const x=Math.round(cx+Math.cos(a/(r*6||1)*6.283)*r), z=Math.round(cz+Math.sin(a/(r*6||1)*6.283)*r); const y=surfaceY(x,z,natural); if(y>0) return [x,y,z]; } return null; }
function surfaceY(x,z,natural){ if(x<1||z<1||x>=W-1||z>=D-1) return -1; for(let y=H-3;y>0;y--){ const b=world[I(x,y,z)]; if(b){ if(b===B.WATER||b===B.LAVA||LEAFY.includes(b)) return -1; if(natural&&!NATURAL.has(b)) return -1; if(!BD[b].solid) return -1; if(get(x,y+1,z)||get(x,y+2,z)) return -1; return y+1; } } return -1; }
function flatten(cx,cz,r,y,top,under){ for(let x=cx-r;x<=cx+r;x++) for(let z=cz-r;z<=cz+r;z++){ if(Math.hypot(x-cx,z-cz)>r+.5) continue; for(let yy=1;yy<y;yy++) if(!get(x,yy,z)||get(x,yy,z)===B.WATER||get(x,yy,z)===B.LAVA) setB(x,yy,z,under); setB(x,y,z,top); for(let yy=y+1;yy<H;yy++) setB(x,yy,z,0); hm[x+z*W]=y; } }
function arena(cx,cz,top,rim,deco){ const y=Math.max(4,Math.min(H-16,hm[cx+cz*W])); flatten(cx,cz,8,y,top,B.STONE);
  for(let a=0;a<24;a++){ const x=Math.round(cx+Math.cos(a/24*6.283)*8),z=Math.round(cz+Math.sin(a/24*6.283)*8); setB(x,y+1,z,rim); if(a%4===0){ setB(x,y+2,z,rim); setB(x,y+3,z,deco||B.LANTERN); } }
  setB(cx,y+1,cz,B.ALTAR); genInfo.altar=[cx+.5,y+2,cz+.5]; return y; }
function chestAt(x,y,z){ setB(x,y,z,B.CHEST); }
function npcSpot(id,x,y,z){ genInfo.npc.push({id,p:[x+.5,y,z+.5]}); }
const TREE_OK=(t,tb)=>tb===B.GRASS||tb===B.SNOWGRASS||tb===B.SAND||tb===B.MYCEL||tb===B.NETHER||tb===B.STARGRASS||tb===B.ENDSTONE||tb===B.DIRT;
function leafBall(x,y,z,r,b,R,hole=.15){ for(let dx=-r;dx<=r;dx++) for(let dy=-r;dy<=r;dy++) for(let dz=-r;dz<=r;dz++){ if(dx*dx+dy*dy+dz*dz<=r*r+.5&&R()>hole) setIfAir(x+dx,y+dy,z+dz,b); } }
const TREES={
  oak(x,y,z,R){ const th=4+(R()*2|0); for(let i=0;i<th;i++) setB(x,y+i,z,B.LOG); const top=y+th;
    for(let dy=-2;dy<=1;dy++){ const r=dy<0?2:1; for(let dx=-r;dx<=r;dx++) for(let dz=-r;dz<=r;dz++){ if(Math.abs(dx)===r&&Math.abs(dz)===r&&(dy===1||R()<.5)) continue; setIfAir(x+dx,top+dy,z+dz,B.LEAVES); } } },
  birch(x,y,z,R){ const th=5+(R()*2|0); for(let i=0;i<th;i++) setB(x,y+i,z,B.BIRCH); const top=y+th;
    for(let dy=-2;dy<=1;dy++){ const r=dy<0?2:1; for(let dx=-r;dx<=r;dx++) for(let dz=-r;dz<=r;dz++){ if(Math.abs(dx)===r&&Math.abs(dz)===r&&(dy===1||R()<.5)) continue; setIfAir(x+dx,top+dy,z+dz,B.BLEAVES); } } },
  spruce(x,y,z,R){ const th=6+(R()*3|0); for(let i=0;i<th;i++) setB(x,y+i,z,B.SLOG); const rad=[0,1,1,2,1,2,2,3,2,3];
    for(let k=0;k<=th-2;k++){ const r=rad[Math.min(k,rad.length-1)], yy=y+th-k; for(let dx=-r;dx<=r;dx++) for(let dz=-r;dz<=r;dz++) if(dx*dx+dz*dz<=r*r+.6) setIfAir(x+dx,yy,z+dz,B.SLEAVES); }
    setIfAir(x,y+th+1,z,B.SLEAVES); },
  jungle(x,y,z,R){ const th=8+(R()*6|0); for(let i=0;i<th;i++) setB(x,y+i,z,B.JLOG); const top=y+th;
    for(let dy=-2;dy<=1;dy++){ const r=dy===1?1:(dy===0?2:3); for(let dx=-r;dx<=r;dx++) for(let dz=-r;dz<=r;dz++) if(dx*dx+dz*dz<=r*r+1&&R()>.12) setIfAir(x+dx,top+dy,z+dz,B.JLEAVES); }
    if(R()<.6){ const a=R()*4|0, ox=[2,-2,0,0][a], oz=[0,0,2,-2][a], by=top-4; setB(x+ox/2,by,z+oz/2,B.JLOG); leafBall(x+ox,by+1,z+oz,1,B.JLEAVES,R); } },
  bush(x,y,z,R){ setIfAir(x,y,z,B.JLEAVES); if(R()<.5) setIfAir(x+1,y,z,B.JLEAVES); if(R()<.4) setIfAir(x,y+1,z,B.JLEAVES); },
  acacia(x,y,z,R){ const th=4+(R()*2|0); const dx=R()<.5?1:-1; for(let i=0;i<th;i++) setB(x+(i>2?dx:0),y+i,z,B.ACACIA); const tx=x+dx,ty=y+th;
    for(let ax=-2;ax<=2;ax++) for(let az=-2;az<=2;az++){ if(Math.abs(ax)+Math.abs(az)<4) setIfAir(tx+ax,ty,z+az,B.ALEAVES); if(Math.abs(ax)+Math.abs(az)<2) setIfAir(tx+ax,ty+1,z+az,B.ALEAVES); } },
  cherry(x,y,z,R){ const th=4+(R()*2|0); for(let i=0;i<th;i++) setB(x,y+i,z,B.CHERRY); leafBall(x,y+th,z,2,B.CLEAVES,R,.08); leafBall(x+(R()<.5?2:-2),y+th-1,z,1,B.CLEAVES,R,.1); },
  palm(x,y,z,R){ const th=5+(R()*3|0); for(let i=0;i<th;i++) setB(x,y+i,z,B.PALM); const ty=y+th; setB(x,ty,z,B.PLEAVES);
    [[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{ setIfAir(x+a,ty,z+b,B.PLEAVES); setIfAir(x+a*2,ty,z+b*2,B.PLEAVES); setIfAir(x+a*3,ty-1,z+b*3,B.PLEAVES); }); },
  fern(x,y,z,R){ const th=3+(R()*3|0); for(let i=0;i<th;i++) setB(x,y+i,z,B.PALM); const ty=y+th;
    for(let a=0;a<8;a++){ const dx=Math.round(Math.cos(a/8*6.283)*2),dz=Math.round(Math.sin(a/8*6.283)*2); setIfAir(x+dx,ty,z+dz,B.JLEAVES); setIfAir(x+Math.round(dx*1.5),ty-1,z+Math.round(dz*1.5),B.JLEAVES); } setIfAir(x,ty,z,B.JLEAVES); setIfAir(x,ty+1,z,B.JLEAVES); },
  bigmush(x,y,z,R){ const th=4+(R()*4|0), red=R()<.5; for(let i=0;i<th;i++) setB(x,y+i,z,B.MSTEM); const ty=y+th;
    if(red){ for(let dy=-2;dy<=0;dy++){ const r=dy===0?1:2; for(let dx=-r;dx<=r;dx++) for(let dz=-r;dz<=r;dz++) if(dy===0||Math.abs(dx)===r||Math.abs(dz)===r) setIfAir(x+dx,ty+dy,z+dz,B.MRED); } setIfAir(x,ty+1,z,B.MRED); }
    else { for(let dx=-3;dx<=3;dx++) for(let dz=-3;dz<=3;dz++) if(!(Math.abs(dx)===3&&Math.abs(dz)===3)) setIfAir(x+dx,ty,z+dz,B.MBROWN); } },
  deadtree(x,y,z,R){ const th=4+(R()*3|0); for(let i=0;i<th;i++) setB(x,y+i,z,B.BASALT); setIfAir(x+1,y+th-2,z,B.BASALT); setIfAir(x+2,y+th-1,z,B.BASALT); setIfAir(x-1,y+th-1,z,B.BASALT); setIfAir(x,y+th,z,B.GLOWSTONE); },
  startree(x,y,z,R){ const th=4+(R()*3|0); for(let i=0;i<th;i++) setB(x,y+i,z,B.BIRCH); leafBall(x,y+th,z,2,B.WOOL_V,R,.35); setIfAir(x,y+th+2,z,B.GLOWSTONE); setIfAir(x+2,y+th,z,B.GLOWSTONE); },
};
function iceSpike(x,y,z,R){ const h=4+(R()*7|0); for(let i=0;i<h;i++) setB(x,y+i,z,B.ICE); if(h>6) for(let i=0;i<h/2;i++){ setB(x+1,y+i,z,B.ICE); setB(x-1,y+i,z,B.ICE); setB(x,y+i,z+1,B.ICE); setB(x,y+i,z-1,B.ICE); } }
function fossil(x,y,z,R){ for(let i=0;i<7;i++) setB(x+i,y,z,B.BONEB); for(let i=1;i<6;i+=2){ setB(x+i,y+1,z+1,B.BONEB); setB(x+i,y+1,z-1,B.BONEB); setB(x+i,y+2,z,B.BONEB); } setB(x+7,y+1,z,B.BONEB); }
function genSky(s,R){
  for(let z=0;z<D;z++) for(let x=0;x<W;x++){
    const dc=Math.hypot(x-64,z-64); let n=fbm(x*1.3,z*1.3,s); if(dc<13) n=Math.max(n,.75-dc/60);
    const dn=Math.hypot(x-64,z-24); if(dn<11) n=Math.max(n,.72-dn/50);
    if(n<.56){ hm[x+z*W]=0; continue; }
    const top=22+Math.round((n-.56)*30+vn(x/9,z/9,s+3)*3), bot=top-Math.round((n-.56)*40)-2; hm[x+z*W]=top;
    for(let y=Math.max(1,bot);y<=top;y++) setB(x,y,z,y===top?B.STARGRASS:B.ENDSTONE);
  }
  // 구름
  for(let k=0;k<30;k++){ const x=R()*W|0,z=R()*D|0,y=34+(R()*6|0); for(let dx=0;dx<6;dx++) for(let dz=0;dz<4;dz++) if(R()>.2) setIfAir(x+dx,y,z+dz,B.CLOUD); }
}
/* 지도별 구조물 */
const STRUCT={
  meadow(s,R,sp){ const [x,y,z]=sp; flatten(x,z,12,y-1,B.GRASS,B.DIRT);
    // 길
    for(let i=-12;i<=12;i++){ setB(x+i,y-1,z,B.GRAVEL); setB(x,y-1,z+i,B.GRAVEL); }
    // 우물
    for(let dx=-1;dx<=1;dx++) for(let dz=-1;dz<=1;dz++){ setB(x+dx,y-1,z+dz,(dx||dz)?B.COBBLE:B.WATER); setB(x+dx,y-2,z+dz,B.COBBLE); if(dx&&dz){ setB(x+dx,y,z+dz,B.FENCE); setB(x+dx,y+1,z+dz,B.FENCE); } }
    for(let dx=-1;dx<=1;dx++) for(let dz=-1;dz<=1;dz++) setB(x+dx,y+2,z+dz,B.DPLANK);
    placeBPGen('house','wood',x-7,y,z-3,2); npcSpot('chief',x-3,y,z-2);
    placeBPGen('house','brick',x+7,y,z-3,2); npcSpot('smith',x+3,y,z-2);
    placeBPGen('house','stone',x-7,y,z+3,0); npcSpot('cook',x-3,y,z+2);
    placeBPGen('farm','wood',x+7,y,z+3,0);
    chestAt(x+2,y,z-2);
    // 묘지 보스 제단
    const ax=x,az=z-42; const ay=arena(ax,az,B.MOSSY,B.COBBLE,B.PUMPKIN);
    for(let k=0;k<10;k++){ const gx=ax-6+(R()*12|0),gz=az-6+(R()*12|0); if(Math.hypot(gx-ax,gz-az)>3){ setB(gx,ay+1,gz,B.COBBLE); setB(gx,ay+2,gz,B.COBBLE); } }
    genInfo.spawn=[x+.5,y,z+2.5]; },
  desert(s,R,sp){ const [x,y,z]=sp; flatten(x,z,6,y-1,B.SAND,B.SANDSTONE); placeBPGen('tent','wood',x-3,y,z-3,0); npcSpot('trader',x+2,y,z-1); chestAt(x+3,y,z+3);
    // 큰 피라미드
    const cx=x+30,cz=z+30, S_=11, by=Math.max(5,hm[cx+cz*W]); flatten(cx,cz,S_+2,by,B.SAND,B.SANDSTONE);
    for(let dx=-S_;dx<=S_;dx++) for(let dz=-S_;dz<=S_;dz++){ const m=Math.max(Math.abs(dx),Math.abs(dz)); for(let yy=by;yy<=by+S_;yy++){ const L=S_-(yy-by); if(m>L) continue; setB(cx+dx,yy,cz+dz,(yy===by||m===L)?B.SANDSTONE:0); } }
    for(let dz=S_-4;dz<=S_;dz++) for(let yy=by+1;yy<=by+3;yy++) for(let dx=-1;dx<=1;dx++) setB(cx+dx,yy,cz-dz,0);
    setB(cx,by+1,cz,B.ALTAR); genInfo.altar=[cx+.5,by+2,cz+.5]; setB(cx+3,by+1,cz+3,B.GOLD); setB(cx-3,by+1,cz+3,B.GOLD); chestAt(cx+3,by+1,cz-3); chestAt(cx-3,by+1,cz-3);
    [[3,3],[-3,3],[3,-3],[-3,-3]].forEach(([a,b])=>setB(cx+a,by+3,cz+b,B.LANTERN)); },
  jungle(s,R,sp){ const [x,y,z]=sp; flatten(x,z,6,y-1,B.GRASS,B.DIRT); placeBPGen('tent','wood',x-3,y,z-3,0); npcSpot('explorer',x+2,y,z-1); chestAt(x+3,y,z+2);
    const ax=x-34,az=z+20; const ay=arena(ax,az,B.MOSSY,B.MOSSY,B.LANTERN);
    for(let dx=-8;dx<=8;dx+=4) for(let dz=-8;dz<=8;dz+=16){ for(let k=1;k<6;k++) setB(ax+dx,ay+k,az+dz,B.MOSSY); } chestAt(ax+5,ay+1,az+5); },
  snow(s,R,sp){ const [x,y,z]=sp; flatten(x,z,8,y-1,B.SNOWGRASS,B.DIRT); placeBPGen('house','wood',x-4,y,z-8,2); npcSpot('lumber',x-1,y,z-3); chestAt(x+3,y,z+3);
    const ax=x+34,az=z-26; arena(ax,az,B.SNOW,B.SLOG,B.LANTERN); },
  arctic(s,R,sp){ const [x,y,z]=sp; flatten(x,z,7,y-1,B.SNOW,B.SNOW); placeBPGen('igloo','snow',x-5,y,z-6,2); npcSpot('grandma',x,y,z-2); chestAt(x+3,y,z+3);
    const ax=x-30,az=z-32; const ay=arena(ax,az,B.ICE,B.ICE,B.LANTERN); for(let k=0;k<8;k++){ const a=k/8*6.283; iceSpike(Math.round(ax+Math.cos(a)*11),ay+1,Math.round(az+Math.sin(a)*11),R); } },
  dino(s,R,sp){ const [x,y,z]=sp; flatten(x,z,8,y-1,B.GRASS,B.DIRT); placeBPGen('house','white',x-4,y,z-8,2); npcSpot('professor',x-1,y,z-3); chestAt(x+3,y,z+3); placeBPGen('dinostatue','wood',x+6,y,z+2,0);
    const ax=x+28,az=z+34; const ay=arena(ax,az,B.GRAVEL,B.BONEB,B.LANTERN); fossil(ax-6,ay+1,az-6,R); },
  ocean(s,R,sp){ const [x,y,z]=sp; flatten(x,z,6,y-1,B.SAND,B.SAND); placeBPGen('house','wood',x-4,y,z-7,2); npcSpot('captain',x-1,y,z-2); chestAt(x+3,y,z+3);
    for(let i=0;i<12;i++) for(let dx=0;dx<3;dx++){ setB(x+6+i,MAPS.ocean.water,z+dx,B.PLANK); }
    // 바다 한가운데 섬 제단
    const ax=x+38,az=z-30; const ay=Math.max(MAPS.ocean.water+1,hm[ax+az*W]); hm[ax+az*W]=ay; flatten(ax,az,8,ay,B.PRISM,B.PRISM); arena(ax,az,B.PRISM,B.PRISM,B.LANTERN);
    // 난파선
    const sx=x-30,sz=z+26,sy=hm[sx+sz*W]+1; for(let i=0;i<14;i++) for(let dx=-2;dx<=2;dx++){ const w=Math.abs(dx)<=(i>2&&i<11?2:1); if(!w) continue; setB(sx+dx,sy,sz+i,B.DPLANK); if(Math.abs(dx)===2||i===0||i===13) setB(sx+dx,sy+1,sz+i,B.DPLANK); } for(let k=0;k<6;k++) setB(sx,sy+1+k,sz+6,B.LOG); chestAt(sx,sy+1,sz+10); chestAt(sx+1,sy+1,sz+3); },
  mushroom(s,R,sp){ const [x,y,z]=sp; flatten(x,z,7,y-1,B.MYCEL,B.DIRT);
    // 버섯 집
    for(let k=0;k<4;k++) for(let dx=-2;dx<=2;dx++) for(let dz=-2;dz<=2;dz++){ const e=Math.abs(dx)===2||Math.abs(dz)===2; setB(x-5+dx,y+k,z-6+dz,e?B.MSTEM:0); }
    setB(x-5,y,z-4,B.DOOR); setB(x-5,y+1,z-4,B.DOOR); for(let dx=-3;dx<=3;dx++) for(let dz=-3;dz<=3;dz++){ setB(x-5+dx,y+4,z-6+dz,B.MRED); if(Math.abs(dx)<3&&Math.abs(dz)<3) setB(x-5+dx,y+5,z-6+dz,B.MRED); }
    npcSpot('fairy',x-1,y,z-2); chestAt(x+3,y,z+3);
    const ax=x+30,az=z+28; arena(ax,az,B.MYCEL,B.MRED,B.GLOWSTONE); },
  mountain(s,R,sp){ const [x,y,z]=sp; flatten(x,z,7,y-1,B.GRASS,B.DIRT); placeBPGen('house','stone',x-4,y,z-8,2); npcSpot('miner',x-1,y,z-3); chestAt(x+3,y,z+3);
    // 땅속 깊은 보스 동굴 + 내려가는 계단
    const ax=x+20,az=z+20,ay=7; for(let dx=-9;dx<=9;dx++) for(let dz=-9;dz<=9;dz++) for(let yy=ay;yy<ay+8;yy++){ if(Math.hypot(dx,dz*1)<=9.5) setB(ax+dx,yy,az+dz,yy===ay?B.COBBLE:0); }
    setB(ax,ay+1,az,B.ALTAR); genInfo.altar=[ax+.5,ay+2,az+.5]; for(let a=0;a<8;a++) setB(Math.round(ax+Math.cos(a)*8),ay+3,Math.round(az+Math.sin(a)*8),B.LANTERN);
    // 계단 터널 (시작점 → 동굴)
    let tx=x+6,tz=z+6,ty=y; while(ty>ay+1){ for(let dy=0;dy<3;dy++) for(let w=0;w<2;w++) setB(tx+w,ty+dy,tz,0); setB(tx,ty-1,tz,B.COBBLE); setB(tx+1,ty-1,tz,B.COBBLE); if(ty%4===0) setB(tx-1,ty+1,tz,B.LANTERN); tz++; ty--; if(tz>az-8){ tz=az-8; tx++; } }
    for(let k=0;k<5;k++) chestAt(ax-6+k*3,ay+1,az+6); },
  cherry(s,R,sp){ const [x,y,z]=sp; flatten(x,z,8,y-1,B.GRASS,B.DIRT); placeBPGen('house','cherry',x-4,y,z-8,2); npcSpot('gardener',x-1,y,z-3); placeBPGen('garden','wood',x+6,y,z+2,0); chestAt(x+3,y,z+3);
    const ax=x-30,az=z-30; const ay=arena(ax,az,B.PLANK,B.CHERRY,B.LANTERN); for(let k=0;k<4;k++){ const r=6-k; for(let dx=-r;dx<=r;dx++) for(let dz=-r;dz<=r;dz++) if(Math.abs(dx)===r||Math.abs(dz)===r){ if(Math.hypot(dx,dz)>2) setB(ax+dx,ay+6+k*3,az+dz,B.CLEAVES); } } },
  volcano(s,R,sp){ const [x,y,z]=sp; flatten(x,z,7,y-1,B.NETHER,B.NETHER); placeBPGen('house','brick',x-4,y,z-8,2); npcSpot('dwarf',x-1,y,z-3); chestAt(x+3,y,z+3);
    const ax=x+32,az=z-30; const ay=arena(ax,az,B.NBRICK,B.NBRICK,B.GLOWSTONE); for(let dx=-9;dx<=9;dx+=18) for(let dz=-9;dz<=9;dz+=6) for(let k=1;k<8;k++) setB(ax+dx,ay+k,az+dz,B.NBRICK); chestAt(ax-5,ay+1,az-5); },
  sky(s,R,sp){ const [x,y,z]=sp; placeBPGen('tower','white',x-4,y,z-6,2); npcSpot('wizard',x,y,z-1); chestAt(x+3,y,z+3);
    const ax=64,az=24; const ay=arena(ax,az,B.PURPUR,B.PURPUR,B.GLOWSTONE); for(let a=0;a<6;a++){ const px=Math.round(ax+Math.cos(a)*7),pz=Math.round(az+Math.sin(a)*7); for(let k=1;k<9;k++) setB(px,ay+k,pz,B.OBSIDIAN); setB(px,ay+9,pz,B.GLOWSTONE); } },
};

/* ================= 그리기 ================= */
const canvas=document.getElementById('c');
const renderer=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.25));
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(80,1,.06,160); camera.rotation.order='YXZ'; scene.add(camera);
scene.fog=new THREE.Fog(0x8ccfff,30,72);
const amb=new THREE.AmbientLight(0xffffff,.7); scene.add(amb);
const sunL=new THREE.DirectionalLight(0xffffff,.6); sunL.position.set(.4,1,.3); scene.add(sunL);
const matOp=new THREE.MeshBasicMaterial({map:atlasTex,vertexColors:true});
const matTr=new THREE.MeshBasicMaterial({map:atlasTex,vertexColors:true,transparent:true,depthWrite:false,side:THREE.DoubleSide});
const matGlow=new THREE.MeshBasicMaterial({map:atlasTex,vertexColors:true});
const sunM=new THREE.Mesh(new THREE.PlaneGeometry(9,9),new THREE.MeshBasicMaterial({color:0xfff1a0,fog:false}));
const moonM=new THREE.Mesh(new THREE.PlaneGeometry(6,6),new THREE.MeshBasicMaterial({color:0xe6ecff,fog:false}));
scene.add(sunM,moonM);
// 별
const starGeo=new THREE.BufferGeometry(); { const p=[]; for(let i=0;i<400;i++){ const a=Math.random()*6.283,b=Math.random()*1.4+.1,r=120; p.push(Math.cos(a)*Math.cos(b)*r,Math.sin(b)*r,Math.sin(a)*Math.cos(b)*r); } starGeo.setAttribute('position',new THREE.Float32BufferAttribute(p,3)); }
const stars=new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xffffff,size:1.2,sizeAttenuation:false,fog:false,transparent:true,opacity:0})); scene.add(stars);
const hl=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.006,1.006,1.006)),new THREE.LineBasicMaterial({color:0x000000,transparent:true,opacity:.55}));
hl.visible=false; scene.add(hl);
// 보스 제단 빛기둥
const beacon=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,60,8,1,true),new THREE.MeshBasicMaterial({color:0xd060ff,transparent:true,opacity:.35,depthWrite:false,fog:false,side:THREE.DoubleSide}));
beacon.visible=false; scene.add(beacon);
function resize(){ renderer.setSize(innerWidth,innerHeight,false); camera.aspect=innerWidth/innerHeight; camera.updateProjectionMatrix(); }
addEventListener('resize',resize); resize();

const FACES=[
 {d:[-1,0,0],sh:.8,c:[[0,1,0,0,1],[0,0,0,0,0],[0,1,1,1,1],[0,0,1,1,0]]},
 {d:[1,0,0],sh:.8,c:[[1,1,1,0,1],[1,0,1,0,0],[1,1,0,1,1],[1,0,0,1,0]]},
 {d:[0,-1,0],sh:.55,c:[[1,0,1,1,0],[0,0,1,0,0],[1,0,0,1,1],[0,0,0,0,1]]},
 {d:[0,1,0],sh:1,c:[[0,1,1,1,1],[1,1,1,0,1],[0,1,0,1,0],[1,1,0,0,0]]},
 {d:[0,0,-1],sh:.68,c:[[1,0,0,0,0],[0,0,0,1,0],[1,1,0,0,1],[0,1,0,1,1]]},
 {d:[0,0,1],sh:.68,c:[[0,0,1,0,0],[1,0,1,1,0],[0,1,1,0,1],[1,1,1,1,1]]}
];
const chunks=new Array(NCX*NCZ).fill(null);
let curTint=[1,1,1];
function meshVoxels(getF,x0,x1,y0,y1,z0,z1,tint,shadeFn){ // 공용 메셔 (세계 + 미리보기)
  const A={p:[],c:[],u:[],i:[]}, Bt={p:[],c:[],u:[],i:[]}, G={p:[],c:[],u:[],i:[]};
  for(let y=y0;y<y1;y++) for(let z=z0;z<z1;z++) for(let x=x0;x<x1;x++){
    const b=getF(x,y,z); if(!b) continue; const d=BD[b]; if(d.furn) continue;
    for(let f=0;f<6;f++){ const F=FACES[f]; if(f===2&&y===0) continue;
      const nx=x+F.d[0],ny=y+F.d[1],nz=z+F.d[2]; const nb=getF(nx,ny,nz);
      if(nb){ const nd=BD[nb]; if(!nd.transp&&nb!==B.LAVA) continue; if(d.transp&&nb===b) continue; if(b===B.WATER&&nb===B.ICE) continue; if(b===B.LAVA&&nb===B.LAVA) continue; }
      const t=f===3?d.t:(f===2?d.b:d.s); const g=d.glow?G:(d.transp?Bt:A); const n=g.p.length/3;
      let sh=F.sh; if(shadeFn&&!d.glow) sh*=shadeFn(nx,ny,nz);
      let r=sh,gg=sh,bb=sh; if(tint&&(d.tint==='all'||(d.tint==='top'&&f===3))){ r*=tint[0]; gg*=tint[1]; bb*=tint[2]; }
      const u0=t/AT+.0002,u1=(t+1)/AT-.0002;
      for(const c of F.c){ g.p.push(x+c[0],y+c[1],z+c[2]); g.c.push(r,gg,bb); g.u.push(c[3]?u1:u0,c[4]?.999:.001); }
      g.i.push(n,n+1,n+2,n+2,n+1,n+3);
    }
  }
  return [A,Bt,G];
}
function geoFrom(g){ if(!g.p.length) return null; const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.Float32BufferAttribute(g.p,3)); geo.setAttribute('color',new THREE.Float32BufferAttribute(g.c,3)); geo.setAttribute('uv',new THREE.Float32BufferAttribute(g.u,2)); geo.setIndex(g.i); geo.computeBoundingSphere(); return geo; }
function caveShade(x,y,z){ if(x<0||z<0||x>=W||z>=D) return 1; const t=colTop[x+z*W]; const dk=Math.min(1,Math.max(0,(t-y)/5)); return 1-.45*dk; }
function buildChunk(cx,cz){
  const [A,Bt,G]=meshVoxels(get,cx*CS,cx*CS+CS,0,H,cz*CS,cz*CS+CS,curTint,caveShade);
  const old=chunks[cx+cz*NCX]; if(old){ for(const m of old){ if(m){ scene.remove(m); m.geometry.dispose(); } } }
  const mk=(g,mat,ro)=>{ const geo=geoFrom(g); if(!geo) return null; const m=new THREE.Mesh(geo,mat); m.renderOrder=ro||0; scene.add(m); return m; };
  chunks[cx+cz*NCX]=[mk(A,matOp),mk(Bt,matTr,1),mk(G,matGlow)];
}
function buildAll(){ for(let cz=0;cz<NCZ;cz++) for(let cx=0;cx<NCX;cx++) buildChunk(cx,cz); }
const dirtyChunks=new Set();
function dirtyAt(x,z){ const cx=Math.floor(x/CS),cz=Math.floor(z/CS); dirtyChunks.add(cx+cz*NCX);
  if(x%CS===0&&cx>0) dirtyChunks.add(cx-1+cz*NCX); if(x%CS===CS-1&&cx<NCX-1) dirtyChunks.add(cx+1+cz*NCX);
  if(z%CS===0&&cz>0) dirtyChunks.add(cx+(cz-1)*NCX); if(z%CS===CS-1&&cz<NCZ-1) dirtyChunks.add(cx+(cz+1)*NCX); }
function flushChunks(){ dirtyChunks.forEach(k=>buildChunk(k%NCX,Math.floor(k/NCX))); dirtyChunks.clear(); }
function setBlock(x,y,z,b,noSave){ if(x<0||z<0||x>=W||z>=D||y<0||y>=H) return; const old=world[I(x,y,z)]; setB(x,y,z,b); if(!noSave) mapState(S.map).e[I(x,y,z)]=b;
  const t0=colTop[x+z*W]; calcColTop(x,z); dirtyAt(x,z); if(colTop[x+z*W]!==t0){ for(let dx=-1;dx<=1;dx++) for(let dz=-1;dz<=1;dz++) if(dx||dz){ const nx=x+dx,nz=z+dz; if(nx>=0&&nz>=0&&nx<W&&nz<D) dirtyAt(nx,nz); } }
  saveDirty=true; return old; }

/* ================= 충돌·광선 ================= */
function solidFor(x,y,z,mob){ if(x<0||z<0||x>=W||z>=D) return true; if(y<0) return !MAPS[S.map].noFloor&&MAPS[S.map].surf!=='sky'; if(y>=H) return false; const b=world[I(x,y,z)]; return b!==0&&(BD[b].solid||(mob&&b===B.DOOR)); }
function hits(px,py,pz,w,h,mob){ const e=.001;
  const x0=Math.floor(px-w+e),x1=Math.floor(px+w-e),y0=Math.floor(py+e),y1=Math.floor(py+h-e),z0=Math.floor(pz-w+e),z1=Math.floor(pz+w-e);
  for(let y=y0;y<=y1;y++) for(let z=z0;z<=z1;z++) for(let x=x0;x<=x1;x++) if(solidFor(x,y,z,mob)) return true; return false; }
function moveBody(o,dt,mob){ o.blocked=false; const p=o.pos;
  const nx=p.x+o.vel.x*dt; if(!hits(nx,p.y,p.z,o.w,o.h,mob)) p.x=nx; else { o.blocked=true; o.vel.x=0; }
  const nz=p.z+o.vel.z*dt; if(!hits(p.x,p.y,nz,o.w,o.h,mob)) p.z=nz; else { o.blocked=true; o.vel.z=0; }
  const ny=p.y+o.vel.y*dt; const wasAir=!o.onGround;
  if(!hits(p.x,ny,p.z,o.w,o.h,mob)){ p.y=ny; o.onGround=false; }
  else { if(o.vel.y<0){ o.landV=wasAir?o.vel.y:0; o.onGround=true; const sy=Math.floor(ny+.0001)+1; if(sy<=p.y+.001&&!hits(p.x,sy,p.z,o.w,o.h,mob)) p.y=sy; } o.vel.y=0; } }
function liquidAt(x,y,z){ const b=get(Math.floor(x),Math.floor(y),Math.floor(z)); return b===B.WATER?'water':(b===B.LAVA?'lava':null); }
function rayBlock(o,d,maxT){ let x=Math.floor(o.x),y=Math.floor(o.y),z=Math.floor(o.z);
  const sx=d.x>0?1:-1,sy=d.y>0?1:-1,sz=d.z>0?1:-1;
  const tdx=d.x?Math.abs(1/d.x):Infinity,tdy=d.y?Math.abs(1/d.y):Infinity,tdz=d.z?Math.abs(1/d.z):Infinity;
  let tmx=d.x?(d.x>0?(x+1-o.x):(o.x-x))*tdx:Infinity, tmy=d.y?(d.y>0?(y+1-o.y):(o.y-y))*tdy:Infinity, tmz=d.z?(d.z>0?(z+1-o.z):(o.z-z))*tdz:Infinity;
  let nx=0,ny=0,nz=0,t=0;
  for(let i=0;i<120;i++){ const b=get(x,y,z); if(b&&b!==B.WATER&&b!==B.LAVA) return {x,y,z,nx,ny,nz,t,b};
    if(tmx<tmy&&tmx<tmz){ x+=sx; t=tmx; tmx+=tdx; nx=-sx; ny=0; nz=0; } else if(tmy<tmz){ y+=sy; t=tmy; tmy+=tdy; ny=-sy; nx=0; nz=0; } else { z+=sz; t=tmz; tmz+=tdz; nz=-sz; nx=0; ny=0; }
    if(t>maxT) return null; } return null; }

/* ================= 효과음 ================= */
let AC=null, sfxBuf={}, sfxGain=null, musGain=null, lastPlay={};
function audioInit(){ try{ if(!AC){ AC=new (window.AudioContext||window.webkitAudioContext)(); sfxGain=AC.createGain(); sfxGain.connect(AC.destination); musGain=AC.createGain(); musGain.gain.value=.0; musGain.connect(AC.destination); loadSfx(); }
  if(AC.state==='suspended') AC.resume(); applyVolumes(); }catch(e){} }
function loadSfx(){ if(typeof SFX_DATA==='undefined') return; Object.keys(SFX_DATA).forEach(k=>{ try{ const bin=atob(SFX_DATA[k]); const u=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) u[i]=bin.charCodeAt(i);
  AC.decodeAudioData(u.buffer,b=>{ sfxBuf[k]=b; },()=>{}); }catch(e){} }); }
function applyVolumes(){ if(!AC) return; sfxGain.gain.value=S.set.sound?1:0; musGain.gain.value=S.set.music?.32:0; }
function sfx(name,o){ if(!AC||!S.set.sound) return; const b=sfxBuf[name]; if(!b) return; o=o||{};
  const now=AC.currentTime; if(lastPlay[name]&&now-lastPlay[name]<.035) return; lastPlay[name]=now;
  let v=o.v==null?1:o.v; if(o.pos){ const d=o.pos.distanceTo(camera.position); if(d>28) return; v*=Math.max(0,1-d/28); }
  if(v<=.01) return;
  const src=AC.createBufferSource(); src.buffer=b; const semi=o.pitch||0; src.playbackRate.value=Math.pow(2,(semi+(o.fixed?0:(Math.random()-.5)*.8))/12);
  const g=AC.createGain(); g.gain.value=v*Math.pow(10,(o.fixed?0:(Math.random()-.5)*2.5)/20); src.connect(g); g.connect(sfxGain); src.start(); }

/* ================= 음악 (직접 만든 8비트 곡을 실시간 연주) ================= */
const SCALES={maj:[0,2,4,5,7,9,11],pent:[0,2,4,7,9],min:[0,2,3,5,7,8,10],dor:[0,2,3,5,7,9,10],mpent:[0,3,5,7,10],harm:[0,2,3,5,7,8,11],japan:[0,1,5,7,8]};
const SONGS=[ // 지도별: 으뜸음, 음계, 빠르기, 악기
  {root:60,sc:'maj',bpm:104,lead:'square',prog:[0,4,5,3]}, {root:62,sc:'harm',bpm:96,lead:'square',prog:[0,5,3,4]}, {root:57,sc:'dor',bpm:112,lead:'triangle',prog:[0,3,6,4]},
  {root:64,sc:'pent',bpm:84,lead:'triangle',prog:[0,5,3,4]}, {root:65,sc:'maj',bpm:80,lead:'sine',prog:[0,3,4,0]}, {root:55,sc:'mpent',bpm:120,lead:'square',prog:[0,6,5,4]},
  {root:62,sc:'maj',bpm:100,lead:'triangle',prog:[0,4,3,4]}, {root:67,sc:'dor',bpm:96,lead:'square',prog:[0,2,3,4]}, {root:52,sc:'min',bpm:92,lead:'triangle',prog:[0,5,6,4]},
  {root:64,sc:'japan',bpm:88,lead:'triangle',prog:[0,3,4,0]}, {root:50,sc:'harm',bpm:126,lead:'sawtooth',prog:[0,5,6,4]}, {root:60,sc:'dor',bpm:90,lead:'sine',prog:[0,3,5,4]},
];
const BOSS_SONG={root:52,sc:'harm',bpm:150,lead:'sawtooth',prog:[0,5,6,4],boss:1};
let mus={song:null,key:'',step:0,next:0,timer:null,mel:null};
function makeMelody(song,seed){ const R=mulberry(seed); const sc=SCALES[song.sc]; const bars=[]; let deg=R()*4|0;
  const phrase=()=>{ const p=[]; for(let i=0;i<8;i++){ if(R()<.22){ p.push(null); continue; } deg+=Math.round((R()-.5)*3.4); deg=Math.max(-2,Math.min(sc.length+3,deg)); p.push(deg); } return p; };
  const A=phrase(),A2=phrase(),Bp=phrase(),Bp2=phrase(); A2[7]=0; Bp2[7]=4; [A,A2,A,Bp,Bp2,A,A2,A].forEach(x=>bars.push(x)); return bars; }
function degToMidi(song,deg,oct){ const sc=SCALES[song.sc]; const n=sc.length; const o=Math.floor(deg/n); const i=((deg%n)+n)%n; return song.root+sc[i]+12*(o+(oct||0)); }
function note(t,midi,dur,type,vol){ if(!AC) return; const o=AC.createOscillator(),g=AC.createGain(); o.type=type; o.frequency.value=440*Math.pow(2,(midi-69)/12);
  g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(vol,t+.012); g.gain.exponentialRampToValueAtTime(vol*.5,t+dur*.6); g.gain.exponentialRampToValueAtTime(.0005,t+dur); o.connect(g); g.connect(musGain); o.start(t); o.stop(t+dur+.02); }
function hat(t,vol){ if(!AC) return; if(!mus.nb){ mus.nb=AC.createBuffer(1,AC.sampleRate*.05,AC.sampleRate); const a=mus.nb.getChannelData(0); for(let i=0;i<a.length;i++) a[i]=(Math.random()*2-1)*(1-i/a.length); }
  const s=AC.createBufferSource(); s.buffer=mus.nb; const f=AC.createBiquadFilter(); f.type='highpass'; f.frequency.value=6000; const g=AC.createGain(); g.gain.value=vol; s.connect(f); f.connect(g); g.connect(musGain); s.start(t); }
function musicSet(key){ if(mus.key===key) return; mus.key=key; if(!key){ mus.song=null; return; }
  let song; if(key==='boss') song=BOSS_SONG; else { const [m,night]=key.split(':'); song=Object.assign({},SONGS[MAPS[m].mus]); if(night==='n'){ song.bpm*=.75; song.lead='sine'; song.night=1; } }
  mus.song=song; mus.mel=makeMelody(song,(MAPS[key.split(':')[0]]||{seed:99}).seed+(song.night?7:0)); mus.step=0; if(AC) mus.next=AC.currentTime+.1;
  if(!mus.timer) mus.timer=setInterval(musicTick,90); }
function musicTick(){ if(!AC||!mus.song||!S.set.music) return; const song=mus.song, e8=60/song.bpm/2;
  if(mus.next<AC.currentTime-.5) mus.next=AC.currentTime+.05;
  while(mus.next<AC.currentTime+.3){ const t=mus.next, st=mus.step, bar=Math.floor(st/8)%mus.mel.length, b8=st%8; const chord=song.prog[bar%4];
    const d=mus.mel[bar][b8]; if(d!==null&&d!==undefined) note(t,degToMidi(song,d+(song.night?0:0),song.boss?0:0),e8*(song.night?1.8:1.4),song.lead,song.boss?.07:.06);
    if(b8%2===0) note(t,degToMidi(song,chord,-2),e8*1.8,'triangle',.09);
    if(!song.night){ if(b8%2===1) note(t,degToMidi(song,chord+[0,2,4][(st>>1)%3],0),e8*.6,'sine',.025); if(b8%2===0||song.boss) hat(t,song.boss?.05:.025); }
    else if(b8===0) note(t,degToMidi(song,chord+4,0),e8*6,'sine',.03);
    mus.next+=e8; mus.step++; } }
