'use strict';
// Malowany świat: obrazy domów, drzew i rzeczy ustawione w miejscu brył. Bryły zostają niewidoczne: rzucają cień, dają się klikać i zasłaniają.
{
const {TEX,Batch,Pen,P,U,patch}=SWIAT,O=window.OBRAZY,PI=Math.PI,CE=.8544,SE=.5196,K=SWIAT.clamp;
const DIR=new THREE.Vector3(1,.86,1).normalize(),RT=new THREE.Vector3(1,0,-1).normalize(),UP=new THREE.Vector3().crossVectors(DIR,RT).normalize();
const img=(k,src,o={})=>{if(TEX[k]&&TEX[k].userData_m)return TEX[k];const t=new THREE.TextureLoader().load(src);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;Object.assign(t,o);t.userData_m=1;return TEX[k]=t};

/* ---------- domy: te same wymiary, z których powstał szkic do malowania ---------- */
const DOMY={domA:{w:5.6,d:5,fl:2,r:'x',door:'z',b:['z10']},domB:{w:4.8,d:5.4,fl:2,r:'z',door:'z',b:['z11']},domC:{w:5.2,d:4.8,fl:3,r:'x',door:'x',b:[]},domD:{w:6.6,d:5,fl:2,r:'x',door:'z',b:['z12'],sign:1},domE:{w:5.2,d:4.8,fl:1,r:'x',door:'z',b:[]},stacja:{w:6,d:5,fl:2,r:'x',door:'z',b:['z10','z11','z12'],sign:1},
  weA:{w:5.4,d:4.6,fl:2,hip:1,door:'z',b:['z11']},weB:{w:4.6,d:5.2,fl:3,hip:1,door:'x',b:['x11','x21']},weC:{w:6.2,d:4.8,fl:2,hip:1,door:'z',b:['z10','z12']},weD:{w:4.8,d:4.6,fl:3,hip:1,door:'z',b:['z11']}};
const dom=(g,n,flip)=>g.card(n,g=>g.tag('casa',g=>{const v=DOMY[n],{w,d,fl}=v,fh=2.3,h=fl*fh+.35,J=v.hip?0:.13*(fl-1),W=w+2*J,D=d+2*J,ov=v.hip?.45:.7,rh=Math.min(w,d)*(v.hip?.36:.5);
  const q=(g,m,c,x,y,z,a,b,e)=>flip?g.box(m,c,z,y,x,e,b,a):g.box(m,c,x,y,z,a,b,e),on=(g,f,u,y,j,a,b,e=.1)=>f==='z'?q(g,'plain','#caa',u,y,d/2+j,a,b,e):q(g,'plain','#caa',w/2+j,y,-u,e,b,a);
  q(g,'rubble','#aaa',0,0,0,w,fh+.05,d);if(fl>1)q(g,'plaster','#eee',0,fh+.05,0,W,h-fh-.05,D);
  for(const[f,L]of[['z',w],['x',d]]){const k=Math.max(1,Math.floor((L-.6)/1.65));for(let i=0;i<fl;i++)for(let e=0;e<k;e++){const u=(e-(k-1)/2)*(L-.4)/k,j=v.hip?0:.13*i,y=i*fh+.92;if(!i&&f===v.door&&e===(k>>1)){g.tag('porta',g=>on(g,f,u,0,.02,1.2,2.4));continue}g.tag('finestra',g=>on(g,f,u,y,j+.02,1.25,1.1));if(v.b.includes(f+i+e))g.tag('balcone',g=>on(g,f,u,i*fh+.25,j+.42,1.6,.85,.84))}}
  const ax=(v.r==='x')!==!!flip;g.tag('tetto',g=>{if(v.hip){q0(g,h,rh,W+2*ov,D+2*ov,flip);return}const S=v.r==='x'?D+2*ov:W+2*ov,L=v.r==='x'?W+2*ov:D+2*ov;g.put('snow','#fff',P.gable(),0,h,0,S,rh+.08,L,ax?PI/2:0)});
  const c=v.hip?[-w*.2,-d*.12]:v.r==='x'?[-W*.24,0]:[0,-D*.2];g.tag('camino',g=>q(g,'rubble','#a88',c[0],h+rh*.6,c[1],.7,rh*.4+.8,.7));const m=new THREE.Vector3(flip?c[1]:c[0],h+rh+1,flip?c[0]:c[1]).applyMatrix4(g.M);if(g.B.R()<.5)g.B.smoke.push(m);
  if(v.sign)g.tag('insegna',g=>q(g,'wood','#a33',w/2-.6,2.2,d/2+.62,.08,.85,.66));
  const L=new THREE.Vector3(flip?d/2+.5:0,1.6,flip?0:d/2+.5).applyMatrix4(g.M);L.dom=1;g.B.lamps.push(L)}),{flip,fold:flip?[v2(n).d,v2(n).w]:[v2(n).w,v2(n).d]});
const v2=n=>DOMY[n],q0=(g,h,rh,a,b,f)=>g.put('tile','#b8593c',P.hip(),0,h,0,f?b:a,rh+.08,f?a:b),house0=SWIAT.house;
SWIAT.house=(g,o)=>{if(!(g.B.paint&&o.paint))return house0(g,o);dom(g,o.paint,v2(o.paint).door!==(o.front||'z'));return 0};
SWIAT.domy=(p='dom',niskie)=>Object.keys(DOMY).filter(n=>O.s[n]&&n.startsWith(p)&&!(niskie&&DOMY[n].fl>2));
SWIAT.dimy=(n,front)=>{const v=v2(n);return v.door===front?{w:v.w,d:v.d}:{w:v.d,d:v.w}};

/* ---------- kartka: zapamiętuje bryłę, w której miejsce wchodzi obraz ---------- */
Pen.prototype.card=function(name,draw,o={}){const B=this.B;if(B.lato&&O.s[name+'L'])name+='L';if(!B.paint||!O.s[name]){draw(this);return this}const from={};for(const k in B.b)from[k]=B.b[k].p.length;draw(this);const r=[];for(const k in B.b)if(B.b[k].p.length>(from[k]||0))r.push([k,from[k]||0,B.b[k].p.length]);B.cards.push({name,r,o,C:new THREE.Vector3().setFromMatrixPosition(this.M),M:this.M.clone()});return this};
// rzecz obrócona o ćwierć obrotu dostaje obraz odbity w lustrze
const turned=g=>{const e=g.M.elements;return Math.abs(e[8])>Math.abs(e[0])*1.01};
const wrap=(ob,k,name,o)=>{const f=ob[k];if(!f)return;ob[k]=function(g,...a){const n=typeof name==='function'?name(g,a):name;if(!g.B.paint||!n||!O.s[n])return f.call(ob,g,...a);let r;g.card(n,g=>{r=f.call(ob,g,...a)},{flip:turned(g),...(typeof o==='function'?o(g,a):o)});return r}};
SWIAT.wrapCard=wrap;
wrap(SWIAT.T,'pine',g=>['swierk1','swierk2','swierk3'].filter(n=>O.s[n])[g.B.R()*3|0]||'swierk1',g=>({flip:g.B.R()<.5,fit:'h',k:1.12,lift:1}));
const obie=g=>({flip:g.B.R()<.5,fit:'h',lift:1});wrap(SWIAT.T,'tree',(g,a)=>a[2]?'':g.B.R()<.6?'drzewo1':'drzewo2',g=>({...obie(g),k:1.25}));wrap(SWIAT.T,'bush','krzak',obie);
wrap(SWIAT.X,'pole',(g,a)=>a[0]==='#2a5d84'?'palo_b':'palo_r',{k:.68,dy:1.25,lift:1.2});wrap(SWIAT.X,'gondola','gondola',{k:.98,lift:1.6});wrap(SWIAT.X,'ship','statek',{lift:1.6});wrap(SWIAT.X,'well','pozzo',{k:1.02,dy:.2});
wrap(SWIAT.X,'stall',(g,a)=>'stragan_'+(a[1]||['mela'])[0]);
for(const[k,n]of Object.entries({barrel:'beczka',keg:'barylka',crate:'skrzynia',sack:'worki',bucket:'wiadro',broom:'miotla',logs:'polana',axe:'siekiera',ladder:'drabina',pot:'donica',hay:'siano',sword:'miecz',drum:'beben',campfire:'ognisko',bench:'lawka',table:'stol',chest:'kufer',rack:'stojak',forge:'kuznia',bell:'dzwon',lectern:'pulpit',key:'klucz',torch:'pochodnia',signpost:'drogowskaz',snowman:'balwan',xmas:'choinka',masks:'maski',mirror:'lustro',anchor:'kotwica',net:'siec',tent:'namiot',flagpole:'choragiew',hen:'kura',cat:'kot',dog:'pies',horse:'kon',sheep:'owca'}))wrap(SWIAT.X,k,n);
wrap(SWIAT.X,'basket',(g,a)=>'kosz_'+(a[0]||'mela'));wrap(SWIAT.X,'cart',(g,a)=>({hay:'woz',barrel:'woz_beczki'})[a[0]||'hay']||'');
// zimą między skałami rosną krzaki i sterczą pniaki
SWIAT.zimowe=r=>['glaz','skalka','glaz','skalka'][r()*4|0];

/* ---------- ogień rysowany w ruchu: pochodnie, ognisko, kuźnia ---------- */
let OG;const ognie=(L,mesh)=>{if(!L.length)return;const p=[],u=[],q=[];L.forEach(([v,s],i)=>{const w=.42*s,h=1.05*s,o=.25,x=v.x+DIR.x*o,y=v.y+DIR.y*o-.06*s,z=v.z+DIR.z*o;for(const[a,b]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]]){p.push(x+RT.x*a*w,y+b*h,z+RT.z*a*w);u.push(a,b);q.push(i*3.7%11)}});
  const g=new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(p,3)).setAttribute('uv',new THREE.Float32BufferAttribute(u,2)).setAttribute('aS',new THREE.Float32BufferAttribute(q,1));
  if(!OG){OG=new THREE.MeshBasicMaterial({map:TEX.spray,transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false});patch(OG,true,s=>{s.vertexShader='attribute float aS;varying float vS;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vS=aS;');
    s.fragmentShader=`varying float vS;float hz(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4375.5);}float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hz(i),hz(i+vec2(1.,0.)),f.x),mix(hz(i+vec2(0.,1.)),hz(i+vec2(1.,1.)),f.x),f.y);}\n`+s.fragmentShader.replace('#include <map_fragment>',`{float T=${calm?'3.':'uTime'}+vS*9.;vec2 p=vUv;float n=nz(vec2(p.x*2.2+vS,p.y*3.-T*2.6))*.65+nz(vec2(p.x*4.6-vS,p.y*6.-T*4.3))*.35;
      p.x+=(n-.5)*.9*p.y;float w=mix(.62,.02,pow(p.y,.85))*smoothstep(-.02,.16,p.y);float d=1.-abs(p.x)/max(w,.001);float f=smoothstep(0.,.55,d)*(1.-smoothstep(.62,1.,p.y+n*.32));
      float k=clamp(d*1.15-p.y*.55+(n-.4)*.6,0.,1.);diffuseColor=vec4(mix(mix(vec3(.5,.025,.004),vec3(1.,.2,.015),smoothstep(0.,.45,k)),vec3(1.,.66,.16),smoothstep(.45,.95,k)),f);}`)})}
  const m=new THREE.Mesh(g,OG);m.renderOrder=2;mesh.add(m)};

/* ---------- składanie: ukryte bryły i jedna siatka obrazów na arkusz ---------- */
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ruch w obrazie: aF = szerokość klatki, klatki na sekundę, przesunięcie w czasie, długość pauzy
const KLATKI='attribute vec4 aF;uniform float uTime;\n',KLATKA='#include <uv_vertex>\n if(aF.x>0.){float t=mod(floor(uTime*aF.y+aF.z),8.+aF.w);vUv.x+=aF.x*(t<8.?t:0.);}';
const mat=i=>{const t=img('ark'+i,O.a[i].src),m=new THREE.MeshPhongMaterial({map:t,shininess:4,specular:0x080808,transparent:true,alphaTest:.3,side:THREE.DoubleSide});
  return patch(m,true,s=>{s.vertexShader='attribute float aG;varying float vG;attribute vec3 aC;varying vec3 vC;'+KLATKI+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vG=aG;vC=aC;').replace('#include <uv_vertex>',KLATKA);
    s.fragmentShader='varying float vG;varying vec3 vC;\n'+s.fragmentShader.replace('vec2((vWp.x+','vec2((vC.x+').replace('1.-(vWp.z+','1.-(vC.z+').replace('#include <emissivemap_fragment>',`{vec3 c=diffuseColor.rgb;float jas=smoothstep(.35,1.,dot(c,vec3(.33)));diffuseColor.rgb*=mix(vec3(1.),vec3(.43,.5,.63),jas);float w=smoothstep(.22,.6,c.r-1.3*c.b)*smoothstep(.25,.55,c.r)*step(.5,vG);totalEmissiveRadiance+=c*(.17+w*(1.15+.12*sin(uTime*5.+vWp.x*3.)+.08*sin(uTime*11.+vWp.z*5.)));}`)})};
const M={};
const shadowMat=()=>M.s||(M.s=new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false}));
SWIAT.obrazy=(S,mesh,things)=>{const B=S.B,cs=B.cards;if(!cs||!cs.length)return;const cut={},src={};for(const[k,a,z]of B.ukryte||[])(cut[k]=cut[k]||[]).push([a,z]);ognie(B.ognie||[],mesh);mesh.children.forEach((m,i)=>{const k=m.userData.k;src[k]=m});
  for(const c of cs)for(const[k,a,z]of c.r)(cut[k]=cut[k]||[]).push([a,z]);
  // proste pudełko obrazu na ekranie, liczone z ukrytej bryły
  for(const c of cs){const s=O.s[c.name];if(s.g)continue;let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;const same=c.r.every(q=>q[0]==='glow');for(const[k,a,z]of c.r){if(k==='glow'&&!same)continue;const p=src[k].geometry.attributes.position.array;for(let i=a;i<z;i+=3){const x=p[i]-c.C.x,y=p[i+1]-c.C.y,e=p[i+2]-c.C.z,u=(x-e)*Math.SQRT1_2,v=y*CE-(x+e)*Math.SQRT1_2*SE;if(u<a0)a0=u;if(u>a1)a1=u;if(v<b0)b0=v;if(v>b1)b1=v}}c.box=[a0,a1,b0,b1]}
  const hid=new THREE.Group();
  for(const k in cut){const m=src[k],g=m.geometry,iv=cut[k].sort((p,q)=>p[0]-q[0]),n=g.attributes.position.array.length;let h=0;const J=[];for(const[a,z]of iv){const l=J[J.length-1];if(l&&a<=l[1])l[1]=Math.max(l[1],z);else J.push([a,z])}for(const[a,z]of J)h+=z-a;
    const vis=new THREE.BufferGeometry(),sh=new Float32Array(h);let q=0;for(const[a,z]of J){sh.set(g.attributes.position.array.subarray(a,z),q);q+=z-a}
    for(const[nm,sz]of[['position',3],['normal',3],['uv',2],['color',3]]){const A=g.attributes[nm].array,R=new Float32Array((n-h)/3*sz);let o=0,at=0;for(const[a,z]of[...J,[n,n]]){R.set(A.subarray(at/3*sz,a/3*sz),o);o+=(a-at)/3*sz;at=z}vis.setAttribute(nm,new THREE.BufferAttribute(R,sz))}
    m.geometry=vis;if(k!=='spray'&&k!=='glow'){const G=new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(sh,3)),s=new THREE.Mesh(G,shadowMat());s.castShadow=true;hid.add(s)}}
  SWIAT.rzucaja=hid;
  mesh.add(hid);
  cs.sort((p,q)=>p.C.dot(DIR)-q.C.dot(DIR));const by={};
  for(const c of cs){const s=O.s[c.name],A=O.a[s.a],t=by[s.a]||(by[s.a]={p:[],n:[],u:[],g:[],c:[],f:[]}),fl=c.o.flip?-1:1;let a0,a1,b0,b1;
    if(s.g){[a0,a1,b0,b1]=s.g.map(v=>v*(c.o.k||1));if(fl<0)[a0,a1]=[-a1,-a0]}
    else{const[x0,x1,y0,y1]=c.box,k=(c.o.k||s.k||1),r=s.w/(s.n||1)/s.h;let w=(x1-x0)*k;if((c.o.fit||s.fit)==='h')w=(y1-y0)*k*r;else if((c.o.fit||s.fit)!=='w')w=Math.sqrt(w*(y1-y0)*k*r);const m=(x0+x1)/2;a0=m-w/2;a1=m+w/2;b0=y0+(c.o.dy||0);b1=b0+w/r}
    c.q=[a0,a1,b0,b1];const f=c.f={p:[],n:[],u:[]};
    const V=(a,b)=>{const u=fl>0?(a-a0)/(a1-a0):(a1-a)/(a1-a0),v=(b-b0)/(b1-b0);return[(s.x+u*s.w/(s.n||1))/A.w,1-(s.y+(1-v)*s.h)/A.h]};
    const quad=(pts,at,nr)=>{const Q=pts.map(p=>[...at(p[0],p[1]),...V(p[0],p[1])]);for(const i of[0,1,2,0,2,3]){f.p.push(Q[i][0],Q[i][1],Q[i][2]);f.u.push(Q[i][3],Q[i][4]);f.n.push(...nr)}};
    const C=c.C,gy=.045,flat=(a,b)=>{const e=-b/SE;return[C.x+RT.x*a+e*Math.SQRT1_2,C.y+gy,C.z+RT.z*a+e*Math.SQRT1_2]};
    if(c.o.fold){const[w,d]=c.o.fold,k0=(w/2-d/2)*Math.SQRT1_2,base=-(w/2+d/2)*Math.SQRT1_2*SE,sl=SE; // podstawa ścian wznosi się ku brzegom
      const wall=(ax,v)=>(a,b)=>{const x=C.x+RT.x*a+UP.x*b,y=C.y+UP.y*b,z=C.z+RT.z*a+UP.z*b,t=(v+.03-(ax==='x'?x-C.x:z-C.z))/(ax==='x'?DIR.x:DIR.z);return[x+DIR.x*t,y+DIR.y*t,z+DIR.z*t]};
      const l=base+(k0-a0)*sl,r=base+(a1-k0)*sl,Z=wall('z',d/2),X=wall('x',w/2);
      quad([[a0,b0],[k0,b0],[k0,base],[a0,Math.max(b0,l)]],flat,[0,1,0]);quad([[k0,b0],[a1,b0],[a1,Math.max(b0,r)],[k0,base]],flat,[0,1,0]);
      quad([[a0,l],[k0,base],[k0,b1],[a0,b1]],Z,[.55,.63,.55]);quad([[k0,base],[a1,r],[a1,b1],[k0,b1]],X,[.55,.63,.55])}
    else{const up=(a,b)=>[C.x+RT.x*a,C.y+b/CE,C.z+RT.z*a],m=K(0,b0,b1);if(b0<0)quad([[a0,b0],[a1,b0],[a1,m],[a0,m]],flat,[.4,.82,.4]);if(b1>0)quad([[a0,m],[a1,m],[a1,b1],[a0,b1]],up,[.4,.82,.4])}
    if(c.o.lift)for(let i=0;i<f.p.length;i+=3){f.p[i]+=DIR.x*c.o.lift;f.p[i+1]+=DIR.y*c.o.lift;f.p[i+2]+=DIR.z*c.o.lift}t.p.push(...f.p);t.n.push(...f.n);t.u.push(...f.u);const q=c.o.fold?Math.min(...c.o.fold)*.5:0,ph=Math.abs(C.x*7.3+C.z*3.1)%20;f.a=[];for(let i=0;i<f.p.length/3;i++){t.g.push(s.glow||c.o.fold?1:0);t.c.push(C.x+q,C.y,C.z+q);f.a.push(s.n?s.w/s.n/A.w:0,calm?0:s.fps||0,calm?0:ph,s.pz||0)}t.f.push(...f.a);c.n=c.r.reduce((q,r)=>q+r[2]-r[1],0)}
  for(const i in by){const t=by[i],g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(t.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(t.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(t.u,2));g.setAttribute('aG',new THREE.Float32BufferAttribute(t.g,1));g.setAttribute('aC',new THREE.Float32BufferAttribute(t.c,3));g.setAttribute('aF',new THREE.Float32BufferAttribute(t.f,4));const m=new THREE.Mesh(g,M[i]||(M[i]=mat(i)));m.renderOrder=-1;m.receiveShadow=false;mesh.add(m)}
  // która klikalna rzecz jest całym obrazem, a która tylko jego częścią
  for(const t of things){const n=t.r.reduce((q,r)=>q+r[2]-r[1],0);for(const c of cs)if(t.r.every(r=>c.r.some(q=>q[0]===r[0]&&r[1]>=q[1]&&r[2]<=q[2]))){if(n>c.n*.5)t.card=c;break}}
};
// obwódka i poświata podświetlonego obrazu
SWIAT.poswiata=(c,col,weak)=>{const s=O.s[c.name],A=O.a[s.a],t=TEX['ark'+s.a],G=new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(c.f.p,3)).setAttribute('uv',new THREE.Float32BufferAttribute(c.f.u,2)).setAttribute('aF',new THREE.Float32BufferAttribute(c.f.a,4)),C=new THREE.Color(col).convertSRGBToLinear();
  const mk=(line,op)=>{const m=new THREE.MeshBasicMaterial({color:C,map:t,transparent:true,opacity:op,depthWrite:false,toneMapped:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});const px=(s.w/(s.n||1)/(c.q[1]-c.q[0])*.05);
    m.onBeforeCompile=q=>{q.uniforms.uTime=U.uTime;q.vertexShader=KLATKI+q.vertexShader.replace('#include <uv_vertex>',KLATKA);q.fragmentShader=q.fragmentShader.replace('#include <map_fragment>',line?`{vec2 e=vec2(${(px/A.w).toFixed(6)},${(px/A.h).toFixed(6)});float o=texture2D(map,vUv).a,m=0.;for(int i=0;i<12;i++){float k=float(i)*.5236;m=max(m,texture2D(map,vUv+vec2(cos(k),sin(k))*e).a);}diffuseColor.a*=m*(1.-smoothstep(.2,.7,o));}`:`{float o=texture2D(map,vUv).a;diffuseColor.a*=o;}`)};m.customProgramCacheKey=()=>'ob'+line+px+s.a;return new THREE.Mesh(G,m)};
  return[mk(1,weak?.85:1),mk(0,weak?.14:.34)]};

/* ---------- malowane faktury zamiast rysowanych kodem ---------- */
const tex0=SWIAT.textures;
SWIAT.textures=()=>{const was=TEX.spray;tex0();if(!was)for(const k in O.f){const i=new Image();i.onload=()=>{TEX[k].image=i;TEX[k].needsUpdate=true};i.src=O.f[k]}for(const i in O.a)img('ark'+i,O.a[i].src)};
}
