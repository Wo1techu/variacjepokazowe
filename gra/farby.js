// Farby: ręcznie malowane tekstury, liście i trawa z wycinanek, filtr obrazu i ramy okien.
{
const {TEX,canvas,rng,hash,fbm,clamp,lerp,make,grain,Batch,Pen,P}=SWIAT,PI=Math.PI,gray=v=>`rgb(${v|0},${v|0},${v|0})`;
const px=(g,n,f)=>{const d=g.createImageData(n,n),o=[0,0,0];for(let y=0;y<n;y++)for(let x=0;x<n;x++){f(x,y,o);const i=(y*n+x)*4;d.data[i]=o[0];d.data[i+1]=o[1];d.data[i+2]=o[2];d.data[i+3]=255}g.putImageData(d,0,0)};
// Nieregularne kamienie: komórki na rozchwianej siatce, każda z własnym światłem, rysami i mchem w spoinie
const stones=(g,n,cols,rows,o)=>{const cw=n/cols,ch=n/rows,pts=[];for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const s=o.seed||0;pts.push([(i+.5+(o.brick&&j%2?.5:0)+(hash(i+s,j)-.5)*o.jx)*cw,(j+.5+(hash(j,i+s+50)-.5)*o.jy)*ch,hash(i+7+s,j+3),hash(i+s,j+91)])}
  px(g,n,(x,y,c)=>{const wx=x+(fbm(x/n*24,y/n*24,2,24)-.5)*o.warp,wy=y+(fbm(x/n*24+9,y/n*24+5,2,24)-.5)*o.warp,I=Math.floor(wx/cw),J=Math.floor(wy/ch);let a=1e9,b=1e9,p=null,dx=0,dy=0;
    for(let j=J-2;j<=J+2;j++)for(let i=I-2;i<=I+2;i++){const q=pts[((j%rows)+rows)%rows*cols+((i%cols)+cols)%cols],X=(wx-q[0]-Math.floor(i/cols)*n)/cw,Y=(wy-q[1]-Math.floor(j/rows)*n)/ch;const ax=Math.abs(X),ay=Math.abs(Y),d=o.sq?Math.pow(ax**4+ay**4,.25):Math.hypot(X,Y);if(d<a){b=a;a=d;p=q;dx=X;dy=Y}else if(d<b)b=d}
    const e=b-a,m=clamp((e-o.gap)/o.soft,0,1),f=fbm(x/n*32,y/n*32,3,32)-.5,f2=fbm(x/n*8+3,y/n*8,3,8)-.5,sp=hash(x,y)-.5;let v=lerp(o.lo,o.hi,p[2])+(-(dx+dy))*o.bev+f*o.rough+f2*30+sp*16;const rim=clamp(1-(e-o.gap)/(o.soft*2.6),0,1)*(dx+dy<0?26:-30);v=(v+rim)*m+o.dark*(1-m)*(1+f);
    const w=(p[3]-.5)*o.hue,mo=clamp((fbm(x/n*6+20,y/n*6,4,6)-.56)*5+(1-m)*.35,0,1)*o.moss;c[0]=lerp(v*(1+w),v*.72,mo);c[1]=lerp(v,v*.86,mo);c[2]=lerp(v*(1-w),v*.46,mo)})};
const old=SWIAT.textures;
SWIAT.textures=()=>{if(TEX.spray)return;old();
  make('cobble',512,(g,n)=>stones(g,n,13,13,{jx:.8,jy:.8,warp:7,gap:.07,soft:.16,lo:120,hi:212,bev:62,rough:70,dark:44,hue:.12,moss:.5}));
  make('slab',512,(g,n)=>stones(g,n,5,5,{sq:1,brick:0,jx:.07,jy:.07,warp:5,gap:.02,soft:.05,lo:150,hi:212,bev:22,rough:78,dark:84,hue:.09,moss:.38,seed:5}));
  make('rubble',512,(g,n)=>stones(g,n,7,10,{sq:1,brick:1,jx:.42,jy:.26,warp:9,gap:.045,soft:.13,lo:136,hi:228,bev:46,rough:86,dark:40,hue:.12,moss:.42,seed:11}));
  make('stone',256,(g,n)=>stones(g,n,4,8,{sq:1,brick:1,jx:.2,jy:.06,warp:3,gap:.04,soft:.1,lo:160,hi:224,bev:34,rough:66,dark:70,hue:.06,moss:.16,seed:3}));
  // skała w pionowych żebrach, jak naciek jaskiniowy
  make('rock',256,(g,n)=>px(g,n,(x,y,c)=>{const w=fbm(x/n*4,y/n*4,3,4)*3,r=Math.abs(Math.sin((x/n*9+w)*PI)),f=fbm(x/n*24,y/n*8,4,8)-.5,v=92+r**.6*92+f*130+(hash(x,y)-.5)*22;c[0]=v*1.03;c[1]=v;c[2]=v*.93}));
  make('dirt',512,(g,n,R)=>{px(g,n,(x,y,c)=>{const f=fbm(x/n*9,y/n*9,5,9)-.5,q=fbm(x/n*60,y/n*60,2,60)-.5,v=158+f*110+q*88+(hash(x,y)-.5)*46;c[0]=v*1.06;c[1]=v;c[2]=v*.86});for(let i=0;i<520;i++){const x=R()*n,y=R()*n,r=1+R()*R()*5,v=110+R()*120;g.fillStyle='rgba(20,14,10,.5)';g.beginPath();g.ellipse(x+1.2,y+1.6,r*1.15,r*.8,R()*3,0,7);g.fill();g.fillStyle=`rgb(${v|0},${v*.96|0},${v*.86|0})`;g.beginPath();g.ellipse(x,y,r,r*.7,R()*3,0,7);g.fill();g.fillStyle='rgba(255,250,230,.35)';g.beginPath();g.ellipse(x-r*.3,y-r*.25,r*.4,r*.25,0,0,7);g.fill()}});
  make('grass',512,(g,n,R)=>{px(g,n,(x,y,c)=>{const v=96+(fbm(x/n*10,y/n*10,4,10)-.5)*90;c[0]=v*.92;c[1]=v;c[2]=v*.7});
    for(let i=0;i<15000;i++){const t=i/15000,x=R()*n,y=R()*n,l=5+R()*11,k=(R()-.5)*9,v=70+t*120+R()*60,h=R();g.strokeStyle=`rgba(${v*(h<.2?1.16:.9)|0},${v|0},${v*(h>.8?.8:.52)|0},.8)`;g.lineWidth=.8+R()*1.1;for(const a of[0,-n])for(const b of[0,n]){if(a&&x<n-12||b&&y>12)continue;g.beginPath();g.moveTo(x+a,y+b);g.quadraticCurveTo(x+a+k*.2,y+b-l*.6,x+a+k,y+b-l);g.stroke()}}});
  make('wood',512,(g,n,R)=>{const c=6,w=n/c;for(let i=0;i<c;i++){const x0=i*w,b=150+R()*62,sd=R()*50;for(let y=0;y<n;y+=1)for(let q=0;q<w;q+=1.5){const v=b+(fbm((q+sd*9)/5,y/90+sd,3)-.5)*120+(hash(q*2|0,y)-.5)*12;g.fillStyle=`rgb(${v|0},${v*.97|0},${v*.92|0})`;g.fillRect(x0+q,y,1.6,1)}
      for(let k=0;k<3;k++){const kx=x0+w*(.25+R()*.5),ky=R()*n,r=3+R()*5;for(let e=4;e>0;e--){g.strokeStyle=`rgba(30,18,8,${.16+.1*(4-e)})`;g.lineWidth=1.6;g.beginPath();g.ellipse(kx,ky,r*e*.45,r*e,0,0,7);g.stroke()}g.fillStyle='rgba(24,14,8,.75)';g.beginPath();g.ellipse(kx,ky,r*.4,r*.7,0,0,7);g.fill()}
      g.fillStyle='rgba(8,4,2,.8)';g.fillRect(x0,0,3,n);g.fillStyle='rgba(255,240,210,.2)';g.fillRect(x0+3,0,1.6,n)}});
  make('snow',512,(g,n)=>px(g,n,(x,y,c)=>{const f=fbm(x/n*5,y/n*5,5,5)-.5,q=fbm(x/n*30,y/n*12,3,30)-.5,v=206+f*96+q*52+(hash(x,y)>.985?40:0)+(hash(x,y)-.5)*10;c[0]=v*.96;c[1]=v*.985;c[2]=v*1.04}));
  make('plaster',512,(g,n,R)=>{px(g,n,(x,y,c)=>{const f=fbm(x/n*5,y/n*5,5,5)-.5,q=fbm(x/n*40,y/n*40,2,40)-.5,v=208+f*104+q*36+(hash(x,y)-.5)*12;c[0]=v;c[1]=v*.985;c[2]=v*.95});g.lineWidth=1.3;for(let i=0;i<16;i++){let x=R()*n,y=R()*n;g.strokeStyle='rgba(60,48,38,.5)';g.beginPath();g.moveTo(x,y);for(let k=0;k<7;k++)g.lineTo(x+=(R()-.5)*30,y+=R()*20);g.stroke()}});
  make('cloth',256,(g,n)=>{px(g,n,(x,y,c)=>{const w=fbm(x/n*3,y/n*3,2,3)*1.4,f=Math.sin((x/n*8+w)*2*PI)*.5+Math.sin((x/n*13+w*1.7)*2*PI)*.28,v=196+f*34+(fbm(x/n*14,y/n*14,3,14)-.5)*44+((x+y)%4<2?5:-6)+(hash(x,y)-.5)*12;c[0]=c[1]=c[2]=v})});
  make('plain',256,(g,n)=>px(g,n,(x,y,c)=>{const v=220+(fbm(x/n*7,y/n*7,5,7)-.5)*74+(hash(x,y)-.5)*16;c[0]=v;c[1]=v*.985;c[2]=v*.97}));
  make('tile',512,(g,n,R)=>{const c=10,w=n/c,r=10,h=n/r;g.fillStyle='#1c120e';g.fillRect(0,0,n,n);for(let j=0;j<r;j++)for(let i=0;i<c;i++){const v=140+R()*95,x=i*w+(R()-.5)*3,y=j*h+(R()-.5)*5,hu=R(),q=g.createLinearGradient(x,0,x+w,0),K=k=>`rgb(${v*k|0},${v*k*(hu<.2?.84:hu>.85?1.08:.97)|0},${v*k*(hu>.85?1.1:.92)|0})`;q.addColorStop(0,K(.3));q.addColorStop(.22,K(.85));q.addColorStop(.42,K(1.12));q.addColorStop(.78,K(.74));q.addColorStop(1,K(.26));g.fillStyle=q;g.beginPath();g.moveTo(x,y-3);g.lineTo(x+w,y-3);g.lineTo(x+w,y+h-6);g.quadraticCurveTo(x+w/2,y+h+5,x,y+h-6);g.fill();const s=g.createLinearGradient(0,y-3,0,y+h*.45);s.addColorStop(0,'rgba(0,0,0,.72)');s.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=s;g.fillRect(x,y-3,w,h*.5)}grain(g,n,56,18)});
  // dywany: wić roślinna w dwóch kolorach
  const rug=(k,a,b,c)=>make(k,512,(g,n,R)=>{g.fillStyle=a;g.fillRect(0,0,n,n);g.lineCap='round';const arm=(x,y,r,s,A)=>{for(const[w,col]of[[13,'#0006'],[8,b],[3,c]]){g.strokeStyle=col;g.lineWidth=w;g.beginPath();for(let i=0;i<=40;i++){const t=i/40,q=A+s*t*8.4,d=r*(1-t*.84);g[i?'lineTo':'moveTo'](x+Math.cos(q)*d,y+Math.sin(q)*d)}g.stroke()}for(let i=0;i<4;i++){const q=A+s*(1+i*1.25),d=r*(1.2-i*.12);g.fillStyle=i%2?c:b;g.beginPath();g.ellipse(x+Math.cos(q)*d,y+Math.sin(q)*d,11,5,q+1,0,7);g.fill()}};
    for(let j=0;j<2;j++)for(let i=0;i<2;i++){const x=i*256+128,y=j*256+128;for(let q=0;q<4;q++){const A=q*PI/2;arm(x+Math.cos(A+.785)*88,y+Math.sin(A+.785)*88,52,q%2?1:-1,A)}g.fillStyle=b;for(let q=0;q<8;q++){g.save();g.translate(x,y);g.rotate(q*PI/4);g.beginPath();g.ellipse(20,0,16,6,0,0,7);g.fill();g.restore()}g.fillStyle=c;g.beginPath();g.arc(x,y,8,0,7);g.fill()}
    for(let i=0;i<n;i+=3){g.fillStyle='rgba(0,0,0,.16)';g.fillRect(0,i,n,1);g.fillRect(i,0,1,n)}grain(g,n,44,20)});
  rug('rug','#5a1418','#b98a4a','#ecd193');rug('rug2','#182a4a','#8f9a6a','#e6d8a8');
  // wycinanki: liście, kwiaty, igły, trawa
  const c=canvas(1024),g=c.getContext('2d'),R=rng(4242),S=256;const cell=(i,f)=>{g.save();g.beginPath();g.rect(i%4*S,(i>>2)*S,S,S);g.clip();g.translate(i%4*S+S/2,(i>>2)*S+S/2);f();g.restore()};
  const leaf=(x,y,l,w,a,v,t=1)=>{g.save();g.translate(x,y);g.rotate(a);const d=(k,q)=>`rgb(${Math.min(255,v*k*t)|0},${Math.min(255,v*k)|0},${Math.min(255,v*k*(q||.82))|0})`;g.fillStyle=d(.28);g.beginPath();g.moveTo(-1.500,0);g.quadraticCurveTo(l*.4,-w-2,l+2.5,0);g.quadraticCurveTo(l*.4,w+2,-1.5,0);g.fill();const q=g.createLinearGradient(0,-w,0,w);q.addColorStop(0,d(1.12));q.addColorStop(.5,d(.92));q.addColorStop(.52,d(.68));q.addColorStop(1,d(.55));g.fillStyle=q;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*.4,-w,l,0);g.quadraticCurveTo(l*.4,w,0,0);g.fill();g.restore()};
  const bunch=(n,l,w,rad)=>{for(let i=0;i<n;i++){const t=i/n,a=R()*6.283,r=Math.sqrt(R())*rad*(1-t*.25);leaf(Math.cos(a)*r-Math.cos(a)*l*.3,Math.sin(a)*r-Math.sin(a)*l*.3,l*(.75+R()*.5),w*(.8+R()*.4),a+(R()-.5)*1.8,96+t*140+R()*24,.86+R()*.22)}};
  cell(0,()=>bunch(95,40,12,88));cell(1,()=>bunch(120,32,11,90));cell(2,()=>bunch(190,22,7,96));
  cell(3,()=>{bunch(18,24,8,84);for(let i=0;i<78;i++){const t=i/78,a=R()*6.283,r=Math.sqrt(R())*94,x=Math.cos(a)*r,y=Math.sin(a)*r,s=8+R()*7,v=150+t*80+R()*25;g.save();g.translate(x,y);g.rotate(R()*6);for(const[k,q]of[[1.22,.32],[1,1]])for(let p=0;p<5;p++){g.save();g.rotate(p*1.2566);g.fillStyle=`rgb(${v*q|0},${v*q*(p%2?.95:1)|0},${v*q|0})`;g.beginPath();g.ellipse(s*.62*k,0,s*.62*k,s*.42*k,0,0,7);g.fill();g.restore()}g.fillStyle=gray(v*.55);g.beginPath();g.arc(0,0,s*.22,0,7);g.fill();g.restore()}});
  cell(4,()=>{for(let b=0;b<9;b++){const A=PI/2+(b-4)*.3+(R()-.5)*.1,L=112-Math.abs(b-4)*9;for(let i=0;i<46;i++){const t=i/46,x=Math.cos(A)*L*t,y=-86+Math.sin(A)*L*t*1.55;for(const s of[-1,1]){const v=90+t*110+R()*50,a=A+s*(.75-t*.3),l=22*(1-t*.55);for(const[w,q]of[[3.6,.3],[1.9,1]]){g.strokeStyle=`rgb(${v*q*.92|0},${v*q|0},${v*q*.82|0})`;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}}}}});
  const blades=(n,wd,h0,h1,w,cv)=>{for(let i=0;i<n;i++){const t=i/n,x=(R()-.5)*wd,h=h0+R()*(h1-h0),k=x*cv+(R()-.5)*46,v=80+t*130+R()*30;for(const[o,q]of[[1.4,.42],[0,1]]){g.fillStyle=`rgb(${v*q*.95|0},${v*q|0},${v*q*.72|0})`;g.beginPath();g.moveTo(x-w-o,122);g.quadraticCurveTo(x+k*.15-w*.6-o,122-h*.6,x+k,122-h-o);g.quadraticCurveTo(x+k*.15+w*.8+o,122-h*.55,x+w+o,122);g.fill()}}};
  cell(5,()=>blades(54,128,70,190,3.6,.55));cell(6,()=>blades(90,190,30,96,3,.3));
  cell(7,()=>{for(let i=0;i<150;i++){const v=110+i/150*130+R()*20,x=(R()-.5)*170,y=(R()-.5)*130+20,a=(R()-.5)*2.4,l=30+R()*50;for(const[w,q]of[[4.4,.32],[2.2,1]]){g.strokeStyle=gray(v*q);g.lineWidth=w;g.beginPath();g.moveTo(x-Math.cos(a)*l/2,y-Math.sin(a)*l/2);g.lineTo(x+Math.cos(a)*l/2,y+Math.sin(a)*l/2);g.stroke()}}});
  // paproć i trzcina
  cell(8,()=>{for(let b=0;b<9;b++){const s=(b-4)*.32,v0=100+b%3*30;for(let i=2;i<22;i++){const t=i/22,x=Math.sin(s*(.4+t))*t*128,y=118-Math.cos(s*(.3+t*.9))*t*205;for(const k of[-1,1])leaf(x,y,24*(1-t*.75)+4,4.5,-PI/2+s*1.3+k*1.05,v0+t*90,.92)}}});
  cell(9,()=>{blades(30,90,110,225,4,.5);for(let i=0;i<8;i++){const x=(R()-.5)*120,h=140+R()*90,k=(R()-.5)*20;g.strokeStyle=gray(120);g.lineWidth=3;g.beginPath();g.moveTo(x*.4,122);g.lineTo(x+k,122-h);g.stroke();for(let p=0;p<5;p++)leaf(x+k,124-h,24,8,-PI/2+(p-2)*.62,236,1.02)}});
  // duże liście w donicy
  cell(10,()=>{for(let i=0;i<13;i++){const a=-PI/2+(i-6)*.27+(R()-.5)*.2,l=60+R()*60,x=Math.cos(a)*l*.6,y=110+Math.sin(a)*l*1.1;g.strokeStyle='#2c3a1c';g.lineWidth=5;g.beginPath();g.moveTo(0,122);g.lineTo(x,y);g.stroke();leaf(x,y,86,26,a+(R()-.5)*.5,110+i*9,.9)}});
  // gruz i kamyki
  cell(11,()=>{for(let i=0;i<34;i++){const x=(R()-.5)*190,y=52+(R()-.5)*96,r=9+R()*15,v=140+R()*100;g.fillStyle=gray(v*.25);g.beginPath();g.ellipse(x+1,y+3,r*1.2,r*.86,0,0,7);g.fill();const q=g.createLinearGradient(x-r,y-r,x+r,y+r);q.addColorStop(0,gray(v+40));q.addColorStop(1,gray(v*.55));g.fillStyle=q;g.beginPath();g.ellipse(x,y,r,r*.7,R(),0,7);g.fill()}});
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=2;TEX.spray=t};

/* ---------- wycinanki zwrócone do kamery ---------- */
const D=new THREE.Vector3(1,.86,1).normalize(),RT=new THREE.Vector3(1,0,-1).normalize(),UP=new THREE.Vector3().crossVectors(D,RT).normalize(),v=new THREE.Vector3(),C=new THREE.Color(),K=new THREE.Color();
const store=B=>B.b.spray||(B.b.spray={p:[],n:[],u:[],c:[]});
const card=(B,x,y,z,nx,ny,nz,s,roll,kind,r,g,b,hh=s)=>{const t=store(B),ca=Math.cos(roll),sa=Math.sin(roll),u0=kind%4/4+.004,v1=1-(kind>>2)/4-.004,q=.242,fl=B.R()<.5;
  const P2=(a,b2)=>{const X=(a*ca-b2*sa)*s/2,Y=(a*sa+b2*ca)*hh/2;t.p.push(x+RT.x*X+UP.x*Y,y+RT.y*X+UP.y*Y,z+RT.z*X+UP.z*Y);t.n.push(nx,ny,nz);t.u.push(u0+((fl?-a:a)+1)/2*q,v1-(1-(b2+1)/2)*q);t.c.push(r,g,b)};
  P2(-1,-1);P2(1,-1);P2(1,1);P2(-1,-1);P2(1,1);P2(-1,1)};
// chmura liści na elipsoidzie: ciemny rdzeń rzuca cień, wycinanki dają brzeg i głębię
Pen.prototype.spray=function(kind,col,x,y,z,w,h=w,d=w,o={}){const B=this.B,R=B.R,e=this.M.elements,sc=Math.hypot(e[0],e[1],e[2]);v.set(x,y,z).applyMatrix4(this.M);const cx=v.x,cy=v.y,cz=v.z;C.set(col).convertSRGBToLinear();
  if(!o.bare)this.put('leaf','#'+K.set(col).multiplyScalar(.4).getHexString(),P.ball(0),x,y,z,w*.74,h*.74,d*.74,R()*6);
  const n=o.n||Math.max(5,Math.min(12,Math.round(5+w*sc*4.500))),s=(o.s||.74)*Math.max(w,h)*sc;for(let i=0;i<n;i++){let a=R()*2-1,b=R()*2-1,c=R()*2-1,l=Math.hypot(a,b,c)||1;a/=l;b/=l;c/=l;if(a*D.x+b*D.y+c*D.z<-.25){a=-a;b=-b;c=-c}
    const k=(.5+(b*.5+.5)*.78)*(.84+R()*.32);let nx=a+D.x*.25,ny=b+.45,nz=c+D.z*.25;l=Math.hypot(nx,ny,nz);card(B,cx+a*w*sc*.36,cy+b*h*sc*.36,cz+c*d*sc*.36,nx/l,ny/l,nz/l,s*(.8+R()*.4),o.roll??R()*6.28,kind,C.r*k,C.g*k,C.b*k)}return this};
// pojedyncza stojąca wycinanka, np. kępa trawy
Pen.prototype.sprig=function(kind,col,x,y,z,s,hh=s){const B=this.B;v.set(x,y,z).applyMatrix4(this.M);C.set(col).convertSRGBToLinear();const k=.8+B.R()*.4,e=this.M.elements,q=Math.hypot(e[0],e[1],e[2]);card(B,v.x+UP.x*hh*q*.46,v.y+UP.y*hh*q*.46,v.z+UP.z*hh*q*.46,D.x*.3,.9,D.z*.3,s*q,(B.R()-.5)*.12,kind,C.r*k,C.g*k,C.b*k,hh*q);return this};
const ball=Pen.prototype.ball;
Pen.prototype.ball=function(m,c,x,y,z,w,h=w,d=w,k=1){if(m!=='leaf')return ball.call(this,m,c,x,y,z,w,h,d,k);K.set(c);return this.spray(K.r>K.g*1.12?3:w<.6?2:this.B.R()*2|0,c,x,y,z,w*1.12,h*1.12,d*1.12)};

/* ---------- filtr: wyostrzenie, stłumione barwy i drobny raster jak w grach z lat 90. ---------- */
const filter=(R3,phone)=>{const gl2=R3.capabilities.isWebGL2,T=gl2&&!phone&&THREE.WebGLMultisampleRenderTarget?new THREE.WebGLMultisampleRenderTarget(4,4):new THREE.WebGLRenderTarget(4,4);if('samples'in T)T.samples=4;T.texture.encoding=THREE.sRGBEncoding;T.texture.generateMipmaps=false;T.texture.minFilter=T.texture.magFilter=THREE.LinearFilter;
  const T2=new THREE.WebGLRenderTarget(4,4);T2.texture.encoding=THREE.sRGBEncoding;T2.texture.generateMipmaps=false;T2.texture.minFilter=T2.texture.magFilter=THREE.LinearFilter;T2.scissorTest=true;const C=new THREE.Vector3();
  const u={t:{value:T.texture},t2:{value:T2.texture},ok:{value:new THREE.Vector4(0,0,1,0)},px:{value:new THREE.Vector2()},big:{value:1}},m=new THREE.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,toneMapped:false,vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 q;uniform sampler2D t,t2;uniform vec2 px;uniform vec4 ok;uniform float big;
  // ok = środek i promień okna w pikselach oraz jego siła: to, co zasłania bohatera, robi się miękko półprzezroczyste
  float W;vec3 G(vec2 p){vec3 a=texture2D(t,p).rgb;return W>0.?mix(a,texture2D(t2,p).rgb,W):a;}
  void main(){W=ok.w>0.?ok.w*(1.-smoothstep(.42,1.,length(gl_FragCoord.xy-ok.xy)/ok.z)):0.;vec3 c=G(q);vec2 a=vec2(px.x,0.),b=vec2(0.,px.y);vec3 s=(G(q+a)+G(q-a)+G(q+b)+G(q-b))*.25;
  c=clamp(c+clamp((c-s)*1.15,-.16,.16),0.,1.);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.84);c=mix(c,c*c*(3.-2.*c),.2);c=pow(c,vec3(.9));c*=mix(vec3(.93,.95,1.04),vec3(1.04,1.,.93),smoothstep(.05,.6,l));
  vec2 v=q-.5;c*=1.04-dot(v,v)*.5;vec2 p=mod(floor(gl_FragCoord.xy/big),4.);float d=mod(p.x*2.+mod(p.y,2.)*3.+floor(p.y*.5),4.)/4.+mod(p.x+p.y*2.,4.)/16.;c=floor(c*40.+d)/40.;gl_FragColor=vec4(c,1.);}`});
  const sc=new THREE.Scene(),cm=new THREE.Camera(),z=new THREE.Vector2(),me=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m);me.frustumCulled=false;sc.add(me);
  return{size(){R3.getDrawingBufferSize(z);if('samples'in T)T.samples=R3.getPixelRatio()>=1.5?2:4;T.setSize(z.x,z.y);T2.setSize(z.x,z.y);u.px.value.set(1/z.x,1/z.y);u.big.value=Math.max(1,Math.round(R3.getPixelRatio()))},draw(scene,cam,sila=0){/* bryły samych cieni rysują się tylko wtedy, gdy cień się przelicza */if(SWIAT.rzucaja)SWIAT.rzucaja.visible=R3.shadowMap.needsUpdate;R3.setRenderTarget(T);R3.render(scene,cam);SWIAT.stat=[R3.info.render.triangles,R3.info.render.calls];u.ok.value.w=0;
    if(sila>.01){const U=SWIAT.U,R=3.7;C.copy(U.uHero.value).project(cam);const r=R*z.y*cam.zoom/(cam.top-cam.bottom),x=(C.x+1)/2*z.x,y=(C.y+1)/2*z.y,x0=Math.max(0,Math.floor(x-r-2)),y0=Math.max(0,Math.floor(y-r-2));
      u.ok.value.set(x,y,r,sila);T2.scissor.set(x0,y0,Math.max(1,Math.min(z.x,x+r+2)-x0),Math.max(1,Math.min(z.y,y+r+2)-y0));U.uDziura.value=1;R3.setRenderTarget(T2);R3.render(scene,cam);U.uDziura.value=0}
    R3.setRenderTarget(null);const a=R3.shadowMap.autoUpdate;R3.render(sc,cm);R3.shadowMap.autoUpdate=a}}};

/* ---------- skóra, kamień i okucia dla okien ---------- */
const frames=()=>{const css=document.documentElement.style,url=c=>`url(${c.toDataURL()})`,R=rng(99);
  let c=canvas(192),g=c.getContext('2d');px(g,192,(x,y,o)=>{const n=192,a=fbm(x/n*20,y/n*20,3,20),r=Math.abs(a-.5)*2,v=43+Math.min(1,r*6)*9+(fbm(x/n*4,y/n*4,3,4)-.5)*30+(hash(x,y)-.5)*7;o[0]=v*1.32;o[1]=v*.96;o[2]=v*.72});css.setProperty('--leather',url(c));
  c=canvas(192);g=c.getContext('2d');px(g,192,(x,y,o)=>{const n=192,v=74+(fbm(x/n*6,y/n*6,5,6)-.5)*74+(fbm(x/n*48,y/n*48,2,48)-.5)*40+(hash(x,y)-.5)*14;o[0]=v*1.02;o[1]=v*.97;o[2]=v*.9});css.setProperty('--slate',url(c));
  // rama z ciosanych kamieni z mosiężnymi narożnikami
  const n=144,b=30;c=canvas(n);g=c.getContext('2d');g.fillStyle='#0b0807';g.fillRect(0,0,n,n);const block=(x,y,w,h)=>{const v=92+R()*42;for(let j=0;j<h-2;j++)for(let i=0;i<w-2;i++){const e=Math.min(i,j)<3?44:Math.min(w-3-i,h-3-j)<3?-46:0,q=v+e+(fbm((x+i)/7,(y+j)/7,3)-.5)*70+(hash(x+i,y+j)-.5)*14;g.fillStyle=`rgb(${q*1.03|0},${q*.96|0},${q*.86|0})`;g.fillRect(x+1+i,y+1+j,1,1)}};
  for(const s of[0,n-b+4]){block(b,s,28,b-4);block(b+28,s,28,b-4);block(b+56,s,28,b-4);block(s,b,b-4,28);block(s,b+28,b-4,28);block(s,b+56,b-4,28)}
  for(const x of[0,n-b])for(const y of[0,n-b]){for(let j=0;j<b;j++)for(let i=0;i<b;i++){const e=Math.min(i,j)<3?50:Math.min(b-1-i,b-1-j)<3?-50:0,q=120+e+(fbm((x+i)/9,(y+j)/9,3)-.5)*60;g.fillStyle=`rgb(${q*1.2|0},${q*.9|0},${q*.46|0})`;g.fillRect(x+i,y+j,1,1)}const q=g.createRadialGradient(x+b/2-3,y+b/2-3,1,x+b/2,y+b/2,8);q.addColorStop(0,'#fff0b8');q.addColorStop(.5,'#b98a3a');q.addColorStop(1,'#2a1a08');g.fillStyle=q;g.beginPath();g.arc(x+b/2,y+b/2,8,0,7);g.fill()}
  g.clearRect(b,b,n-2*b,n-2*b);css.setProperty('--frame',url(c));
  c=canvas(256);g=c.getContext('2d');px(g,256,(x,y,o)=>{const n=256,v=232+(fbm(x/n*4,y/n*4,5,4)-.5)*70+(fbm(x/n*40,y/n*10,2,10)-.5)*22+(hash(x,y)-.5)*8;o[0]=v;o[1]=v*.89;o[2]=v*.68});css.setProperty('--paper',url(c));document.documentElement.classList.add('tx')};
Object.assign(SWIAT,{filter,frames});
}
