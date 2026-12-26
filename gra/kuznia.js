// Cztery zabawy z budowaniem zdań: kuźnia czasowników, łańcuch słów, krosno zgody i zgubione przyimki. Każda pozycja wraca w rosnących odstępach.
{
const {V,TENSES}=SLOWA;
// dopełnienia do czasowników: pierwsze pasuje do każdego czasu
const DOP={essere:['a casa|być w domu','in ritardo|być spóźnionym'],avere:['fame|być głodnym, mieć głód','un cane|mieć psa'],andare:['al mercato|iść na targ','a casa|iść do domu'],fare:['colazione|jeść śniadanie','una domanda|zadać pytanie'],
volere:['un caffè|chcieć kawy','dormire|chcieć spać'],potere:['entrare|móc wejść','aspettare|móc poczekać'],dovere:['pagare|musieć zapłacić','lavorare|musieć pracować'],mangiare:['il pane|jeść chleb','una mela|jeść jabłko'],parlare:['italiano|mówić po włosku','con la nonna|rozmawiać z babcią'],
prendere:['il treno|jechać pociągiem','un gelato|brać lody'],bere:['l’acqua|pić wodę','un tè|pić herbatę'],venire:['con Marco|przyjść z Markiem','alla festa|przyjść na przyjęcie'],stare:['bene|czuć się dobrze','a casa|siedzieć w domu'],dire:['la verità|mówić prawdę','ciao a tutti|mówić wszystkim cześć'],
abitare:['a Roma|mieszkać w Rzymie','in campagna|mieszkać na wsi'],lavorare:['in città|pracować w mieście','molto|dużo pracować'],comprare:['i biglietti|kupić bilety','il formaggio|kupić ser'],arrivare:['in orario|przyjechać punktualnie','alla stazione|dotrzeć na dworzec'],leggere:['un libro|czytać książkę','il giornale|czytać gazetę'],
capire:['la domanda|rozumieć pytanie','tutto|rozumieć wszystko'],uscire:['di casa|wyjść z domu','con gli amici|wychodzić z przyjaciółmi'],scrivere:['una lettera|pisać list','a un amico|pisać do przyjaciela'],vedere:['il mare|widzieć morze','un film|oglądać film'],aprire:['la porta|otworzyć drzwi','il negozio|otwierać sklep'],
chiudere:['la finestra|zamknąć okno','la porta|zamknąć drzwi'],dormire:['bene|dobrze spać','in albergo|spać w hotelu'],finire:['il lavoro|skończyć pracę','i compiti|skończyć lekcje'],partire:['per Napoli|wyjechać do Neapolu','la mattina presto|wyjeżdżać wcześnie rano'],sapere:['la risposta|znać odpowiedź','tutto|wiedzieć wszystko'],preferire:['il tè|woleć herbatę','restare a casa|woleć zostać w domu'],dare:['una mano|pomagać, dać rękę','un regalo a Giulia|dać Giulii prezent']};
const VK=Object.keys(DOP),KIEDY={pres:['','teraz'],pass:['Ieri','wczoraj'],impf:['Una volta','kiedyś, dawniej'],futu:['Domani','jutro'],cond:['Con più tempo','mając więcej czasu']};
const BEZ={pass:['potere','volere','dovere','sapere','stare','abitare'],futu:['abitare'],cond:['essere','avere','sapere','stare','dovere','abitare','capire','arrivare']};
const KTO=[[['Io','ja']],[['Tu','ty']],[['Lui','on'],['Lei','ona'],['Marco','Marco'],['Giulia','Giulia']],[['Noi','my'],['Io e Anna','ja i Anna']],[['Voi','wy'],['Tu e Marco','ty i Marco']],[['Loro','oni'],['I bambini','dzieci'],['Marco e Giulia','Marco i Giulia']]];
const KON={are:'-o, -i, -a, -iamo, -ate, -ano',ere:'-o, -i, -e, -iamo, -ete, -ono',ire:'-o, -i, -e, -iamo, -ite, -ono'};
const CO={pres:v=>V[v][1]&&!'mangiare'.includes(v)?`${v} odmienia się po swojemu, więc zapamiętaj całość.`:`Końcówki czasowników na -${v.slice(-3)}: ${KON[v.slice(-3)]}.`,
 pass:v=>`Czas złożony: ${V[v][2]==='e'?'essere, bo to ruch albo zmiana stanu':'avere'} + ${V[v][3]}.${V[v][2]==='e'?' Po essere końcówka zmienia się jak w przymiotniku.':''}`,impf:()=>'Dawny zwyczaj albo tło: -vo, -vi, -va, -vamo, -vate, -vano.',futu:()=>'Przyszłość: -ò, -ai, -à, -emo, -ete, -anno.',cond:()=>'Tryb przypuszczający: -ei, -esti, -ebbe, -emmo, -este, -ebbero.'};

// związki wyrazów: czasownik, reszta, po polsku, czasowniki-pułapki, inne czasowniki, które też pasują
const ZW=`fare|colazione|jeść śniadanie|mangiare avere|
avere|fame|być głodnym|essere fare|
prendere|il treno|jechać pociągiem|andare fare|perdere aspettare
fare|una domanda|zadać pytanie|dare chiedere|
avere|sete|chcieć pić|essere volere|
dire|la verità|mówić prawdę|parlare fare|sapere
fare|la spesa|robić zakupy spożywcze|andare comprare|
andare|a piedi|iść pieszo|fare camminare|
avere|ragione|mieć rację|essere fare|dare
fare|una foto|zrobić zdjęcie|prendere dare|guardare
avere|fretta|spieszyć się|essere fare|
chiedere|scusa|przepraszać|dire fare|
aspettare|l’autobus|czekać na autobus|guardare stare|prendere perdere
avere|sonno|być sennym|essere stare|
fare|la doccia|brać prysznic|prendere avere|
dare|una mano|pomagać, dać rękę|fare prendere|chiedere
andare|in vacanza|jechać na wakacje|fare prendere|essere
avere|paura|bać się|essere stare|fare
fare|una passeggiata|iść na spacer|andare prendere|
prendere|una decisione|podjąć decyzję|fare dare|
ascoltare|la musica|słuchać muzyki|sentire guardare|fare
perdere|la pazienza|stracić cierpliwość|prendere dare|avere
andare|d’accordo|dogadywać się|essere fare|essere
stare|attento|uważać|fare avere|essere
fare|attenzione|zwracać uwagę|avere dare|
prendere|il sole|opalać się|fare stare|guardare
avere|vent’anni|mieć dwadzieścia lat|essere fare|
dire|una bugia|skłamać|fare parlare|
cercare|lavoro|szukać pracy|guardare fare|avere cambiare perdere
giocare|a carte|grać w karty|suonare fare|
suonare|la chitarra|grać na gitarze|giocare fare|
andare|a letto|kłaść się spać|fare stare|essere mettere
stare|zitto|być cicho|avere fare|essere
mettere|in ordine|uporządkować|fare dare|
cambiare|idea|zmienić zdanie|fare prendere|avere
avere|bisogno di aiuto|potrzebować pomocy|essere fare|
prendere|freddo|zmarznąć|essere fare|avere
chiedere|il conto|prosić o rachunek|dire dare|fare
telefonare|a un amico|dzwonić do przyjaciela|chiamare dire|
pensare|a te|myśleć o tobie|sapere guardare|telefonare
perdere|tempo|tracić czas|prendere fare|avere
andare|in bicicletta|jeździć na rowerze|fare prendere|
dare|fastidio|przeszkadzać|fare mettere|
avere|voglia di un gelato|mieć ochotę na lody|volere essere|
guardare|la televisione|oglądać telewizję|vedere ascoltare|
chiedere|un’informazione|zapytać o coś, poprosić o informację|fare dire|avere dare cercare`.split('\n').map(l=>{const[v,r,pl,zle,inne]=l.split('|');return{v,r,pl,zle:zle.split(' '),inne:inne.split(' ').filter(Boolean),it:v+' '+r}});

// rzeczowniki do zgody z przymiotnikiem: rodzaj, liczba pojedyncza i mnoga, pasujące przymiotniki
const RZ=`f|la casa|dom|le case|domy|grande bianco vecchio
m|il libro|książka|i libri|książki|nuovo vecchio pesante
f|la mela|jabłko|le mele|jabłka|rosso verde piccolo
m|il gatto|kot|i gatti|koty|nero bianco piccolo
f|la scarpa|but|le scarpe|buty|nero nuovo rosso
f|la strada|ulica|le strade|ulice|lungo vecchio
f|la ragazza|dziewczyna|le ragazze|dziewczyny|stanco gentile contento
m|il bambino|dziecko|i bambini|dzieci|piccolo contento stanco
f|la chiave|klucz|le chiavi|klucze|piccolo vecchio
m|il pesce|ryba|i pesci|ryby|fresco grande
f|la notte|noc|le notti|noce|lungo freddo
m|il fiore|kwiat|i fiori|kwiaty|rosso bianco
f|la mano|ręka|le mani|ręce|freddo piccolo
m|il problema|problem|i problemi|problemy|grande nuovo
f|la città|miasto|le città|miasta|grande vecchio
m|lo zaino|plecak|gli zaini|plecaki|pesante nuovo nero
f|la camicia|koszula|le camicie|koszule|bianco nuovo
m|l’amico|przyjaciel|gli amici|przyjaciele|gentile stanco vecchio
f|la valigia|walizka|le valigie|walizki|pesante grande nero
m|il vino|wino|i vini|wina|rosso bianco`.split('\n').map(l=>{const[g,s,sp,p,pp,a]=l.split('|');return{g,s,sp,p,pp,a:a.split(' ')}});
const PR={grande:'duży',bianco:'biały',vecchio:'stary',nuovo:'nowy',pesante:'ciężki',rosso:'czerwony',verde:'zielony',piccolo:'mały',nero:'czarny',lungo:'długi',stanco:'zmęczony',gentile:'miły',contento:'zadowolony',fresco:'świeży',freddo:'zimny'};
const forma=(a,g,m)=>{if(a.endsWith('e'))return a.slice(0,-1)+(m?'i':'e');if(a==='vecchio')return g==='f'?(m?'vecchie':'vecchia'):(m?'vecchi':'vecchio');const h=/[cg]o$/.test(a)&&m?'h':'';return a.slice(0,-1)+h+(g==='f'?(m?'e':'a'):(m?'i':'o'))};
const zleF=a=>a.endsWith('e')?[a,a.slice(0,-1)+'i',a.slice(0,-1)+'a',a.slice(0,-1)+'o']:['m','f'].flatMap(g=>[0,1].map(m=>forma(a,g,m)));

// przyimki: zdanie z luką, po polsku, z czego powstało albo dlaczego bez rodzajnika, pułapki
const PZ=`Vado [al] mercato.|Idę na targ.|a + il = al|alla nel il
Il libro è [sul] tavolo.|Książka jest na stole.|su + il = sul|sulla al del
Le chiavi sono [nella] borsa.|Klucze są w torebce.|in + la = nella|nel alla della
È la casa [della] nonna.|To dom babci.|di + la = della|del alla dalla
Vado [a] casa.|Idę do domu.|Do domu idzie się bez rodzajnika: a casa.|alla in nella
Vengo [dall’]Italia.|Pochodzę z Włoch.|da + l’ = dall’|dalla dell’ all’
Andiamo [alla] stazione.|Idziemy na dworzec.|a + la = alla|al nella dalla
Il pane è [nel] forno.|Chleb jest w piecu.|in + il = nel|nella al sul
Abito [a] Roma.|Mieszkam w Rzymie.|Przed nazwą miasta: a.|in nella alla
Vado [in] Italia.|Jadę do Włoch.|Przed nazwą kraju: in.|a all’ alla
Il gatto dorme [sulla] sedia.|Kot śpi na krześle.|su + la = sulla|sul alla nella
Vado [dal] medico.|Idę do lekarza.|Do osoby idzie się z da: da + il = dal|al del nel
Arrivo [alle] otto.|Przyjeżdżam o ósmej.|Godziny są żeńskie i w liczbie mnogiej: a + le = alle|al alla dalle
La porta [del] castello è chiusa.|Brama zamku jest zamknięta.|di + il = del|della dal al
I giochi [dei] bambini.|Zabawki dzieci.|di + i = dei|del degli delle
Parto [per] Napoli.|Wyjeżdżam do Neapolu.|Po partire cel podaje per.|a in da
Penso [a] te.|Myślę o tobie.|Pensare łączy się z a, nie z di.|di su per
La nave parte [dal] porto.|Statek odpływa z portu.|da + il = dal|del al dalla
Do il pane [ai] gatti.|Daję chleb kotom.|a + i = ai|al agli alle
La neve è [sui] tetti.|Śnieg leży na dachach.|su + i = sui|sul sugli ai
Scrivo [agli] amici.|Piszę do przyjaciół.|a + gli = agli, bo amici zaczyna się od samogłoski|ai alle degli
Il colore [degli] occhi.|Kolor oczu.|di + gli = degli, bo occhi zaczyna się od samogłoski|dei delle agli
L’acqua è [nello] zaino.|Woda jest w plecaku.|in + lo = nello, bo zaino zaczyna się na z|nel nella allo
Il pesce nuota [nell’]acqua.|Ryba pływa w wodzie.|in + l’ = nell’|nella nel all’
Le foto [delle] vacanze.|Zdjęcia z wakacji.|di + le = delle|della dei dalle
Esco [dalla] chiesa.|Wychodzę z kościoła.|da + la = dalla|dal della alla
La finestra [dell’]albergo.|Okno hotelu.|di + l’ = dell’|del della all’
Sono [di] Varsavia.|Jestem z Warszawy.|Przy essere miasto pochodzenia podaje di.|da a in`.split('\n').map((l,i)=>{const[z,pl,w,zle]=l.split('|'),m=/^(.*)\[(.+)\](.*)$/.exec(z);return{i,a:m[1],g:m[2],b:m[3],pl,w,zle:zle.split(' '),it:m[1]+m[2]+m[3]}});
const wersja=s=>s[0].toUpperCase()+s.slice(1);

window.ODMIANA={DOP,ZW,RZ,PR,PZ,forma,KIEDY,BEZ};
const ODS=[0,1,3,7,16,35],los=a=>a[Math.random()*a.length|0],mie=a=>{a=a.slice();for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
window.KUZNIA=K=>{
const {Z,$,esc,say,spk,snd,toast,open,same}=K,M={},Q=()=>{const s=Z.g.story=Z.g.story||{};return s.q=s.q||{}},lv=()=>Z.g.level;
const czasy=()=>TENSES.filter(t=>t.from<=K.maxLes());
// wszystkie pozycje danej zabawy w kolejności poznawania
const KL={kuznia:()=>czasy().flatMap(t=>VK.filter(v=>!(BEZ[t.id]||[]).includes(v)).map(v=>`v|${v}|${t.id}`)),lancuch:()=>ZW.map((_,i)=>'z|'+i),krosno:()=>RZ.flatMap((r,i)=>[0,1].map(m=>`a|${i}|${m}`)),most:()=>PZ.map((_,i)=>'p|'+i)};
M.stan=id=>{const q=Q(),k=KL[id](),d=Z.day();return{n:k.length,ok:k.filter(x=>q[x]?.[0]>=3).length,due:k.filter(x=>q[x]&&q[x][1]<=d).length}};
// najpierw to, co czeka na powtórkę, potem nowe, a na końcu najsłabsze
const dobierz=(id,n)=>{const q=Q(),d=Z.day(),k=KL[id](),due=mie(k.filter(x=>q[x]&&q[x][1]<=d)).sort((a,b)=>q[a][0]-q[b][0]).slice(0,Math.ceil(n*.7)),now=k.filter(x=>!q[x]);
  const nowe=mie(id==='kuznia'?czasy().flatMap(t=>now.filter(x=>x.endsWith(t.id)).slice(0,6)):now.slice(0,n*2)),r=[...due,...nowe].slice(0,n);for(const x of mie(k).sort((a,b)=>(q[a]?.[0]||0)-(q[b]?.[0]||0)))if(r.length<n&&!r.includes(x))r.push(x);return mie(r)};
M.ocen=(k,ok)=>{const q=Q(),s=q[k]||[0,0],d=Z.day();if(ok){if(s[1]<=d){const b=Math.min(5,s[0]+1);q[k]=[b,d+ODS[b]]}}else q[k]=[0,d]};

/* ---------- pytania, wspólne dla zabaw i walki ---------- */
const tabela=(v,t,p)=>`<div class="odm">${[0,1,2,3,4,5].map(i=>`<span${i===p?' class="tu"':''}><small lang="it">${SLOWA.P6[i]}</small><b lang="it">${esc(t.f(v,i))}</b></span>`).join('')}</div>`;
const PYT={
 v(k){const[,v,ti]=k.split('|'),t=TENSES.find(t=>t.id===ti),p=Math.random()*6|0,ess=ti==='pass'&&V[v][2]==='e',kto=los(KTO[p].filter(x=>!ess||!['Lei','Giulia','Io e Anna'].includes(x[0]))),d=DOP[v][ti==='pres'&&Q()[k]?.[0]?Math.random()*2|0:0].split('|'),good=t.f(v,p),kd=KIEDY[ti],a=kd[0]?kd[0]+' '+(/^(Io|Tu|Lui|Lei|Noi|Voi|Loro|I b)/.test(kto[0])?kto[0][0].toLowerCase()+kto[0].slice(1):kto[0]):kto[0];
  const inne=mie([...new Set([0,1,2,3,4,5].map(i=>t.f(v,i)))].filter(f=>f!==good)),o=[good,...inne.slice(0,2)],t2=mie(czasy().filter(x=>x!==t&&!(x.id==='pass'&&(BEZ.pass.includes(v)))))[0];const f2=t2&&t2.f(v,p);o.push(f2&&!o.includes(f2)?f2:inne[2]);
  return{k,ask:`<b>${esc(kto[1])}</b>, ${esc(d[1])}, <b>${kd[1]}</b>`,z:v,a:a+' ',b:' '+d[0]+'.',good,opts:mie(o.filter(Boolean)),it:`${a} ${good} ${d[0]}.`,mow:good,why:CO[ti](v),tab:tabela(v,t,p),alt:ess?x=>same(x.replace(/[ae]$/,p>2?'i':'o'),good):null,pole:`${v}, ${t.name.replace(/ \(.*/,'')}`}},
 p(k){const o=PZ[k.split('|')[1]];return{k,ask:esc(o.pl),a:o.a,b:o.b,good:o.g,opts:mie([o.g,...mie(o.zle).slice(0,lv()?3:2)]),it:o.it,mow:o.it,why:o.w,pole:'przyimek'}},
 a(k){const[,i,m]=k.split('|'),r=RZ[i],mn=+m,a=los(r.a),good=forma(a,r.g,mn),n=mn?r.p:r.s;return{k,ask:`${esc(mn?r.pp:r.sp)} + <b>${PR[a]}</b>`,z:a,a:wersja(n)+' ',b:'',good,opts:mie([...new Set(zleF(a))]),it:`${n} ${good}`,mow:`${n} ${good}`,why:`${wersja(n)}: rodzaj ${r.g==='f'?'żeński':'męski'}, liczba ${mn?'mnoga':'pojedyncza'}. ${a.endsWith('e')?`Przymiotniki na -e mają tylko dwie formy: ${a} i ${a.slice(0,-1)}i.`:`Końcówka: -${r.g==='f'?(mn?'e':'a'):(mn?'i':'o')}.${/[cg]o$/.test(a)&&mn?' Litera h zachowuje twarde brzmienie.':''}`}${/mano|problema/.test(r.s)?' Uwaga, to słowo ma nietypowy rodzaj.':''}`,pole:`forma słowa ${a}`}},
 z(k){const o=ZW[k.split('|')[1]];return{k,ask:esc(o.pl),a:'',b:' '+o.r,good:o.v,opts:mie([o.v,...mie(o.zle).slice(0,2),...(lv()?mie(ZW.map(x=>x.v).filter(v=>v!==o.v&&!o.inne.includes(v)&&!o.zle.includes(v))).slice(0,1):[])]),it:o.it,mow:o.it,why:`Zapamiętaj razem: ${o.it}. Dosłowne tłumaczenie z polskiego tu nie działa.`,pole:'czasownik',tez:o.inne}}};
M.pytanie=k=>window.OST=PYT[k[0]](k);
// do walki: coś, co już się pojawiło w zabawach, albo łatwy początek listy
M.doWalki=()=>{const q=Q(),d=Z.day(),zn=Object.keys(q).filter(k=>PYT[k[0]]&&KL[{v:'kuznia',z:'lancuch',a:'krosno',p:'most'}[k[0]]]().includes(k)),due=zn.filter(k=>q[k][1]<=d),l=due.length&&Math.random()<.6?due:zn.length>9&&Math.random()<.6?zn:los([KL.kuznia().slice(0,8),KL.lancuch().slice(0,10),KL.krosno().slice(0,12),KL.most().slice(0,10)]);return M.pytanie(los(l))};
M.zdanie=q=>`<p class="zd" lang="it">${esc(q.a)}<span class="gap">……</span>${esc(q.b)}</p>`;
M.caly=q=>`<p class="zd" lang="it">${esc(q.a)}<b class="wst">${esc(q.good)}</b>${esc(q.b)}</p>`;
M.dobrze=(q,x)=>!!same(x,q.good)||!!q.alt?.(x);

/* ---------- obrazki postępu ---------- */
const SC={
 kuznia:p=>`<rect width="400" height="110" fill="#1d1310"/><path d="M0 110V70q40-34 90-8t60 48z" fill="#5a1f10"/><path d="M10 110q10-44 34-20 8-34 26-6 22-10 30 26z" fill="#ff7a2a"/><path d="M30 110q8-24 22-8 10-18 24 8z" fill="#ffd27a"/><path d="M150 96h190v-12h-24q-8-16 14-24H168q-8 14 8 24h-26z" fill="#4b4f58"/><path d="M168 60h162l-6 5H172z" fill="#8a909c"/><g transform="translate(150 40)"><path d="M0 6h34v8H0z" fill="#6b4526"/><path d="M34-2h7v24h-7z" fill="#d9a441"/><path d="M41 4h150l22 6-22 6H41z" fill="#ff8a3a"/><path d="M41 4h150l22 6-22 6H41z" fill="#dfe6ee" clip-path="inset(0 ${100-100*p}% 0 0)"/><path d="M44 10h${Math.max(0,150*p)}" stroke="#8fa0b4" stroke-width="1.500"/></g>`,
 lancuch:p=>`<rect width="400" height="110" fill="#231a17"/><path d="M0 86h400v24H0z" fill="#3b2a1d"/>${Array.from({length:11},(_,i)=>{const on=(i+1)/11<=p+.001;return`<ellipse cx="${32+i*33.6}" cy="${50+Math.sin(i*.63)*9}" rx="${i%2?9:22}" ry="${i%2?5:12}" fill="none" stroke="${on?'#e8c46a':'#5a4c42'}" stroke-width="6"/>`}).join('')}`,
 krosno:p=>`<rect width="400" height="110" fill="#2a1d18"/><path d="M40 8h12v98H40zM348 8h12v98h-12zM40 8h320v9H40z" fill="#7a5230"/>${Array.from({length:37},(_,i)=>`<path d="M${60+i*7.800} 17v84" stroke="#e9dcc0" stroke-width="1.500" opacity=".55"/>`).join('')}<g clip-path="inset(${Math.round(84-84*p)}px 0 0 0)">${Array.from({length:10},(_,i)=>`<rect x="58" y="${17+i*8.400}" width="284" height="8.400" fill="${['#8c2f39','#d9b25a','#2f5a6a','#e9dcc0','#4a6b3a'][i%5]}"/><path d="M58 ${21+i*8.400}h284" stroke="#0003" stroke-width="3" stroke-dasharray="4 4"/>`).join('')}</g>`,
 most:p=>`<rect width="400" height="110" fill="#22384a"/><path d="M0 92q50-10 100 0t100 0 100 0 100 0v18H0z" fill="#3f7480"/><path d="M0 44h52v66H0zM348 44h52v66h-52z" fill="#6f665b"/>${Array.from({length:9},(_,i)=>{const on=(i+1)/9<=p+.001,x=52+i*32.900,y=44-Math.sin((i+.5)/9*Math.PI)*20;return`<rect x="${x+1}" y="${y}" width="31" height="24" rx="3" fill="${on?'#c9b797':'none'}" stroke="${on?'#5a4c3c':'#8fa9b4'}" stroke-dasharray="${on?'none':'4 4'}" stroke-width="1.500"/>`}).join('')}`};
M.art=(id,p=.7)=>`<svg viewBox="0 0 400 110" class="kscena" aria-hidden="true">${SC[id](p)}</svg>`;M.artMala=id=>`<svg viewBox="60 0 196 110" aria-hidden="true">${SC[id](.7)}</svg>`;

/* ---------- przebieg ---------- */
const N={kuznia:'Kuźnia czasowników',lancuch:'Łańcuch słów',krosno:'Krosno zgody',most:'Most przyimków'};M.N=N;
const OPIS={kuznia:'Każda dobra forma to uderzenie młota. Po ośmiu ostrze jest gotowe.',lancuch:'Łącz czasownik z tym, co do niego pasuje. Potem kuj całe zwroty.',krosno:'Dobierz końcówkę, żeby przymiotnik zgadzał się z rzeczownikiem.',most:'Wstaw brakujący kamień: al, della, nel, dal…'};
const start=id=>{let done=0,pkt=0,errs=[],zly=new Set();const kroki=[];
 if(id==='lancuch'){const kl=dobierz(id,14).map(k=>+k.split('|')[1]);const para=()=>{const r=[];for(const i of[...kl,...mie(ZW.map((_,i)=>i))]){const o=ZW[i];if(r.length<5&&!r.some(j=>{const q=ZW[j];return q.v===o.v||q.inne.includes(o.v)||o.inne.includes(q.v)||q.r===o.r})&&!uz.has(i)){r.push(i);uz.add(i)}}return r},uz=new Set();const a=para(),b=para();kroki.push({p:a},...mie(a).slice(0,3).map(i=>({b:'z|'+i})),{p:b},...mie(b).slice(0,3).map(i=>({b:'z|'+i})))}
 else kroki.push(...dobierz(id,8).map(k=>({k})));
 const all=kroki.length;
 const rama=h=>open(`${M.art(id,done/all)}<p class="count">${N[id]}. ${done} z ${all}</p><div id="kq">${h}</div><div class="fb" id="fb" aria-live="polite"></div><div class="acts" id="acts"></div>`,{title:N[id],cls:'big'});
 const koniec=()=>{if(id==='kuznia'){const f=Z.g.story.f=Z.g.story.f||{};f.ostry=1}const s=M.stan(id);K.endGame(id,pkt,`<p>${id==='kuznia'?'Miecz naostrzony: następną walkę zaczniesz z rozgrzaną furią. ':''}Opanowane na dłużej: ${s.ok} z ${s.n}. ${errs.length?'Pozycje z pomyłką wrócą już przy następnej grze.':'Wszystko za pierwszym razem!'}</p>`+K.errList(errs))};
 const wynik=(q,ok,s)=>{K.keys(null);const first=!zly.has(q.k)&&!s.po;if(ok){done++;if(first){pkt+=10;M.ocen(q.k,true)}(id==='kuznia'?snd.hit:snd.ok)()}else{zly.add(q.k);M.ocen(q.k,false);errs.push([q.ask.replace(/<[^>]+>/g,''),q.it]);snd.no();kroki.splice(Math.min(2,kroki.length),0,{...s,po:1})}Z.save();say(q.mow);
  const sv=document.querySelector('#panel .kscena');if(sv&&ok)sv.innerHTML=SC[id](done/all);const c=document.querySelector('#panel .count');if(c)c.textContent=`${N[id]}. ${done} z ${all}`;
  $('#fb').innerHTML=`<p class="${ok?'good':'bad'}"><b>${ok?los(['Esatto!','Perfetto!','Bravo!']):'Prawidłowo:'}</b> <span lang="it">${esc(q.it)}</span> ${spk(q.mow)}</p>${ok&&!q.tab?'':`<p class="tip">${esc(q.why)}</p>`}${!ok&&q.tab?q.tab:''}`;
  $('#acts').innerHTML='<button type="button" class="btn" id="nx">Dalej</button>';$('#nx').onclick=go;$('#nx').focus({preventScroll:true});$('#acts').scrollIntoView({block:'nearest'})};
 const go=()=>{const s=kroki.shift();if(!s)return koniec();if(s.p)return pary(s);if(s.b)return buduj(s);
  const q=M.pytanie(s.k),pisz=lv()>1||lv()===1&&(Q()[s.k]?.[0]||0)>2&&!s.po;rama(`<p class="ask">${q.ask}</p>${q.z?`<p class="baza"><span lang="it">${esc(q.z)}</span></p>`:''}${M.zdanie(q)}${pisz?`<form class="kpis"><input id="ka" class="wide" lang="it" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${esc(q.pole)}" aria-label="${esc(q.pole)}"><button class="btn">Sprawdź</button></form>`:`<div class="opts dwa ${id}">${q.opts.map((o,i)=>`<button type="button" class="opt" lang="it" data-i="${i}"><kbd>${i+1}</kbd>${esc(o)}</button>`).join('')}</div>`}`);
  let lock;const fin=ok=>{lock=1;document.querySelector('#kq .zd').outerHTML=M.caly(q);wynik(q,ok,s)};
  if(pisz){const f=document.querySelector('.kpis');f.onsubmit=e=>{e.preventDefault();const v=f.ka.value.trim();if(!lock&&v){f.ka.disabled=true;f.querySelector('button').hidden=true;fin(M.dobrze(q,v))}};f.ka.focus({preventScroll:true});return}
  const bs=[...document.querySelectorAll('#kq .opt')],ch=i=>{if(lock||!q.opts[i])return;const ok=q.opts[i]===q.good;bs.forEach((b,j)=>{b.disabled=true;if(q.opts[j]===q.good)b.classList.add('good');else if(j===i)b.classList.add('bad')});fin(ok)};bs.forEach(b=>b.onclick=()=>ch(+b.dataset.i));K.keys(e=>{if(/^[1-4]$/.test(e.key)){e.preventDefault();ch(+e.key-1)}})};
 // łączenie: czasownik po lewej, reszta po prawej, między nimi rysują się ogniwa
 const pary=s=>{const P=s.p,L=mie(P),R=mie(P);let a=null,b=null,left=P.length;const bl=new Set();rama(`<p class="ask">Połącz czasownik z resztą zwrotu.</p><div class="pary lacz"><svg class="nici" aria-hidden="true"></svg><div>${L.map(i=>`<button type="button" class="opt" lang="it" data-a="${i}" aria-pressed="false">${esc(ZW[i].v)}</button>`).join('')}</div><div>${R.map(i=>`<button type="button" class="opt" lang="it" data-b="${i}" aria-pressed="false"><span>${esc(ZW[i].r)}${lv()<2?`<small lang="pl">${esc(ZW[i].pl)}</small>`:''}</span></button>`).join('')}</div></div>`);
  K.keys(null);const box=document.querySelector('.lacz'),sv=box.querySelector('svg');const nic=(x,y)=>{const r=box.getBoundingClientRect(),p=x.getBoundingClientRect(),q=y.getBoundingClientRect(),x1=p.right-r.left,y1=p.top+p.height/2-r.top,x2=q.left-r.left,y2=q.top+q.height/2-r.top;sv.insertAdjacentHTML('beforeend',`<path d="M${x1} ${y1}C${x1+20} ${y1} ${x2-20} ${y2} ${x2} ${y2}"/>`)};
  const spr=()=>{if(!a||!b)return;const x=a,y=b,i=+x.dataset.a,j=+y.dataset.b;a=b=null;x.setAttribute('aria-pressed','false');y.setAttribute('aria-pressed','false');if(i===j){x.disabled=y.disabled=true;x.classList.add('good');y.classList.add('good');nic(x,y);snd.ok();say(ZW[i].it);if(!bl.has(i)){pkt+=4;M.ocen('z|'+i,true)}$('#fb').innerHTML=`<p class="good"><b lang="it">${esc(ZW[i].it)}</b>, ${esc(ZW[i].pl)}</p>`;if(!--left){done++;Z.save();document.querySelector('#panel .kscena').innerHTML=SC[id](done/all);$('#acts').innerHTML='<button type="button" class="btn" id="nx">Teraz całe zwroty</button>';$('#nx').onclick=go;$('#nx').focus({preventScroll:true})}}
   else{snd.no();for(const t of[i,j]){if(!bl.has(t)){bl.add(t);M.ocen('z|'+t,false);errs.push([ZW[t].pl,ZW[t].it])}}for(const q of[x,y]){q.classList.add('bad');setTimeout(()=>q.classList.remove('bad'),500)}$('#fb').innerHTML=`<p class="bad"><span lang="it">${esc(ZW[i].v)} ${esc(ZW[j].r)}</span>: tak się nie mówi. Spróbuj inaczej.</p>`}};
  const wyb=(sel,f)=>{const l=[...box.querySelectorAll(sel)];l.forEach(q=>q.onclick=()=>{l.forEach(o=>o.setAttribute('aria-pressed',o===q));f(q);spr()})};wyb('[data-a]',q=>a=q);wyb('[data-b]',q=>b=q)};
 // składanie zwrotu z ogniw, z czasownikami-pułapkami
 const buduj=s=>{const q=M.pytanie(s.b),o=ZW[s.b.split('|')[1]],ws=[o.v,...o.r.split(' ')],t=mie([...ws,...o.zle.slice(0,lv()?2:1)].map((w,i)=>({w,i})));let l=[],lock;const kl={k:q.k,...q};rama(`<p class="ask">Ułóż po włosku: <b>${esc(o.pl)}</b></p><p class="tip">${lv()?'Dwa czasowniki to pułapki.':'Jeden czasownik to pułapka.'}</p><div class="line" id="kl"></div><div class="tiles" id="kt"></div>`);K.keys(null);
  const rys=()=>{$('#kl').innerHTML=l.map((x,i)=>`<button type="button" class="tile" lang="it" data-l="${i}">${esc(x.w)}</button>`).join('')||'<span class="mute">Klikaj słowa po kolei</span>';$('#kt').innerHTML=t.map((x,i)=>`<button type="button" class="tile" lang="it" data-t="${i}"${l.includes(x)?' disabled':''}>${esc(x.w)}</button>`).join('');
   document.querySelectorAll('#kl [data-l]').forEach(b=>b.onclick=()=>{if(!lock){l.splice(+b.dataset.l,1);rys()}});document.querySelectorAll('#kt [data-t]').forEach(b=>b.onclick=()=>{if(lock)return;l.push(t[+b.dataset.t]);rys();if(l.length===ws.length){lock=1;const z=l.map(x=>x.w).join(' '),ok=z===o.it;document.querySelectorAll('#kt .tile').forEach(b=>b.disabled=true);$('#kl').classList.add(ok?'right':'wrong');const tez=!ok&&l[0]&&o.inne.includes(l[0].w)&&z.slice(l[0].w.length)===o.it.slice(o.v.length);wynik(kl,ok||tez,s)}})};rys()};
 go()};
M.graj=start;
// wejście z izby: krótkie wprowadzenie, potem gra
M.cel=id=>{const s=M.stan(id);open(`${M.art(id,s.n?Math.min(1,s.ok/s.n):0)}<p>${OPIS[id]}</p><p class="tip">Opanowane na dłużej: ${s.ok} z ${s.n}.${s.due?` Do powtórki dziś: ${s.due}.`:''} To, co pójdzie źle, wraca od razu, a to, co dobrze, po coraz dłuższej przerwie.</p><div class="acts"><button type="button" class="btn" id="nx" data-first>Zaczynamy</button><button type="button" class="btn ghost" id="wr">Nie teraz</button></div>`,{title:N[id],cls:'big'});$('#nx').onclick=()=>start(id);$('#wr').onclick=K.close};
M.OPIS=OPIS;return M};
}
