// Zdania z poznanych słów. Gotowe zdania pojawiają się, gdy znasz ich rzeczowniki, a resztę układają wzory z rzeczy zebranych w świecie.
{
const lin=s=>s.trim().split('\n').map(l=>l.split('|'));
// od której lekcji|włoski|polski
const BANK=lin(`
0|Il gatto dorme sulla sedia.|Kot śpi na krześle.
0|Il cane aspetta davanti alla porta.|Pies czeka przed drzwiami.
0|La chiave è sotto il vaso.|Klucz jest pod doniczką.
0|Il libro è sul tavolo.|Książka leży na stole.
0|La luna è sopra la torre.|Księżyc jest nad wieżą.
0|Metto il pane nel cesto.|Wkładam chleb do kosza.
0|C’è un topo dietro il barile.|Za beczką jest mysz.
0|La barca è vicino al ponte.|Łódź jest koło mostu.
0|Il fuoco è acceso nel camino.|W kominku pali się ogień.
0|L’asino porta il fieno.|Osioł niesie siano.
0|Il lupo guarda la pecora.|Wilk patrzy na owcę.
0|La candela è sul tavolo, vicino al libro.|Świeca stoi na stole, koło książki.
0|Apro la finestra e vedo il mare.|Otwieram okno i widzę morze.
0|Chiudo la porta con la chiave.|Zamykam drzwi na klucz.
0|Il pesce è nella rete.|Ryba jest w sieci.
0|Taglio il pane con il coltello.|Kroję chleb nożem.
0|Mangio la zuppa con il cucchiaio.|Jem zupę łyżką.
0|Bevo il latte dalla tazza.|Piję mleko z kubka.
0|Il drago dorme sull’oro.|Smok śpi na złocie.
0|Lo scudo è vicino alla spada.|Tarcza jest koło miecza.
0|La gallina è sul carro.|Kura siedzi na wozie.
0|L’anatra nuota nel laghetto.|Kaczka pływa w stawie.
0|La rana salta sul sasso.|Żaba skacze na kamień.
0|La farfalla è sul fiore.|Motyl siedzi na kwiatku.
0|Il ragno abita nella ragnatela.|Pająk mieszka w pajęczynie.
0|L’orologio è sopra il camino.|Zegar wisi nad kominkiem.
0|Il tappeto è sotto il tavolo.|Dywan leży pod stołem.
0|Leggo un libro sulla poltrona.|Czytam książkę w fotelu.
0|Il cuscino è sul letto.|Poduszka jest na łóżku.
0|La camicia è nell’armadio.|Koszula jest w szafie.
0|C’è una stella sopra il campanile.|Nad dzwonnicą jest gwiazda.
0|La campana suona a mezzogiorno.|Dzwon bije w południe.
0|Il cavallo beve alla fontana.|Koń pije przy fontannie.
0|La mucca mangia l’erba.|Krowa je trawę.
0|Il coniglio mangia una carota.|Królik je marchewkę.
0|L’orso cerca il miele vicino all’albero.|Niedźwiedź szuka miodu koło drzewa.
0|Il fantasma abita nel castello.|Duch mieszka w zamku.
0|La corona è nel forziere.|Korona jest w kufrze.
0|Lavo la pentola e la padella.|Myję garnek i patelnię.
0|La lampada è vicino al letto.|Lampa stoi koło łóżka.
0|Il quadro è sul muro.|Obraz wisi na ścianie.
0|Porto la legna vicino al fuoco.|Niosę drewno do ognia.
0|Il cancello del castello è chiuso.|Brama zamku jest zamknięta.
0|C’è un gatto nero sul muro.|Na murze siedzi czarny kot.
0|Vorrei una mela e un’arancia.|Poproszę jabłko i pomarańczę.
0|Per la torta prendo il burro e il latte.|Do ciasta biorę masło i mleko.
0|Metto il limone sul pesce.|Skrapiam rybę cytryną.
0|Il formaggio è buono con il pane.|Ser jest dobry z chlebem.
0|Lo scheletro ha un anello d’oro.|Szkielet ma złoty pierścionek.
0|La nave ha un’ancora molto pesante.|Statek ma bardzo ciężką kotwicę.
0|Il pipistrello esce dalla torre di notte.|Nietoperz wylatuje z wieży nocą.
0|Il leone di pietra guarda il canale.|Kamienny lew patrzy na kanał.
0|Compro una rosa e una collana.|Kupuję różę i naszyjnik.
0|Il topo mangia il formaggio in cantina.|Mysz je ser w piwnicy.
0|Il serpente dorme sotto il sasso.|Wąż śpi pod kamieniem.
0|La scala è troppo corta per il tetto.|Drabina jest za krótka na dach.
0|Il pozzo è dietro la chiesa.|Studnia jest za kościołem.
0|Scrivo il tuo nome sul cartello.|Piszę twoje imię na tablicy.
0|Il pupazzo di neve ha una carota e una sciarpa.|Bałwan ma marchewkę i szalik.
0|Dal balcone si vede il fiume.|Z balkonu widać rzekę.
13|Abbiamo trovato un gatto sul tetto.|Znaleźliśmy na dachu kota.
13|Marco ha comprato il pane e il formaggio.|Marco kupił chleb i ser.
13|Giulia ha perso la chiave nel pozzo.|Giulia zgubiła klucz w studni.
13|Il cane ha mangiato la salsiccia.|Pies zjadł kiełbasę.
13|Abbiamo lasciato la barca vicino al ponte.|Zostawiliśmy łódź koło mostu.
13|Ieri abbiamo visto una stella sopra il mare.|Wczoraj widzieliśmy nad morzem gwiazdę.
13|Il cavaliere ha rotto lo scudo.|Rycerz rozbił tarczę.
13|Il drago è uscito dal castello.|Smok wyszedł z zamku.
13|Anna ha acceso la candela con il fuoco del camino.|Anna zapaliła świecę od ognia w kominku.
13|Il gatto ha rotto il vaso.|Kot stłukł wazon.
13|Abbiamo portato il sacco al mulino.|Zanieśliśmy worek do młyna.
13|Marco è salito sulla torre.|Marco wszedł na wieżę.
13|Il lupo è arrivato vicino alla casa.|Wilk podszedł pod dom.
13|Abbiamo dormito in una tenda.|Spaliśmy w namiocie.
13|Il fabbro ha messo la spada sull’incudine.|Kowal położył miecz na kowadle.
13|Giulia ha trovato una moneta nella fontana.|Giulia znalazła w fontannie monetę.
13|Hanno venduto il cavallo e il carro.|Sprzedali konia i wóz.
13|La nave è partita senza l’ancora.|Statek wypłynął bez kotwicy.
13|La nonna ha preparato la zuppa con la zucca.|Babcia przygotowała zupę z dyni.
13|Il re ha perso la corona.|Król zgubił koronę.
13|Abbiamo mangiato il pesce con il limone.|Zjedliśmy rybę z cytryną.
13|Marco ha pulito lo specchio.|Marco wyczyścił lustro.
13|L’ape è entrata dalla finestra.|Pszczoła wleciała przez okno.
13|Il fantasma ha suonato la campana.|Duch zadzwonił dzwonem.
28|Da bambina Anna aveva paura del ragno.|Jako dziecko Anna bała się pająka.
28|Il nonno leggeva un libro vicino al fuoco.|Dziadek czytał książkę przy ogniu.
28|Mentre il gatto dormiva, il topo mangiava il pane.|Kiedy kot spał, mysz jadła chleb.
28|La casa aveva una porta verde.|Dom miał zielone drzwi.
28|Ogni sera la campana suonava tre volte.|Co wieczór dzwon bił trzy razy.
28|Il cavallo era stanco e aveva sete.|Koń był zmęczony i chciało mu się pić.
28|C’era una volta un re senza corona.|Był sobie kiedyś król bez korony.
28|Dalla torre si vedeva tutto il mare.|Z wieży widać było całe morze.
28|Quando pioveva, il cane dormiva sotto il letto.|Kiedy padało, pies spał pod łóżkiem.
28|Il mulino lavorava giorno e notte.|Młyn pracował dniem i nocą.
33|Domani compreremo un tappeto nuovo.|Jutro kupimy nowy dywan.
33|Se piove, chiuderemo la finestra.|Jeśli będzie padać, zamkniemy okno.
33|Un giorno avremo una casa vicino al mare.|Kiedyś będziemy mieć dom nad morzem.
33|Il drago tornerà quando la torre sarà vuota.|Smok wróci, kiedy wieża będzie pusta.
33|Chi troverà la chiave aprirà il forziere.|Kto znajdzie klucz, otworzy kufer.
33|Con questa barca arriveremo all’isola.|Tą łodzią dopłyniemy na wyspę.
33|Potremmo dormire nella tenda.|Moglibyśmy spać w namiocie.
33|Comprerei il cavallo, ma costa troppo.|Kupił(a)bym konia, ale za dużo kosztuje.
33|Senza la lanterna non troveremo il pozzo.|Bez latarni nie znajdziemy studni.
33|Il cane mangerebbe tutta la torta.|Pies zjadłby cały tort.
38|Spero che il gatto non sia sul tetto.|Mam nadzieję, że kota nie ma na dachu.
38|Penso che la chiave sia nel cesto.|Myślę, że klucz jest w koszu.
38|Se avessi un cavallo, andrei al castello.|Gdybym miał(a) konia, jechał(a)bym do zamku.
38|Voglio che tu veda il mare.|Chcę, żebyś zobaczył(a) morze.
38|Se il lupo fosse buono, la pecora non avrebbe paura.|Gdyby wilk był dobry, owca by się nie bała.`).map(([od,it,pl],i)=>({k:'s|b|'+i,od:+od,it,pl}));
// rzecz|biernik|rodzaj po polsku (m, z, n, p = mnoga)|znaczniki: j jedzenie, r rzecz do wzięcia, z zwierzę, w widok
const RZ=lin(`casa|dom|m|w
porta|drzwi|p|w
finestra|okno|n|w
torre|wieżę|z|w
chiesa|kościół|m|w
castello|zamek|m|w
ponte|most|m|w
statua|posąg|m|w
fontana|fontannę|z|w
pozzo|studnię|z|w
bandiera|flagę|z|wr
torcia|pochodnię|z|r
mulino|młyn|m|w
barile|beczkę|z|r
sacco|worek|m|r
cesto|kosz|m|r
secchio|wiadro|n|r
carro|wóz|m|w
sedia|krzesło|n|r
tavolo|stół|m|r
bicchiere|kieliszek|m|r
bottiglia|butelkę|z|r
piatto|talerz|m|r
brocca|dzban|m|r
pane|chleb|m|j
formaggio|ser|m|j
prosciutto|szynkę|z|j
mela|jabłko|n|j
arancia|pomarańczę|z|j
limone|cytrynę|z|j
pomodoro|pomidora|m|j
pesce|rybę|z|j
uovo|jajko|n|j
zucca|dynię|z|j
fiore|kwiat|m|r
vaso|wazon|m|r
albero|drzewo|n|w
pentola|garnek|m|r
scopa|miotłę|z|r
scala|drabinę|z|r
corda|linę|z|r
martello|młotek|m|r
ascia|siekierę|z|r
spada|miecz|m|r
scudo|tarczę|z|r
elmo|hełm|m|r
arco|łuk|m|r
chiave|klucz|m|r
libro|książkę|z|r
candela|świecę|z|r
campana|dzwon|m|w
tamburo|bęben|m|r
maschera|maskę|z|r
specchio|lustro|n|r
camicia|koszulę|z|r
cavallo|konia|m|z
asino|osła|m|z
cane|psa|m|z
gatto|kota|m|z
gallina|kurę|z|z
pecora|owcę|z|z
mucca|krowę|z|z
barca|łódź|z|w
nave|statek|m|w
rete|sieć|z|r
stella|gwiazdę|z|w
regalo|prezent|m|r
leone|lwa|m|z
mare|morze|n|w
fiume|rzekę|z|w
gonna|spódnicę|z|r
letto|łóżko|n|r
cuscino|poduszkę|z|r
coperta|koc|m|r
armadio|szafę|z|r
tappeto|dywan|m|r
poltrona|fotel|m|r
quadro|obraz|m|r
lampada|lampę|z|r
orologio|zegar|m|r
tazza|filiżankę|z|r
forchetta|widelec|m|r
coltello|nóż|m|r
cucchiaio|łyżkę|z|r
padella|patelnię|z|r
latte|mleko|n|j
burro|masło|n|j
zuppa|zupę|z|j
cipolla|cebulę|z|j
carota|marchewkę|z|j
patata|ziemniaka|m|j
salsiccia|kiełbasę|z|j
torta|tort|m|j
sega|piłę|z|r
pennello|pędzel|m|r
moneta|monetę|z|r
corona|koronę|z|r
anello|pierścionek|m|r
collana|naszyjnik|m|r
rosa|różę|z|r
anatra|kaczkę|z|z
rana|żabę|z|z
farfalla|motyla|m|z
pala|łopatę|z|r
clessidra|klepsydrę|z|r
coniglio|królika|m|z
lanterna|latarnię|z|r
osso|kość|z|r
catena|łańcuch|m|r
fungo|grzyb|m|j
topo|mysz|z|z
ragno|pająka|m|z
lupo|wilka|m|z
serpente|węża|m|z
orso|niedźwiedzia|m|z
drago|smoka|m|z`);
// znaczniki|włoski|polski; # = rzecz, % = rzecz w bierniku albo mianowniku (M na końcu wzoru), & = druga rzecz
const WZ=lin(`rwz|Vedo #.|Widzę %.
rwz|Vedo # e &.|Widzę % i ^.
rwz|Disegno #.|Rysuję %.
rwz|Oggi disegniamo # e &.|Dziś rysujemy % i ^.
rjwz|Dov’è #?|Gdzie jest @?
rjwz|Dove sono # e &?|Gdzie są @ i ~?
rj|Prendo # e &.|Biorę % i ^.
rj|Oggi compriamo #.|Dziś kupujemy %.
rj|Marco compra # e &.|Marco kupuje % i ^.
rj|Quanto costa #?|Ile kosztuje @?
rj|Puoi darmi #, per favore?|Możesz mi dać %?
rj|Vorrei comprare #.|Chcę kupić %.
r|Giulia porta # e &.|Giulia niesie % i ^.
r|Abbiamo trovato #.|Znaleźliśmy %.
j|Mangio #.|Jem %.
j|Ti piace #?|Lubisz %?
j|Per la cena servono # e &.|Na kolację potrzebne są @ i ~.
z|# dorme.|@ śpi.
z|# mangia e poi dorme.|@ je, a potem śpi.
z|# e & sono amici.|@ i ~ to przyjaciele.
z|# viene verso di me.|@ idzie w moją stronę.
rwz|# è *.|@ jest +.
rwz|# è molto *.|@ jest bardzo +.`);
const PRZ={rwz:[['grande','duży','duża','duże','duże'],['piccolo','mały','mała','małe','małe'],['vecchio','stary','stara','stare','stare'],['bello','ładny','ładna','ładne','ładne']]};
window.ZDANIA={BANK,RZ,WZ,PRZ};
}
