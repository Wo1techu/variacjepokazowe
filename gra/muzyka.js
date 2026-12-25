// Cicha muzyka w tle: miasta i wnętrza albo lochy i walka. Przycicha, gdy ktoś mówi.
{
let glos=.4,utwor='',buf=null,src=null,gain=null,nast=0,cisza=0,okno=false,nr=0;
const poziom=()=>{if(!gain)return;const a=GLOS.ctx(),mowi=performance.now()<cisza;gain.gain.setTargetAtTime(glos*glos*1.5*(mowi?.3:okno?.65:1),a.currentTime,mowi?.12:.7)};
const zgas=()=>{const g=gain,s=src,a=GLOS.ctx();src=gain=null;if(!s)return;s.onended=null;g.gain.setTargetAtTime(0,a.currentTime,.5);try{s.stop(a.currentTime+2.5)}catch{}};
const wczytaj=async n=>{const r=await fetch(`gra/muzyka/${n}.mp3`);if(!r.ok)throw 0;const b=await r.arrayBuffer(),O=window.OfflineAudioContext||window.webkitOfflineAudioContext,o=new O(2,1,32000);return new Promise((ok,no)=>{const p=o.decodeAudioData(b,ok,no);p?.catch?.(no)})};
const start=()=>{const a=GLOS.ctx();gain=a.createGain();gain.gain.value=0;src=a.createBufferSource();src.buffer=buf;src.connect(gain).connect(a.destination);src.onended=()=>{src=gain=null;nast=performance.now()+12000+Math.random()*14000};src.start();poziom()};
window.MUZYKA={
  // Wołane co sekundę: jaki utwór pasuje do miejsca, głośność 0-1, czy otwarte jest okno
  takt(n,v,o){glos=v;okno=o;if(!v||!GLOS.gotowe()){if(src&&!v)zgas();return}
    if(n!==utwor){utwor=n;zgas();buf=null;nast=0;const me=++nr;wczytaj(n).then(b=>{if(me===nr)buf=b}).catch(()=>{if(me===nr){utwor='';nast=performance.now()+20000}});return}
    if(!src&&buf&&performance.now()>nast)start();else poziom()},
  scisz(s){cisza=performance.now()+s*1000+250;poziom()},
  get stan(){return{utwor,gra:!!src,moc:gain?gain.gain.value:0}}};
}
