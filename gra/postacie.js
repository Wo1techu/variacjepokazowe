// Bohater, spotkani ludzie i przeciwnicy. Każda ruchoma część to osobna paczka siatek.
{
const {Batch,P}=SWIAT;
const SKIN=['#f0c6a0','#e6b48c','#d9a077','#c98d64'];
const shade=(c,k)=>'#'+new THREE.Color(c).multiplyScalar(k).getHexString();
const part=(mats,x,y,z,draw,seed)=>{const b=new Batch(seed);b.lamps=[];b.smoke=[];b.jets=[];draw(b.at());const g=b.build(mats);g.position.set(x,y,z);return g};
const head=(g,l,skin)=>{const hair=l.hair,st=l.style;
  g.cyl('plain',skin,0,-.1,0,.2,.2,{s:10});g.orb('plain',skin,0,.24,0,.5,.54,.5);
  for(const s of[-1,1]){g.orb('plain','#fff',s*.095,.27,.215,.1,.1,.06);g.orb('plain',l.eyes||'#3b2a1c',s*.095,.265,.24,.058,.07,.03);g.box('plain',shade(st==='łysy'?'#8a8a8a':hair,.75),s*.1,.345,.225,.11,.022,.03,0,0,s*-.12);g.orb('plain',skin,s*.25,.24,0,.08,.13,.1)}
  g.orb('plain',shade(skin,.93),0,.2,.255,.075,.1,.1);g.box('plain',l.sex==='f'?'#b0394a':'#8a4238',0,.085,.225,.13,.025,.03);
  for(const s of[-1,1])g.orb('plain',shade(skin,.96).replace(/^#(..)(..)(..)$/,(m,a,b,c)=>'#ec'+b+c),s*.15,.16,.19,.09,.05,.05);
  if(st!=='łysy'){g.half('plain',hair,0,.27,-.025,.56,.31);g.orb('plain',hair,0,.25,-.1,.5,.5,.38)}
  else for(const s of[-1,1])g.orb('plain',hair,s*.2,.2,-.08,.16,.2,.26);
  if(st==='warkocze')for(const s of[-1,1]){for(let i=0;i<4;i++)g.orb('plain',hair,s*(.25+i*.012),.1-i*.115,.04+i*.02,.13,.15,.13);g.orb('plain','#c3142d',s*.29,-.37,.1,.11)}
  if(st==='kok'){g.orb('plain',hair,0,.53,-.14,.25,.22);g.half('plain',hair,0,.29,.01,.55,.27)}
  if(st==='długie'){g.orb('plain',hair,0,.02,-.15,.5,.78,.26);for(const s of[-1,1])g.orb('plain',hair,s*.23,.05,-.02,.14,.6,.22)}
  if(st==='kręcone')for(let i=0;i<20;i++){const a=i*2.4,h=i/20;g.ball('leaf',hair,Math.cos(a)*.24*Math.sqrt(1-h*h*.8),.28+h*.3,Math.sin(a)*.24*Math.sqrt(1-h*h*.8)-.06,.2,.2,.2,1)}
  if(st==='wąsy'||l.wasy)for(const s of[-1,1])g.orb('plain',hair,s*.07,.125,.245,.16,.05,.05);
  if(st==='broda'||l.extra==='broda'){g.orb('plain',hair,0,.03,.12,.4,.28,.28);g.orb('plain',hair,0,.125,.23,.22,.05,.07);g.box('plain','#8a4238',0,.085,.262,.1,.02,.02)}
  const e=l.extra;
  if(e==='kapelusz'||l.hat==='kapelusz'){const c=l.hatc||'#4a3527';g.cyl('plain',c,0,.42,0,.86,.035,{s:20});g.cyl('plain',c,0,.44,0,.5,.24,{s:14,t:.9});g.cyl('plain','#1d1512',0,.45,0,.52,.06,{s:14})}
  if(e==='słomkowy'){g.cyl('plain','#ecd08a',0,.42,0,.88,.035,{s:20});g.cyl('plain','#ecd08a',0,.44,0,.5,.17,{s:14});g.cyl('plain','#c3142d',0,.45,0,.52,.07,{s:14})}
  if(e==='czapka'){g.cyl('plain',l.top,0,.4,0,.54,.16,{s:14,t:1.12});g.box('plain','#15151a',0,.4,.27,.38,.03,.2,0,.25);g.orb('plain','#d9b25a',0,.47,.285,.09,.09,.04)}
  if(e==='beret'){g.orb('plain','#a3202f',.05,.5,-.02,.62,.18,.6);g.cyl('plain','#a3202f',.05,.57,0,.04,.07,{s:5})}
  if(e==='kask'){g.half('plain','#f3ead8',0,.27,0,.62,.36,16);g.box('plain','#c3142d',0,.35,.26,.4,.05,.1)}
  if(e==='hełm'){g.half('plain','#c9a24a',0,.28,-.01,.6,.34,14);g.box('plain','#c3142d',0,.56,-.02,.08,.22,.62);for(const s of[-1,1])g.box('plain','#c9a24a',s*.26,.06,.08,.04,.26,.2)}
  if(e==='chusta'){g.half('plain','#b8432f',0,.29,-.02,.6,.33,14);g.orb('plain','#b8432f',0,.1,-.2,.4,.6,.2);for(const s of[-1,1])g.put('plain','#e8c050',P.ring(.12),s*.27,.1,.03,.12,.12,.12)}
  if(e==='maska'){for(const s of[-1,1])g.orb('plain','#e8c050',s*.1,.28,.225,.21,.15,.07);for(const s of[-1,1])g.orb('plain','#1d1512',s*.095,.275,.262,.09,.055,.03);for(let i=0;i<3;i++)g.orb('plain',['#7d3fa0','#d8324a','#3f8fa0'][i],.2+i*.04,.47+i*.06,.13,.07,.3,.05)}
  if(e==='wieniec')for(let i=0;i<14;i++){const a=i/14*6.28;g.orb('plain',i%2?'#5f8a3f':'#c9a24a',Math.cos(a)*.275,.4,Math.sin(a)*.275,.12,.09,.12)}
  if(e==='kwiat'){for(let i=0;i<6;i++)g.orb('plain','#ff6f83',.24+Math.cos(i)*.05,.4+Math.sin(i)*.05,.1,.08);g.orb('plain','#ffd86b',.25,.4,.14,.06)}
  if(e==='okulary'||l.glasses){for(const s of[-1,1]){if(l.glasses)g.orb('plain','#15151a',s*.1,.27,.25,.15,.11,.03);else g.put('plain','#2a2020',P.ring(.05),s*.1,.27,.255,.14,.14,.14);g.box('plain','#2a2020',s*.23,.28,.12,.015,.02,.26)}g.box('plain','#2a2020',0,.28,.265,.07,.02,.02)}
};
const person=(l,mats,seed=7)=>{
  const root=new THREE.Group(),skin=l.skin||SKIN[(seed*7)%4],f=l.sex==='f',dark=shade(l.top,.72),sk=f&&!['kask','plecak','szkicownik'].includes(l.extra);
  const body=part(mats,0,.8,0,g=>{
    g.cyl('plain',l.top,0,-.02,0,.42,.62,{s:12,t:f?1.02:1.16,d:.3});g.orb('plain',l.top,0,.58,0,f?.46:.52,.2,.32);
    g.cyl('plain',shade(l.bottom,.8),0,-.05,0,.45,.09,{s:12,d:.33});
    if(sk)g.cyl('plain',l.bottom,0,-.58,0,.82,.6,{s:14,t:.52,d:.72});
    g.box('plain',shade(l.top,1.25),0,.42,.155,.1,.16,.02);
    if(l.extra==='fartuch'){g.box('plain','#f3ead8',0,-.45,sk?.3:.18,.4,.55,.03,0,sk?-.22:0);g.box('plain','#f3ead8',0,.08,.18,.3,.36,.03)}
    if(l.extra==='plecak'||l.bag){const c=l.bag||'#7a5a34';g.box('plain',c,0,.05,-.27,.42,.5,.24);g.cyl('plain',shade(c,1.3),-.24,.58,-.27,.16,.48,{rz:-Math.PI/2,s:10});for(const s of[-1,1])g.box('plain',shade(c,.7),s*.15,.1,.17,.06,.48,.02)}
    if(l.extra==='płaszcz')g.cyl('plain',l.top,0,-.5,0,.66,.6,{s:12,t:.72,d:.5});
    if(l.scarf){g.cyl('plain',l.scarf,0,.55,0,.38,.14,{s:12});g.box('plain',l.scarf,.1,.2,.2,.13,.4,.05,0,0,.08)}
    if(l.cape){g.box('plain',l.cape,0,-.55,-.21,.62,1.15,.05,0,.1);g.cyl('plain',l.cape,0,.52,0,.46,.12,{s:12});g.orb('plain','#d9b25a',0,.54,.22,.08)}
    if(l.extra==='torba'){g.box('plain','#c98b4a',.36,-.35,.05,.14,.34,.3)}
  },seed);
  const hd=part(mats,0,1.5,0,g=>head(g,l,skin),seed+1);
  const leg=s=>part(mats,s*.115,.8,0,g=>{g.cyl('plain',sk?skin:l.bottom,0,-.74,0,.15,.74,{s:8,t:1.25});g.orb('plain','#3a2820',0,-.74,.05,.19,.15,.33)},seed+2+s);
  const arm=s=>part(mats,s*(f?.27:.31),1.36,0,g=>{g.cyl('plain',l.top,0,-.44,0,.11,.46,{s:8,t:1.35});g.cyl('plain',dark,0,-.46,0,.125,.06,{s:8});g.orb('plain',skin,0,-.52,0,.13);
    if(s>0&&l.extra==='kij')g.cyl('wood','#6b4226',0,-1.3,.12,.05,1.1,{s:6});
    if(s>0&&l.extra==='szkicownik')g.box('plain','#f6eedd',0,-.62,.14,.04,.34,.44)},seed+4+s);
  const legL=leg(-1),legR=leg(1),armL=arm(-1),armR=arm(1);
  root.add(body,hd,legL,legR,armL,armR);root.scale.setScalar(1.16);
  root.traverse(o=>{if(o.isMesh){o.castShadow=false}});
  return{root,body,head:hd,legL,legR,armL,armR,t:seed*1.7,
    pose(dt,speed,ride){this.t+=dt*(speed?9*Math.min(1.4,speed):1.6);const s=Math.sin(this.t);
      if(ride){legL.rotation.x=legR.rotation.x=-1.15;armL.rotation.x=armR.rotation.x=-1.05;body.position.y=.8;return}
      const a=speed?.7:0;legL.rotation.x=s*a;legR.rotation.x=-s*a;armL.rotation.x=speed?-s*.6:s*.06;armR.rotation.x=speed?s*.6:-s*.06;armL.rotation.z=-.1;armR.rotation.z=.1;
      const b=speed?Math.abs(Math.cos(this.t))*.05:s*.008;body.position.y=.8+b;hd.position.y=1.5+b;hd.rotation.y=speed?0:Math.sin(this.t*.37)*.18}};
};

/* ---------- przeciwnicy ---------- */
const FOES={
  ortisei(g){const c='#dcebf7';g.orb('snow',c,0,.9,0,2.5,2.1,2.2);g.orb('snow',c,0,2.25,0,1.9,1.6,1.6);g.orb('snow',c,0,3.3,.1,1.15);for(const s of[-1,1]){g.orb('glow','#5fc8ff',s*.24,3.4,.6,.2,.13,.1);g.orb('snow',c,s*1.25,2.1,.25,.8,1.5,.8);g.orb('rock','#8fa9bd',s*1.4,1.2,.5,.85);g.cone('snow','#a9d8f0',s*.55,3.65,-.1,.3,.8,5)}for(let i=0;i<7;i++)g.cone('snow','#a9d8f0',-1+i*.33,2.7,-.55,.3,1-.12*Math.abs(3-i),5);g.box('plain','#3b5b75',0,3.02,.58,.5,.08,.1)},
  venezia(g){const c='#cdb27a';g.orb('stone',c,0,1.15,-.3,1.25,1.2,2.5);g.orb('stone','#a88a52',0,1.9,.75,1.6,1.7,1.1);g.orb('stone',c,0,1.95,1.15,.95);for(const s of[-1,1]){g.orb('glow','#8ff3e6',s*.22,2.08,1.58,.17,.12,.1);g.cyl('stone',c,s*.42,0,.6,.42,1.1);g.cyl('stone',c,s*.42,0,-1.1,.46,1.1);g.orb('stone',c,s*.32,2.45,1,.28);for(let i=0;i<5;i++)g.box('plain',i%2?'#e9ddb8':'#d2c08e',s*(.8+i*.28),2+i*.24,-.45-i*.05,.16,1.35-i*.12,.5,0,0,-s*(.5+i*.12))}g.orb('stone',c,0,1.75,1.55,.4,.32,.35);g.cyl('stone',c,0,1.2,-1.5,.12,1.4,{rx:-.7,s:6});g.orb('stone','#a88a52',0,2.2,-2.35,.4)},
  firenze(g){g.cone('plain','#6d4a7a',0,.2,0,2.3,3,12);g.orb('plain','#e9d3a8',0,3.1,0,1.3,1.4,1.2);g.put('plain','#b8902f',P.ring(.12),0,3.1,.45,1.35,1.35,.7);g.cyl('plain','#f7f0dd',0,3.1,.55,1.05,.08,{rx:Math.PI/2,s:20});g.B;for(const s of[-1,1])g.orb('plain','#2a1e2f',s*.2,3.2,.68,.14,.24,.08);g.box('plain','#2a1e2f',0,2.86,.68,.3,.06,.05,0,0,.2);g.box('plain','#c3142d',.1,3.1,.7,.05,.45,.03,0,0,-1.1);for(const s of[-1,1]){g.cone('plain','#6d4a7a',s*1,1.6,.3,.55,1.2,8);g.orb('plain','#e9d3a8',s*1.05,1.55,.55,.35)}g.cone('plain','#4d3258',0,3.6,0,1.5,1.4,10);for(let i=0;i<8;i++)g.box('plain','#f6eedd',Math.cos(i*.8)*1.5,.8+i*.4,Math.sin(i*.8)*1.5,.4,.02,.3,i,.4)},
  vernazza(g){const c='#3fa3a8';for(let i=0;i<9;i++)g.orb('plain',i%2?c:'#4fb8b8',Math.sin(i*.55)*.6,.25+i*.02,-.2-i*.3,1.1-i*.09,.55,.6);g.cyl('plain',c,0,.2,0,1.1,1.2,{t:.7});g.cyl('plain','#e6b48c',0,1.3,0,.72,1,{t:1.15,d:.5});g.orb('plain','#e6b48c',0,2.75,.05,.75,.82);for(const s of[-1,1]){g.orb('glow','#b8fff2',s*.15,2.8,.4,.14,.1,.06);g.orb('plain','#e8829a',s*.22,1.95,.25,.4);g.cyl('plain','#e6b48c',s*.55,1.2,.2,.18,1,{rz:s*.35})}g.box('plain','#7a1f3a',0,2.52,.38,.2,.05,.04);for(let i=0;i<16;i++)g.orb('plain','#1f6f6a',Math.cos(i*.42+2.9)*.42,2.9-(i%4)*.42,-.2+Math.sin(i*1.3)*.15,.4,.75,.4);for(let i=0;i<7;i++)g.cone('plain','#f3b63f',Math.cos(i/7*6.28)*.32,3.05,Math.sin(i/7*6.28)*.32,.16,.4,5)},
  roma(g){const c='#b9a88d';for(const s of[-1,1]){g.box('rock',c,s*.42,0,0,.6,1.3,.7);g.box('rock',c,s*1.15,1.35,.1,.55,1.4,.6);g.orb('rock',c,s*1,2.7,0,.95)}g.box('rock',c,0,1.2,0,1.7,1.5,.95);for(let i=0;i<5;i++)g.box('plain','#9a7a3a',-.6+i*.3,.75,.5,.22,.65,.08);g.orb('rock',c,0,3.15,.05,.95,1);g.half('stone','#c9a24a',0,3.2,0,1.1,.62,14);g.box('plain','#c3142d',0,3.75,0,.16,.45,1.3);for(const s of[-1,1]){g.orb('glow','#ff9a3c',s*.2,3.2,.48,.17,.11,.08);g.box('stone','#c9a24a',s*.45,2.75,.2,.08,.55,.4)}g.box('plain','#8a2430',-1.35,.8,.65,1.1,1.5,.12);g.orb('plain','#d9b25a',-1.35,1.55,.72,.35,.35,.1);g.cyl('wood','#6b4226',1.25,.2,.6,.1,3.6);g.cone('plain','#c9ced6',1.25,3.75,.6,.3,.6,4)},
  napoli(g){g.cone('rock','#5b4b52',0,0,0,2.5,2.7,10);for(let i=0;i<9;i++)g.orb('glow',i%2?'#ff7a2a':'#ffb347',Math.cos(i*2.1)*(.95-i*.07),.2+i*.22,Math.sin(i*2.1)*(.95-i*.07),.13,.35,.13);g.orb('plain','#b9a7a0',0,2.85,.15,.85,.95);g.cone('plain','#b9a7a0',0,2.72,.55,.24,.5,6);for(const s of[-1,1]){g.orb('glow','#ffb347',s*.18,2.98,.5,.15,.1,.06);g.cone('rock','#5b4b52',s*.85,1.4,.3,.5,1.1,7);g.orb('plain','#b9a7a0',s*1,1.4,.6,.28)}g.cyl('plain','#3a2c36',0,3.2,0,1.6,.08);g.cone('plain','#3a2c36',.1,3.25,0,.9,1.4,9);for(let i=0;i<8;i++)g.orb('plain','#8d8288',(i-3.5)*.16,2.55-(i%2)*.2,-.3,.3,.8,.3);g.cyl('wood','#6b4226',1.15,0,.75,.1,3)},
  alberobello(g){g.cone('plain','#5a4a9a',0,.1,0,2.4,2.9,12);g.cone('plain','#6d5cb5',0,.9,0,1.9,2.1,12);g.orb('plain','#e6c4a0',0,2.95,0,.8,.9);g.cone('stone','#b9b2a4',0,3.2,0,1.3,1.9,12);g.orb('plain','#fff',0,5.1,0,.25);for(const s of[-1,1]){g.orb('glow','#e6c8ff',s*.17,3,.36,.14,.12,.06);g.cone('plain','#6d5cb5',s*.95,1.5,.3,.6,1.1,8);g.orb('glow','#c39aff',s*1.05,1.45,.65,.4)}for(let i=0;i<7;i++)g.orb('plain','#efeaf5',(i-3)*.09,2.55-Math.abs(3-i)*-.02-.25,.3,.2,.75-Math.abs(3-i)*.1,.2);for(let i=0;i<6;i++)g.orb('glow','#ffe27a',Math.cos(i*1.05)*1.05,1+i*.12,Math.sin(i*1.05)*1.05,.13)},
  taormina(g){g.cone('plain','#2f2542',0,.1,0,3,3.6,12);g.cone('plain','#3d2f58',0,1.2,0,2.2,2.7,12);g.orb('plain','#120c1c',0,3.55,.1,1,1.15);g.half('plain','#3d2f58',0,3.5,-.08,1.4,.9,12);g.cone('plain','#3d2f58',0,3.9,-.3,1,1.2,9);for(const s of[-1,1]){g.orb('glow','#c98bff',s*.2,3.6,.55,.19,.12,.08);g.cone('plain','#2f2542',s*1.2,1.8,.4,.75,1.6,8);for(let i=0;i<3;i++)g.cone('plain','#120c1c',s*(1.15+i*.12),1.3,.85,.1,.5,4)}for(let i=0;i<14;i++){const a=i*.9;g.orb('glow',i%3?'#8a5fd0':'#d7a6ff',Math.cos(a)*1.7,.5+i*.25,Math.sin(a)*1.7,.12)}for(let i=0;i<7;i++)g.box('plain','#d9b25a',Math.cos(i/7*6.28)*.55,4.05,Math.sin(i/7*6.28)*.55-.05,.1,.4,.1)},
};
const foe=(id,mats)=>{const root=new THREE.Group(),b=part(mats,0,0,0,FOES[id],3);root.add(b);
  return{root,body:b,t:0,pose(dt){this.t+=dt;b.position.y=.08+Math.sin(this.t*1.7)*.08;b.rotation.z=Math.sin(this.t*1.1)*.03;b.scale.y=1+Math.sin(this.t*1.7)*.015}}};
// Wygląd bohatera wynika z wyposażenia
const HEROES=[{sex:'m',hair:'#4a2f1c',style:'krótkie',top:'#2f5a8a',bottom:'#4a3a2c',skin:'#eabf98'},{sex:'f',hair:'#7a3f1d',style:'długie',top:'#a8324a',bottom:'#3a3548',skin:'#f0c6a0'},{sex:'m',hair:'#c9a05a',style:'broda',top:'#4a6a3a',bottom:'#3b3330',skin:'#e6b48c'},{sex:'f',hair:'#241812',style:'kok',top:'#2f7a72',bottom:'#4a3328',skin:'#c98d64'}];
const heroLook=(i,gear)=>{const h={...HEROES[i]||HEROES[0],extra:'-'};if(h.style==='broda')h.extra='broda';
  if(gear.kapelusz)h.hat='kapelusz';if(gear.szalik)h.scarf='#c3142d';if(gear.okulary)h.glasses=true;if(gear.plecak)h.bag='#8a5a34';if(gear.peleryna)h.cape='#7a1626';return h};
window.POSTACIE={person,foe,heroLook,HEROES,shade};
}
