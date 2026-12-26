// Osiem miejsc: ukształtowanie terenu, ulice, światło, budowle i miejsca spotkań.
{
const {MAP,H,rng,noise,fbm,lerp,clamp,smooth,Batch,P,house,T,X,F,balcony,awning,torch,keep,rampart,gatehouse,banner,flag,horse}=SWIAT;
const seg=(px,pz,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=clamp(((px-a[0])*dx+(pz-a[1])*dz)/(dx*dx+dz*dz||1),0,1);return Math.hypot(px-a[0]-t*dx,pz-a[1]-t*dz)};
const poly=(x,z,pts)=>{let m=1e9;for(let i=0;i<pts.length-1;i++)m=Math.min(m,seg(x,z,pts[i],pts[i+1]));return m};
const step=(a,b,v)=>smooth(clamp((v-a)/(b-a),0,1));
const cone=(x,z,cx,cz,r,h)=>{const d=Math.hypot(x-cx,z-cz)/r;return d<1?h*Math.pow(1-d,1.6):0};
const rough=(x,z)=>fbm(x*.16+50,z*.16+50,5)-.5;

/* ---------- budowle ---------- */
const rose=(g,y,r,c)=>{g.cyl('plain','#f4ecdc',0,y,0,r*2.3,.12,{rx:Math.PI/2,s:20});g.cyl(c==='#27374a'?'plain':'glow',c,0,y,.05,r*1.9,.12,{rx:Math.PI/2,s:20});for(let i=0;i<8;i++)g.box('plain','#f4ecdc',0,y,.18,.07,r*.95,.05,0,0,i*Math.PI/4)};
const tower=(g,w,h,wall,o={})=>g.tag(o.tag||'campanile',g=>{g.box(o.mat||'stone',wall,0,0,0,w,h,w);g.box('stone',o.trim,0,0,0,w+.3,.8,w+.3);
  for(let y=3;y<h-3;y+=2.6)for(const r of[0,Math.PI/2]){const s=g.sub(0,y,0,r).sub(0,0,w/2+.01);s.box('plain','#2b3340',0,0,0,w*.16,1.1,.06);s.put('plain','#2b3340',P.arch(),0,1.08,0,w*.16,w*.16,.06);if(o.bands)g.box('plain',o.trim,0,y-1,0,w+.12,.16,w+.12)}
  g.box('plain',o.trim,0,h-3,0,w+.4,.25,w+.4);
  for(const r of[0,Math.PI/2])for(const k of[-1,1]){const s=g.sub(0,h-2.6,0,r).sub(k*w*.22,0,w/2+.02);s.box('plain','#20262f',0,0,0,w*.28,1.5,.06);s.put('plain','#20262f',P.arch(),0,1.48,0,w*.28,w*.28,.06)}
  g.box('plain',o.trim,0,h,0,w+.6,.3,w+.6);
  if(o.top==='spire'){g.put('tile',o.rc,P.hip(),0,h+.3,0,w+.5,w*2.1,w+.5);g.orb('plain','#d9b25a',0,h+w*2.1+.4,0,.3);if(o.snow)g.put('snow','#f4f8ff',P.hip(),0,h+.32,0,w+.7,w*.8,w+.7)}
  if(o.top==='batt')for(let i=-1;i<=1;i++)for(const[a,b]of[[i,1],[i,-1],[1,i],[-1,i]])g.box('stone',wall,a*w*.45,h+.3,b*w*.45,w*.2,.7,w*.2);
  if(o.top==='flat')g.box('plain',o.trim,0,h+.3,0,w*.8,.5,w*.8)});
const church=(g,o)=>g.tag('chiesa',g=>{const{w,l,h}=o;g.box(o.mat||'plaster',o.wall,0,0,0,w,h,l);g.box('stone',o.trim,0,0,0,w+.2,.7,l+.2);
  const rh=w*.42;g.put('tile',o.rc,P.gable(),0,h,0,w+.9,rh,l+.6);if(o.snow)g.put('snow','#f4f8ff',P.gable(),0,h+.16,0,w+1,rh,l+.5);g.put(o.mat||'plaster',o.wall,P.gable(),0,h,.02,w,rh*.92,l+.64);
  const f=g.sub(0,0,l/2+.33);f.box('plain',o.trim,0,h-.1,0,w+.2,.25,.1);for(const s of[-1,1]){f.box('plain',o.trim,s*w*.47,0,0,.4,h,.14);f.box('plain',o.trim,s*w*.24,0,0,.25,h,.1)}
  f.box('wood','#5a3420',0,0,.04,w*.24,2.2,.1);f.put('wood','#5a3420',P.arch(),0,2.18,.04,w*.24,w*.24,.1);f.box('stone','#cfc4b2',0,0,.6,w*.5,.2,1.4);rose(f.sub(0,h*.78,.03),0,w*.13,o.lit?'#ffcf7a':'#27374a');
  for(let i=0;i<Math.floor(l/2.2);i++){const s=g.sub(w/2+.02,h*.35,-l/2+1.4+i*2.2,Math.PI/2);s.box(o.lit?'glow':'plain',o.lit?'#ffcf7a':'#27374a',0,0,0,.6,h*.3,.06);s.put(o.lit?'glow':'plain',o.lit?'#ffcf7a':'#27374a',P.arch(),0,h*.3,0,.6,.6,.06);g.box('stone',o.trim,w/2+.1,0,-l/2+.35+i*2.2,.4,h*.8,.35)}g.tag('croce',g=>{const y=h+rh+.1;g.box('plain','#d9b25a',0,y,l/2-.1,.09,1,.09);g.box('plain','#d9b25a',0,y+.55,l/2-.1,.55,.09,.09)});for(const s of[-1,1])g.box('stone',o.trim,s*(w/2+.12),0,l/2-.3,.5,h*.72,.7)});
const duomo=g=>g.tag('chiesa',g=>{const W='#f1e8d8',G='#4f6f5a',K='#cf8f7c';const panel=(s,w,h)=>{for(let i=0;i<Math.round(w/1.1);i++)for(let j=0;j<Math.round(h/1.7);j++){s.box('plain',(i+j)%2?G:K,-w/2+.55+i*1.1,.35+j*1.7,0,.72,1.35,.05);s.box('plain',W,-w/2+.55+i*1.1,.45+j*1.7,.02,.52,1.15,.05)}};
  g.box('plain',W,2,0,0,14,7.5,7);panel(g.sub(2,0,3.5),14,7);g.put('tile','#b5523a',P.gable(),2,7.5,0,7.6,1.9,14.2,Math.PI/2);
  const f=g.sub(9,0,0,Math.PI/2);f.box('plain',W,0,0,0,8,8.6,.6);panel(f.sub(0,0,.3),8,8);f.put('plain',W,P.gable(),0,8.6,0,8.2,1.8,.6);for(const x of[-2.6,0,2.6]){f.box('wood','#5a3420',x,0,.36,x?1.1:1.5,x?2:2.5,.1);f.put('wood','#5a3420',P.arch(),x,x?2:2.5,.36,x?1.1:1.5,x?1.1:1.5,.1)}rose(f.sub(0,6.6,.36),0,.95,'#ffcf7a');
  g.cyl('plain',W,-7,0,0,11,8.5,{s:8,ry:Math.PI/8});g.cyl('plain',G,-7,7.6,0,11.2,.4,{s:8,ry:Math.PI/8});g.cyl('plain',W,-7,8.5,0,8.8,2.4,{s:8,ry:Math.PI/8});for(let i=0;i<8;i++){const a=i*Math.PI/4;g.cyl('plain','#27374a',-7+Math.cos(a)*4.05,9.7,Math.sin(a)*4.05,1.1,.14,{rz:Math.PI/2,ry:-a,s:14})}
  for(let i=0;i<7;i++){const a=i/7*Math.PI/2,b=(i+1)/7*Math.PI/2;g.cyl('tile','#b5523a',-7,10.9+Math.sin(a)*5.6,0,9.1*Math.cos(a),5.6*(Math.sin(b)-Math.sin(a))+.02,{s:8,t:Math.max(.12,Math.cos(b)/Math.cos(a)),ry:Math.PI/8});for(let k=0;k<8;k++){const q=k*Math.PI/4+Math.PI/8,r=4.55*(Math.cos(a)+Math.cos(b))/2;g.box('plain',W,-7+Math.cos(q)*r,10.9+Math.sin(a)*5.6,Math.sin(q)*r,.28,5.6*(Math.sin(b)-Math.sin(a))+.15,.28,-q)}}
  g.cyl('plain',W,-7,16.4,0,1.7,2,{s:8});g.cone('plain',W,-7,18.4,0,2,1.6,8);g.orb('plain','#d9b25a',-7,20.2,0,.6);
  for(const z of[-4.6,4.6]){g.cyl('plain',W,-7,0,z,6,5.6,{s:8});g.half('tile','#b5523a',-7,5.6,z,5.6,2.4,8)}});
const colosseo=(g,r=8.5)=>g.tag('muro',g=>{const n=40;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,c=Math.cos(a),s=Math.sin(a),lv=(a>.2&&a<1.9)?2:(a>1.9&&a<2.5)||(a<.2)||(a>6)?3:4,q=g.sub(c*r,0,s*r*.86,-a+Math.PI/2);
  for(let j=0;j<lv;j++){const y=j*2.1;q.box('stone','#d8bf96',-.58,y,0,.34,2.1,1.1);q.box('stone','#cbb188',0,y+1.75,0,1.52,.42,1.15);q.box('plain','#e4cfa9',0,y+2.05,.02,1.56,.14,1.28);if(j<3)q.box('plain','#e4cfa9',-.58,y,.58,.16,1.9,.14);else q.box('stone','#d8bf96',0,y,0,1.4,2,1);q.box('plain','#3a2a20',0,y,-.42,1,1.7,.1)}
  const q2=g.sub(c*r*.74,0,s*r*.63,-a+Math.PI/2);q2.box('stone','#bfa57e',0,0,0,1.15,1.5+((i*7)%5)*.18,1.3);if(lv>2){q2.box('stone','#c9b088',0,0,.9,1.25,2.8+((i*3)%4)*.25,1)}}
  g.cyl('slab','#d9c08e',0,.03,0,r*1.15,.05,{s:30,d:r})});
const teatro=(g,r=9)=>g.tag('teatro',g=>{for(let j=0;j<8;j++)for(let i=0;i<18;i++){const a=Math.PI+.25+(i+.5)/18*(Math.PI*1),rr=r*(.5+j*.072);const q=g.sub(Math.cos(a-.25+Math.PI*.25-.785+0)*rr,0,Math.sin(a-.25+Math.PI*.25-.785)*rr,-a+.25-Math.PI*.25+.785+Math.PI/2);q.box('stone',j%2?'#d8c6a6':'#cdb995',0,0,0,rr*.182,.4+j*.42,.75)}
  g.cyl('slab','#d9c6a0',0,.02,0,r*.95,.05,{s:30});for(let i=0;i<6;i++)X.column(g.sub(-r*.42+i*r*.17,0,r*.62),i%3===1?2:3.6,i%3===1);g.box('stone','#c98a62',-r*.62,0,r*.68,1.6,3.4,1);g.box('stone','#c98a62',r*.62,0,r*.68,1.6,2.6,1);g.box('stone','#b97a55',-r*.62,3.4,r*.68,.8,.8,.9)});
const trullo=(g,s=1,o={})=>g.tag('trullo',g=>{const R=g.B.R;g.box('plaster','#fbf8f0',0,0,0,3.3*s,1.9*s,3.3*s);for(let i=0;i<7;i++){const t=i/7;g.cyl('stone',['#a39d90','#b1ab9d','#98917f'][i%3],0,(1.85+i*.38)*s,0,3.75*s*(1-t*.93),.4*s,{s:16,t:.88})}g.cone('stone','#a39d90',0,4.4*s,0,.6*s,.4*s,8);g.cyl('plain','#fff',0,4.6*s,0,.2*s,.3*s,{s:8});g.orb('plain','#fff',0,5*s,0,.36*s);
  if(R()<.7){const q=g.sub(0,3.1*s,1.05*s,0,-.64);const k=R()*3|0;if(k===0){q.box('plain','#fff',0,-.5*s,.12,.1,1*s,.05);q.box('plain','#fff',0,-.02,.12,.7*s,.1,.05)}else if(k===1)q.put('plain','#fff',P.ring(.05),0,0,.12,.8*s,.8*s,.4);else q.put('plain','#fff',P.ring(.05),0,0,.12,.5*s,.9*s,.4)}
  const f=g.sub(0,0,1.65*s);f.tag('porta',f=>{f.box('wood',o.door||['#4a3524','#5f4a34','#7a3a2c'][R()*3|0],0,0,.03,.85*s,1.5*s,.08);for(const y of[.35,1.1])f.box('plain','#2d2a2c',0,y*s,.08,.7*s,.07,.03)});f.put('plain','#e6dfd0',P.gable(),0,1.55*s,.05,1.2*s,.35*s,.14);const e=g.sub(1.65*s,.8*s,0,Math.PI/2);e.tag('finestra',e=>{e.box('stone','#d9d0bd',0,0,.02,.8*s,.7*s,.06);e.box('lead','#7f9cab',0,.06*s,.05,.6*s,.56*s,.05)});X.pot(g.sub(.95*s,0,2.1*s,0,0,0,.8),['#d8324a','#e8628a'][R()*2|0])});


/* ---------- warsztat: teren, ulice, rozmieszczanie ---------- */
class Site{
  constructor(def,seed){this.def=def;this.B=new Batch(seed);this.B.paint=!!(def.paint&&SWIAT.obrazy);this.B.lato=def.detail!=='snow';this.B.lamps=[];this.B.ognie=[];this.B.ukryte=[];this.B.smoke=[];this.B.jets=[];this.R=rng(seed*31+5);this.boxes=[];this.circles=[];this.keep=[];this.homes=[];this.dal=def.daleko||0}
  g(x,z,ry=0,s=1,y){return this.B.at(x,y??Math.max(this.def.h(x,z),0),z,ry,s)}
  roadDist(x,z){let m=1e9;for(const[w,...p]of this.def.roads)m=Math.min(m,poly(x,z,p)-w/2);for(const[a,b,r]of this.def.plazas)m=Math.min(m,Math.hypot(x-a,z-b)-r);return m}
  solid(x,z,r){this.circles.push([x,z,r])}
  block(x,z,w,d){this.boxes.push([x-w/2,z-d/2,x+w/2,z+d/2])}
  hold(x,z,r){this.keep.push([x,z,r])}
  free(x,z,w,d,pad=.35){const a=x-w/2-pad,b=z-d/2-pad,c=x+w/2+pad,e=z+d/2+pad;
    for(const q of this.boxes)if(a<q[2]&&c>q[0]&&b<q[3]&&e>q[1])return false;
    for(const[p,q,r]of[...this.keep,...this.circles]){const dx=p-clamp(p,a,c),dz=q-clamp(q,b,e);if(dx*dx+dz*dz<r*r)return false}
    for(const s of[0,.5,1])for(const t of[0,.5,1]){const X=lerp(a,c,s),Z=lerp(b,e,t);if(this.def.h(X,Z)<-.1||this.def.h(X,Z)>.6||this.roadDist(X,Z)<.15)return false}
    const lim=this.def.town||27,l2=lim+this.dal;return x>-lim&&z>-lim&&x<l2&&z<l2}
  houses(cfg,max=40){const R=this.R,spots=[];for(const[w,...p]of this.def.roads)for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L;for(let s=0;s<=L;s+=1.1)for(const k of[1,-1])spots.push([a[0]+ux*s,a[1]+uz*s,-uz*k,ux*k,w])}
    for(const[a,b,r]of this.def.plazas)for(let i=0;i<24;i++){const t=i/24*6.283;spots.push([a+Math.cos(t)*r,b+Math.sin(t)*r,Math.cos(t),Math.sin(t),0])}
    let n=0;for(const[x,z,nx,nz,rw]of spots){if(n>=max)break;for(let k=0;k<3;k++){const front=Math.abs(nx)>Math.abs(nz)?(nx<0?'x':'z'):(nz<0?'z':'x'),near=(nx>.5||nz>.5),c=cfg(R,x,z,front,near),w=c.w,d=c.d,ex=Math.abs(nx)>Math.abs(nz)?w/2:d/2,off=rw/2+ex+.75+k*.3,X=x+nx*off,Z=z+nz*off;
      if(!this.free(X,Z,w,d))continue;if(near&&c.fl>2&&!c.keepTall)c.fl=2;
      if(c.make)c.make(this.g(X,Z),c);else house(this.g(X,Z),{...c,front});this.block(X,Z,w,d);this.homes.push([X,Z,w,d,c.make?'':front]);n++;break}}return n}
  // czy mały przedmiot zmieści się w tym miejscu
  clear(x,z,r,road=.0){const h=this.def.h(x,z);if(h<-.05||h>.6||x<-28||z<-28||x>28+this.dal||z>28+this.dal||this.roadDist(x,z)<road)return false;for(const q of this.boxes)if(x>q[0]-r&&x<q[2]+r&&z>q[1]-r&&z<q[3]+r)return false;for(const[a,b,k]of[...this.circles,...this.keep])if(Math.hypot(a-x,b-z)<k+r+.1)return false;return true}
  // większe rekwizyty przy ulicach i placach, stawiane przed domami
  big(list){const R=this.R,spots=[];for(const[w,...p]of this.def.roads)for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L;for(let s=1;s<L;s+=1.3)for(const k of[1,-1])spots.push([a[0]+ux*s,a[1]+uz*s,-uz*k,ux*k,w/2])}
    for(const[a,b,r]of this.def.plazas)for(let i=0;i<20;i++){const t=i/20*6.283;for(let k=0;k<3;k++)spots.push([a+Math.cos(t)*(r-1.7),b+Math.sin(t)*(r-1.7),Math.cos(t),Math.sin(t),-9])}
    const left=[];for(const e of list){const[k,...a]=e.split(':'),[w,d]=BIG[k];let ok=0;for(let t=0;t<160&&!ok;t++){const[x,z,nx,nz,rw]=spots[R()*spots.length|0],pl=rw<0,o=pl?0:rw+(Math.abs(nx)>Math.abs(nz)?w:d)/2+.2,X1=x+nx*o,Z1=z+nz*o;
        if(pl?!this.clear(X1,Z1,Math.max(w,d)/2+.25,-9)||this.def.roads.some(([q,...p])=>poly(X1,Z1,p)<q/2+Math.max(w,d)/2-.6):!this.free(X1,Z1,w,d,.12))continue;
        const g=this.g(X1,Z1,0);PUT[k](g,R,...a);if(k==='chest')this.hold(X1,Z1,.9);this.block(X1,Z1,w*.92,d*.92);ok=1}if(!ok)left.push(e)}this.left=left}
  // drobiazgi pod ścianami domów
  clutter(list,most=60){const R=this.R,q=[...list].sort(()=>R()-.5);let k=0,n=0;const at=[];for(const[x,z,w,d]of this.homes)for(const t of[-.36,.36,.12]){at.push([x+t*w,z+d/2,0,1]);at.push([x+w/2,z+t*d,1,0])}at.sort(()=>R()-.5);
    for(const[x,z,a,b]of at){if(n>=most)break;const e=q[k%q.length],[id,...ar]=e.split(':'),r=SMALL[id]||.36,X1=x+a*(r+.12),Z1=z+b*(r+.12);if(!this.clear(X1,Z1,r-.05,-.75))continue;PUT[id](this.g(X1,Z1,a?Math.PI/2:0),R,...ar);this.solid(X1,Z1,r*.8);k++;n++}}
  // brama z dwiema basztami i mur wokół miasta
  walls(c,o={}){const D=this.def,[x,z]=D.gate,side=Math.abs(x)>Math.abs(z),sg=Math.sign(side?x:z),out=o.out??1.5,rw=(D.roads.find(r=>r.slice(1).some(p=>Math.hypot(p[0]-x,p[1]-z)<1.6))||[4])[0]+.3,X1=side?x+sg*out:x,Z1=side?z:z+sg*out,g=this.g(X1,Z1,side?Math.PI/2:0);gatehouse(g,rw,c,o);
    for(const s of[-1,1]){const q=s*(rw/2+1.15);this.solid(side?X1:X1+q,side?Z1+q:Z1,1.2)}
    const spot=(a,b,w,d)=>{for(const u of[-.5,0,.5])for(const v of[-.5,.5]){const h=D.h(a+w*u,b+d*v);if(h<-.05||h>1.1)return false}if(this.roadDist(a,b)<1.5)return false;const[p,q,r,t]=[a-w/2,b-d/2,a+w/2,b+d/2];for(const k of this.boxes)if(p<k[2]&&r>k[0]&&q<k[3]&&t>k[1])return false;for(const[m,n,k]of[...this.circles,...this.keep]){const dx=m-clamp(m,p,r),dz=n-clamp(n,q,t);if(dx*dx+dz*dz<k*k*.8)return false}return true};
    const line=(vert,at,skip)=>{let run=0;for(let s=-26.4;s<=26.5+this.dal;s+=2.4){const a=vert?at:s,b=vert?s:at,w=vert?1:2.4,d=vert?2.4:1;if(!spot(a,b,w,d)){run=0;continue}run++;if(run%5===0&&spot(a,b,2.6,2.6)){keep(this.g(a,b),2.2,4.2,c,{...o,roof:o.roof,h:4.2});this.solid(a,b,1.2)}else{rampart(this.g(a,b,vert?Math.PI/2:0),2.42,c,o);this.block(a,b,w,d)}}};
    if(o.sides!==0){line(true,o.w??-27.6);line(false,o.n??-27.6);if(o.near!==0){line(true,27.6+this.dal);line(false,27.6+this.dal)}}}
  // duże rzeczy, dla których zabrakło miejsca przy ulicach: szukamy odsłoniętego skrawka blisko drogi
  dostaw(list){const r=rng(77),put=[];this.brak=[];for(const it of list){const[k,...a]=it.split(':'),[w0,d0]=BIG[k]||[1.4,1.4],w=w0+.25,d=d0+.25;let b=null,bs=1e9;
      for(let x=-23;x<=26+this.dal;x+=.5)for(let z=-23;z<=24+this.dal;z+=.5){const h=this.def.h(x,z);if(h<-.05||h>.4)continue;const q=this.roadDist(x,z);if(q<Math.max(w,d)/2-.5||q>6)continue;let ok=true,s=q;
        for(const n of this.boxes){if(x+w/2>n[0]&&x-w/2<n[2]&&z+d/2>n[1]&&z-d/2<n[3]){ok=false;break}for(const e of[1.5,3,4.5])if(x+e>n[0]&&x+e<n[2]&&z+e>n[1]&&z+e<n[3])s+=4.5-e*.7}
        if(!ok)continue;for(const[m,n,k2]of[...this.circles,...this.keep]){const dx=m-clamp(m,x-w/2,x+w/2),dz=n-clamp(n,z-d/2,z+d/2);if(dx*dx+dz*dz<k2*k2*.8){ok=false;break}}
        if(!ok)continue;for(const[m,n]of put){const e=Math.hypot(m-x,n-z);if(e<7)s+=(7-e)*.8}if(s<bs){bs=s;b=[x,z]}}
      if(!b){this.brak.push(k);continue}put.push(b);PUT[k](this.g(...b),r,...a);this.block(b[0],b[1],w0,d0)}}
  meadow(n,cols,snow){if(!snow)this.scatter(n*2.4,.15,(g,r)=>r()<.16?T.bloom(g,pick(r,cols||['#f0e8d6','#d8324a','#7a6fc0','#f0c33c'])):T.tuft(g,pick(r,['#6f8f3f','#839c4a','#5c7c36'])),{soft:1,road:.12,ext:34,max:5});this.scatter(46,.2,(g,r)=>{for(let i=0;i<3;i++)g.ball('rock',snow?'#8a8f9f':'#a09684',(r()-.5)*.6,.03,(r()-.5)*.6,.16+r()*.16,.12,.16,0)},{soft:1,road:-.45,ext:29,max:2})}
  // domy z dala od ulic, w wolnych miejscach
  fill(cfg,n,ext=26){const R=this.R;let k=0;for(let i=0;i<n*60&&k<n;i++){const e2=this.dal/2,x=Math.round(((R()*2-1)*(ext+e2)+e2)*2)/2,z=Math.round(((R()*2-1)*(ext+e2)+e2)*2)/2,ff=this.B.paint?(R()<.5?'x':'z'):0,c=cfg(R,x,z,ff||'z',x+z>-6);if(c.fl>2&&x+z>-6)c.fl=2;if(!this.free(x,z,c.w,c.d,.5))continue;const fr=ff||(c.make?'':R()<.5?'x':'z');if(c.make)c.make(this.g(x,z),c);else house(this.g(x,z),{...c,front:fr});this.block(x,z,c.w,c.d);this.homes.push([x,z,c.w,c.d,c.make?'':fr]);k++}return k}
  scatter(n,rad,draw,o={}){const R=this.R,e2=o.cx==null?this.dal/2:0;let k=0;for(let i=0;i<n*14&&k<n;i++){const x=(o.cx||0)+(R()*2-1)*((o.ext||42)+e2)+e2,z=(o.cz||0)+(R()*2-1)*((o.ext||42)+e2)+e2,y=this.def.h(x,z);
      if(y<-.05||y>(o.max??9)||y<(o.min??-1)||this.roadDist(x,z)<(o.road??rad+.3))continue;let ok=true;for(const q of this.boxes)if(x>q[0]-rad&&x<q[2]+rad&&z>q[1]-rad&&z<q[3]+rad){ok=false;break}
      if(ok)for(const[a,b,r]of[...this.circles,...this.keep])if(Math.hypot(a-x,b-z)<r+rad){ok=false;break}if(!ok)continue;
      draw(this.B.at(x,y-.05,z,R()*6.3),R);if(!o.soft)this.solid(x,z,o.solid??Math.min(rad,.5));else if(o.gap)this.hold(x,z,o.gap);k++}}
  along(gap,draw,side=1){for(const[w,...p]of this.def.roads)for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L;for(let s=gap/2;s<L;s+=gap){const k=(Math.round(s/gap)%2?1:-1)*side,x=a[0]+ux*s-uz*k*(w/2-.25),z=a[1]+uz*s+ux*k*(w/2-.25);
      if(this.def.h(x,z)<-.05||this.circles.concat(this.keep).some(q=>Math.hypot(q[0]-x,q[1]-z)<q[2]*.8+.4))continue;if(this.def.roads.some(r=>r!==this.def.roads[this.def.roads.indexOf(r)]))continue;draw(this.g(x,z,k>0?0:Math.PI));this.solid(x,z,.28)}}}
  curb(pts,w,c='#cfc6b8'){for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L/1.2);for(let s=0;s<n;s++)for(const k of[-1,1]){const t=(s+.5)/n,ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L,x=lerp(a[0],b[0],t)-uz*k*w/2,z=lerp(a[1],b[1],t)+ux*k*w/2;if(this.def.h(x-uz*k*.9,z+ux*k*.9)<-.3||Math.abs(x)>46||Math.abs(z)>46)continue;this.B.at(x,-1.4,z,Math.atan2(-uz,ux)).box('stone',c,0,0,0,L/n+.12,1.5,.5)}}}
}
const pick=(R,a)=>a[R()*a.length|0];
// malowany dom: wybór obrazu i wymiary ze szkicu, żeby ściana trafiła w obraz
const dompick=(S,r,front,near)=>{if(!S.B.paint)return{};const a=SWIAT.domy(S.def.domy,near),p=pick(r,a);return{paint:p,fl:2,...SWIAT.dimy(p,front||'z')}};
const BIG={forge:[3.3,1.9],stall:[2.9,1.7],hay:[2,2],horse:[1.1,2.7],cow:[1.1,2.3],sheep:[2.2,1.6],pig:[1.9,1.5],donkey:[1.2,2.1],campfire:[1.7,1.7],key:[.8,.6],bell:[1.7,.9],chest:[1.5,1],cart:[2.6,1.8],rack:[2.2,.6],drum:[.9,.9],lectern:[1.1,.8],sword:[1.5,1.3],target:[2.1,1.4],dummy:[1.3,.8],tent:[3.4,3.4],well:[2.4,2.4],masks:[1.9,.5],mirror:[1,.6],anchor:[1.5,.8],net:[2.3,1.1],cannon:[1.6,2.1],table:[2.5,2.3],flagpole:[.7,.7],cross:[1.2,1.2],mill:[4.8,4.8]},SMALL={logs:.62,bench:.8,ladder:.34,keg:.5,hen:.45,cat:.3,dog:.45,axe:.45,pumpkins:.45,torch:.3};
const PUT={};for(const k of['forge','rack','dummy','target','chest','campfire','lectern','bell','drum','masks','mirror','anchor','net','key','cannon','well','sword','bucket','broom','logs','axe','barrel','keg','crate','hay','pumpkins','bench','torch'])PUT[k]=g=>X[k](g);
Object.assign(PUT,{cross:g=>X.crossS(g),ladder:g=>X.ladder(g),sack:(g,r)=>X.sack(g,1+(r()*2|0)),pot:(g,r)=>X.pot(g,pick(r,['#d8324a','#e8628a','#f3b63f','#8a6fc8'])),basket:(g,r,k)=>X.basket(g,k||'mela'),stall:(g,r,c,...f)=>X.stall(g,c,f.length?f:undefined),cart:(g,r,l)=>X.cart(g.sub(-.3,0,0),l||'hay'),
  horse:(g,r,c)=>{X.horse(g.sub(0,0,-.2,r()<.5?0:Math.PI),c||pick(r,['#6b3f24','#3a2a22','#a87a4a','#cfc6b8']))},cow:(g,r)=>X.cow(g),donkey:g=>X.donkey(g),sheep:g=>{X.sheep(g.sub(-.5,0,.1,.5));X.sheep(g.sub(.6,0,-.2,-.8,0,0,.85))},pig:g=>{X.pig(g.sub(-.4,0,.1,.7));X.pig(g.sub(.6,0,-.1,-.6,0,0,.7))},hen:(g,r)=>{X.hen(g.sub(-.15,0,.05,r()*6),pick(r,['#b5683a','#e8dcc8','#5a3a2a']));X.hen(g.sub(.3,0,.1,r()*6),'#e8dcc8')},cat:(g,r)=>X.cat(g.sub(0,0,0,r()*2),pick(r,['#c98b4a','#4a4a4a','#efe9dd'])),dog:(g,r)=>X.dog(g.sub(0,0,0,.6+r()),pick(r,['#8a6038','#4a3a30','#d9c4a0'])),
  tent:(g,r,a,b)=>X.tent(g,a,b),table:g=>X.table(g),flagpole:(g,r,a,b)=>X.flagpole(g,a,b),mill:(g,r)=>X.mill(g)});
const YARD=['barrel','crate','sack','bucket','broom','ladder','logs','keg','bench','hen','cat','dog','axe','pot','sack','barrel','torch'];
const bridgeMesh=(S0,b)=>S0.B.at().tag('ponte',()=>{const S=S0;const[ax,az]=b.a,[bx,bz]=b.b,L=Math.hypot(bx-ax,bz-az),n=Math.ceil(L/.5),ry=Math.atan2(-(bz-az),bx-ax),y=t=>b.y+b.up*Math.sin(t*Math.PI);
  for(let i=0;i<n;i++){const t=(i+.5)/n,g=S.B.at(lerp(ax,bx,t),0,lerp(az,bz,t),ry);const h=y(t),s=(y((i+1)/n)-y(i/n))/(L/n);
    g.box(b.wood?'wood':'slab',b.c||'#d6cbb8',0,h-.25,0,L/n+.06,.27,b.w,0,0,Math.atan(s));
    if(!b.wood){const u=Math.abs(t-.5)*2,arch=b.up>.4?Math.max(-1.5,h-.35-(u*u)*2.3):h-.3;g.box('stone',b.c2||'#c2b6a2',0,Math.min(arch,h-.3),0,L/n+.02,h-.2-Math.min(arch,h-.3),b.w-.1);
      if(!b.open)for(const k of[-1,1]){g.box('stone',b.c2||'#c2b6a2',0,h,k*(b.w/2-.12),L/n+.05,.62,.22);g.box('plain','#eee4d2',0,h+.6,k*(b.w/2-.12),L/n+.08,.1,.32)}}
    else if(i%4===0)for(const k of[-1,1])g.cyl('wood','#6b4226',0,-1.6,k*(b.w/2-.1),.2,1.6+h+(b.rail?.7:.12),{s:7})}
});


/* ---------- miejsca ---------- */
const edge=(x,z,a=25)=>Math.max(0,-x-a,-z-a);
const M={
ortisei:{paint:1,
  bg:'#232c4d',night:1,sun:['#9db4ff',.62,[-.35,1,.75]],hemi:['#7f92d8','#6b6f8e',.62],hero:['#ffb765',1.25,15],exp:1.18,detail:'snow',pave:'cobble',road:[150,146,158],snowfall:'#ffffff',lit:.62,
  daleko:20,
  roads:[[4.4,[-26,0],[47,0]],[4,[0,0],[0,46]],[3.6,[-14,0],[-14,-15]],[3.6,[14,0],[14,-15]],[3.4,[-14,0],[-14,14],[0,14]],[3.4,[0,17],[34,17]],[3.6,[-21,30],[41,30]],[3.6,[34,-15],[34,41]],[3.4,[-14,14],[-14,30]],[3.2,[-10,30],[-10,37]],[3.2,[18,30],[18,44]],[3,[34,-13],[24,-13]]],plazas:[[0,0,7.2],[14,-17,5],[20,31,6.4],[34,0,4.6],[-10,37,5.2],[37,-15,5]],bridges:[],
  spawn:[2,15],gate:[0,45.5],npc:[[-9.5,2.6],[5.2,3.6],[-12.3,-10],[20.5,2.6],[-11.6,12]],boss:[14,-18],finds:[[22,-2.6],[7.4,-4.6],[-16.2,7.6],[-2,1.6],[-14,-13.6]],
  // osoby, z którymi odgrywa się rozmowy na ulicy
  osoby:[{sc:'stalla',p:[-6.6,35.2]},{sc:'mercato',p:[23.2,28.6]},{sc:'guardia',p:[2.6,41.6]},{sc:'guaritrice',p:[35.4,-10.6]}],
  h:(x,z)=>{const e=edge(x,z,25);return e>0?Math.min(26,e*1.25*(.75+fbm(x*.13+9,z*.13,4))+Math.abs(rough(x*2,z*2))*e*1.1):Math.max(0,(x-47)*.12,(z-48)*.1)*fbm(x*.2,z*.2,3)*2},
  tint:(x,z,h,n,s)=>{const w=n*18,k=h>2?smooth(clamp((s-1.15)/.9,0,1))*.8:0;return[lerp(214,124,k)+w,lerp(222,124,k)+w,lerp(240,146,k)+w]},
  build(S){const R=S.R;
    X.xmas(S.g(-2,-2));S.solid(-2,-2,1.9);S.hold(-2,-2,3.5);
    S.g(-14,-21).card('kosciol',g=>church(g,{w:6,l:9,h:5.2,wall:'#f3ead8',trim:'#cfc4b2',rc:'#5a4a48',snow:1,lit:1}),{fold:[6,9]});S.block(-14,-21,6.4,9.6);S.g(-19.2,-18.5).card('dzwonnica',g=>tower(g,2.9,12,'#f3ead8',{mat:'plaster',trim:'#cfc4b2',top:'spire',rc:'#8a3a34',snow:1}),{fold:[2.9,2.9]});S.block(-19.2,-18.5,3.2,3.2);
    // stacja kolejki linowej
    const f=S.g(22.5,-6);house(f,{paint:'stacja',w:6,d:5,fl:2,wall:'#e6d6ba',timber:'#4f3422',trim:'#b9ad9b',shut:'#2f5d50',roof:'gable',rm:'shingle',rc:'#6a5a50',snow:1,lit:.9,flowers:0,sign:'#23507a'});S.block(22.5,-6,6,5);for(const s of[-1,1])f.cyl('wood','#5e3f29',-3.4+s*.7,0,-3,.24,9.2,{s:6,rz:s*.07});for(let i=1;i<6;i++)f.box('wood','#7b5636',-3.4,i*1.5,-3,1.5-i*.17,.12,.14);f.box('wood','#5e3f29',-3.4,9,-3,2.6,.25,.3);S.cable=[new THREE.Vector3(18.8,9,-9),new THREE.Vector3(-4,19,-44)];
    [['#c3142d',4.6,-2.8+.2],['#2f6b4f',-6.5,-4.4],['#c3142d',-1.6,5.9]].forEach(([c,x,z],i)=>{X.stall(S.g(x,z),c,[['mela','pane','formaggio'],['prosciutto','formaggio','uovo'],['candela','limone','mela']][i]);S.block(x,z,2.8,1.4);const q=S.g(x,z);if(S.B.paint){const L=new THREE.Vector3(1,2,.9).applyMatrix4(q.M);L.dom=1;S.B.lamps.push(L)}else torch(q,1.2,1.5,.7)});
    X.snowman(S.g(8.4,-5.4,.6));S.solid(8.4,-5.4,.6);S.g(-17.6,7.6).card('niedzwiedz',st=>{st.cyl('wood','#6b4226',0,0,0,1.3,.7);T.cat;st.cyl('wood','#a97c4b',0,.7,0,.6,1.4,{t:.75});st.orb('wood','#a97c4b',0,2.35,0,.55,.65);for(const s of[-1,1]){st.cyl('wood','#a97c4b',s*.3,2.5,0,.1,.7,{s:5,rz:-s*.7});st.orb('wood','#a97c4b',s*.35,1.5,.1,.25,.7,.25)}});S.solid(-17.6,7.6,.8);
    S.g(-3.9,.1).card('prezenty',g=>{for(const[x,z,s]of[[0,0,.6],[.6,.3,.45],[-.2,.6,.45]])g.box('plain','#8c2f39',x,0,z,s,s,s)});S.solid(-3.7,.3,.6);
    // stajnia z wybiegiem: budynek, ogrodzenie, konie, siano i wóz
    {const h=S.g(-18.6,37.4);house(h,{paint:'domD',w:5,d:6.6,front:'x',fl:2,wall:'#d8c09a',timber:'#4f3422',trim:'#b9ad9b',shut:'#2f5d50',roof:'gable',rm:'shingle',rc:'#6a5a50',snow:1,lit:.6,sign:'#6b3f24'});S.block(-18.6,37.4,5,6.6);S.homes.push([-18.6,37.4,5,6.6,'x','stalla']);
      const pl=(x,z,l,v)=>{X.fence(S.g(x,z,v?Math.PI/2:0),l);v?S.block(x,z,.3,l):S.block(x,z,l,.3)};pl(-9.6,42.1,4.6);pl(-4.4,42.1,1.6);for(const z of[43.1,45.1])for(const x of[-13.6,-3.6])pl(x,z,2,1);for(const x of[-12.4,-9.8,-7.2,-4.8])pl(x,46.2,2.5);
      for(const[x,z,c,a]of[[-11.4,44.3,'#6b3f24',.4],[-8.4,44.8,'#cfc6b8',2.2],[-15.2,33.6,'#3a2a22',1.2]]){X.horse(S.g(x,z,a),c);S.solid(x,z,.8)}
      X.hay(S.g(-5,44.4));S.block(-5,44.4,1.8,1.8);X.trough(S.g(-11.8,40.4));S.block(-11.8,40.4,2,.8);X.cart(S.g(-16.4,42.8),'hay');S.block(-16.4,42.8,2.6,1.8);X.bucket(S.g(-14.8,36));S.solid(-14.8,36,.35);S.hold(-6,42.1,1)}
    // rynek na południu: studnia, kramy i stoły
    X.well(S.g(20,31));S.solid(20,31,1.3);[['#c9962c',15.6,28.6,['patata','carota','mela']],['#2f5d50',24.8,33.6,['formaggio','pane','uovo']],['#8c2f39',16.4,35,['candela','prosciutto','mela']]].forEach(([c,x,z,f])=>{X.stall(S.g(x,z),c,f);S.block(x,z,2.8,1.4)});
    // kaplica na wschodzie i zamarznięty staw
    S.g(41,-18.6).card('kosciol',g=>church(g,{w:6,l:9,h:5.2,wall:'#f3ead8',trim:'#cfc4b2',rc:'#5a4a48',snow:1,lit:1}),{fold:[6,9]});S.block(41,-18.6,6.4,9.6);
    S.g(41,38.6).tag('ghiaccio',g=>{g.cyl('snow','#eaf3ff',0,-.04,0,10.6,.1,{s:26});g.cyl('lead','#9fc4d8',0,-.02,0,9.4,.12,{s:26});for(const[a,b,l,q]of[[-1.6,.6,3.4,.5],[1.2,-1.3,2.8,-.7],[.4,1.9,2.2,1.4]])g.box('plain','#dff0fa',a,.1,b,l,.012,.05,q)});S.keep.push([41,38.6,5.2]);X.bench(S.g(36.6,42.8));S.solid(36.6,42.8,.7);X.snowman(S.g(44.6,33.4));S.solid(44.6,33.4,.6);
    X.mill(S.g(43.4,12.4));S.block(43.4,12.4,4.8,4.8);
    S.walls('#a8a6ae',{roof:'#5a4a50',snow:1,lit:1,flag:'#8c2f39',flag2:'#d9b25a',w:-24.4,n:-24.2});S.big(['forge','chest','horse','campfire','stall:#8c2f39:prosciutto:formaggio:pane','hay','rack','bell','key','cow','sheep','drum','lectern','cart:hay','sword','table','chest','cow','sheep','cart:hay','stall:#33506b:pane:formaggio:mela','campfire','horse','hay','chest']);
    const cfg=(r,_x,_z,f,near)=>({w:4.6+r()*2.2,d:4.4+r()*1.4,fl:2+(r()<.35),wall:pick(r,['#efe2c8','#e6d3b0','#dcc7a6','#f0e6d2']),timber:pick(r,['#4f3422','#5e3f29','#6b4a30']),rm:'shingle',trim:'#b9ad9b',flag:r()<.15?'#8c2f39':0,shut:pick(r,['#2f5d50','#8c2f39','#33506b']),roof:'gable',rc:'#6a5a50',snow:1,lit:.62,flowers:.3,fl2:0,balc:.4,over:.7,lamp:r()<.6,sign:r()<.25?'#8c2f39':0,...dompick(S,r,f,near)});S.houses(cfg,46);S.fill(cfg,8,24);S.clutter([...YARD,'basket:mela','basket:uovo','logs','ladder','basket:pane'],96);S.meadow(0,0,1);
    S.along(8,g=>X.torch(g));if(S.B.paint)S.dostaw(['forge','horse','campfire','cart:hay','sheep','bell','hay','table','rack','sword','lectern']);
    for(const[x,z]of[[4,9],[9,-13]]){X.bench(S.g(x,z,.0));S.solid(x,z,.7)}
    S.scatter(190,1.2,(g,r)=>T.pine(g,.9+r()*.75,1),{max:11,road:1.4,solid:.95});S.scatter(52,.7,(g,r)=>{const n=SWIAT.zimowe(r);g.card(n,g=>{T.rock(g,.6+r()*1.3,'#7f8496');g.orb('snow','#f4f8ff',0,.55,0,1,.4,.9)},{flip:r()<.5,lift:.9})},{max:16,road:1})}
},
venezia:{paint:1,domy:'we',
  bg:'#5fa3a5',sun:['#ffdcab',.74,[-.55,1,.45]],hemi:['#cfe0ea','#8a9a8f',.44],hero:['#ffe0b0',0,1],exp:1.02,detail:'grass',pave:'slab',road:[176,164,146],water:['#2f8f8c','#7fd0c4'],lit:.05,
  C1:[[34,-48],[19,-22],[7,-3],[9,12],[-6,22],[-16,48]],C2:[[-48,-5],[-14,-6],[7,-3]],C3:[[9,12],[26,14.5],[48,14]],
  roads:[[4.4,[-26,5],[2,5]],[4,[-10,5],[-10,-16]],[4,[14.5,5],[27,5]],[4,[20,-14],[20,10]],[4,[20,19],[20,25]],[3.4,[-18,5],[-18,18],[-9,18]],[3.2,[-10,-14],[6,-14]]],plazas:[[-10,-17,7.6],[20,23,5.2],[20,-13,3.8]],
  bridges:[{a:[2,5],b:[15,5],w:3.4,up:1.9,y:.02},{a:[-10,-2.6],b:[-10,-9],w:3,up:.95,y:.02},{a:[20,9.8],b:[20,18.4],w:3,up:1.2,y:.02}],
  spawn:[-22,5],gate:[-26.5,5],npc:[[.8,8.2],[-15,7.6],[-5.2,-13],[14.4,1.2],[23.5,7]],boss:[20,24],finds:[[2.2,2],[5.2,5],[-10,-15.6],[-14.8,-12.2],[-16,14]],
  h(x,z){const o=Math.hypot(x-20,z-23)<6.6?0:Math.max(0,Math.hypot(x*.98,z)-31+rough(x,z)*4);const d=Math.min(poly(x,z,this.C1)-3.9,poly(x,z,this.C2)-2,poly(x,z,this.C3)-2.1);return Math.min(d<0?-1.9:0,o>0?-1.9:0)},
  tint:(x,z,h,n)=>[118+n*34,132+n*26,78+n*22],
  build(S){const D=S.def;S.curb(D.C1,7.8);S.curb(D.C2,4);S.curb(D.C3,4.2);
    // bazylika i dzwonnica
    const b0=S.g(-11,-27.5);b0.card('bazylika',b0=>b0.tag('chiesa',b=>{b.box('plaster','#efe2cb',0,0,0,13,5.2,6);for(let i=-2;i<=2;i++){const w=i?2:2.8;b.box('plain','#7a5236',i*2.55,0,3.02,w*.75,2.3,.08);b.put('plain','#7a5236',P.arch(),i*2.55,2.28,3.02,w*.75,w*.75,.08);b.put('plain','#d9b25a',P.arch(),i*2.55,4.1,3.02,w,w,.14);b.put('plain','#4a78a0',P.arch(),i*2.55,4.1,3.08,w*.75,w*.75,.12);for(const s of[-1,1])b.cyl('plain','#c98d7a',i*2.55+s*w*.52,0,3.15,.26,2.9,{s:8});b.cone('plain','#f3ead8',i*2.55+1.27,5.2,2.6,.4,1.6,6)}
    for(const[x,z,r]of[[0,0,3.6],[-4,0,2.8],[4,0,2.8],[0,-1.6,2.6],[0,1.7,2.4]]){b.cyl('plain','#e6d8bd',x,5.2,z,r*.86,1,{s:14});b.half('plain','#9fb8b5',x,6.2,z,r,r*.62,16);b.cyl('plain','#d9b25a',x,6.2+r*.6,z,.12,1,{s:6});b.orb('plain','#d9b25a',x,7.2+r*.6,z,.3)}}),{fold:[13,6.4]});S.block(-11,-27.5,13.4,6.6);
    S.g(-19.8,-20).card('campanile',g=>g.tag('campanile',c=>{c.box('stone','#b5613f',0,0,0,3.4,13,3.4);for(let i=-1;i<=1;i++)for(const r of[0,Math.PI/2])c.sub(0,0,0,r).box('plain','#a3532f',i*1,0,1.72,.45,12.6,.06);c.box('plain','#f1e8d8',0,13,0,3.9,.4,3.9);c.box('plain','#f1e8d8',0,13.4,0,3.3,2.3,3.3);for(const r of[0,Math.PI/2])for(let i=-1;i<=1;i++){const q=c.sub(0,13.5,0,r).sub(i*.95,0,1.66);q.box('plain','#27303a',0,0,0,.55,1.3,.06);q.put('plain','#27303a',P.arch(),0,1.3,0,.55,.55,.06)}c.box('stone','#b5613f',0,15.7,0,3.1,1.6,3.1);c.put('plain','#5f9a88',P.hip(),0,17.3,0,3.3,4.6,3.3);c.orb('plain','#d9b25a',0,22.1,0,.6)}),{fold:[3.4,3.4]});S.block(-19.8,-20,3.7,3.7);
    X.well(S.g(-9,-17.6));S.solid(-9,-17.6,1.1);S.g(-16,-10.6).card('leone',l0=>{l0.tag('colonna',l=>{l.cyl('stone','#cfc4b2',0,0,0,1.3,.4);l.cyl('stone','#c98d7a',0,.4,0,.55,4.6);l.box('stone','#e6d8bd',0,5,0,1,.3,1)});l0.tag('leone',l=>{l.orb('plain','#b8902f',0,5.7,0,.5,.6,1.2);l.orb('plain','#b8902f',0,6.1,.5,.5);for(const s of[-1,1])l.box('plain','#d9b25a',s*.4,5.9,-.2,.08,.7,.7,0,-.4,s*-.5)})});S.solid(-16,-10.6,.9);
    const mk=S.g(-15.6,15.4);X.stall(mk,'#5a2d82',['pesce','limone','uva']);S.block(-15.6,15.4,2.8,1.4);
    S.walls('#c2a184',{out:1.2,roof:'#8a4a34',flag:'#a52a35',flag2:'#d9b25a',sides:0});S.big(['masks','chest','anchor','net','mirror','table','stall:#2f6b7a:pane:formaggio:pomodoro','lectern','forge','tent:#5a2d82:#e8c46a','rack','key','masks','table','drum','flagpole:#a52a35:#d9b25a','chest','cart:barrel']);
    const cfg=(r,_x,_z,f,near)=>({w:4.2+r()*2.6,d:4+r()*1.8,fl:2+(r()*2.2|0),timber:r()<.28?'#5e3f29':0,flag:r()<.12?'#5a2d82':0,wall:pick(r,['#c9573f','#d98a4e','#e2b066','#b9503f','#dba889','#e8cda2','#a8483a']),trim:'#f4ecdc',shut:pick(r,['#2f5d50','#3b5a48','#6b3a2a']),roof:'hip',rc:'#b8593c',arch:1,wh:1.05,lit:.05,flowers:.35,balc:.22,quoin:r()<.4,awn:r()<.25?'#c3142d':0,lamp:r()<.4,...dompick(S,r,f,near)});S.houses(cfg,44);S.fill(cfg,20,28);S.clutter([...YARD,'basket:pesce','basket:limone','basket:uva','cat','crate','keg'],70);S.meadow(60);
    for(const[x,z,r]of[[4.2,-1.4,.15],[4.9,14,-.5],[23.4,-31,.5],[-25,-5.2,1.6],[31,14.2,1.5],[-5,24.5,-.9],[12.5,-10.6,.55]])X.gondola(S.B.at(x,-.55,z,S.B.paint?(Math.abs(Math.sin(r))>.7?Math.PI/2:0):r)); // obraz łodzi leży wzdłuż osi
    for(const[x,z]of[[3.3,8.2],[3.6,10.2],[4.3,11.6],[12.7,1.5],[12.2,-1],[-2,16.5]])X.pole(S.B.at(x,-.9,z),pick(S.R,['#c3142d','#2a5d84']));
    X.ship(S.B.at(10.4,-.6,-1,.05,.92));
    for(const[x,z]of[[25,2.4],[24.6,9]]){X.table(S.g(x,z));S.solid(x,z,1.1)}for(const[x,z]of[[-6,-20.5],[17,21]]){X.bench(S.g(x,z));S.solid(x,z,.7)}
    S.along(9,g=>X.torch(g));if(S.B.paint)S.dostaw(['stall:#2f6b7a:pane:formaggio:pomodoro']);S.scatter(16,.8,(g,r)=>T.tree(g,.7+r()*.3,'#54803c'),{ext:28,road:.9});S.scatter(26,.45,(g,r)=>X.pot(g,pick(r,['#d8324a','#e8628a','#f3b63f'])),{ext:28,road:.2})}
},
firenze:{
  bg:'#5f7f7c',sun:['#ffc27a',1.25,[-.75,.8,.5]],hemi:['#ffe3c4','#7f7a5a',.55],hero:['#ffc27a',0,1],exp:1.02,detail:'grass',pave:'slab',road:[186,170,144],water:['#5f8a68','#a9c48a'],lit:.12,town:27,
  R:[[31,-48],[25,-14],[24,8],[30,48]],
  roads:[[4.8,[0,-13],[0,25]],[4.4,[-26,2],[18.4,2]],[3.6,[-13,2],[-13,20]],[3.8,[0,14],[17,14]],[3.4,[9,-5],[9,2]]],plazas:[[1,-13,6.4],[9,-6,5.4],[34,2,4.4]],bridges:[{a:[18,2],b:[30.6,2],w:5.6,up:.9,y:.02,open:1,c2:'#c9a878'}],
  spawn:[0,21],gate:[0,25],npc:[[4.3,-10.6],[12.2,-3.8],[2.6,17],[-10.6,4.6],[14,11.6]],boss:[34.6,2],finds:[[-3.5,-10.4],[7.4,-5.4],[-6.6,3.8],[-14.8,14],[-19,4.4]],
  h(x,z){const d=poly(x,z,this.R)-4.9;if(d<0)return-1.9;const e=Math.max(0,-x-27,-z-29);return e*.45*fbm(x*.12+3,z*.12,3)*2+(x>36?(x-36)*.25*fbm(x*.2,z*.2,3)*2:0)},
  tint:(x,z,h,n)=>[142+n*46,146+n*34,84+n*26],
  build(S){S.curb(S.def.R,9.8,'#c4b08c');duomo(S.g(-15,-15));S.block(-13,-15,18.5,8.4);S.block(-22,-15,12,14);
    const W='#f1e8d8';S.g(-4.2,-21.6).tag('campanile',c=>{c.box('plain',W,0,0,0,3.2,15.6,3.2);for(let j=0;j<6;j++){c.box('plain','#cf8f7c',0,j*2.6+.2,0,3.3,.18,3.3);for(const r of[0,Math.PI/2])for(const k of[-1,1]){const q=c.sub(0,j*2.6+.7,0,r).sub(k*.72,0,1.62);q.box('plain','#4f6f5a',0,0,0,1.1,1.6,.05);q.box('plain',j>2?'#2b3340':W,0,.15,.03,.75,1.3,.05)}}c.box('plain',W,0,15.6,0,3.8,.6,3.8)});S.block(-4.2,-21.6,3.6,3.6);
    S.g(9,-16).tag('palazzo',p=>{p.box('rubble','#d8b684',0,0,0,8.4,7.6,6.4);banner(p,-3.4,6.4,3.2,'#a52a35',2.6,.8);banner(p,3.4,6.4,3.2,'#e8dcc0',2.6,.8);for(let i=0;i<9;i++)p.box('stone','#c9a878',-3.9+i*.98,7.6,3.3,.6,.8,.4);for(let i=0;i<7;i++)p.box('stone','#c9a878',4.3,7.6,-2.9+i*.98,.4,.8,.6);for(let i=-1;i<=1;i++)for(const y of[2.6,5]){const q=p.sub(i*2.5,y,3.22);q.box('plain','#27374a',0,0,0,.95,1.1,.06);q.put('plain','#27374a',P.arch(),0,1.1,0,.95,.95,.06)}p.box('wood','#5a3420',0,0,3.24,1.6,2.2,.1);const pt=p.sub(1.2,7.6,1.4);pt.box('stone','#c9a878',0,0,0,2.1,6.4,2.1);pt.box('stone','#d4b486',0,6.4,0,2.9,1.4,2.9);pt.box('stone','#c9a878',0,7.8,0,1.6,1.4,1.6);pt.put('tile','#8a5a3a',P.hip(),0,9.2,0,1.9,1.5,1.9);pt.cyl('plain','#f4ecdc',0,4.6,1.06,1.4,.08,{rx:Math.PI/2,s:20})});S.block(9,-16,8.6,6.6);
    X.statue(S.g(7.4,-8.2));S.solid(7.4,-8.2,1.05);X.statue(S.g(12.4,-9.4,0,.8));S.solid(12.4,-9.4,.9);
    const s=S.g(-7.8,5.6);s.tag('fiore',s=>{s.box('stone','#cfc4b2',0,0,0,1.2,1,1.2);for(let i=-1;i<=1;i++)s.orb('plain','#c3142d',i*.32,1.7-Math.abs(i)*.12,0,.34,1.1-Math.abs(i)*.3,.2);s.box('plain','#c3142d',0,1.35,0,.95,.14,.24)});S.solid(-7.8,5.6,.85);
    X.stall(S.g(-16.4,14.6),'#7b2d26',['prosciutto','pane','uva']);S.block(-16.4,14.6,2.8,1.4);
    // kramy na moście
    for(let i=0;i<3;i++)for(const k of[-1,1]){const g=S.B.at(21.4+i*2.9,.75+(i===1?.35:0),2+k*3.5);house(g,{w:2.7,d:1.7,fl:1,wall:pick(S.R,['#e2b066','#d98a4e','#e8cda2']),trim:'#f4ecdc',shut:'#3b5a48',roof:'gable',rc:'#b8593c',over:.15,rh:.6,lit:.2,flowers:.5,front:'z'});S.block(21.4+i*2.9,2+k*3.4,2.7,1.5)}
    S.walls('#cbb08a',{roof:'#8a4a34',flag:'#a52a35',flag2:'#e8dcc0',near:0});S.big(['forge','chest','lectern','rack','horse','target','tent:#a52a35:#e9dcc0','stall:#4a6a3a:mela:formaggio:pomodoro','cart:barrel','well','dummy','drum','mirror','pig','campfire','table','key','chest','hay']);
    const cfg0=(r)=>({w:4.8+r()*2.6,d:4.4+r()*1.8,fl:2+(r()*1.9|0),timber:r()<.4?'#5a3b26':0,flag:r()<.18?'#a52a35':0,lamp:r()<.4,wall:pick(r,['#e6c58c','#dcae6e','#e9d3a8','#d9b98a','#cf9d68']),trim:'#cdbda0',shut:pick(r,['#3b5a48','#4a6a4a','#5a4636']),roof:'hip',rc:'#b5523a',over:.75,lit:.12,flowers:.3,band:1,arch:r()<.4,awn:r()<.25?'#4a6a3a':0,sign:r()<.25?'#7b2d26':0,ivy:r()<.2}),cfg=r=>r()<.2?{...cfg0(r),w:3.7,d:3.6,fl:4,timber:0,wallMat:'rubble',wall:'#cdae80',roof:'flat',trim:'#b89a70',balc:0,awn:0,keepTall:0}:cfg0(r);S.houses(cfg,36);S.fill(cfg,9,25);S.clutter([...YARD,'basket:uva','basket:mela','basket:pomodoro','torch'],70);S.meadow(200);
    for(const[x,z]of[[-4,10],[12,17.6]]){X.table(S.g(x,z));S.solid(x,z,1.1)}for(const[x,z]of[[-18,6],[-18.4,-3.8],[-22,6]]){T.cypress(S.g(x,z),1);S.solid(x,z,.5)}
    S.along(9,g=>X.torch(g));X.boat(S.B.at(24.6,-.6,14,.2),'#7b2d26');X.boat(S.B.at(26.5,-.6,-18,.3),'#2f5d50');
    S.scatter(46,.8,(g,r)=>T.cypress(g,.75+r()*.45),{road:1});S.scatter(26,1.3,(g,r)=>T.olive(g,.8+r()*.3),{road:1.6});S.scatter(18,1,(g,r)=>T.bush(g,1,'#5f7f3c','#e8628a'),{road:.8})}
},
vernazza:{
  bg:'#2f7fa3',sun:['#fff1d0',1.3,[-.35,1,.6]],hemi:['#d6ecff','#8a8f6a',.6],hero:['#fff',0,1],exp:1,detail:'grass',pave:'cobble',road:[188,170,148],water:['#1f7da6','#7fd6dc'],lit:0,foam:1,town:26,
  coast(x,z){return x+z-25+Math.sin((x-z)*.16)*3-(Math.hypot(x-21,z+9)<9?14:0)},
  roads:[[3.8,[-24,-7],[10,-7]],[3.8,[7,-7],[7,14]],[3.2,[-9,-7],[-9,14],[7,14]],[3,[7,-7],[21,-7]],[3,[-9,4],[7,4]]],plazas:[[8,11,6.4],[-9,-7,3.4]],bridges:[{a:[12,14],b:[23.5,25.5],w:3.4,up:0,y:.12,open:1,c:'#b8aa92'}],
  spawn:[-21,-7],gate:[-24.5,-7],npc:[[9.5,14],[-6.2,-4.2],[9.8,-4.2],[18.6,-5],[-17,-4.4]],boss:[22.4,24.2],finds:[[4.4,13.6],[-12,2],[3.4,-4.8],[-20,-9.6],[18.6,-9.8]],
  h(x,z){const c=this.coast(x,z);if(c>0)return Math.max(-2.2,-c*2.4);const e=Math.max(0,-x-24.5,-z-19);const t=e*.95;return Math.min(17,Math.floor(t/1.3)*1.3+smooth(clamp((t%1.3)/.45,0,1))*1.3*(t>0?1:0))+cone(x,z,23,-14,7,4.4)},
  tint:(x,z,h,n,s)=>h<.05&&x+z>17?[206+n*24,184+n*22,146+n*20]:s>1.1?[148+n*30,132+n*26,110+n*22]:[122+n*46,140+n*34,70+n*26],
  build(S){
    S.B.at(23,3.7,-14.6).tag('castello',t=>{t.cyl('rock','#b7a88c',0,-1.4,0,4.6,7.6,{s:16,t:.92});t.cyl('stone','#cfc0a2',0,6,0,4.7,.5,{s:16});for(let i=0;i<10;i++)t.box('stone','#cfc0a2',Math.cos(i*.628)*2.1,6.5,Math.sin(i*.628)*2.1,.6,.7,.5,-i*.628);t.box('plain','#27303a',1.9,3,1.1,.5,.9,.4,-.5);t.cyl('plain','#6b4226',0,6.5,0,.1,3,{s:5});t.box('plain','#f6f1e6',.65,8.4,0,1.2,.8,.05);t.box('cloth','#c3142d',.65,8.6,.02,1.2,.22,.05)});S.solid(23,-14.6,2.9);
    church(S.g(13.6,4),{w:4.6,l:6,h:4.4,wall:'#e9c48e',trim:'#cfc0a2',rc:'#8f8f94'});S.block(13.6,4,5,6.6);S.g(14.8,-1).tag('campanile',q=>{q.cyl('stone','#d9b98a',0,0,0,2.4,7.5,{s:8});q.cyl('plain','#cfc0a2',0,7.5,0,2.8,.3,{s:8});q.cyl('stone','#d9b98a',0,7.8,0,1.9,1.8,{s:8});q.half('tile','#b8593c',0,9.6,0,2.2,1.5,10)});S.solid(14.8,-1,1.5);
    S.walls('#c4b394',{out:.2,roof:'#9a5238',flag:'#2a5d84',flag2:'#e8c46a',sides:0});S.big(['net','chest','anchor','stall:#2a5d84:pesce:limone:pane','donkey','cannon','forge','bell','table','cart:barrel','key','sheep','lectern','net','chest','rack']);
    const cfg=(r)=>({timber:r()<.3?'#6b4a30':0,flag:r()<.1?'#2a5d84':0,lamp:r()<.3,sign:r()<.15?'#2a5d84':0,w:3.3+r()*1.2,d:3.4+r()*1.1,fl:3+(r()*2.3|0),fh:2.15,wall:pick(r,['#e8735a','#f0a04b','#f4c95d','#e88f9a','#7fb7c4','#f3d9b1','#d8574a','#9ec08a']),trim:'#fbf3e2',shut:pick(r,['#2f6b4f','#2f6b4f','#33607a']),roof:'gable',rc:'#b8593c',over:.25,lit:0,flowers:.35,balc:.25});S.houses(cfg,46);S.fill(cfg,8,21);S.clutter([...YARD,'basket:pesce','basket:limone','basket:uva','keg','cat'],60);S.meadow(150);
    for(const[x,z,r,c]of[[14.5,18.4,.6,'#2a5d84'],[17.5,16,.9,'#c3142d'],[19.6,18.6,.4,'#f0c33c'],[13,22.6,1.2,'#2f6b4f'],[25,10,.3,'#f6eedd'],[4,26,1.4,'#c3142d'],[28,18,.9,'#2a5d84']])X.boat(S.B.at(x,-.5,z,r),c);
    X.boat(S.g(3.2,12.2,.5),'#2a5d84');S.solid(3.2,12.2,1.3);X.boat(S.g(12.4,8.4,-.4),'#f0a04b');S.solid(12.4,8.4,1.3);
    X.stall(S.g(12.2,-3.6),'#c9962c',['limone','arancia','uva']);S.block(12.2,-3.6,2.8,1.4);T.tree(S.g(1.8,-3.6),.9,'#4d7a3a','#f4d23c');S.solid(1.8,-3.6,.4);
    for(let i=0;i<4;i++)X.pot(S.g(-12.8+i*.7,.4),'#5f9a45');S.solid(-11.8,.4,.8);const w=S.g(-21,-11);X.signpost(w);S.solid(-21,-11,.3);
    for(const[x,z]of[[5,8.6],[11.2,11.4]]){X.table(S.g(x,z));S.solid(x,z,1.1)}
    for(const[x,z,l]of[[-9,1,5],[-9,9,5]])X.laundry(S.B.at(x,1.6,z),4.6,4.4);S.along(10,g=>X.torch(g));
    for(let i=0;i<60;i++){const x=-45+S.R()*90,z=-45+S.R()*24,y=S.def.h(x,z);if(y<1.2||y>14||x+z>14)continue;S.B.at(x,y,z).box('stone','#b7a88c',0,-.4,0,3,.7,.35)}
    S.scatter(70,.7,(g,r)=>T.bush(g,.8+r()*.5,'#6f8f3a',r()<.5?'#6a2f6f':0),{min:.8,max:16,ext:46});S.scatter(26,1,(g,r)=>T.tree(g,.8,'#4d7a3a','#f4d23c'),{max:12,road:1.2});S.scatter(20,1.1,(g,r)=>T.umbrella(g,.7+r()*.3),{max:12,road:1.5});S.scatter(26,.6,(g,r)=>T.rock(g,.7+r(),'#9a8c7a'),{max:3,road:1})}
},
roma:{
  bg:'#6f6a3f',sun:['#ffab5e',1.3,[-.85,.72,.42]],hemi:['#ffd9b8','#7a6a58',.55],hero:['#ffb765',.35,12],exp:1.04,detail:'grass',pave:'cobble',road:[150,138,128],lit:.3,town:28,
  roads:[[5,[-28,0],[28,0]],[4.6,[6,-20],[6,25]],[4,[-10,0],[-10,18]],[4,[-10,15],[23,15]],[4,[6,-13],[20,-13]]],plazas:[[6,-3,6.6],[-14,-14,12.4],[16,-15,6.4]],bridges:[],
  spawn:[6,21],gate:[6,25],npc:[[-7,-6],[-7.6,12.4],[13.4,12.4],[2.8,2.2],[20.8,2.8]],boss:[17,-14.4],finds:[[-14,-4.2],[4.2,-3.6],[-12.2,4],[11.6,-10.6],[-21,2.6]],
  h:(x,z)=>{const e=Math.max(0,-x-30,-z-30,x-34,z-34);return e*.3*fbm(x*.14,z*.14,3)*2},tint:(x,z,h,n)=>[136+n*44,134+n*34,78+n*26],
  build(S){colosseo(S.g(-14,-15));for(let i=0;i<26;i++){const a=i/26*6.283;S.solid(-14+Math.cos(a)*8,-15+Math.sin(a)*7,1.4)}
    X.fountain(S.g(6,-5.4),1,g=>{g.cyl('plain','#efe9dd',0,.2,0,.5,1,{t:1.2});g.orb('plain','#efe9dd',0,1.5,0,.4);g.cyl('plain','#efe9dd',.3,.9,0,.16,.9,{rz:-1.9,s:6});g.cyl('plain','#d9b25a',.75,.3,0,.07,2,{s:5})});S.solid(6,-5.4,2.75);
    // forum
    const t=S.g(20.5,-20);t.tag('colonna',t=>{t.box('stone','#d3c3a4',0,0,0,8.4,1,5.6);t.box('stone','#d3c3a4',0,0,3.1,4.4,.55,1.2);for(let i=0;i<6;i++)X.column(t.sub(-3.6+i*1.44,1,2.2),4);for(let i=0;i<3;i++)X.column(t.sub(3.6,1,-2+i*1.4),4);t.box('stone','#e0d2b5',0,5.4,2.2,8.6,.8,1.1);t.put('stone','#e0d2b5',P.gable(),0,6.2,2.2,8.8,1.6,1.1);t.box('stone','#e0d2b5',3.6,5.4,0,1.1,.8,5);t.box('stone','#c8b796',-.6,1,-1.4,6,4,2.4)});S.block(20.5,-20,8.8,6.6);
    [[11.2,-18.4,3],[13.4,-19.6,1.6],[22.4,-10.6,2.4],[12.2,-15.6,.9]].forEach(([x,z,h],i)=>{X.column(S.g(x,z),h,1);S.solid(x,z,.6)});for(const[x,z,r]of[[19.6,-10.8,.5],[14.2,-10.6,2]]){S.g(x,z,r).cyl('plain','#e2d6bf',0,.35,0,.62,2,{rz:Math.PI/2,s:14});S.solid(x,z,.8)}
    X.trough(S.g(-13.6,4));S.solid(-13.6,4,.4);
    X.cat(S.g(12.4,-11.8,.8),'#c98b4a');X.cat(S.g(13.2,-12,2.4),'#4a4a4a');X.cat(S.g(12.9,-16.8,4),'#efe9dd');
    const d=S.g(-20,-1+.0);
    S.walls('#c0a078',{out:1.6,roof:'#8a4632',flag:'#8c2430',flag2:'#d9b25a',lit:1,near:0});S.big(['tent:#8c2430:#e8c46a','rack','horse:#3a2a22','chest','target','forge','campfire','stall:#8c2f39:pane:prosciutto:uva','well','dummy','lectern','drum','cart:pumpkin','sword','key','tent:#2f5a6a:#e9dcc0','donkey','chest','pig','bell']);
    const cfg0=(r)=>({timber:r()<.35?'#5a3b26':0,flag:r()<.18?'#8c2430':0,w:5+r()*2.6,d:4.6+r()*1.8,fl:2+(r()*2.1|0),wall:pick(r,['#d9925a','#cf7a4e','#e2ab6e','#c9683f','#e8c498','#b95a3c']),trim:'#ecdcc0',shut:pick(r,['#4a5a48','#6b4a34','#5a6a5a']),roof:r()<.3?'flat':'hip',rc:'#a84f36',over:.5,lit:.3,flowers:.3,band:1,balc:.2,ivy:r()<.35,awn:r()<.3?'#8c2f39':0,sign:r()<.2?'#c3142d':0,lamp:r()<.5}),cfg=r=>r()<.18?{...cfg0(r),w:3.8,d:3.7,fl:4,timber:0,wallMat:'rubble',wall:'#c49a70',roof:'flat',trim:'#a88a68',balc:0,awn:0}:cfg0(r);S.houses(cfg,40);S.fill(cfg,8,26);S.clutter([...YARD,'basket:arancia','basket:mela','basket:uva','cat','torch'],76);S.meadow(180);
    for(const[x,z]of[[-6.8,17.6],[2.4,12.2]]){X.table(S.g(x,z));S.solid(x,z,1.1)}X.horse(S.g(9.6,3.3,.9),'#a87a4a');S.solid(9.6,3.3,1);
    for(const[x,z]of[[-22.4,3.6],[-3,-3.8],[24.6,-6],[9.6,-22]]){T.umbrella(S.g(x,z),1.05);S.solid(x,z,.45)}S.along(9,g=>X.torch(g));
    S.scatter(40,1.4,(g,r)=>T.umbrella(g,.85+r()*.4),{road:1.6});S.scatter(22,.7,(g,r)=>T.cypress(g,.7+r()*.4),{road:1});S.scatter(24,1,(g,r)=>T.bush(g,1,'#5f7a3c',r()<.4?'#e8628a':0),{road:.6})}
},
napoli:{
  bg:'#2a6f98',sun:['#ffe9bf',1.25,[-.5,1,.55]],hemi:['#cfe6ff','#8f8068',.6],hero:['#fff',0,1],exp:1.02,detail:'grass',pave:'cobble',road:[122,114,116],water:['#1f6f9e','#79c8d8'],lit:.08,foam:1,town:27,
  roads:[[4,[-26,2],[16,2]],[3.6,[-20,-11],[16,-11]],[3.6,[-20,14],[16,14]],[3.6,[-14,-20],[-14,20]],[3.8,[-1,-11],[-1,24]],[5.4,[17,-24],[17,25]]],plazas:[[-1,2,5.8],[-15,-19,5],[17,2,5]],bridges:[{a:[19,2],b:[31,2],w:3,up:0,y:.12,wood:1,rail:1}],
  spawn:[-1,21],gate:[-1,24.5],npc:[[-11.6,-8.4],[11,4.4],[-4.6,-.6],[-3.4,11.6],[13.4,-8.8]],boss:[-15,-20.4],finds:[[-19,-15.4],[1.6,12.2],[-3.6,4.6],[-11.6,12],[1.4,-8.4]],
  h(x,z){const c=x-21.5+Math.sin(z*.2)*1.2;if(c>0)return Math.max(-2.2,-c*2.4);const e=Math.max(0,-x-26,-z-26);return cone(x,z,-39,-39,25,24)+e*.25*fbm(x*.15,z*.15,3)*2+(z>29?(z-29)*.1:0)},
  tint:(x,z,h,n)=>h>13?[96+n*30,70+n*20,66+n*20]:h>6?[106+n*34,92+n*26,78+n*22]:x>18?[190+n*20,170+n*18,140+n*16]:[128+n*46,132+n*34,76+n*26],
  build(S){S.crater=new THREE.Vector3(-39,21,-39);
    S.g(9,-20.5).tag('castello',c=>{const st='#c9a26e';c.box('stone',st,0,0,0,9,6,7);for(const[x,z]of[[-4.5,-3.5],[4.5,-3.5],[-4.5,3.5],[4.5,3.5]]){c.cyl('stone','#b38d5c',x,0,z,3.4,8.4,{s:14,t:.95});c.cyl('stone',st,x,8.4,z,3.8,.7,{s:14});for(let i=0;i<8;i++)c.box('stone',st,x+Math.cos(i*.785)*1.7,9.1,z+Math.sin(i*.785)*1.7,.6,.6,.4,-i*.785)}c.box('plain','#f1e8d8',0,0,3.55,2.6,5.6,.3);c.box('wood','#5a3420',0,0,3.72,1.5,2.2,.1);c.put('wood','#5a3420',P.arch(),0,2.18,3.72,1.5,1.5,.1);for(let i=0;i<9;i++)c.box('stone',st,-4+i,6,3.4,.6,.6,.4);flag(c.sub(-4.5,9,3.5),3.4,'#a52a35','#e8c46a');flag(c.sub(4.5,9,3.5),3.4,'#a52a35','#e8c46a');banner(c,-2.4,5.2,3.6,'#a52a35',2.4,.8);banner(c,2.4,5.2,3.6,'#23507a',2.4,.8)});S.block(9,-20.5,12,10);
    X.stall(S.g(4.4,11.4),'#2f6b4f',['pomodoro','formaggio','pane']);S.block(4.4,11.4,2.8,1.4);X.table(S.g(-5.6,5.4),'#c3142d');S.solid(-5.6,5.4,1.1);X.table(S.g(-7.8,-.6),'#c3142d');S.solid(-7.8,-.6,1.1);
    S.g(-9.4,11).tag('presepe',p=>{p.box('wood','#8a5a34',0,0,0,2,.9,1.2);p.box('rock','#a88a6a',0,.9,-.2,1.7,.9,.7);p.box('wood','#6b4226',0,.9,.2,.9,.7,.6);p.put('wood','#8a5a34',P.gable(),0,1.6,.2,1.1,.35,.8);for(let i=0;i<5;i++){p.cone('plain',['#2a5d84','#c3142d','#d9b25a'][i%3],-.7+i*.35,.9,.5,.14,.28,6);p.orb('plain','#e6b48c',-.7+i*.35,1.22,.5,.1)}p.put('glow','#ffe27a',P.cone(4),0,2.2,.3,.2,.35,.1)});S.block(-9.4,11,2.1,1.3);
    const k=S.g(3.6,-8.4);k.box('stone','#cfc4b2',0,0,0,.9,.9,.9);for(let i=0;i<7;i++)k.orb('plain','#c3142d',Math.sin(i*.45)*.22,1.1+i*.2,0,.5-i*.055,.36,.5-i*.055);k.cyl('plain','#d9b25a',0,.9,0,.55,.18);S.solid(3.6,-8.4,.6);
    X.donkey(S.g(13.2,6,.9));S.solid(13.2,6,.9);
    S.walls('#c2a27a',{out:1.6,roof:'#8a4632',flag:'#a52a35',flag2:'#23507a',near:0});S.big(['chest','cannon','anchor','net','stall:#a52a35:pesce:limone:pomodoro','forge','pig','mirror','bell','cart:pumpkin','table','masks','drum','key','donkey','chest','lectern','rack','horse','well']);
    const cfg=(r)=>({timber:r()<.2?'#5a3b26':0,lamp:r()<.35,flag:r()<.12?'#23507a':0,w:4+r()*2,d:4+r()*1.6,fl:2+(r()*2.4|0),fh:2.2,wall:pick(r,['#e6a04e','#d9694a','#f0c878','#c9574a','#e8b9a0','#d98a5a','#8fb3b8','#f0dcb4']),trim:'#f4ecdc',shut:pick(r,['#3b5a48','#5a6a5a','#7a4a34']),roof:r()<.65?'flat':'hip',rc:'#a84f36',over:.2,lit:.08,flowers:.4,balc:.55,awn:r()<.35?pick(r,['#c3142d','#2f6b4f','#23507a']):0,sign:r()<.25?'#c3142d':0});S.houses(cfg,50);S.fill(cfg,14,25);S.clutter([...YARD,'basket:pomodoro','basket:limone','basket:pesce','cat','dog'],80);S.meadow(120);
    for(const[x,z,r,l]of[[-14,-4,0,4.4],[-14,8,0,4.4],[-1,8,0,4.6],[-1,-5,0,4.6],[-8,-11,Math.PI/2,4.4],[-8,14,Math.PI/2,4.4],[-20,2,Math.PI/2,4.8],[6,14,Math.PI/2,4.4]])X.laundry(S.B.at(x,.4,z,r),l,4.6);
    for(const[x,z,r,c]of[[25,-5,.4,'#2a5d84'],[28,6,.2,'#c3142d'],[24.5,8,.1,'#f6eedd'],[26,-14,.5,'#2f6b4f'],[25,18,.2,'#f0c33c']])X.boat(S.B.at(x,-.5,z,r),c,3.6);
    for(let z=-22;z<24;z+=3.2)if(Math.abs(z-2)>4){S.g(20.1,z).box('stone','#d6cbb8',0,0,0,.45,.8,2.9);S.block(20.1,z,.5,3)}else 0;
    S.along(9,g=>X.torch(g));for(let z=-20;z<24;z+=7)if(Math.abs(z-1)>5){T.umbrella(S.g(15.2,z),.62);S.solid(15.2,z,.35)}
    S.scatter(50,1.2,(g,r)=>T.umbrella(g,.8+r()*.4),{max:7,road:1.5});S.scatter(40,.9,(g,r)=>T.bush(g,1,'#6a7f3c',r()<.4?'#e8a13a':0),{max:8,road:.8});S.scatter(40,.8,(g,r)=>T.rock(g,.8+r()*1.4,'#6f5b58'),{min:3,max:20,ext:46})}
},
alberobello:{
  bg:'#8a6238',sun:['#fff6e0',1.35,[-.45,1,.5]],hemi:['#e6f2ff','#b08a62',.62],hero:['#fff',0,1],exp:1,detail:'grass',pave:'slab',road:[222,212,192],lit:0,
  roads:[[4,[-26,4],[26,4]],[3.6,[-6,4],[-6,-20]],[3.6,[8,4],[8,24]],[3.2,[8,16],[23,16]],[3.2,[-21,-12],[-6,-12]],[3,[-14,4],[-14,18]],[3,[18,4],[18,-8]]],plazas:[[-6,-15,5],[8,4,5.2],[22,17,4.6],[18,-8,3]],bridges:[],
  spawn:[8,21],gate:[8,24.5],npc:[[-11.6,-9.8],[18.6,-6.4],[4.4,6.4],[-13.4,1.6],[10.6,13.2]],boss:[23,17.6],finds:[[-6,-8],[14.8,-5.4],[5.4,1.2],[-18.8,6.6],[-3.4,-16.2]],
  h:(x,z)=>{const e=Math.max(0,-x-29,-z-29,x-32,z-32);return e*.22*fbm(x*.14,z*.14,3)*2},tint:(x,z,h,n)=>n>.12?[134+n*40,140+n*30,74]:[172+n*50,108+n*40,68+n*30],
  build(S){church(S.g(-6,-24),{w:7,l:6,h:6,wall:'#f3ead8',trim:'#d9ccb4',rc:'#c7b79c'});S.block(-6,-24,7.4,6.6);for(const x of[-10.6,-1.4]){tower(S.g(x,-22.4),2.2,9.4,'#f3ead8',{mat:'plaster',trim:'#d9ccb4',top:'flat'});S.block(x,-22.4,2.5,2.5)}
    X.stall(S.g(6.2,-.6),'#b0582c',['pane','formaggio','uva']);S.block(6.2,-.6,2.8,1.4);X.table(S.g(11.4,1.6));S.solid(11.4,1.6,1.1);
    X.wall(S.g(-20,8.4),6);S.block(-20,8.4,6,.6);X.wall(S.g(-22,-.2),5);S.block(-22,-.2,5,.6);
    S.g(-1.8,-17.4).tag('vaso',p=>{p.cyl('stone','#d9ccb4',0,0,0,.8,1);for(let i=0;i<7;i++)p.orb('plain','#2f8f9a',Math.cos(i*.9)*.2,1.35+(i%2)*.1,Math.sin(i*.9)*.2,.36,.75,.36);p.orb('plain','#f0c33c',0,1.75,0,.42,.7)});S.solid(-1.8,-17.4,.6);
    T.olive(S.g(14.2,-7.4),1.7);S.solid(14.2,-7.4,.9);
    S.walls('#d2c8b2',{roof:'#a39d90',flag:'#7a3a6a',flag2:'#d9b25a',near:0});S.big(['mill','hay','chest','sheep','well','cow','donkey','cart:hay','forge','stall:#5f7f4a:pomodoro:uovo:limone','target','campfire','pig','bell','key','lectern','chest','horse','tent:#7a3a6a:#e8c46a','rack']);
    const cfg=(r)=>r()<.8?{w:3.9,d:3.9,fl:1,make:(g)=>trullo(g,1+r()*.12)}:{w:4.6,d:4.2,fl:1+(r()<.4),wall:'#fbf8f0',trim:'#e6dfd0',shut:pick(r,['#3f6f8a','#5f7f4a']),roof:'flat',rc:'#c7b79c',lit:0,flowers:.6};
    S.houses(cfg,52);S.clutter([...YARD,'pumpkins','basket:uva','basket:uovo','basket:mela','hen'],76);S.meadow(260);S.along(10,g=>X.torch(g));
    S.scatter(80,1.3,(g,r)=>T.olive(g,.85+r()*.5),{road:1.7});for(let i=0;i<46;i++){const x=-44+S.R()*88,z=-44+S.R()*88,r=S.R()<.5;if(!S.free(x,z,r?5:1,r?1:5,.2)&&Math.max(Math.abs(x),Math.abs(z))<28)continue;if(S.roadDist(x,z)<3.2)continue;X.wall(S.g(x,z,r?0:Math.PI/2),5);S.block(x,z,r?5:.6,r?.6:5)}
    S.scatter(24,.6,(g,r)=>T.cactus(g,1+r()*.4),{road:.9});S.scatter(30,.4,(g,r)=>X.pot(g,pick(r,['#d8324a','#e8628a','#f3b63f'])),{ext:26,road:.15});S.scatter(20,.7,(g,r)=>T.bush(g,1,'#6f8f3a','#c3142d'),{road:.6})}
},
taormina:{
  bg:'#27305e',night:1,sun:['#ff9a72',.8,[-.9,.55,.35]],hemi:['#8f8fe0','#7a5a6a',.62],hero:['#ffb765',1.1,14],exp:1.22,detail:'grass',pave:'slab',road:[178,156,138],water:['#2c3f8a','#8c84cc'],lit:.55,foam:1,town:26,
  coast(x,z){return x+z-34+Math.sin((x-z)*.13)*3},
  roads:[[4.2,[-26,2],[24,2]],[4,[9,2],[9,-10]],[3.8,[-9,2],[-9,-7]],[4,[0,2],[0,17]],[3,[-14,2],[-14,18]],[3,[-14,13],[0,13]]],plazas:[[9,-8,6],[1,16,6.6],[-11,-9,5]],bridges:[],
  spawn:[-21,2],gate:[-25.5,2],npc:[[12.6,-5.4],[-6.2,-4.2],[18,4.6],[-17.6,4.6],[4.6,15]],boss:[-11.4,-10.6],finds:[[-23,-.8],[-14.4,-5.6],[3.4,4.6],[5.8,-7],[-3.4,18.6]],
  h(x,z){const c=this.coast(x,z);if(c>0)return Math.max(-2.2,-c*3);const e=Math.max(0,-z-24);return cone(x,z,-44,-16,21,23)+cone(x,z,-44,-40,20,9)+e*.5*fbm(x*.13,z*.13,3)*2},
  tint:(x,z,h,n)=>h>14?[226+n*20,226+n*20,240]:h>7?[92+n*30,82+n*24,92+n*24]:[142+n*46,132+n*34,86+n*26],
  build(S){S.crater=new THREE.Vector3(-44,21.5,-16);teatro(S.g(-13,-14.6,.785),9.5);for(let i=0;i<13;i++){const a=Math.PI*.82+i/12*Math.PI*.86;S.solid(-13+Math.cos(a)*6.6,-14.6+Math.sin(a)*6.6,1.9);S.solid(-13+Math.cos(a)*8.7,-14.6+Math.sin(a)*8.7,1.25)}
    {const p=(x,z,r)=>S.solid(-13+(x+z)*.707,-14.6+(z-x)*.707,r);for(let i=0;i<6;i++)p(-9.5*.42+i*9.5*.17,9.5*.62,.38);for(const s of[-1,1])p(s*9.5*.62,9.5*.68,.85)}
    church(S.g(10,-18.6),{w:7,l:8,h:6.6,wall:'#e6c58c',trim:'#f1e1bd',rc:'#a8593c',lit:1});S.block(10,-18.6,7.4,8.8);tower(S.g(15.6,-17),2.9,11.4,'#e6c58c',{mat:'plaster',trim:'#f1e1bd',top:'flat',bands:1});const q=S.g(15.6,-17);q.half('tile','#4f9a8a',0,12.1,0,2.7,1.9,12);S.block(15.6,-17,3.2,3.2);
    X.fountain(S.g(9.6,-9.4),.7);S.solid(9.6,-9.4,2);
    for(let i=0;i<12;i++){const a=-.55+i*.24;const x=1+Math.cos(a)*6.7,z=16+Math.sin(a)*6.7;S.g(x,z,-a+Math.PI/2).box('stone','#e6d6b6',0,0,0,1.65,.85,.35);S.solid(x,z,.6)}
    for(const[x,z]of[[3.8,-10.4],[13.6,-11.6]]){const g=S.g(x,z);g.box('stone','#e6d6b6',0,0,0,.7,1,.7);g.orb('plain','#f1e8d8',0,1.4,0,.6,.75);g.orb('plain','#2f5a8a',0,1.75,0,.62,.3);for(let i=0;i<6;i++)g.ball('leaf','#4d7a3a',Math.cos(i)*.2,2+i%2*.15,Math.sin(i)*.2,.4,.4,.4);S.solid(x,z,.55)}
    X.stall(S.g(4.8,7),'#c9962c',['limone','arancia','pomodoro']);S.block(4.8,7,2.8,1.4);T.cactus(S.g(-5.2,20),1.6);S.solid(-5.2,20,.8);X.boat(S.g(20.4,6.6,.7),'#2b6a7c');S.solid(20.4,6.6,1.2);
    S.walls('#c9a988',{out:.8,roof:'#7a4a4a',flag:'#5a2d6a',flag2:'#d9b25a',lit:1,near:0,sides:0});S.big(['tent:#5a2d6a:#e8c46a','chest','masks','mirror','anchor','cannon','net','stall:#8c2f39:pesce:pane:uva','donkey','sword','rack','drum','lectern','well','campfire','key','table','chest','horse:#cfc6b8','forge']);
    const cfg=(r)=>({timber:r()<.22?'#5a3b30':0,flag:r()<.15?'#5a2d6a':0,sign:r()<.2?'#5a2d6a':0,w:4.4+r()*2.4,d:4.2+r()*1.6,fl:2+(r()*1.6|0),wall:pick(r,['#e9c48e','#dca26a','#f0d9b0','#d98a6a','#e8b4a0']),trim:'#f6ead0',shut:pick(r,['#3f6f6a','#5a4636','#2f5a8a']),roof:r()<.45?'flat':'hip',rc:'#a8593c',over:.35,lit:.55,flowers:.6,balc:.55,arch:r()<.4,ivy:r()<.35,lamp:r()<.6,awn:r()<.2?'#c3142d':0});S.houses(cfg,40);S.fill(cfg,8,22);S.clutter([...YARD,'basket:limone','basket:arancia','basket:uva','pot','torch'],70);S.meadow(150);
    for(const[x,z]of[[-1.8,14.4],[4.6,18.8]]){X.table(S.g(x,z));S.solid(x,z,1.1)}S.along(8,g=>X.torch(g));for(const[x,z,r]of[[24,16,.5],[19,22,.8],[28,9,.2]])X.boat(S.B.at(x,-.5,z,r),'#2b6a7c');
    S.scatter(36,.9,(g,r)=>T.tree(g,.85,'#4d7a3a',r()<.5?'#f4d23c':'#f0882c'),{max:6,road:1.1});S.scatter(40,.7,(g,r)=>T.cactus(g,1+r()*.6),{max:9,road:.9});S.scatter(24,.6,(g,r)=>T.cypress(g,.7+r()*.4),{max:7,road:1});S.scatter(34,.8,(g,r)=>T.rock(g,.8+r()*1.3,'#5f5560'),{min:2,max:18,ext:46});S.scatter(20,.9,(g,r)=>T.bush(g,1.1,'#5f7f3c','#d86ab0'),{max:3,road:.6})}
},
};
window.MIASTA={M,Site,bridgeMesh,poly};
}
