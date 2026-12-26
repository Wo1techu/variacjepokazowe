// Bohater, spotkani ludzie i przeciwnicy. Każda ruchoma część to osobna paczka siatek.
{
const {Batch,P}=SWIAT;
const SKIN=['#f0c6a0','#e6b48c','#d9a077','#c98d64'];
const shade=(c,k)=>'#'+new THREE.Color(c).multiplyScalar(k).getHexString();
const part=(mats,x,y,z,draw,seed)=>{const b=new Batch(seed);b.lamps=[];b.smoke=[];b.jets=[];draw(b.at());const g=b.build(mats);g.position.set(x,y,z);return g};
const head=(g,l,skin)=>{const hair=l.hair,st=l.style,bc=l.beardc||hair;
  g.cyl('plain',skin,0,-.1,0,.2,.2,{s:10});g.orb('plain',skin,0,.24,0,.5,.54,.5);
  for(const s of[-1,1]){g.orb('plain','#efe6da',s*.09,.275,.218,.085,.055,.05);g.orb('plain',l.eyes||'#3b2a1c',s*.09,.275,.24,.042,.05,.022);g.box('plain',shade(skin,.62),s*.09,.3,.232,.09,.012,.02);g.box('plain',shade(st==='łysy'?'#8a8a8a':hair,.75),s*.1,.345,.225,.11,.022,.03,0,0,s*-.12);g.orb('plain',skin,s*.25,.24,0,.08,.13,.1)}
  g.orb('plain',shade(skin,.93),0,.2,.255,.075,.1,.1);g.box('plain',l.sex==='f'?'#b0394a':'#8a4238',0,.085,.225,.13,.025,.03);
  for(const s of[-1,1])g.orb('plain',shade(skin,.96).replace(/^#(..)(..)(..)$/,(m,a,b,c)=>'#ec'+b+c),s*.15,.16,.19,.09,.05,.05);
  if(st!=='łysy'){g.half('plain',hair,0,.27,-.025,.56,.31);g.orb('plain',hair,0,.25,-.1,.5,.5,.38)}
  else for(const s of[-1,1])g.orb('plain',hair,s*.2,.2,-.08,.16,.2,.26);
  if(st==='warkocze')for(const s of[-1,1]){for(let i=0;i<4;i++)g.orb('plain',hair,s*(.25+i*.012),.1-i*.115,.04+i*.02,.13,.15,.13);g.orb('plain','#c3142d',s*.29,-.37,.1,.11)}
  if(st==='kok'){g.orb('plain',hair,0,.53,-.14,.25,.22);g.half('plain',hair,0,.29,.01,.55,.27)}
  if(st==='długie'){g.orb('plain',hair,0,.02,-.15,.5,.78,.26);for(const s of[-1,1])g.orb('plain',hair,s*.23,.05,-.02,.14,.6,.22)}
  if(st==='kręcone')for(let i=0;i<20;i++){const a=i*2.4,h=i/20;g.ball('cloth',hair,Math.cos(a)*.24*Math.sqrt(1-h*h*.8),.28+h*.3,Math.sin(a)*.24*Math.sqrt(1-h*h*.8)-.06,.2,.2,.2,1)}
  if(st==='wąsy'||l.beard==='wąsy')for(const s of[-1,1])g.orb('plain',bc,s*.07,.125,.245,.16,.05,.05,0,0,s*-.25);
  if(st==='broda'||l.extra==='broda'||l.beard==='broda'||l.beard==='długa'){g.orb('plain',bc,0,.03,.12,.4,.28,.28);if(l.beard==='długa'){g.orb('plain',bc,0,-.12,.17,.34,.46,.2);g.orb('plain',bc,0,-.3,.18,.18,.26,.13)}g.orb('plain',bc,0,.125,.23,.22,.05,.07);g.box('plain','#8a4238',0,.085,.262,.1,.02,.02)}
  const e=l.extra;
  if(e==='kapelusz'||l.hat==='kapelusz'){const c=l.hatc||'#4a3527';g.cyl('plain',c,0,.42,0,.86,.035,{s:20});g.cyl('plain',c,0,.44,0,.5,.24,{s:14,t:.9});g.cyl('plain','#1d1512',0,.45,0,.52,.06,{s:14});g.orb('plain','#c3142d',.27,.6,-.08,.07,.44,.13,.5);g.orb('plain','#e8c46a',.25,.47,.02,.09)}
  if(e==='słomkowy'){g.cyl('plain','#ecd08a',0,.42,0,.88,.035,{s:20});g.cyl('plain','#ecd08a',0,.44,0,.5,.17,{s:14});g.cyl('plain','#c3142d',0,.45,0,.52,.07,{s:14})}
  if(e==='czapka'){const c=shade(l.top,.8);g.half('cloth',c,0,.33,-.03,.6,.33,12);g.cyl('cloth',shade(c,.75),0,.33,-.02,.64,.08,{s:14});g.cone('cloth',c,0,.36,.2,.34,.12,8);g.orb('plain','#f1ead8',.28,.56,-.1,.06,.46,.13,.55)}
  if(e==='beret'){g.orb('plain','#a3202f',.05,.5,-.02,.62,.18,.6);g.cyl('plain','#a3202f',.05,.57,0,.04,.07,{s:5})}
  if(e==='kask'||l.helm){const m='#aab3bf';g.half('stone',m,0,.27,-.01,.62,.36,16);g.cone('stone',m,0,.55,-.01,.3,.16,12);g.cyl('plain','#c9a24a',0,.27,-.01,.64,.05,{s:16});g.box('stone',m,0,.13,.285,.06,.2,.03);for(const s of[-1,1])g.box('stone',shade(m,.85),s*.27,.02,.02,.04,.28,.26)}
  if(e==='hełm'){g.half('stone','#c9a24a',0,.28,-.01,.6,.34,14);g.box('plain','#c3142d',0,.56,-.02,.08,.22,.62);for(const s of[-1,1])g.box('stone','#c9a24a',s*.26,.06,.08,.04,.26,.2)}
  if(e==='kaptur'){const c=shade(l.top,.85);g.half('cloth',c,0,.22,-.07,.68,.42,14);g.orb('cloth',c,0,.12,-.17,.6,.62,.36);for(const s of[-1,1])g.orb('cloth',c,s*.28,.16,-.02,.14,.52,.36);g.cyl('cloth',c,0,-.14,0,.62,.18,{s:14,t:.62})}
  if(e==='korona'){g.cyl('stone','#e3b94f',0,.42,0,.46,.08,{s:16});for(let i=0;i<8;i++){const a=i/8*6.28;g.cone('stone','#e3b94f',Math.cos(a)*.21,.49,Math.sin(a)*.21,.09,.13,4);g.orb('plain',i%2?'#c3142d':'#3f7fd0',Math.cos(a)*.235,.46,Math.sin(a)*.235,.05)}}
  if(e==='czarownica'){g.cyl('cloth','#33264a',0,.4,0,.96,.035,{s:18});g.cone('cloth','#33264a',0,.42,-.02,.5,.62,12);g.cyl('plain','#c9a24a',0,.44,0,.5,.06,{s:14,t:.92})}
  if(e==='chusta'){g.half('plain','#b8432f',0,.29,-.02,.6,.33,14);g.orb('plain','#b8432f',0,.1,-.2,.4,.6,.2);for(const s of[-1,1])g.put('plain','#e8c050',P.ring(.12),s*.27,.1,.03,.12,.12,.12)}
  if(e==='maska'){for(const s of[-1,1])g.orb('plain','#e8c050',s*.1,.28,.225,.21,.15,.07);for(const s of[-1,1])g.orb('plain','#1d1512',s*.095,.275,.262,.09,.055,.03);for(let i=0;i<3;i++)g.orb('plain',['#7d3fa0','#d8324a','#3f8fa0'][i],.2+i*.04,.47+i*.06,.13,.07,.3,.05)}
  if(e==='wieniec')for(let i=0;i<14;i++){const a=i/14*6.28;g.orb('plain',i%2?'#5f8a3f':'#c9a24a',Math.cos(a)*.275,.4,Math.sin(a)*.275,.12,.09,.12)}
  if(e==='kwiat'){for(let i=0;i<6;i++)g.orb('plain','#ff6f83',.24+Math.cos(i)*.05,.4+Math.sin(i)*.05,.1,.08);g.orb('plain','#ffd86b',.25,.4,.14,.06)}
  if(e==='okulary'){for(const s of[-1,1]){g.put('plain','#2a2020',P.ring(.05),s*.1,.27,.255,.14,.14,.14);g.box('plain','#2a2020',s*.23,.28,.12,.015,.02,.26)}g.box('plain','#2a2020',0,.28,.265,.07,.02,.02)}
};
const LEATHER='#4a2f1c',GOLDEN='#d9b25a';
const person=(l,mats,seed=7)=>{
  const root=new THREE.Group(),skin=l.skin||SKIN[(seed*7)%4],f=l.sex==='f',dark=shade(l.top,.68),lite=shade(l.top,1.3),boot=['#3a2820','#4a3220','#2c211c'][seed%3];
  const body=part(mats,0,.8,0,g=>{
    // tunika albo suknia z pasem, sakiewką i lamówką
    g.cyl('cloth',l.top,0,-.02,0,.43,.62,{s:14,t:f?1:1.18,d:.31});g.orb('cloth',l.top,0,.58,0,f?.46:.54,.2,.33);
    g.cyl('cloth',shade(l.top,.55),0,.55,0,.3,.07,{s:12});
    if(f){g.cyl('cloth',l.bottom,0,-.72,0,.9,.76,{s:18,t:.47,d:.8});g.cyl('cloth',shade(l.bottom,.62),0,-.73,0,.92,.07,{s:18,d:.82});
      if(l.extra!=='fartuch')g.box('cloth',shade(l.bottom,1.35),0,-.68,.235,.22,.7,.02,0,-.2);
      g.box('plain','#f0e6d0',0,.1,.165,.16,.34,.02);for(let i=0;i<4;i++)g.box('plain',dark,0,.14+i*.075,.182,.15,.018,.012,0,0,i%2?.35:-.35)}
    else{g.cyl('cloth',l.top,0,-.4,0,.62,.42,{s:16,t:.72,d:.46});g.cyl('cloth',dark,0,-.41,0,.635,.06,{s:16,d:.475});
      g.box('plain','#efe4cc',0,.4,.17,.1,.17,.02);for(let i=0;i<3;i++)g.box('plain',LEATHER,0,.42+i*.05,.185,.11,.015,.01,0,0,i%2?.4:-.4)}
    g.cyl('plain',LEATHER,0,-.05,0,.475,.085,{s:14,d:.355});g.box('stone',GOLDEN,0,-.055,.18,.1,.1,.03);
    if(l.extra!=='torba'){g.orb('plain','#6b4526',.2,-.14,.13,.15,.18,.12);g.box('plain',LEATHER,.2,-.09,.18,.11,.05,.03)}
    g.box('plain',LEATHER,.07,-.3,.21,.045,.24,.02);
    if(l.extra==='fartuch'){g.box('cloth','#f3ead8',0,-.62,f?.27:.24,.42,.6,.025,0,f?-.2:-.05);g.box('cloth','#f3ead8',0,-.02,.175,.3,.42,.03)}
    if(l.extra==='plecak'||l.bag){const c=l.bag||'#7a5a34';g.orb('cloth',c,0,.22,-.28,.46,.56,.34);g.cyl('cloth','#8a3a2c',-.27,.52,-.27,.17,.54,{rz:-Math.PI/2,s:10});for(const s of[-1,1]){g.box('plain',LEATHER,s*.15,.1,.17,.055,.48,.02);g.cyl('plain',LEATHER,s*.17,.52,-.27,.18,.03,{rz:-Math.PI/2,s:10})}}
    if(l.extra==='płaszcz'){g.cyl('cloth',shade(l.top,.8),0,-.6,-.05,.8,1.1,{s:14,t:.62,d:.56});g.orb('stone',GOLDEN,0,.48,.21,.09)}
    if(l.scarf){g.cyl('cloth',l.scarf,0,.55,0,.4,.14,{s:12});g.box('cloth',l.scarf,.1,.2,.2,.13,.4,.05,0,0,.08)}
    if(l.cape){g.box('cloth',l.cape,0,-.6,-.23,.66,1.2,.05,0,.1);g.cyl('cloth',l.cape,0,.5,0,.56,.14,{s:14,t:.8});g.orb('stone',GOLDEN,0,.54,.24,.09)}
    if(l.shield)SWIAT.shield(g.sub(0,.3,-.34,Math.PI,0,0,.86));
    if(l.sword){g.box('plain',LEATHER,-.27,-.52,-.02,.07,.62,.09,0,.18);g.box('stone',GOLDEN,-.27,.08,.09,.06,.05,.24,0,.18);g.cyl('plain',LEATHER,-.27,.1,.09,.05,.17,{s:6,rx:.18});g.orb('stone',GOLDEN,-.27,.28,.12,.08)}
    if(l.extra==='torba'){g.box('plain','#8a5a30',.36,-.35,.05,.14,.34,.3);g.box('plain',LEATHER,.36,-.12,.05,.16,.14,.31);g.box('plain',LEATHER,.05,.24,.18,.05,.75,.02,0,0,-.75)}
  },seed);
  const hd=part(mats,0,1.5,0,g=>head(g,l,skin),seed+1);
  const leg=s=>part(mats,s*.115,.8,0,g=>{g.cyl('cloth',l.bottom,0,-.5,0,.19,.5,{s:9,t:1.2});g.cyl('plain',boot,0,-.74,0,.18,.36,{s:9,t:1.25});g.cyl('plain',shade(boot,1.35),0,-.41,0,.215,.07,{s:9});g.orb('plain',boot,0,-.73,.06,.19,.15,.36);g.box('plain',shade(boot,.6),0,-.795,.05,.18,.03,.34)},seed+2+s);
  const arm=s=>part(mats,s*(f?.25:.285),1.36,0,g=>{g.orb('cloth',l.top,0,-.03,0,f?.18:.23,.2,f?.18:.23);g.cyl('cloth',l.top,0,-.42,0,f?.18:.16,.44,{s:10,t:f?.9:1.3});g.cyl('cloth',f?lite:LEATHER,0,-.45,0,f?.2:.165,f?.05:.15,{s:9});g.orb('plain',skin,0,-.52,.01,.11,.13,.12);
    if(s>0&&l.extra==='kij')g.cyl('wood','#6b4226',0,-1.3,.12,.05,1.7,{s:6});
    if(s>0&&l.extra==='szkicownik')g.box('plain','#f6eedd',0,-.62,.14,.04,.34,.44)},seed+4+s);
  const legL=leg(-1),legR=leg(1),armL=arm(-1),armR=arm(1);
  root.add(body,hd,legL,legR,armL,armR);root.scale.set(1.1,1.32,1.1);hd.scale.set(.86,.73,.86);
  root.traverse(o=>{if(o.isMesh){o.castShadow=false}});
  return{root,body,head:hd,legL,legR,armL,armR,t:seed*1.7,
    pose(dt,speed,ride){const am=f?.6:.7,q=root.position,dl=this.px===undefined?0:Math.hypot(q.x-this.px,q.z-this.pz);this.px=q.x;this.pz=q.z;
      // zamach nóg wynika z przebytej drogi, żeby stopa na ziemi się nie ślizgała
      this.t+=speed&&!ride&&dl>0&&dl<.5?dl/(3.52*(this.sk||1)*Math.sin(am))*6.283:dt*(speed?9*Math.min(1.4,speed):1.6);const s=Math.sin(this.t),up=ride?.72+(speed?Math.abs(s)*.07:0):0;
      legL.position.y=legR.position.y=.8+up;armL.position.y=armR.position.y=1.36+up;
      if(ride){legL.rotation.x=legR.rotation.x=-.45;legL.rotation.z=-.5;legR.rotation.z=.5;armL.rotation.x=armR.rotation.x=-.85+(speed?s*.08:0);armL.rotation.z=.12;armR.rotation.z=-.12;body.position.y=.8+up;hd.position.y=1.5+up;hd.rotation.y=0;return}
      const a=speed?am:0;legL.rotation.z=legR.rotation.z=0;legL.rotation.x=s*a;legR.rotation.x=-s*a;armL.rotation.x=speed?-s*.6:s*.06;armR.rotation.x=speed?s*.6:-s*.06;armL.rotation.z=-.1;armR.rotation.z=.1;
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
/* ---------- kreator bohatera ---------- */
// Zapis trzyma numery pozycji, więc nowe dopisujemy tylko na końcu list.
// Kolory: hex, rodzaj męski, żeński, l. mnoga męska, l. mnoga żeńska, polski rdzeń (biernik), słowo do dziennika
const COL=[['#a8323c','rosso','rossa','rossi','rosse','czerwon'],['#2f5a8a','blu','blu','blu','blu','niebiesk'],['#4a6f3a','verde','verde','verdi','verdi','zielon'],['#d0a23c','giallo','gialla','gialli','gialle','żółt'],['#e6dcc6','bianco','bianca','bianchi','bianche','biał'],['#26232a','nero','nera','neri','nere','czarn'],['#6b4526','marrone','marrone','marroni','marroni','brązow'],['#6a3f86','viola','viola','viola','viola','fioletow'],['#c96a2c','arancione','arancione','arancioni','arancioni','pomarańczow'],['#7d7f86','grigio','grigia','grigi','grigie','szar']];
const HC=[['#4a2f1c','castani','castana','brązow'],['#d9ae5c','biondi','bionda','jasn'],['#1c1614','neri','nera','czarn'],['#9c4220','rossi','rossa','rud'],['#8f8f92','grigi','grigia','siw'],['#ece9e2','bianchi','bianca','biał']];
const SK=[['#eabf98','chiara','jasną'],['#f3d3b8','molto chiara','bardzo jasną'],['#d9a679','olivastra','oliwkową'],['#c08a5c','abbronzata','opaloną'],['#8a5a3a','scura','ciemną'],['#5c3a26','molto scura','bardzo ciemną']];
const HS=[['krótkie','corti','krótkie'],['długie','lunghi','długie'],['kręcone','ricci','kręcone'],['warkocze','con le trecce','warkocze'],['kok','raccolti','upięte'],['łysy','senza capelli','bez włosów']];
const BS=[['','senza barba','bez zarostu'],['wąsy','i baffi','wąsy'],['broda','la barba','broda'],['długa','la barba lunga','długa broda']];
const LIST={sex:[['m','uomo','mężczyzna'],['f','donna','kobieta']],hs:HS,bs:BS,sk:SK,hc:HC,bc:HC,top:COL,bot:COL};
const OLD=[{sex:0,hs:0,bs:0,sk:0,hc:0,bc:0,top:1,bot:6},{sex:1,hs:1,bs:0,sk:1,hc:3,bc:0,top:0,bot:7},{sex:0,hs:0,bs:2,sk:0,hc:1,bc:1,top:2,bot:6},{sex:1,hs:4,bs:0,sk:3,hc:2,bc:0,top:2,bot:6}];
const lookOf=st=>{const o={},d=OLD[st.hero]||OLD[0];for(const k in LIST){const v=st.look?.[k];o[k]=Number.isInteger(v)&&LIST[k][v]?v:d[k]}if(o.sex===1)o.bs=0;return o};
const plE=c=>c==='niebiesk'?'niebieskie':c+'e';
// Opis bohatera po włosku i po polsku, z końcówkami zgodnymi z rodzajem i liczbą
const tell=o=>{const m=!o.sex,h=HC[o.hc],b=HC[o.bc],a=COL[o.top],c=COL[o.bot],it=[`la pelle ${SK[o.sk][1]}`],pl=[`${SK[o.sk][2]} skórę`];
  if(o.hs!==5){it.push(o.hs===3?`i capelli ${h[1]} con le trecce`:`i capelli ${HS[o.hs][1]} e ${h[1]}`);pl.push(o.hs===3?`${plE(h[3])} włosy w warkoczach`:`${HS[o.hs][2]} ${plE(h[3])} włosy`)}
  if(o.bs===1){it.push(`i baffi ${b[1]}`);pl.push(`${plE(b[3])} wąsy`)}if(o.bs>1){it.push(`la barba ${o.bs===3?'lunga e ':''}${b[2]}`);pl.push(`${o.bs===3?'długą ':''}${b[3]}ą brodę`)}
  const j=(x,w)=>x.length>1?x.slice(0,-1).join(', ')+w+x[x.length-1]:x[0];
  return{it:`Sono ${m?'un uomo':'una donna'}${o.hs===5?(m?' calvo':' calva'):''}. Ho ${j(it,' e ')}. Porto una camicia ${a[2]} e ${m?'i pantaloni '+c[3]:'una gonna '+c[2]}.`,
    pl:`Jestem ${o.hs===5?(m?'łysym ':'łysą '):''}${m?'mężczyzną':'kobietą'}. Mam ${j(pl,' i ')}. Noszę ${a[5]}ą koszulę i ${m?plE(c[5])+' spodnie':c[5]+'ą spódnicę'}.`}};
const heroLook=(st,o=lookOf(st))=>{const g=st.gear||{},h={sex:LIST.sex[o.sex][0],hair:HC[o.hc][0],style:HS[o.hs][0],beard:BS[o.bs][0],beardc:HC[o.bc][0],skin:SK[o.sk][0],top:COL[o.top][0],bottom:COL[o.bot][0],extra:'-'};
  if(g.kapelusz&&!g.okulary)h.hat='kapelusz';if(g.okulary)h.helm=true;if(g.szalik)h.scarf='#c3142d';if(g.plecak)h.bag='#8a5a34';if(g.peleryna)h.cape='#7a1626';h.miecz=st.sword||'vecchia';if(g.tarcza)h.shield=true;if(g.corazza||g.cuoio){h.zbroja=g.corazza?'corazza':'cuoio';if(h.sex==='f'){h.top=g.corazza?'#a9b5c1':'#6a4025';h.sleeve=1}}return h};
window.POSTACIE={person,foe,heroLook,lookOf,tell,LIST,shade};
}
