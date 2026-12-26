'use strict';
// Rozwój bohatera: pięć cech rośnie od tego, co robisz, a za ich poziomy kupujesz umiejętności.
{
const Z=STAN;
const C={forza:{it:'La forza',pl:'Siła',jak:'Rośnie od ciosów i wygranych walk.',daje:'Każdy poziom: ciosy mocniejsze o 8%.',c:'#d8574a'},
 agilita:{it:'L’agilità',pl:'Zręczność',jak:'Rośnie od uników i szybkich odpowiedzi.',daje:'Każdy poziom: o 6% więcej czasu w walce i na unik.',c:'#7fb86a'},
 intelligenza:{it:'L’intelligenza',pl:'Inteligencja',jak:'Rośnie od zagadek, gier językowych i kart.',daje:'Każdy poziom: o 6% szybciej ładują się umiejętności.',c:'#7fb4e0'},
 sapienza:{it:'La sapienza',pl:'Wiedza',jak:'Rośnie od lekcji, powtórek i książek.',daje:'Każdy poziom: o 3% więcej doświadczenia.',c:'#e3bd66'},
 carisma:{it:'Il carisma',pl:'Charyzma',jak:'Rośnie od rozmów, scenek i historii.',daje:'Każdy poziom: ceny niższe o 2%.',c:'#cfa6ff'}};
// czyn = działa w walce pod klawiszem, stale = działa zawsze; cd = ile rund odpoczynku
const U={colpo:{kr:'Cios',it:'Il colpo potente',pl:'Potężny cios',c:'forza',od:1,kl:'Q',cd:4,d:'Następna dobra odpowiedź uderza potrójnie.'},
 tempo:{kr:'Czas',it:'Fermo il tempo',pl:'Zatrzymanie czasu',c:'agilita',od:1,kl:'W',cd:5,d:'Zegar staje do końca tego zadania.'},
 eco:{kr:'Echo',it:'L’eco',pl:'Echo',c:'intelligenza',od:1,kl:'E',cd:4,d:'Znika połowa złych odpowiedzi, a przy pisaniu pojawia się początek słowa.'},
 respiro:{kr:'Oddech',it:'Il respiro',pl:'Głęboki oddech',c:'sapienza',od:1,kl:'R',cd:9,d:'Odzyskujesz jedno serce.'},
 grido:{kr:'Okrzyk',it:'Il grido',pl:'Okrzyk',c:'carisma',od:1,kl:'T',cd:6,d:'Stwór się waha: następny jego atak przepada, a Ty zadajesz mały cios.'},
 furore:{it:'Il furore',pl:'Gorąca krew',c:'forza',od:3,d:'Pasek furii ładuje się o połowę szybciej.'},
 riflessi:{it:'I riflessi',pl:'Refleks',c:'agilita',od:3,d:'Udany unik oddaje cios.'},
 intuito:{it:'L’intuito',pl:'Przeczucie',c:'intelligenza',od:3,d:'W kartach i zagadkach w walce masz o jedną złą odpowiedź mniej i podpowiedź najlepszego ruchu.'},
 memoria:{it:'La memoria',pl:'Pamięć uczonego',c:'sapienza',od:3,d:'O 10% więcej doświadczenia za wszystko.'},
 mercante:{it:'L’affare',pl:'Żyłka do interesów',c:'carisma',od:3,d:'Ceny niższe o kolejne 10%.'}};
const MAX=10,prog=l=>8+l*6;// punkty z poziomu l na l+1
const poz=n=>{let l=0;while(l<MAX&&n>=prog(l)){n-=prog(l);l++}return{l,x:n,n:prog(l)}};
// kto grał wcześniej, dostaje cechy za to, co już zrobił
const zalazek=()=>{const g=Z.g,n=o=>Object.keys(o||{}).length,s=g.story||{},b=n(g.boss);if(g.cechy.start)return;const c={forza:n(g.beasts)*3+b*10,agilita:n(g.beasts)*2+b*4,intelligenza:n(g.zag)*2+n(g.best)*5,sapienza:n(g.done)*6+Math.min(40,Z.known().length>>1),carisma:n(s.s)*6+n(s.p)*4};for(const k in c)g.cechy[k]=Math.max(g.cechy[k]||0,Math.min(150,c[k]));g.cechy.start=1};
Z.cechy=()=>{zalazek();const o={};for(const k in C)o[k]=poz(Z.g.cechy[k]||0);return o};
Z.cecha=k=>{zalazek();return poz(Z.g.cechy[k]||0).l};
Z.punkty=()=>Object.values(Z.cechy()).reduce((a,x)=>a+x.l,0)-Object.keys(Z.g.umie).filter(k=>U[k]&&Z.g.umie[k]).reduce((a,k)=>a+(U[k].od>2?2:1),0);
Z.umie=k=>!!Z.g.umie[k];
Z.cwicz=(k,n)=>{zalazek();const a=Z.cecha(k);Z.g.cechy[k]=Math.min(480,(Z.g.cechy[k]||0)+n);const b=Z.cecha(k);if(b>a)Z.onCecha?.(C[k],b)};
Z.CECHY=C;Z.UMIE=U;
const sale=Z.sale,gain=Z.gain;Z.sale=()=>Math.min(60,sale()+2*Z.cecha('carisma')+(Z.umie('mercante')?10:0));Z.gain=(xp,c)=>gain(xp*(1+.03*Z.cecha('sapienza')+(Z.umie('memoria')?.1:0)),c);
window.CECHY=K=>{const {$,esc,spk,open,snd,say,toast}=K,D={};
Z.onCecha=(c,l)=>{toast(`${c.pl}: poziom ${l}. Masz punkt umiejętności, zajrzyj do karty bohatera (klawisz C).`,'gold');D.znak()};
D.znak=()=>{const b=$('#orbx');if(!b)return;const n=Math.max(0,Z.punkty()),mozna=Object.keys(U).some(k=>!Z.umie(k)&&Z.cecha(U[k].c)>=U[k].od&&n>=(U[k].od>2?2:1));b.classList.toggle('jest',mozna);b.querySelector('small').textContent=mozna?`+${n} pkt`:'poziom';b.setAttribute('aria-label',`Karta bohatera, poziom ${Z.level().l}, wolne punkty: ${n}`)};
D.okno=()=>{const c=Z.cechy(),n=Math.max(0,Z.punkty()),lv=Z.level();const karta=k=>{const u=U[k],cena=u.od>2?2:1,ma=Z.umie(k),ok=Z.cecha(u.c)>=u.od;return`<div class="um${ma?' ma':''}"><div class="rg"><b>${esc(u.pl)}</b>${u.kl?`<kbd>${u.kl}</kbd>`:'<small>działa stale</small>'}</div><p><i lang="it">${esc(u.it)}</i> ${spk(u.it)}</p><p>${esc(u.d)}${u.cd?` Odpoczynek: ${u.cd} rund.`:''}</p>${ma?'<p class="good">Umiesz</p>':ok?`<button type="button" class="btn sm" data-u="${k}"${n<cena?' disabled':''}>Naucz się (${cena} ${cena>1?'punkty':'punkt'})</button>`:`<p class="mute">Wymaga: ${C[u.c].pl} ${u.od}</p>`}</div>`};
  const e=open(`<p class="big">Poziom ${lv.l}, wolne punkty umiejętności: <b id="wp">${n}</b></p><div class="cechy">${Object.entries(C).map(([k,q])=>`<div class="ce"><div class="rg"><b>${q.pl}</b><span class="cl" style="color:${q.c}">${c[k].l}</span></div><p><i lang="it">${q.it}</i> ${spk(q.it)}</p><div class="hp" role="meter" aria-label="${q.pl}: ${c[k].x} z ${c[k].n} do następnego poziomu" aria-valuemin="0" aria-valuemax="${c[k].n}" aria-valuenow="${c[k].x}"><i style="width:${c[k].l>=MAX?100:100*c[k].x/c[k].n}%;background:${q.c}"></i></div><p class="tip">${q.jak} ${q.daje}</p></div>`).join('')}</div><h3>Umiejętności w walce</h3><div class="umie">${Object.keys(U).filter(k=>U[k].kl).map(karta).join('')}</div><h3>Umiejętności stałe</h3><div class="umie">${Object.keys(U).filter(k=>!U[k].kl).map(karta).join('')}</div>`,{title:'Karta bohatera',cls:'big'});
  e.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{const u=U[b.dataset.u];Z.g.umie[b.dataset.u]=1;Z.save();snd.win();say(u.it);D.okno();D.znak()})};
return D};
}
