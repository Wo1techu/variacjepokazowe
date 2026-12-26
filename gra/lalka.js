'use strict';
// Malowany bohater jako lalka: tułów, ręce i nogi to osobne kawałki obrazu zginane w stawach.
// Stopa po postawieniu stoi w jednym punkcie mapy, aż ją podniesie, więc nic się nie ślizga.
{
const SIN=.5196,COS=.8544,ST=1/COS,PI=Math.PI,mix=(a,b,k)=>a+(b-a)*k,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),gl=u=>u*u*(3-2*u);
const KROK=2.6,LOT=.63,PRZOD=.44; // długość dwóch kroków, część cyklu w powietrzu, jak daleko przed biodrem ląduje stopa
// przygotowanie jednego widoku: siatki części, wagi stawów, spoczynkowe położenie w jednostkach świata
const widok=(D,H)=>{const u=H/D.wys,[gx,gy]=D.G,X=x=>(x-gx)*u,Y=y=>(gy-y)*u,czesci=[],P=[],U=[],I=[];
  const siatka=(c,nx,ny,f)=>{const a=P.length/2;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const x=mix(c.r[0],c.r[2],i/nx),y=mix(c.r[1],c.r[3],j/ny);P.push(X(x),Y(y));U.push(mix(c.u[0],c.u[2],i/nx),mix(c.u[1],c.u[3],j/ny));f(x,y)}const q=[];for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const k=a+j*(nx+1)+i;q.push(k,k+nx+1,k+1,k+1,k+nx+1,k+nx+2)}I.push(q);return[a,P.length/2]};
  // waga: 0 pierwszy odcinek, 1 drugi, 2 stopa lub dłoń
  const konczyna=(c,J,ost)=>{const W=[],[a,b,d]=J,l1=Math.hypot(b[0]-a[0],b[1]-a[1]),l2=Math.hypot(d[0]-b[0],d[1]-b[1]);const r=siatka(c,5,26,(x,y)=>{const t1=((x-b[0])*(d[0]-a[0])+(y-b[1])*(d[1]-a[1]))/Math.hypot(d[0]-a[0],d[1]-a[1]),t2=((x-d[0])*(d[0]-b[0])+(y-d[1])*(d[1]-b[1]))/l2;const k=gl(cl(t1/(l1*.34)+.5,0,1)),s=ost?gl(cl(t2/(l2*.3)+.6,0,1)):0;W.push((1-k),k*(1-s),k*s)});return{r,W,J:J.map(q=>[X(q[0]),Y(q[1])])}};
  const tw=[],t=siatka(D.cz[0],9,22,(x,y)=>tw.push(cl((y-D.pas)/(D.kraj-D.pas),0,1.1),gl(cl((D.kark[1]+14-y)/42,0,1)),cl((D.pas-y)/200,0,1.5)));
  const nogi=D.nogi.map((n,i)=>{const k=konczyna(D.cz[1+i],n.J,1);k.S=[X(n.S[0]),Y(n.S[1])];k.T=[X(n.T[0]),Y(n.T[1])];
    // spoczynek w trzech wymiarach: a w prawo, b w stronę widza, h w górę
    const b0=-k.S[1]/SIN,a0=k.S[0],[hx,hy]=k.J[0],hb=b0*.5;k.st=[a0,b0];k.ko=[k.J[2][0],(k.J[2][1]+b0*SIN)/COS];k.bi=[hx,hb,(hy+hb*SIN)/COS];k.dl=Math.hypot(k.bi[0]-k.ko[0],hb-b0,k.bi[2]-k.ko[1]);const f=Math.hypot(k.J[1][0]-hx,k.J[1][1]-hy)/(Math.hypot(k.J[1][0]-hx,k.J[1][1]-hy)+Math.hypot(k.J[2][0]-k.J[1][0],k.J[2][1]-k.J[1][1]));k.l1=k.dl*f*1.01;k.l2=k.dl*(1-f)*1.01;return k});
  const rece=D.rece.map((n,i)=>{const k=konczyna(D.cz[3+i],n.J,0);k.dlon=[X(n.J[3][0]),Y(n.J[3][1])];return k});
  return{D,u,P,U,I,t,tw,nogi,rece,pas:Y(D.pas),kark:[X(D.kark[0]),Y(D.kark[1])],bx:X((D.nogi[0].J[0][0]+D.nogi[1].J[0][0])/2)}};
// punkt świata (a, b, h) na płaszczyźnie obrazu
const rz=(a,b,h)=>[a,h*COS-b*SIN];
const kolano=(h,k,l1,l2,hd)=>{const dx=k[0]-h[0],dy=k[1]-h[1],dz=k[2]-h[2],d=cl(Math.hypot(dx,dy,dz),.01,(l1+l2)*.999),L=Math.hypot(dx,dy,dz)||1,n=[dx/L,dy/L,dz/L],t=(l1*l1-l2*l2+d*d)/(2*d),w=Math.sqrt(Math.max(0,l1*l1-t*t));let v=[hd[0],hd[1],0];const s=v[0]*n[0]+v[1]*n[1];v=[v[0]-s*n[0],v[1]-s*n[1],-s*n[2]];const q=Math.hypot(...v)||1;return{k:[h[0]+n[0]*t+v[0]/q*w,h[1]+n[1]*t+v[1]/q*w,h[2]+n[2]*t+v[2]/q*w],s:[h[0]+n[0]*d,h[1]+n[1]*d,h[2]+n[2]*d]}};
// przekształcenie odcinka spoczynkowego (a,b) na nowy (c,d): obrót i skrót wzdłuż osi, szerokość bez zmian
const kosc=(a,b,c,d)=>{const ax=b[0]-a[0],ay=b[1]-a[1],L=Math.hypot(ax,ay)||1,ux=ax/L,uy=ay/L,bx=d[0]-c[0],by=d[1]-c[1],M=Math.hypot(bx,by)||.001,vx=bx/M,vy=by/M,s=cl(M/L,.3,1.25);return(x,y)=>{const t=((x-a[0])*ux+(y-a[1])*uy)*s,n=-(x-a[0])*uy+(y-a[1])*ux;return[c[0]+vx*t-vy*n,c[1]+vy*t+vx*n]}};
const TXL={};window.lalka=(H,mats,farba,stroj)=>{
  const V={},tex={};for(const n of['przod','tyl']){V[n]=widok(LALKA[n],H);if(stroj){tex[n]=stroj(n).t;continue}const t=TXL[n]||(TXL[n]=new THREE.TextureLoader().load(LALKA[n].img));t.encoding=THREE.sRGBEncoding;t.anisotropy=4;tex[n]=t}
  const G={};for(const n in V){const v=V[n],g=new THREE.BufferGeometry(),N=v.P.length/2,p=new THREE.BufferAttribute(new Float32Array(N*3),3),no=new Float32Array(N*3);for(let i=0;i<N;i++){no[i*3+1]=.55;no[i*3+2]=.83}p.setUsage(THREE.DynamicDrawUsage);g.setAttribute('position',p);g.setAttribute('normal',new THREE.BufferAttribute(no,3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(v.U),2));v.ord=[0,1,2,3,4,5,6,7].map(n=>{const o=n&1?[2,1]:[1,2],r=[3,4].filter((x,i)=>n>>(i+1)&1);return[...r,...o,0,...[3,4].filter(x=>!r.includes(x))]}).map(o=>new THREE.BufferAttribute(new Uint16Array(o.flatMap(i=>v.I[i])),1));g.setIndex(v.ord[0]);G[n]=g}
  const m=new THREE.MeshLambertMaterial({map:tex.przod,emissive:0xffffff,emissiveIntensity:.3,emissiveMap:tex.przod,transparent:true,alphaTest:.3,side:THREE.DoubleSide,depthFunc:THREE.LessEqualDepth});m.onBeforeCompile=mats.plain.onBeforeCompile;m.customProgramCacheKey=mats.plain.customProgramCacheKey;const maluj=farba(m);
  const s=new THREE.Mesh(G.przod,m);s.frustumCulled=false;
  const cm=new THREE.MeshBasicMaterial({map:tex.przod,color:0,transparent:true,opacity:.36,alphaTest:.16,side:THREE.DoubleSide,depthFunc:THREE.LessDepth}),cien=new THREE.Mesh(G.przod.clone(),cm);cien.frustumCulled=false;cien.renderOrder=1;
  // ciemna plama pod każdą stopą
  const pl=document.createElement('canvas');pl.width=pl.height=64;{const c=pl.getContext('2d'),q=c.createRadialGradient(32,32,2,32,32,31);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.45,'rgba(255,255,255,.7)');q.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=q;c.fillRect(0,0,64,64)}
  const pt=new THREE.CanvasTexture(pl),slady=[0,1].map(()=>{const q=new THREE.Mesh(new THREE.PlaneGeometry(1,1).rotateX(-PI/2),new THREE.MeshBasicMaterial({map:pt,color:0,transparent:true,depthWrite:false}));q.renderOrder=1;return q});
  const g=new THREE.Group();g.add(s,cien,...slady);
  const Z={g,s,cien,faza:0,ruch:0,t:0,flip:1,back:false,st:[{},{}],dlon:[[0,0],[0,0]],tyl:[0,0],hd:[-.707,.707]};let widokT='';
  const st=Z.st;st.forEach(f=>{f.x=f.z=f.x0=f.z0=0;f.w=false;f.y=0});
  // dt, przesunięcie w świecie od poprzedniej klatki, położenie, obrót, stan
  Z.klatka=(dt,o)=>{Z.t+=dt;const{X,Zz,rot,world,ride,garda,ciecie}=o,sk=o.sk||1;const r=rot;
    // z histerezą, żeby postać nie przeskakiwała między widokami przy ruchu prosto
    const cr=Math.cos(r),sr=Math.sin(r);Z.back=world&&(Z.back?cr<.12:cr<-.12);if(sr>.14)Z.flip=-1;else if(sr<-.14)Z.flip=1;if(!world){Z.flip=sr>.02?-1:1}
    const n=Z.back?'tyl':'przod',v=V[n],F=Z.flip;if(n!==widokT){widokT=n;m.map=m.emissiveMap=cm.map=tex[n];s.geometry=G[n];maluj(n);cien.geometry.dispose();cien.geometry=G[n].clone();for(const f of st)f.nowe=1}
    const dx=o.dx,dz=o.dz,dl=Math.hypot(dx,dz),idzie=o.idzie&&!ride&&world;Z.ruch=cl(Z.ruch+(idzie?dt*9:-dt*6),0,1);const w=gl(Z.ruch);
    let hx=sr,hz=cr;{const a=hx*F,l=Math.hypot(a,hz)||1;Z.hd=[a/l,hz/l]}const hd=ride?[-.707,Z.back?-.707:.707]:Z.hd,bok=[hd[1],-hd[0]];
    // świat -> układ ekranu (a w prawo, b do widza), z odbiciem lustrzanym
    const lok=(x,z)=>{const p=(x-X)/sk,q=(z-Zz)/sk;return[(p-q)*.7071*F,(p+q)*.7071]},swi=(a,b)=>{a*=F*sk;b*=sk;return[X+(a+b)*.7071,Zz+(b-a)*.7071]};
    if(!idzie&&Z.ruch===0){Z.faza=0}else if(idzie)Z.faza+=Math.min(dl,.6)/sk/KROK;
    const N1=[],znak=Z.back?1:-1,faz=[];
    for(let i=0;i<2;i++){const f=st[i],k=v.nogi[i],s0=(i?-1:1)*znak,cel=[bok[0]*s0*.15,bok[1]*s0*.15];const p=((Z.faza+i*.5+.02)%1+1)%1;faz[i]=p;
      if(!idzie&&Z.ruch===0||f.nowe&&!idzie){[f.x,f.z]=swi(...k.st);f.w=false;f.y=0;f.pi=0;f.nowe=0}
      else if(idzie){if(p<LOT){if(!f.w){f.w=true;f.x0=f.x;f.z0=f.z}const q=p/LOT,zost=(1-q)*LOT*KROK+PRZOD;const[lx,lz]=swi(cel[0]+hd[0]*zost,cel[1]+hd[1]*zost),e=gl(q);f.x=mix(f.x0,lx,e);f.z=mix(f.z0,lz,e);f.y=Math.pow(Math.sin(PI*Math.min(1,q*1.02)),1.1)*(.2+.2*(1-q));f.pi=q<.45?mix(.55,.75,q/.45):mix(.75,-.3,(q-.45)/.55)}
        else{if(f.w){f.w=false}const q=(p-LOT)/(1-LOT);f.y=q>.6?gl((q-.6)/.4)*.13:0;f.pi=q<.15?-.3*(1-q/.15):q>.6?gl((q-.6)/.4)*.55:0}
        // stopa zostawiona zbyt daleko (skręt, teleport) wraca pod biodro
        const c=lok(f.x,f.z);if(Math.hypot(...c)>1.6){[f.x,f.z]=swi(...cel)}f.nowe=0}
      else{const[rx,rz1]=swi(...k.st),e=1-Math.exp(-dt*16);f.x=mix(f.x,rx,e);f.z=mix(f.z,rz1,e);f.y*=1-e;f.pi=(f.pi||0)*(1-e);f.w=false}
      N1[i]=lok(f.x,f.z)}
    const pod=((faz[0]-(LOT+(1-LOT)/2))*4*PI),A=.055,podsk=-Math.cos(pod)*A*w-.05*w,oddech=Math.sin(Z.t*1.9),spok=1-w,kol=Math.cos((faz[0]-LOT)*2*PI),ram=kol*w;
    Z.gar=mix(Z.gar||0,garda?1:0,1-Math.exp(-dt*9));const wypad=ciecie>0?Math.sin(Math.min(1,(1-ciecie)*1.4)*PI):0,ciez=spok*(Math.sin(Z.t*.62)*.03+Z.gar*Math.sin(Z.t*3.1)*.03),bx=ciez+hd[0]*wypad*.2,by=podsk-Z.gar*(.075+.022*Math.abs(Math.sin(Z.t*3.1)))-wypad*.07;
    // nogi
    const J=[],AN=[];for(let i=0;i<2;i++){const k=v.nogi[i],f=st[i],c=N1[i],bi=[k.bi[0]*mix(1,.82,w)+bx,k.bi[1]*mix(1,.4,w)-0,k.bi[2]+by],kf=[c[0]+k.ko[0]-k.st[0],c[1],k.ko[1]+f.y*w];
      const R=kolano(bi,kf,k.l1,k.l2,hd),h2=rz(...bi);let kn=rz(...R.k),an=rz(...R.s);
      // poprawka: w spoczynku stawy muszą trafić w namalowane
      if(!k.po){const q=kolano(k.bi,[k.ko[0],k.st[1],k.ko[1]],k.l1,k.l2,[-.707,Z.back?-.707:.707]),z=rz(...q.k);k.po=[k.J[1][0]-z[0],k.J[1][1]-z[1]]}
      const e=mix(1,.35,w);kn=[kn[0]+k.po[0]*e,kn[1]+k.po[1]*e];
      if(!idzie&&Z.ruch===0&&Z.gar<.02){an=[k.J[2][0],k.J[2][1]];kn=[k.J[1][0]+ciez*.5,k.J[1][1]]}
      if(ride){const z=Z.back?-1:1,bl=i===(Z.back?0:1),o=(bl?1:-1)*.46,p=(l,f,d,q)=>rz(l*(f*-.707+q*z*.707),l*(f*z*.707+q*.707),-l*d),a=p(k.l1,.62,.64,o),b=p(k.l2,-.16,.97,.05);kn=[k.J[0][0]+a[0],k.J[0][1]+a[1]];an=[kn[0]+b[0],kn[1]+b[1]]}
      J[i]=[h2,kn,an];AN[i]=(f.pi||0)*w*(hd[0]<0?-1:1)*-1*Math.min(1,Math.abs(hd[0])*1.15+.12)*(ride?0:1)}
    // tułów: pochylenie w stronę ruchu, skręt barków, oddech, głowa patrzy przed siebie
    const poch=w*hd[0]*-.085+spok*ciez*.35,cp=Math.cos(poch),sp=Math.sin(poch),px=v.bx,py=v.pas,wyp=wypad*.14;
    const tul=(x,y,gl0,gora)=>{x+=wyp*hd[0]*gora;const X1=x-px,Y1=y-py;let a=px+X1*cp-Y1*sp+bx,b=py+X1*sp+Y1*cp+by*COS;b+=(gora*.018*oddech*spok);a+=X1*gora*.02*oddech*spok+X1*gora*-.03*Math.abs(ram);return[a,b]};
    const glo=spok*Math.sin(Z.t*.47)*.05+spok*Math.max(0,Math.sin(Z.t*.21)-.8)*.3-poch*.6+ram*.02,cg=Math.cos(glo),sg=Math.sin(glo);
    const po=G[n].attributes.position.array,pr=1/SIN,put=(i,x,y)=>{const Y1=y*ST,d=ride?.6:world?Math.max(.1,(-Y1+.05)*pr):0;po[i*3]=x*F;po[i*3+1]=Y1+d*SIN;po[i*3+2]=d*COS};
    const kr=[0,1].map(i=>[J[i][1][0]-v.nogi[i].J[1][0],J[i][1][1]-v.nogi[i].J[1][1]]),pn=v.nogi.map(k=>k.J[1][0]);
    for(let i=v.t[0],q=0;i<v.t[1];i++,q+=3){let x=v.P[i*2],y=v.P[i*2+1];const fa=v.tw[q],h=v.tw[q+1],go=v.tw[q+2];if(h>0){const a=x-v.kark[0],b=y-v.kark[1];x=mix(x,v.kark[0]+a*cg-b*sg,h);y=mix(y,v.kark[1]+a*sg+b*cg,h)}
      let[a,b]=tul(x,y,h,go);if(fa>0){const k=cl((x-pn[0])/(pn[1]-pn[0]),0,1),e=fa*fa;a+=mix(kr[0][0],kr[1][0],k)*.42*e+Math.sin(Z.t*2.3+x*5)*.008*e;b+=Math.max(0,mix(kr[0][1],kr[1][1],k))*.4*e+Math.abs(ram)*.02*e}put(i,a,b)}
    const zgin=(k,j,ost)=>{const R=k.J,A1=kosc(R[0],R[1],j[0],j[1]),B1=kosc(R[1],R[2],j[1],j[2]);let C1=null;if(ost!==undefined){const c=Math.cos(ost),d=Math.sin(ost),T=k.T,q=ost?1:0;C1=(x,y)=>{const a=x-R[2][0],b=y-R[2][1];return[j[2][0]+a*c-b*d,j[2][1]+a*d+b*c]}}
      for(let i=k.r[0],q=0;i<k.r[1];i++,q+=3){const x=v.P[i*2],y=v.P[i*2+1],a=A1(x,y),b=B1(x,y),W=k.W;let X1=a[0]*W[q]+b[0]*W[q+1],Y1=a[1]*W[q]+b[1]*W[q+1];if(C1){const c=C1(x,y);X1+=c[0]*W[q+2];Y1+=c[1]*W[q+2]}put(i,X1,Y1)}return[A1,B1]};
    for(let i=0;i<2;i++){zgin(v.nogi[i],J[i],AN[i]);if(ride&&i===(Z.back?1:0)){const k=v.nogi[i];for(let j=k.r[0];j<k.r[1];j++)put(j,...J[i][0])}} // dalsza noga jeźdźca jest za koniem
    // ręce: przeciwnie do nóg, z ugięciem w łokciu; w walce ręka z mieczem unosi się i tnie
    const mieczR=Z.back?0:1;for(let i=0;i<2;i++){const k=v.rece[i],R=k.J,b0=tul(R[0][0],R[0][1],0,1);const kk=i?-kol:kol;let th=(-kk*.46-.06)*w+spok*(Math.sin(Z.t*1.1+i*1.7)*.035),lo=w*(.5-.3*kk)+spok*(.03+.03*Math.sin(Z.t*.9+i));
      const uzbr=o.bron&&i===mieczR;if(uzbr){th=th*.6-.1*w;lo*=.55}else if(o.bron&&o.tarcza){th*=.45;lo=mix(lo,.75,.6*w)}
      if(garda){if(i===mieczR){th=.35;lo=1.05+Math.sin(Z.t*2.2)*.06;if(ciecie>0){const u=1-ciecie,q=u<.28?gl(u/.28):1-gl(Math.min(1,(u-.28)/.34));th=mix(u<.28?.35:-.1,2.2,q);lo=mix(u<.28?1.05:.25,1.5,q);if(u>.7){const e=gl((u-.7)/.3);th=mix(th,.35,e);lo=mix(lo,1.05,e)}}}else{th=.3;lo=1.15+Math.sin(Z.t*2.2+1)*.05}}
      if(ride){th=.5;lo=.7}
      // ręka wysunięta w głąb obrazu chowa się za tułowiem
      Z.tyl[i]=world&&(Z.back?th+lo*.5>(Z.tyl[i]?.12:.24):i===0&&th<(Z.tyl[i]?-.06:-.16))?1:0;
      const obr=(p,q,an)=>{const a=q[0]-p[0],h=(q[1]-p[1])/COS,f=0,c=Math.cos(an),d=Math.sin(an),f2=-h*d,h2=h*c;return rz(a+f2*hd[0],f2*hd[1],h2)};
      const u1=obr(R[0],R[1],th),el=[b0[0]+u1[0],b0[1]+u1[1]],u2=obr(R[1],R[2],th+lo),dl=[el[0]+u2[0],el[1]+u2[1]],T=zgin(k,[b0,el,dl]),q=T[1](...k.dlon);Z.dlon[i]=[q[0]*F,q[1]*ST];Z.kat=Z.kat||[];Z.kat[i]=Math.atan2(u2[0]*F,-u2[1])}
    const p0=G[n].attributes.position;p0.needsUpdate=true;
    // dalsza noga pod spodem; ręka oddalona od widza chowa się za tułowiem, gdy idzie bokiem
    const kol0=N1[0][1]>N1[1][1]?1:0;s.geometry.setIndex(v.ord[kol0+Z.tyl[0]*2+Z.tyl[1]*4]);
    // cień: ta sama sylwetka położona na ziemi
    cien.visible=world;if(cien.visible){const wz=(Z.nad||0)*COS,c=cien.geometry.attributes.position.array;for(let i=0;i<c.length/3;i++){const d=po[i*3+2],y=(po[i*3+1]-d/COS*SIN)*COS;const yy=y+wz;c[i*3]=po[i*3]+Math.max(0,yy)*.42;c[i*3+1]=.045-(Z.nad||0);c[i*3+2]=yy>0?-yy*.34:-yy/SIN}cien.geometry.attributes.position.needsUpdate=true}
    slady.forEach((q,i)=>{q.visible=world&&!ride;if(!q.visible)return;const h=st[i].y*w,c=N1[i];q.position.set(c[0]*F,.052,c[1]);q.scale.set(.62+h*.5,1,.5+h*.5);q.material.opacity=Math.max(.12,.62-h*1.3)});
    Z.wys=podsk;Z.biodro=[(v.nogi[0].J[0][0]+v.nogi[1].J[0][0])/2,(v.nogi[0].J[0][1]+v.nogi[1].J[0][1])/2]};
  return Z};
}
