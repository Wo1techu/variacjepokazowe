'use strict';
// Malowany koń pod siodłem: tułów na siatce z wagami i cztery nogi zginane w stawach (obrazy: kon_obrazy.js).
// Obraz jest namalowany po skosie; przy jeździe prosto w bok lub w głąb lekko się przekrzywia, żeby kopyta szły po drodze.
{
const SIN=.5196,COS=.8544,ST=1/COS,PI=Math.PI,TX={},cl=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,k)=>a+(b-a)*k,gl=u=>u<=0?0:u>=1?1:u*u*(3-2*u);
const KROK=6.6,LOT=.6,FAZA=[.12,.62,0,.48]; // długość skoku, część cyklu w powietrzu, kolejność nóg w galopie
const widok=(D,u)=>{const[gx,gy]=D.G,X=x=>(x-gx)*u,Y=y=>(gy-y)*u,P=[],U=[],I=[],q2=q=>[X(q[0]),Y(q[1])];
  const siatka=(c,nx,ny)=>{const a=P.length/2;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){P.push(X(mix(c.r[0],c.r[2],i/nx)),Y(mix(c.r[1],c.r[3],j/ny)));U.push(mix(c.u[0],c.u[2],i/nx),mix(c.u[1],c.u[3],j/ny))}for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const k=a+j*(nx+1)+i;I.push(k,k+nx+1,k+1,k+1,k+nx+1,k+nx+2)}return[a,P.length/2]};
  const nogi=D.nogi.map((n,i)=>{const r=siatka(D.cz[i+1],4,24),J=n.J.map(q2),W=[];for(let k=r[0];k<r[1];k++){const y=P[k*2+1],l1=J[0][1]-J[1][1],l2=J[1][1]-J[2][1],b=gl((J[1][1]-y)/(l1*.4)+.5),c=gl((J[2][1]-y)/(l2*.4)+.5);W.push(1-b,b*(1-c),b*c)}return{r,J,W,t:n.t,S:q2(n.S)}});
  const t=siatka(D.cz[0],...D.N);return{P,U,I,nogi,t,W:D.W,kark:q2(D.kark),nasada:q2(D.nasada),siodlo:q2(D.siodlo)}};
window.KON=(H,mats)=>{const V={},G={},u=.8*H/505;for(const n of['przod','tyl']){const v=V[n]=widok(KONIK[n],u),N=v.P.length/2,g=G[n]=new THREE.BufferGeometry(),no=new Float32Array(N*3);for(let i=0;i<N;i++){no[i*3+1]=.55;no[i*3+2]=.83}g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(N*3),3).setUsage(THREE.DynamicDrawUsage));g.setAttribute('normal',new THREE.BufferAttribute(no,3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(v.U),2));g.setIndex(v.I);
    if(!TX[n]){const t=TX[n]=new THREE.TextureLoader().load(KONIK[n].img);t.encoding=THREE.sRGBEncoding;t.anisotropy=4}}
  const m=new THREE.MeshLambertMaterial({map:TX.przod,emissive:0xffffff,emissiveIntensity:.3,emissiveMap:TX.przod,transparent:true,alphaTest:.3,side:THREE.DoubleSide,depthFunc:THREE.LessEqualDepth});m.onBeforeCompile=mats.plain.onBeforeCompile;m.customProgramCacheKey=mats.plain.customProgramCacheKey;
  const s=new THREE.Mesh(G.przod,m),cg={przod:G.przod.clone(),tyl:G.tyl.clone()},cm=new THREE.MeshBasicMaterial({map:TX.przod,color:0,transparent:true,opacity:.36,alphaTest:.16,side:THREE.DoubleSide,depthFunc:THREE.LessDepth}),cien=new THREE.Mesh(cg.przod,cm);s.frustumCulled=cien.frustumCulled=false;cien.renderOrder=1;
  const g=new THREE.Group();g.add(s,cien);let faza=0,ruch=0,t=0,wid='',po=0,sz=1;const Z={g,u,siodlo:[0,0],pochyl:0};
  // dl: przebyta droga w jednostkach konia; hx, hz: kierunek na ekranie (w bok bez odbicia, do widza)
  Z.klatka=(dt,{dl,idzie,flip:F,back,hx,hz})=>{t+=dt;const n=back?'tyl':'przod',v=V[n],zn=back?-1:1,nowy=n!==wid;if(nowy){wid=n;m.map=m.emissiveMap=cm.map=TX[n];s.geometry=G[n];cien.geometry=cg[n]}
    ruch=cl(ruch+(idzie?dt*5:-dt*4),0,1);const w=gl(ruch),sp=1-w;if(idzie||ruch>0)faza=(faza+Math.max(dl,ruch>0&&!idzie?dt*3*ruch:0)/KROK)%1;
    const ax=Math.max(.25,Math.abs(hx)),cel=cl((hz*SIN/ax-zn*SIN)*.62,-.3,.3),e=nowy?1:1-Math.exp(-dt*9);po=mix(po,cel,e);sz=mix(sz,cl(ax/.707,.84,1.12),e);
    const fx=-.707,fz=.707*zn,A=faza*2*PI,by=w*(.055+.075*Math.sin(A-.9))*H*.36,obr=w*.045*Math.sin(A+.5)*zn*-1,co=Math.cos(obr),si=Math.sin(obr);
    const cx=v.siodlo[0],cy=v.siodlo[1]*.8,tul=(x,y)=>{const a=x-cx,b=y-cy;return[cx+a*co-b*si,cy+a*si+b*co+by+sp*Math.sin(t*1.7)*.004*H*cl(y/H*2,0,1)]};
    const nog=v.nogi.map((k,i)=>{const p=(faza+FAZA[i])%1,AM=k.t?.56:.6;let a,z=0;if(p<LOT){const q=p/LOT;a=mix(-AM,AM*1.05,gl(q));z=Math.sin(PI*Math.min(1,q*1.12))**1.2*(k.t?1.05:1.35)}else{const q=(p-LOT)/(1-LOT);a=mix(AM*1.05,-AM,q);z=q>.8?(q-.8)*1.2:0}
      a*=w;z*=w;const J=k.J,ob=(p0,p1,th)=>{const x=p1[0]-p0[0],h=(p1[1]-p0[1])/COS,f=-h*Math.sin(th);return[x+f*fx,h*Math.cos(th)*COS-f*fz*SIN]};
      const j0=tul(...J[0]),r1=ob(J[0],J[1],a),j1=[j0[0]+r1[0],j0[1]+r1[1]],r2=ob(J[1],J[2],a-z),j2=[j1[0]+r2[0],j1[1]+r2[1]],r3=ob(J[2],k.S,a*.6-z*1.35),s3=[j2[0]+r3[0],j2[1]+r3[1]];
      return[kosc(J[0],J[1],j0,j1),kosc(J[1],J[2],j1,j2),kosc(J[2],k.S,j2,s3)]});
    const pa=G[n].attributes.position.array,sk=(x,y)=>[x*sz,y+x*po],put=(i,x,y)=>{const Y=(y+x*po)*ST,d=Math.max(.1,(-Y+.05)/SIN);pa[i*3]=x*sz*F;pa[i*3+1]=Y+d*SIN;pa[i*3+2]=d*COS};
    v.nogi.forEach((k,i)=>{const[a,b,c]=nog[i];for(let j=k.r[0],q=0;j<k.r[1];j++,q+=3){const x=v.P[j*2],y=v.P[j*2+1],A1=a(x,y),B1=b(x,y),C1=c(x,y),W=k.W;put(j,A1[0]*W[q]+B1[0]*W[q+1]+C1[0]*W[q+2],A1[1]*W[q]+B1[1]*W[q+1]+C1[1]*W[q+2])}});
    // głowa kiwa się w takt skoku, na postoju czasem się schyla; ogon macha, a w biegu odchodzi do tyłu
    const gn=w*.085*Math.sin(A+1.6)+sp*(Math.sin(t*.8)*.02+Math.max(0,Math.sin(t*.31)-.72)*.42),cg1=Math.cos(gn),sg=Math.sin(gn),og=sp*Math.sin(t*1.9)*Math.max(.25,Math.sin(t*.43))*.13+w*(.2+.1*Math.sin(A+1)),c2=Math.cos(og),s2=Math.sin(og);
    for(let i=v.t[0],q=0;i<v.t[1];i++,q+=6){const x=v.P[i*2],y=v.P[i*2+1],W=v.W;let[a,b]=tul(x,y);const wg=W[q],wo=W[q+1];
      if(wg){const X=x-v.kark[0],Y=y-v.kark[1],p=tul(v.kark[0]+X*cg1-Y*sg,v.kark[1]+X*sg+Y*cg1);a=mix(a,p[0],wg);b=mix(b,p[1],wg)}
      if(wo){const X=x-v.nasada[0],Y=y-v.nasada[1],p=tul(v.nasada[0]+X*c2-Y*s2,v.nasada[1]+X*s2+Y*c2);a+=(p[0]-a)*wo;b+=(p[1]-b)*wo}
      for(let j=0;j<4;j++){const k=W[q+2+j];if(k){const p=nog[j][0](x,y);a=mix(a,p[0],k);b=mix(b,p[1],k)}}put(i,a,b)}
    G[n].attributes.position.needsUpdate=true;
    const c=cg[n].attributes.position.array;for(let i=0;i<c.length/3;i++){const d=pa[i*3+2],y=(pa[i*3+1]-d/COS*SIN)*COS;c[i*3]=pa[i*3]+Math.max(0,y)*.42;c[i*3+1]=.045;c[i*3+2]=y>0?-y*.34:-y/SIN}cg[n].attributes.position.needsUpdate=true;
    const q=tul(...v.siodlo);Z.siodlo=sk(...q);Z.skok=w*Math.sin(A-.9);Z.pochyl=obr};
  return Z};
const kosc=(a,b,c,d)=>{const ax=b[0]-a[0],ay=b[1]-a[1],L=Math.hypot(ax,ay)||1,ux=ax/L,uy=ay/L,bx=d[0]-c[0],by=d[1]-c[1],M=Math.hypot(bx,by)||.001,vx=bx/M,vy=by/M,s=cl(M/L,.35,1.25);return(x,y)=>{const t=((x-a[0])*ux+(y-a[1])*uy)*s,n=-(x-a[0])*uy+(y-a[1])*ux;return[c[0]+vx*t-vy*n,c[1]+vy*t+vx*n]}};
}
