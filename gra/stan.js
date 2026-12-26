// Zapis gry i powtórki. Klucz italiano.v1 trzyma terminy fiszek w tym samym formacie co pierwsza wersja strony.
{
const CARDS='italiano.v1',GAME='italiano.gra',GAP=[0,1,3,7,14,30,60],NEW=10,C=TRESC.cards;
const day=()=>{const d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const fresh=()=>({v:1,t:0,name:'',hero:0,level:1,xp:0,coins:0,own:{},gear:{},done:{},boss:{},finds:{},seen:{},town:'ortisei',pos:null,streak:{d:0,n:0,best:0},daily:{d:0},best:{},hard:{},notes:{},sound:true,pixel:false,intro:false,cur:null,look:null,words:{},chest:{},asks:{},beasts:{},place:'',dom:null,news:0,spots:true,timer:true,sword:'vecchia',swords:{},loot:{},story:{},mis:{},zag:{},kar:{},music:40,paper:true,gwar:true,cechy:{},umie:{},uz:{},napad:true});
const Z={day,GAP,db:{c:{},n:{}},g:fresh(),on:null,cloud:null};
{const a=read(CARDS);if(a&&a.c)Z.db={c:a.c,n:a.n||{}};const b=read(GAME);if(b&&b.v)Z.g={...fresh(),...b}}
let timer;
Z.save=()=>{Z.g.t=Date.now();write(CARDS,Z.db);write(GAME,Z.g);Z.on?.();if(Z.cloud){clearTimeout(timer);timer=setTimeout(Z.push,4000)}};
Z.quiet=()=>write(GAME,Z.g);
// Łączenie dwóch zapisów: nic, czego się nauczyłeś, nie ginie
Z.merge=(g,db)=>{const a=Z.g,newer=(g.t||0)>(a.t||0),r={...fresh(),...(newer?a:g),...(newer?g:a)};
  for(const k of['done','boss','finds','own','best','notes','seen','chest','asks','beasts','swords','zag','kar','umie','uz']){r[k]={...(newer?a:g)[k],...(newer?g:a)[k]}}
  r.cechy={};for(const o of[a.cechy,g.cechy])for(const k in o||{})r.cechy[k]=Math.max(r.cechy[k]||0,Math.min(480,Number(o[k])||0));for(const k in r.best)r.best[k]=Math.max(a.best?.[k]||0,g.best?.[k]||0);for(const k in r.seen)r.seen[k]=[...new Set([...(a.seen?.[k]||'').split(','),...(g.seen?.[k]||'').split(',')].filter(Boolean))].join();
  {const S=o=>Object.keys(o?.s||{}).length;const x=S(a.story),y=S(g.story),w=x===y?(newer?g:a):x>y?a:g,o=w===a?g:a;r.story=w.story||o.story;if(r.story&&(a.story?.q||g.story?.q)){const q={...o.story?.q};for(const[k,v]of Object.entries(w.story?.q||{}))if(!q[k]||v[1]>=q[k][1])q[k]=v;r.story={...r.story,q}}}r.xp=Math.max(a.xp,g.xp||0);r.t=Math.max(a.t,g.t||0);r.intro=a.intro||g.intro;const s=a.streak,q=g.streak||s;r.streak=(q.d||0)>s.d||((q.d||0)===s.d&&q.n>s.n)?{...q}:{...s};r.streak.best=Math.max(s.best,q.best||0);r.words={...a.words};for(const id in g.words||{}){const x=g.words[id],y=r.words[id];if(okWord(id,x)&&(!y||last2(x)>last2(y)||(last2(x)===last2(y)&&x.b>y.b)))r.words[id]={b:x.b,t:x.t}}r.news=Math.max(a.news||0,g.news||0);r.look=r.look||a.look||g.look||null;Z.g=r;
  for(const id in db?.c||{}){const x=db.c[id],y=Z.db.c[id];if(!C[id]||!Number.isFinite(x?.d)||!Number.isFinite(x?.b))continue;const last=v=>v.d-GAP[v.b];if(!y||last(x)>last(y)||(last(x)===last(y)&&x.b>y.b))Z.db.c[id]={b:x.b,d:x.d}}
  for(const k in db?.n||{})Z.db.n[k]=Math.max(Z.db.n[k]||0,db.n[k]||0);};

/* ---------- słówka zebrane w świecie ---------- */
// Pierwsze powtórki są po minutach, bo wracają podczas tego samego spaceru
const WG=[2,10,1200,4320,10080,20160,43200,86400].map(m=>m*6e4),W=RZECZY.W;
const okWord=(id,x)=>!!W[id]&&Number.isInteger(x?.b)&&x.b>=0&&x.b<WG.length&&Number.isFinite(x.t),last2=x=>x.t-WG[x.b];
Z.known=()=>Object.keys(Z.g.words).filter(id=>W[id]);
Z.word=id=>{const s=Z.g.words[id];return!s?'new':s.t<=Date.now()?'due':'ok'};
Z.wordDue=()=>Z.known().filter(id=>Z.word(id)==='due').sort((a,b)=>Z.g.words[a].b-Z.g.words[b].b||Z.g.words[a].t-Z.g.words[b].t);
Z.wordAdd=id=>{if(Z.g.words[id]||!W[id])return false;Z.g.words[id]={b:0,t:Date.now()+WG[0]};Z.touch();Z.g.daily.w=(Z.g.daily.w||0)+1;return true};
Z.wordRate=(id,ok)=>{const s=Z.g.words[id];if(!s)return;const b=ok?Math.min(s.b+(s.t<=Date.now()?1:0),WG.length-1):0;if(ok&&s.t>Date.now())return;Z.g.words[id]={b,t:Date.now()+WG[b]}};
// Kiedy co ostatnio było: nowe pytanie wybiera to, co widziane najdawniej
Z.uzyte=k=>{const u=Z.g.uz=Z.g.uz||{};u[k]=Math.round(Date.now()/1000)-17e8;const n=Object.keys(u);if(n.length>900)n.sort((a,b)=>u[a]-u[b]).slice(0,200).forEach(x=>delete u[x])};
Z.swieze=(l,key=x=>x)=>{const u=Z.g.uz||{};return[...l].map(x=>[u[key(x)]||0,Math.random(),x]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(a=>a[2])};
Z.dar=()=>0;// podmienia atrakcje.js
Z.sale=()=>Math.min(25,Z.known().length>>2)+5*Z.dar('ceny');
Z.zbroja=()=>ZBROJA.serca(Z.g.gear)+Z.dar('serce')+(Z.g.story?.f?.syty?1:0);
Z.extraHearts=()=>{const n=Z.known().length;return n>=60?2:n>=15?1:0};

/* ---------- powtórki ---------- */
Z.due=()=>{const t=day(),due=Object.keys(Z.db.c).filter(id=>C[id]&&Z.db.c[id].d<=t).sort((a,b)=>Z.db.c[a].b-Z.db.c[b].b),left=Math.max(0,NEW-(Z.db.n[t]||0));
  return[...due,...TRESC.base.filter(c=>!Z.db.c[c.id]).slice(0,left).map(c=>c.id)]};
Z.memory=()=>{const all=Object.keys(Z.db.c).filter(i=>C[i]).length;if(!all)return 0;const t=day(),due=Object.keys(Z.db.c).filter(i=>C[i]&&Z.db.c[i].d<=t).length;return Math.round(100*(1-due/all))};
Z.rate=(id,ok)=>{const s=Z.db.c[id],t=day();if(!s)Z.db.n={[t]:(Z.db.n[t]||0)+1};const b=ok?Math.min((s?s.b:0)+1,GAP.length-1):0;Z.db.c[id]={b,d:t+GAP[b]};Z.miss(id,ok)};
Z.miss=(id,ok)=>{const h=Z.g.hard;if(ok){if(h[id]&&--h[id]<=0)delete h[id]}else h[id]=Math.min(5,(h[id]||0)+2)};
Z.learn=(id,ok)=>{if(!Z.db.c[id])Z.db.c[id]={b:ok?1:0,d:day()+1};Z.miss(id,ok)};
Z.nextDue=()=>{const t=day(),v=Object.keys(Z.db.c).filter(i=>C[i]).map(i=>Math.max(t+1,Z.db.c[i].d));return v.length?Math.min(...v)-t:1};

/* ---------- rozwój ---------- */
const RANK=[['Turista smarrito','Zagubiony turysta'],['Curioso','Ciekawski'],['Viandante','Wędrowiec'],['Apprendista','Czeladnik'],['Viaggiatore','Podróżnik'],['Chiacchierone','Gaduła'],['Esploratore','Odkrywca'],['Amico degli italiani','Przyjaciel Włochów'],['Cavaliere','Rycerz'],['Narratore','Gawędziarz'],['Maestro','Mistrz'],['Italiano vero','Prawdziwy Włoch']];
Z.level=()=>{let l=1,x=Z.g.xp,n=120;while(x>=n){x-=n;l++;n=120+(l-1)*55}return{l,x,n,rank:RANK[Math.min(RANK.length-1,(l-1)>>1)]}};
Z.LEVELS=[
 {id:0,it:'Turista',pl:'Łatwy',about:'Wybierasz odpowiedzi, tłumaczenia są zawsze widoczne, 5 serc w pojedynku.',hearts:5,mul:1},
 {id:1,it:'Viaggiatore',pl:'Średni',about:'Trochę wybierasz, trochę piszesz. Tłumaczenie po kliknięciu, 4 serca.',hearts:4,mul:1.25},
 {id:2,it:'Italiano vero',pl:'Trudny',about:'Piszesz z pamięci, bez podpowiedzi. 3 serca i 40 sekund na cios.',hearts:3,mul:1.6,time:40},
 {id:3,it:'Maestro',pl:'Mistrzowski',about:'Całe zdania z pamięci i ze słuchu. 2 serca i 30 sekund na cios.',hearts:2,mul:2,time:30}];
Z.L=()=>Z.LEVELS[Z.g.level]||Z.LEVELS[1];
Z.touch=()=>{const s=Z.g.streak,t=day();if(s.d!==t){s.n=s.d===t-1?s.n+1:1;s.d=t;s.best=Math.max(s.best,s.n)}if(Z.g.daily.d!==t)Z.g.daily={d:t}};
Z.gain=(xp,coins=0)=>{const a=Z.level().l;Z.g.xp+=Math.round(xp*Z.L().mul*(1+.1*Z.dar('xp')));Z.g.coins+=coins;Z.touch();return Z.level().l>a};
Z.quests=()=>{const d=Z.g.daily.d===day()?Z.g.daily:{};return[{k:'rev',t:'Odśwież pamięć: powtórki',done:!!d.rev||!Z.due().length},{k:'les',t:'Spotkaj kogoś nowego: 1 lekcja',done:!!d.les},{k:'game',t:'Zbierz 5 słówek w świecie albo zagraj w grę',done:!!d.game||(d.w||0)>=5}]};
Z.mark=k=>{Z.touch();if(k)Z.g.daily[k]=1;const q=Z.quests();if(q.every(x=>x.done)&&!Z.g.daily.box){Z.g.daily.box=1;Z.g.coins+=40;Z.g.xp+=40;return true}return false};
Z.open=id=>{const i=TRESC.towns.findIndex(t=>t.id===id);return i===0||!!Z.g.boss[TRESC.towns[i-1].id]};
Z.nextLesson=()=>TRESC.order.find(n=>!Z.g.done[n]&&Z.open(TRESC.lessons[n].town));

/* ---------- przenoszenie zapisu ---------- */
// Terminy fiszek są ściśnięte do trzech znaków na fiszkę, żeby kod dało się wkleić w wiadomość.
const b36=n=>n.toString(36);
Z.export=()=>{const c={},t0=20000;for(const id in Z.db.c)if(C[id])c[id.replace(/^l(\d+)-/,'$1.')]=b36(Z.db.c[id].b)+b36(Math.max(0,Z.db.c[id].d-t0));
  const g={...Z.g};delete g.pos;delete g.cur;const s=JSON.stringify({g,c,n:Z.db.n}),by=new TextEncoder().encode(s);let o='';for(let i=0;i<by.length;i+=4096)o+=String.fromCharCode(...by.subarray(i,i+4096));return'ITALIANO1.'+btoa(o)};
Z.import=txt=>{const m=String(txt).replace(/\s+/g,'').match(/ITALIANO1\.([A-Za-z0-9+/=]+)/);if(!m)throw Error('To nie wygląda na kod zapisu.');let x;try{x=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m[1]),c=>c.charCodeAt(0))))}catch{throw Error('Kod jest niepełny. Skopiuj go jeszcze raz w całości.')}
  if(!x.g||!x.c)throw Error('Kod jest niepełny. Skopiuj go jeszcze raz w całości.');Z.merge(clean(x.g),{c:unpack(x.c),n:x.n||{}});Z.save()};
const unpack=c=>{const o={};for(const k in c){const id=/^\d+\./.test(k)?'l'+k.replace('.','-'):k,s=String(c[k]);o[id]={b:Math.min(6,parseInt(s[0],36)||0),d:20000+(parseInt(s.slice(1),36)||0)}}return o};
// Cudzy lub uszkodzony kod nie może wstawić do gry niczego poza oczekiwanymi typami
const clean=g=>{const f=fresh(),o={};for(const k in f){const v=g[k];if(v==null||typeof v!==typeof f[k]&&f[k]!==null)continue;o[k]=v}o.name=String(o.name||'').slice(0,24);for(const k of['xp','coins','hero','level','t'])o[k]=Math.max(0,Number(o[k])||0);if(!TRESC.towns.some(t=>t.id===o.town))o.town='ortisei';if(!['','zamek','lochy'].includes(o.place))o.place='';o.v=1;{const l={};for(const k in o.loot||{})if(BRON.LUPY[k]&&o.loot[k]>0)l[k]=Math.min(999,o.loot[k]|0);if(o.loot)o.loot=l;if(o.sword&&!BRON.MIECZE.some(m=>m.id===o.sword))o.sword='vecchia'}const w={};for(const id in o.words||{})if(okWord(id,o.words[id]))w[id]={b:o.words[id].b,t:Math.min(o.words[id].t,Date.now()+WG[7])};o.words=w;if(o.look){const l={};for(const k of['sex','hs','bs','sk','hc','bc','top','bot'])if(Number.isInteger(o.look[k]))l[k]=o.look[k];o.look=l}return o};
Z.reset=async()=>{clearTimeout(timer);Z.g=fresh();Z.db={c:{},n:{}};write(CARDS,Z.db);write(GAME,Z.g);if(Z.cloud)try{await send()}catch{}};

/* ---------- zapis w projekcie (tylko w wersji na claude.ai) ---------- */
let busy=false,again=false,me=read('italiano.id');if(!me){me=Math.random().toString(36).slice(2);write('italiano.id',me)}
const pull=d=>{try{Z.merge(clean(JSON.parse(d.g)),JSON.parse(d.c));write(CARDS,Z.db);write(GAME,Z.g)}catch{}};
const send=()=>Z.cloud.set({id:me,g:JSON.stringify(Z.g),c:JSON.stringify(Z.db),lekcje:Object.keys(Z.g.done).map(Number),trudne:Object.keys(Z.g.hard).slice(0,60).map(id=>C[id]?.it||id),slowa:Z.known().map(id=>W[id].it),poziom:Z.L().it,zapisano:new Date().toISOString()});
Z.push=async()=>{if(!Z.cloud)return;if(busy){again=true;return}busy=true;
  // Jeśli w międzyczasie zapisało inne urządzenie, najpierw łączymy oba postępy
  try{const s=await Z.cloud.get();if(s.exists&&s.data().id!==me)pull(s.data());await send();Z.cloudOk=true}catch{Z.cloudOk=false}busy=false;Z.on?.();if(again){again=false;Z.push()}};
Z.connect=async()=>{try{if(!window.claude?.use)return;const db=await window.claude.use('db');if(!db)return;const doc=db.doc('save/main');let s;for(let i=0;i<6;i++){s=await doc.get();if(!s.metadata?.fromCache)break;await new Promise(r=>setTimeout(r,2500))}if(s.metadata?.fromCache)return;
  if(s.exists)pull(s.data());Z.cloud=doc;Z.cloudOk=true;if(Z.g.intro)Z.push();return true}catch{Z.cloud=null}};
addEventListener('visibilitychange',()=>{if(document.hidden&&Z.cloud&&Z.g.intro){clearTimeout(timer);Z.push()}});
window.STAN=Z;
}
