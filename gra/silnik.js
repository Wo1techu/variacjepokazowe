// Silnik: scena izometryczna, chodzenie, mgła wojny, portrety, minimapa.
{
const {MAP,H,TEX,textures,canvas,U,patch,Batch,P,X,rng,fbm,lerp,clamp,smooth}=SWIAT;
const {M,Site,bridgeMesh}=MIASTA;
const phone=matchMedia('(pointer:coarse)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const DIR=new THREE.Vector3(1,.86,1).normalize(),COLD=new THREE.Vector2();
const E={ready:false,town:null,paused:false,hero:null,npcs:[],on:{},view:phone?13.6:12,ride:false,pixel:false};
let R3,scene,cam,mats,charMats,root,box,sunL,hemiL,heroL,lampLs=[],glow,snow,puffs,gulls=[],walkers=[],labels,S,def,grid,path=[],goal=null,keys={},holdPt=null,macro,maskC,depthC,exp,sat,fow,fowT,mini,miniBase,time=0,last=0,cellsSeen,stepT=0,hidden=false,smooths=new THREE.Vector3(),burst=[];
const GN=128,GC=MAP/GN; // siatka przejść

const mkMats=(see,pat=true)=>{const o={};const phong=(k,tex,x={})=>{const m=new THREE.MeshPhongMaterial({map:TEX[tex],vertexColors:true,shininess:x.sh??6,specular:x.sp??0x111111,...x.o});if(x.bump&&!phone){m.bumpMap=TEX[tex];m.bumpScale=x.bump}o[k]=pat?patch(m,see):m};
  phong('plain','plain');phong('plaster','plaster',{bump:.02});phong('stone','stone',{bump:.05});phong('slab','slab',{bump:.05});phong('cobble','cobble',{bump:.06});phong('dirt','dirt');phong('tile','tile',{bump:.07});phong('wood','wood',{bump:.03});phong('leaf','leaf',{o:{flatShading:false}});phong('rock','rock',{bump:.08});phong('snow','snow',{sh:30,sp:0x334455});phong('rubble','rubble',{bump:.09});phong('shingle','shingle',{bump:.07});phong('thatch','thatch',{bump:.06});phong('cloth','cloth');phong('rug','rug');phong('rug2','rug2');phong('spray','spray',{sh:2,sp:0x050505,o:{alphaTest:.42,side:THREE.DoubleSide}});phong('lead','lead',{sh:70,sp:0x667788});
  const lm=new THREE.MeshBasicMaterial({vertexColors:true,map:TEX.lead});o.leadlit=pat?patch(lm,see,s=>0):lm;
  const g=new THREE.MeshBasicMaterial({vertexColors:true});o.glow=pat?patch(g,see):g;
  const w=new THREE.MeshPhongMaterial({vertexColors:true,shininess:80,specular:0x99aabb,transparent:true,opacity:.85});o.water=pat?patch(w,false):w;return o};

E.init=(el,cb)=>{box=el;Object.assign(E.on,cb);
  try{R3=new THREE.WebGLRenderer({antialias:!phone,powerPreference:'high-performance'})}catch(e){return false}
  textures();R3.outputEncoding=THREE.sRGBEncoding;R3.toneMapping=THREE.ACESFilmicToneMapping;R3.shadowMap.enabled=true;R3.shadowMap.type=THREE.PCFSoftShadowMap;R3.shadowMap.autoUpdate=false;
  el.appendChild(R3.domElement);R3.domElement.id='swiat';R3.domElement.tabIndex=0;R3.domElement.setAttribute('aria-label','Mapa miasta. Idź strzałkami albo kliknięciem. Te same lekcje otworzysz z planu kursu.');
  labels=document.createElement('div');labels.className='labels';el.appendChild(labels);
  scene=new THREE.Scene();cam=new THREE.OrthographicCamera(-1,1,1,-1,1,260);mats=mkMats(true);charMats=mkMats(false);
  sunL=new THREE.DirectionalLight(0xffffff,1);sunL.castShadow=true;const q=phone?2048:3072;sunL.shadow.mapSize.set(q,q);const c=sunL.shadow.camera;c.left=c.bottom=-44;c.right=c.top=44;c.near=5;c.far=190;sunL.shadow.bias=-.0007;sunL.shadow.normalBias=.05;
  hemiL=new THREE.HemisphereLight(0xffffff,0x888888,.6);heroL=new THREE.PointLight(0xffb765,1,14,1.6);scene.add(sunL,sunL.target,hemiL,heroL);
  for(let i=0;i<(phone?2:4);i++){const l=new THREE.PointLight(0xffa850,0,10,1.7);l.userData={at:null};lampLs.push(l);scene.add(l)}
  exp=canvas(128);sat=canvas(128);fow=canvas(128);fowT=new THREE.CanvasTexture(fow);U.uFow.value=fowT;
  const gl=canvas(64),g=gl.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.25,'rgba(255,255,255,.55)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);E.dot=new THREE.CanvasTexture(gl);
  marker=new THREE.Mesh(new THREE.RingGeometry(.28,.4,24).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0xffd86b,transparent:true,depthTest:false}));marker.renderOrder=5;marker.visible=false;scene.add(marker);
  post=SWIAT.filter(R3,phone);SWIAT.frames();input();new ResizeObserver(size).observe(el);size();E.ready=true;requestAnimationFrame(loop);return true};
let marker,post;
const size=()=>{if(!R3)return;const w=box.clientWidth||1,h=box.clientHeight||1,p=Math.min(devicePixelRatio||1,phone?1.6:2);R3.setPixelRatio(E.pixel?Math.max(.34,.42):p);R3.setSize(w,h);post?.size();R3.domElement.style.imageRendering=E.pixel?'pixelated':'auto';const v=E.view,a=w/h;cam.top=v/2;cam.bottom=-v/2;cam.left=-v*a/2;cam.right=v*a/2;cam.updateProjectionMatrix()};
E.resize=size;E.zoom=k=>{E.view=clamp(E.view*k,E.lupa||7.5,23);size()};

/* ---------- budowa miasta ---------- */
const terrain=()=>{const N=192,pos=[],uv=[],idx=[],D=def;const st=MAP/N;
  for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){const x=-H+i*st,z=-H+j*st;pos.push(x,D.h(x,z),z);uv.push(i/N,1-j/N)}
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i;idx.push(a,a+N+1,a+1,a+1,a+N+1,a+N+2)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
  const n=256,c=canvas(n),q=c.getContext('2d'),im=q.createImageData(n,n),dp=canvas(n),dq=dp.getContext('2d'),di=dq.createImageData(n,n);
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=-H+(i+.5)/n*MAP,z=-H+(j+.5)/n*MAP,h=D.h(x,z),s=Math.max(Math.abs(D.h(x+.5,z)-h),Math.abs(D.h(x,z+.5)-h))*2,t=D.tint(x,z,h,fbm(x*.35+20,z*.35+20,4)-.5,s),k=(j*n+i)*4;for(let e=0;e<3;e++)im.data[k+e]=clamp(t[e],0,255);im.data[k+3]=255;di.data[k]=di.data[k+1]=di.data[k+2]=clamp(-h/2.2,0,1)*255;di.data[k+3]=255}
  q.putImageData(im,0,0);dq.putImageData(di,0,0);depthC=dp;
  macro=canvas(1024);const m=macro.getContext('2d');m.imageSmoothingQuality='high';m.drawImage(c,0,0,1024,1024);
  maskC=canvas(1024);const k=maskC.getContext('2d');k.fillStyle='#000';k.fillRect(0,0,1024,1024);const px=v=>(v+H)/MAP*1024,sc=1024/MAP;
  const roads=(g2,extra,col)=>{g2.strokeStyle=g2.fillStyle=col;g2.lineCap='square';g2.lineJoin='round';for(const[w,...p]of D.roads){g2.lineWidth=(w+extra)*sc;g2.beginPath();p.forEach((a,i)=>g2[i?'lineTo':'moveTo'](px(a[0]),px(a[1])));g2.stroke()}for(const[a,b,r]of D.plazas){g2.beginPath();g2.arc(px(a),px(b),(r+extra/2)*sc,0,7);g2.fill()}if(D.id==='lochy')for(const[a,b,c,d]of D.rooms)g2.fillRect(px(a),px(b),(c-a)*sc,(d-b)*sc)};
  roads(k,.5,'#555');roads(k,0,'#fff');m.globalAlpha=.35;roads(m,1.6,'#3a3026');m.globalAlpha=1;roads(m,.1,`rgb(${D.road})`);
  // przetarcia i plamy na bruku
  const rr=rng(77);m.globalCompositeOperation='multiply';for(let i=0;i<420;i++){const x=rr()*1024,y=rr()*1024,r=8+rr()*46,g2=m.createRadialGradient(x,y,0,x,y,r),a=rr()*.2;g2.addColorStop(0,`rgba(70,58,46,${a})`);g2.addColorStop(1,'rgba(70,58,46,0)');m.fillStyle=g2;m.fillRect(x-r,y-r,r*2,r*2)}m.globalCompositeOperation='source-over';
  const T1=new THREE.CanvasTexture(macro),T2=new THREE.CanvasTexture(maskC);T1.encoding=THREE.sRGBEncoding;T1.anisotropy=T2.anisotropy=4;
  const mat=patch(new THREE.MeshPhongMaterial({map:T1,shininess:def.detail==='snow'?25:4,specular:def.detail==='snow'?0x223344:0x0a0a0a}),false,s=>{s.uniforms.uMask={value:T2};s.uniforms.uA={value:TEX[D.pave]};s.uniforms.uB={value:TEX[D.detail]};s.uniforms.uC={value:TEX.rock};
    s.fragmentShader='uniform sampler2D uMask,uA,uB,uC;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
      {float k=texture2D(uMask,vUv).r;vec3 a=pow(texture2D(uA,vWp.xz*.25).rgb,vec3(2.2)),b=pow(texture2D(uB,vWp.xz*.23).rgb,vec3(2.2)),c=pow(texture2D(uC,vec2(vWp.x+vWp.z,vWp.y)*.16).rgb,vec3(2.2));
       float st=smoothstep(.75,.45,abs(vNormal.y*0.+normalize(cross(dFdx(vWp),dFdy(vWp))).y));b=mix(b,c*1.3,st);diffuseColor.rgb*=mix(b*1.75,a*1.34,smoothstep(.25,.75,k+(a.g-.5)*.3));}`)});
  mat.extensions={derivatives:true};const mesh=new THREE.Mesh(g,mat);mesh.receiveShadow=mesh.castShadow=true;return mesh};
const waterPlane=()=>{const [a,b]=def.water,D=new THREE.CanvasTexture(depthC);const A=new THREE.Color(a).convertSRGBToLinear(),B2=new THREE.Color(b).convertSRGBToLinear();
  const m=patch(new THREE.MeshPhongMaterial({color:0xffffff,shininess:120,specular:0x8899aa}),false,s=>{s.uniforms.uD={value:D};s.uniforms.uN={value:TEX.wave};s.uniforms.cA={value:A};s.uniforms.cB={value:B2};s.uniforms.uF={value:def.foam?1:.35};
    s.fragmentShader='uniform sampler2D uD,uN;uniform vec3 cA,cB;uniform float uF;\n'+s.fragmentShader.replace('#include <map_fragment>',`{vec2 p=vWp.xz;float t=uTime;
      vec2 du=vec2((p.x+${H}.)/${MAP}.,1.-(p.y+${H}.)/${MAP}.);float d=(du.x<0.||du.x>1.||du.y<0.||du.y>1.)?1.:texture2D(uD,du).r;
      float n1=texture2D(uN,p*.05+vec2(t*.008,t*.005)).g,n2=texture2D(uN,p*.06+vec2(-t*.007,t*.005)+.37).g,n3=texture2D(uN,p*.13+vec2(t*.01,-t*.008)).g;
      float r=1.-smoothstep(0.,.05,abs(n1-n2+(n3-.5)*.3));float big=smoothstep(.3,.7,n1*.5+n2*.5);r*=.35+.65*big;
      vec3 c=mix(cB,cA,smoothstep(.05,.9,d));c*=.8+.38*big;c=mix(c,cB*1.3,r*.5);c+=pow(r,4.)*.14;
      float f=smoothstep(.62,.3,d+sin(t*1.1+p.x*.5-p.y*.4)*.1+(n3-.5)*.4);c=mix(c,vec3(.95),f*uF*.75);diffuseColor.rgb=c;}`)});
  const w=new THREE.Mesh(new THREE.PlaneGeometry(MAP*3,MAP*3).rotateX(-Math.PI/2),m);w.position.y=-.62;w.receiveShadow=true;return w};

const bridgeAt=(x,z)=>{for(const b of def.bridges){const dx=b.b[0]-b.a[0],dz=b.b[1]-b.a[1],L=Math.hypot(dx,dz),t=((x-b.a[0])*dx+(z-b.a[1])*dz)/(L*L);if(t<-.02||t>1.02)continue;const q=Math.abs((x-b.a[0])*dz-(z-b.a[1])*dx)/L;if(q<b.w/2-.35)return b.y+b.up*Math.sin(clamp(t,0,1)*Math.PI)+.02}return null};
const groundY=(x,z)=>{const h=def.h(x,z),b=bridgeAt(x,z);return b==null?Math.max(h,-.5):Math.max(h,b)};
const open=(x,z)=>{const lim=def.id==='firenze'?37.5:28.5;if(x<-28.5||z<-28.5||x>(def.bridges.some(b=>b.b[0]>lim-6)?37.5:lim)||z>28.5)return false;const b=bridgeAt(x,z);if(b==null){const h=def.h(x,z);if(h<-.08||h>.75)return false}if(def.wolne&&!def.wolne(x,z))return false;
  // przy ścianach trzymamy większy odstęp, bo malowana postać jest szersza niż jej stopy
  for(const q of S.boxes){const m=Math.max(q[2]-q[0],q[3]-q[1])>2?.46:.34;if(x>q[0]-m&&x<q[2]+m&&z>q[1]-m&&z<q[3]+m)return false}for(const[a,c,r]of S.circles)if((a-x)**2+(c-z)**2<(r+.3)**2)return false;return true};
const cell=v=>clamp(Math.floor((v+H)/GC),0,GN-1),mid=i=>-H+(i+.5)*GC;
const buildGrid=()=>{grid=new Uint8Array(GN*GN);for(let j=0;j<GN;j++)for(let i=0;i<GN;i++)grid[j*GN+i]=open(mid(i),mid(j))?1:0};
const los=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L/.3);for(let i=0;i<=n;i++)if(!open(lerp(a[0],b[0],i/n),lerp(a[1],b[1],i/n)))return false;return true};
const route=(x,z,tx,tz)=>{const near=(cx,cz)=>{let bi=-1,bd=1e9;const ci=cell(cx),cj=cell(cz);for(let r=0;r<14;r++){for(let j=Math.max(0,cj-r);j<=Math.min(GN-1,cj+r);j++)for(let i=Math.max(0,ci-r);i<=Math.min(GN-1,ci+r);i++)if(grid[j*GN+i]){const d=(mid(i)-cx)**2+(mid(j)-cz)**2;if(d<bd){bd=d;bi=j*GN+i}}if(bi>=0&&r>0)break}return bi};
  const s=near(x,z),t=near(tx,tz);if(s<0||t<0)return[];const g=new Float32Array(GN*GN).fill(1e9),from=new Int32Array(GN*GN).fill(-1),tI=t%GN,tJ=t/GN|0,heap=[],f=[];
  const push=(n,v)=>{let i=heap.length;heap.push(n);f.push(v);while(i){const p=(i-1)>>1;if(f[p]<=f[i])break;[f[p],f[i]]=[f[i],f[p]];[heap[p],heap[i]]=[heap[i],heap[p]];i=p}};
  const pop=()=>{const r=heap[0],n=heap.pop(),v=f.pop();if(heap.length){heap[0]=n;f[0]=v;let i=0;for(;;){let a=i*2+1;if(a>=heap.length)break;if(a+1<heap.length&&f[a+1]<f[a])a++;if(f[i]<=f[a])break;[f[a],f[i]]=[f[i],f[a]];[heap[a],heap[i]]=[heap[i],heap[a]];i=a}}return r};
  const hh=n=>Math.hypot(n%GN-tI,(n/GN|0)-tJ);let best=s,bh=hh(s);g[s]=0;push(s,bh);
  while(heap.length){const n=pop();if(n===t){best=t;break}const e=hh(n);if(e<bh){bh=e;best=n}const ni=n%GN,nj=n/GN|0;
    for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){if(!di&&!dj)continue;const a=ni+di,b=nj+dj;if(a<0||b<0||a>=GN||b>=GN)continue;const m=b*GN+a;if(!grid[m]||(di&&dj&&(!grid[nj*GN+a]||!grid[b*GN+ni])))continue;const c=g[n]+(di&&dj?1.414:1);if(c<g[m]){g[m]=c;from[m]=n;push(m,c+hh(m))}}}
  const pts=[];for(let n=best;n>=0;n=from[n])pts.push([mid(n%GN),mid(n/GN|0)]);pts.reverse();E.reach=best===t;if(best===t&&open(tx,tz))pts.push([tx,tz]);
  const out=[];let i=0;while(i<pts.length-1){let j=Math.min(pts.length-1,i+40);while(j>i+1&&!los(pts[i],pts[j]))j--;out.push(pts[j]);i=j}return out};

const dispose=o=>o.traverse(m=>{if(m.geometry)m.geometry.dispose();if(m.isMesh&&m.material.map&&!Object.values(TEX).includes(m.material.map)){m.material.map.dispose();m.material.dispose()}});
const SAY=[['Buongiorno!','Dzień dobry!'],['Che bella giornata!','Jaki piękny dzień!'],['Ciao! Tutto bene?','Cześć! Wszystko dobrze?'],['Mi scusi, sono in ritardo!','Przepraszam, spóźnię się!'],['Che fame!','Ale jestem głodny!'],['Andiamo al mercato?','Idziemy na targ?'],['Buona passeggiata!','Miłego spaceru!'],['Dov’è il mio gatto?','Gdzie jest mój kot?'],['Oggi si mangia bene!','Dziś dobrze zjemy!'],['Piano, piano!','Powoli, powoli!'],['A domani!','Do jutra!'],['Quanta gente!','Ile ludzi!']];
E.load=(id,st)=>{if(id==='dom')M.dom.ustaw(st.dom);def=M[id];def.id=id;E.town=id;if(root){scene.remove(root);dispose(root)}root=new THREE.Group();labels.innerHTML='';E.npcs=[];walkers=[];gulls=[];path=[];goal=null;burst=[];E.endDuel();for(const o of lupy)E.on.lup?.(o.id);lupy=[];iskry=[];wilk=null;floats=[];E.unlight();E.pin=null;hover=null;spots.forEach(s=>s.el.remove());spots=[];
  S=new Site(def,id.length*13+id.charCodeAt(0));const t=TRESC.towns.find(q=>q.id===id)||{lessons:[],finds:[]};
  def.npc.forEach(p=>S.hold(p[0],p[1],1.5));if(def.boss)S.hold(...def.boss,3);def.finds.forEach(p=>S.hold(p[0],p[1],1));S.hold(...def.spawn,2);if(def.gate)S.hold(...def.gate,2.2);if(def.portal)S.hold(...def.portal,2);
  def.build(S);def.bridges.forEach(b=>bridgeMesh(S,b));
  for(const[x,z,r]of def.plazas){S.B.at(x,.02,z).put('slab','#f6ecda',P.annulus(.93),0,0,0,r*1.9,1,r*1.9);S.B.at(x,.025,z).put('slab','#a8927c',P.annulus(.965),0,0,0,r*1.72,1,r*1.72)}
  // brama wyjściowa z drogowskazem
  if(def.gate){const G=S.g(...def.gate);X.signpost(G);S.solid(...def.gate,.25)}
  const pt=def.portal||(def.bezPortalu?null:portalSpot());if(pt){X.portal(S.g(...pt,Math.PI/4*(def.place?0:1)));for(const s of[-1,1])S.solid(pt[0]+s*(def.place?1.12:.8),pt[1]-s*(def.place?0:.8),.42)}
  const mesh=S.B.build(mats);if(def.lit===0||(!def.night&&def.lit<.2))0;root.add(terrain(),mesh);if(def.water)root.add(waterPlane());
  buildGrid();thingsPrep(mesh);if(S.B.paint)SWIAT.obrazy(S,mesh,E.things);
  // światło
  scene.background=new THREE.Color(def.bg);scene.background.multiplyScalar(.35);const[c,i,d]=def.sun;sunL.color.set(c);sunL.intensity=i*1.35;sunL.position.set(d[0],d[1],d[2]).normalize().multiplyScalar(90);hemiL.color.set(def.hemi[0]);hemiL.groundColor.set(def.hemi[1]);hemiL.intensity=def.hemi[2]*1.5;heroL.color.set(def.hero[0]);heroL.intensity=def.hero[1];heroL.distance=def.hero[2];R3.toneMappingExposure=def.exp;
  const lit=def.night||def.lit>.25,blask=S.B.lamps.filter(v=>!v.dom);lampLs.forEach(l=>{l.intensity=0;l.userData.at=null});E.lamps=lit?S.B.lamps:[];
  if(lit&&blask.length){const g=new THREE.BufferGeometry().setFromPoints(blask.map(v=>v.clone().addScaledVector(DIR,.6)));glow=new THREE.Points(g,new THREE.PointsMaterial({map:E.dot,color:0xffa94d,size:70,sizeAttenuation:false,transparent:true,opacity:def.night?.62:.3,blending:THREE.AdditiveBlending,depthWrite:false}));root.add(glow)}else glow=null;
  snow=null;if(def.snowfall&&!calm){const g=new THREE.BufferGeometry(),a=[];for(let k=0;k<(phone?350:700);k++)a.push(Math.random()*40-20,Math.random()*22,Math.random()*40-20);g.setAttribute('position',new THREE.Float32BufferAttribute(a,3));snow=new THREE.Points(g,new THREE.PointsMaterial({map:E.dot,color:0xffffff,size:phone?5:6,sizeAttenuation:false,transparent:true,opacity:.85,depthWrite:false}));snow.frustumCulled=false;root.add(snow)}
  const src=[...S.B.smoke.slice(0,9).map(v=>[v,.5]),...(S.crater?[[S.crater,3.2],[S.crater,3.2],[S.crater,3.2]]:[]),...S.B.jets.map(v=>[v,-1])];puffs=[];if(!calm)for(const[v,k]of src)for(let q=0;q<(k<0?16:6);q++){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:E.dot,color:k<0?0xe8fbff:k>1?0x9a8f96:0xd8d8e0,transparent:true,opacity:.3,depthWrite:false}));m.userData={v,k,o:q/(k<0?16:6)};puffs.push(m);root.add(m)}
  if(def.foam||id==='venezia')for(let k=0;k<6;k++){const b=new Batch(k+1);b.lamps=[];const p=b.at();for(const s of[-1,1])p.sub(0,0,0,0,0,s*.35).box('plain','#fbfbf7',s*.42,0,0,.85,.03,.24);p.orb('plain','#fbfbf7',0,0,0,.17,.15,.6);const g=b.build(charMats);g.userData={r:6+k*2.4,s:.25+k*.03,o:k*2,y:7+k*.7};gulls.push(g);root.add(g)}
  // ludzie
  t.lessons.forEach((l,i)=>addNpc({kind:'lesson',n:l.n,name:l.npc,who:POSTACIE.person(l.look,charMats,l.n)},def.npc[i],l));
  if(def.boss){const f=POSTACIE.foe(id,charMats);if(!f.malowany)f.root.scale.setScalar(.86);addNpc({kind:'boss',name:t.boss.name,who:f},def.boss,t.boss)}
  t.finds.forEach((o,i)=>addNpc({kind:'find',i,name:o.it},def.finds[i],o));if(def.gate)addNpc({kind:'gate',name:'Mapa podróży'},def.gate,{});if(pt)addNpc({kind:'portal',name:'Il portale'},pt,{});
  if(id==='dom'){addNpc({kind:'exit',name:'Wyjście na zewnątrz'},def.wyjscie,{});for(const o of def.ludzie)addNpc({kind:'ask',i:o.i,name:o.it,pl:o.pl,who:POSTACIE.person({sex:o.obraz==='karczmarka'||o.obraz==='mieszcz'?'f':'m',hair:'#3a2416',style:'krótkie',top:'#7a5a3a',bottom:'#4a3a2c',extra:'-',obraz:o.obraz},charMats,70)},o.p,o)}else drzwi(id);
  (def.beasts||[]).forEach(([w,x,z],i)=>addNpc({kind:'beast',i:def.bi??i,w,name:RZECZY.W[w].it,who:POSTACIE.beast(w,charMats)},[x,z],{}));
  loadSeen(st.seen?.[id]);if(def.roads.length)askers(id);E.setHero(st);place(...(st.pos&&st.pos.t===id?[st.pos.x,st.pos.z]:def.spawn));
  const rr=rng(id.length*7+3),stops=[];for(const[w,...p]of def.roads)for(const a of p)if(open(a[0],a[1]))stops.push(a);for(const[a,b,r]of def.plazas)for(let k=0;k<3;k++){const q=[a+(rr()-.5)*r*1.4,b+(rr()-.5)*r*1.4];if(open(...q))stops.push(q)}
  for(let k=0;k<(phone?4:7)&&stops.length>1;k++){const sex=rr()<.5?'m':'f',look={sex,hair:['#2a1a10','#6b3a1e','#c9a05a','#9a9a9a','#111'][rr()*5|0],style:sex==='m'?['krótkie','kręcone','wąsy','łysy'][rr()*4|0]:['długie','kok','kręcone','krótkie'][rr()*4|0],top:['#7a8b9a','#b5613a','#5a7f6a','#c9a24a','#8a4a5a','#e6d8bd','#3f5f7a'][rr()*7|0],bottom:['#3a3a44','#5a4636','#2f3f55','#6a5a4a'][rr()*4|0],extra:['-','fartuch','torba','plecak','kapelusz','kaptur','czapka','płaszcz'][rr()*8|0]};if(S.B.paint)look.obraz=['drwal','mieszcz','kupiec','babcia'][k%4];const w=miara(POSTACIE.person(look,charMats,k+40)),p=stops[rr()*stops.length|0];w.root.position.set(p[0]+rr()-.5,0,p[1]+rr()-.5);w.root.position.y=groundY(p[0],p[1]);root.add(w.root);shadow(w.root);const el=document.createElement('p');el.className='say';el.hidden=true;labels.append(el);walkers.push({w,spots:stops,path:[],wait:rr()*4,rr,el,cd:0,sp:1.3+rr()*.5})}
  E.refresh(st);E.on.load?.();scene.add(root);R3.shadowMap.needsUpdate=true;miniPrep();R3.compile(scene,cam)};
// Drzwi: każdy dom, do którego wejścia da się dojść, ma w środku izbę. Rodzaj zależy od kolejności od startu, więc jest stały.
const drzwi=id=>{const[sx,sz]=def.spawn,L=[],ti=TRESC.towns.findIndex(t=>t.id===id);if(ti<0)return;S.homes.forEach(([x,z,w,d,f],i)=>{const c=[['x',x+w/2+.75,z],['z',x,z+d/2+.75]].filter(q=>!f||q[0]===f);for(const[,a,b]of c){if(!open(a,b))continue;const r=route(sx,sz,a,b);if(!E.reach)continue;L.push({i,x:a,z:b,b:[x-w/2,z-d/2,x+w/2,z+d/2],s:Math.hypot(a-sx,b-sz)});break}});
  L.sort((a,b)=>a.s-b.s);E.doors=L;L.forEach((o,j)=>{o.k=MIASTA.KOLEJ[(j+ti)%8]});if(L.length&&!L.some(o=>o.k==='bottega'))L[L.length-1].k='bottega';L.forEach(o=>{const w=MIASTA.RODZAJE[o.k];addNpc({kind:'door',i:o.i,k:o.k,name:w.name},[o.x,o.z],{b:o.b})})};
E.doorOf=t=>E.npcs.find(n=>n.kind==='door'&&t.x>n.data.b[0]-.6&&t.x<n.data.b[2]+.6&&t.z>n.data.b[1]-.6&&t.z<n.data.b[3]+.6);
// portal stawiamy blisko startu, w wolnym miejscu poza środkiem ulicy
const portalSpot=()=>{const[sx,sz]=def.spawn;const kand=[];for(let x=sx-11;x<=sx+11;x+=.5)for(let z=sz-11;z<=sz+11;z+=.5){const d=Math.hypot(x-sx,z-sz);if(d<3||d>11||!S.clear(x,z,1.35,-9)||!open(x+1,z+1)||!open(x+1.4,z)||!open(x,z+1.4))continue;let m=0;for(const[w,...p]of def.roads)m=Math.max(m,w/2-MIASTA.poly(x,z,p));const s=d+Math.max(0,m-.4)*5+Math.max(0,x-sx+z-sz+2)*2.5;kand.push([s,x,z])}kand.sort((a,b)=>a[0]-b[0]);buildGrid();
  // portal stoi tylko tam, dokąd naprawdę da się dojść
  for(const[,x,z]of kand.slice(0,60)){const r=route(sx,sz,x+1,z+1),e=r[r.length-1];if(e&&Math.hypot(e[0]-x-1,e[1]-z-1)<.8)return[x,z]}return null};
// mieszkańcy, którzy o coś proszą
const FOLK=[['Il fornaio','piekarz','m','fartuch'],['La contadina','rolniczka','f','chusta'],['Il fabbro','kowal','m','broda'],['La locandiera','karczmarka','f','fartuch'],['Il mercante','kupiec','m','kapelusz'],['La sarta','krawcowa','f','-'],['Il soldato','żołnierz','m','hełm'],['La lavandaia','praczka','f','chusta'],['Il monaco','mnich','m','kaptur'],['La guaritrice','zielarka','f','płaszcz'],['Il carpentiere','cieśla','m','czapka'],['La pescivendola','sprzedawczyni ryb','f','fartuch'],['Il pastore','pasterz','m','słomkowy'],['La principessa','księżniczka','f','korona'],['Il cavaliere','rycerz','m','hełm'],['La strega buona','dobra wiedźma','f','czarownica']];
const askers=id=>{const i0=def.folk??TRESC.towns.findIndex(t=>t.id===id)*2,rr=rng(id.length*31+9),cand=[];for(const[w,...p]of def.roads)for(let i=0;i<p.length-1;i++)for(const t of[.2,.35,.5,.65,.8])for(const k of[-1,1]){const a=p[i],b=p[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);cand.push([lerp(a[0],b[0],t)-(b[1]-a[1])/L*k*w*.3,lerp(a[1],b[1],t)+(b[0]-a[0])/L*k*w*.3])}
  const all=E.npcs.map(n=>[n.x,n.z]),far=def.boss||[99,99],ok=cand.filter(c=>open(...c)&&all.every(n=>Math.hypot(n[0]-c[0],n[1]-c[1])>3.2)&&Math.hypot(c[0]-far[0],c[1]-far[1])>6);
  const d0=c=>Math.hypot(c[0]-def.spawn[0],c[1]-def.spawn[1]);ok.sort((a,b)=>d0(a)-d0(b));const first=ok.find(c=>d0(c)>3.5),second=ok.filter(c=>!first||Math.hypot(c[0]-first[0],c[1]-first[1])>13)[6];
  [first,second].forEach((p,k)=>{if(!p)return;const[it,pl,sex,extra]=FOLK[(i0+k)%FOLK.length],cols=['#7a5a3a','#6a7a4a','#8a4a3a','#5a6a8a','#a07a3a','#6a4a6a'];
    addNpc({kind:'ask',i:k,name:it,pl,who:POSTACIE.person({sex,hair:['#3a2416','#7a4a26','#c9a05a','#9a9a9a'][rr()*4|0],style:sex==='m'?(extra==='broda'?'broda':'krótkie'):'długie',top:cols[rr()*6|0],bottom:['#4a3a2c','#3a3a44','#6a5a4a'][rr()*3|0],extra,...(S.B.paint?{obraz:{piekarz:'piekarz',rolniczka:'mieszcz',kowal:'kowal',karczmarka:'karczmarka'}[pl]}:{})},charMats,60+i0+k)},p,{it,pl})})};
const shadow=o=>{const m=new THREE.Mesh(new THREE.CircleGeometry(.42,18).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:E.dot,color:0,transparent:true,opacity:.75,depthWrite:false}));m.scale.set(1.5,1,1.3);m.position.y=.045;m.renderOrder=1;o.add(m)};
// Ludzie i stwory są dopasowani wzrostem do drzwi: osoba sięga tuż pod łuk
const WZROST={m:.7,b:.82},miara=w=>{const k=w.malowany?WZROST.m:WZROST.b;w.root.scale.multiplyScalar(k);w.sk=k;if(w.h)w.h*=k;return w};
const addNpc=(n,p,data)=>{if(n.who)miara(n.who);n.x=p[0];n.z=p[1];n.data=data;n.y=groundY(...p);if(n.who){n.who.root.position.set(p[0],n.y,p[1]);n.who.root.rotation.y=Math.PI/4;root.add(n.who.root);shadow(n.who.root);if(n.kind==='boss'){n.who.root.children[n.who.root.children.length-1].scale.set(4.5,1,4.5);const a=new THREE.Mesh(new THREE.RingGeometry(1.7,1.95,40).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:data.color,transparent:true,opacity:.8,blending:THREE.AdditiveBlending,depthWrite:false}));a.position.y=.06;n.who.root.add(a);n.aura=a}}
  const b=document.createElement('button');b.className='tag '+n.kind;b.type='button';b.tabIndex=-1;b.innerHTML='<i></i><span></span>';b.lastChild.textContent=n.name;b.onclick=e=>{e.stopPropagation();E.go(n)};labels.append(b);n.el=b;E.npcs.push(n)};
E.setHero=st=>{if(!root)return;const p=E.hero&&E.hero.root.position.clone(),ry=E.hero?.root.rotation.y||0;if(E.hero)E.hero.root.parent?.remove(E.hero.root);E.hero=miara(POSTACIE.person(POSTACIE.heroLook(st),charMats,1));shadow(E.hero.root);const b=new Batch(5);b.lamps=[];{const g=b.at();SWIAT.horse(g,'#6b4024','#24160e',false);SWIAT.saddle(g)}E.scoot=b.build(charMats);E.hoofs=[[-.18,.48],[.18,.48],[-.18,-.5],[.18,-.5]].map(([x,z],i)=>{const q=new Batch(i+9);q.lamps=[];const g=q.at();g.cyl('plain','#5f3820',0,-.98,0,.13,1,{s:7,t:1.7});g.cyl('plain','#1c1310',0,-1.02,.02,.18,.14,{s:7,t:.8});const m=q.build(charMats);m.position.set(x,1.02,z);E.scoot.add(m);return m});E.scoot.scale.setScalar(.95);E.scoot.visible=false;E.hero.root.add(E.scoot);if(!E.hero.malowany){const q=new Batch(3);q.lamps=[];SWIAT.sword(q.at().sub(0,-.5,.1,0,Math.PI/2+.25,0).sub(0,-1.1,0,0,Math.PI).sub(0,-2.2,0));E.hero.armR.add(q.build(charMats))}root.add(E.hero.root);if(p){E.hero.root.position.copy(p);E.hero.root.rotation.y=ry}};
const place=(x,z)=>{E.hero.root.position.set(x,groundY(x,z),z);smooths.copy(E.hero.root.position);if(!open(x,z)){const r=route(x,z,x,z);if(r[0])E.hero.root.position.set(r[0][0],groundY(...r[0]),r[0][1])}see(true)};

/* ---------- walka ze stworem w świecie ---------- */
let duel=null,floats=[],lupy=[],wstrzas=0,iskry=[];
E.duel=n=>{path=[];goal=null;keys={};holdPt=null;marker.visible=false;E.unlight();duel={n,hx:0,fx:0,z:E.view};E.fight=true;const p=E.hero.root.position;face(n.x,n.z);E.hero.garda=1;E.hero.root.rotation.y+=.001;n.who.root.rotation.y=Math.atan2(p.x-n.x,p.z-n.z);E.view=Math.min(E.view,phone?10.4:9.2);size();if(E.ride)E.ride=false;n.el.classList.add('duel');if(wilk){const q=wilk.w.root.position;if(Math.hypot(q.x-p.x,q.z-p.z)>4){q.x=p.x+(p.x-n.x)*.6;q.z=p.z+(p.z-n.z)*.6}}};
E.szykuj=v=>duel?.n.who.szykuj?.(v);
E.endDuel=()=>{if(!duel)return;duel.n.who.szykuj?.(false);duel.n.el.classList.remove('duel');E.view=duel.z;size();duel=null;E.fight=false;if(E.hero)E.hero.garda=0;nearWas=null};
E.toSpawn=()=>{place(...def.spawn);E.on.pos?.(E.town,...def.spawn)};
E.float=(n,txt,cls)=>{const p=n===0?E.hero.root.position:{x:n.x,y:n.y+n.who.h*.55,z:n.z},el=document.createElement('b');el.className='float '+(cls||'');el.textContent=txt;labels.append(el);floats.push({el,x:p.x,y:p.y+(n===0?1.6:.45),z:p.z,t:0})};
// Cios: najpierw doskok i zamach, trafienie, iskry i liczba dopiero w chwili, gdy klinga dochodzi do celu
E.blow=(mine,txt,cls)=>{if(!duel)return;const d=duel,n=d.n,w=n.who;d[mine?'hx':'fx']=1;if(mine)E.hero.ciecie=1;else w.atak?.();(d.kolej=d.kolej||[]).push({t:mine?.17:.24,f(){const p=E.hero.root.position;if(mine)w.traf?.();wstrzas=calm?0:cls==='big'?1:cls==='me'?.8:cls==='blok'?.35:.5;E.iskry(mine?n:0,mine?(cls==='big'?0xffb13d:0xffe9b0):cls==='blok'?0xcfe4ff:0xff6a5a,cls==='big'?16:9);E.float(mine?n:0,txt,cls)}})};
E.iskry=(n,c,ile=9)=>{if(calm||!root)return;const p=n===0?E.hero.root.position:n,y=(n===0?1:(n.y||0)+(n.who?.h||1.6)*.42);for(let i=0;i<ile;i++){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:E.dot,color:c,transparent:true,opacity:1,depthWrite:false,blending:THREE.AdditiveBlending})),a=Math.random()*6.283,v=2+Math.random()*3.4;m.position.set(p.x+.35,p.y*(n===0?1:0)+y,p.z+.35);m.scale.setScalar(.22+Math.random()*.2);root.add(m);iskry.push({m,vx:Math.cos(a)*v,vy:1+Math.random()*3.2,vz:Math.sin(a)*v,t:.42+Math.random()*.2})}};
// Łupy: wypadają łukiem na ziemię i leżą, aż bohater do nich podejdzie
E.wypadlo=(n,ids)=>ids.forEach((id,i)=>{let x=n.x,z=n.z;for(let k=0;k<24;k++){const a=i*2.4+k*.9,r=1.3+k*.08,x1=n.x+Math.cos(a)*r,z1=n.z+Math.sin(a)*r,p=E.hero.root.position;if(open(x1,z1)&&Math.hypot(p.x-x1,p.z-z1)>1.5&&lupy.every(q=>Math.hypot(q.x-x1,q.z-z1)>1.1)){x=x1;z=z1;break}}
  const t=new THREE.CanvasTexture(BRON.obraz(id));t.encoding=THREE.sRGBEncoding;const m=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,alphaTest:.1}));m.scale.setScalar(.62);root.add(m);const o={kind:'loot',id,name:BRON.LUPY[id].it,m,ox:n.x,oz:n.z,lot:calm?1:0,op:-i*.12};addNpc(o,[x,z],{});const c=new THREE.Mesh(new THREE.CircleGeometry(.36,16).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:E.dot,color:0,transparent:true,opacity:.6,depthWrite:false}));c.position.set(x,o.y+.05,z);root.add(c);o.c=c;lupy.push(o)});
E.zabierz=o=>{lupy=lupy.filter(q=>q!==o);E.npcs=E.npcs.filter(q=>q!==o);root.remove(o.m,o.c);o.m.material.map.dispose();o.m.material.dispose();o.el.remove();if(goal===o)goal=null;if(E.near===o)E.near=null};
E.lupy=()=>lupy;
// Towarzysz: wilk idzie śladem bohatera, a w walce gryzie
let wilk=null;
E.wilk=jest=>{if(wilk){root?.remove(wilk.w.root);wilk=null}if(!jest||!root||!E.hero||E.town==='dom')return;const w=POSTACIE.beast('lupo',charMats),p=E.hero.root.position;w.root.scale.setScalar(.57);w.body.children[0].material.color.set('#fff3e2');w.root.position.copy(p);w.root.position.x-=.9;root.add(w.root);shadow(w.root);const el=document.createElement('p');el.className='say';el.hidden=true;labels.append(el);wilk={w,slad:[],el,sk:0,show:0}};
E.wilkCios=(txt)=>{if(!duel||!wilk)return;const n=duel.n;wilk.w.atak?.();wilk.sk=1;(duel.kolej=duel.kolej||[]).push({t:.25,f(){n.who.traf?.();E.iskry(n,0xffffff,7);E.float(n,txt,'wilk')}})};
E.wilkMowi=(it,plt)=>{if(!wilk)return;wilk.el.innerHTML='<b lang="it"></b><small></small>';wilk.el.firstChild.textContent=it;wilk.el.lastChild.textContent=plt;wilk.show=4};
E.maWilka=()=>!!wilk;
const wilkTick=dt=>{if(!wilk)return;const o=wilk.w.root,q=o.position,p=E.hero.root.position,S1=wilk.slad;let m=0;const kon=S1[S1.length-1];if(!kon||Math.hypot(kon[0]-p.x,kon[1]-p.z)>.35)S1.push([p.x,p.z]);const d=Math.hypot(q.x-p.x,q.z-p.z);
  if(duel){const n=duel.n,dx=n.x-p.x,dz=n.z-p.z,l=Math.hypot(dx,dz)||1,cx=p.x+dx*.25-dz/l*1.15,cz=p.z+dz*.25+dx/l*1.15;q.x=lerp(q.x,cx,.08);q.z=lerp(q.z,cz,.08);if(wilk.sk>0){wilk.sk=Math.max(0,wilk.sk-dt*2);const k=Math.sin(wilk.sk*Math.PI)*.55;q.x+=(n.x-q.x)*k*.35;q.z+=(n.z-q.z)*k*.35}o.rotation.y=Math.atan2(n.x-q.x,n.z-q.z);S1.length=0}
  else if(d>9){q.x=p.x-.8;q.z=p.z;S1.length=0}else if(d>1.3&&S1.length){while(S1.length>1&&Math.hypot(S1[0][0]-q.x,S1[0][1]-q.z)<.3)S1.shift();const a=S1[0],dx=a[0]-q.x,dz=a[1]-q.z,l=Math.hypot(dx,dz)||1,v=Math.min(l,(d>3.2?9:4.6)*dt);q.x+=dx/l*v;q.z+=dz/l*v;turn(o,Math.atan2(dx,dz),.2);m=1}
  q.y=lerp(q.y,groundY(q.x,q.z),.4);wilk.w.body.position.y=m&&!calm?Math.abs(Math.sin(time*11))*.13:0;wilk.w.pose(dt,m);if(wilk.show>0){wilk.show-=dt;const[x,y,on]=toScreen(q.x,q.y+1.5,q.z);wilk.el.hidden=!on||wilk.show<=0;wilk.el.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`}};
E.slay=n=>{n.dead=1.1;for(let i=0;i<(calm?0:14);i++){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:E.dot,color:i%3?0xb9a8d8:0xffe08a,transparent:true,opacity:.8,depthWrite:false}));m.position.set(n.x,n.y+n.who.h*.4,n.z);m.userData={vx:(Math.random()-.5)*2.6,vy:Math.random()*2.4,vz:(Math.random()-.5)*2.6,t:0};root.add(m);burst.push(m)}};
const duelTick=dt=>{floats=floats.filter(f=>{f.t+=dt;const[x,y]=toScreen(f.x,f.y+f.t*.9,f.z);f.el.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%) scale(${(f.t<.12?.6+f.t*5:1.2-Math.min(.2,f.t*.2)).toFixed(2)})`;f.el.style.opacity=Math.min(1,(1.5-f.t)*2);if(f.t<1.5)return true;f.el.remove();return false});
  burst=burst.filter(m=>{const u=m.userData;u.t+=dt;m.position.x+=u.vx*dt;m.position.y+=u.vy*dt;m.position.z+=u.vz*dt;m.scale.setScalar(.5+u.t*.9);m.material.opacity=Math.max(0,.8-u.t*.8);if(u.t<1)return true;root.remove(m);m.material.dispose();return false});
  for(const n of E.npcs)if(n.dead>0){n.dead-=dt;const k=Math.max(0,n.dead/1.1),r=n.who.root;r.scale.y=r.scale.x*k;r.rotation.y+=dt*4;if(n.dead<=0){r.visible=false;r.scale.setScalar(r.scale.x)}}
  iskry=iskry.filter(o=>{o.t-=dt;o.vy-=9*dt;const q=o.m.position;q.x+=o.vx*dt;q.y+=o.vy*dt;q.z+=o.vz*dt;o.m.material.opacity=Math.min(1,o.t*4);if(o.t>0)return true;root.remove(o.m);o.m.material.dispose();return false});
  for(const o of lupy){if(o.lot<1){o.op+=dt;if(o.op>0)o.lot=Math.min(1,o.lot+dt*1.7)}const k=o.lot;o.m.position.set(lerp(o.ox,o.x,k),o.y+.42+Math.sin(k*Math.PI)*1.7+(k>=1&&!calm?Math.sin(time*2.6+o.x*3)*.05:0),lerp(o.oz,o.z,k));if(k>=1&&!E.fight&&!E.paused&&Math.hypot(E.hero.root.position.x-o.x,E.hero.root.position.z-o.z)<.85){E.on.meet?.(o);break}}
  wilkTick(dt);if(wstrzas>0)wstrzas=Math.max(0,wstrzas-dt*3.4);
  if(!duel)return;if(duel.kolej)duel.kolej=duel.kolej.filter(o=>{o.t-=dt;if(o.t>0)return true;o.f();return false});if(!duel)return;const p=E.hero.root.position,n=duel.n,dx=n.x-p.x,dz=n.z-p.z,l=Math.hypot(dx,dz)||1;
  for(const[k,o,s,bx,bz]of[['hx',E.hero,1,p.x,p.z],['fx',n.who,-1,n.x,n.z]]){duel[k]=Math.max(0,duel[k]-dt*2.9);const q=calm?0:Math.sin(Math.min(1,(1-duel[k])*1.35)*Math.PI)*(duel[k]>0?1:0)*Math.min(1.25,l*.48);o.body&&0;const m=o.root.children;for(const c of m){if(c.userData.bz===undefined)c.userData.bz=c.position.z;c.position.z=c.userData.bz+q/o.root.scale.x}if(s>0&&duel.hx>0)E.hero.armR.rotation.x=-2.7*Math.sin((1-duel.hx)*Math.PI)}
  };

/* ---------- mgła wojny i powrót barw ---------- */
const uv=v=>(v+H)/MAP*128;
const blob=(g,x,z,r,col,a=1,core=.72)=>{const X1=uv(x),Y=uv(z),R=r/MAP*128,q=g.createRadialGradient(X1,Y,R*core,X1,Y,R);q.addColorStop(0,`rgba(${col},${a})`);q.addColorStop(1,`rgba(${col},0)`);g.fillStyle=q;g.fillRect(X1-R,Y-R,R*2,R*2)};
const loadSeen=s=>{cellsSeen=new Set(s?s.split(','):[]);const g=exp.getContext('2d');g.globalCompositeOperation='source-over';g.fillStyle='#000';g.fillRect(0,0,128,128);g.globalCompositeOperation='lighten';for(const c of cellsSeen){const[i,j]=c.split('.').map(Number);blob(g,i*4-46,j*4-46,12.5,'255,0,0')}};
const see=force=>{const p=E.hero.root.position,g=exp.getContext('2d');g.globalCompositeOperation='lighten';blob(g,p.x,p.z,12.5,'255,0,0');const k=`${Math.round((p.x+46)/4)}.${Math.round((p.z+46)/4)}`;if(!cellsSeen.has(k)){cellsSeen.add(k);E.on.seen?.(E.town,[...cellsSeen].join())}mixFow()};
const mixFow=()=>{const g=fow.getContext('2d');g.globalCompositeOperation='source-over';g.drawImage(exp,0,0);g.globalCompositeOperation='lighter';g.drawImage(sat,0,0);fowT.needsUpdate=true};
E.refresh=st=>{if(!E.town||!root)return;const t=TRESC.towns.find(q=>q.id===E.town)||{lessons:[]},done=t.lessons.filter(l=>st.done[l.n]).length,beat=!!def.place||!!st.boss[E.town];const g=sat.getContext('2d');g.globalCompositeOperation='source-over';g.fillStyle=`rgb(0,${beat?255:Math.round(158+done*14)},0)`;g.fillRect(0,0,128,128);g.globalCompositeOperation='lighten';
  let next=false;for(const n of E.npcs){let c='';if(n.kind==='lesson'){if(st.done[n.n]){c='ok';blob(g,n.x,n.z,11,'0,255,0',1,.5)}else if(!next){c='next';next=true}else c='todo'}else if(n.kind==='boss')c=beat?'ok':'foe';else if(n.kind==='find'){c=st.finds[E.town+n.i]?'ok':'todo'}else if(n.kind==='ask')c=st.asks?.[E.town+n.i]===STAN.day()?'ok':'todo';if(n.kind==='beast'){c=st.beasts?.[E.town+n.i]===STAN.day()?'ok':'foe';n.who.root.visible=c==='foe'}n.el.classList.toggle('watek',!!E.on.watek?.(n));n.state=c;n.el.dataset.s=c;if(n.kind==='boss')n.who.root.visible=!beat}
  mixFow()};

/* ---------- sterowanie ---------- */
const ndc=(e)=>{const r=R3.domElement.getBoundingClientRect();return[(e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2]};
const ground=(e)=>{const[x,y]=ndc(e),o=new THREE.Vector3(x,y,-1).unproject(cam),t=(o.y-(E.hero?.root.position.y||0))/DIR.y;return[o.x-DIR.x*t,o.z-DIR.z*t]};
const moveTo=(x,z)=>{const p=E.hero.root.position;path=los([p.x,p.z],[x,z])?[[x,z]]:route(p.x,p.z,x,z);const e=path[path.length-1];if(e){marker.position.set(e[0],groundY(...e)+.06,e[1]);marker.visible=true;marker.userData.t=0}};
E.go=n=>{if(E.paused||E.fight)return;const p=E.hero.root.position;goal=n;if(Math.hypot(p.x-n.x,p.z-n.z)<reach(n))return arrive();moveTo(n.x,n.z)};

/* ---------- rzeczy: klikanie, podświetlanie, znaczki ---------- */
let geo={},hover=null,spots=[],lights=[],spotT=0,cv={};
const thingsPrep=mesh=>{geo={};mesh.children.forEach((m,i)=>{geo[Object.keys(S.B.b)[i]]=[m.geometry.attributes.position.array,m.geometry.attributes.normal.array,m.geometry.attributes.uv.array]});S.B.b={};
  E.things=S.B.things.map(t=>{const b=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(const[k,a,z]of t.r){const p=geo[k][0];for(let i=a;i<z;i+=3)for(let c=0;c<3;c++){const v=p[i+c];if(v<b[c])b[c]=v;if(v>b[c+3])b[c+3]=v}}t.b=b;t.x=(b[0]+b[3])/2;t.z=(b[2]+b[5])/2;t.y=b[4];t.m=(b[1]+b[4])/2;t.s=Math.max(b[3]-b[0],b[4]-b[1],b[5]-b[2]);return t}).filter(t=>t.r.length&&RZECZY.W[t.w])};
const ray=e=>{const[x,y]=ndc(e);return new THREE.Vector3(x,y,-1).unproject(cam)};
const pickThing=(e,tol)=>{const s=R3.domElement.getBoundingClientRect(),mx=e.clientX-s.left,my=e.clientY-s.top;let near=null,nd=tol;
  for(const q of spots)if(!q.el.hidden){const d=Math.hypot(q.sx-mx,q.sy-my);if(d<nd){nd=d;near=q.t}}if(near)return near;
  const o=ray(e),d=[-DIR.x,-DIR.y,-DIR.z],O=[o.x,o.y,o.z],hp=E.hero.root.position;let best=null,bt=1e9;
  for(const t of E.things){let a=0,z=1e9;for(let c=0;c<3&&a<=z;c++){let u=(t.b[c]-.02-O[c])/d[c],v=(t.b[c+3]+.02-O[c])/d[c];if(u>v)[u,v]=[v,u];a=Math.max(a,u);z=Math.min(z,v)}if(a>z||a>bt+.01)continue;
    for(const[k,i0,i1]of t.r){const p=geo[k][0];for(let i=i0;i<i1;i+=9){const ax=p[i],ay=p[i+1],az=p[i+2],e1x=p[i+3]-ax,e1y=p[i+4]-ay,e1z=p[i+5]-az,e2x=p[i+6]-ax,e2y=p[i+7]-ay,e2z=p[i+8]-az,qx=d[1]*e2z-d[2]*e2y,qy=d[2]*e2x-d[0]*e2z,qz=d[0]*e2y-d[1]*e2x,det=e1x*qx+e1y*qy+e1z*qz;if(det>-1e-8&&det<1e-8)continue;const f=1/det,sx=O[0]-ax,sy=O[1]-ay,sz=O[2]-az,u=f*(sx*qx+sy*qy+sz*qz);if(u<0||u>1)continue;const rx=sy*e1z-sz*e1y,ry=sz*e1x-sx*e1z,rz=sx*e1y-sy*e1x,v=f*(d[0]*rx+d[1]*ry+d[2]*rz);if(v<0||u+v>1)continue;const tt=f*(e2x*rx+e2y*ry+e2z*rz);if(tt<0||tt>bt+.004||(tt>bt-.004&&best&&t.d<best.d))continue;
      const X1=O[0]+d[0]*tt-hp.x,Y1=O[1]+d[1]*tt-hp.y-.9,Z1=O[2]+d[2]*tt-hp.z,al=X1*DIR.x+Y1*DIR.y+Z1*DIR.z;if(al>1.3&&Y1>-.65&&Math.hypot(X1-DIR.x*al,Y1-DIR.y*al,Z1-DIR.z*al)<2.1)continue;bt=Math.min(bt,tt);best=t}}}
  if(best){const x=O[0]+d[0]*bt,z=O[2]+d[2]*bt;if(!cellsNear(x,z))return null;return best}
  // palec bywa nieprecyzyjny, więc mała rzecz tuż obok też się liczy
  let bd=tol*.8;for(const t of E.things){if(t.s>1.8||Math.abs(t.x-hp.x)+Math.abs(t.z-hp.z)>30)continue;const[x,y]=toScreen(t.x,t.m,t.z),q=Math.hypot(x-mx,y-my);if(q<bd&&cellsNear(t.x,t.z)){bd=q;best=t}}return best};
const waterAt=e=>{if(!def.water)return null;const[x,z]=ground(e);if(Math.abs(x)>60||Math.abs(z)>60||bridgeAt(x,z)!=null||def.h(clamp(x,-47,47),clamp(z,-47,47))>-.4||!cellsNear(x,z))return null;return{w:E.town==='zamek'?'laghetto':E.town==='venezia'?'canale':E.town==='firenze'?'fiume':'mare',x,z,y:-.4,m:-.5,s:1,r:[],water:1}};
const glowMat=(c,o,back)=>new THREE.MeshBasicMaterial({color:new THREE.Color(c).convertSRGBToLinear(),toneMapped:false,transparent:true,opacity:o,side:back?THREE.BackSide:THREE.FrontSide,depthWrite:false,polygonOffset:!back,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
const lightMesh=(t,c,weak)=>{const g=new THREE.Group();if(t.water){const m=new THREE.Mesh(new THREE.RingGeometry(1.1,1.35,40).rotateX(-Math.PI/2),glowMat(c,.9));m.position.set(t.x,-.5,t.z);g.add(m);const n=m.clone();n.scale.setScalar(.6);g.add(n)}
  else if(t.card)g.add(...SWIAT.poswiata(t.card,c,weak));
  else{let n=0;const lf=t.r.filter(q=>q[0]==='spray'),hard=t.r.filter(q=>q[0]!=='spray');for(const[,a,z]of hard)n+=z-a;const p=new Float32Array(n),q=new Float32Array(n);let i=0;const k=Math.min(.075,.028+t.s*.014)*(weak?.7:1);for(const[m,a,z]of hard){const P1=geo[m][0],N1=geo[m][1];p.set(P1.subarray(a,z),i);for(let j=a;j<z;j++)q[i+j-a]=P1[j]+N1[j]*k;i+=z-a}
    const A=new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(p,3)),B2=new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(q,3));g.add(new THREE.Mesh(B2,glowMat(c,weak?.8:1,true)),new THREE.Mesh(A,glowMat(c,weak?.16:.4)));for(const[,a,z]of lf){const L=new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(geo.spray[0].slice(a,z),3)).setAttribute('uv',new THREE.BufferAttribute(geo.spray[2].slice(a/3*2,z/3*2),2)),M2=glowMat(c,weak?.3:.55);M2.map=TEX.spray;M2.alphaTest=.2;M2.side=THREE.DoubleSide;g.add(new THREE.Mesh(L,M2))}}
  g.children.forEach(m=>{m.renderOrder=4});g.userData={t:0,weak};return g};
const drop=g=>{if(!g)return;scene.remove(g);g.children.forEach(m=>{m.geometry.dispose();m.material.dispose()})};
E.light=(t,c=0xffcf4a)=>{const g=lightMesh(t,c);lights.push(g);scene.add(g);setHover(null)};
E.unlight=()=>{lights.forEach(drop);lights=[];setHover(null)};
const setHover=t=>{if(hover?.t===t)return;if(hover)drop(hover.g);hover=null;if(t&&!t.water){hover={t,g:lightMesh(t,0xffe9a8,true)};scene.add(hover.g)}if(R3)R3.domElement.style.cursor=t?'pointer':''};
E.nearest=w=>{const p=E.hero.root.position;let b=null,bd=1e9;for(const t of E.things)if(t.w===w){const d=Math.hypot(t.x-p.x,t.z-p.z)+(cellsNear(t.x,t.z)?0:60);if(d<bd){bd=d;b=t}}return b};
E.goThing=t=>{goal=null;const p=E.hero.root.position;if(Math.hypot(p.x-t.x,p.z-t.z)>3)moveTo(t.x,t.z)};
E.around=()=>{const o=new Set();for(const t of E.things||[])if(!o.has(t.w)&&cellsNear(t.x,t.z))o.add(t.w);return o};
E.inTown=()=>new Set((E.things||[]).map(t=>t.w));
// znaczki nad najbliższymi nowymi rzeczami i nad tymi, o które świat chce zapytać
const spotTick=()=>{const p=E.hero.root.position,by={};if(!E.noSpots)for(const t of E.things){const d=Math.hypot(t.x-p.x,t.z-p.z);if(d>10||!cellsNear(t.x,t.z))continue;if(!(t.w in cv))cv[t.w]=E.on.word?.(t.w)||'';const c=cv[t.w];if(!c||(by[t.w]&&by[t.w].d<=d))continue;by[t.w]={t,d:d-(c==='due'?6:c==='ok'?-2:0),c}}cv={};
  const [sx,sy]=toScreen(p.x,p.y+1,p.z),used=[],cnt={ok:0,x:0};const list=Object.values(by).sort((a,b)=>a.d-b.d).filter(o=>{const[x,y]=toScreen(o.t.x,o.t.m,o.t.z);if(Math.hypot(x-sx,y-sy)<34||used.some(u=>Math.abs(u[0]-x)<(o.c==='ok'||u[2]==='ok'?74:28)&&Math.abs(u[1]-y)<24))return false;if(o.c==='ok'?(cnt.ok++>=(phone?4:7)):(cnt.x++>=(phone?6:9)))return false;used.push([x,y,o.c]);return true});
  spots=spots.filter(s=>{if(list.some(o=>o.t===s.t&&o.c===s.c))return true;s.el.remove();return false});for(const o of list)if(!spots.some(s=>s.t===o.t)){const el=document.createElement('i');el.className='spot '+o.c;if(o.c==='ok'){el.lang='it';el.textContent=RZECZY.W[o.t.w].it}labels.prepend(el);spots.push({t:o.t,c:o.c,el})}};
E.spotsNow=()=>{spotT=0};
const gone=n=>n.kind==='boss'||n.kind==='beast';
const reach=n=>n.kind==='door'?.7:n.kind==='exit'?1.1:n.kind==='beast'?(n.w==='drago'?2.8:1.9):n.kind==='boss'?2.6:n.kind==='find'?2.3:n.kind==='loot'?.8:1.9;
const arrive=()=>{const n=goal;goal=null;path=[];marker.visible=false;face(n.x,n.z);if(n.who&&n.kind!=='boss')n.who.root.rotation.y=Math.atan2(E.hero.root.position.x-n.x,E.hero.root.position.z-n.z);keys={};holdPt=null;E.on.meet?.(n)};
const face=(x,z)=>{const p=E.hero.root.position;E.hero.root.rotation.y=Math.atan2(x-p.x,z-p.z)};
E.use=()=>{if(E.near&&!E.paused&&!E.fight){goal=E.near;arrive()}};
const input=()=>{const c=R3.domElement,pts=new Map();let pinch=0;
  const K={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r',KeyW:'u',KeyS:'d',KeyA:'l',KeyD:'r'};
  addEventListener('keydown',e=>{if(E.paused||E.fight||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.ctrlKey||e.metaKey)return;if(K[e.code]){keys[K[e.code]]=1;path=[];goal=null;marker.visible=false;e.preventDefault()}else if((e.code==='KeyE'||e.code==='Enter'||e.code==='Space')&&!/BUTTON|A|SUMMARY/.test(e.target.tagName)){E.use();e.preventDefault()}});
  addEventListener('keyup',e=>{if(K[e.code])delete keys[K[e.code]]});addEventListener('blur',()=>{keys={};holdPt=null});
  let pend=null;
  c.addEventListener('pointerdown',e=>{pend=null;if(E.paused||E.fight)return;c.focus({preventScroll:true});try{c.setPointerCapture(e.pointerId)}catch{}pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===2){holdPt=null;const[a,b]=[...pts.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1]);return}
    const g=ground(e),th=pickThing(e,e.pointerType==='mouse'?16:30)||waterAt(e);let hit=null,bd=th?1:1.7;for(const n of E.npcs){if((n.state==='ok'&&gone(n))||(n.kind==='door'&&th))continue;const up=n.kind==='boss'||n.kind==='beast'?n.who.h?n.who.h*.36:1.6:n.who?.65:.4;const d=Math.min(Math.hypot(g[0]-n.x,g[1]-n.z),Math.hypot(g[0]-n.x+up,g[1]-n.z+up),Math.hypot(g[0]-n.x+up*1.8,g[1]-n.z+up*1.8));if(d<bd){bd=d;hit=n}}
    if(hit){E.go(hit);return}if(th){pend={th,t:performance.now(),x:e.clientX,y:e.clientY};holdPt={e,t:0};return}E.on.ground?.();goal=null;moveTo(...g);holdPt={e,t:0}});
  c.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId)){if(e.pointerType==='mouse'&&!E.paused&&!E.fight){const n=performance.now();if(n-hovT>70){hovT=n;const th=pickThing(e,12)||waterAt(e);setHover(th);}}return}pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===2){const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)E.zoom(clamp(pinch/d,.9,1.1));pinch=d;return}if(holdPt)holdPt.e=e});
  let hovT=0;c.addEventListener('pointerleave',()=>setHover(null));const up=e=>{if(pend&&e.type==='pointerup'&&pts.size===1&&performance.now()-pend.t<450&&Math.hypot(e.clientX-pend.x,e.clientY-pend.y)<14&&!E.paused){const t=pend.th;path=[];goal=null;marker.visible=false;face(t.x,t.z);E.on.thing?.(t)}pend=null;pts.delete(e.pointerId);pinch=0;holdPt=null};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
  c.addEventListener('wheel',e=>{if(E.paused)return;e.preventDefault();E.zoom(e.deltaY>0?1.08:.925)},{passive:false});
  c.addEventListener('webglcontextlost',e=>{e.preventDefault();E.on.lost?.()});
  document.addEventListener('visibilitychange',()=>{hidden=document.hidden;if(!hidden){last=0;requestAnimationFrame(loop)}})};

/* ---------- pętla ---------- */
const V=new THREE.Vector3();
const toScreen=(x,y,z)=>{V.set(x,y,z).project(cam);return[(V.x+1)/2*box.clientWidth,(1-V.y)/2*box.clientHeight,Math.abs(V.x)<1.15&&Math.abs(V.y)<1.2]};
const walk=(o,dx,dz,dist)=>{const p=o.position;for(const[a,b]of[[dx,dz],[dx>0?1:-1,0],[0,dz>0?1:-1],[dz*.7,-dx*.7],[-dz*.7,dx*.7]]){if(!a&&!b)continue;const l=Math.hypot(a,b)||1,x=p.x+a/l*dist,z=p.z+b/l*dist;if(open(x,z)){p.x=x;p.z=z;p.y=lerp(p.y,groundY(x,z),.35);return true}}return false};
const turn=(o,a,k)=>{let d=a-o.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));o.rotation.y+=d*k};
const loop=t=>{if(hidden)return;requestAnimationFrame(loop);const dt=Math.min(.05,last?(t-last)/1000:.016);last=t;if(!E.town||E.off)return;
  // Pod otwartym oknem świat rysuje się rzadziej, żeby oszczędzać baterię
  if(E.paused&&(skip=(skip+1)%10)){time+=dt;if(portrait.on&&skip%2)portrait.draw(dt*2);return}time+=dt;U.uTime.value=calm?3:time;
  const h=E.hero.root,p=h.position;let moving=0;
  if(!E.paused&&!E.fight){let dx=0,dz=0;if(keys.u){dx--;dz--}if(keys.d){dx++;dz++}if(keys.l){dx--;dz++}if(keys.r){dx++;dz--}
    if(holdPt){holdPt.t+=dt;if(holdPt.t>.28){const g=ground(holdPt.e);path=[];marker.visible=false;if(Math.hypot(g[0]-p.x,g[1]-p.z)>.6){dx=g[0]-p.x;dz=g[1]-p.z}}}
    if(!dx&&!dz&&path.length){dx=path[0][0]-p.x;dz=path[0][1]-p.z;if(Math.hypot(dx,dz)<.22){path.shift();if(!path.length)marker.visible=false;dx=dz=0}}
    if(dx||dz){const l=Math.hypot(dx,dz),sp=E.ride?8.4:3.15,a=p.x,b=p.z;moving=walk(h,dx/l,dz/l,Math.min(sp*dt,path.length?l:9))?1:0;const q=Math.hypot(p.x-a,p.z-b);if(q>.001)turn(h,Math.atan2(p.x-a,p.z-b),.25);if(path.length&&q<sp*dt*.2){stepT+=dt;if(stepT>.5){path=[];goal=null;marker.visible=false;stepT=0}}else stepT=0;stepD+=q;if(stepD>.7){stepD=0;see();E.on.pos?.(E.town,p.x,p.z)}}
    if(goal&&Math.hypot(p.x-goal.x,p.z-goal.z)<reach(goal))arrive();
    E.near=null;let bd=2.5;for(const n of E.npcs){if(n.state==='ok'&&gone(n))continue;const d=Math.hypot(p.x-n.x,p.z-n.z)+(n.kind==='boss'?-1:n.kind==='door'?.9:0);if(d<bd){bd=d;E.near=n}}if(E.near!==nearWas){nearWas=E.near;E.on.near?.(E.near)}}
  E.scoot.visible=E.ride;if(E.ride){const a=E.hero.t;E.scoot.position.y=moving?Math.abs(Math.sin(a))*.07:0;E.scoot.rotation.x=moving?Math.sin(a*2)*.02:0;E.hoofs.forEach((m,i)=>{m.rotation.x=moving?Math.sin(a+(i===0||i===3?0:Math.PI))*.6:0})}E.hero.pose(dt,moving,E.ride);duelTick(dt);
  U.uHero.value.copy(p).y+=.65;heroL.position.set(p.x+.6,p.y+2.6,p.z+.6);
  if(duel){V.set((p.x+duel.n.x)/2,p.y,(p.z+duel.n.z)/2).addScaledVector(DIR,0);const k=phone||innerWidth<761?1.45:1.1;V.x+=k;V.z+=k;smooths.lerp(V,1-Math.pow(.01,dt))}else smooths.lerp(p,1-Math.pow(.0025,dt));if(wstrzas>0){smooths.x+=Math.sin(time*83)*wstrzas*.09;smooths.z+=Math.cos(time*71)*wstrzas*.09}cam.position.copy(smooths).addScaledVector(DIR,110);cam.position.y+=.8;cam.up.set(0,1,0);cam.lookAt(smooths.x,smooths.y+.8,smooths.z);cam.updateMatrixWorld();
  for(const n of E.npcs){if(n.who&&n.who.root.visible)n.who.pose(dt,0);if(n.aura)n.aura.material.opacity=.45+Math.sin(time*2)*.25;const top=n.kind==='portal'?3.9:n.who?.h?n.who.h+.15:n.kind==='boss'?4.6:n.who?2.2:n.kind==='gate'?3.1:n.kind==='exit'?.7:n.kind==='door'?2:n.kind==='loot'?.95:1.5,[x,y,on]=toScreen(n.x,n.y+top,n.z);const px=clamp(Math.round(uv(n.x)),0,127),pz=clamp(Math.round(uv(n.z)),0,127);const vis=on&&!(n.state==='ok'&&gone(n))&&cellsNear(n.x,n.z)&&(n.kind!=='door'||Math.abs(n.x-p.x)+Math.abs(n.z-p.z)<9);n.el.hidden=!vis;if(vis){n.el.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`;n.el.classList.toggle('near',n===E.near)}}
  for(const k of walkers){const o=k.w.root,q=o.position,d=Math.hypot(q.x-p.x,q.z-p.z);k.cd-=dt;let m=0;if(d<2.2&&k.cd<0){const s=SAY[k.rr()*SAY.length|0];k.el.innerHTML='<b lang="it"></b><small></small>';k.el.firstChild.textContent=s[0];k.el.lastChild.textContent=s[1];k.show=3.2;k.cd=14;k.path=[];k.wait=3}
    if(k.show>0){k.show-=dt;turn(o,Math.atan2(p.x-q.x,p.z-q.z),.12);const[x,y,on]=toScreen(q.x,q.y+2.15,q.z);k.el.hidden=!on||k.show<=0;k.el.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`}else if(!k.el.hidden)k.el.hidden=true;
    if(k.path.length){const a=k.path[0],dx=a[0]-q.x,dz=a[1]-q.z,l=Math.hypot(dx,dz);if(l<.3)k.path.shift();else{q.x+=dx/l*k.sp*dt;q.z+=dz/l*k.sp*dt;q.y=lerp(q.y,groundY(q.x,q.z),.3);turn(o,Math.atan2(dx,dz),.12);m=.45}}else{k.wait-=dt;if(k.wait<0){const s=k.spots[k.rr()*k.spots.length|0];k.path=route(q.x,q.z,s[0]+k.rr()*1.6-.8,s[1]+k.rr()*1.6-.8);k.wait=1+k.rr()*5}}k.w.pose(dt,m)}
  spotT-=dt;if(spotT<0&&!E.paused&&!E.fight){spotT=.5;spotTick()}for(const s of spots){const[x,y,on]=toScreen(s.t.x,s.t.m,s.t.z);s.sx=x;s.sy=y;s.el.hidden=!on;s.el.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`}
  for(const g of lights){const u=g.userData;u.t+=dt;const k=calm?.5:.5+.5*Math.cos(u.t*4.2);if(g.children[1])g.children[1].material.opacity=u.t<.35?.85-u.t:.2+.28*k;else g.children[0].material.opacity=.5+.4*k}
  if(E.pin){const{el,t}=E.pin,[x,y]=toScreen(t.x,t.water?.6:Math.min(t.y,t.m+2.2),t.z),w=el.offsetWidth/2+8,h=el.offsetHeight,W=box.clientWidth,HH=box.clientHeight,lo=E.pin.top||8,hi=HH-h-(E.pin.bottom||8);let X1=clamp(x,Math.min(w,W/2),Math.max(W-w,W/2)),Y1=y-h-14,side=0;if(Y1<lo){Y1=toScreen(t.x,t.water?-.6:t.b[1],t.z)[1]+18;side=1}Y1=clamp(Y1,Math.min(lo,hi),Math.max(lo,hi));el.style.transform=`translate(${X1.toFixed(1)}px,${Y1.toFixed(1)}px) translate(-50%,0)`;el.dataset.side=side}
  if(marker.visible){marker.userData.t+=dt;marker.scale.setScalar(1+Math.sin(marker.userData.t*6)*.14)}
  lampT-=dt;if(E.lamps.length){if(lampT<0){lampT=.35;const near=E.lamps.map(v=>[v,Math.hypot(v.x-smooths.x,v.z-smooths.z)]).sort((a,b)=>a[1]-b[1]).slice(0,lampLs.length).map(a=>a[0]);for(const l of lampLs)l.userData.want=near.includes(l.userData.at)?l.userData.at:null;for(const v of near)if(!lampLs.some(l=>l.userData.want===v)){const l=lampLs.find(l=>!l.userData.want);if(l)l.userData.want=v}}
    for(const l of lampLs){const u=l.userData;if(u.want!==u.at){l.intensity-=dt*4;if(l.intensity<=0){l.intensity=0;u.at=u.want;if(u.at)l.position.copy(u.at).add(V.set(.3,-.2,.3))}}else if(u.at)l.intensity=Math.min(def.night?1.25:.7,l.intensity+dt*3)}}
  if(glow)glow.material.size=1000/E.view*(E.pixel?.42:1)*(box.clientHeight/800)*(R3.getPixelRatio()>1?1:1);
  if(snow){const a=snow.geometry.attributes.position;for(let i=0;i<a.count;i++){let y=a.getY(i)-dt*(1.5+(i%5)*.25);if(y<0)y+=22;a.setY(i,y);a.setX(i,a.getX(i)+Math.sin(time+i)*dt*.35)}a.needsUpdate=true;snow.position.set(smooths.x+6,0,smooths.z+6)}
  for(const m of puffs){const{v,k,o}=m.userData,f=(time*(k<0?.9:k>1?.07:.16)+o)%1;if(k<0){const a=o*40;m.position.set(v.x+Math.cos(a)*f*.8,v.y+.8*f*(1-f)*4-f*2.4,v.z+Math.sin(a)*f*.8);m.scale.setScalar(.16);m.material.opacity=.75*(1-f)}else{m.position.set(v.x+f*k*2.2+Math.sin(time*.6+o*9)*.2,v.y+f*(k>1?9:3.2),v.z-f*k);m.scale.setScalar(k*(.7+f*2.4));m.material.opacity=.34*(1-f)*Math.min(1,f*6)}}
  gulls.forEach(g=>{const u=g.userData,a=time*u.s+u.o;g.position.set(smooths.x+Math.cos(a)*u.r+3,u.y,smooths.z+Math.sin(a)*u.r+3);g.rotation.y=-a;g.rotation.z=.25;g.scale.set(.6,.6+Math.sin(time*6+u.o)*.45,.6)});
  slonT-=dt;if(slonT<0){slonT=.08;slon=E.town!=='dom'&&zaslania()}okno+=((slon?.84:0)-okno)*(1-Math.pow(.002,dt));post.draw(scene,cam,okno);miniT-=dt;if(miniT<0){miniT=.12;drawMini()}if(portrait.on&&!E.paused)portrait.draw(dt)};
// domy i drzewa stojące między bohaterem a kamerą: ich obrysy dostaje shader, który chowa je w drugim rysowaniu
const zaslania=()=>{const p=E.hero.root.position,d=[DIR.x,DIR.y,DIR.z],hit=b=>{for(const[r,y]of[[0,.4],[0,1.05],[0,1.7],[-.36,.95],[.36,.95]]){const o=[p.x+r*.7,p.y+y,p.z-r*.7];let a=.5,z=40;for(let c=0;c<3;c++){let u=(b[c]-o[c])/d[c],v=(b[c+3]-o[c])/d[c];if(u>v)[u,v]=[v,u];a=Math.max(a,u);z=Math.min(z,v)}if(a<z)return true}return false};
  // okapy i balkony wystają poza ścianę, więc od strony kamery brzeg się nie liczy: dom za plecami nie znika
  const L=[];for(const t of E.things){const b=t.b,h=b[4]-b[1];const w=Math.max(b[3]-b[0],b[5]-b[2])>3.4?.9:0;if(h>1.6&&hit([b[0],b[1],b[2],b[3]-w,b[4]-h*.12,b[5]-w]))L.push([b[0],b[2],b[3],b[5]])}for(const b of S.boxes)if(Math.max(b[2]-b[0],b[3]-b[1])>3.2&&hit([b[0],p.y,b[1],b[2]-.3,p.y+4,b[3]-.3]))L.push(b);
  // większe obrysy pochłaniają mniejsze, żeby starczyło miejsca
  const pole=b=>(b[2]-b[0])*(b[3]-b[1]),O=[];for(const b of L.sort((a,b)=>pole(b)-pole(a)))if(O.length<6&&!O.some(o=>b[0]>=o[0]-.6&&b[1]>=o[1]-.6&&b[2]<=o[2]+.6&&b[3]<=o[3]+.6))O.push(b);
  if(O.length)U.uKto.value.forEach((v,i)=>{const b=O[i];b?v.set(b[0]-.7,b[1]-.7,b[2]+.7,b[3]+.7):v.set(1e3,1e3,1e3,1e3)});return O.length>0};
let slonT=0,slon=false,okno=0;
let skip=0,stepD=0,nearWas=null,lampT=0,miniT=0;
const cellsNear=(x,z)=>{const p=E.hero.root.position;if(Math.hypot(p.x-x,p.z-z)<12)return true;for(const c of cellsSeen){const[i,j]=c.split('.').map(Number);if(Math.hypot(i*4-46-x,j*4-46-z)<9)return true}return false};

/* ---------- minimapa ---------- */
E.mini=c=>{mini=c};
const miniPrep=()=>{miniBase=canvas(256);const g=miniBase.getContext('2d');g.drawImage(macro,0,0,256,256);const s=256/MAP;if(def.water){const d=depthC.getContext('2d').getImageData(0,0,256,256),im=g.getImageData(0,0,256,256),c=new THREE.Color(def.water[0]);for(let i=0;i<d.data.length;i+=4)if(d.data[i]>40){im.data[i]=c.r*255;im.data[i+1]=c.g*255;im.data[i+2]=c.b*255}g.putImageData(im,0,0)}
  for(const b of S.boxes){if(def.place){g.fillStyle=E.town==='lochy'?'#5a5560':'#6b6258';g.fillRect((b[0]+H)*s,(b[1]+H)*s,(b[2]-b[0])*s,(b[3]-b[1])*s);continue}g.fillStyle='#4a2a20';g.fillRect((b[0]+H)*s,(b[1]+H)*s,(b[2]-b[0])*s,(b[3]-b[1])*s);g.fillStyle='#c4694a';g.fillRect((b[0]+H)*s,(b[1]+H)*s,(b[2]-b[0])*s-1,(b[3]-b[1])*s-1)}g.strokeStyle='#d6cbb8';for(const b of def.bridges){g.lineWidth=b.w*s;g.beginPath();g.moveTo((b.a[0]+H)*s,(b.a[1]+H)*s);g.lineTo((b.b[0]+H)*s,(b.b[1]+H)*s);g.stroke()}};
const tmp=canvas(256);
const drawMini=()=>{if(!mini||!miniBase||!mini.offsetParent)return;const g=mini.getContext('2d'),n=mini.width,k=n/256*1.02;const t=tmp.getContext('2d');t.globalCompositeOperation='source-over';t.clearRect(0,0,256,256);t.drawImage(miniBase,0,0);t.globalCompositeOperation='multiply';t.drawImage(redAsGray(),0,0,256,256);t.globalCompositeOperation='source-over';
  g.setTransform(1,0,0,1,0,0);g.fillStyle='#0d0b12';g.fillRect(0,0,n,n);g.translate(n/2,n/2);g.scale(k,k*.62);g.rotate(Math.PI/4);g.drawImage(tmp,-128,-128);const s=256/MAP,dot=(x,z,c,r)=>{g.fillStyle='#120c0a';g.beginPath();g.arc(x*s,z*s,r+1.6,0,7);g.fill();g.fillStyle=c;g.beginPath();g.arc(x*s,z*s,r,0,7);g.fill()};
  for(const q of E.npcs){if(q.kind==='find'||q.kind==='door'||q.kind==='loot'||(q.state==='ok'&&gone(q)))continue;if(!cellsNear(q.x,q.z)&&q.state!=='next')continue;dot(q.x,q.z,q.kind==='gate'||q.kind==='portal'?'#7fd4ff':q.kind==='ask'?'#cfa6ff':gone(q)?'#ff5a4a':q.state==='ok'?'#7fd08a':'#ffd86b',q.state==='next'?6+Math.sin(time*4)*1.4:4.4)}const p=E.hero.root.position;dot(p.x,p.z,'#fff',4.6)};
const rg=canvas(128);const redAsGray=()=>{const a=exp.getContext('2d').getImageData(0,0,128,128),d=a.data;for(let i=0;i<d.length;i+=4){const v=26+d[i]*.9;d[i]=d[i+1]=d[i+2]=v}rg.getContext('2d').putImageData(a,0,0);return rg};

/* ---------- portret rozmówcy ---------- */
const portrait={on:false,draw(dt){this.who.pose(dt,0);if(this.talk>0){this.talk-=dt;if(this.who.head){this.who.head.rotation.x=Math.sin(time*9)*.035;this.who.head.position.y+=Math.abs(Math.sin(time*11))*.012}else this.who.body.rotation.x=Math.sin(time*7)*.03}this.r.render(this.scene,this.cam)}};
E.portrait=(cv,who)=>{if(!R3)return;try{if(!portrait.r){portrait.r=new THREE.WebGLRenderer({alpha:true,antialias:true,canvas:canvas(2)});portrait.r.outputEncoding=THREE.sRGBEncoding;portrait.r.toneMapping=THREE.ACESFilmicToneMapping;portrait.r.toneMappingExposure=1.15;portrait.scene=new THREE.Scene();const a=new THREE.DirectionalLight(0xffe2b8,1.35),b=new THREE.DirectionalLight(0x7fa0ff,.7);a.position.set(-2,2.5,3);b.position.set(3,1,-1.5);portrait.scene.add(a,b,new THREE.HemisphereLight(0xfff0e0,0x5a4a5a,.62));portrait.cam=new THREE.PerspectiveCamera(26,1,.1,40);portrait.mats=mkMats(false,false)}
  if(portrait.who){portrait.scene.remove(portrait.who.root);dispose(portrait.who.root)}const foe=typeof who==='string';portrait.who=foe?POSTACIE.foe(who,portrait.mats):POSTACIE.person(who.look,portrait.mats,who.seed||1);portrait.who.root.rotation.y=who.turn??(foe?.25:-.22);portrait.scene.add(portrait.who.root);const w=cv.clientWidth||160,h=cv.clientHeight||200;portrait.r.setPixelRatio(Math.min(2,devicePixelRatio||1));portrait.r.setSize(w,h);portrait.r.domElement.className='pcan';cv.replaceChildren(portrait.r.domElement);portrait.cam.aspect=w/h;const c=portrait.cam;if(foe){c.position.set(0,2.9,11.5);c.lookAt(0,2.25,0)}else if(who.full){c.position.set(0,1.65,7);c.lookAt(0,1.28,0)}else{c.position.set(0,2.26,3.1);c.lookAt(0,2.08,0)}if(foe&&portrait.who.malowany){const q=Math.max(portrait.who.wys*1.05,portrait.who.szer*1.03/c.aspect);portrait.who.root.rotation.y=0;c.position.set(0,q*.47,q/2/Math.tan(13*Math.PI/180));c.lookAt(0,q*.47,0)}else if(w/h>1.2&&foe)c.position.z=9.5;c.updateProjectionMatrix();portrait.on=true;portrait.talk=1.6}catch(e){portrait.on=false}};
E.spin=a=>{if(portrait.who)portrait.who.root.rotation.y+=a;return portrait.who?.root.rotation.y};E.talk=s=>{portrait.talk=s};E.noPortrait=()=>{portrait.on=false};E.cios=()=>portrait.who?.atak?.();E.hit=()=>{portrait.who?.traf?.();if(portrait.who&&!calm){const r=portrait.who.root;let k=0;const f=()=>{k+=.12;r.position.x=Math.sin(k*14)*.18*(1-k);if(k<1)requestAnimationFrame(f);else r.position.x=0};f()}};
E.debug={klatka(){const p=E.hero.root.position;smooths.copy(p);cam.position.copy(p).addScaledVector(DIR,110);cam.position.y+=.8;cam.lookAt(p.x,p.y+.8,p.z);cam.updateMatrixWorld();U.uHero.value.copy(p).y+=.9;post.draw(scene,cam,0)},route,open:(x,z)=>open(x,z),def:()=>def,S:()=>S,render:()=>R3.info.render,place,cam:()=>cam,mats:()=>charMats};
window.GRA=E;
}
