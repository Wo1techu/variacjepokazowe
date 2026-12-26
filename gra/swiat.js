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
  make('shingle',256,(g,n,R)=>{g.fillStyle=gray(60);g.fillRect(0,0,n,n);const h=n/9;for(let j=0;j<9;j++){let x=-R()*20;while(x<n){const w=16+R()*18,v=120+R()*95,q=g.createLinearGradient(0,j*h,0,j*h+h);q.addColorStop(0,gray(v*.5));q.addColorStop(.3,gray(v));q.addColorStop(1,gray(v*.85));g.fillStyle=q;g.fillRect(x+1,j*h,w-1.5,h-1-R()*4);x+=w}}grain(g,n,46,8)});
  make('thatch',256,(g,n,R)=>{g.fillStyle=gray(120);g.fillRect(0,0,n,n);for(let i=0;i<4200;i++){const x=R()*n,y=R()*n,v=90+R()*150;g.strokeStyle=`rgba(${v|0},${v|0},${v*.9|0},.55)`;g.lineWidth=.8+R();g.beginPath();g.moveTo(x,y);g.lineTo(x+(R()-.5)*7,y+12+R()*20);g.stroke()}for(let j=0;j<4;j++){const q=g.createLinearGradient(0,j*64,0,j*64+64);q.addColorStop(0,'rgba(0,0,0,.42)');q.addColorStop(.25,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,j*64,n,64)}});
  make('lead',128,(g,n)=>{g.fillStyle=gray(236);g.fillRect(0,0,n,n);for(let j=0;j<4;j++)for(let i=0;i<4;i++){g.fillStyle=`rgba(${i*j%3?255:120},${200},${230},.16)`;g.fillRect(i*32,j*32,32,32)}g.strokeStyle='#15110f';g.lineWidth=5;for(let i=-4;i<9;i++){g.beginPath();g.moveTo(i*32,0);g.lineTo(i*32+n,n);g.moveTo(i*32,0);g.lineTo(i*32-n,n);g.stroke()}});
  make('rubble',512,(g,n,R)=>{g.fillStyle=gray(118);g.fillRect(0,0,n,n);grain(g,n,40,14);for(let j=0;j<15;j++){let x=0;const y=j*n/15;while(x<n-6){let w=22+R()*40;if(n-x-w<18)w=n-x;const v=150+R()*85,h=n/15-3+R()*4;for(const o of[0,-n]){const X=x+o+1.5,Y=y+(R()-.5)*3,q=g.createLinearGradient(X,Y,X+w*.2,Y+h);q.addColorStop(0,gray(Math.min(255,v+30)));q.addColorStop(.5,gray(v));q.addColorStop(1,gray(v-55));g.fillStyle=q;g.beginPath();const k=7+R()*5;g.moveTo(X+k,Y);g.lineTo(X+w-3-k*R(),Y+R()*3);g.quadraticCurveTo(X+w-3,Y,X+w-3,Y+k);g.lineTo(X+w-3-R()*3,Y+h-k);g.quadraticCurveTo(X+w-4,Y+h,X+w-3-k,Y+h);g.lineTo(X+k,Y+h-R()*3);g.quadraticCurveTo(X,Y+h,X,Y+h-k);g.lineTo(X,Y+k);g.quadraticCurveTo(X,Y,X+k,Y);g.fill()}x+=w}}grain(g,n,44,10)});
  make('cloth',128,(g,n)=>{g.fillStyle=gray(225);g.fillRect(0,0,n,n);for(let i=0;i<n;i+=2){g.fillStyle=`rgba(0,0,0,${i%4?.05:.13})`;g.fillRect(i,0,1,n);g.fillRect(0,i,n,1)}grain(g,n,26,5)});
  make('plain',128,(g,n)=>{g.fillStyle=gray(228);g.fillRect(0,0,n,n);grain(g,n,24,6)});
};

/* ---------- wspólne dopiski do shaderów: mgła wojny, zapomnienie, prześwit nad bohaterem ---------- */
const U={uDziura:{value:0},uKto:{value:Array.from({length:6},()=>new THREE.Vector4(1e3,1e3,1e3,1e3))},uFow:{value:null},uHero:{value:new THREE.Vector3()},uCam:{value:new THREE.Vector3(1,.86,1).normalize()},uTime:{value:0},uMap:{value:MAP}};
const patch=(m,see=true,extra)=>{m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
  s.vertexShader='varying vec3 vWp;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n vWp=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader='varying vec3 vWp;uniform sampler2D uFow;uniform vec3 uHero,uCam;uniform float uTime,uDziura,uMap;uniform vec4 uKto[6];\n'+s.fragmentShader
   .replace('#include <clipping_planes_fragment>',see?`#include <clipping_planes_fragment>
     if(uDziura>.5&&vWp.y>uHero.y-.86)for(int i=0;i<6;i++){vec4 k=uKto[i];if(vWp.x>k.x&&vWp.z>k.y&&vWp.x<k.z&&vWp.z<k.w)discard;}`:'#include <clipping_planes_fragment>')
   .replace('#include <fog_fragment>',`vec4 fw=texture2D(uFow,vec2((vWp.x+${H}.)/uMap,1.-(vWp.z+${H}.)/uMap));
     float gr=dot(gl_FragColor.rgb,vec3(.3,.59,.11));
     gl_FragColor.rgb=mix(vec3(gr*.88,gr*.93,gr*1.04)*.92+vec3(.02,.025,.045),gl_FragColor.rgb,fw.g);
     gl_FragColor.rgb=mix(gl_FragColor.rgb*.2+vec3(.022,.02,.034),gl_FragColor.rgb,fw.r);`);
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
const UVS={stone:.5,cobble:.25,slab:.25,plaster:.22,tile:.5,wood:.6,leaf:.55,rock:.2,plain:.5,snow:.2,glow:1,shingle:.5,thatch:.4,lead:1.3,leadlit:1.3,rubble:.24,cloth:.8,rug:.36,rug2:.36,dirt:.25,grass:.25};
const _v=new THREE.Vector3(),_n=new THREE.Vector3(),_c=new THREE.Color(),_e=new THREE.Euler(),_q=new THREE.Quaternion(),_s=new THREE.Vector3(),_m=new THREE.Matrix4();
class Batch{
  constructor(seed=1){this.b={};this.R=rng(seed);this.things=[];this.deep=0;this.cards=[];this.paint=false}
  add(mat,color,geo,M,sx,sy,sz,jit=.05){
    const t=this.b[mat]||(this.b[mat]={p:[],n:[],u:[],c:[]}),k=UVS[mat]||.5,{p,n}=geo;
    _c.set(color).convertSRGBToLinear();const j=1+(this.R()-.5)*2*jit,r=_c.r*j,g=_c.g*j,b=_c.b*j;
    const N=new THREE.Matrix3().getNormalMatrix(M),ox=this.R()*3;
    for(let i=0;i<p.length;i+=3){
      const lx=p[i]*sx,ly=p[i+1]*sy,lz=p[i+2]*sz;
      _v.set(p[i],p[i+1],p[i+2]).applyMatrix4(M);_n.set(n[i],n[i+1],n[i+2]).applyMatrix3(N).normalize();
      t.p.push(_v.x,_v.y,_v.z);t.n.push(_n.x,_n.y,_n.z);
      const ax=Math.abs(n[i]/sx),ay=Math.abs(n[i+1]/sy),az=Math.abs(n[i+2]/sz);
      if(mat==='tile'||mat==='shingle'||mat==='thatch'){if(ax>az)t.u.push(lz*k,ly*k*1.7);else t.u.push(lx*k,ly*k*1.7)}
      else if(ay>=ax&&ay>=az)t.u.push(lx*k+ox,lz*k);else if(ax>az)t.u.push(lz*k+ox,ly*k);else t.u.push(lx*k+ox,ly*k);
      t.c.push(r,g,b)}
  }
  at(x=0,y=0,z=0,ry=0,s=1){return new Pen(this,new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,ry,0)),new THREE.Vector3(s,s,s)))}
  build(mats){const g=new THREE.Group();for(const k in this.b){const t=this.b[k],q=new THREE.BufferGeometry();
    q.setAttribute('position',new THREE.Float32BufferAttribute(t.p,3));q.setAttribute('normal',new THREE.Float32BufferAttribute(t.n,3));
    q.setAttribute('uv',new THREE.Float32BufferAttribute(t.u,2));q.setAttribute('color',new THREE.Float32BufferAttribute(t.c,3));
    const m=new THREE.Mesh(q,mats[k]);m.userData.k=k;m.castShadow=m.receiveShadow=k!=='glow'&&k!=='leadlit';if(k==='spray')m.castShadow=false;g.add(m)}return g}
}
class Pen{
  constructor(B,M){this.B=B;this.M=M}
  // Zapamiętuje, które trójkąty należą do rzeczy o danym słowie, żeby dało się ją kliknąć i podświetlić
  tag(w,draw){const B=this.B,b=B.b,from={};if(!w){draw(this);return this}for(const k in b)from[k]=b[k].p.length;B.deep++;const i=B.things.length;B.things.push(null);draw(this);const r=[];for(const k in b)if(b[k].p.length>(from[k]||0))r.push([k,from[k]||0,b[k].p.length]);B.things[i]={w,r,d:B.deep--};return this}
  sub(x=0,y=0,z=0,ry=0,rx=0,rz=0,s=1){return new Pen(this.B,this.M.clone().multiply(_m.compose(_v.set(x,y,z),_q.setFromEuler(_e.set(rx,ry,rz)),_s.set(s,s,s))))}
  put(mat,col,geo,x,y,z,sx,sy,sz,ry=0,rx=0,rz=0,jit){this.B.add(mat,col,geo,this.M.clone().multiply(_m.compose(_v.set(x,y,z),_q.setFromEuler(_e.set(rx,ry,rz)),_s.set(sx,sy,sz))),sx,sy,sz,jit);return this}
  box(m,c,x,y,z,w,h,d,ry,rx,rz){return this.put(m,c,P.box(),x,y,z,w,h,d,ry,rx,rz)}
  cyl(m,c,x,y,z,w,h,o={}){return this.put(m,c,P.cyl(o.s||12,o.t??1),x,y,z,w,h,o.d||w,o.ry,o.rx,o.rz)}
  cone(m,c,x,y,z,w,h,s=10){return this.put(m,c,P.cone(s),x,y,z,w,h,w)}
  ball(m,c,x,y,z,w,h=w,d=w,k=1){return this.put(m,c,P.ball(k),x,y,z,w,h,d,this.B.R()*6)}
  orb(m,c,x,y,z,w,h=w,d=w){return this.put(m,c,P.orb(),x,y,z,w,h,d)}
  half(m,c,x,y,z,w,h=w/2,s=12){return this.put(m,c,P.half(s),x,y,z,w,h*2,w)}
}

window.SWIAT={MAP,H,rng,hash,noise,fbm,lerp,clamp,smooth,TEX,textures,make,grain,canvas,U,patch,Batch,Pen,P};
}
