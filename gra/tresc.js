// Zamienia zapis z kurs1.js i kurs2.js na miasta, lekcje i fiszki.
{
const cut=s=>s.split('|').map(x=>x.trim());
// Lekcje 1 i 2 odbyły się w rozmowie. Id tych fiszek pochodzą z pierwszej wersji strony i trzymają postęp.
const START=[
['quanto',2,'Ile to kosztuje?','[Quanto] costa?','quanto = ile, quando = kiedy'],
['piano',2,'Czy może pan mówić wolniej?','[Può] parlare più piano, per favore?','può = pan/pani może, parlo = ja mówię'],
['domani',2,'Jutro muszę pracować.','Domani devo [lavorare].','po devo zawsze bezokolicznik'],
['ieri',2,'Wczoraj zjedliśmy pizzę.','Ieri [abbiamo] mangiato la pizza.','mangiare łączy się z avere: abbiamo mangiato'],
['dove',2,'Gdzie jest dworzec?',"[Dov'è] la stazione?",'è = jest, e = i'],
['prego',2,'Proszę! (odpowiedź na „dziękuję”)','[Prego]!','gdy o coś prosisz: per favore'],
['caffe',1,'Poproszę kawę i rogalik.','[Vorrei] un caffè e un cornetto, per favore.','vorrei = chciałbym / chciałabym'],
['conto',1,'Poproszę rachunek.','Il [conto], per favore.','co czytasz jak „ko”'],
['polacco',2,'Jestem Polakiem.','Sono [polacco].','narodowość małą literą; kobieta: polacca'],
['fratello',2,'Mam brata i siostrę.','[Ho] un fratello e una sorella.','h w ho jest nieme'],
['capisco',2,'Nie rozumiem.','Non [capisco].','sco czytasz „sko”'],
['capito',2,'Nie zrozumiałem.','Non ho [capito].','capire → capito'],
['pagare',2,'Czy mogę zapłacić?','[Posso] pagare?','posso + bezokolicznik'],
['tavolo',2,'Chciałbym zarezerwować stolik.','Vorrei [prenotare] un tavolo.','vorrei + bezokolicznik'],
['andato',2,'Poszedłem.','Sono [andato].','ruch łączy się z essere; kobieta: sono andata'],
['andati',2,'Poszliśmy.','[Siamo] andati.','liczba mnoga: -i'],
['giorno',1,'Dzień dobry!','[Buongiorno]!','błon-DŻOR-no'],
['sera',1,'Dobry wieczór!','[Buonasera]!','błona-SE-ra'],
['grazie',1,'Dziękuję, do widzenia!','Grazie, [arrivederci]!','ci czytasz „czi”'],
['chiamo',1,'Nazywam się…','Mi [chiamo]…','chi czytasz „ki”'],
['pizza',1,'Poproszę pizzę.','Vorrei [una] pizza, per favore.','una, bo rodzaj żeński'],
['birra',1,'Poproszę piwo.','Vorrei una [birra], per favore.','una, bo rodzaj żeński'],
['cena',1,'kolacja','la [cena]','ce czytasz „cze”: CZE-na'],
['chiave',1,'klucz','la [chiave]','chi czytasz „ki”: KJA-we'],
['natale',1,'Wesołych świąt!','Buon [Natale]!','błon na-TA-le'],
];
const card=(id,les,pl,raw,tip)=>({id,les,pl,it:raw.replace(/[\[\]]/g,''),raw,key:(raw.match(/\[(.+?)\]/)||[])[1]||raw,tip});
const base=START.map(a=>card(...a));
const towns=[],lessons={},cards={};
base.forEach(c=>cards[c.id]=c);
for(const src of KURS){
  let t,l;
  for(const line of src.trim().split('\n')){
    if(!line.trim())continue;
    const k=line[0],f=cut(line.slice(2));
    if(k==='@')towns.push(t={id:f[0],name:f[1],region:f[2],intro:f[3],lessons:[],finds:[],boss:null});
    else if(k==='#'){
      const [sex,hair,style,top,bottom,extra]=f[4].split(',');
      l={n:+f[0],title:f[1],npc:f[2],role:f[3],look:{sex,hair,style,top,bottom,extra},goal:f[5],town:t.id,rules:[],cards:[],talk:[],task:null};
      t.lessons.push(l);lessons[l.n]=l;
    }
    else if(k==='G')l.rules.push(line.slice(2).trim());
    else if(k==='C'){const c=card(`l${l.n}-${l.cards.length+1}`,l.n,f[0],f[1],f[2]);l.cards.push(c);cards[c.id]=c}
    else if(k==='D')l.talk.push({it:f[0],pl:f[1]});
    else if(k==='A')l.talk.push({ask:f[0],good:f[1],bad:[f[2],f[3]],why:f[4]});
    else if(k==='Z')l.task={ask:f[0],model:f[1]};
    else if(k==='!')t.boss={name:f[0],about:f[1],color:f[2],it:f[3],pl:f[4],traps:[]};
    else if(k==='T')t.boss.traps.push({ask:f[0],good:f[1],bad:[f[2],f[3]],why:f[4]});
    else if(k==='O')t.finds.push({it:f[0],pl:f[1],fact:f[2],ex:f[3]});
  }
}
window.TRESC={towns,lessons,cards,base,order:Object.keys(lessons).map(Number).sort((a,b)=>a-b)};
}
