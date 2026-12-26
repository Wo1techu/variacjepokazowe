// Losowe zdania: kartki spadające z nieba (przysłowia i powiedzenia) i odzywki przechodniów.
// Każdy tekst ma nagranie. Po zmianie włoskiego zdania trzeba je nagrać od nowa, inaczej przeczyta je głos przeglądarki.
{
const lista=s=>s.trim().split('\n').map(l=>l.split('|'));
// włoski z [luką] | polski | trudność 0-2
const ZDANIA=lista(`
Chi dorme non piglia [pesci].|Kto śpi, ten nie łowi ryb.|0
Chi va [piano], va sano e va lontano.|Kto idzie powoli, zajdzie zdrowo i daleko.|0
A caval donato non si guarda in [bocca].|Darowanemu koniowi nie zagląda się w zęby.|1
L'appetito vien [mangiando].|Apetyt rośnie w miarę jedzenia.|1
Meglio [tardi] che mai.|Lepiej późno niż wcale.|0
Tutte le strade portano a [Roma].|Wszystkie drogi prowadzą do Rzymu.|0
Chi trova un [amico], trova un tesoro.|Kto znajduje przyjaciela, znajduje skarb.|0
Non è tutto [oro] quello che luccica.|Nie wszystko złoto, co się świeci.|1
Il mattino ha l'oro in [bocca].|Kto rano wstaje, temu Pan Bóg daje.|1
Tra il dire e il fare c'è di mezzo il [mare].|Od słów do czynów daleka droga (jest między nimi morze).|1
Una [mela] al giorno leva il medico di torno.|Jedno jabłko dziennie i lekarz niepotrzebny.|1
In bocca al [lupo]!|Powodzenia! (dosłownie: w paszczę wilka)|0
Rosso di sera, bel [tempo] si spera.|Czerwone niebo wieczorem zapowiada ładną pogodę.|1
Il lupo perde il pelo, ma non il [vizio].|Wilk zmienia sierść, ale nie nałogi.|2
Can che abbaia non [morde].|Pies, który szczeka, nie gryzie.|1
Chi cerca, [trova].|Kto szuka, ten znajduje.|0
Quando il gatto non c'è, i topi [ballano].|Gdy kota nie ma, myszy tańczą.|0
La notte porta [consiglio].|Noc przynosi dobrą radę.|1
Sbagliando si [impara].|Na błędach człowiek się uczy.|1
Ogni [giorno] imparo una parola nuova.|Codziennie uczę się nowego słowa.|0
Oggi il cielo è [blu] e il vento è leggero.|Dziś niebo jest niebieskie, a wiatr lekki.|0
Ho [fame]: andiamo a mangiare qualcosa?|Głód mnie dopadł: idziemy coś zjeść?|0
Il mio cuore è [rimasto] in Italia.|Moje serce zostało we Włoszech.|1
Se piove, prendo l'[ombrello].|Jeśli pada, biorę parasol.|0
Domani [parto] per il mare.|Jutro wyjeżdżam nad morze.|0
Mi [piace] il profumo del pane caldo.|Lubię zapach ciepłego chleba.|0
Quanto [costa] questo sogno?|Ile kosztuje ten sen?|0
Da bambino [avevo] paura del buio.|Jako dziecko bałem się ciemności.|1
Non ho [mai] visto un drago così gentile.|Nigdy nie widziałem tak miłego smoka.|1
Se avessi le ali, [volerei] sopra i tetti.|Gdybym miał skrzydła, latałbym nad dachami.|2
Spero che tu [sia] felice.|Mam nadzieję, że ci dobrze (dosłownie: że jesteś szczęśliwy).|2
Ci [vediamo] domani davanti alla fontana.|Widzimy się jutro przed fontanną.|0
La [luna] è alta e il villaggio dorme.|Księżyc jest wysoko, a wioska śpi.|0
Qualcuno ha [lasciato] una lettera per te.|Ktoś zostawił dla ciebie list.|1
Prima il dovere, poi il [piacere].|Najpierw obowiązek, potem przyjemność.|1
Acqua in [bocca]!|Ani słowa! (dosłownie: woda w ustach)|1
Non c'è due senza [tre].|Nie ma dwóch bez trzech.|0
Finché c'è vita, c'è [speranza].|Póki życia, póty nadziei.|1
Il tempo è [denaro].|Czas to pieniądz.|1
Paese che vai, usanza che [trovi].|Co kraj, to obyczaj.|2`).map(([raw,pl,t],i)=>{const m=raw.match(/\[(.+?)\]/);return{id:'k'+i,raw,it:raw.replace(/[\[\]]/g,''),key:m[1],pl,t:+t}});
// przechodnie: k kobieta, m mężczyzna; miasto puste = wszędzie
const ODZYWKI=lista(`
k||Buongiorno!|Dzień dobry!
m||Che bella giornata!|Jaki piękny dzień!
k||Ciao! Tutto bene?|Cześć! Wszystko dobrze?
m||Mi scusi, sono in ritardo!|Przepraszam, spóźnię się!
m||Che fame!|Ale jestem głodny!
k||Andiamo al mercato?|Idziemy na targ?
k||Buona passeggiata!|Miłego spaceru!
k||Dov'è il mio gatto?|Gdzie jest mój kot?
m||Oggi si mangia bene!|Dziś dobrze zjemy!
m||Piano, piano!|Powoli, powoli!
k||A domani!|Do jutra!
m||Quanta gente!|Ile ludzi!
k||Che bel lupo! Posso accarezzarlo?|Jaki ładny wilk! Mogę go pogłaskać?
m||Ha visto la nebbia, stamattina?|Widać było dziś rano tę mgłę?
k||Non trovo più le chiavi!|Nie mogę znaleźć kluczy!
m||Il pane è ancora caldo. Corra!|Chleb jest jeszcze ciepły. Szybko!
k||Mia figlia si sposa domenica!|Moja córka wychodzi za mąż w niedzielę!
m||Mi fanno male i piedi.|Bolą mnie stopy.
k||Stasera c'è musica in piazza.|Dziś wieczorem na placu jest muzyka.
m||Attento al gradino!|Uwaga na stopień!
k||Come si dice… l'ho dimenticato!|Jak to się mówi… zapomniałam!
m||Un caffè e poi si riparte.|Kawa i ruszamy dalej.
m|ortisei|Domani nevica di nuovo.|Jutro znowu będzie śnieg.
k|ortisei|Che freddo! Vuole una cioccolata calda?|Ale zimno! Może gorącej czekolady?
m|venezia|Attenzione, passa la gondola!|Uwaga, płynie gondola!
k|venezia|Mi sono persa anche oggi.|Dziś też się zgubiłam.
m|firenze|Questa statua mi guarda sempre.|Ten posąg ciągle na mnie patrzy.
k|firenze|Ogni pietra qui ha una storia.|Każdy kamień ma tu swoją historię.
m|vernazza|Il mare è calmo, si pesca bene.|Morze jest spokojne, dobrze się łowi.
k|vernazza|Quante scale in questo paese!|Ile schodów w tej wiosce!
m|roma|A Roma si cammina, si cammina…|W Rzymie się chodzi i chodzi…
k|roma|Ha buttato una moneta nella fontana?|Moneta do fontanny już wrzucona?
m|napoli|La pizza migliore? Quella di mia madre!|Najlepsza pizza? Ta mojej mamy!
k|napoli|Mamma mia, che confusione!|Mamma mia, co za zamieszanie!
m|alberobello|Il mio tetto è il più bianco di tutti.|Mój dach jest najbielszy ze wszystkich.
k|alberobello|Sotto gli ulivi si sta freschi.|Pod oliwkami jest chłodno.
m|taormina|Guardi l'Etna: oggi fuma.|Proszę spojrzeć na Etnę: dziś dymi.
k|taormina|Una granita al limone, per favore!|Poproszę granitę cytrynową!`).map(([s,m,it,pl])=>({s:s==='k'?'f':'m',m,it,pl}));
window.KARTKI={ZDANIA,ODZYWKI};
}
