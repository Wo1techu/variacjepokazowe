// Słówka do gier, odmiana czasowników i liczebniki.
{
const W={
ortisei:'la montagna=góra|la camera=pokój|la chiave=klucz|il biglietto=bilet|la sciarpa=szalik|lo zaino=plecak|il sentiero=szlak|la valigia=walizka|il ghiaccio=lód|lo sci=narta|l’albergo=hotel|il regalo=prezent|la coperta=koc|il mercato=targ',
venezia:'il canale=kanał|la chiesa=kościół|la piazza=plac|la barca=łódź|il bicchiere=kieliszek|il pane=chleb|l’acqua=woda|la fermata=przystanek|la strada=ulica|l’angolo=róg|il formaggio=ser|lo specchio=lustro|il vetro=szkło|la nebbia=mgła',
firenze:'il quadro=obraz|il museo=muzeum|la statua=posąg|il portafoglio=portfel|la finestra=okno|gli occhi=oczy|i capelli=włosy|il vestito=sukienka|la storia=historia|il palazzo=budynek|il fiume=rzeka|il cavallo=koń|la lettera=list|lo studente=student',
vernazza:'il mare=morze|la spiaggia=plaża|il pesce=ryba|la rete=sieć|la pioggia=deszcz|il vento=wiatr|la nonna=babcia|il figlio=syn|la moglie=żona|la frutta=owoce|il sole=słońce|l’ombrello=parasol|la nuvola=chmura|lo scoglio=skała w morzu',
roma:'la medicina=lek|la testa=głowa|la gola=gardło|il ristorante=restauracja|il cameriere=kelner|il cucchiaio=łyżka|la forchetta=widelec|il coltello=nóż|l’ascensore=winda|la doccia=prysznic|l’asciugamano=ręcznik|il semaforo=światła uliczne|il sale=sól|lo stomaco=żołądek',
napoli:'la farina=mąka|il forno=piekarnik|l’olio=oliwa|il pomodoro=pomidor|il telefono=telefon|l’appuntamento=umówione spotkanie|il messaggio=wiadomość|l’infanzia=dzieciństwo|il ricordo=wspomnienie|la cenere=popiół|la luce=światło|il rumore=hałas|il paese=miasteczko|lo zucchero=cukier',
alberobello:'il tetto=dach|la pietra=kamień|il contratto=umowa|l’affitto=czynsz|il sogno=marzenie|il futuro=przyszłość|la firma=podpis|il campo=pole|l’oliva=oliwka|il cestino=koszyk|l’opinione=opinia|la ragione=racja|il giardino=ogród|la scala=schody',
taormina:'l’isola=wyspa|il cavaliere=rycerz|lo spettacolo=przedstawienie|la speranza=nadzieja|il tramonto=zachód słońca|la nave=statek|il fuoco=ogień|la grotta=grota|il viaggio=podróż|la nostalgia=tęsknota|l’amicizia=przyjaźń|il coraggio=odwaga|la voce=głos|la memoria=pamięć'};
const words=[];for(const t in W)for(const p of W[t].split('|')){const[it,pl]=p.split('=');words.push({t,it:it.replace('’',"'"),pl})}
for(const t of TRESC.towns)for(const f of t.finds)if(!words.some(w=>w.it===f.it)&&!f.it.includes(' a ')&&!f.it.includes('Natale'))words.push({t:t.id,it:f.it,pl:f.pl.replace(/ \(.*/,'')});
const split=w=>{const m=w.it.match(/^(il|lo|la|i|gli|le|l')\s?(.+)$/);return m?{art:m[1],noun:m[2]}:{art:'',noun:w.it}};

const P6=['io','tu','lui / lei','noi','voi','loro'];
// presente nieregularnych wypisane w całości
const V={
essere:['być','sono,sei,è,siamo,siete,sono','e','stato'],avere:['mieć','ho,hai,ha,abbiamo,avete,hanno','a','avuto'],potere:['móc','posso,puoi,può,possiamo,potete,possono','a','potuto'],volere:['chcieć','voglio,vuoi,vuole,vogliamo,volete,vogliono','a','voluto'],dovere:['musieć','devo,devi,deve,dobbiamo,dovete,devono','a','dovuto'],
andare:['iść, jechać','vado,vai,va,andiamo,andate,vanno','e','andato'],venire:['przychodzić','vengo,vieni,viene,veniamo,venite,vengono','e','venuto'],fare:['robić','faccio,fai,fa,facciamo,fate,fanno','a','fatto'],dire:['mówić, powiedzieć','dico,dici,dice,diciamo,dite,dicono','a','detto'],uscire:['wychodzić','esco,esci,esce,usciamo,uscite,escono','e','uscito'],bere:['pić','bevo,bevi,beve,beviamo,bevete,bevono','a','bevuto'],sapere:['wiedzieć','so,sai,sa,sappiamo,sapete,sanno','a','saputo'],stare:['być, czuć się','sto,stai,sta,stiamo,state,stanno','e','stato'],dare:['dawać','do,dai,dà,diamo,date,danno','a','dato'],
parlare:['rozmawiać','','a','parlato'],mangiare:['jeść','mangio,mangi,mangia,mangiamo,mangiate,mangiano','a','mangiato'],lavorare:['pracować','','a','lavorato'],comprare:['kupować','','a','comprato'],arrivare:['przyjeżdżać','','e','arrivato'],abitare:['mieszkać','','a','abitato'],
prendere:['brać','','a','preso'],leggere:['czytać','','a','letto'],scrivere:['pisać','','a','scritto'],vedere:['widzieć','','a','visto'],chiudere:['zamykać','','a','chiuso'],
aprire:['otwierać','','a','aperto'],dormire:['spać','','a','dormito'],partire:['wyjeżdżać','','e','partito'],capire:['rozumieć','capisco,capisci,capisce,capiamo,capite,capiscono','a','capito'],finire:['kończyć','finisco,finisci,finisce,finiamo,finite,finiscono','a','finito'],preferire:['woleć','preferisco,preferisci,preferisce,preferiamo,preferite,preferiscono','a','preferito']};
const END={are:['o','i','a','iamo','ate','ano'],ere:['o','i','e','iamo','ete','ono'],ire:['o','i','e','iamo','ite','ono']};
const FUT={essere:'sar',avere:'avr',potere:'potr',volere:'vorr',dovere:'dovr',andare:'andr',venire:'verr',fare:'far',dire:'dir',bere:'berr',sapere:'sapr',stare:'star',dare:'dar',vedere:'vedr',mangiare:'manger'};
const IMP={fare:'face',dire:'dice',bere:'beve'};
const TENSES=[
 {id:'pres',name:'presente (teraz)',from:0,f:(v,i)=>V[v][1]?V[v][1].split(',')[i]:v.slice(0,-3)+END[v.slice(-3)][i]},
 {id:'pass',name:'passato prossimo (przeszłość dokonana)',from:15,f:(v,i)=>{const e=V[v][2]==='e',a=(e?V.essere:V.avere)[1].split(',')[i],p=V[v][3];return a+' '+(e&&i>2?p.slice(0,-1)+'i':p)}},
 {id:'impf',name:'imperfetto (dawniej, zwykle)',from:28,f:(v,i)=>v==='essere'?['ero','eri','era','eravamo','eravate','erano'][i]:(IMP[v]||v.slice(0,-2))+['vo','vi','va','vamo','vate','vano'][i]},
 {id:'futu',name:'futuro (przyszłość)',from:33,f:(v,i)=>(FUT[v]||(v.endsWith('are')?v.slice(0,-3)+'er':v.slice(0,-1)))+['ò','ai','à','emo','ete','anno'][i]},
 {id:'cond',name:'condizionale (tryb przypuszczający)',from:34,f:(v,i)=>(FUT[v]||(v.endsWith('are')?v.slice(0,-3)+'er':v.slice(0,-1)))+['ei','esti','ebbe','emmo','este','ebbero'][i]}];

const U='zero uno due tre quattro cinque sei sette otto nove dieci undici dodici tredici quattordici quindici sedici diciassette diciotto diciannove'.split(' '),D=',,venti,trenta,quaranta,cinquanta,sessanta,settanta,ottanta,novanta'.split(',');
const num=n=>{if(n<20)return U[n];if(n<100){const d=D[n/10|0],u=n%10;return(u===1||u===8?d.slice(0,-1):d)+(u===3?'tré':u?U[u]:'')}
  if(n<1000){const s=n/100|0,r=n%100;return(s>1?U[s]:'')+'cento'+(r?r===3?'tré':num(r):'')}const k=n/1000|0,r=n%1000;return(k===1?'mille':num(k)+'mila')+(r?num(r):'')};
window.SLOWA={words,split,P6,V,TENSES,num};
}
