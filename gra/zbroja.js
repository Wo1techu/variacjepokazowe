// Zbroja, hełm i tarcza: co dają w walce, ikony i malowanie ich na obrazie bohatera.
{
// serca: ile dodatkowych serc w każdej walce; na: gdzie się nosi (na tym samym miejscu mieści się jedna rzecz)
const LISTA=[
 {id:'okulary',it:'l’elmo',pl:'stalowy hełm',koszt:150,serca:1,na:'glowa',op:'Kuty w Neapolu. +1 serce w każdej walce.',ex:'L’elmo protegge la testa.',exPl:'Hełm chroni głowę.'},
 {id:'tarcza',it:'lo scudo',pl:'tarcza',koszt:220,serca:0,na:'reka',op:'W każdej walce przyjmuje za Ciebie pierwszy cios.',ex:'Lo scudo ferma il primo colpo.',exPl:'Tarcza zatrzymuje pierwszy cios.'},
 {id:'cuoio',it:'l’armatura di cuoio',pl:'skórzana zbroja',koszt:240,serca:1,na:'cialo',op:'Gruba skóra i nity. +1 serce w każdej walce.',ex:'Il cuoio è leggero ma resistente.',exPl:'Skóra jest lekka, ale wytrzymała.'},
 {id:'corazza',it:'la corazza d’acciaio',pl:'stalowa zbroja',koszt:560,serca:2,na:'cialo',op:'Napierśnik, naramienniki i kolczuga. +2 serca w każdej walce.',ex:'Con questa corazza mi sento un cavaliere.',exPl:'W tej zbroi czuję się jak rycerz.'}];
const serca=g=>LISTA.reduce((s,z)=>s+(g?.[z.id]?z.serca:0),0);

/* ---------- ikony ---------- */
const pt=(g,...p)=>{g.beginPath();p.forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](x,y));g.closePath()};
const lin=(g,x0,y0,x1,y1,...c)=>{const q=g.createLinearGradient(x0,y0,x1,y1);c.forEach((k,i)=>q.addColorStop(i/(c.length-1),k));return q};
const sc=(g,f,w=4,o='#17110f')=>{g.fillStyle=f;g.fill();g.lineWidth=w;g.strokeStyle=o;g.lineJoin='round';g.stroke()};
const STAL=['#5b6672','#e9eff5','#97a4b2','#4a545f'],SKORA=['#3a2114','#a5683a','#7a4826','#2c180e'];
const tors=g=>{g.beginPath();g.moveTo(40,16);g.quadraticCurveTo(64,34,88,16);g.lineTo(112,28);g.quadraticCurveTo(116,46,104,54);g.quadraticCurveTo(108,80,98,92);g.lineTo(106,118);g.lineTo(22,118);g.lineTo(30,92);g.quadraticCurveTo(20,80,24,54);g.quadraticCurveTo(12,46,16,28);g.closePath()};
const RYS={
 okulary(g){g.beginPath();g.moveTo(20,70);g.bezierCurveTo(18,-2,110,-2,108,70);g.lineTo(108,96);g.lineTo(88,112);g.lineTo(84,76);g.lineTo(44,76);g.lineTo(40,112);g.lineTo(20,96);g.closePath();sc(g,lin(g,20,0,108,0,...STAL));g.beginPath();g.rect(18,58,92,16);sc(g,lin(g,18,0,110,0,'#6a4310','#fff0b0','#c9912f','#6a4310'),3);pt(g,[57,70],[71,70],[68,102],[60,102]);sc(g,lin(g,57,0,71,0,...STAL),3);g.beginPath();g.moveTo(64,14);g.lineTo(64,58);g.lineWidth=5;g.strokeStyle='#c9912f';g.stroke();g.fillStyle='#fff0b0';for(const x of[28,46,82,100]){g.beginPath();g.arc(x,66,3,0,7);g.fill()}},
 tarcza(g){g.save();g.scale(.86,.86);g.translate(10,0);g.drawImage(BRON.tarcza().image,0,0);g.restore()},
 cuoio(g){tors(g);sc(g,lin(g,16,0,112,0,...SKORA));g.strokeStyle='#e0b070aa';g.lineWidth=2;g.setLineDash([5,5]);g.beginPath();g.moveTo(28,60);g.quadraticCurveTo(64,74,100,60);g.stroke();g.setLineDash([]);g.beginPath();g.rect(27,86,74,12);sc(g,lin(g,27,0,101,0,'#1f120a','#5a3a20','#1f120a'),3);g.beginPath();g.rect(56,83,17,18);sc(g,lin(g,56,83,73,101,'#fff0b0','#8a5a12'),3);g.fillStyle='#e8c98a';for(const[x,y]of[[30,34],[42,42],[98,34],[86,42],[40,108],[56,110],[72,110],[88,108]]){g.beginPath();g.arc(x,y,3.4,0,7);g.fill()}},
 corazza(g){tors(g);sc(g,lin(g,16,0,112,0,...STAL));g.beginPath();g.moveTo(64,28);g.lineTo(64,86);g.lineWidth=3;g.strokeStyle='#ffffffaa';g.stroke();g.strokeStyle='#3a444f';g.lineWidth=3;for(const y of[92,101,110]){g.beginPath();g.moveTo(28,y);g.quadraticCurveTo(64,y+7,100,y);g.stroke()}for(const s of[-1,1]){g.beginPath();g.ellipse(64+s*38,34,18,15,s*.4,0,7);sc(g,lin(g,64+s*38-18,20,64+s*38+18,48,'#f4f8fc','#97a4b2','#4a545f'),3)}g.fillStyle='#d9a53a';for(const x of[34,49,64,79,94]){g.beginPath();g.arc(x,96,2.8,0,7);g.fill()}}};
const CV={},obraz=id=>CV[id]||(CV[id]=(()=>{const c=document.createElement('canvas');c.width=c.height=128;RYS[id](c.getContext('2d'));return c})()),UR={},ikona=id=>UR[id]||(UR[id]=obraz(id).toDataURL());

/* ---------- malowanie na bohaterze ---------- */
// Maska mówi, gdzie jest koszula. Tam jasność i fałdy obrazu zostają, a kolor zmienia się w stal, skórę albo kolczugę.
// tu: tułów [x od, x do, ramiona, pas od, pas do], re: skąd zaczynają się ręce, rk: do jakiej wysokości sięga pancerz ręki
const UK={przod:{tu:[2,166,85,210,243],re:363,os:.4,rk:78,vn:[34,110,96,132]},tyl:{tu:[2,167,88,226,254],re:369,os:.55,rk:74,vn:[40,110,80,104]}};
const luma=(d,i)=>(d[i]*.3+d[i+1]*.59+d[i+2]*.11)/255;
const pancerz=(o,m,n,co)=>{const w=o.width,h=o.height,q=UK[n],d=o.data,k=m.data,[x0,x1,ra,p0,p1]=q.tu,stal=co==='corazza';
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(d[i+3]<20)continue;const tul=x<=x1+4,reka=x>=q.re;if(!tul&&!reka)continue;
    const v=stal&&tul&&x>q.vn[0]&&x<q.vn[1]&&y>q.vn[2]&&y<q.vn[3]&&(k[i]>90||k[i+2]>90||(n==='przod'&&y>108));if(k[i]<110&&!v)continue;if(d[i]>d[i+2]*1.12&&d[i]>30&&(n==='tyl'?x<72&&y>240&&y<308:!stal&&x>38&&x<100&&y<190))continue;if(reka&&y>q.rk+(stal?60:0))continue;
    const j=Math.min(2.2,luma(d,i)/(n==='przod'?.185:.2)),cien=v?1:Math.pow(j,.8);let c,u=tul?(x-x0)/(x1-x0):((x-q.re)%64)/64;
    const kolcz=stal&&(tul?y>p0:y>q.rk-10);
    if(kolcz){const a=((x+(y>>2)%2*2)%4<2)!==(y%4<2)?1.2:.62;c=[104*a,112*a,122*a].map(z=>z*(.35+.65*cien))}
    else if(stal){// blacha: światło układa się pasami jak na walcu, a dolne pasy zachodzą na siebie
      const s=Math.abs(u-q.os*(tul?1:.8)),bl=Math.exp(-s*s*60),bl2=Math.exp(-(u-.82)*(u-.82)*160)*.35,g1=.5+.62*bl+bl2;let g=(.3+.7*Math.min(1.25,cien))*g1;if(tul){if(y>p0-30&&(y-p0)%10===0)g*=.4;if(y>p0-30&&(y-p0)%10===1||(y-p0)%10===-9&&y>p0-30)g*=1.25;const gr=x0+(x1-x0)*q.os;if(Math.abs(x-gr)<1.2&&y<p0-30&&y>ra+36)g*=1.25}else if(y%17<1.5&&y>14)g*=.45;c=[168*g,180*g,194*g]}
    else{const g=.42+.62*cien;c=[106*g,64*g,37*g];if(tul&&y<p0&&Math.abs((x-x0)%28-14)<1)c=c.map(z=>z*.6)}
    d[i]=Math.min(255,c[0]);d[i+1]=Math.min(255,c[1]);d[i+2]=Math.min(255,c[2]);k[i]=k[i+2]=0}};
const nity=(g,l,c='#e8c98a',r=1.9)=>{for(const[x,y]of l){g.fillStyle='#120c08';g.beginPath();g.arc(x+.6,y+.8,r+.7,0,7);g.fill();g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()}};
const ozdoby=(g,n,co)=>{const F=n==='przod';g.lineJoin='round';
  if(co==='cuoio'){nity(g,F?[[26,112],[40,120],[56,125],[74,125],[92,121],[110,112],[22,150],[128,150],[24,190],[126,190]]:[[30,112],[56,118],[84,118],[112,112],[42,190],[88,194],[136,186]]);g.strokeStyle='#e0b070aa';g.lineWidth=1.3;g.setLineDash([4,3]);g.beginPath();if(F){g.moveTo(24,160);g.quadraticCurveTo(70,176,130,158)}else{g.moveTo(34,150);g.quadraticCurveTo(88,164,146,148)}g.stroke();g.setLineDash([])}
  else{// naramienniki na barkach i złoty rant pod szyją
    const L=F?[[20,108,19,16,-.35],[141,117,22,20,.45]]:[[22,132,20,17,-.4],[148,122,20,18,.45]];for(const[x,y,a,b,r]of L){g.beginPath();g.ellipse(x,y,a,b,r,0,7);sc(g,(()=>{const q=g.createRadialGradient(x-6,y-7,1,x,y,a);q.addColorStop(0,'#f6fafd');q.addColorStop(.45,'#a9b5c1');q.addColorStop(1,'#4c5661');return q})(),2);g.beginPath();g.ellipse(x,y,a*.66,b*.62,r,0,7);g.lineWidth=1.2;g.strokeStyle='#39434d99';g.stroke()}
    g.beginPath();if(F){g.moveTo(41,97);g.quadraticCurveTo(66,126,104,92)}else{g.moveTo(50,92);g.quadraticCurveTo(80,104,106,88)}g.lineWidth=6;g.strokeStyle='#17110f';g.stroke();g.lineWidth=3.4;g.strokeStyle='#d9a53a';g.stroke();nity(g,F?[[28,140],[126,146],[30,176],[126,180]]:[[42,146],[138,146],[44,196],[138,196]],'#f0d488')}};
const helm=(g,n)=>{const F=n==='przod';g.lineJoin='round';const st=lin(g,F?26:24,0,F?112:106,0,...STAL);g.beginPath();
  if(F){g.moveTo(27,37);g.bezierCurveTo(24,-6,104,-14,111,34);g.quadraticCurveTo(112,60,104,78);g.lineTo(86,74);g.lineTo(80,42);g.closePath()}else{g.moveTo(24,40);g.bezierCurveTo(20,-8,102,-14,107,36);g.quadraticCurveTo(108,58,99,74);g.lineTo(52,82);g.lineTo(46,44);g.closePath()}sc(g,st,2.4);
  g.beginPath();if(F){g.moveTo(26,33);g.quadraticCurveTo(64,48,111,31);g.lineTo(111,39);g.quadraticCurveTo(64,57,27,41)}else{g.moveTo(23,35);g.quadraticCurveTo(64,52,107,33);g.lineTo(107,41);g.quadraticCurveTo(64,60,24,43)}g.closePath();sc(g,lin(g,24,0,110,0,'#8a5a12','#fff0b0','#c9912f','#6a4310'),1.8);
  g.beginPath();if(F){g.moveTo(52,4);g.quadraticCurveTo(44,20,45,40)}else{g.moveTo(70,3);g.quadraticCurveTo(76,20,74,44)}g.lineWidth=4.5;g.strokeStyle='#17110f';g.stroke();g.lineWidth=2.6;g.strokeStyle='#d9a53a';g.stroke();
  if(F){pt(g,[41,42],[49,44],[47,64],[42,64]);sc(g,lin(g,41,0,49,0,'#e9eff5','#8593a1'),1.8)}nity(g,F?[[33,39],[60,46],[78,46],[96,42],[96,66]]:[[32,43],[52,49],[88,48],[96,64],[66,72]],'#fff0b0',1.6)};
const GOT={},IM={},wczytaj=u=>IM[u]||(IM[u]=new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=u}));
// Dwa płótna na widok: obraz i maska. Wypełniają się, gdy oryginały się wczytają.
const stroj=(n,l)=>{const co=l.zbroja||'',id=n+co+(l.helm?'h':'');if(GOT[id])return GOT[id];const D=LALKA[n],c=document.createElement('canvas'),m=document.createElement('canvas');c.width=m.width=n==='przod'?489:509;c.height=m.height=n==='przod'?386:502;const t=new THREE.CanvasTexture(c),mt=new THREE.CanvasTexture(m);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;
  const r=GOT[id]={t,m:mt,c,mc:m};r.gotowe=Promise.all([wczytaj(D.img),wczytaj(D.mas)]).then(([a,b])=>{const g=c.getContext('2d'),q=m.getContext('2d'),w=c.width,h=c.height;g.drawImage(a,0,0,w,h);q.drawImage(b,0,0,w,h);if(co){const o=g.getImageData(0,0,w,h),k=q.getImageData(0,0,w,h);pancerz(o,k,n,co);g.putImageData(o,0,0);q.putImageData(k,0,0);
      // ozdoby tylko tam, gdzie jest już ciało, żeby nie wisiały w powietrzu
      g.save();g.globalCompositeOperation='source-atop';ozdoby(g,n,co);g.restore()}
    if(l.helm)helm(g,n);t.needsUpdate=mt.needsUpdate=true}).catch(()=>{});return r};
window.ZBROJA={LISTA,serca,obraz,ikona,stroj};
}
