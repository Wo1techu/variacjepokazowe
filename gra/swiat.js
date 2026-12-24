// Budulec świata: tekstury rysowane w kodzie, siatki scalane w paczki, domy, drzewa i rekwizyty.
{
const MAP=96,H=MAP/2;
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hash=(x,y)=>{let n=Math.imul(x,374761393)+Math.imul(y,668265263);n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296};
const smooth=t=>t*t*(3-2*t),lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>v<a?a:v>b?b:v;
const noise=(x,y,w=1e6)=>{const X=Math.floor(x),Y=Math.floor(y),f=smooth(x-X),g=smooth(y-Y),m=v=>((v%w)+w)%w;
  return lerp(lerp(hash(m(X),m(Y)),hash(m(X+1),m(Y)),f),lerp(hash(m(X),m(Y+1)),hash(m(X+1),m(Y+1)),f),g)};
const fbm=(x,y,o=4,w=1e6)=>{let s=0,a=.5,n=0;for(let i=0;i<o;i++){s+=a*noise(x,y,w);n+=a;a/=2;x*=2;y*=2;w*=2}return s/n};

/* ---------- tekstury ---------- */
const TEX={};
const canvas=(w,h=w)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const grain=(g,n,amp,scale=16,oct=4)=>{const d=g.getImageData(0,0,n,n),p=d.data;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const v=(fbm(x/n*scale,y/n*scale,oct,scale)-.5)*amp+(hash(x,y)-.5)*amp*.25,i=(y*n+x)*4;p[i]+=v;p[i+1]+=v;p[i+2]+=v}
  g.putImageData(d,0,0)};
const make=(name,n,draw)=>{const c=canvas(n),g=c.getContext('2d');draw(g,n,rng(name.length*977+name.charCodeAt(0)));
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;t.encoding=THREE.sRGBEncoding;TEX[name]=t};
const gray=v=>`rgb(${v|0},${v|0},${v|0})`;
const stoneRows=(rows,cols,gap,lo,hi,r)=>(g,n,R)=>{g.fillStyle=gray(lo*.55);g.fillRect(0,0,n,n);
  const h=n/rows;for(let j=0;j<rows;j++){let x=(j%2)*n/cols/2;const end=x+n;
    while(x<end-1){let w=n/cols*(.7+R()*.6);if(end-x-w<n/cols*.5)w=end-x;
      const v=lo+R()*(hi-lo);for(const o of[0,-n]){const X=x+o+gap/2,Y=j*h+gap/2,W=w-gap,HH=h-gap;
        const q=g.createLinearGradient(X,Y,X+W*.3,Y+HH);q.addColorStop(0,gray(v+22));q.addColorStop(.5,gray(v));q.addColorStop(1,gray(v-34));
        g.fillStyle=q;g.beginPath();const k=Math.min(r,W/2,HH/2);g.moveTo(X+k,Y);g.arcTo(X+W,Y,X+W,Y+HH,k);g.arcTo(X+W,Y+HH,X,Y+HH,k);g.arcTo(X,Y+HH,X,Y,k);g.arcTo(X,Y,X+W,Y,k);g.fill()}
      x+=w}}
  grain(g,n,40,8)};
const textures=()=>{
  if(TEX.stone)return;
  make('stone',256,stoneRows(8,4,3,170,225,5));
  make('cobble',512,stoneRows(14,13,5,165,235,14));
  make('slab',512,stoneRows(6,5,4,185,232,5));
  make('plaster',256,(g,n,R)=>{g.fillStyle=gray(222);g.fillRect(0,0,n,n);grain(g,n,58,5,5);
    g.strokeStyle='rgba(90,80,70,.18)';for(let i=0;i<7;i++){let x=R()*n,y=R()*n;g.beginPath();g.moveTo(x,y);for(let k=0;k<5;k++)g.lineTo(x+=(R()-.5)*26,y+=R()*18);g.stroke()}});
  make('tile',256,(g,n,R)=>{const c=8,w=n/c,h=n/8;for(let j=0;j<8;j++)for(let i=0;i<c;i++){const v=165+R()*60,x=i*w,y=j*h,q=g.createLinearGradient(x,0,x+w,0);
    q.addColorStop(0,gray(v*.42));q.addColorStop(.25,gray(v*.9));q.addColorStop(.45,gray(v+25));q.addColorStop(.8,gray(v*.8));q.addColorStop(1,gray(v*.4));g.fillStyle=q;g.fillRect(x,y,w+1,h+1);
    const s=g.createLinearGradient(0,y,0,y+h);s.addColorStop(0,'rgba(0,0,0,.5)');s.addColorStop(.3,'rgba(0,0,0,0)');g.fillStyle=s;g.fillRect(x,y,w+1,h)}
    grain(g,n,30,8)});
  make('wood',256,(g,n,R)=>{for(let i=0;i<6;i++){const v=165+R()*50,x=i*n/6;g.fillStyle=gray(v);g.fillRect(x,0,n/6+1,n);
    for(let k=0;k<12;k++){g.fillStyle=`rgba(40,25,10,${.06+R()*.12})`;g.fillRect(x+R()*n/6,0,1+R()*1.5,n)}g.fillStyle='rgba(0,0,0,.55)';g.fillRect(x,0,2.5,n)}grain(g,n,26,8)});
  make('grass',512,(g,n,R)=>{g.fillStyle=gray(178);g.fillRect(0,0,n,n);grain(g,n,70,8,5);
    for(let i=0;i<5200;i++){const x=R()*n,y=R()*n,v=R()<.5?255:60;g.strokeStyle=`rgba(${v},${v},${v*.8|0},${.1+R()*.2})`;g.beginPath();g.moveTo(x,y);g.lineTo(x+(R()-.5)*5,y-3-R()*7);g.stroke()}});
  make('snow',256,(g,n)=>{g.fillStyle=gray(230);g.fillRect(0,0,n,n);grain(g,n,34,6,5)});
  make('rock',256,(g,n)=>{g.fillStyle=gray(180);g.fillRect(0,0,n,n);grain(g,n,120,6,6)});
  make('wave',256,(g,n)=>{const d=g.createImageData(n,n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const v=clamp((fbm(x/n*6,y/n*6,3,6)-.5)*1.7+.5,0,1)*255,i=(y*n+x)*4;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0)});TEX.wave.encoding=THREE.LinearEncoding;
  make('leaf',256,(g,n,R)=>{g.fillStyle=gray(95);g.fillRect(0,0,n,n);
    for(let i=0;i<900;i++){const v=110+i/900*140,x=R()*n,y=R()*n,r=4+R()*5;g.fillStyle=`rgba(${v},${v},${v*.86|0},.85)`;for(const a of[0,-n])for(const b of[0,-n]){g.beginPath();g.ellipse(x+a,y+b,r,r*.55,R()*3,0,7);g.fill()}}});
  make('plain',128,(g,n)=>{g.fillStyle=gray(228);g.fillRect(0,0,n,n);grain(g,n,24,6)});
};

/* ---------- wspólne dopiski do shaderów: mgła wojny, zapomnienie, prześwit nad bohaterem ---------- */
const U={uFow:{value:null},uHero:{value:new THREE.Vector3()},uCam:{value:new THREE.Vector3(1,.86,1).normalize()},uTime:{value:0}};
const patch=(m,see=true,extra)=>{m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
  s.vertexShader='varying vec3 vWp;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n vWp=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader='varying vec3 vWp;uniform sampler2D uFow;uniform vec3 uHero,uCam;uniform float uTime;\n'+s.fragmentShader
   .replace('#include <clipping_planes_fragment>',see?`#include <clipping_planes_fragment>
     {vec3 q=vWp-uHero;float al=dot(q,uCam);float pr=length(q-uCam*al);
      if(al>1.3&&vWp.y>uHero.y+.25){float k=1.-smoothstep(1.5,2.7,pr);vec2 c=mod(floor(gl_FragCoord.xy/2.),2.);float t=(c.x+c.y*2.+.5)/4.;if(k>t)discard;}}`:'#include <clipping_planes_fragment>')
   .replace('#include <fog_fragment>',`vec4 fw=texture2D(uFow,vec2((vWp.x+${H}.)/${MAP}.,1.-(vWp.z+${H}.)/${MAP}.));
     float gr=dot(gl_FragColor.rgb,vec3(.3,.59,.11));
     gl_FragColor.rgb=mix(vec3(gr*.88,gr*.93,gr*1.04)*.92+vec3(.02,.025,.045),gl_FragColor.rgb,fw.g);
     gl_FragColor.rgb=mix(gl_FragColor.rgb*.08+vec3(.03,.025,.05),gl_FragColor.rgb,fw.r);`);
  if(extra)extra(s)};const key=(see?'p':'n')+(extra?extra.toString().length+m.uuid:'');m.customProgramCacheKey=()=>key;return m};

/* ---------- paczki siatek ---------- */
const GEO={};
const prim=(k,f)=>GEO[k]||(GEO[k]=(()=>{let g=f();if(g.index)g=g.toNonIndexed();return{p:g.attributes.position.array,n:g.attributes.normal.array}})());
const P={
  box:()=>prim('box',()=>new THREE.BoxGeometry(1,1,1).translate(0,.5,0)),
  cyl:(s=12,t=1)=>prim('cyl'+s+t,()=>new THREE.CylinderGeometry(.5*t,.5,1,s).translate(0,.5,0)),
  cone:(s=10)=>prim('cone'+s,()=>new THREE.ConeGeometry(.5,1,s).translate(0,.5,0)),
  ball:(d=1)=>prim('ball'+d,()=>new THREE.IcosahedronGeometry(.5,d)),
  orb:()=>prim('orb',()=>new THREE.SphereGeometry(.5,14,10)),
  half:(s=12)=>prim('half'+s,()=>new THREE.SphereGeometry(.5,s,6,0,Math.PI*2,0,Math.PI/2)),
  ring:(t=.12)=>prim('ring'+t,()=>new THREE.TorusGeometry(.5,t,6,24)),
  arch:()=>prim('arch',()=>new THREE.CylinderGeometry(.5,.5,1,14,1,false,-Math.PI/2,Math.PI).rotateX(Math.PI/2)),
  gable:()=>prim('gable',()=>{const s=new THREE.Shape();s.moveTo(-.5,0);s.lineTo(.5,0);s.lineTo(0,1);s.closePath();return new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false}).translate(0,0,-.5)}),
  hip:()=>prim('hip',()=>new THREE.ConeGeometry(Math.SQRT1_2,1,4,1).rotateY(Math.PI/4).translate(0,.5,0)),
  disc:(s=28)=>prim('disc'+s,()=>new THREE.CircleGeometry(.5,s).rotateX(-Math.PI/2)),
  annulus:(i=.8)=>prim('ann'+i,()=>new THREE.RingGeometry(.5*i,.5,36).rotateX(-Math.PI/2)),
};
const UVS={stone:.5,cobble:.25,slab:.25,plaster:.22,tile:.5,wood:.6,leaf:.55,rock:.2,plain:.5,snow:.2,glow:1,grass:.25};
const _v=new THREE.Vector3(),_n=new THREE.Vector3(),_c=new THREE.Color(),_e=new THREE.Euler(),_q=new THREE.Quaternion(),_s=new THREE.Vector3(),_m=new THREE.Matrix4();
class Batch{
  constructor(seed=1){this.b={};this.R=rng(seed)}
  add(mat,color,geo,M,sx,sy,sz,jit=.05){
    const t=this.b[mat]||(this.b[mat]={p:[],n:[],u:[],c:[]}),k=UVS[mat]||.5,{p,n}=geo;
    _c.set(color).convertSRGBToLinear();const j=1+(this.R()-.5)*2*jit,r=_c.r*j,g=_c.g*j,b=_c.b*j;
    const N=new THREE.Matrix3().getNormalMatrix(M),ox=this.R()*3;
    for(let i=0;i<p.length;i+=3){
      const lx=p[i]*sx,ly=p[i+1]*sy,lz=p[i+2]*sz;
      _v.set(p[i],p[i+1],p[i+2]).applyMatrix4(M);_n.set(n[i],n[i+1],n[i+2]).applyMatrix3(N).normalize();
      t.p.push(_v.x,_v.y,_v.z);t.n.push(_n.x,_n.y,_n.z);
      const ax=Math.abs(n[i]/sx),ay=Math.abs(n[i+1]/sy),az=Math.abs(n[i+2]/sz);
      if(mat==='tile'){if(ax>az)t.u.push(lz*k,ly*k*1.7);else t.u.push(lx*k,ly*k*1.7)}
      else if(ay>=ax&&ay>=az)t.u.push(lx*k+ox,lz*k);else if(ax>az)t.u.push(lz*k+ox,ly*k);else t.u.push(lx*k+ox,ly*k);
      t.c.push(r,g,b)}
  }
  at(x=0,y=0,z=0,ry=0,s=1){return new Pen(this,new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,ry,0)),new THREE.Vector3(s,s,s)))}
  build(mats){const g=new THREE.Group();for(const k in this.b){const t=this.b[k],q=new THREE.BufferGeometry();
    q.setAttribute('position',new THREE.Float32BufferAttribute(t.p,3));q.setAttribute('normal',new THREE.Float32BufferAttribute(t.n,3));
    q.setAttribute('uv',new THREE.Float32BufferAttribute(t.u,2));q.setAttribute('color',new THREE.Float32BufferAttribute(t.c,3));
    const m=new THREE.Mesh(q,mats[k]);m.castShadow=k!=='glow';m.receiveShadow=k!=='glow';g.add(m)}return g}
}
class Pen{
  constructor(B,M){this.B=B;this.M=M}
  sub(x=0,y=0,z=0,ry=0,rx=0,rz=0,s=1){return new Pen(this.B,this.M.clone().multiply(_m.compose(_v.set(x,y,z),_q.setFromEuler(_e.set(rx,ry,rz)),_s.set(s,s,s))))}
  put(mat,col,geo,x,y,z,sx,sy,sz,ry=0,rx=0,rz=0,jit){this.B.add(mat,col,geo,this.M.clone().multiply(_m.compose(_v.set(x,y,z),_q.setFromEuler(_e.set(rx,ry,rz)),_s.set(sx,sy,sz))),sx,sy,sz,jit);return this}
  box(m,c,x,y,z,w,h,d,ry,rx,rz){return this.put(m,c,P.box(),x,y,z,w,h,d,ry,rx,rz)}
  cyl(m,c,x,y,z,w,h,o={}){return this.put(m,c,P.cyl(o.s||12,o.t??1),x,y,z,w,h,o.d||w,o.ry,o.rx,o.rz)}
  cone(m,c,x,y,z,w,h,s=10){return this.put(m,c,P.cone(s),x,y,z,w,h,w)}
  ball(m,c,x,y,z,w,h=w,d=w,k=1){return this.put(m,c,P.ball(k),x,y,z,w,h,d,this.B.R()*6)}
  orb(m,c,x,y,z,w,h=w,d=w){return this.put(m,c,P.orb(),x,y,z,w,h,d)}
  half(m,c,x,y,z,w,h=w/2,s=12){return this.put(m,c,P.half(s),x,y,z,w,h*2,w)}
}

/* ---------- domy ---------- */
const WARM=['#ffcf7a','#ffb95e','#ffe0a0'];
const flowerBox=(g,y,cols)=>{const R=g.B.R;g.box('wood','#6b4226',0,y,.16,.8,.14,.2);for(let i=0;i<5;i++)g.ball('leaf',R()<.45?'#4f7d35':cols[R()*cols.length|0],-.32+i*.16,y+.2,.17,.2,.18,.2,0)};
const windowAt=(g,o)=>{const R=g.B.R,w=o.ww||.62,h=o.wh||.98;
  g.box('plain',o.trim,0,-.06,.02,w+.2,h+.16,.08);
  if(o.arch){g.put('plain',o.trim,P.arch(),0,h-.02,.02,w+.2,w+.2,.08);}
  const lit=R()<o.lit;g.box(lit?'glow':'plain',lit?WARM[R()*3|0]:'#27374a',0,0,.045,w,h,.06);
  if(o.arch)g.put(lit?'glow':'plain',lit?WARM[0]:'#27374a',P.arch(),0,h-.02,.05,w,w,.06);
  g.box('plain',o.trim,0,h*.5,.06,w,.045,.06);g.box('plain',o.trim,0,0,.06,.045,h,.06);
  if(o.shut){const open=R()<.8?1:0;for(const s of[-1,1])g.box('wood',o.shut,open?s*(w/2+w*.27):s*w*.25,-.02,open?.05:.1,w*.5,h+.04,.05)}
  g.box('plain',o.trim,0,-.14,.08,w+.3,.09,.2);
  if(R()<o.flowers)flowerBox(g,-.12,o.fl||['#d8324a','#e8628a','#f3b63f'])};
const doorAt=(g,o)=>{const R=g.B.R;g.box('stone','#b9ad9b',0,0,.14,1.5,.14,.6);g.box('plain',o.trim,0,.1,.03,1.18,1.95,.1);g.put('plain',o.trim,P.arch(),0,2.02,.03,1.18,1.0,.1);
  g.box('wood',o.door||'#5a3420',0,.12,.07,.92,1.85,.08);g.put('wood',o.door||'#5a3420',P.arch(),0,1.94,.07,.92,.8,.08);g.orb('plain','#d9b25a',.3,1,.14,.09)};
const awning=(g,w,a,b)=>{const n=Math.round(w/.35);for(let i=0;i<n;i++)g.box('plain',i%2?a:b,-w/2+(i+.5)*w/n,2.25,.55,w/n,.05,1.2,0,.38)};
const lantern=(g,x,y,z)=>{g.box('plain','#2a2522',x,y,z,.05,.05,.4);g.box('plain','#2a2522',x,y-.02,z+.2,.2,.05,.2);g.box('glow','#ffd27a',x,y-.26,z+.2,.15,.24,.15);g.B.lamps.push(new THREE.Vector3(x,y-.15,z+.35).applyMatrix4(g.M))};
const sign=(g,x,col)=>{g.box('plain','#2a2522',x,2.75,.4,.05,.05,.8);g.cyl('wood',col,x,2.35,.62,.62,.07,{rz:Math.PI/2,s:14});g.B.R()};
const house=(g,o)=>{const R=g.B.R,{w,d,fl}=o,fh=o.fh||2.3,h=fl*fh+.35;
  const wallM=o.wallMat||'plaster';
  g.box(wallM,o.wall,0,0,0,w,h,d);g.box('stone',o.base||'#a89c8a',0,0,0,w+.14,.5,d+.14);
  if(o.quoin)for(const[a,b]of[[1,1],[1,-1],[-1,1]])for(let y=.5;y<h-.3;y+=.5)g.box('plain',o.trim,a*w/2,y,b*d/2,y%1<.5?.42:.3,.26,y%1<.5?.3:.42);
  if(o.timber){g.box('wood',o.timber,0,fh+.2,0,w+.1,h-fh-.2,d+.1)}
  if(o.band)for(let f=1;f<fl;f++)g.box('plain',o.trim,0,f*fh+.18,0,w+.12,.12,d+.12);
  const nz=Math.max(1,Math.floor((w-.6)/1.65)),nx=Math.max(1,Math.floor((d-.6)/1.65)),df=o.front||'z',dz=df==='z'?Math.floor(nz/2):-1,dx=df==='x'?Math.floor(nx/2):-1;
  for(let f=0;f<fl;f++){const y=f*fh+1.05;
    for(let i=0;i<nz;i++){const x=(i-(nz-1)/2)*(w-.4)/nz,s=g.sub(x,0,d/2+(o.timber&&f?.05:0));if(f===0&&i===dz){doorAt(s,o);continue}if(R()<.94)windowAt(s.sub(0,y,0),o);
      if(f&&o.balc&&R()<o.balc)balcony(s.sub(0,f*fh+.25,0),o)}
    for(let i=0;i<nx;i++){const z=-(i-(nx-1)/2)*(d-.4)/nx,s=g.sub(w/2+(o.timber&&f?.05:0),0,z,Math.PI/2);if(f===0&&i===dx){doorAt(s,o);continue}if(R()<.94)windowAt(s.sub(0,y,0),o);
      if(f&&o.balc&&R()<o.balc*.8)balcony(s.sub(0,f*fh+.25,0),o)}}
  const fs=df==='z'?g.sub(0,0,d/2):g.sub(w/2,0,0,Math.PI/2),fw=df==='z'?w:d;
  if(o.awn)awning(fs,Math.min(fw-.6,3.4),o.awn,'#f3ead8');
  if(o.sign)sign(fs,fw/2-.5,o.sign);
  if(o.lamp)lantern(fs,-Math.min(1,fw/2-.35),2.6,.1);
  if(o.ivy){for(let i=0;i<22;i++)g.ball('leaf',R()<.2?'#9b3f6e':'#4d6f33',w/2*(1-R()*R()*.9),R()*h*.95,d/2+.06,.7,.6,.25,0)}
  if(o.roof==='flat'){g.box('plain',o.trim,0,h,0,w+.3,.3,d+.3);g.box('slab','#c7b79c',0,h+.3,0,w-.1,.05,d-.1);
    for(const[a,b,W,D]of[[0,d/2,w+.1,.2],[w/2,0,.2,d+.1],[0,-d/2,w+.1,.2],[-w/2,0,.2,d+.1]])g.box(wallM,o.wall,a,h+.3,b,W,.5,D);
    if(R()<.7)for(let i=0;i<3;i++){const x=(R()-.5)*(w-1),z=(R()-.5)*(d-1);g.cyl('plain','#b5613a',x,h+.35,z,.45,.4,{t:1.2,s:8});g.ball('leaf','#4f7d35',x,h+1,z,.7,.8,.7)}}
  else{const ov=o.over||.45,rh=o.rh||Math.min(w,d)*.32,ridge=w>=d;
    g.box('wood','#5a3d28',0,h-.02,0,w+ov*1.7,.12,d+ov*1.7);
    if(o.roof==='hip')g.put('tile',o.rc,P.hip(),0,h+.08,0,w+ov*2,rh,d+ov*2);
    else if(ridge){g.put('tile',o.rc,P.gable(),0,h+.08,0,d+ov*2,rh,w+ov*2,Math.PI/2);g.put(o.timber?'wood':wallM,o.timber||o.wall,P.gable(),0,h+.06,0,d,rh*.86,w+ov*2+.02,Math.PI/2)}
    else{g.put('tile',o.rc,P.gable(),0,h+.08,0,w+ov*2,rh,d+ov*2);g.put(o.timber?'wood':wallM,o.timber||o.wall,P.gable(),0,h+.06,0,w,rh*.86,d+ov*2+.02)}
    if(o.snow){if(ridge)g.put('snow','#f4f8ff',P.gable(),0,h+.24,0,d+ov*2+.1,rh,w+ov*2-.12,Math.PI/2);else g.put('snow','#f4f8ff',P.gable(),0,h+.24,0,w+ov*2+.1,rh,d+ov*2-.12)}
    const cx=(R()-.5)*w*.5,cz=(R()-.5)*d*.3;g.box('stone','#a88f7a',cx,h,cz,.6,rh+.7,.6);g.box('plain','#7d4c36',cx,h+rh+.7,cz,.75,.12,.75);
    if(o.snow)g.box('snow','#ffffff',cx,h+rh+.8,cz,.7,.12,.7);
    if(R()<.35)g.B.smoke.push(new THREE.Vector3(cx,h+rh+1,cz).applyMatrix4(g.M))}
  return h};
const balcony=(g,o)=>{const R=g.B.R;g.box('stone','#b9ad9b',0,-.02,.4,1.5,.12,.8);for(let i=0;i<7;i++)g.box('plain','#2d2a2b',-.7+i*.233,.1,.78,.035,.75,.035);g.box('plain','#2d2a2b',0,.82,.78,1.46,.05,.05);for(const s of[-1,1])g.box('plain','#2d2a2b',s*.72,.82,.4,.05,.05,.76);if(R()<.5)flowerBox(g.sub(0,0,.65),.1,['#d8324a','#e8628a','#f3b63f'])};

/* ---------- rośliny i rekwizyty ---------- */
const T={
  pine(g,s=1,snow){const R=g.B.R,c=['#24503a','#2c5c3f','#1f4634'][R()*3|0];g.cyl('wood','#5b3b26',0,0,0,.35*s,1*s,{s:7});for(let i=0;i<5;i++){const w=(2.6-i*.45)*s,y=(.6+i*.72)*s;g.cone('leaf',c,0,y,0,w,1.25*s,9);if(snow)g.cone('snow','#f3f8ff',0,y+.34*s,0,w*.76,.95*s,9)}},
  cypress(g,s=1){g.cyl('wood','#5b3b26',0,0,0,.25,.6,{s:6});for(let i=0;i<5;i++)g.ball('leaf','#2f5230',0,(.9+i*.85)*s,0,(1.1-Math.abs(i-1.3)*.17)*s,1.5*s,(1.1-Math.abs(i-1.3)*.17)*s)},
  umbrella(g,s=1){const R=g.B.R;g.cyl('wood','#7a4f35',0,0,0,.42*s,4.4*s,{s:7,t:.6});for(let i=0;i<4;i++)g.cyl('wood','#7a4f35',0,3.3*s,0,.16*s,1.6*s,{s:5,rz:.8*Math.cos(i*1.6),rx:.8*Math.sin(i*1.6)});for(let i=0;i<9;i++){const a=i*.7,r=i?1.5*s:0;g.ball('leaf',i%3?'#3f6a35':'#4d7a3c',Math.cos(a)*r,(4.9+R()*.3)*s,Math.sin(a)*r,2*s,.95*s,2*s)}},
  olive(g,s=1){const R=g.B.R;g.cyl('wood','#75675a',0,0,0,.75*s,1*s,{s:7,t:.6});g.cyl('wood','#75675a',.12,.8*s,0,.4*s,1.2*s,{s:6,t:.6,rz:-.5});g.cyl('wood','#75675a',-.12,.8*s,0,.4*s,1.2*s,{s:6,t:.6,rz:.55});for(let i=0;i<8;i++)g.ball('leaf',i%2?'#7f9268':'#95a67c',(R()-.5)*2.2*s,(1.9+R()*.9)*s,(R()-.5)*2*s,1.3*s,1*s,1.3*s)},
  tree(g,s=1,c='#4f7d35',fruit){const R=g.B.R;g.cyl('wood','#6b4a32',0,0,0,.32*s,1.4*s,{s:7,t:.7});for(let i=0;i<7;i++)g.ball('leaf',c,(R()-.5)*1.3*s,(1.7+R()*.9)*s,(R()-.5)*1.3*s,1.25*s,1.1*s,1.25*s);if(fruit)for(let i=0;i<16;i++){const a=R()*6.3,b=R()*2-.6;g.orb('plain',fruit,Math.cos(a)*1.05*s,(2.1+b*.7)*s,Math.sin(a)*1.05*s,.2*s,.24*s)}},
  bush(g,s=1,c='#4f7d35',f){const R=g.B.R;for(let i=0;i<4;i++)g.ball('leaf',c,(R()-.5)*.8*s,.3*s,(R()-.5)*.8*s,.8*s,.7*s,.8*s);if(f)for(let i=0;i<8;i++)g.orb('plain',f,(R()-.5)*1.1*s,(.45+R()*.25)*s,(R()-.5)*1.1*s,.14*s)},
  cactus(g,s=1){const R=g.B.R;for(let i=0;i<9;i++){const y=.35+(i/3|0)*.6,x=(R()-.5)*(.5+y*.6),z=(R()-.5)*(.4+y*.5);g.put('plain','#6e9a56',P.orb(),x*s,y*s,z*s,.62*s,.78*s,.16*s,R()*3,0,(R()-.5)*.7);if(i>4)g.orb('plain',i%2?'#d8463a':'#f0a63a',x*s,(y+.42)*s,z*s,.17*s,.24*s)}},
  rock(g,s=1,c='#8f8a84'){g.ball('rock',c,0,.2*s,0,1.3*s,1*s,1.1*s,1)},
};
const X={
  lamp(g){g.cyl('plain','#26262b',0,0,0,.34,.22,{s:8});g.cyl('plain','#26262b',0,.2,0,.11,2.7,{s:8});g.cyl('plain','#26262b',0,2.9,0,.34,.07,{s:6});g.cyl('glow','#ffd98a',0,2.97,0,.26,.42,{s:6,t:1.2});g.cone('plain','#26262b',0,3.38,0,.46,.28,6);g.B.lamps.push(new THREE.Vector3(0,3.1,0).applyMatrix4(g.M))},
  bench(g){g.box('wood','#8a5a34',0,.42,0,1.7,.08,.5);g.box('wood','#8a5a34',0,.6,-.24,1.7,.45,.07);for(const s of[-1,1])g.box('plain','#2d2a2b',s*.7,0,0,.08,.45,.45)},
  barrel(g){g.cyl('wood','#8a5a34',0,0,0,.7,.9);g.cyl('plain','#3a3434',0,.18,0,.74,.07);g.cyl('plain','#3a3434',0,.65,0,.74,.07)},
  crate(g,c){const R=g.B.R;g.box('wood','#a97c4b',0,0,0,.8,.5,.6);if(c)for(let i=0;i<9;i++)g.orb('plain',c,(R()-.5)*.6,.52,(R()-.5)*.42,.2)},
  pot(g,f='#d8324a'){g.cyl('plain','#b5613a',0,0,0,.42,.45,{t:1.3,s:10});g.ball('leaf','#4f7d35',0,.65,0,.7,.55,.7);for(let i=0;i<6;i++)g.orb('plain',f,Math.cos(i)*.25,.75+(i%2)*.12,Math.sin(i)*.25,.15)},
  stall(g,a='#c3142d',goods=['#e8a13a','#c43d2f','#6f9a45']){const R=g.B.R;g.box('wood','#8a5a34',0,0,0,2.6,.9,1.1);for(const x of[-1.2,1.2])for(const z of[-.6,.6])g.box('wood','#6b4226',x,0,z,.09,2.4,.09);
    const n=8;for(let i=0;i<n;i++)g.box('plain',i%2?a:'#f6eedd',-1.4+(i+.5)*2.8/n,2.35,.1,2.8/n,.06,1.9,0,.22);
    for(let k=0;k<goods.length;k++)for(let i=0;i<7;i++)g.orb('plain',goods[k],-1+k*2/Math.max(1,goods.length-1)+(R()-.5)*.55,.98+R()*.1,(R()-.5)*.8,.24)},
  table(g,c='#c3142d'){g.cyl('wood','#6b4226',0,0,0,.12,.75,{s:6});g.cyl('plain','#f6f1e6',0,.74,0,1.05,.05,{s:16});g.cyl('plain','#ffffff',.2,.79,.1,.14,.1,{s:8});g.cyl('plain','#7d1f2b',-.2,.79,-.1,.1,.24,{s:8});
    for(const a of[.3,2.4,4.5]){const x=Math.cos(a)*.95,z=Math.sin(a)*.95;g.box('wood','#8a5a34',x,.42,z,.42,.06,.42,-a);g.box('wood','#8a5a34',x+Math.cos(a)*.2,.42,z+Math.sin(a)*.2,.05,.5,.4,-a);g.box('wood','#6b4226',x,0,z,.3,.42,.3,-a)}
    if(c){g.cyl('plain','#e9e2d2',0,.7,0,.07,1.9,{s:6});g.cone('plain',c,0,2.3,0,2.7,.6,8)}},
  fountain(g,s=1,top){g.cyl('stone','#cfc4b2',0,0,0,5*s,.55,{s:20});g.cyl('stone','#b9ad9b',0,.5,0,5.3*s,.14,{s:20});g.cyl('water','#5fb4c4',0,.6,0,4.6*s,.06,{s:20});
    g.cyl('stone','#cfc4b2',0,.5,0,.9*s,1.3*s,{s:10,t:.7});g.cyl('stone','#cfc4b2',0,1.7*s,0,1.2*s,.35*s,{s:14,t:1.9});g.cyl('water','#7cc7d4',0,2.03*s,0,1.9*s,.05,{s:14});g.cyl('stone','#cfc4b2',0,2*s,0,.4*s,.8*s,{s:8});g.orb('stone','#d9cfbe',0,3*s,0,.7*s);if(top)top(g.sub(0,3.2*s,0));g.B.jets.push(new THREE.Vector3(0,3.2*s,0).applyMatrix4(g.M))},
  well(g){g.cyl('stone','#d6cbb8',0,0,0,1.9,.3,{s:8});g.cyl('stone','#d6cbb8',0,.3,0,1.4,.85,{s:8,t:1.12});g.cyl('plain','#1c2530',0,1.1,0,1.1,.08,{s:8});for(const s of[-1,1])g.cyl('plain','#2d2a2b',s*.65,1.1,0,.07,1.2,{s:6});g.put('plain','#2d2a2b',P.ring(.05),0,2.25,0,1.35,.9,.9);},
  boat(g,c='#2a5d84',l=3.2){g.put('wood',c,P.orb(),0,.08,0,1.35,.9,l);g.put('wood','#caa877',P.orb(),0,.28,0,1.05,.55,l*.86);g.box('wood','#8a5a34',0,.42,.3,1.1,.07,.3);g.box('wood','#8a5a34',0,.42,-.6,.9,.07,.3)},
  gondola(g){const c='#17181f';for(let i=-8;i<=8;i++){const t=i/8,w=1.15*(1-t*t*.88),y=Math.pow(Math.abs(t),3)*1.15;g.box('wood',c,0,y-.05,t*3.4,w,.42,.46);if(Math.abs(t)<.75)g.box('plain','#7d1a28',0,y+.3,t*3.4,w*.72,.1,.46)}
    g.box('plain','#c9ced6',0,1.15,3.55,.07,1,.28);for(let i=0;i<4;i++)g.box('plain','#c9ced6',0,1.3+i*.2,3.75,.06,.08,.35);g.box('plain','#b8902f',0,.45,-1.2,.95,.7,.25);g.cyl('wood','#8a5a34',.9,.2,-2,.07,4.4,{s:5,rx:.7,rz:.2})},
  pole(g,a='#c3142d'){for(let i=0;i<9;i++)g.cyl('plain',i%2?a:'#f6eedd',0,-1+i*.42,0,.2,.42,{s:8});g.orb('plain','#d9b25a',0,2.85,0,.3)},
  column(g,h=3.4,broken){g.box('stone','#d9ccb4',0,0,0,.95,.22,.95);for(let i=0;i<Math.round(h/.7);i++)g.cyl('plain','#e2d6bf',(broken&&i*.02)||0,.22+i*.7,0,.66-i*.015,.7,{s:14});if(!broken){g.box('stone','#d9ccb4',0,.22+Math.round(h/.7)*.7,0,.95,.26,.95)}},
  xmas(g){g.cyl('wood','#5b3b26',0,0,0,.6,1.2);for(let i=0;i<7;i++)g.cone('leaf','#245539',0,.8+i*.95,0,4.6-i*.6,1.7,12);for(let i=0;i<90;i++){const t=i/90,a=i*2.4,r=2.15*(1-t)+.12;g.orb('glow',['#ffd86b','#ff6a5a','#7fd4ff','#fff3c4'][i%4],Math.cos(a)*r,1+t*7,Math.sin(a)*r,.17)}for(let i=0;i<5;i++)g.put('glow','#ffe27a',P.cone(4),0,8.4,0,.3,.65,.12,0,0,i*Math.PI*2/5);for(const[x,z,c]of[[1.7,1.2,'#c3142d'],[2.2,.2,'#2f6b4f'],[.6,2.1,'#d9b25a']]){g.box('plain',c,x,0,z,.6,.5,.6);g.box('plain','#fff',x,0,z,.12,.52,.62)}g.B.lamps.push(new THREE.Vector3(0,3.5,0).applyMatrix4(g.M))},
  snowman(g){g.orb('snow','#fff',0,.45,0,1.1,1);g.orb('snow','#fff',0,1.2,0,.78);g.orb('snow','#fff',0,1.72,0,.52);g.cone('plain','#e8782a',.2,1.66,.2,.1,.3,6);g.cyl('plain','#1d1d22',0,1.93,0,.62,.05);g.cyl('plain','#1d1d22',0,1.95,0,.38,.36);g.cyl('plain','#c3142d',0,1.46,0,.6,.13)},
  laundry(g,l=6,y=5){const R=g.B.R;g.box('plain','#e9e2d2',0,y,0,l,.025,.025);for(let x=-l/2+.6;x<l/2-.4;x+=.75)g.box('plain',['#f7f3ea','#d8324a','#4c86a8','#f0c33c','#f7f3ea','#7fa35a'][R()*6|0],x,y-.75,0,.55,.75,.03)},
  scooter(g,c='#e0632e'){for(const z of[-.62,.62])g.cyl('plain','#1d1d22',0,.28,z,.5,.14,{rz:Math.PI/2,s:14});g.put('plain',c,P.orb(),0,.62,-.42,.55,.62,.95);g.box('plain',c,0,.3,.12,.42,.08,.7);g.box('plain',c,0,.35,.5,.5,.75,.1,0,-.2);g.box('plain','#3a2a22',0,.88,-.35,.36,.12,.8);g.box('plain','#c9ced6',0,1.12,.38,.72,.06,.08);g.orb('glow','#fff3c4',0,.98,.55,.2);},
  cat(g,c='#c98b4a'){g.orb('plain',c,0,.2,0,.3,.3,.55);g.orb('plain',c,0,.42,.27,.26);for(const s of[-1,1])g.cone('plain',c,s*.08,.5,.27,.09,.14,4);g.cyl('plain',c,0,.2,-.25,.07,.5,{s:5,rx:-.5})},
  statue(g){g.box('stone','#b9ad9b',0,0,0,1.5,1.3,1.5);g.box('stone','#cfc4b2',0,1.3,0,1.7,.15,1.7);for(const s of[-1,1])g.cyl('plain','#efe9dd',s*.2,1.45,0,.28,1.3,{s:8,rz:s*.06});g.cyl('plain','#efe9dd',0,2.6,0,.6,1,{s:10,t:1.25});g.orb('plain','#efe9dd',.04,3.95,0,.46,.55);g.cyl('plain','#efe9dd',-.42,2.6,0,.18,1,{s:6});g.cyl('plain','#efe9dd',.42,3,.1,.18,.7,{s:6,rz:-.4});g.ball('plain','#dcd4c4',0,4.1,-.03,.52,.4,.5)},
  cart(g){g.box('wood','#a97c4b',0,.6,0,1.5,.5,1);for(const s of[-1,1])g.put('wood','#6b4226',P.ring(.07),0,.5,s*.6,1,1,1);g.cyl('wood','#6b4226',1.2,.62,0,.08,1.3,{rz:1.3,s:5})},
  wall(g,l=4,c='#d6cdbd'){g.box('stone',c,0,0,0,l,.85,.5);for(let i=0;i<l/.55;i++)g.ball('rock',c,-l/2+.3+i*.55,.9,0,.62,.34,.6,0)},
};
window.SWIAT={MAP,H,rng,hash,noise,fbm,lerp,clamp,smooth,TEX,textures,canvas,U,patch,Batch,Pen,P,house,balcony,windowAt,doorAt,awning,lantern,T,X};
}
