// Czytelnia: książki z lukami, zadania po tekście i układanie zdań z poznanych słów. Treść jest w ksiazki.js i zdania.js.
{
const los=a=>a[Math.random()*a.length|0],mie=a=>{a=a.slice();for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const ODS=[0,1,3,7,16,35],pr=s=>s.replace(/’/g,"'"),W=RZECZY.W,gole=w=>pr(w).replace(/[.,;:!?…«»„”"()]/g,''),duza=s=>s[0].toUpperCase()+s.slice(1);
const slowa=s=>s.replace(/ [–-] /g,' ').split(/\s+/).map(gole).filter(Boolean),norm=s=>slowa(s).join(' ').toLowerCase();
const rzecz=id=>W[id].it.replace(/^(il|lo|la|i|gli|le) |^l'(?=\p{L})/u,'');
const RE={};for(const id in W)if(W[id].g)RE[id]=new RegExp(`(^|[ '«])(${rzecz(id)})(?=[ .,;:?!»]|$)`,'i');
const idy=it=>{const t=pr(it);return Object.keys(RE).filter(id=>RE[id].test(t))};
ZDANIA.BANK.forEach(b=>b.ids=idy(b.it));
const NARR=b=>!['camera','famiglia','mattina'].includes(b.id);// opisy nie mają kolejności zdarzeń

window.CZYTELNIA=K=>{
const {Z,$,esc,say,spk,can,snd,open,close,same,pl}=K,M={},lv=()=>Z.g.level,Q=()=>{const s=Z.g.story=Z.g.story||{};return s.q=s.q||{}},A=s=>[...document.querySelectorAll('#panel '+s)];
const ocen=(k,ok)=>{const q=Q(),s=q[k]||[0,0],d=Z.day();if(ok){if(s[1]<=d){const b=Math.min(5,s[0]+1);q[k]=[b,d+ODS[b]]}}else q[k]=[0,d]};
const KB=(b,i)=>`b|${b.id}|${i}`,gw=(b,i)=>Q()[KB(b,i)]?.[0]||0;
const gwiazdy=n=>`<span class="gwz" aria-label="${n} z 3 gwiazdek">${[1,2,3].map(i=>`<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M12 2l3 6.500 7 .8-5.200 4.800 1.400 7L12 17.600 5.800 21.100l1.400-7L2 9.300l7-.8z" fill="${i<=n?'#e3bd66':'none'}" stroke="#b08a3e" stroke-width="1.500"/></svg>`).join('')}</span>`;
const okl=b=>`<svg viewBox="0 0 64 84" class="okl" aria-hidden="true"><path d="M8 4h50v74H8q-5 0-5-5V9q0-5 5-5z" fill="${b.kol}"/><path d="M8 72h50v8H8q-5 0-5-4t5-4z" fill="#efe2c2"/><path d="M12 4v68" stroke="#0005" stroke-width="3"/><path d="M19 12h32v50H19z" fill="none" stroke="#e3bd66" stroke-width="1.500"/><path d="M35 22l4 9 9 6-9 6-4 9-4-9-9-6 9-6z" fill="#e3bd66"/></svg>`;

/* ---------- półka ---------- */
M.ile=()=>`Przeczytane: ${KSIAZKI.reduce((n,b)=>n+b.t2.filter((_,i)=>gw(b,i)).length,0)} z ${KSIAZKI.reduce((n,b)=>n+b.t2.length,0)}`;
M.polka=()=>{const cz=KSIAZKI.filter(b=>b.t2.length===1),op=KSIAZKI.filter(b=>b.t2.length>1);
  const kar=b=>`<button type="button" class="ksz" data-b="${b.id}">${okl(b)}<span><b lang="it">${esc(b.it)}</b><i>${esc(b.pl)}, ${b.poz}</i><small>${esc(b.op)}</small><span class="gwr">${b.t2.map((_,i)=>gwiazdy(gw(b,i))).join('')}</span></span></button>`;
  open(`<p>Czytasz po włosku i wstawiasz brakujące słowa. Tłumaczenie masz pod ręką, a po tekście czekają zadania. ${M.ile()}.</p><h3>Krótkie czytanki</h3><div class="polka">${cz.map(kar).join('')}</div><h3>Opowieści w dwóch częściach</h3><div class="polka">${op.map(kar).join('')}</div>`,{title:'Książki',cls:'big'});
  A('[data-b]').forEach(x=>x.onclick=()=>{const b=KSIAZKI.find(b=>b.id===x.dataset.b),i=b.t2.findIndex((_,i)=>!gw(b,i));if(b.t2.length===1||i===0)return M.czytaj(b,0);wybor(b)})};
const wybor=b=>{open(`<p>${esc(b.op)}</p><div class="opts">${b.t2.map((t,i)=>`<button type="button" class="opt" data-i="${i}"><span><b lang="it">${esc(t.it)}</b><br>${esc(t.pl)}</span>${gwiazdy(gw(b,i))}</button>`).join('')}</div><div class="acts"><button type="button" class="btn ghost" id="wr">Półka</button></div>`,{title:esc(b.it),cls:'big'});A('[data-i]').forEach(x=>x.onclick=()=>M.czytaj(b,+x.dataset.i));$('#wr').onclick=M.polka};

/* ---------- czytanie ---------- */
M.czytaj=(b,nr)=>{const t=b.t2[nr],luki=[],bl=new Set();let akt=0,tl=Z.g.tlum??(lv()<2),czyta=0,wyb=-1;
  t.z.forEach((z,i)=>z.cz.forEach((c,j)=>{if(c.g)luki.push({i,j,c,o:mie(c.o),ok:0,zle:0})}));
  const pelne=i=>luki.every(l=>l.i!==i||l.ok),kon=()=>luki.every(l=>l.ok);
  const zd=(z,i)=>`<span class="zc" lang="it" data-z="${i}">${z.cz.map((c,j)=>{if(c.g){const n=luki.findIndex(l=>l.i===i&&l.j===j);return luki[n].ok?`<b class="wst">${esc(c.g)}</b>`:`<button type="button" class="luk" data-n="${n}" aria-label="Luka ${n+1}">${n+1}</button>`}return c.pl?`<button type="button" class="nsl" data-s="${esc(c.t)}" data-p="${esc(c.pl)}">${esc(c.t)}</button>`:esc(c.t)}).join('')}</span>`;
  let k=0;const e=open(`<div class="ksiazka parch"><div class="kh"><label class="sw"><input type="checkbox" id="tl"${tl?' checked':''}> Tłumaczenie pod zdaniami</label></div><div id="tx"></div></div><div class="pasek" id="ps" aria-live="polite"></div>`,{title:esc(b.it),cls:'big czyt'});
  const tekst=()=>{k=0;$('#tx').className=tl?'zt':'';$('#tx').innerHTML=t.r.map(r=>`<h3 lang="it">${esc(r.it)}<small lang="pl">${esc(r.pl)}</small></h3><div class="akapit">${r.z.map(z=>{const i=k++;return`<div class="zdn">${zd(z,i)}${tl?`<small lang="pl">${esc(z.pl)}</small>`:' '}</div>`}).join('')}</div>`).join('');
    A('.luk').forEach(x=>{x.classList.toggle('akt',+x.dataset.n===akt);x.onclick=ev=>{ev.stopPropagation();akt=+x.dataset.n;wyb=-1;A('.luk').forEach(y=>y.classList.toggle('akt',y===x));pasek()}});
    A('.nsl').forEach(x=>x.onclick=ev=>{ev.stopPropagation();czyta++;say(x.dataset.s);nota(`<b lang="it">${esc(x.dataset.s)}</b>: ${esc(x.dataset.p)}`)});
    A('.zc').forEach(x=>x.onclick=()=>{const i=+x.dataset.z;czyta++;A('.zc').forEach(y=>y.classList.toggle('teraz',y===x));if(pelne(i))say(t.z[i].it);nota(esc(t.z[i].pl)+(pelne(i)?'':' <i>(posłuchasz po uzupełnieniu)</i>'))})};
  const nota=h=>{const n=$('#nt');if(n)n.innerHTML=h};
  const caly=async()=>{const me=++czyta;for(let i=0;i<t.z.length;i++){const x=document.querySelector(`#panel .zc[data-z="${i}"]`);if(me!==czyta||!x)return;A('.zc').forEach(y=>y.classList.toggle('teraz',y===x));x.scrollIntoView({block:'center',behavior:'smooth'});nota(esc(t.z[i].pl));const s=performance.now();await say(t.z[i].it);if(performance.now()-s<120)return;await new Promise(r=>setTimeout(r,250))}if(me===czyta)A('.zc').forEach(y=>y.classList.remove('teraz'))};
  const wstaw=()=>{const l=luki[akt];l.ok=1;snd.ok();const i=l.i;tekst();if(pelne(i)){czyta++;say(t.z[i].it);document.querySelector(`#panel .zc[data-z="${i}"]`).classList.add('teraz')}const n=[...luki.keys()].map(x=>(akt+x)%luki.length).find(x=>!luki[x].ok);if(n!=null)akt=n;wyb=-1;tekst();pasek(l.zle>1?`Tu pasuje <b lang="it">${esc(l.c.g)}</b>. ${esc(t.z[i].pl)}`:`<span class="good">${los(['Esatto!','Perfetto!','Bravo!'])}</span> ${esc(t.z[i].pl)}`);document.querySelector('#panel .luk.akt')?.scrollIntoView({block:'center',behavior:'smooth'})};
  const zle=()=>{const l=luki[akt];l.zle++;bl.add(akt);snd.no()};
  const pasek=(h='')=>{K.keys(null);const ps=$('#ps');if(kon()){ps.innerHTML=`<p id="nt">${h||'Cały tekst uzupełniony.'}</p><div class="acts"><button type="button" class="btn ghost" id="ca">Posłuchaj całości</button><button type="button" class="btn" id="nx">Zadania do tekstu</button></div>`;$('#ca').onclick=caly;$('#nx').onclick=()=>{czyta++;zadania(b,nr,bl.size)};return}
    const l=luki[akt],pisz=lv()>1,ile=luki.filter(l=>l.ok).length;ps.innerHTML=`<p id="nt">${h||'Kliknij zdanie, żeby zobaczyć tłumaczenie, albo podkreślone słowo, żeby poznać jego znaczenie.'}</p>${pisz?`<form class="kpis"><b class="nrl">${akt+1}</b><input id="ka" class="wide" lang="it" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${esc(l.c.g[0])}…" aria-label="Słowo do luki ${akt+1}"><button class="btn">Wstaw</button></form>`:`<div class="wybl"><b class="nrl">${akt+1}</b>${l.o.map((o,i)=>`<button type="button" class="opt" lang="it" data-o="${i}"${i===wyb?' disabled':''}><kbd>${i+1}</kbd>${esc(o)}</button>`).join('')}</div>`}<p class="count">Luki: ${ile} z ${luki.length}</p>`;
    if(pisz){const f=$('#ps form');f.onsubmit=ev=>{ev.preventDefault();const v=f.ka.value.trim();if(!v)return;if(same(v,l.c.g))return wstaw();zle();if(l.zle>1)return wstaw();f.ka.select();nota(`<span class="bad">Jeszcze nie.</span> ${esc(t.z[l.i].pl)}`)};if(!K.phone)f.ka.focus({preventScroll:true});return}
    const bs=A('#ps [data-o]'),ch=i=>{if(!bs[i]||bs[i].disabled)return;if(l.o[i]===l.c.g)return wstaw();zle();bs[i].disabled=true;bs[i].classList.add('bad');nota(`<span class="bad">To słowo tu nie pasuje.</span> ${esc(t.z[l.i].pl)}`)};bs.forEach((x,i)=>x.onclick=()=>ch(i));K.keys(ev=>{if(/^[1-3]$/.test(ev.key)){ev.preventDefault();ch(+ev.key-1)}})};
  $('#tl').onchange=x=>{tl=Z.g.tlum=x.target.checked;Z.save();tekst()};tekst();pasek()};

/* ---------- wspólne: jedno pytanie na ekran ---------- */
// kroki to lista {typ,...}; po pomyłce krok wraca raz jeszcze
const przebieg=(tyt,kroki,koniec)=>{const all=kroki.length;let done=0,err=[],s;
  const rama=h=>open(`<div class="post"><i style="width:${100*done/all}%"></i></div><p class="count">${done} z ${all}</p><div id="kq">${h}</div><div class="fb" id="fb" aria-live="polite"></div><div class="acts" id="acts"></div>`,{title:tyt,cls:'big'});
  const dalej=(t='Dalej')=>{$('#acts').innerHTML=`<button type="button" class="btn" id="nx">${t}</button>`;$('#nx').onclick=go;$('#nx').focus({preventScroll:true});$('#acts').scrollIntoView({block:'nearest'})};
  const wynik=(ok,o)=>{K.keys(null);if(ok){done++;snd.ok()}else{snd.no();err.push([o.pl,o.it]);if(!s.po)kroki.splice(Math.min(2,kroki.length),0,{...s,po:1});else done++}if(o.k&&!(ok&&s.po))ocen(o.k,ok);if(o.ids&&!s.po)for(const id of o.ids)if(Z.g.words[id])if(ok)Z.wordRate(id,true);else if(o.luka===id)Z.wordRate(id,false);Z.save();if(o.mow)say(o.mow);
    $('#fb').innerHTML=`<p class="${ok?'good':'bad'}"><b>${ok?los(['Esatto!','Perfetto!','Bravo!']):'Prawidłowo:'}</b> <span lang="it">${esc(o.it)}</span> ${spk(o.mow||o.it)}</p><p class="tip">${esc(o.pl)}</p>`;dalej()};
  const go=()=>{s=kroki.shift();if(!s)return koniec(err,all);TYP[s.typ](s)};
  const wybierz=(ask,opts,good,o)=>{let lock;rama(`${ask}<div class="opts dwa">${opts.map((x,i)=>`<button type="button" class="opt" lang="it" data-i="${i}"><kbd>${i+1}</kbd>${esc(x)}</button>`).join('')}</div>`);const bs=A('#kq .opt'),ch=i=>{if(lock||!bs[i])return;lock=1;bs.forEach((x,j)=>{x.disabled=true;if(opts[j]===good)x.classList.add('good');else if(j===i)x.classList.add('bad')});wynik(opts[i]===good,o)};bs.forEach((x,i)=>x.onclick=()=>ch(i));K.keys(e=>{if(/^[1-4]$/.test(e.key)){e.preventDefault();ch(+e.key-1)}})};
  const TYP={
   pyt(s){const q=s.q;wybierz(`<p class="ask" lang="it"><b>${esc(q.it)}</b> ${spk(q.it)}</p>${lv()<3?`<p class="tip">${esc(q.pl)}</p>`:''}`,mie([q.good,...q.zle]),q.good,{it:q.good,pl:q.pl})},
   // zdanie z wyjętym rzeczownikiem, który znasz
   luka(s){const z=s.z,id=s.id,g=pr(z.it).match(RE[id])[2],i=pr(z.it).search(RE[id])+pr(z.it).match(RE[id])[1].length,inne=mie(K.znane().filter(x=>!z.ids.includes(x)&&W[x].g===W[id].g&&!W[x].many&&/^[aeiou]/i.test(rzecz(x))===/^[aeiou]/i.test(g))).slice(0,3).map(rzecz);
     wybierz(`<p class="ask">${esc(z.pl)}</p><p class="zd" lang="it">${esc(z.it.slice(0,i))}<span class="gap">……</span>${esc(z.it.slice(i+g.length))}</p>`,mie([g.toLowerCase(),...inne]),g.toLowerCase(),{...z,mow:z.it,luka:id})},
   szyk(s){uloz(s,`<p class="ask">Ułóż po włosku: <b>${esc(s.z.pl)}</b></p>`)},
   sluch(s){uloz(s,`<p class="ask">Posłuchaj i ułóż zdanie. ${spk(s.z.it)}</p>${lv()?'':`<p class="tip">${esc(s.z.pl)}</p>`}`);say(s.z.it)},
   pisz(s){const z=s.z;let lock;rama(`<p class="ask">Napisz po włosku: <b>${esc(z.pl)}</b></p>${z.ids?.length?`<p class="tip">Twoje słowa: ${z.ids.map(i=>`<span lang="it">${esc(W[i].it)}</span>`).join(', ')}</p>`:''}<form class="kpis"><input id="ka" class="wide" lang="it" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Zdanie po włosku"><button class="btn">Sprawdź</button></form>`);K.keys(null);const f=$('#kq form');f.onsubmit=e=>{e.preventDefault();const v=f.ka.value.trim();if(lock||!v)return;lock=1;f.ka.disabled=true;f.querySelector('button').hidden=true;wynik(!!same(norm(v),norm(z.it))||!!z.alt&&!!same(norm(v),norm(z.alt)),{...z,mow:z.it})};f.ka.focus({preventScroll:true})},
   pary(s){const L=mie(s.p),R=mie(s.p);let a,b,left=L.length;rama(`<p class="ask">Połącz słowa z tekstu z ich znaczeniem.</p><div class="pary"><div>${L.map(x=>`<button type="button" class="opt" lang="it" data-a="${s.p.indexOf(x)}" aria-pressed="false">${esc(x.it)}</button>`).join('')}</div><div>${R.map(x=>`<button type="button" class="opt" data-b="${s.p.indexOf(x)}" aria-pressed="false">${esc(x.pl)}</button>`).join('')}</div></div>`);K.keys(null);
     const spr=()=>{if(!a||!b)return;const x=a,y=b;a=b=null;for(const q of[x,y])q.setAttribute('aria-pressed','false');if(x.dataset.a===y.dataset.b){for(const q of[x,y]){q.disabled=true;q.classList.add('good')}snd.ok();say(s.p[x.dataset.a].it);if(!--left){done++;dalej()}}else{snd.no();err.push([s.p[x.dataset.a].pl,s.p[x.dataset.a].it]);for(const q of[x,y]){q.classList.add('bad');setTimeout(()=>q.classList.remove('bad'),500)}}};
     A('[data-a]').forEach(q=>q.onclick=()=>{A('[data-a]').forEach(o=>o.setAttribute('aria-pressed',o===q));a=q;spr()});A('[data-b]').forEach(q=>q.onclick=()=>{A('[data-b]').forEach(o=>o.setAttribute('aria-pressed',o===q));b=q;spr()})},
   kolej(s){const m=mie(s.l.map((z,i)=>({z,i})));let n=0,bad=0;rama(`<p class="ask">Co było najpierw? Klikaj zdarzenia po kolei.</p><div class="opts">${m.map((x,i)=>`<button type="button" class="opt" data-i="${i}"><b class="nrl"></b><span><span lang="it">${esc(x.z.it)}</span>${lv()<2?`<small lang="pl">${esc(x.z.pl)}</small>`:''}</span></button>`).join('')}</div>`);K.keys(null);
     A('#kq .opt').forEach((x,i)=>x.onclick=()=>{if(m[i].i===n){n++;x.disabled=true;x.classList.add('good');x.querySelector('.nrl').textContent=n;snd.ok();say(m[i].z.it);if(n===m.length){done++;$('#fb').innerHTML=`<p class="good"><b>${los(['Esatto!','Perfetto!','Bravo!'])}</b> Tak potoczyła się ta historia.</p>`;dalej()}}else{snd.no();if(!bad++)err.push([s.l[n].pl,s.l[n].it]);x.classList.add('bad');setTimeout(()=>x.classList.remove('bad'),500)}})}};
  // układanie z kafelków; pierwsze słowo już stoi, dzięki czemu szyk jest jednoznaczny
  const uloz=(s,ask)=>{const z=s.z,ws=slowa(z.it),cel=ws.slice(1),pul=lv()?mie(s.pul||[]).filter(w=>!ws.some(x=>x.toLowerCase()===w)).slice(0,lv()>1?2:1):[],t=mie([...cel,...pul].map(w=>({w})));let l=[],lock;rama(`${ask}${pul.length?`<p class="tip">${pul.length>1?'Dwa słowa są':'Jedno słowo jest'} zbędne.</p>`:''}<div class="line" id="kl"></div><div class="tiles" id="kt"></div>`);K.keys(null);
    const rys=()=>{$('#kl').innerHTML=`<span class="tile st" lang="it">${esc(ws[0])}</span>`+l.map((x,i)=>`<button type="button" class="tile" lang="it" data-l="${i}">${esc(x.w)}</button>`).join('');$('#kt').innerHTML=t.map((x,i)=>`<button type="button" class="tile" lang="it" data-t="${i}"${lock||l.includes(x)?' disabled':''}>${esc(x.w)}</button>`).join('');
      A('#kl [data-l]').forEach(x=>x.onclick=()=>{if(!lock){l.splice(+x.dataset.l,1);rys()}});A('#kt [data-t]').forEach(x=>x.onclick=()=>{if(lock)return;l.push(t[+x.dataset.t]);if(l.length===cel.length)lock=1;rys();if(lock){const r=norm([ws[0],...l.map(x=>x.w)].join(' ')),ok=r===norm(z.it)||!!z.alt&&r===norm(z.alt);$('#kl').classList.add(ok?'right':'wrong');wynik(ok,{...z,mow:z.it})}})};rys()};
  go()};

/* ---------- zadania po tekście ---------- */
const dl=z=>slowa(z.it).length;
const zadania=(b,nr,bl)=>{const t=b.t2[nr],n=t.z.length,kr=mie(t.z.map((z,i)=>({k:`s|${b.id}|${nr}|${i}`,it:z.it,pl:z.pl})).filter(z=>dl(z)>3&&dl(z)<10&&!/[«»]/.test(z.it))).slice(0,3),pul=[...new Set(t.z.flatMap(z=>slowa(z.it)))].filter(w=>/^\p{Ll}{3,}$/u.test(w));
  const ev=[0,1,2,3].map(i=>t.z[Math.min(n-1,Math.round(1+i*(n-2)/3))]),kroki=[{typ:'pary',p:mie([...new Map(t.sl.map(s=>[s.it,s])).values()]).slice(0,5)},...t.q.map(q=>({typ:'pyt',q})),...kr.map((z,i)=>({typ:i===2&&can(z.it)?'sluch':lv()>2?'pisz':'szyk',z,pul}))];if(NARR(b))kroki.push({typ:'kolej',l:ev});
  przebieg(esc(b.it),kroki,(err,all)=>{const e=err.length+bl,g=e<2?3:e<6?2:1,k=KB(b,nr),old=gw(b,nr);Q()[k]=[Math.max(g,old),Z.day()];const up=Z.gain(old?15:35,old?4:12+g*3),box=Z.mark('game');Z.save();snd.win();
    const dn=b.t2[nr+1]?[b,nr+1]:(()=>{for(const x of KSIAZKI)for(let i=0;i<x.t2.length;i++)if(!gw(x,i))return[x,i]})();
    open(`<div class="prize"><h3>Tekst przeczytany</h3><p class="gwd">${gwiazdy(g)}</p><p>+${old?4:12+g*3} monet${up?`, poziom ${Z.level().l}!`:''}${box?', skrzynia dnia +40 monet':''}</p><p>Zdania z tej książki trafiły do gry „Zdania z moich słów”.</p>${K.errList(err)}<div class="acts">${dn?`<button type="button" class="btn" id="nx" data-first>${dn[0]===b?'Czytam dalej':'Następna książka'}</button>`:''}<button type="button" class="btn ghost" id="wr">Półka</button><button type="button" class="btn ghost" id="zd">Zdania z moich słów</button></div></div>`,{title:esc(b.it),cls:'big'});if(dn)$('#nx').onclick=()=>M.czytaj(...dn);$('#wr').onclick=M.polka;$('#zd').onclick=M.zdania})};

/* ---------- zdania z poznanych słów ---------- */
const START=['casa','porta','pane','gatto','cane','libro','tavolo','mare','chiave','mela'];
K.znane=()=>{const k=Z.known().filter(id=>W[id].g&&!W[id].b);return k.length<6?[...new Set([...k,...START])]:k};
const zgodny=(a,g)=>ODMIANA.forma(a,g,0);
// układa nowe zdanie ze wzoru; wynik ma id użytych rzeczy, żeby zaliczyć im powtórkę
M.nowe=()=>{const zn=new Set(K.znane()),R=ZDANIA.RZ.filter(r=>zn.has(r[0]));for(let pr0=0;pr0<30;pr0++){let[tg,wi,wp]=los(ZDANIA.WZ),c=mie(R.filter(r=>[...r[3]].some(x=>tg.includes(x)))),dw=wi.includes('&');if(c.length<(dw?2:1))continue;
    const[a,b]=c,mn=r=>W[r[0]].pl.split(',')[0].replace(/ \(.*/,''),rod={m:1,z:2,n:3,p:4}[a[2]],p=los(ZDANIA.PRZ.rwz),x=(s,q,r)=>s.replace('#',W[q[0]].it).replace('&',r?W[r[0]].it:'').replace('*',zgodny(p[0],W[a[0]].g));
    if(dw&&[a,b].every(r=>W[r[0]].g==='f'))wi=wi.replace('amici','amiche');let pl=wp.replace('%',a[1]).replace('@',mn(a)).replace('^',b?.[1]).replace('~',b?mn(b):'').replace('+',p[rod]);if(rod===4)pl=pl.replace('jest','są').replace('kosztuje','kosztują');
    return{it:duza(x(wi,a,b)),pl:duza(pl),ids:dw?[a[0],b[0]]:[a[0]],...(dw?{alt:duza(x(wi,b,a))}:{}),wz:1}}return null};
M.pula=()=>{const zn=new Set(K.znane()),mx=K.maxLes(),o=[];const d=z=>{const n=dl(z);if(n>2&&n<11&&!/[«»…{]/.test(z.it))o.push(z)};
  for(const b of ZDANIA.BANK)if(b.od<=mx&&b.ids.every(i=>zn.has(i)))d({...b,typ0:'bank'});
  for(const id of zn)d({k:'s|w|'+id,it:W[id].ex,pl:W[id].exPl,ids:idy(W[id].ex).filter(i=>zn.has(i)),typ0:'slowo'});
  for(const b of KSIAZKI)b.t2.forEach((t,i)=>{if(gw(b,i))t.z.forEach((z,j)=>d({k:`s|${b.id}|${i}|${j}`,it:z.it,pl:z.pl,ids:idy(z.it).filter(i=>zn.has(i)),typ0:'ksiazka'}))});
  for(const id in Z.db.c){const c=K.T.cards[id];if(c)d({k:'s|c|'+id,it:c.it,pl:c.pl,ids:[],typ0:'lekcja'})}return o};
M.stan=()=>{const p=M.pula(),q=Q();return{n:p.length,ok:p.filter(z=>q[z.k]?.[0]>=2).length,due:p.filter(z=>q[z.k]&&q[z.k][1]<=Z.day()).length,zn:K.znane().length}};
const partia=n=>{const p=mie(M.pula()),q=Q(),d=Z.day(),r=[],jest=new Set(),wez=(l,m)=>{for(const z of l){if(m<=0)return;const t=norm(z.it);if(jest.has(t))continue;jest.add(t);r.push(z);m--}};
  wez(p.filter(z=>q[z.k]&&q[z.k][1]<=d).sort((a,b)=>q[a.k][0]-q[b.k][0]),4);const nw=p.filter(z=>!q[z.k]);wez(nw.filter(z=>z.typ0==='bank'),3);wez(nw.filter(z=>z.typ0!=='bank'),2);for(let i=0;i<20&&r.length<n;i++){const z=M.nowe();if(z)wez([z],1)}wez(p,n-r.length);return mie(r).slice(0,n)};
M.zdania=()=>{const N=10,l=partia(N),pul=[...new Set(l.flatMap(z=>slowa(z.it)))].filter(w=>/^\p{Ll}{2,}$/u.test(w));let slu=0;
  const kroki=l.map(z=>{const g=(z.ids||[]).filter(i=>!W[i].many),x=Math.random(),L=lv();let typ=g.length&&x<[.45,.35,.2,.1][L]?'luka':x>[1,.85,.5,.35][L]?'pisz':'szyk';if(typ==='szyk'&&slu<3&&x>.6&&can(z.it)&&dl(z)<8){typ='sluch';slu++}return{typ,z,id:los(g),pul}});
  przebieg('Zdania z moich słów',kroki,err=>{const s=M.stan();K.endGame('zdania',Math.max(10,N*10-err.length*10),`<p>Gotowe zdania z Twoich słów: ${s.n}, opanowane na dłużej: ${s.ok}. Do tego wzory układają stale nowe z ${pl(s.zn,'1 rzeczy','%n rzeczy','%n rzeczy').replace('%n',s.zn)} w Twoim dzienniku. Każde nowe słowo z mapy i każda książka dokładają kolejne.</p>`+K.errList(err))})};
return M};
}
