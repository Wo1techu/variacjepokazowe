// Słówka ukryte w świecie: rzeczy, które można kliknąć na mapie.
// Format: id|włoski z rodzajnikiem|polski|znaczniki|przykład|tłumaczenie przykładu
// Znaczniki: p = da się przynieść, m = liczba mnoga. Id trzyma postęp, więc go nie zmieniamy.
{
const TXT=`
casa|la casa|dom||La mia casa è piccola.|Mój dom jest mały.
porta|la porta|drzwi||Può chiudere la porta?|Może pan/pani zamknąć drzwi?
finestra|la finestra|okno||Posso aprire la finestra?|Mogę otworzyć okno?
tetto|il tetto|dach||C'è un gatto sul tetto.|Na dachu jest kot.
camino|il camino|komin, kominek||Il camino è acceso.|Kominek się pali.
balcone|il balcone|balkon||Vorrei una camera con balcone.|Chcę pokój z balkonem.
muro|il muro|mur||Il muro è molto vecchio.|Mur jest bardzo stary.
torre|la torre|wieża||Si può salire sulla torre?|Czy można wejść na wieżę?
chiesa|la chiesa|kościół||La chiesa è aperta fino alle sei.|Kościół jest otwarty do szóstej.
campanile|il campanile|dzwonnica||Il campanile è alto.|Dzwonnica jest wysoka.
palazzo|il palazzo|pałac, kamienica||Abito in un palazzo antico.|Mieszkam w starej kamienicy.
castello|il castello|zamek||Quanto costa visitare il castello?|Ile kosztuje zwiedzanie zamku?
ponte|il ponte|most||L'albergo è dopo il ponte.|Hotel jest za mostem.
colonna|la colonna|kolumna||Ci vediamo vicino alla colonna.|Spotkamy się przy kolumnie.
statua|la statua|posąg||Chi ha fatto questa statua?|Kto zrobił ten posąg?
fontana|la fontana|fontanna||Ci vediamo alla fontana.|Spotkamy się przy fontannie.
pozzo|il pozzo|studnia||Il pozzo è in mezzo alla piazza.|Studnia jest na środku placu.
portone|il portone|brama||Il portone chiude a mezzanotte.|Bramę zamyka się o północy.
bandiera|la bandiera|flaga, chorągiew||La bandiera è rossa e gialla.|Flaga jest czerwono-żółta.
insegna|l'insegna|szyld||Non vedo l'insegna del negozio.|Nie widzę szyldu sklepu.
torcia|la torcia|pochodnia, latarka|p|Hai una torcia?|Masz latarkę?
mulino|il mulino|młyn||Il mulino è fuori città.|Młyn jest za miastem.
teatro|il teatro|teatr||Stasera andiamo a teatro.|Dziś wieczorem idziemy do teatru.
trullo|il trullo|trullo, domek z kamiennym stożkiem||Dormiamo in un trullo.|Śpimy w trullo.
barile|il barile|beczka||Il barile è pieno di vino.|Beczka jest pełna wina.
cassa|la cassa|skrzynia, kasa||Si paga alla cassa.|Płaci się przy kasie.
sacco|il sacco|worek|p|Quanto pesa questo sacco?|Ile waży ten worek?
cesto|il cesto|kosz|p|Metti la frutta nel cesto.|Włóż owoce do kosza.
secchio|il secchio|wiadro|p|Il secchio è vuoto.|Wiadro jest puste.
carro|il carro|wóz||Il carro è pieno di fieno.|Wóz jest pełen siana.
ruota|la ruota|koło||Ho bucato una ruota.|Mam przebite koło.
panca|la panca|ława||Sediamoci sulla panca.|Usiądźmy na ławie.
sedia|la sedia|krzesło|p|È libera questa sedia?|Czy to krzesło jest wolne?
tavolo|il tavolo|stół||Vorrei prenotare un tavolo.|Chcę zarezerwować stolik.
bicchiere|il bicchiere|kieliszek, szklanka|p|Un bicchiere d'acqua, per favore.|Poproszę szklankę wody.
bottiglia|la bottiglia|butelka|p|Prendiamo una bottiglia di vino.|Weźmiemy butelkę wina.
piatto|il piatto|talerz, danie|p|Qual è il piatto del giorno?|Jakie jest danie dnia?
brocca|la brocca|dzban|p|Ci porta una brocca d'acqua?|Przyniesie nam pan/pani dzbanek wody?
pane|il pane|chleb|p|Vorrei un po' di pane.|Poproszę trochę chleba.
formaggio|il formaggio|ser|p|Questo formaggio è buonissimo.|Ten ser jest pyszny.
prosciutto|il prosciutto|szynka|p|Un panino con il prosciutto.|Kanapka z szynką.
mela|la mela|jabłko|p|Mangio una mela al giorno.|Jem jedno jabłko dziennie.
arancia|l'arancia|pomarańcza|p|Vorrei un succo d'arancia.|Poproszę sok pomarańczowy.
limone|il limone|cytryna|p|Un tè al limone, per favore.|Poproszę herbatę z cytryną.
uva|l'uva|winogrona|p|L'uva è dolce.|Winogrona są słodkie.
pomodoro|il pomodoro|pomidor|p|Spaghetti al pomodoro.|Spaghetti z pomidorami.
pesce|il pesce|ryba|p|Non mangio il pesce.|Nie jem ryb.
uovo|l'uovo|jajko|p|L'uovo è fresco.|Jajko jest świeże.
zucca|la zucca|dynia|p|Il risotto con la zucca è ottimo.|Risotto z dynią jest świetne.
fiore|il fiore|kwiat|p|Che bel fiore!|Jaki piękny kwiat!
vaso|il vaso|wazon, donica|p|Il vaso è sul balcone.|Donica jest na balkonie.
albero|l'albero|drzewo||Ci sediamo sotto l'albero.|Usiądziemy pod drzewem.
pino|il pino|sosna||Il pino è molto alto.|Sosna jest bardzo wysoka.
cipresso|il cipresso|cyprys||Il cipresso è il simbolo della Toscana.|Cyprys to symbol Toskanii.
ulivo|l'ulivo|drzewo oliwne||Questo ulivo ha mille anni.|To drzewo oliwne ma tysiąc lat.
cespuglio|il cespuglio|krzak||Il gatto è dietro il cespuglio.|Kot jest za krzakiem.
sasso|il sasso|kamień|p|Ho un sasso nella scarpa.|Mam kamyk w bucie.
legna|la legna|drewno na opał|p|La legna è finita.|Drewno się skończyło.
fuoco|il fuoco|ogień||Attenzione, il fuoco è caldo!|Uwaga, ogień jest gorący!
pentola|la pentola|garnek|p|L'acqua bolle nella pentola.|Woda gotuje się w garnku.
fieno|il fieno|siano||Il cavallo mangia il fieno.|Koń je siano.
scopa|la scopa|miotła|p|Dov'è la scopa?|Gdzie jest miotła?
scala|la scala|drabina, schody|p|La scala è a destra.|Schody są po prawej.
corda|la corda|lina, sznur|p|La corda è troppo corta.|Lina jest za krótka.
martello|il martello|młotek|p|Mi serve un martello.|Potrzebuję młotka.
incudine|l'incudine|kowadło||Il fabbro lavora sull'incudine.|Kowal pracuje na kowadle.
ascia|l'ascia|siekiera, topór|p|L'ascia taglia il legno.|Siekiera tnie drewno.
spada|la spada|miecz|p|La spada è pesante.|Miecz jest ciężki.
scudo|lo scudo|tarcza|p|Lo scudo è di legno.|Tarcza jest z drewna.
elmo|l'elmo|hełm|p|Il cavaliere porta l'elmo.|Rycerz nosi hełm.
lancia|la lancia|włócznia|p|La lancia è lunga.|Włócznia jest długa.
arco|l'arco|łuk|p|Sai tirare con l'arco?|Umiesz strzelać z łuku?
freccia|la freccia|strzała, strzałka|p|Segua la freccia.|Proszę iść za strzałką.
bersaglio|il bersaglio|cel, tarcza strzelnicza||Ho colpito il bersaglio!|Strzał prosto w cel!
chiave|la chiave|klucz|p|Ho perso la chiave.|Klucz mi się zgubił.
libro|il libro|książka|p|Sto leggendo un libro.|Czytam książkę.
candela|la candela|świeca|p|Accendiamo la candela.|Zapalmy świecę.
forziere|il forziere|kufer ze skarbem||Il forziere è chiuso a chiave.|Kufer jest zamknięty na klucz.
campana|la campana|dzwon||Senti la campana?|Słyszysz dzwon?
tamburo|il tamburo|bęben|p|Suono il tamburo.|Gram na bębnie.
tenda|la tenda|namiot, zasłona||Dormiamo in tenda.|Śpimy w namiocie.
maschera|la maschera|maska|p|A Carnevale porto una maschera.|W karnawale noszę maskę.
specchio|lo specchio|lustro|p|Mi guardo allo specchio.|Patrzę w lustro.
camicia|la camicia|koszula|p|Posso provare questa camicia?|Mogę przymierzyć tę koszulę?
cavallo|il cavallo|koń||Il cavallo è veloce.|Koń jest szybki.
asino|l'asino|osioł||L'asino porta i sacchi.|Osioł niesie worki.
cane|il cane|pies||Il cane è mio.|Pies jest mój.
gatto|il gatto|kot||Il gatto dorme al sole.|Kot śpi na słońcu.
gallina|la gallina|kura||La gallina fa le uova.|Kura znosi jajka.
maiale|il maiale|świnia, wieprzowina||Non mangio carne di maiale.|Nie jem wieprzowiny.
pecora|la pecora|owca||Il formaggio è di pecora.|To ser owczy.
mucca|la mucca|krowa||Bevo latte di mucca.|Piję krowie mleko.
barca|la barca|łódź||Facciamo un giro in barca.|Popłyńmy na przejażdżkę łodzią.
gondola|la gondola|gondola||Quanto costa un giro in gondola?|Ile kosztuje przejażdżka gondolą?
nave|la nave|statek||La nave parte alle otto.|Statek odpływa o ósmej.
ancora|l'ancora|kotwica||L'ancora è di ferro.|Kotwica jest z żelaza.
rete|la rete|sieć|p|I pesci sono nella rete.|Ryby są w sieci.
remo|il remo|wiosło|p|Ho perso un remo.|Wiosło mi się zgubiło.
cannone|il cannone|armata||Il cannone è sul castello.|Armata stoi na zamku.
palo|il palo|słup||La barca è legata al palo.|Łódź jest przywiązana do słupa.
croce|la croce|krzyż||La croce è sopra la porta.|Krzyż jest nad drzwiami.
cancello|il cancello|furtka, ogrodzenie||Il cancello è aperto.|Furtka jest otwarta.
bancarella|la bancarella|stragan||Compro la frutta alla bancarella.|Kupuję owoce na straganie.
presepe|il presepe|szopka||A Natale faccio il presepe.|Na Boże Narodzenie robię szopkę.
stella|la stella|gwiazda||Guarda quella stella!|Spójrz na tamtą gwiazdę!
regalo|il regalo|prezent|p|È un regalo per te.|To prezent dla ciebie.
abete|l'albero di Natale|choinka||L'albero di Natale è bellissimo.|Choinka jest prześliczna.
pupazzo|il pupazzo di neve|bałwan||Facciamo un pupazzo di neve!|Ulepmy bałwana!
fico|il fico d'India|opuncja||Il fico d'India ha le spine.|Opuncja ma kolce.
leone|il leone|lew||Il leone ha le ali.|Lew ma skrzydła.
cartello|il cartello|drogowskaz, tablica||Che cosa dice il cartello?|Co jest napisane na tablicy?
mare|il mare|morze||D'estate vado al mare.|Latem jeżdżę nad morze.
canale|il canale|kanał||La casa è sul canale.|Dom stoi nad kanałem.
fiume|il fiume|rzeka||Passeggiamo lungo il fiume.|Spacerujemy wzdłuż rzeki.
pelle|la pelle|skóra||Ho la pelle molto chiara.|Mam bardzo jasną skórę.
capelli|i capelli|włosy|m|Mia sorella ha i capelli lunghi.|Moja siostra ma długie włosy.
barba|la barba|broda||Mio nonno ha la barba bianca.|Mój dziadek ma białą brodę.
baffi|i baffi|wąsy|m|Il cameriere ha i baffi.|Kelner ma wąsy.
pantaloni|i pantaloni|spodnie|m|Questi pantaloni sono troppo lunghi.|Te spodnie są za długie.
gonna|la gonna|spódnica||La gonna rossa è bellissima.|Czerwona spódnica jest piękna.
rosso|rosso|czerwony||Un bicchiere di vino rosso, per favore.|Poproszę kieliszek czerwonego wina.
blu|blu|niebieski||La camicia blu è mia.|Niebieska koszula jest moja.
verde|verde|zielony||Aspettiamo il verde.|Czekamy na zielone.
giallo|giallo|żółty||Il limone è giallo.|Cytryna jest żółta.
bianco|bianco|biały||Preferisco il vino bianco.|Wolę białe wino.
nero|nero|czarny||Il gatto nero dorme.|Czarny kot śpi.
marrone|marrone|brązowy||Cerco una borsa marrone.|Szukam brązowej torby.
viola|viola|fioletowy||L'uva è viola.|Winogrona są fioletowe.
arancione|arancione|pomarańczowy||La zucca è arancione.|Dynia jest pomarańczowa.
grigio|grigio|szary||Oggi il cielo è grigio.|Dziś niebo jest szare.
letto|il letto|łóżko||Vorrei una camera con due letti.|Chcę pokój z dwoma łóżkami.
cuscino|il cuscino|poduszka|p|Mi porta un altro cuscino?|Przyniesie mi pan/pani drugą poduszkę?
coperta|la coperta|koc|p|Ho freddo, mi serve una coperta.|Zimno mi, potrzebuję koca.
armadio|l'armadio|szafa||I vestiti sono nell'armadio.|Ubrania są w szafie.
tappeto|il tappeto|dywan||Il cane dorme sul tappeto.|Pies śpi na dywanie.
poltrona|la poltrona|fotel||Questa poltrona è comoda.|Ten fotel jest wygodny.
libreria|la libreria|regał z książkami, księgarnia||C'è una libreria qui vicino?|Czy jest tu w pobliżu księgarnia?
quadro|il quadro|obraz|p|Chi ha dipinto questo quadro?|Kto namalował ten obraz?
lampada|la lampada|lampa|p|La lampada non funziona.|Lampa nie działa.
orologio|l'orologio|zegar, zegarek||L'orologio è avanti di cinque minuti.|Zegar spieszy się o pięć minut.
tazza|la tazza|filiżanka, kubek|p|Una tazza di tè, per favore.|Poproszę filiżankę herbaty.
forchetta|la forchetta|widelec|p|Mi manca la forchetta.|Brakuje mi widelca.
coltello|il coltello|nóż|p|Mi porta un coltello?|Przyniesie mi pan/pani nóż?
cucchiaio|il cucchiaio|łyżka|p|Il cucchiaio è sul tavolo.|Łyżka jest na stole.
padella|la padella|patelnia|p|La padella è calda.|Patelnia jest gorąca.
latte|il latte|mleko|p|Prendo un caffè con un po' di latte.|Wezmę kawę z odrobiną mleka.
burro|il burro|masło|p|Pane, burro e marmellata.|Chleb, masło i dżem.
zuppa|la zuppa|zupa|p|La zuppa è troppo calda.|Zupa jest za gorąca.
cipolla|la cipolla|cebula|p|Senza cipolla, per favore.|Bez cebuli, proszę.
aglio|l'aglio|czosnek|p|C'è l'aglio in questo piatto?|Czy w tym daniu jest czosnek?
carota|la carota|marchewka|p|Compro un chilo di carote.|Kupuję kilogram marchewki.
patata|la patata|ziemniak|p|Il pollo con le patate, per favore.|Poproszę kurczaka z ziemniakami.
salsiccia|la salsiccia|kiełbasa|p|La salsiccia è piccante.|Kiełbasa jest ostra.
torta|la torta|tort, ciasto|p|Ho fatto una torta di mele.|To moje ciasto z jabłkami.
sega|la sega|piła|p|La sega taglia il legno.|Piła tnie drewno.
chiodo|il chiodo|gwóźdź|p|Il quadro è appeso a un chiodo.|Obraz wisi na gwoździu.
pinza|la pinza|szczypce|p|Mi passi la pinza?|Podasz mi szczypce?
pennello|il pennello|pędzel|p|Il pittore usa il pennello.|Malarz używa pędzla.
oro|l'oro|złoto||L'anello è d'oro.|Pierścionek jest ze złota.
moneta|la moneta|moneta|p|Ha una moneta da un euro?|Ma pan/pani monetę jedno euro?
corona|la corona|korona|p|Il re porta la corona.|Król nosi koronę.
anello|l'anello|pierścionek|p|Che bell'anello!|Jaki piękny pierścionek!
collana|la collana|naszyjnik|p|Vorrei vedere quella collana.|Chcę zobaczyć tamten naszyjnik.
gemma|la gemma|klejnot|p|La gemma è verde.|Klejnot jest zielony.
rosa|la rosa|róża|p|Una rosa per te.|Róża dla ciebie.
ciliegio|il ciliegio|drzewo wiśniowe, czereśnia||Il ciliegio è in fiore.|Wiśnia kwitnie.
laghetto|il laghetto|staw||Ci sono i pesci nel laghetto.|W stawie są ryby.
anatra|l'anatra|kaczka||L'anatra nuota nel laghetto.|Kaczka pływa w stawie.
rana|la rana|żaba||La rana salta nell'acqua.|Żaba skacze do wody.
farfalla|la farfalla|motyl||La farfalla è sul fiore.|Motyl siedzi na kwiatku.
erba|l'erba|trawa||Non calpestare l'erba.|Nie deptać trawy.
annaffiatoio|l'annaffiatoio|konewka|p|L'annaffiatoio è pieno d'acqua.|Konewka jest pełna wody.
rastrello|il rastrello|grabie|p|Il rastrello è vicino al muro.|Grabie są przy murze.
pala|la pala|łopata|p|Mi serve una pala per la neve.|Potrzebuję łopaty do śniegu.
clessidra|la clessidra|klepsydra||La clessidra misura il tempo.|Klepsydra mierzy czas.
ape|l'ape|pszczoła||L'ape fa il miele.|Pszczoła robi miód.
coniglio|il coniglio|królik||Il coniglio mangia la carota.|Królik je marchewkę.
portale|il portale|portal||Il portale è magico.|Portal jest magiczny.
lanterna|la lanterna|latarnia, lampion|p|Accendi la lanterna, è buio.|Zapal latarnię, jest ciemno.
osso|l'osso|kość|p|Il cane ha un osso.|Pies ma kość.
teschio|il teschio|czaszka||C'è un teschio sulla porta.|Na drzwiach jest czaszka.
catena|la catena|łańcuch|p|La catena della bici è rotta.|Łańcuch roweru jest zepsuty.
gabbia|la gabbia|klatka||La gabbia è vuota.|Klatka jest pusta.
ragnatela|la ragnatela|pajęczyna||C'è una ragnatela in bagno.|W łazience jest pajęczyna.
fungo|il fungo|grzyb|p|Una pizza ai funghi.|Pizza z grzybami.
topo|il topo|mysz, szczur||C'è un topo in cucina!|W kuchni jest mysz!
ragno|il ragno|pająk||Ho paura dei ragni.|Boję się pająków.
pipistrello|il pipistrello|nietoperz||Il pipistrello dorme di giorno.|Nietoperz śpi w dzień.
lupo|il lupo|wilk||In bocca al lupo!|Powodzenia! (dosłownie: w paszczy wilka)
serpente|il serpente|wąż||Attenzione, un serpente!|Uwaga, wąż!
scheletro|lo scheletro|szkielet||Lo scheletro ha una spada.|Szkielet ma miecz.
fantasma|il fantasma|duch||Il castello ha un fantasma.|Zamek ma swojego ducha.
orso|l'orso|niedźwiedź||L'orso ha fame.|Niedźwiedź jest głodny.
drago|il drago|smok||Il drago custodisce il tesoro.|Smok strzeże skarbu.
`;
const W={},ORDER=[];
for(const l of TXT.trim().split('\n')){const[id,it,pl,f,ex,exPl]=l.split('|');W[id]={id,it,pl,carry:f.includes('p'),many:f.includes('m'),ex,exPl};ORDER.push(id)}
// Rodzaj po rodzajniku: kolor w dzienniku pomaga zapamiętać il/la
const FEM=new Set('insegna arancia uva ascia ancora incudine erba anatra ape'.split(' '));
for(const id of ORDER){const w=W[id],a=w.it.split(/[ ']/)[0];w.g=!w.it.includes(' ')&&!w.it.includes("'")?'':a==='la'||(a==='l'&&FEM.has(id))?'f':'m'}
// Prośby mieszkańców. {x} to rzeczownik z rodzajnikiem określonym.
const CARRY=[['Mi porti {x}, per favore.','Proszę mi przynieść:'],['Mi serve {x}.','Potrzebuję:'],['Potrebbe portarmi {x}?','Czy może mi pan/pani przynieść:'],['Mi dia {x}, per favore.','Proszę mi podać:'],['Vorrei {x}, grazie.','Poproszę:']];
const FIXED=[["Dov'è {x}?",'Gdzie jest:'],['Sto cercando {x}.','Szukam:'],['Mi fa vedere {x}?','Pokaże mi pan/pani:'],['Non trovo {x}. Mi aiuta?','Nie mogę znaleźć:']];
const ask=(id,k)=>{const w=W[id],p=(w.carry?CARRY:FIXED),q=p[k%p.length];return{it:q[0].replace('{x}',w.it),pl:q[1]+' '+w.pl.split(',')[0]+'.'}};
window.RZECZY={W,ORDER,ask};
}
