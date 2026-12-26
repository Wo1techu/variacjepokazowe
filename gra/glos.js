// Głosy: najpierw nagrania lektorów (gra/glosy.js + gra/glosy/*.mp3), a gdy ich brak, włoski głos przeglądarki.
{
const G=window.GLOSY||{},files=new Map(),plan=new Map();let ac,src,turn=0;
const key=t=>t.replace(/’/g,"'").toLowerCase().replace(/[^\p{L}\p{N}' ]/gu,' ').replace(/\s+/g,' ').trim();
// Zdanie bez własnego nagrania składamy z nagranych kawałków, np. „Mi porti” + „la chiave” + „per favore”
// Liczba powyżej stu, pisana łącznie: „centoventitré” = „cento” + „ventitré”
const number=w=>{const m=/^(.*?mila|mille|.*?cento)(.*)$/.exec(w);if(!m||!m[2]||!G[m[1]])return null;const r=m[2]==='tré'?'tre':m[2],q=G[r]?[r]:number(r);return q&&[m[1],...q]};
const split=k=>{if(G[k])return[k];const w=k.split(' ').flatMap(x=>G[x]?x:number(x)||x),out=[];
  for(let i=0;i<w.length;){let j=w.length;while(j>i&&!G[w.slice(i,j).join(' ')])j--;if(j===i||out.length>13)return null;out.push(w.slice(i,j).join(' '));i=j}return out};
// Kwestie wspólne dla wielu osób mają dwa nagrania: klucz|m i klucz|f
const caly=(k,p)=>{for(const s of p==='f'?['|f','','|m']:p==='m'?['|m','','|f']:['','|m','|f'])if(G[k+s])return[k+s]};
const parts=(t,name,p)=>{const k=key(t),id=k+'|'+(name||'')+'|'+(p||'');if(!plan.has(id)){let r=caly(k,p)||split(k);if(!r&&name){const n=key(name),b=n&&(' '+k+' ').replace(' '+n+' ',' ').trim();if(b)r=caly(b,p)||split(b)}plan.set(id,r)}return plan.get(id)};
const ctx=()=>{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state!=='running'&&!document.hidden)ac.resume().catch(()=>{});return ac};
const pobierz=n=>fetch(`gra/glosy/${String(n).padStart(2,'0')}.mp3`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()});
const file=n=>{if(!files.has(n))files.set(n,pobierz(n).catch(()=>new Promise(r=>setTimeout(r,400)).then(()=>pobierz(n))).catch(e=>{files.delete(n);throw e}));return files.get(n)};
const decode=b=>new Promise((ok,no)=>{const p=ctx().decodeAudioData(b,ok,no);p?.catch?.(no)});
const clip=async k=>{const[n,a,l]=G[k];return(await decode((await file(n)).slice(a,a+l))).getChannelData(0)};
// Zwolnienie bez obniżania głosu: okna na zakładkę, dosuwane do najbardziej podobnego miejsca (WSOLA)
const slow=(x,r,sr)=>{if(r>.985)return x;const N=Math.round(sr*.03)&~1,H=N/2,S=Math.round(sr*.007),out=new Float32Array(Math.ceil(x.length/r)+N),win=Float32Array.from({length:N},(_,i)=>.5-.5*Math.cos(2*Math.PI*i/N));let last=0;
  for(let o=0,first=true;o+N<out.length;o+=H,first=false){let p=Math.round(o*r);if(p+N+S>=x.length)break;
    if(!first){const want=last+H;let best=-1e9,at=p;for(let d=-S;d<=S;d+=3){const q=p+d;if(q<0||q+N>=x.length)continue;let s=0,e=1e-6;for(let i=0;i<H;i+=4){s+=x[want+i]*x[q+i];e+=x[q+i]*x[q+i]}s/=Math.sqrt(e);if(s>best){best=s;at=q}}p=at}
    for(let i=0;i<N;i++)out[o+i]+=x[p+i]*(first&&i<H?1:win[i]);last=p}
  return out};
// Przeglądarka puszcza dźwięk dopiero po dotknięciu strony, a iPhone zatrzymuje go po każdej przerwie
let dotyk=false;for(const z of['pointerdown','pointerup','touchend','keydown'])addEventListener(z,()=>{dotyk=true;ctx()},{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend().catch(()=>{}):ac.resume().catch(()=>{})});
const stop=()=>{turn++;try{src?.stop()}catch{}src=null};
window.GLOS={
  can:(t,name)=>!!parts(t,name),stop,ctx,gotowe:()=>dotyk&&!!ac&&ac.state==='running',
  // Zwraca obietnicę długości w sekundach; null, gdy w międzyczasie zaczęło się coś innego
  async play(t,rate=1,name,plec){stop();const me=turn,p=parts(t,name,plec);if(!p)throw 0;const a=ctx();
    const x=await Promise.all(p.map(clip));if(me!==turn)return null;
    const sr=a.sampleRate,y=x.map(c=>slow(c,rate,sr)),len=y.reduce((s,c)=>s+c.length,0);
    const b=a.createBuffer(1,len,sr);let o=0;for(const c of y){b.getChannelData(0).set(c,o);o+=c.length}
    src=a.createBufferSource();src.buffer=b;src.connect(a.destination);src.start();return len/sr},
  parts,count:Object.keys(G).length};
}
