// Nowe zadania walki i gry „Zwroty i odpowiedzi": słowo z liter, zwrot, odpowiedź na pytanie, przeciwieństwo, liczba, intruz, pamięć i nowe słowo.
// Każde zadanie: (el, f, id, end). f.po mówi, co pokazać, gdy skończy się czas; end(ok, {...}) jak w dziennik.js.
window.ZADANIA=(K,H)=>{
const {Z,esc,say,spk,shuffle}=K,W=RZECZY.W,ORDER=RZECZY.ORDER,{wybor,ukl,bezR,pokaz,word}=H,LV=()=>Z.g.level,ZW=ZWROTY.ZW,OD=ZWROTY.OD,Q={};
const ile=()=>LV()?3:2,krot=t=>t.split(',')[0];
// Słowa, które można ułożyć z liter
Q.literki=id=>{const n=bezR(W[id]);return/^[\p{L}]{3,9}$/u.test(n)?n:''};
// Dobiera zwrot albo pytanie, którego dawno nie było
Q.zwrot=()=>{const z=Z.swieze(ZW,z=>'z:'+z.id)[0];Z.uzyte('z:'+z.id);return z};
Q.para=()=>{const o=Z.swieze(OD,o=>'o:'+o.id)[0];Z.uzyte('o:'+o.id);return o};
// Tematy, które wyraźnie się różnią, więc intruz jest tylko jeden
const TEM={'Jedzenie i stół':'j',Jedzenie:'j','Zwierzęta':'z','Budynki i miasto':'m','Podróż i miasto':'m','Ludzie i rodzina':'l','Ciało i zdrowie':'c','Czas i pogoda':'t','Czynności':'v'},NAZ={j:'jedzenie',z:'zwierzęta',m:'miasto',l:'ludzie',c:'ciało',t:'czas i pogoda',v:'czynności'};
Q.intruz=()=>{const g={},zn=Z.g.words;for(const[n,ids]of H.TOPICS)if(TEM[n])for(const i of ids)if(zn[i]&&W[i])(g[TEM[n]]=g[TEM[n]]||new Set()).add(i);const d=shuffle(Object.keys(g).filter(k=>g[k].size>2));if(!d.length)return null;const a=d[0],b=shuffle(Object.keys(g).filter(k=>k!==a))[0];if(!b)return null;return{a,b,o:Z.swieze([...g[a]]).slice(0,ile()),x:Z.swieze([...g[b]])[0]}};
Q.nowe=()=>{const w=ORDER.filter(i=>W[i].b&&!Z.g.words[i]);if(!w.length)return'';const t={};for(const[n,ids]of RZECZY.TEM)t[n]=ids.filter(i=>Z.g.words[i]).length/ids.length;return w.map(i=>[t[W[i].b]||0,Math.random(),i]).sort((a,b)=>a[0]-b[0]||a[1]-b[1])[0][2]};
Q.ZAD={
  litery:(el,f,id,end)=>{const w=W[id],n=Q.literki(id).toLowerCase(),L=[...n],po=f.po={id,html:`<p class="wit">${word(w)} ${spk(w.it)}</p><p class="wpl">${esc(w.pl)}</p>`,say:w.it};if(LV()>1)L.push('aeiorst'[Math.random()*7|0]);
    ukl(el,`<p class="ask">Złóż słowo z liter: <b>${esc(w.pl)}</b></p>`,L,l=>l.join('')===n,ok=>end(ok,po),{ile:n.length,cls:'lit',pusto:'Klikaj litery po kolei'})},
  zwrot:(el,f,id,end)=>{const z=f.zw=f.zwrot||Q.zwrot(),po=f.po={od:1,id:'',html:pokaz(z.it,z.pl),say:z.it},n=z.it.split(' ').length;f.zwrot=null;
    if(LV()>0&&n>2&&n<9&&Math.random()<(LV()>1?.6:.35))return ukl(el,`<p class="ask">Jak to powiesz? <b>${esc(z.pl)}</b></p>`,z.it.replace(/[.!?…]+$/,'').split(' '),(l,s)=>K.same(l.join(' '),s.join(' ')),ok=>end(ok,po));
    const o=[...shuffle(ZW.filter(q=>q.t===z.t&&q!==z)),...shuffle(ZW.filter(q=>q.t!==z.t))].filter(q=>q.it!==z.it&&q.pl!==z.pl).slice(0,ile());
    wybor(el,`<p class="ask">Jak to powiesz? <b>${esc(z.pl)}</b></p>`,shuffle([{t:z.it,ok:1},...o.map(q=>({t:q.it}))]),ok=>end(ok,po))},
  replika:(el,f,id,end)=>{const o=f.para||Q.para(),po=f.po={od:1,id:'',html:`<p class="wpl" lang="it">${esc(o.q)}</p>`+pokaz(o.a,o.ap),say:o.a};f.para=null;say(o.q);
    wybor(el,`<p class="ask">Co odpowiesz? ${spk(o.q,'Jeszcze raz')}</p><p class="zd" lang="it">${esc(o.q)}</p>${LV()<2?`<p class="wpl">${esc(o.qp)}</p>`:''}`,shuffle([{t:o.a,ok:1},...o.z.map(t=>({t}))]),ok=>end(ok,po))},
  przeciw:(el,f,id,end)=>{const w=W[id],p=W[w.op],o=shuffle(ORDER.filter(k=>k!==id&&k!==w.op&&W[k].b===p.b&&W[k].pl!==p.pl)).sort((a,b)=>!!Z.g.words[b]-!!Z.g.words[a]).slice(0,ile()),po=f.po={od:1,id:'',html:`<p class="wit">${word(w)}, ${word(p)} ${spk(p.it)}</p><p class="wpl">${esc(w.pl)}, ${esc(p.pl)}</p>`,say:p.it};
    wybor(el,`<p class="ask">Powiedz na odwrót: <b lang="it">${esc(w.it)}</b></p>${LV()<2?`<p class="wpl">${esc(w.pl)}</p>`:''}`,shuffle([{t:p.it,ok:1},...o.map(k=>({t:W[k].it}))]),ok=>end(ok,po))},
  liczba:(el,f,id,end)=>{const top=[20,100,1000,2000][LV()],n=2+Math.floor(Math.pow(Math.random(),top>500?1.6:1)*(top-2)),t=SLOWA.num(n)+' euro',po=f.po={od:1,id:'',html:pokaz(t,n+' euro'),say:t},s=new Set([n]);say(t);
    for(let k=0;s.size<ile()+1&&k<60;k++){const m=n+[1,-1,10,-10,2,-2,7,-7,30,100,-100][Math.random()*11|0];if(m>0&&m<=top*1.1)s.add(m)}
    wybor(el,`<p class="ask">Ile monet żąda stwór? ${spk(t,'Jeszcze raz')}</p>${LV()<1||!K.can?.(t)?`<p class="zd" lang="it">${esc(t)}</p>`:''}`,shuffle([...s].map(m=>({t:m+' euro',pl:1,ok:m===n}))),ok=>end(ok,po))},
  intruz:(el,f,id,end)=>{const q=f.in,po=f.po={od:1,id:'',html:`<p class="wit">${word(W[q.x])} ${spk(W[q.x].it)}</p><p class="wpl">${esc(W[q.x].pl)}. Reszta to ${NAZ[q.a]}: ${q.o.map(k=>`<span lang="it">${esc(W[k].it)}</span>`).join(', ')}.</p>`,say:W[q.x].it};
    wybor(el,'<p class="ask">Które słowo nie pasuje do reszty?</p>',shuffle([{t:W[q.x].it,ok:1},...q.o.map(k=>({t:W[k].it}))]),ok=>end(ok,po))},
  pamiec:(el,f,id,end)=>{const n=[4,4,5,6][LV()],L=[];for(const k of Z.swieze(Z.known()))if(L.length<n&&!L.some(q=>W[q].pl===W[k].pl))L.push(k);const x=L[Math.random()*L.length|0],po=f.po={id:x,html:`<p class="wit">${word(W[x])} ${spk(W[x].it)}</p><p class="wpl">${esc(W[x].pl)}</p>`,say:W[x].it},zn=k=>`<span lang="it">${esc(W[k].it)}</span>`;
    let raz;const dalej=()=>{if(raz||!el.isConnected||!el.querySelector('#pam'))return;raz=1;f.start?.();const o=shuffle(ORDER.filter(k=>!L.includes(k)&&Z.g.words[k]&&W[k].pl!==W[x].pl)).slice(0,ile());wybor(el,`<p class="ask">Którego słowa brakuje?</p><p class="kart">${shuffle(L.filter(k=>k!==x)).map(zn).join('')}</p>`,shuffle([{t:W[x].it,ok:1},...o.map(k=>({t:W[k].it}))]),ok=>end(ok,po))};
    f.stop?.();K.D.key=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();dalej()}};K.D.eco=null;el.innerHTML=`<p class="ask">Zapamiętaj te słowa. Zaraz jedno zniknie.</p><p class="kart">${L.map(zn).join('')}</p><div class="acts"><button type="button" class="btn sm" id="pam">Pamiętam</button></div>`;el.querySelector('#pam').onclick=dalej;setTimeout(dalej,[9000,7000,6000,5000][LV()])},
  nowe:(el,f,id,end)=>{const k=f.nw,w=W[k];K.D.learn(k,true);f.lag=1;f.po={id:k,html:pokaz(w.ex,w.exPl),say:w.it};f.stop?.();K.D.eco=null;say(w.it);
    let raz;const dalej=()=>{if(raz||!el.isConnected)return;raz=1;f.start?.();const o=shuffle(ORDER.filter(q=>q!==k&&W[q].b===w.b&&W[q].pl!==w.pl)).slice(0,ile());wybor(el,`<p class="ask">Co znaczy <b lang="it">${esc(w.it)}</b>?</p>`,shuffle([{t:w.pl,ok:1,pl:1},...o.map(q=>({t:W[q].pl,pl:1}))]),ok=>end(ok,{...f.po,cicho:ok}))};
    K.D.key=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();dalej()}};el.innerHTML=`<p class="ask">Nowe słowo. Stwór czeka, aż je zapamiętasz.</p><p class="wit">${word(w)} ${spk(w.it)}</p><p class="wpl">${esc(w.pl)}</p><p class="tip"><span lang="it">${esc(w.ex)}</span> ${esc(w.exPl)}</p><div class="acts"><button type="button" class="btn sm" id="pam">Pamiętam</button></div>`;el.querySelector('#pam').onclick=dalej}
};
return Q};
