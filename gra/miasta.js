// Osiem miejsc: ukształtowanie terenu, ulice, światło, budowle i miejsca spotkań.
{
const {MAP,H,rng,noise,fbm,lerp,clamp,smooth,Batch,P,house,T,X,balcony,awning,lantern}=SWIAT;
const seg=(px,pz,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=clamp(((px-a[0])*dx+(pz-a[1])*dz)/(dx*dx+dz*dz||1),0,1);return Math.hypot(px-a[0]-t*dx,pz-a[1]-t*dz)};
const poly=(x,z,pts)=>{let m=1e9;for(let i=0;i<pts.length-1;i++)m=Math.min(m,seg(x,z,pts[i],pts[i+1]));return m};
const step=(a,b,v)=>smooth(clamp((v-a)/(b-a),0,1));
const cone=(x,z,cx,cz,r,h)=>{const d=Math.hypot(x-cx,z-cz)/r;return d<1?h*Math.pow(1-d,1.6):0};
const rough=(x,z)=>fbm(x*.16+50,z*.16+50,5)-.5;

/* ---------- budowle ---------- */
const rose=(g,y,r,c)=>{g.cyl('plain','#f4ecdc',0,y,0,r*2.3,.12,{rx:Math.PI/2,s:20});g.cyl(c==='#27374a'?'plain':'glow',c,0,y,.05,r*1.9,.12,{rx:Math.PI/2,s:20});for(let i=0;i<8;i++)g.box('plain','#f4ecdc',0,y,.18,.07,r*.95,.05,0,0,i*Math.PI/4)};
const tower=(g,w,h,wall,o={})=>{g.box(o.mat||'stone',wall,0,0,0,w,h,w);g.box('stone',o.trim,0,0,0,w+.3,.8,w+.3);
  for(let y=3;y<h-3;y+=2.6)for(const r of[0,Math.PI/2]){const s=g.sub(0,y,0,r).sub(0,0,w/2+.01);s.box('plain','#2b3340',0,0,0,w*.16,1.1,.06);s.put('plain','#2b3340',P.arch(),0,1.08,0,w*.16,w*.16,.06);if(o.bands)g.box('plain',o.trim,0,y-1,0,w+.12,.16,w+.12)}
  g.box('plain',o.trim,0,h-3,0,w+.4,.25,w+.4);
  for(const r of[0,Math.PI/2])for(const k of[-1,1]){const s=g.sub(0,h-2.6,0,r).sub(k*w*.22,0,w/2+.02);s.box('plain','#20262f',0,0,0,w*.28,1.5,.06);s.put('plain','#20262f',P.arch(),0,1.48,0,w*.28,w*.28,.06)}
  g.box('plain',o.trim,0,h,0,w+.6,.3,w+.6);
  if(o.top==='spire'){g.put('tile',o.rc,P.hip(),0,h+.3,0,w+.5,w*2.1,w+.5);g.orb('plain','#d9b25a',0,h+w*2.1+.4,0,.3);if(o.snow)g.put('snow','#f4f8ff',P.hip(),0,h+.32,0,w+.7,w*.8,w+.7)}
  if(o.top==='batt')for(let i=-1;i<=1;i++)for(const[a,b]of[[i,1],[i,-1],[1,i],[-1,i]])g.box('stone',wall,a*w*.45,h+.3,b*w*.45,w*.2,.7,w*.2);
  if(o.top==='flat')g.box('plain',o.trim,0,h+.3,0,w*.8,.5,w*.8)};
const church=(g,o)=>{const{w,l,h}=o;g.box(o.mat||'plaster',o.wall,0,0,0,w,h,l);g.box('stone',o.trim,0,0,0,w+.2,.7,l+.2);
  const rh=w*.42;g.put('tile',o.rc,P.gable(),0,h,0,w+.9,rh,l+.6);if(o.snow)g.put('snow','#f4f8ff',P.gable(),0,h+.16,0,w+1,rh,l+.5);g.put(o.mat||'plaster',o.wall,P.gable(),0,h,.02,w,rh*.92,l+.64);
  const f=g.sub(0,0,l/2+.33);f.box('plain',o.trim,0,h-.1,0,w+.2,.25,.1);for(const s of[-1,1]){f.box('plain',o.trim,s*w*.47,0,0,.4,h,.14);f.box('plain',o.trim,s*w*.24,0,0,.25,h,.1)}
  f.box('wood','#5a3420',0,0,.04,w*.24,2.2,.1);f.put('wood','#5a3420',P.arch(),0,2.18,.04,w*.24,w*.24,.1);f.box('stone','#cfc4b2',0,0,.6,w*.5,.2,1.4);rose(f.sub(0,h*.78,.03),0,w*.13,o.lit?'#ffcf7a':'#27374a');
  for(let i=0;i<Math.floor(l/2.2);i++){const s=g.sub(w/2+.02,h*.35,-l/2+1.4+i*2.2,Math.PI/2);s.box(o.lit?'glow':'plain',o.lit?'#ffcf7a':'#27374a',0,0,0,.6,h*.3,.06);s.put(o.lit?'glow':'plain',o.lit?'#ffcf7a':'#27374a',P.arch(),0,h*.3,0,.6,.6,.06);g.box('stone',o.trim,w/2+.1,0,-l/2+.35+i*2.2,.4,h*.8,.35)}};
const duomo=g=>{const W='#f1e8d8',G='#4f6f5a',K='#cf8f7c';const panel=(s,w,h)=>{for(let i=0;i<Math.round(w/1.1);i++)for(let j=0;j<Math.round(h/1.7);j++){s.box('plain',(i+j)%2?G:K,-w/2+.55+i*1.1,.35+j*1.7,0,.72,1.35,.05);s.box('plain',W,-w/2+.55+i*1.1,.45+j*1.7,.02,.52,1.15,.05)}};
  g.box('plain',W,2,0,0,14,7.5,7);panel(g.sub(2,0,3.5),14,7);g.put('tile','#b5523a',P.gable(),2,7.5,0,7.6,1.9,14.2,Math.PI/2);
  const f=g.sub(9,0,0,Math.PI/2);f.box('plain',W,0,0,0,8,8.6,.6);panel(f.sub(0,0,.3),8,8);f.put('plain',W,P.gable(),0,8.6,0,8.2,1.8,.6);for(const x of[-2.6,0,2.6]){f.box('wood','#5a3420',x,0,.36,x?1.1:1.5,x?2:2.5,.1);f.put('wood','#5a3420',P.arch(),x,x?2:2.5,.36,x?1.1:1.5,x?1.1:1.5,.1)}rose(f.sub(0,6.6,.36),0,.95,'#ffcf7a');
  g.cyl('plain',W,-7,0,0,11,8.5,{s:8,ry:Math.PI/8});g.cyl('plain',G,-7,7.6,0,11.2,.4,{s:8,ry:Math.PI/8});g.cyl('plain',W,-7,8.5,0,8.8,2.4,{s:8,ry:Math.PI/8});for(let i=0;i<8;i++){const a=i*Math.PI/4;g.cyl('plain','#27374a',-7+Math.cos(a)*4.05,9.7,Math.sin(a)*4.05,1.1,.14,{rz:Math.PI/2,ry:-a,s:14})}
  for(let i=0;i<7;i++){const a=i/7*Math.PI/2,b=(i+1)/7*Math.PI/2;g.cyl('tile','#b5523a',-7,10.9+Math.sin(a)*5.6,0,9.1*Math.cos(a),5.6*(Math.sin(b)-Math.sin(a))+.02,{s:8,t:Math.max(.12,Math.cos(b)/Math.cos(a)),ry:Math.PI/8});for(let k=0;k<8;k++){const q=k*Math.PI/4+Math.PI/8,r=4.55*(Math.cos(a)+Math.cos(b))/2;g.box('plain',W,-7+Math.cos(q)*r,10.9+Math.sin(a)*5.6,Math.sin(q)*r,.28,5.6*(Math.sin(b)-Math.sin(a))+.15,.28,-q)}}
  g.cyl('plain',W,-7,16.4,0,1.7,2,{s:8});g.cone('plain',W,-7,18.4,0,2,1.6,8);g.orb('plain','#d9b25a',-7,20.2,0,.6);
  for(const z of[-4.6,4.6]){g.cyl('plain',W,-7,0,z,6,5.6,{s:8});g.half('tile','#b5523a',-7,5.6,z,5.6,2.4,8)}};
const colosseo=(g,r=8.5)=>{const n=40;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,c=Math.cos(a),s=Math.sin(a),lv=(a>.2&&a<1.9)?2:(a>1.9&&a<2.5)||(a<.2)||(a>6)?3:4,q=g.sub(c*r,0,s*r*.86,-a+Math.PI/2);
  for(let j=0;j<lv;j++){const y=j*2.1;q.box('stone','#d8bf96',-.58,y,0,.34,2.1,1.1);q.box('stone','#cbb188',0,y+1.75,0,1.52,.42,1.15);q.box('plain','#e4cfa9',0,y+2.05,.02,1.56,.14,1.28);if(j<3)q.box('plain','#e4cfa9',-.58,y,.58,.16,1.9,.14);else q.box('stone','#d8bf96',0,y,0,1.4,2,1);q.box('plain','#3a2a20',0,y,-.42,1,1.7,.1)}
  const q2=g.sub(c*r*.74,0,s*r*.63,-a+Math.PI/2);q2.box('stone','#bfa57e',0,0,0,1.15,1.5+((i*7)%5)*.18,1.3);if(lv>2){q2.box('stone','#c9b088',0,0,.9,1.25,2.8+((i*3)%4)*.25,1)}}
  g.cyl('slab','#d9c08e',0,.03,0,r*1.15,.05,{s:30,d:r})};
const teatro=(g,r=9)=>{for(let j=0;j<8;j++)for(let i=0;i<18;i++){const a=Math.PI+.25+(i+.5)/18*(Math.PI*1),rr=r*(.5+j*.072);const q=g.sub(Math.cos(a-.25+Math.PI*.25-.785+0)*rr,0,Math.sin(a-.25+Math.PI*.25-.785)*rr,-a+.25-Math.PI*.25+.785+Math.PI/2);q.box('stone',j%2?'#d8c6a6':'#cdb995',0,0,0,rr*.182,.4+j*.42,.75)}
  g.cyl('slab','#d9c6a0',0,.02,0,r*.95,.05,{s:30});for(let i=0;i<6;i++)X.column(g.sub(-r*.42+i*r*.17,0,r*.62),i%3===1?2:3.6,i%3===1);g.box('stone','#c98a62',-r*.62,0,r*.68,1.6,3.4,1);g.box('stone','#c98a62',r*.62,0,r*.68,1.6,2.6,1);g.box('stone','#b97a55',-r*.62,3.4,r*.68,.8,.8,.9)};
const trullo=(g,s=1,o={})=>{const R=g.B.R;g.box('plaster','#fbf8f0',0,0,0,3.3*s,1.9*s,3.3*s);for(let i=0;i<7;i++){const t=i/7;g.cyl('stone',['#a39d90','#b1ab9d','#98917f'][i%3],0,(1.85+i*.38)*s,0,3.75*s*(1-t*.93),.4*s,{s:16,t:.88})}g.cone('stone','#a39d90',0,4.4*s,0,.6*s,.4*s,8);g.cyl('plain','#fff',0,4.6*s,0,.2*s,.3*s,{s:8});g.orb('plain','#fff',0,5*s,0,.36*s);
  if(R()<.7){const q=g.sub(0,3.1*s,1.05*s,0,-.64);const k=R()*3|0;if(k===0){q.box('plain','#fff',0,-.5*s,.12,.1,1*s,.05);q.box('plain','#fff',0,-.02,.12,.7*s,.1,.05)}else if(k===1)q.put('plain','#fff',P.ring(.05),0,0,.12,.8*s,.8*s,.4);else q.put('plain','#fff',P.ring(.05),0,0,.12,.5*s,.9*s,.4)}
  const f=g.sub(0,0,1.65*s);f.box('wood',o.door||['#3f6f8a','#5f7f4a','#7a3a2c'][R()*3|0],0,0,.03,.85*s,1.5*s,.08);f.put('plain','#e6dfd0',P.gable(),0,1.55*s,.05,1.2*s,.35*s,.14);const e=g.sub(1.65*s,.8*s,0,Math.PI/2);e.box('plain','#d9d0bd',0,0,.02,.8*s,.7*s,.06);e.box('plain','#27374a',0,.06*s,.05,.6*s,.56*s,.05);X.pot(g.sub(.95*s,0,2.1*s,0,0,0,.8),['#d8324a','#e8628a'][R()*2|0])};
const fishHouse=null;

/* ---------- warsztat: teren, ulice, rozmieszczanie ---------- */
class Site{
  constructor(def,seed){this.def=def;this.B=new Batch(seed);this.B.lamps=[];this.B.smoke=[];this.B.jets=[];this.R=rng(seed*31+5);this.boxes=[];this.circles=[];this.keep=[];this.waves=[]}
  g(x,z,ry=0,s=1,y){return this.B.at(x,y??Math.max(this.def.h(x,z),0),z,ry,s)}
  roadDist(x,z){let m=1e9;for(const[w,...p]of this.def.roads)m=Math.min(m,poly(x,z,p)-w/2);for(const[a,b,r]of this.def.plazas)m=Math.min(m,Math.hypot(x-a,z-b)-r);return m}
  solid(x,z,r){this.circles.push([x,z,r])}
  block(x,z,w,d){this.boxes.push([x-w/2,z-d/2,x+w/2,z+d/2])}
  hold(x,z,r){this.keep.push([x,z,r])}
  free(x,z,w,d,pad=.35){const a=x-w/2-pad,b=z-d/2-pad,c=x+w/2+pad,e=z+d/2+pad;
    for(const q of this.boxes)if(a<q[2]&&c>q[0]&&b<q[3]&&e>q[1])return false;
    for(const[p,q,r]of[...this.keep,...this.circles]){const dx=p-clamp(p,a,c),dz=q-clamp(q,b,e);if(dx*dx+dz*dz<r*r)return false}
    for(const s of[0,.5,1])for(const t of[0,.5,1]){const X=lerp(a,c,s),Z=lerp(b,e,t);if(this.def.h(X,Z)<-.1||this.def.h(X,Z)>.6||this.roadDist(X,Z)<.15)return false}
    const lim=this.def.town||27;return Math.abs(x)<lim&&Math.abs(z)<lim}
  houses(cfg,max=40){const R=this.R,spots=[];for(const[w,...p]of this.def.roads)for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L;for(let s=0;s<=L;s+=1.1)for(const k of[1,-1])spots.push([a[0]+ux*s,a[1]+uz*s,-uz*k,ux*k,w])}
    for(const[a,b,r]of this.def.plazas)for(let i=0;i<24;i++){const t=i/24*6.283;spots.push([a+Math.cos(t)*r,b+Math.sin(t)*r,Math.cos(t),Math.sin(t),0])}
    let n=0;for(const[x,z,nx,nz,rw]of spots){if(n>=max)break;for(let k=0;k<3;k++){const c=cfg(R,x,z),w=c.w,d=c.d,ex=Math.abs(nx)>Math.abs(nz)?w/2:d/2,off=rw/2+ex+.75+k*.3,X=x+nx*off,Z=z+nz*off;
      if(!this.free(X,Z,w,d))continue;const front=Math.abs(nx)>Math.abs(nz)?(nx<0?'x':'z'):(nz<0?'z':'x');
      const near=(nx>.5||nz>.5);if(near&&c.fl>2&&!c.keepTall)c.fl=2;
      if(c.make)c.make(this.g(X,Z),c);else house(this.g(X,Z),{...c,front});this.block(X,Z,w,d);n++;break}}return n}
  // domy z dala od ulic, w wolnych miejscach
  fill(cfg,n,ext=26){const R=this.R;let k=0;for(let i=0;i<n*60&&k<n;i++){const x=Math.round((R()*2-1)*ext*2)/2,z=Math.round((R()*2-1)*ext*2)/2,c=cfg(R,x,z);if(!this.free(x,z,c.w,c.d,.5))continue;if(c.make)c.make(this.g(x,z),c);else house(this.g(x,z),{...c,front:R()<.5?'x':'z'});this.block(x,z,c.w,c.d);k++}return k}
  scatter(n,rad,draw,o={}){const R=this.R;let k=0;for(let i=0;i<n*14&&k<n;i++){const x=(o.cx||0)+(R()*2-1)*(o.ext||42),z=(o.cz||0)+(R()*2-1)*(o.ext||42),y=this.def.h(x,z);
      if(y<-.05||y>(o.max??9)||y<(o.min??-1)||this.roadDist(x,z)<(o.road??rad+.3))continue;let ok=true;for(const q of this.boxes)if(x>q[0]-rad&&x<q[2]+rad&&z>q[1]-rad&&z<q[3]+rad){ok=false;break}
      if(ok)for(const[a,b,r]of[...this.circles,...this.keep])if(Math.hypot(a-x,b-z)<r+rad){ok=false;break}if(!ok)continue;
      draw(this.B.at(x,y-.05,z,R()*6.3),R);if(!o.soft)this.solid(x,z,o.solid??Math.min(rad,.5));else if(o.gap)this.hold(x,z,o.gap);k++}}
  along(gap,draw,side=1){for(const[w,...p]of this.def.roads)for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L;for(let s=gap/2;s<L;s+=gap){const k=(Math.round(s/gap)%2?1:-1)*side,x=a[0]+ux*s-uz*k*(w/2-.25),z=a[1]+uz*s+ux*k*(w/2-.25);
      if(this.def.h(x,z)<-.05||this.circles.concat(this.keep).some(q=>Math.hypot(q[0]-x,q[1]-z)<q[2]*.8+.4))continue;if(this.def.roads.some(r=>r!==this.def.roads[this.def.roads.indexOf(r)]))continue;draw(this.g(x,z,k>0?0:Math.PI));this.solid(x,z,.28)}}}
  curb(pts,w,c='#cfc6b8'){for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L/1.2);for(let s=0;s<n;s++)for(const k of[-1,1]){const t=(s+.5)/n,ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L,x=lerp(a[0],b[0],t)-uz*k*w/2,z=lerp(a[1],b[1],t)+ux*k*w/2;if(this.def.h(x-uz*k*.9,z+ux*k*.9)<-.3||Math.abs(x)>46||Math.abs(z)>46)continue;this.B.at(x,-1.4,z,Math.atan2(-uz,ux)).box('stone',c,0,0,0,L/n+.12,1.5,.5)}}}
}
const pick=(R,a)=>a[R()*a.length|0];
const bridgeMesh=(S,b)=>{const[ax,az]=b.a,[bx,bz]=b.b,L=Math.hypot(bx-ax,bz-az),n=Math.ceil(L/.5),ry=Math.atan2(-(bz-az),bx-ax),y=t=>b.y+b.up*Math.sin(t*Math.PI);
  for(let i=0;i<n;i++){const t=(i+.5)/n,g=S.B.at(lerp(ax,bx,t),0,lerp(az,bz,t),ry);const h=y(t),s=(y((i+1)/n)-y(i/n))/(L/n);
    g.box(b.wood?'wood':'slab',b.c||'#d6cbb8',0,h-.25,0,L/n+.06,.27,b.w,0,0,Math.atan(s));
    if(!b.wood){const u=Math.abs(t-.5)*2,arch=b.up>.4?Math.max(-1.5,h-.35-(u*u)*2.3):h-.3;g.box('stone',b.c2||'#c2b6a2',0,Math.min(arch,h-.3),0,L/n+.02,h-.2-Math.min(arch,h-.3),b.w-.1);
      if(!b.open)for(const k of[-1,1]){g.box('stone',b.c2||'#c2b6a2',0,h,k*(b.w/2-.12),L/n+.05,.62,.22);g.box('plain','#eee4d2',0,h+.6,k*(b.w/2-.12),L/n+.08,.1,.32)}}
    else if(i%4===0)for(const k of[-1,1])g.cyl('wood','#6b4226',0,-1.6,k*(b.w/2-.1),.2,1.6+h+(b.rail?.7:.12),{s:7})}
};

/* ---------- miejsca ---------- */
const edge=(x,z,a=25)=>Math.max(0,-x-a,-z-a);
const M={
ortisei:{
  bg:'#232c4d',night:1,sun:['#9db4ff',.62,[-.35,1,.75]],hemi:['#7f92d8','#6b6f8e',.62],hero:['#ffb765',1.25,15],exp:1.28,detail:'snow',pave:'cobble',road:[150,146,158],snowfall:'#ffffff',lit:.62,
  roads:[[4.4,[-26,0],[27,0]],[4,[0,0],[0,26]],[3.6,[-14,0],[-14,-15]],[3.6,[14,0],[14,-15]],[3.4,[-14,0],[-14,14],[0,14]],[3.4,[0,17],[16,17]]],plazas:[[0,0,7.2],[14,-17,5]],bridges:[],
  spawn:[2,15],gate:[0,25.5],npc:[[-9.5,2.6],[5.2,3.6],[-12.3,-10],[20.5,2.6],[-11.6,12]],boss:[14,-18],finds:[[22,-2.6],[7.4,-4.6],[-16.2,7.6],[-2,1.6],[-14,-13.6]],
  h:(x,z)=>{const e=edge(x,z,25);return e>0?Math.min(26,e*1.25*(.75+fbm(x*.13+9,z*.13,4))+Math.abs(rough(x*2,z*2))*e*1.1):Math.max(0,(x-27)*.12,(z-28)*.1)*fbm(x*.2,z*.2,3)*2},
  tint:(x,z,h,n,s)=>{const w=n*18,k=h>2?smooth(clamp((s-1.15)/.9,0,1))*.8:0;return[lerp(214,124,k)+w,lerp(222,124,k)+w,lerp(240,146,k)+w]},
  build(S){const R=S.R;
    X.xmas(S.g(-2,-2));S.solid(-2,-2,1.9);S.hold(-2,-2,3.5);
    church(S.g(-14,-21),{w:6,l:9,h:5.2,wall:'#f3ead8',trim:'#cfc4b2',rc:'#5a4a48',snow:1,lit:1});S.block(-14,-21,6.4,9.6);tower(S.g(-19.2,-18.5),2.9,12,'#f3ead8',{mat:'plaster',trim:'#cfc4b2',top:'spire',rc:'#8a3a34',snow:1});S.block(-19.2,-18.5,3.2,3.2);
    // stacja kolejki linowej
    const f=S.g(22.5,-6);house(f,{w:6,d:5,fl:2,wall:'#f3ead8',timber:'#7a4f30',trim:'#f3ead8',shut:'#2f5d50',roof:'gable',rc:'#4a4048',snow:1,lit:.9,flowers:0,sign:'#23507a'});S.block(22.5,-6,6,5);f.box('plain','#2d2a2b',-3.4,0,-3,.3,9,.3);f.box('plain','#2d2a2b',-3.4,9,-3,2.4,.25,.3);S.cable=[new THREE.Vector3(18.8,9,-9),new THREE.Vector3(-4,19,-44)];
    [['#c3142d',4.6,-2.8+.2],['#2f6b4f',-6.5,-4.4],['#c3142d',-1.6,5.9]].forEach(([c,x,z],i)=>{X.stall(S.g(x,z,i===2?0:0),c,i?['#d9b25a','#c43d2f','#f3ead8']:['#c43d2f','#e8a13a','#8a5a34']);S.block(x,z,2.8,1.4);const q=S.g(x,z);lantern(q,0,2.2,.5)});
    X.snowman(S.g(8.4,-5.4,.6));S.solid(8.4,-5.4,.6);const st=S.g(-17.6,7.6);st.cyl('wood','#6b4226',0,0,0,1.3,.7);T.cat;st.cyl('wood','#a97c4b',0,.7,0,.6,1.4,{t:.75});st.orb('wood','#a97c4b',0,2.35,0,.55,.65);for(const s of[-1,1]){st.cyl('wood','#a97c4b',s*.3,2.5,0,.1,.7,{s:5,rz:-s*.7});st.orb('wood','#a97c4b',s*.35,1.5,.1,.25,.7,.25)}S.solid(-17.6,7.6,.8);
    const cfg=(r)=>({w:4.6+r()*2.2,d:4.4+r()*1.4,fl:2+(r()<.35),wall:pick(r,['#f3ead8','#efe0c4','#e8d6c0','#f5efe4']),timber:pick(r,['#7a4f30','#6b4226','#8a5a36']),trim:'#f3ead8',shut:pick(r,['#2f5d50','#8c2f39','#33506b']),roof:'gable',rc:'#4a4048',snow:1,lit:.62,flowers:.3,fl2:0,balc:.4,over:.7,lamp:r()<.6,sign:r()<.25?'#8c2f39':0});S.houses(cfg,26);S.fill(cfg,6,24);
    S.along(8,g=>X.lamp(g));
    for(const[x,z]of[[4,9],[-4,10],[9,-13]]){X.bench(S.g(x,z,.0));S.solid(x,z,.7)}
    S.scatter(120,1.2,(g,r)=>T.pine(g,.9+r()*.75,1),{max:11,road:1.4});S.scatter(34,.7,(g,r)=>{T.rock(g,.6+r()*1.3,'#7f8496');g.orb('snow','#f4f8ff',0,.55,0,1,.4,.9)},{max:16,road:1})}
},
venezia:{
  bg:'#5fa3a5',sun:['#ffe3b8',1.02,[-.55,1,.45]],hemi:['#cfe6f2','#8a9a8f',.62],hero:['#ffe0b0',0,1],exp:1.02,detail:'grass',pave:'slab',road:[196,184,166],water:['#2f8f8c','#7fd0c4'],lit:.05,
  C1:[[34,-48],[19,-22],[7,-3],[9,12],[-6,22],[-16,48]],C2:[[-48,-5],[-14,-6],[7,-3]],C3:[[9,12],[26,14.5],[48,14]],
  roads:[[4.4,[-26,5],[2,5]],[4,[-10,5],[-10,-16]],[4,[14.5,5],[27,5]],[4,[20,-14],[20,10]],[4,[20,19],[20,25]],[3.4,[-18,5],[-18,18],[-9,18]],[3.2,[-10,-14],[6,-14]]],plazas:[[-10,-17,7.6],[20,23,5.2],[20,-13,3.8]],
  bridges:[{a:[2,5],b:[15,5],w:3.4,up:1.9,y:.02},{a:[-10,-2.6],b:[-10,-9],w:3,up:.95,y:.02},{a:[20,9.8],b:[20,18.4],w:3,up:1.2,y:.02}],
  spawn:[-22,5],gate:[-26.5,5],npc:[[.8,8.2],[-15,7.6],[-5.2,-13],[14.4,1.2],[23.5,7]],boss:[20,24],finds:[[2.2,2],[5.2,5],[-10,-15.6],[-14.8,-12.2],[-16,14]],
  h(x,z){const o=Math.hypot(x-20,z-23)<6.6?0:Math.max(0,Math.hypot(x*.98,z)-31+rough(x,z)*4);const d=Math.min(poly(x,z,this.C1)-3.9,poly(x,z,this.C2)-2,poly(x,z,this.C3)-2.1);return Math.min(d<0?-1.9:0,o>0?-1.9:0)},
  tint:(x,z,h,n)=>[168+n*20,158+n*18,138+n*16],
  build(S){const D=S.def;S.curb(D.C1,7.8);S.curb(D.C2,4);S.curb(D.C3,4.2);
    // bazylika i dzwonnica
    const b=S.g(-11,-27.5);b.box('plaster','#efe2cb',0,0,0,13,5.2,6);for(let i=-2;i<=2;i++){const w=i?2:2.8;b.box('plain','#7a5236',i*2.55,0,3.02,w*.75,2.3,.08);b.put('plain','#7a5236',P.arch(),i*2.55,2.28,3.02,w*.75,w*.75,.08);b.put('plain','#d9b25a',P.arch(),i*2.55,4.1,3.02,w,w,.14);b.put('plain','#4a78a0',P.arch(),i*2.55,4.1,3.08,w*.75,w*.75,.12);for(const s of[-1,1])b.cyl('plain','#c98d7a',i*2.55+s*w*.52,0,3.15,.26,2.9,{s:8});b.cone('plain','#f3ead8',i*2.55+1.27,5.2,2.6,.4,1.6,6)}
    for(const[x,z,r]of[[0,0,3.6],[-4,0,2.8],[4,0,2.8],[0,-1.6,2.6],[0,1.7,2.4]]){b.cyl('plain','#e6d8bd',x,5.2,z,r*.86,1,{s:14});b.half('plain','#9fb8b5',x,6.2,z,r,r*.62,16);b.cyl('plain','#d9b25a',x,6.2+r*.6,z,.12,1,{s:6});b.orb('plain','#d9b25a',x,7.2+r*.6,z,.3)}S.block(-11,-27.5,13.4,6.6);
    const c=S.g(-19.8,-20);c.box('stone','#b5613f',0,0,0,3.4,13,3.4);for(let i=-1;i<=1;i++)for(const r of[0,Math.PI/2])c.sub(0,0,0,r).box('plain','#a3532f',i*1,0,1.72,.45,12.6,.06);c.box('plain','#f1e8d8',0,13,0,3.9,.4,3.9);c.box('plain','#f1e8d8',0,13.4,0,3.3,2.3,3.3);for(const r of[0,Math.PI/2])for(let i=-1;i<=1;i++){const q=c.sub(0,13.5,0,r).sub(i*.95,0,1.66);q.box('plain','#27303a',0,0,0,.55,1.3,.06);q.put('plain','#27303a',P.arch(),0,1.3,0,.55,.55,.06)}c.box('stone','#b5613f',0,15.7,0,3.1,1.6,3.1);c.put('plain','#5f9a88',P.hip(),0,17.3,0,3.3,4.6,3.3);c.orb('plain','#d9b25a',0,22.1,0,.6);S.block(-19.8,-20,3.7,3.7);
    X.well(S.g(-9,-17.6));S.solid(-9,-17.6,1.1);const l=S.g(-16,-10.6);l.cyl('plain','#cfc4b2',0,0,0,1.3,.4);l.cyl('plain','#c98d7a',0,.4,0,.55,4.6);l.box('plain','#e6d8bd',0,5,0,1,.3,1);l.orb('plain','#b8902f',0,5.7,0,.5,.6,1.2);l.orb('plain','#b8902f',0,6.1,.5,.5);for(const s of[-1,1])l.box('plain','#d9b25a',s*.4,5.9,-.2,.08,.7,.7,0,-.4,s*-.5);S.solid(-16,-10.6,.9);
    const mk=S.g(-15.6,15.4);X.stall(mk,'#5a2d82',['#e8c050','#d8324a','#f6eedd']);S.block(-15.6,15.4,2.8,1.4);
    const cfg=(r)=>({w:4.2+r()*2.6,d:4+r()*1.8,fl:2+(r()*2.2|0),wall:pick(r,['#c9573f','#d98a4e','#e2b066','#b9503f','#dba889','#e8cda2','#a8483a']),trim:'#f4ecdc',shut:pick(r,['#2f5d50','#3b5a48','#6b3a2a']),roof:'hip',rc:'#b8593c',arch:1,wh:1.05,lit:.05,flowers:.35,balc:.22,quoin:r()<.4,awn:r()<.25?'#c3142d':0,lamp:r()<.4});S.houses(cfg,44);S.fill(cfg,26,28);
    for(const[x,z,r]of[[4.2,-1.4,.15],[4.9,14,-.5],[23.4,-31,.5],[-25,-5.2,1.6],[31,14.2,1.5],[-5,24.5,-.9],[12.5,-10.6,.55]])X.gondola(S.B.at(x,-.55,z,r));
    for(const[x,z]of[[3.3,8.2],[3.6,10.2],[4.3,11.6],[12.7,1.5],[12.2,-1],[-2,16.5]])X.pole(S.B.at(x,-.9,z),pick(S.R,['#c3142d','#2a5d84']));
    const v=S.B.at(10.4,-.5,-.6,.05);v.box('plain','#f3ead8',0,0,0,2.5,1.1,6.6);v.box('plain','#23507a',0,.1,0,2.56,.25,6.7);v.box('plain','#27374a',0,1.1,-.5,2.1,.8,4.6);v.box('plain','#f3ead8',0,1.9,-.5,2.4,.18,5);
    for(const[x,z]of[[25,2.4],[24.6,9]]){X.table(S.g(x,z),'#c3142d');S.solid(x,z,1.1)}for(const[x,z]of[[-6,-20.5],[17,21],[23.2,25.6],[-22,8]]){X.bench(S.g(x,z));S.solid(x,z,.7)}
    S.along(9,g=>X.lamp(g));S.scatter(16,.8,(g,r)=>T.tree(g,.7+r()*.3,'#54803c'),{ext:28,road:.9});S.scatter(26,.45,(g,r)=>X.pot(g,pick(r,['#d8324a','#e8628a','#f3b63f'])),{ext:28,road:.2})}
},
firenze:{
  bg:'#5f7f7c',sun:['#ffc27a',1.25,[-.75,.8,.5]],hemi:['#ffe3c4','#7f7a5a',.55],hero:['#ffc27a',0,1],exp:1.02,detail:'grass',pave:'slab',road:[186,170,144],water:['#5f8a68','#a9c48a'],lit:.12,town:27,
  R:[[31,-48],[25,-14],[24,8],[30,48]],
  roads:[[4.8,[0,-13],[0,25]],[4.4,[-26,2],[18.4,2]],[3.6,[-13,2],[-13,20]],[3.8,[0,14],[17,14]],[3.4,[9,-5],[9,2]]],plazas:[[1,-13,6.4],[9,-6,5.4],[34,2,4.4]],bridges:[{a:[18,2],b:[30.6,2],w:5.6,up:.9,y:.02,open:1,c2:'#c9a878'}],
  spawn:[0,21],gate:[0,25],npc:[[4.3,-10.6],[12.2,-3.8],[2.6,17],[-10.6,4.6],[14,11.6]],boss:[34.6,2],finds:[[-3.5,-10.4],[7.4,-5.4],[-6.6,3.8],[-14.8,14],[-19,4.4]],
  h(x,z){const d=poly(x,z,this.R)-4.9;if(d<0)return-1.9;const e=Math.max(0,-x-27,-z-29);return e*.45*fbm(x*.12+3,z*.12,3)*2+(x>36?(x-36)*.25*fbm(x*.2,z*.2,3)*2:0)},
  tint:(x,z,h,n)=>[142+n*46,146+n*34,84+n*26],
  build(S){S.curb(S.def.R,9.8,'#c4b08c');duomo(S.g(-15,-15));S.block(-13,-15,18.5,8.4);S.block(-22,-15,12,14);
    const c=S.g(-4.2,-21.6);const W='#f1e8d8';c.box('plain',W,0,0,0,3.2,15.6,3.2);for(let j=0;j<6;j++){c.box('plain','#cf8f7c',0,j*2.6+.2,0,3.3,.18,3.3);for(const r of[0,Math.PI/2])for(const k of[-1,1]){const q=c.sub(0,j*2.6+.7,0,r).sub(k*.72,0,1.62);q.box('plain','#4f6f5a',0,0,0,1.1,1.6,.05);q.box('plain',j>2?'#2b3340':W,0,.15,.03,.75,1.3,.05)}}c.box('plain',W,0,15.6,0,3.8,.6,3.8);S.block(-4.2,-21.6,3.6,3.6);
    const p=S.g(9,-16);p.box('stone','#c9a878',0,0,0,8.4,7.6,6.4);for(let i=0;i<9;i++)p.box('stone','#c9a878',-3.9+i*.98,7.6,3.3,.6,.8,.4);for(let i=0;i<7;i++)p.box('stone','#c9a878',4.3,7.6,-2.9+i*.98,.4,.8,.6);for(let i=-1;i<=1;i++)for(const y of[2.6,5]){const q=p.sub(i*2.5,y,3.22);q.box('plain','#27374a',0,0,0,.95,1.1,.06);q.put('plain','#27374a',P.arch(),0,1.1,0,.95,.95,.06)}p.box('wood','#5a3420',0,0,3.24,1.6,2.2,.1);const pt=p.sub(1.2,7.6,1.4);pt.box('stone','#c9a878',0,0,0,2.1,6.4,2.1);pt.box('stone','#d4b486',0,6.4,0,2.9,1.4,2.9);pt.box('stone','#c9a878',0,7.8,0,1.6,1.4,1.6);pt.put('tile','#8a5a3a',P.hip(),0,9.2,0,1.9,1.5,1.9);pt.cyl('plain','#f4ecdc',0,4.6,1.06,1.4,.08,{rx:Math.PI/2,s:20});S.block(9,-16,8.6,6.6);
    X.statue(S.g(7.4,-8.2));S.solid(7.4,-8.2,1.05);X.statue(S.g(12.4,-9.4,0,.8));S.solid(12.4,-9.4,.9);
    const s=S.g(-7.8,5.6);s.box('stone','#cfc4b2',0,0,0,1.2,1,1.2);for(let i=-1;i<=1;i++)s.orb('plain','#c3142d',i*.32,1.7-Math.abs(i)*.12,0,.34,1.1-Math.abs(i)*.3,.2);s.box('plain','#c3142d',0,1.35,0,.95,.14,.24);S.solid(-7.8,5.6,.85);
    X.stall(S.g(-16.4,14.6),'#7b2d26',['#8a5a34','#2f5a8a','#7a1f3a']);S.block(-16.4,14.6,2.8,1.4);
    // kramy na moście
    for(let i=0;i<3;i++)for(const k of[-1,1]){const g=S.B.at(21.4+i*2.9,.75+(i===1?.35:0),2+k*3.5);house(g,{w:2.7,d:1.7,fl:1,wall:pick(S.R,['#e2b066','#d98a4e','#e8cda2']),trim:'#f4ecdc',shut:'#3b5a48',roof:'gable',rc:'#b8593c',over:.15,rh:.6,lit:.2,flowers:.5,front:'z'});S.block(21.4+i*2.9,2+k*3.4,2.7,1.5)}
    const cfg=(r)=>({w:4.8+r()*2.6,d:4.4+r()*1.8,fl:2+(r()*1.9|0),wall:pick(r,['#e6c58c','#dcae6e','#e9d3a8','#d9b98a','#cf9d68']),trim:'#cdbda0',shut:pick(r,['#3b5a48','#4a6a4a','#5a4636']),roof:'hip',rc:'#b5523a',over:.75,lit:.12,flowers:.3,band:1,arch:r()<.4,awn:r()<.25?'#4a6a3a':0,sign:r()<.25?'#7b2d26':0,ivy:r()<.2});S.houses(cfg,36);S.fill(cfg,9,25);
    for(const[x,z]of[[4,20],[-4,10],[4.2,8],[12,17.6]]){X.table(S.g(x,z),x>0?'#c3142d':'#3b5a48');S.solid(x,z,1.1)}for(const[x,z]of[[-18,6],[-18.4,-3.8],[-22,6]]){T.cypress(S.g(x,z),1);S.solid(x,z,.5)}
    S.along(9,g=>X.lamp(g));X.boat(S.B.at(24.6,-.6,14,.2),'#7b2d26');X.boat(S.B.at(26.5,-.6,-18,.3),'#2f5d50');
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
    const t=S.B.at(23,3.7,-14.6);t.cyl('rock','#b7a88c',0,-1.4,0,4.6,7.6,{s:16,t:.92});t.cyl('stone','#cfc0a2',0,6,0,4.7,.5,{s:16});for(let i=0;i<10;i++)t.box('stone','#cfc0a2',Math.cos(i*.628)*2.1,6.5,Math.sin(i*.628)*2.1,.6,.7,.5,-i*.628);t.box('plain','#27303a',1.9,3,1.1,.5,.9,.4,-.5);t.cyl('plain','#6b4226',0,6.5,0,.1,3,{s:5});t.box('plain','#f6f1e6',.65,8.4,0,1.2,.8,.05);t.box('plain','#c3142d',.65,8.6,.02,1.2,.22,.05);S.solid(23,-14.6,2.9);
    church(S.g(13.6,4),{w:4.6,l:6,h:4.4,wall:'#e9c48e',trim:'#cfc0a2',rc:'#8f8f94'});S.block(13.6,4,5,6.6);const q=S.g(14.8,-1);q.cyl('stone','#d9b98a',0,0,0,2.4,7.5,{s:8});q.cyl('plain','#cfc0a2',0,7.5,0,2.8,.3,{s:8});q.cyl('stone','#d9b98a',0,7.8,0,1.9,1.8,{s:8});q.half('tile','#b8593c',0,9.6,0,2.2,1.5,10);S.solid(14.8,-1,1.5);
    const cfg=(r)=>({w:3.3+r()*1.2,d:3.4+r()*1.1,fl:3+(r()*2.3|0),fh:2.15,wall:pick(r,['#e8735a','#f0a04b','#f4c95d','#e88f9a','#7fb7c4','#f3d9b1','#d8574a','#9ec08a']),trim:'#fbf3e2',shut:pick(r,['#2f6b4f','#2f6b4f','#33607a']),roof:'gable',rc:'#b8593c',over:.25,lit:0,flowers:.35,balc:.25});S.houses(cfg,46);S.fill(cfg,8,21);
    for(const[x,z,r,c]of[[14.5,18.4,.6,'#2a5d84'],[17.5,16,.9,'#c3142d'],[19.6,18.6,.4,'#f0c33c'],[13,22.6,1.2,'#2f6b4f'],[25,10,.3,'#f6eedd'],[4,26,1.4,'#c3142d'],[28,18,.9,'#2a5d84']])X.boat(S.B.at(x,-.5,z,r),c);
    X.boat(S.g(3.2,12.2,.5),'#2a5d84');S.solid(3.2,12.2,1.3);X.boat(S.g(12.4,8.4,-.4),'#f0a04b');S.solid(12.4,8.4,1.3);
    X.stall(S.g(12.2,-3.6),'#f0c33c',['#f4d23c','#e8a13a','#f4e06a']);S.block(12.2,-3.6,2.8,1.4);T.tree(S.g(1.8,-3.6),.9,'#4d7a3a','#f4d23c');S.solid(1.8,-3.6,.4);
    for(let i=0;i<4;i++)X.pot(S.g(-12.8+i*.7,.4),'#5f9a45');S.solid(-11.8,.4,.8);const w=S.g(-21,-11);w.box('wood','#8a5a34',0,0,0,.16,2.2,.16);w.box('wood','#caa877',.4,1.6,0,1.3,.35,.08);w.box('wood','#caa877',-.2,1.1,0,1.2,.35,.08);S.solid(-21,-11,.3);
    for(const[x,z]of[[5,8.6],[8.6,7.4],[11.2,11.4]]){X.table(S.g(x,z),pick(S.R,['#f0c33c','#c3142d','#2a5d84']));S.solid(x,z,1.1)}
    for(const[x,z,l]of[[-9,1,5],[-9,9,5]])X.laundry(S.B.at(x,1.6,z),4.6,4.4);S.along(10,g=>X.lamp(g));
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
    const t=S.g(20.5,-20);t.box('stone','#d3c3a4',0,0,0,8.4,1,5.6);t.box('stone','#d3c3a4',0,0,3.1,4.4,.55,1.2);for(let i=0;i<6;i++)X.column(t.sub(-3.6+i*1.44,1,2.2),4);for(let i=0;i<3;i++)X.column(t.sub(3.6,1,-2+i*1.4),4);t.box('stone','#e0d2b5',0,5.4,2.2,8.6,.8,1.1);t.put('stone','#e0d2b5',P.gable(),0,6.2,2.2,8.8,1.6,1.1);t.box('stone','#e0d2b5',3.6,5.4,0,1.1,.8,5);t.box('stone','#c8b796',-.6,1,-1.4,6,4,2.4);S.block(20.5,-20,8.8,6.6);
    [[11.2,-18.4,3],[13.4,-19.6,1.6],[22.4,-10.6,2.4],[12.2,-15.6,.9]].forEach(([x,z,h],i)=>{X.column(S.g(x,z),h,1);S.solid(x,z,.6)});for(const[x,z,r]of[[19.6,-10.8,.5],[14.2,-10.6,2]]){S.g(x,z,r).cyl('plain','#e2d6bf',0,.35,0,.62,2,{rz:Math.PI/2,s:14});S.solid(x,z,.8)}
    const n=S.g(-13.6,4);n.cyl('plain','#3b4038',0,0,0,.42,1.05,{s:10});n.half('plain','#3b4038',0,1.05,0,.44,.2);n.cyl('plain','#6a6f66',0,.75,.3,.08,.35,{s:6,rx:1.9});n.cyl('water','#8fd0dc',0,.05,.4,.05,.65,{s:5});n.cyl('stone','#a89c8a',0,0,.45,.6,.08);S.solid(-13.6,4,.4);
    X.cat(S.g(12.4,-11.8,.8),'#c98b4a');X.cat(S.g(13.2,-12,2.4),'#4a4a4a');X.cat(S.g(12.9,-16.8,4),'#efe9dd');
    const d=S.g(-20,-1+.0);
    const cfg=(r)=>({w:5+r()*2.6,d:4.6+r()*1.8,fl:2+(r()*2.1|0),wall:pick(r,['#d9925a','#cf7a4e','#e2ab6e','#c9683f','#e8c498','#b95a3c']),trim:'#ecdcc0',shut:pick(r,['#4a5a48','#6b4a34','#5a6a5a']),roof:r()<.3?'flat':'hip',rc:'#a84f36',over:.5,lit:.3,flowers:.3,band:1,balc:.2,ivy:r()<.35,awn:r()<.3?'#8c2f39':0,sign:r()<.2?'#c3142d':0,lamp:r()<.5});S.houses(cfg,40);S.fill(cfg,8,26);
    for(const[x,z]of[[-6.8,17.6],[-3.4,12.4],[2.4,12.2],[9.8,17.8]]){X.table(S.g(x,z),'#c3142d');S.solid(x,z,1.1)}X.scooter(S.g(9.6,3,.4),'#8fb8b0');S.solid(9.6,3,.7);X.scooter(S.g(-13,2.9,1.6),'#c3142d');S.solid(-13,2.9,.7);
    for(const[x,z]of[[-22.4,3.6],[-3,-3.8],[24.6,-6],[9.6,-22]]){T.umbrella(S.g(x,z),1.05);S.solid(x,z,.45)}S.along(9,g=>X.lamp(g));
    S.scatter(40,1.4,(g,r)=>T.umbrella(g,.85+r()*.4),{road:1.6});S.scatter(22,.7,(g,r)=>T.cypress(g,.7+r()*.4),{road:1});S.scatter(24,1,(g,r)=>T.bush(g,1,'#5f7a3c',r()<.4?'#e8628a':0),{road:.6})}
},
napoli:{
  bg:'#2a6f98',sun:['#ffe9bf',1.25,[-.5,1,.55]],hemi:['#cfe6ff','#8f8068',.6],hero:['#fff',0,1],exp:1.02,detail:'grass',pave:'cobble',road:[122,114,116],water:['#1f6f9e','#79c8d8'],lit:.08,foam:1,town:27,
  roads:[[4,[-26,2],[16,2]],[3.6,[-20,-11],[16,-11]],[3.6,[-20,14],[16,14]],[3.6,[-14,-20],[-14,20]],[3.8,[-1,-11],[-1,24]],[5.4,[17,-24],[17,25]]],plazas:[[-1,2,5.8],[-15,-19,5],[17,2,5]],bridges:[{a:[19,2],b:[31,2],w:3,up:0,y:.12,wood:1,rail:1}],
  spawn:[-1,21],gate:[-1,24.5],npc:[[-11.6,-8.4],[11,4.4],[-4.6,-.6],[-3.4,11.6],[13.4,-8.8]],boss:[-15,-20.4],finds:[[-19,-15.4],[1.6,12.2],[-3.6,4.6],[-11.6,12],[1.4,-8.4]],
  h(x,z){const c=x-21.5+Math.sin(z*.2)*1.2;if(c>0)return Math.max(-2.2,-c*2.4);const e=Math.max(0,-x-26,-z-26);return cone(x,z,-39,-39,25,24)+e*.25*fbm(x*.15,z*.15,3)*2+(z>29?(z-29)*.1:0)},
  tint:(x,z,h,n)=>h>13?[96+n*30,70+n*20,66+n*20]:h>6?[106+n*34,92+n*26,78+n*22]:x>18?[190+n*20,170+n*18,140+n*16]:[128+n*46,132+n*34,76+n*26],
  build(S){S.crater=new THREE.Vector3(-39,21,-39);
    const c=S.g(9,-20.5);const st='#c9a26e';c.box('stone',st,0,0,0,9,6,7);for(const[x,z]of[[-4.5,-3.5],[4.5,-3.5],[-4.5,3.5],[4.5,3.5]]){c.cyl('stone','#b38d5c',x,0,z,3.4,8.4,{s:14,t:.95});c.cyl('stone',st,x,8.4,z,3.8,.7,{s:14});for(let i=0;i<8;i++)c.box('stone',st,x+Math.cos(i*.785)*1.7,9.1,z+Math.sin(i*.785)*1.7,.6,.6,.4,-i*.785)}c.box('plain','#f1e8d8',0,0,3.55,2.6,5.6,.3);c.box('wood','#5a3420',0,0,3.72,1.5,2.2,.1);c.put('wood','#5a3420',P.arch(),0,2.18,3.72,1.5,1.5,.1);for(let i=0;i<9;i++)c.box('stone',st,-4+i,6,3.4,.6,.6,.4);S.block(9,-20.5,12,10);
    X.stall(S.g(4.4,11.4),'#2f6b4f',['#c43d2f','#f6eedd','#4d7a3a']);S.block(4.4,11.4,2.8,1.4);X.table(S.g(-5.6,5.4),'#c3142d');S.solid(-5.6,5.4,1.1);X.table(S.g(-7.8,-.6),'#c3142d');S.solid(-7.8,-.6,1.1);
    const p=S.g(-9.4,11);p.box('wood','#8a5a34',0,0,0,2,.9,1.2);p.box('rock','#a88a6a',0,.9,-.2,1.7,.9,.7);p.box('wood','#6b4226',0,.9,.2,.9,.7,.6);p.put('wood','#8a5a34',P.gable(),0,1.6,.2,1.1,.35,.8);for(let i=0;i<5;i++){p.cone('plain',['#2a5d84','#c3142d','#d9b25a'][i%3],-.7+i*.35,.9,.5,.14,.28,6);p.orb('plain','#e6b48c',-.7+i*.35,1.22,.5,.1)}p.put('glow','#ffe27a',P.cone(4),0,2.2,.3,.2,.35,.1);S.block(-9.4,11,2.1,1.3);
    const k=S.g(3.6,-8.4);k.box('stone','#cfc4b2',0,0,0,.9,.9,.9);for(let i=0;i<7;i++)k.orb('plain','#c3142d',Math.sin(i*.45)*.22,1.1+i*.2,0,.5-i*.055,.36,.5-i*.055);k.cyl('plain','#d9b25a',0,.9,0,.55,.18);S.solid(3.6,-8.4,.6);
    X.scooter(S.g(12.6,5.6,.9),'#e0632e');S.solid(12.6,5.6,.7);X.scooter(S.g(-17,4.8,.2),'#7fb7c4');S.solid(-17,4.8,.7);X.scooter(S.g(2.6,16.8,1.7),'#f0c33c');S.solid(2.6,16.8,.7);
    const cfg=(r)=>({w:4+r()*2,d:4+r()*1.6,fl:3+(r()*2.2|0),fh:2.2,wall:pick(r,['#e6a04e','#d9694a','#f0c878','#c9574a','#e8b9a0','#d98a5a','#8fb3b8','#f0dcb4']),trim:'#f4ecdc',shut:pick(r,['#3b5a48','#5a6a5a','#7a4a34']),roof:r()<.65?'flat':'hip',rc:'#a84f36',over:.2,lit:.08,flowers:.4,balc:.55,awn:r()<.35?pick(r,['#c3142d','#2f6b4f','#23507a']):0,sign:r()<.25?'#c3142d':0});S.houses(cfg,50);S.fill(cfg,14,25);
    for(const[x,z,r,l]of[[-14,-4,0,4.4],[-14,8,0,4.4],[-1,8,0,4.6],[-1,-5,0,4.6],[-8,-11,Math.PI/2,4.4],[-8,14,Math.PI/2,4.4],[-20,2,Math.PI/2,4.8],[6,14,Math.PI/2,4.4]])X.laundry(S.B.at(x,.4,z,r),l,4.6);
    for(const[x,z,r,c]of[[25,-5,.4,'#2a5d84'],[28,6,.2,'#c3142d'],[24.5,8,.1,'#f6eedd'],[26,-14,.5,'#2f6b4f'],[25,18,.2,'#f0c33c']])X.boat(S.B.at(x,-.5,z,r),c,3.6);
    for(let z=-22;z<24;z+=3.2)if(Math.abs(z-2)>4){S.g(20.1,z).box('stone','#d6cbb8',0,0,0,.45,.8,2.9);S.block(20.1,z,.5,3)}else 0;
    S.along(9,g=>X.lamp(g));for(let z=-20;z<24;z+=7)if(Math.abs(z-1)>5){T.umbrella(S.g(15.2,z),.62);S.solid(15.2,z,.35)}
    S.scatter(50,1.2,(g,r)=>T.umbrella(g,.8+r()*.4),{max:7,road:1.5});S.scatter(40,.9,(g,r)=>T.bush(g,1,'#6a7f3c',r()<.4?'#e8a13a':0),{max:8,road:.8});S.scatter(40,.8,(g,r)=>T.rock(g,.8+r()*1.4,'#6f5b58'),{min:3,max:20,ext:46})}
},
alberobello:{
  bg:'#8a6238',sun:['#fff6e0',1.35,[-.45,1,.5]],hemi:['#e6f2ff','#b08a62',.62],hero:['#fff',0,1],exp:1,detail:'grass',pave:'slab',road:[222,212,192],lit:0,
  roads:[[4,[-26,4],[26,4]],[3.6,[-6,4],[-6,-20]],[3.6,[8,4],[8,24]],[3.2,[8,16],[23,16]],[3.2,[-21,-12],[-6,-12]],[3,[-14,4],[-14,18]],[3,[18,4],[18,-8]]],plazas:[[-6,-15,5],[8,4,5.2],[22,17,4.6],[18,-8,3]],bridges:[],
  spawn:[8,21],gate:[8,24.5],npc:[[-11.6,-9.8],[18.6,-6.4],[4.4,6.4],[-13.4,1.6],[10.6,13.2]],boss:[23,17.6],finds:[[-6,-8],[14.8,-5.4],[5.4,1.2],[-18.8,6.6],[-3.4,-16.2]],
  h:(x,z)=>{const e=Math.max(0,-x-29,-z-29,x-32,z-32);return e*.22*fbm(x*.14,z*.14,3)*2},tint:(x,z,h,n)=>n>.12?[134+n*40,140+n*30,74]:[172+n*50,108+n*40,68+n*30],
  build(S){church(S.g(-6,-24),{w:7,l:6,h:6,wall:'#f3ead8',trim:'#d9ccb4',rc:'#c7b79c'});S.block(-6,-24,7.4,6.6);for(const x of[-10.6,-1.4]){tower(S.g(x,-22.4),2.2,9.4,'#f3ead8',{mat:'plaster',trim:'#d9ccb4',top:'flat'});S.block(x,-22.4,2.5,2.5)}
    X.stall(S.g(6.2,-.6),'#c26a3a',['#f0dcae','#f0dcae','#4d7a3a']);S.block(6.2,-.6,2.8,1.4);X.table(S.g(11.4,1.6),'#c26a3a');S.solid(11.4,1.6,1.1);
    X.wall(S.g(-20,8.4),6);S.block(-20,8.4,6,.6);X.wall(S.g(-22,-.2),5);S.block(-22,-.2,5,.6);
    const p=S.g(-1.8,-17.4);p.cyl('stone','#d9ccb4',0,0,0,.8,1);for(let i=0;i<7;i++)p.orb('plain','#2f8f9a',Math.cos(i*.9)*.2,1.35+(i%2)*.1,Math.sin(i*.9)*.2,.36,.75,.36);p.orb('plain','#f0c33c',0,1.75,0,.42,.7);S.solid(-1.8,-17.4,.6);
    T.olive(S.g(14.2,-7.4),1.7);S.solid(14.2,-7.4,.9);
    const cfg=(r)=>r()<.8?{w:3.9,d:3.9,fl:1,make:(g)=>trullo(g,1+r()*.12)}:{w:4.6,d:4.2,fl:1+(r()<.4),wall:'#fbf8f0',trim:'#e6dfd0',shut:pick(r,['#3f6f8a','#5f7f4a']),roof:'flat',rc:'#c7b79c',lit:0,flowers:.6};
    S.houses(cfg,60);S.along(10,g=>X.lamp(g));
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
  build(S){S.crater=new THREE.Vector3(-44,21.5,-16);teatro(S.g(-13,-14.6,.785),9.5);for(let i=0;i<13;i++){const a=Math.PI*.82+i/12*Math.PI*.86;S.solid(-13+Math.cos(a)*6.6,-14.6+Math.sin(a)*6.6,1.9)}
    church(S.g(10,-18.6),{w:7,l:8,h:6.6,wall:'#e6c58c',trim:'#f1e1bd',rc:'#a8593c',lit:1});S.block(10,-18.6,7.4,8.8);tower(S.g(15.6,-17),2.9,11.4,'#e6c58c',{mat:'plaster',trim:'#f1e1bd',top:'flat',bands:1});const q=S.g(15.6,-17);q.half('tile','#4f9a8a',0,12.1,0,2.7,1.9,12);S.block(15.6,-17,3.2,3.2);
    X.fountain(S.g(9.6,-9.4),.7);S.solid(9.6,-9.4,2);
    for(let i=0;i<12;i++){const a=-.55+i*.24;const x=1+Math.cos(a)*6.7,z=16+Math.sin(a)*6.7;S.g(x,z,-a+Math.PI/2).box('stone','#e6d6b6',0,0,0,1.65,.85,.35);S.solid(x,z,.6)}
    for(const[x,z]of[[3.8,-10.4],[13.6,-11.6]]){const g=S.g(x,z);g.box('stone','#e6d6b6',0,0,0,.7,1,.7);g.orb('plain','#f1e8d8',0,1.4,0,.6,.75);g.orb('plain','#2f5a8a',0,1.75,0,.62,.3);for(let i=0;i<6;i++)g.ball('leaf','#4d7a3a',Math.cos(i)*.2,2+i%2*.15,Math.sin(i)*.2,.4,.4,.4);S.solid(x,z,.55)}
    X.stall(S.g(4.8,7),'#f0c33c',['#f4d23c','#f6eedd','#c43d2f']);S.block(4.8,7,2.8,1.4);T.cactus(S.g(-5.2,20),1.6);S.solid(-5.2,20,.8);X.boat(S.g(20.4,6.6,.7),'#2b6a7c');S.solid(20.4,6.6,1.2);
    const cfg=(r)=>({w:4.4+r()*2.4,d:4.2+r()*1.6,fl:2+(r()*1.6|0),wall:pick(r,['#e9c48e','#dca26a','#f0d9b0','#d98a6a','#e8b4a0']),trim:'#f6ead0',shut:pick(r,['#3f6f6a','#5a4636','#2f5a8a']),roof:r()<.45?'flat':'hip',rc:'#a8593c',over:.35,lit:.55,flowers:.6,balc:.55,arch:r()<.4,ivy:r()<.35,lamp:r()<.6,awn:r()<.2?'#c3142d':0});S.houses(cfg,40);S.fill(cfg,8,22);
    for(const[x,z]of[[-1.8,14.4],[4.6,18.8]]){X.table(S.g(x,z),'#c3142d');S.solid(x,z,1.1)}S.along(8,g=>X.lamp(g));for(const[x,z,r]of[[24,16,.5],[19,22,.8],[28,9,.2]])X.boat(S.B.at(x,-.5,z,r),'#2b6a7c');
    S.scatter(36,.9,(g,r)=>T.tree(g,.85,'#4d7a3a',r()<.5?'#f4d23c':'#f0882c'),{max:6,road:1.1});S.scatter(40,.7,(g,r)=>T.cactus(g,1+r()*.6),{max:9,road:.9});S.scatter(24,.6,(g,r)=>T.cypress(g,.7+r()*.4),{max:7,road:1});S.scatter(34,.8,(g,r)=>T.rock(g,.8+r()*1.3,'#5f5560'),{min:2,max:18,ext:46});S.scatter(20,.9,(g,r)=>T.bush(g,1.1,'#5f7f3c','#d86ab0'),{max:3,road:.6})}
},
};
window.MIASTA={M,Site,bridgeMesh,poly};
}
