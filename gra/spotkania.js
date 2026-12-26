// Rozmowy z przechodniami: w każdym mieście jeden mężczyzna i jedna kobieta mają swoją sprawę. Zapis jak w historia.js.
// @ id | miasto | m albo f | imię | kim jest
window.SPOTKANIA={};SCENY(`
@ luis | ortisei | m | Luis | drwal, który pokłócił się z bratem
# start
p: Buongiorno! Lei cammina tanto, eh? Io invece sto sempre qui, vicino al bosco, con la mia legna e i miei pensieri. | Dzień dobry! Dużo {pan|pani} chodzi, co? A ja ciągle jestem tutaj, przy lesie, z moim drewnem i moimi myślami.
p: Ho un fratello, si chiama Otto. Abita nella casa di fronte. Non parliamo da dieci anni, per una campana. | Mam brata, nazywa się Otto. Mieszka w domu naprzeciwko. Nie rozmawiamy od dziesięciu lat, przez dzwonek.
* Una campana? Perché? | Dzwonek? Dlaczego? > campana
* Dieci anni sono tanti. | Dziesięć lat to dużo. > tanti ; cuore+1
* Non sono affari miei. | To nie moja sprawa. > affari
# campana
p: La campana della nostra mucca, la Bruna. Lui dice: è mia. Io dico: no, è mia. La mucca non c’è più, ma la campana è ancora qui. | Dzwonek naszej krowy, Bruny. On mówi: jest mój. Ja mówię: nie, jest mój. Krowy już nie ma, ale dzwonek ciągle jest.
> che
# tanti
p: Sì, sono tanti. La sera vedo la sua luce, lui vede la mia luce. E nessuno apre la porta. | Tak, to dużo. Wieczorem widzę jego światło, on widzi moje światło. I nikt nie otwiera drzwi.
> che
# affari
p: Ha ragione, scusi. Ma io parlo solo con gli alberi, e gli alberi non rispondono mai. | Racja, przepraszam. Ale ja rozmawiam tylko z drzewami, a drzewa nigdy nie odpowiadają.
> che
# che
n: Luis wyciąga zza pazuchy mały mosiężny dzwonek. Jest wypolerowany, jakby ktoś czyścił go codziennie.
p: E adesso arriva la nebbia, e io ho paura. Forse domani non ricordo più il nome di mio fratello. Che cosa faccio? | A teraz nadchodzi mgła i boję się. Może jutro nie będę już pamiętać imienia brata. Co mam zrobić?
* Porti la campana a Otto, stasera. | Proszę zanieść dzwonek Ottonowi, dziś wieczorem. > porta ; cuore+1
* Vengo io con Lei. | Pójdę z panem. > insieme ; cuore+1 ; vero+1
* Venda la campana a me. | Proszę sprzedać dzwonek mnie. > vendi
# porta
p: Stasera… Sì. Porto la campana, una bottiglia di vino e un po’ di formaggio. Senza formaggio lui non apre. | Dziś wieczorem… Tak. Zaniosę dzwonek, butelkę wina i trochę sera. Bez sera on nie otworzy.
> fine
# insieme
n: Idziecie przez ulicę. Luis puka. Drzwi otwierają się tak szybko, jakby ktoś stał za nimi od dziesięciu lat.
p: Otto! Questa è la tua campana. No, aspetta: è la nostra campana. | Otto! To jest twój dzwonek. Nie, czekaj: to nasz dzwonek.
> fine
# vendi
p: Venderla? No, no. Adesso capisco: se non voglio venderla, allora non è una campana. È mio fratello. | Sprzedać? Nie, nie. Teraz rozumiem: jeśli nie chcę go sprzedać, to nie jest dzwonek. To mój brat.
> fine
# fine
p: Grazie. Lei è una persona buona. Prenda queste monete, sono poche, ma sono oneste. | Dziękuję. Dobry z {pana|pani} człowiek. Proszę wziąć te monety, jest ich mało, ale są uczciwe.
> koniec ; monety+12
# koniec
n: Wieczorem w obu domach pali się światło. A potem już tylko w jednym.
! Luis z Ortisei po dziesięciu latach znowu rozmawia z bratem.

@ marta | ortisei | f | Marta | czeka na list od syna
# start
p: Scusi, Lei sa leggere? Che domanda, vero? Anch’io so leggere. Ma stamattina guardo le lettere, e le lettere sono solo piccoli segni neri. | Przepraszam, umie {pan|pani} czytać? Co za pytanie, prawda? Ja też umiem czytać. Ale dziś rano patrzę na litery, a litery to tylko małe czarne znaczki.
* È la nebbia. Non è colpa Sua. | To mgła. To nie {pana|pani} wina. > nebbia ; cuore+1
* Mi dia la lettera. | Proszę mi dać list. > lettera
# nebbia
p: Grazie. Mia vicina dice che sono vecchia. Ma io ho cinquantadue anni e ballo ancora! | Dziękuję. Moja sąsiadka mówi, że jestem stara. Ale ja mam pięćdziesiąt dwa lata i jeszcze tańczę!
> lettera
# lettera
n: Podaje ci kopertę. Jest otwarta i pognieciona, jakby ktoś próbował ją czytać wiele razy.
p: È di mio figlio Simone. Lavora lontano, a Milano. Scrive una volta all’anno. Che cosa dice? La prego, dica la verità. | To od mojego syna, Simone. Pracuje daleko, w Mediolanie. Pisze raz w roku. Co mówi? Proszę powiedzieć prawdę.
l: Cara mamma, quest’anno non vengo a casa per le feste. Ho molto lavoro. Scusa. Ti voglio bene. Simone. | Kochana mamo, w tym roku nie przyjadę do domu na święta. Mam dużo pracy. Przepraszam. Kocham cię. Simone.
* Non viene, signora. Ma Le vuole bene. | Nie przyjedzie. Ale kocha panią. > verita ; vero+1
* Dice che arriva presto! | Mówi, że niedługo przyjedzie! > bugia ; vero-1
# verita
p: Lo so. L’ho capito dalla Sua faccia. Ma «ti voglio bene» è scritto lì, davvero? | Wiem. Widać to po {pana|pani} twarzy. Ale „kocham cię” naprawdę jest tam napisane?
* Sì, qui. Guardi, con me. | Tak, tutaj. Proszę popatrzeć, razem ze mną. > impara ; cuore+1
* Risponda subito a Simone! | Proszę od razu odpisać synowi! > scrivi
# bugia
p: Presto? Allora preparo la sua camera, compro il pane, cucino i canederli… Un momento. Lei non mi guarda negli occhi. | Niedługo? To przygotuję jego pokój, kupię chleb, ugotuję knedle… Chwileczkę. Nie patrzy mi {pan|pani} w oczy.
p: Ho capito. È una bugia gentile, ma è una bugia. Io preferisco una verità piccola e fredda, come la neve. | Rozumiem. To miłe kłamstwo, ale kłamstwo. Wolę małą, zimną prawdę, jak śnieg.
> scrivi
# impara
n: Prowadzisz jej palec po papierze, litera po literze. Przy trzecim słowie czyta już sama.
p: Ti… voglio… bene. Ecco! Le lettere tornano. Piano, come gli uccelli in primavera. | Ko… cham… cię. O! Litery wracają. Powoli, jak ptaki na wiosnę.
> scrivi
# scrivi
p: Allora scrivo io a lui: Caro Simone, se tu non vieni, vengo io. Compro il biglietto domani. | W takim razie to ja napiszę do niego: Drogi Simone, jeśli ty nie przyjeżdżasz, to ja przyjadę. Jutro kupuję bilet.
* Brava! Buon viaggio! | Świetnie! Dobrej podróży! > fine
# fine
p: Milano, aspettami! E Lei prenda una fetta di strudel. Anzi, due: una è per il lupo. | Mediolanie, czekaj na mnie! A {pan|pani} niech weźmie kawałek strudla. Albo dwa: jeden dla wilka.
> koniec ; argo+1
# koniec
n: Argo zjada oba, zanim zdążysz zaprotestować.
! Marta z Ortisei znowu czyta i jedzie do syna do Mediolanu.

@ zaccaria | venezia | m | Zaccaria | handlarz tajemnic
# start
p: Psst! Venga qui, all’ombra. Io vendo una cosa che nessuno vende a Venezia. Non è vetro, non è seta, non è pesce. | Psst! Proszę tu podejść, do cienia. Sprzedaję coś, czego nikt w Wenecji nie sprzedaje. To nie szkło, nie jedwab, nie ryby.
* Che cosa vende? | Co pan sprzedaje? > segreti
* Non compro niente da chi parla piano. | Nie kupuję niczego od kogoś, kto mówi szeptem. > piano ; vero+1
# piano
p: Intelligente! Ma a Venezia tutti parlano piano, perché l’acqua porta le voci da una finestra all’altra. | Mądrze! Ale w Wenecji wszyscy mówią cicho, bo woda niesie głosy od okna do okna.
> segreti
# segreti
p: Vendo segreti. Segreti piccoli, dieci monete. Segreti grandi, venti. Mio padre faceva la stessa cosa, e anche mio nonno. | Sprzedaję tajemnice. Małe tajemnice, dziesięć monet. Duże, dwadzieścia. Mój ojciec robił to samo, i dziadek też.
* Un segreto piccolo, per favore. | Małą tajemnicę poproszę. > piccolo ; monety-10
* Facciamo uno scambio: un mio segreto per uno Suo. | Zróbmy wymianę: moja tajemnica za pana. > scambio ; vero+1
* I segreti degli altri non si vendono. | Cudzych tajemnic się nie sprzedaje. > morale ; cuore+1
# piccolo
p: Bene. La signora del terzo piano non ha un gatto. È lei che fa «miao» ogni notte, perché ha paura dei ladri. | Dobrze. Pani z trzeciego piętra nie ma kota. To ona miauczy co noc, bo boi się złodziei.
n: Wybuchasz śmiechem. Z trzeciego piętra odpowiada ci oburzone miauknięcie.
> grande
# scambio
j: Non ricordo il mio passato. | Nie pamiętam swojej przeszłości.
p: Oh. Questo vale più di venti monete. Mi dispiace davvero. Allora Le dico una cosa che non ho mai detto a nessuno. | Och. To jest warte więcej niż dwadzieścia monet. Naprawdę mi przykro. W takim razie powiem coś, czego nigdy nikomu nie mówiłem.
> grande
# morale
p: Lo dice anche mia moglie. Per questo dorme con le orecchie chiuse e io con la bocca aperta. | Moja żona też tak mówi. Dlatego ona śpi z zatkanymi uszami, a ja z otwartymi ustami.
> grande
# grande
p: Ascolti: io invento tutto. Non conosco nessun segreto. La gente però è felice quando crede di sapere qualcosa. | Proszę posłuchać: ja wszystko wymyślam. Nie znam żadnej tajemnicy. Ale ludzie są szczęśliwi, kiedy wierzą, że coś wiedzą.
* Allora Lei è un poeta! | W takim razie jest pan poetą! > poeta ; cuore+1
* Allora Lei è un bugiardo. | W takim razie jest pan kłamcą. > bugiardo ; vero+1
# poeta
p: Un poeta! Nessuno mi ha mai chiamato così. Domani scrivo un cartello nuovo: Zaccaria, storie per ogni borsa. | Poetą! Nikt mnie tak nigdy nie nazwał. Jutro napiszę nowy szyld: Zaccaria, historie na każdą kieszeń.
> fine
# bugiardo
p: Sì, ma un bugiardo onesto: gliel’ho appena detto! Va bene, va bene. Da domani scrivo sul cartello: storie inventate. | Tak, ale uczciwym kłamcą: przecież właśnie to powiedziałem! No dobrze. Od jutra napiszę na szyldzie: historie zmyślone.
> fine
# fine
p: E adesso un consiglio vero, gratis: quando un uomo vestito di rosso Le offre qualcosa, dica sempre di no. | A teraz prawdziwa rada, za darmo: kiedy mężczyzna w czerwieni coś {panu|pani} proponuje, proszę zawsze mówić nie.
n: Mówi to bez uśmiechu. Pierwszy raz dzisiaj.
! Zaccaria z Wenecji sprzedaje zmyślone tajemnice i ostrzega przed mężczyzną w czerwieni.

@ bettina | venezia | f | Bettina | szuka tajemniczego tancerza
# start
p: Aiuto, ho bisogno di Lei! Ieri sera, al ballo, ho ballato tre ore con un uomo in maschera. Non mi ha detto il suo nome. | Pomocy, potrzebuję {pana|pani}! Wczoraj na balu tańczyłam trzy godziny z mężczyzną w masce. Nie powiedział mi, jak się nazywa.
p: So solo tre cose: balla malissimo, ride come un bambino e profuma di pane. | Wiem tylko trzy rzeczy: tańczy fatalnie, śmieje się jak dziecko i pachnie chlebem.
* Profuma di pane? Cerchi un fornaio! | Pachnie chlebem? Proszę szukać piekarza! > fornaio ; vero+1
* Perché vuole trovarlo, se balla malissimo? | Po co go szukać, skoro tańczy fatalnie? > perche
* E Lei gli ha detto il Suo nome? | A powiedziała mu pani, jak się nazywa? > nome
# fornaio
p: Un fornaio! Ma certo! A Venezia ci sono quattordici fornai. Ne conosco tredici, e sono tutti sposati. | Piekarza! Ależ oczywiście! W Wenecji jest czternastu piekarzy. Trzynastu znam i wszyscy są żonaci.
> quattordici
# perche
p: Perché mi ha pestato i piedi trenta volte e trenta volte mi ha chiesto scusa. Nessuno mi chiede mai scusa. | Bo trzydzieści razy nadepnął mi na nogę i trzydzieści razy przeprosił. Mnie nikt nigdy nie przeprasza.
> quattordici
# nome
p: Io? No! Anch’io avevo una maschera. Oh, che stupida: allora forse anche lui mi sta cercando! | Ja? Nie! Ja też miałam maskę. Och, głupia ja: więc może on też mnie szuka!
> quattordici
# quattordici
n: Z zaułka wychodzi chłopak z koszem bułek. Potyka się o próg, bułki toczą się po bruku, a on śmieje się jak dziecko.
p: Quella risata… È lui! No, non guardi! Anzi sì, guardi. Che cosa faccio adesso? | Ten śmiech… To on! Nie, proszę nie patrzeć! Albo tak, proszę patrzeć. Co mam teraz zrobić?
* Gli dica buongiorno. È una parola facile. | Proszę mu powiedzieć dzień dobry. To łatwe słowo. > ciao ; cuore+1
* Raccolga il pane con lui. | Proszę pozbierać z nim bułki. > pane ; cuore+1
* Pesti il suo piede! | Proszę nadepnąć mu na nogę! > piede
# ciao
n: Bettina podchodzi i otwiera usta. Wychodzi z nich „Buonanotte”. Jest jedenasta rano. Chłopak czerwieni się po uszy.
> fine
# pane
n: Klękają po dwóch stronach kosza i sięgają po tę samą bułkę. Żadne nie puszcza.
> fine
# piede
n: Bettina robi to z całej siły. Chłopak podskakuje, patrzy na nią i nagle wszystko rozumie. „To pani!”, krzyczy.
> fine
# fine
p: Si chiama Pietro! Stasera balliamo ancora. Domani compro un paio di scarpe più dure. Grazie, grazie, grazie! | Nazywa się Pietro! Dziś wieczorem znowu tańczymy. Jutro kupię twardsze buty. Dziękuję, dziękuję, dziękuję!
* Buona fortuna, e attenta ai piedi! | Powodzenia i uwaga na stopy! > koniec
# koniec
n: Dostajesz ciepłą bułkę. Smakuje jak czyjeś szczęście.
! Bettina z Wenecji odnalazła tancerza, który pachnie chlebem.

@ lapo | firenze | m | Lapo | uczeń malarza, który coś zepsuł
# start
p: Lei non ha visto niente, vero? Io non sono qui. Se arriva il maestro, Lei non mi ha mai incontrato. | {Pan nic nie widział|Pani nic nie widziała}, prawda? Mnie tu nie ma. Jeśli przyjdzie mistrz, nigdy się nie spotkaliśmy.
* Che cosa è successo? | Co się stało? > successo
* Perché hai le mani verdi? | Dlaczego masz zielone ręce? > successo ; vero+1
# successo
p: Ieri il maestro mi ha detto: Lapo, pulisci l’affresco, ma non toccare l’angelo. Io ho pulito tutto, benissimo. Poi mi sono appoggiato al muro. | Wczoraj mistrz powiedział mi: Lapo, wyczyść fresk, ale nie dotykaj anioła. Wyczyściłem wszystko, pięknie. A potem oparłem się o ścianę.
p: Adesso l’angelo ha una mano verde sulla faccia. La mia. | Teraz anioł ma na twarzy zieloną dłoń. Moją.
n: Bardzo starasz się nie roześmiać.
* Devi dire la verità al maestro. | Musisz powiedzieć mistrzowi prawdę. > verita ; vero+1
* Possiamo dipingere qualcosa sopra. | Możemy coś na tym namalować. > dipingi
* Scappa. Ti aiuto io. | Uciekaj. Pomogę ci. > scappa ; vero-1
# verita
p: La verità? Il maestro ha una voce che fa cadere i piccioni dai tetti! Però… mia madre ha sempre detto che una colpa confessata pesa la metà. | Prawdę? Mistrz ma głos, od którego gołębie spadają z dachów! Chociaż… mama zawsze mówiła, że wina wyznana waży o połowę mniej.
> maestro
# dipingi
p: Sopra? Aspetti… Una mano verde può diventare una foglia. Cinque dita, cinque foglie. Un ramo d’ulivo! | Na tym? Zaraz… Zielona dłoń może stać się liściem. Pięć palców, pięć liści. Gałązka oliwna!
> maestro
# scappa
n: Biegniecie za róg i wpadacie prosto na wysokiego mężczyznę z pędzlem za uchem. Lapo blednie.
> maestro
# maestro
n: Mistrz stoi przed freskiem. Milczy. To gorsze niż krzyk.
p: Maestro, sono stato io. Ho sbagliato e ho avuto paura. Mi dispiace. | Mistrzu, to ja. Popełniłem błąd i się bałem. Przykro mi.
n: Mistrz przechyla głowę. „Trzydzieści lat czekałem, aż ten anioł przestanie być nudny”, mówi w końcu i podaje chłopcu pędzel.
p: Ha sentito? Mi ha dato un pennello! Prima portavo solo i secchi d’acqua. | {Słyszał pan|Słyszała pani}? Dał mi pędzel! Dotąd nosiłem tylko wiadra z wodą.
* Gli errori sono porte, Lapo. | Błędy to drzwi, Lapo. > fine ; cuore+1
* Lavati le mani, adesso. | A teraz umyj ręce. > lava
# lava
p: Mai più! Questa mano è famosa. Ha dipinto un angelo a Firenze. | Nigdy więcej! Ta ręka jest sławna. Namalowała anioła we Florencji.
> fine
# fine
p: Un giorno dipingo anche Lei, con il Suo lupo. Lui sarà bellissimo. Lei… farò del mio meglio. | Kiedyś namaluję też {pana|panią}, z wilkiem. On będzie przepiękny. A {pan|pani}… postaram się.
! Lapo z Florencji przyznał się do zielonej dłoni na fresku i dostał pierwszy pędzel.

@ ginevra | firenze | f | Ginevra | uciekła z własnego ślubu
# start
n: Kobieta idzie szybko i co chwila ogląda się za siebie. Spod szarego płaszcza wystaje biały rąbek ślubnej sukni.
p: Cammini accanto a me e parli del tempo, per favore. Mi stanno cercando in tre: mio padre, il prete e un uomo che non amo. | Proszę iść obok mnie i mówić o pogodzie. Szuka mnie trzech: mój ojciec, ksiądz i mężczyzna, którego nie kocham.
* Che bella giornata, vero? | Piękny dzień, prawda? > tempo ; cuore+1
* È scappata dal Suo matrimonio? | Uciekła pani z własnego ślubu? > scappata
# tempo
p: Bellissima. Un po’ di vento, qualche nuvola, e una campana che ha suonato per me un’ora fa. | Przepiękny. Trochę wiatru, parę chmur i dzwon, który godzinę temu bił dla mnie.
> scappata
# scappata
p: Tutti hanno scelto per me: il vestito, i fiori, il marito. Stamattina il prete mi ha chiesto «vuoi?» e io ho capito che era la prima domanda della mia vita. | Wszyscy wybrali za mnie: suknię, kwiaty, męża. Dziś rano ksiądz zapytał mnie „czy chcesz?” i zrozumiałam, że to pierwsze pytanie w moim życiu.
p: Ho risposto di no. Poi ho corso. Non avevo mai corso così. | Odpowiedziałam, że nie. Potem pobiegłam. Nigdy wcześniej tak nie biegłam.
* Ha avuto coraggio. | To była odwaga. > coraggio ; cuore+1
* E lui? Come sta lui? | A on? Jak on się czuje? > lui ; vero+1
* Torni indietro, La prego. | Proszę wrócić. > torna
# coraggio
p: Coraggio? Ho le gambe che tremano. Forse il coraggio è proprio questo: gambe che tremano, ma che vanno avanti. | Odwaga? Nogi mi się trzęsą. Może odwaga to właśnie to: nogi, które się trzęsą, ale idą dalej.
> dove
# lui
p: Nessuno me l’ha chiesto, finora. Sa che cosa ha fatto? Mi ha aperto la porta. Mi ha detto piano: vai, prima che cambi idea mia madre. | Nikt mnie dotąd o to nie zapytał. Wie {pan|pani}, co zrobił? Otworzył mi drzwi. Powiedział cicho: idź, zanim moja matka zmieni zdanie.
> dove
# torna
p: No. Se torno, dormo tutta la vita. E io mi sono appena svegliata. | Nie. Jeśli wrócę, prześpię całe życie. A ja się dopiero obudziłam.
> dove
# dove
p: Adesso però non so dove andare. Ho questo vestito, un anello e mezza torta. | Tylko że teraz nie wiem, dokąd iść. Mam tę suknię, pierścionek i pół tortu.
* Che cosa Le piace fare? | Co pani lubi robić? > piace ; cuore+1
* Venda l’anello e parta per il mare. | Proszę sprzedać pierścionek i jechać nad morze. > mare
* Prima di tutto, mangiamo la torta. | Przede wszystkim zjedzmy tort. > torta
# piace
p: Nessuno mi ha mai chiesto nemmeno questo! Mi piacciono i numeri. Tenevo io i conti di mio padre, di nascosto. Potrei aprire una bottega! | O to też nikt mnie nigdy nie zapytał! Lubię liczby. To ja prowadziłam po cichu rachunki ojca. Mogłabym otworzyć sklep!
> fine
# mare
p: Il mare… L’ho visto solo nei quadri. Va bene. Vernazza, ho sentito dire, è un paese dove nessuno fa domande e tutti fanno il pesto. | Morze… Widziałam je tylko na obrazach. Dobrze. Vernazza, podobno, to miejsce, gdzie nikt nie zadaje pytań, a wszyscy robią pesto.
> fine
# torta
n: Siadacie na schodach kościoła i jecie tort weselny rękami. Argo dostaje cukrowe gołąbki.
p: È la colazione più bella della mia vita. E sa una cosa? La torta l’ho scelta io. | To najpiękniejsze śniadanie w moim życiu. I wie {pan|pani} co? Tort wybrałam ja.
> fine ; argo+1
# fine
p: Se mio padre Le chiede qualcosa, dica che ho preso la strada più lunga. È la verità. | Jeśli mój ojciec o coś zapyta, proszę powiedzieć, że wybrałam najdłuższą drogę. To prawda.
! Ginevra z Florencji uciekła z własnego ślubu i pierwszy raz wybrała sama.

@ tobia | vernazza | m | Tobia | rybak z listem w butelce
# start
p: Guardi che cosa ho pescato stamattina. Niente pesci, solo questa bottiglia. Dentro c’è una lettera, e io non so se aprirla. | Proszę spojrzeć, co dziś złowiłem. Żadnych ryb, tylko tę butelkę. W środku jest list i nie wiem, czy go otworzyć.
* La apra! Forse qualcuno ha bisogno di aiuto. | Proszę otworzyć! Może ktoś potrzebuje pomocy. > apri ; cuore+1
* Una lettera chiusa non è nostra. | Zamknięty list nie jest nasz. > chiusa ; vero+1
# chiusa
p: Lo diceva anche mio nonno. Ma diceva pure che il mare non regala niente per caso. | Mój dziadek też tak mówił. Ale mówił też, że morze niczego nie daje przypadkiem.
> apri
# apri
l: A chi trova questa bottiglia: mi chiamo Ada, ho nove anni e voglio un amico di penna che abita vicino al mare. | Do osoby, która znajdzie tę butelkę: nazywam się Ada, mam dziewięć lat i chcę mieć przyjaciela do listów, który mieszka nad morzem.
n: Tobia odwraca kartkę. Na dole jest data. Sprzed czterdziestu lat.
p: Quarant’anni… Mentre questa bottiglia viaggiava, io crescevo, mi sposavo, perdevo i capelli. E lei aspettava una risposta. | Czterdzieści lat… Kiedy ta butelka podróżowała, ja dorastałem, żeniłem się, traciłem włosy. A ona czekała na odpowiedź.
* Ada adesso ha quarantanove anni. Le scriva! | Ada ma teraz czterdzieści dziewięć lat. Proszę do niej napisać! > scrivi ; cuore+1
* Rimetta la bottiglia in mare. | Proszę wrzucić butelkę z powrotem do morza. > mare
* C’è un indirizzo? | Jest jakiś adres? > indirizzo
# indirizzo
p: Sì, una via di Genova. Sono due ore di treno. Quarant’anni in mare per due ore di treno! | Tak, ulica w Genui. To dwie godziny pociągiem. Czterdzieści lat w morzu na dwie godziny pociągiem!
> scrivi
# mare
p: E se nessuno la trova più? No. Il mare ha fatto la sua parte, adesso tocca a me. | A jeśli nikt jej już nie znajdzie? Nie. Morze zrobiło swoje, teraz moja kolej.
> scrivi
# scrivi
p: Io so fare i nodi, so leggere il vento, ma scrivere mi fa sudare. Mi aiuti: come comincio? | Umiem wiązać węzły, umiem czytać wiatr, ale od pisania się pocę. Proszę mi pomóc: jak zacząć?
w: Podyktuj początek listu: droga Ado, nazywam się Tobia | Cara Ada, mi chiamo Tobia. | cara/ciao/gentile, ada, tobia/chiamo/sono > lettera ; vero+1
# lettera
p: Cara Ada, mi chiamo Tobia. Abito vicino al mare. Scusa il ritardo. | Droga Ado, nazywam się Tobia. Mieszkam nad morzem. Przepraszam za spóźnienie.
n: Czyta to na głos trzy razy i za każdym razem ociera oczy, tłumacząc, że to od soli.
* È una lettera perfetta. | To doskonały list. > fine
* Aggiunga: porto io il pesce. | Proszę dopisać: ryby przywiozę ja. > pesce
# pesce
p: Ha! E porto anche il vino. Se devo fare una brutta figura, almeno la faccio a stomaco pieno. | Ha! I wino też przywiozę. Jeśli mam się zbłaźnić, to przynajmniej z pełnym brzuchem.
> fine
# fine
p: La nebbia ruba le parole, dicono. Però qualche volta il mare le restituisce. Prenda, l’ho trovata nella rete. | Podobno mgła kradnie słowa. Ale czasem morze je oddaje. Proszę, znalazłem to w sieci.
> koniec ; monety+15
# koniec
n: Na dłoni leży kilka starych monet, zimnych i słonych.
! Tobia z Vernazzy odpisał na list, który płynął czterdzieści lat.

@ rosa | vernazza | f | Rosa | strażniczka przepisu na pesto
# start
p: Si fermi! Annusi l’aria. Lo sente? Questo è il pesto della Carmela. Ci mette il burro. Il burro, capisce? È un crimine! | Stop! Proszę powąchać powietrze. Czuje {pan|pani}? To pesto Carmeli. Ona dodaje masło. Masło, rozumie {pan|pani}? To zbrodnia!
* E Lei che cosa ci mette? | A co pani dodaje? > ricetta
* A me piace, con il burro. | Mnie smakuje, z masłem. > burro ; vero+1
# burro
p: Io faccio finta di non aver sentito, perché Lei ha una faccia simpatica e un lupo molto grande. | Udam, że tego nie słyszałam, bo ma {pan|pani} sympatyczną twarz i bardzo dużego wilka.
> ricetta
# ricetta
p: La ricetta della mia famiglia è segreta da duecento anni. Basilico, pinoli, aglio, formaggio, olio… e un’altra cosa. Ma stamattina, mentre cucinavo, non la ricordavo più. | Przepis mojej rodziny jest tajny od dwustu lat. Bazylia, orzeszki piniowe, czosnek, ser, oliwa… i jeszcze jedna rzecz. Ale dziś rano, kiedy gotowałam, już jej nie pamiętałam.
p: L’ho detto solo a Lei. Se lo sa il paese, sono finita. | Powiedziałam to tylko {panu|pani}. Jeśli wieś się dowie, jestem skończona.
* Che cosa faceva Sua madre in cucina? | Co robiła w kuchni pani mama? > madre ; cuore+1
* Forse è il sale? | Może to sól? > sale ; vero+1
* Chieda a Carmela. | Proszę zapytać Carmelę. > carmela ; cuore+1
# madre
p: Mia madre cantava. Aveva il mortaio tra le ginocchia, la finestra era aperta, e lei buttava dentro qualcosa di bianco, così, senza guardare… | Mama śpiewała. Trzymała moździerz między kolanami, okno było otwarte i wrzucała coś białego, o tak, nie patrząc…
> sale
# carmela
n: Rosa patrzy na ciebie jak na kogoś, kto zaproponował skok z klifu. Potem jednak podchodzi do okna naprzeciwko i puka.
p: Mi ha detto: «Rosa, è il sale grosso, stupida. Me l’ha insegnato tua madre». Trent’anni di guerra, e lei sapeva tutto! | Powiedziała mi: „Rosa, to gruba sól, głupia. Twoja matka mnie tego nauczyła”. Trzydzieści lat wojny, a ona wszystko wiedziała!
> fine
# sale
p: Il sale! Il sale grosso! Senza sale il basilico diventa nero e triste, come me stamattina. | Sól! Gruba sól! Bez soli bazylia robi się czarna i smutna, jak ja dziś rano.
> fine
# fine
p: Lei adesso conosce il segreto. Ci sono due possibilità: o La butto in mare, o La invito a pranzo. | Teraz zna {pan|pani} tajemnicę. Są dwie możliwości: albo wrzucę {pana|panią} do morza, albo zaproszę na obiad.
* A pranzo, grazie! | Na obiad, dziękuję! > pranzo
* Quanto è fredda l’acqua? | A jak zimna jest woda? > acqua
# acqua
p: Molto fredda. Allora, a pranzo. Si lavi le mani e porti una sedia. | Bardzo zimna. Czyli na obiad. Proszę umyć ręce i przynieść krzesło.
> pranzo
# pranzo
n: Przy stole siedzi już Carmela z własnym moździerzem. Argo kładzie się między nimi, jak strażnik rozejmu.
! Rosa z Vernazzy odzyskała rodzinny przepis i, przy okazji, sąsiadkę.

@ settimio | roma | m | Settimio | nocny stróż w ruinach
# start
p: Mi scusi se sbadiglio. Faccio il guardiano di notte alle rovine. Di giorno dovrei dormire, ma da una settimana non ci riesco. | Przepraszam, że ziewam. Jestem nocnym stróżem w ruinach. W dzień powinienem spać, ale od tygodnia nie mogę.
* Come mai? | Dlaczego? > voce
* Beva una camomilla e vada a letto. | Proszę wypić rumianek i iść do łóżka. > camomilla
# camomilla
p: Ne ho bevute quaranta. Adesso conosco benissimo la strada per il bagno, ma il sonno no. | Wypiłem czterdzieści. Teraz świetnie znam drogę do toalety, ale snu dalej nie.
> voce
# voce
p: Ogni notte, alle tre, sento una voce tra le colonne. Non urla. Conta. «Uno, due, tre, quattro…» Arriva a novantanove e poi piange. | Co noc o trzeciej słyszę głos między kolumnami. Nie krzyczy. Liczy. „Jeden, dwa, trzy, cztery…” Dochodzi do dziewięćdziesięciu dziewięciu i płacze.
* È un fantasma? | To duch? > fantasma
* Perché si ferma a novantanove? | Dlaczego zatrzymuje się na dziewięćdziesięciu dziewięciu? > cento ; vero+1
* Gli ha parlato? | Rozmawiał pan z nim? > parlato ; cuore+1
# fantasma
p: Un soldato, credo. Ha l’elmo sotto il braccio, molto educato. Mi dà del Lei. | Chyba żołnierz. Trzyma hełm pod pachą, bardzo uprzejmy. Mówi mi per pan.
> cento
# parlato
p: Io? No! Mi sono nascosto dietro una colonna e gli ho dato la buonanotte. Lui mi ha risposto: «Magari». | Ja? Nie! Schowałem się za kolumną i życzyłem mu dobrej nocy. Odpowiedział: „Oby”.
> cento
# cento
p: Secondo me contava i suoi compagni. Erano cento, e lui li aspetta ancora. Uno manca sempre. | Moim zdaniem liczył swoich towarzyszy. Było ich stu, a on wciąż na nich czeka. Jednego zawsze brakuje.
n: Argo podnosi uszy. Gdzieś za kolumnami, choć jest dzień, ktoś bardzo cicho mówi: „…novantanove”.
* Cento! | Sto! > grida ; vero+1
* Il centesimo sei tu, soldato. | Setny to ty, żołnierzu. > tu ; cuore+2
# grida
n: Cisza. A potem westchnienie ulgi, tak długie, że porusza liście.
> fine
# tu
n: Cisza. Potem kroki, miarowe, coraz lżejsze. Jakby ktoś po bardzo długiej służbie dostał wreszcie przepustkę do domu.
> fine
# fine
p: Ha dimenticato di contare sé stesso! Duemila anni, per un errore così. Chissà quanti di noi fanno la stessa cosa. | Zapomniał policzyć siebie! Dwa tysiące lat przez taki błąd. Ciekawe, ilu z nas robi to samo.
* Adesso vada a dormire, Settimio. | A teraz proszę iść spać, Settimio. > dormi
* Si conti anche Lei, ogni tanto. | Proszę też czasem policzyć siebie. > conti ; cuore+1
# conti
p: Lo farò. Uno: Settimio. Ecco, già mi sento più leggero. | Zrobię to. Jeden: Settimio. Proszę, już mi lżej.
> dormi
# dormi
p: Buonanotte. Sono le undici di mattina, ma buonanotte lo stesso. | Dobranoc. Jest jedenasta rano, ale i tak dobranoc.
! Settimio z Rzymu znowu śpi, a rzymski żołnierz doliczył się wreszcie stu.

@ ottavia | roma | f | Ottavia | opiekunka kotów
# start
p: Non si muova! È seduto sulla Sua ombra. No, non il lupo. Il gatto. Cesare è molto sensibile alle ombre. | Proszę się nie ruszać! Siedzi na {pana|pani} cieniu. Nie, nie wilk. Kot. Cezar jest bardzo wrażliwy na cienie.
n: Rudy, jednouchy kot mierzy cię spojrzeniem kogoś, kto rządził imperium i tylko chwilowo odpoczywa.
* Buongiorno, Cesare. | Dzień dobry, Cezarze. > cesare ; cuore+1
* È solo un gatto. | To tylko kot. > solo
# solo
p: Solo un gatto? Abbassi la voce! L’ultimo che l’ha detto ha perso un panino, due calzini e la dignità. | Tylko kot? Proszę ciszej! Ostatni, który tak powiedział, stracił kanapkę, dwie skarpetki i godność.
> cesare
# cesare
p: Vivo qui con ventitré gatti. Ognuno ha un nome antico e un problema moderno. Bruto, per esempio, morde sempre Cesare alle spalle. | Mieszkam tu z dwudziestoma trzema kotami. Każdy ma starożytne imię i nowoczesny problem. Na przykład Brutus zawsze gryzie Cezara w plecy.
p: Ma da ieri manca Cleopatra. È piccola, nera, e non esce mai. Ho cercato dappertutto. Se le succede qualcosa, non me lo perdono. | Ale od wczoraj nie ma Kleopatry. Jest mała, czarna i nigdy nie wychodzi. Szukałam wszędzie. Jeśli coś jej się stanie, nie wybaczę sobie.
* Argo può seguire l’odore. | Argo może iść za zapachem. > argo ; argo+1
* Dove va un gatto quando ha paura? | Dokąd idzie kot, kiedy się boi? > paura ; vero+1
* Ne ha altri ventidue. | Ma pani jeszcze dwadzieścia dwa. > altri ; cuore-1
# altri
p: E Lei ha dieci dita, ma se ne perde uno piange, no? | A {pan|pani} ma dziesięć palców, ale jak straci jeden, to płacze, prawda?
> paura
# paura
p: In un posto alto, caldo e stretto. Oddio. Il forno del signor Remo! | W miejsce wysokie, ciepłe i ciasne. O Boże. Piec pana Remo!
> trovata
# argo
n: Argo wącha koszyk, kicha i rusza przed siebie z miną detektywa. Zatrzymuje się przed piekarnią i merda ogonem w stronę pieca.
> trovata
# trovata
n: Za wygasłym piecem, na workach z mąką, leży Kleopatra. Jest zupełnie biała. Obok niej pięć małych, też białych, kłębków.
p: Cleopatra! Cinque! Cinque gattini! Per questo mangiava tanto. E io che la mettevo a dieta! | Kleopatra! Pięć! Pięć kociąt! To dlatego tyle jadła. A ja trzymałam ją na diecie!
* Congratulazioni, nonna Ottavia! | Gratulacje, babciu Ottavio! > nonna ; cuore+1
* Adesso sono ventotto. | Teraz jest ich dwadzieścia osiem. > numeri ; vero+1
# nonna
p: Nonna! Mi viene da piangere. Scelga Lei il nome del più piccolo, La prego. | Babcia! Zaraz się popłaczę. Proszę wybrać imię dla najmniejszego, bardzo proszę.
> nome
# numeri
p: Ventotto. Mi serviranno più pesce, più coperte e molta più pazienza. Dia Lei un nome al più piccolo. | Dwadzieścia osiem. Będę potrzebować więcej ryb, więcej koców i dużo więcej cierpliwości. Proszę dać imię najmniejszemu.
> nome
# nome
* Lo chiami Argo. | Proszę go nazwać Argo. > fine ; argo+1
* Lo chiami Ricordo. | Proszę go nazwać Wspomnienie. > fine ; cuore+1
* Lo chiami Pizza. | Proszę go nazwać Pizza. > fine
# fine
p: Benvenuto al mondo, piccolo. Ha sentito? Ha detto miao. In latino, naturalmente. | Witaj na świecie, maluchu. {Słyszał pan|Słyszała pani}? Powiedział miau. Po łacinie, oczywiście.
! U Ottavii w Rzymie urodziło się pięć kociąt, a imię najmniejszego to Twój pomysł.

@ gennaro | napoli | m | Gennaro | sprzedawca szczęścia
# start
p: Signore e signori, il corno rosso della fortuna! Un tempo costava cento monete, oggi solo venticinque. Porta amore, soldi e parcheggio! | Panie i panowie, czerwony róg szczęścia! Kiedyś kosztował sto monet, dziś tylko dwadzieścia pięć. Przynosi miłość, pieniądze i miejsce do parkowania!
* Funziona davvero? | Czy to naprawdę działa? > funziona
* Ne prendo uno. | Wezmę jeden. > compra ; monety-25
* È una truffa! | To oszustwo! > truffa ; vero+1
# funziona
p: Se funziona? Mio cugino l’ha comprato lunedì. Martedì è caduto dalle scale. Mercoledì ha sposato l’infermiera. Funziona, ma a modo suo. | Czy działa? Mój kuzyn kupił go w poniedziałek. We wtorek spadł ze schodów. W środę ożenił się z pielęgniarką. Działa, ale po swojemu.
> verita
# compra
p: Ecco a Lei! Aspetti… Lei non ha nemmeno chiesto lo sconto. Non è di Napoli, vero? | Proszę bardzo! Chwileczkę… Nawet nie {poprosił pan|poprosiła pani} o zniżkę. Nie jest {pan|pani} z Neapolu, prawda?
> verita
# truffa
p: Shh! Truffa è una parola pesante. Io la chiamo «speranza a prezzo fisso». | Ćśś! Oszustwo to ciężkie słowo. Ja to nazywam „nadzieją w stałej cenie”.
> verita
# verita
n: Rozgląda się i nagle mówi zupełnie innym głosem, cicho.
p: Le dico la verità. Da giovane suonavo il mandolino, ed ero bravo. Poi un giorno ho avuto paura di suonare davanti a tanta gente, e non l’ho più toccato. | Powiem prawdę. Za młodu grałem na mandolinie, i to dobrze. Potem pewnego dnia przestraszyłem się grania przed tłumem i już go nie dotknąłem.
p: Vendo fortuna agli altri perché io non ho saputo prendere la mia. | Sprzedaję szczęście innym, bo swojego nie umiałem wziąć.
* Dov’è adesso il mandolino? | Gdzie jest teraz ta mandolina? > dove ; cuore+1
* Compri un corno anche per Lei. | Proszę kupić róg także dla siebie. > corno
# corno
p: Ha! Sa che non ci ho mai pensato? Il calzolaio con le scarpe rotte, il venditore di fortuna senza fortuna. | Ha! Wie {pan|pani}, że nigdy na to nie wpadłem? Szewc w dziurawych butach, sprzedawca szczęścia bez szczęścia.
> dove
# dove
n: Pod kramem, owinięta w obrus, leży mandolina. Struny są zardzewiałe, ale wszystkie całe.
* Suoni qualcosa. Ci siamo solo io e il lupo. | Proszę coś zagrać. Jesteśmy tylko ja i wilk. > suona ; cuore+1
* Suoni, e Le do venti monete. | Proszę zagrać, a dam dwadzieścia monet. > paga ; monety-20
# paga
p: No, tenga i soldi. Se li prendo, è lavoro. E io vorrei che fosse di nuovo gioia. | Nie, proszę zatrzymać pieniądze. Jeśli je wezmę, to praca. A ja chciałbym, żeby to znowu była radość.
> suona ; monety+20
# suona
n: Pierwszy akord fałszuje. Drugi mniej. Przy trzecim otwiera się okno, potem następne, i po chwili śpiewa cała ulica.
p: Li sente? Conoscono ancora le parole! La nebbia qui non ha vinto. | Słyszy {pan|pani}? Oni wciąż znają słowa! Tutaj mgła nie wygrała.
> fine
# fine
p: Prenda questo corno. È l’unico vero: me l’ha dato mia nonna. Io, da oggi, la fortuna me la suono da solo. | Proszę wziąć ten róg. To jedyny prawdziwy: dostałem go od babci. Ja od dziś sam sobie gram swoje szczęście.
! Gennaro z Neapolu po latach znowu gra na mandolinie.

@ concetta | napoli | f | Concetta | czyta sny jak liczby
# start
p: Giovane, si sieda. Lei ha sognato, si vede dagli occhi. A Napoli i sogni sono numeri, e i numeri sono soldi. Che cosa ha sognato? | Młodości, proszę usiąść. {Pan śnił|Pani śniła}, to widać po oczach. W Neapolu sny to liczby, a liczby to pieniądze. Co się śniło?
* Un vecchio senza bocca. | Starzec bez ust. > vecchio ; vero+1
* Il mare di notte. | Morze nocą. > mare
* Una pizza che parlava. | Pizza, która mówiła. > pizza
# vecchio
n: Kobieta przestaje się uśmiechać i bierze cię za rękę.
p: Quello non è un numero, è una persona. Lo sogno anch’io. Mi chiede sempre la stessa cosa: come si chiamava mia figlia? | To nie liczba, to człowiek. Mnie też się śni. Zawsze pyta o to samo: jak miała na imię moja córka?
> consiglio
# mare
p: Il mare di notte fa tre. Ma se era calmo, attenzione: il mare calmo nasconde qualcuno che aspetta. | Morze nocą to trójka. Ale jeśli było spokojne, uwaga: spokojne morze ukrywa kogoś, kto czeka.
> consiglio
# pizza
p: E che cosa diceva? Se diceva «mangiami», gioca il ventisei. Se diceva «aiuto», mangi più leggero la sera. | A co mówiła? Jeśli mówiła „zjedz mnie”, trzeba grać na dwadzieścia sześć. Jeśli „pomocy”, proszę jeść lżejsze kolacje.
> consiglio
# consiglio
p: Mio marito non credeva ai sogni. Diceva: Concetta, i sogni sono la cena di ieri. Poi una notte ha sognato una barca, e la mattina non è uscito in mare. Quel giorno c’è stata la tempesta. | Mój mąż nie wierzył w sny. Mówił: Concetta, sny to wczorajsza kolacja. A potem którejś nocy przyśniła mu się łódź i rano nie wypłynął w morze. Tego dnia była burza.
* Allora il sogno l’ha salvato. | Więc sen go uratował. > salvato ; cuore+1
* È stata solo fortuna. | To był tylko przypadek. > fortuna ; vero+1
# salvato
p: Sì. E sa la cosa più bella? Ha vissuto altri trent’anni, e ogni mattina mi raccontava un sogno. Alcuni li inventava, per farmi ridere. | Tak. I wie {pan|pani}, co najpiękniejsze? Żył jeszcze trzydzieści lat i każdego ranka opowiadał mi sen. Niektóre wymyślał, żeby mnie rozśmieszyć.
> domanda
# fortuna
p: Forse. Ma quando la fortuna bussa, bisogna essere svegli per aprire. O addormentati, dipende. | Może. Ale kiedy szczęście puka, trzeba być na nogach, żeby otworzyć. Albo spać, to zależy.
> domanda
# domanda
p: Adesso mi risponda Lei: se potesse sognare una persona, stanotte, chi vorrebbe vedere? | A teraz proszę odpowiedzieć mnie: gdyby można było dziś przyśnić sobie jedną osobę, kto by to był?
* Mio padre, com’era una volta. | Mój ojciec, taki jak dawniej. > padre ; cuore+1
* Mia sorella. | Moja siostra. > sorella ; cuore+1
* Me stesso, prima di dimenticare. | Ja, zanim wszystko zniknęło z pamięci. > me ; vero+1
# padre
p: Allora stasera gli lasci una sedia vuota vicino al letto. I sogni sono timidi, entrano solo se c’è posto. | W takim razie proszę zostawić mu dziś wolne krzesło przy łóżku. Sny są nieśmiałe, wchodzą tylko, jeśli jest miejsce.
> fine
# sorella
p: Le parli prima di dormire, ad alta voce. Chi non c’è più ha un udito finissimo. | Proszę do niej mówić przed snem, na głos. Ci, których już nie ma, słyszą doskonale.
> fine
# me
p: Ah. Il sogno più difficile. Ma guardi che quella persona non è sparita: sta solo dormendo dentro di Lei. | Ach. Najtrudniejszy sen. Ale ta osoba nie zniknęła: ona tylko śpi, w środku.
> fine
# fine
p: Non voglio soldi. Mi basta che domattina Lei racconti il Suo sogno a qualcuno. Un sogno raccontato pesa meno. | Nie chcę pieniędzy. Wystarczy mi, że jutro rano opowie {pan|pani} komuś swój sen. Opowiedziany sen mniej waży.
! Concetta z Neapolu radzi: sny trzeba opowiadać, wtedy mniej ważą.

@ cosimo | alberobello | m | Cosimo | boi się znaku na dachu
# start
p: Lei che viaggia: che cosa vede sul mio tetto? Guardi bene, là, il segno bianco. Tutti i trulli ne hanno uno. | {Pan, który podróżuje|Pani, która podróżuje}: co widać na moim dachu? Proszę się przyjrzeć, tam, biały znak. Wszystkie trulli jakiś mają.
* Un cuore. | Serce. > cuore1
* Una faccia arrabbiata. | Zła twarz. > faccia ; vero+1
* Una macchia. | Plama. > macchia
# cuore1
p: Un cuore! Lei è gentile, ma storto com’è sembra più una patata. | Serce! Miło z {pana|pani} strony, ale jest tak krzywe, że wygląda raczej jak ziemniak.
> storia
# faccia
p: Ecco! Lo vede anche Lei! Mia moglie dice che esagero, ma quella faccia mi guarda ogni volta che esco. | No właśnie! {Pan|Pani} też to widzi! Żona mówi, że przesadzam, ale ta twarz patrzy na mnie za każdym razem, kiedy wychodzę.
> storia
# macchia
p: Magari fosse una macchia! Quella la laverei. | Gdyby to tylko była plama! Zmyłbym ją.
> storia
# storia
p: Mio padre l’ha dipinto la notte prima di morire. Non mi ha spiegato niente. Da allora penso che sia una maledizione, perché avevamo litigato. | Mój ojciec namalował to w noc przed śmiercią. Nic mi nie wyjaśnił. Od tamtej pory myślę, że to przekleństwo, bo byliśmy pokłóceni.
* Per che cosa avevate litigato? | O co się pokłóciliście? > lite ; cuore+1
* Saliamo sul tetto a guardare da vicino. | Wejdźmy na dach i popatrzmy z bliska. > tetto ; vero+1
# lite
p: Per gli ulivi. Lui voleva che restassi, io volevo partire per l’America. Gli ho detto che questa terra era una prigione. Alla fine sono rimasto, ma lui non l’ha mai saputo. | O oliwki. On chciał, żebym został, ja chciałem wyjechać do Ameryki. Powiedziałem mu, że ta ziemia to więzienie. W końcu zostałem, ale on się o tym nie dowiedział.
> tetto
# tetto
n: Wchodzicie po drabinie. Z bliska znak wygląda zupełnie inaczej. To nie twarz. To statek z żaglem, a pod nim kilka małych, krzywych liter.
l: Buon viaggio, figlio mio. | Szczęśliwej podróży, synu.
n: Cosimo siada na dachu tak ciężko, że spada jeden kamień.
p: Era una nave. Mi lasciava partire. Per vent’anni ho avuto paura di una benedizione. | To był statek. Pozwalał mi wyjechać. Przez dwadzieścia lat bałem się błogosławieństwa.
* Parta adesso. Non è tardi. | Proszę wyjechać teraz. Nie jest za późno. > parti
* È felice qui, Cosimo? | Czy jest pan tu szczęśliwy, Cosimo? > felice ; cuore+1
# parti
p: In America? Alla mia età? No… Però Napoli non l’ho mai vista. Comincerei da lì, con mia moglie e un panino grande. | Do Ameryki? W moim wieku? Nie… Ale Neapolu nigdy nie widziałem. Zacząłbym od niego, z żoną i dużą kanapką.
> fine
# felice
p: Sa che non me l’ero mai chiesto? Ho gli ulivi, ho mia moglie, ho il tetto più guardato del paese. Sì. Credo proprio di sì. | Wie {pan|pani}, że nigdy się nad tym nie zastanawiałem? Mam oliwki, mam żonę, mam najczęściej oglądany dach w miasteczku. Tak. Chyba tak.
> fine
# fine
p: Domani ridipingo la nave, più grande. E sotto scriverò: grazie, papà. | Jutro odmaluję statek, większy. A pod spodem napiszę: dziękuję, tato.
! Cosimo z Alberobello przez dwadzieścia lat bał się znaku, który był błogosławieństwem.

@ nunzia | alberobello | f | Nunzia | rozmawia ze starą oliwką
# start
p: Zitto, sta parlando. No, non Lei: l’ulivo. Ha milleduecento anni, quindi parla molto lentamente. | Cicho, ona mówi. Nie, nie {pan|pani}: oliwka. Ma tysiąc dwieście lat, więc mówi bardzo powoli.
* E che cosa dice? | I co mówi? > dice
* Gli alberi non parlano, signora. | Drzewa nie mówią, proszę pani. > non ; vero+1
# non
p: Neanche i sassi, eppure stanotte mio marito ha litigato con uno. L’ha perso, il litigio. | Kamienie też nie, a jednak tej nocy mój mąż pokłócił się z jednym. I przegrał tę kłótnię.
> dice
# dice
p: Dice che domani arriveranno due uomini con le asce. I miei nipoti vogliono tagliarlo, per costruire un albergo con la piscina. | Mówi, że jutro przyjdzie dwóch ludzi z siekierami. Moi wnukowie chcą ją ściąć, żeby zbudować hotel z basenem.
p: Mi daranno molti soldi. Ma se tagliano lui, chi si ricorderà di mia nonna, che si è sposata qui sotto? | Dadzą mi dużo pieniędzy. Ale jeśli ją zetną, kto będzie pamiętał o mojej babci, która brała pod nią ślub?
* Dica di no. L’albero è Suo. | Proszę odmówić. Drzewo jest pani. > no ; vero+1
* Ha mai raccontato questa storia ai Suoi nipoti? | Opowiadała pani kiedyś tę historię wnukom? > racconta ; cuore+2
* Una piscina, però, è bella fresca. | Ale basen to przyjemny chłód. > piscina
# piscina
p: Anche l’ombra, giovane. E l’ombra non ha bisogno di cloro. | Cień też. A cień nie potrzebuje chloru.
> racconta
# no
p: Potrei. Ma poi loro non verrebbero più a trovarmi, e resterei io con l’ulivo, due vecchi a chiacchierare. | Mogłabym. Ale wtedy przestaliby mnie odwiedzać i zostałabym sama z oliwką, dwie staruszki na pogaduszkach.
> racconta
# racconta
p: La storia? No… Pensavo che non gli interessasse. Oggi i giovani hanno sempre fretta. | Tę historię? Nie… Myślałam, że ich to nie obchodzi. Dziś młodzi zawsze się spieszą.
n: Drogą idzie dwóch chłopaków z miarką. Nunzia prostuje się, bierze oddech i wskazuje im korzeń, na którym można usiąść.
p: Ragazzi, venite qui. Prima di misurare, vi racconterò di una sposa, di un temporale e di un prete ubriaco. | Chłopcy, chodźcie tu. Zanim zaczniecie mierzyć, opowiem wam o pannie młodej, burzy i pijanym księdzu.
n: Mija godzina. Miarka leży w trawie. Starszy chłopak ociera oczy ze śmiechu, młodszy głaszcze pień.
p: Ha sentito? Costruiranno l’albergo intorno all’ulivo! Lo chiameranno «Alla sposa». | {Słyszał pan|Słyszała pani}? Zbudują hotel wokół oliwki! Nazwą go „Pod Panną Młodą”.
* Verrò al Suo albergo! | Przyjadę do pani hotelu! > fine
* Che cosa dice adesso l’ulivo? | A co teraz mówi oliwka? > ulivo ; cuore+1
# ulivo
p: Dice grazie. O forse ha solo un po’ di vento tra le foglie. Con lui non si sa mai. | Mówi dziękuję. A może to tylko trochę wiatru w liściach. Z nią nigdy nie wiadomo.
> fine
# fine
p: Se la nebbia arriverà fin qui, la aspetteremo seduti. Chi ha milleduecento anni di ricordi non ha fretta di perderli. | Jeśli mgła dotrze aż tutaj, poczekamy na nią na siedząco. Kto ma tysiąc dwieście lat wspomnień, temu nie spieszy się ich tracić.
! Nunzia z Alberobello opowiedziała wnukom o babci i uratowała starą oliwkę.

@ turi | taormina | m | Turi | lalkarz bez zakończenia
# start
p: Avvicinati, avvicinati! Se io fossi un vero cavaliere, avrei un cavallo. Invece sono un puparo, e il cavallo lo muovo con un filo. | Bliżej, bliżej! Gdybym był prawdziwym rycerzem, miałbym konia. Ale jestem lalkarzem i konia poruszam na sznurku.
n: Na jego ramieniu wisi rycerz z drewna, w blaszanej zbroi, z uniesionym mieczem.
p: Questo è Orlando. Da trecento anni combatte ogni sera e ogni sera vince. Stasera, però, non so come finire lo spettacolo. Ho dimenticato l’ultima scena. | To Orlando. Od trzystu lat walczy co wieczór i co wieczór wygrywa. Dziś jednak nie wiem, jak zakończyć przedstawienie. Zapomniałem ostatniej sceny.
* Orlando uccide il drago! | Orlando zabija smoka! > drago
* Orlando torna a casa. | Orlando wraca do domu. > casa ; cuore+1
* Chiedilo a Orlando. | Zapytaj Orlanda. > chiedi ; vero+1
# drago
p: Il drago l’ha già ucciso novemila volte. Credo che ormai siano amici, dietro le quinte. | Smoka zabił już dziewięć tysięcy razy. Myślę, że za kulisami są już przyjaciółmi.
> scena
# casa
p: A casa… Nessuno gliel’ha mai permesso. Il pubblico vuole il sangue, dicono. Ma se il pubblico volesse, per una volta, una porta che si apre? | Do domu… Nikt mu na to nigdy nie pozwolił. Mówią, że publiczność chce krwi. A gdyby publiczność chciała choć raz otwieranych drzwi?
> scena
# chiedi
n: Turi porusza sznurkiem. Rycerz przechyla głowę i drewnianą dłonią wskazuje na ciebie.
> scena
# scena
p: Senti, ho un’idea. Reciti tu con me, adesso, qui in piazza. Tu sei il nemico, e io do la voce a Orlando. Pronti? | Słuchaj, mam pomysł. Zagraj ze mną, teraz, tu na placu. Ty jesteś wrogiem, a ja daję głos Orlandowi. Gotowi?
p: Straniero! Ti ho cercato per mare e per terra. Se avessi un cuore, tremeresti! | Obcy! Szukałem cię na morzu i lądzie. Gdybyś miał serce, zadrżałbyś!
* Ho un cuore, ed è stanco di combattere. | Mam serce i jest zmęczone walką. > pace ; cuore+2
* Allora vieni, cavaliere di legno! | Więc chodź, drewniany rycerzu! > duello
* Il tuo vero nemico è il filo. | Twoim prawdziwym wrogiem jest sznurek. > filo ; vero+2
# pace
n: Rycerz opuszcza miecz. Ludzie na placu milkną. Jakieś dziecko mówi w tej ciszy: „To przytulcie się”.
> fine
# duello
n: Walczycie chwilę na niby. Potem Orlando potyka się, a ty odruchowo go łapiesz. Plac wybucha brawami.
> fine
# filo
n: Turi zamiera. Potem powoli, na oczach wszystkich, odczepia sznurek. Orlando siada na jego dłoni, lekki i wolny.
> fine
# fine
p: Ecco l’ultima scena. L’avevo cercata nei libri di mio nonno, e invece era qui, in mezzo alla gente. | Oto ostatnia scena. Szukałem jej w książkach dziadka, a była tutaj, między ludźmi.
p: Se un giorno ti troverai davanti al tuo nemico, ricordati di Orlando: qualche volta si vince abbassando la spada. | Jeśli kiedyś staniesz przed swoim wrogiem, przypomnij sobie Orlanda: czasem wygrywa się, opuszczając miecz.
* Me lo ricorderò, Turi. | Zapamiętam, Turi. > koniec ; cuore+1
# koniec
n: Drewniany rycerz macha ci na pożegnanie. Mógł{byś|abyś} przysiąc, że bez sznurka.
! Turi z Taorminy odnalazł ostatnią scenę: czasem wygrywa się, opuszczając miecz.

@ agata | taormina | f | Agata | słucha wulkanu
# start
p: La senti anche tu, sotto i piedi? No, non la metropolitana, qui non c’è. È lei, la Signora: l’Etna. Stamattina è di cattivo umore. | Ty też ją czujesz, pod stopami? Nie, nie metro, tu go nie ma. To ona, Pani: Etna. Dziś jest w złym humorze.
* Non hai paura di vivere qui? | Nie boisz się tu mieszkać? > paura
* Perché la chiami Signora? | Dlaczego nazywasz ją Panią? > signora ; vero+1
# paura
p: Tutti me lo chiedono. Se avessi paura di quello che può distruggermi, non mi sarei mai innamorata. | Wszyscy o to pytają. Gdybym bała się tego, co może mnie zniszczyć, nigdy bym się nie zakochała.
> casa
# signora
p: Perché dà e prende, come una madre severa. Brucia le case, e poi su quella terra nera crescono i limoni più dolci del mondo. | Bo daje i zabiera, jak surowa matka. Pali domy, a potem na tej czarnej ziemi rosną najsłodsze cytryny świata.
> casa
# casa
p: La lava ha preso la mia casa tre volte. La prima volta ho pianto. La seconda ho bestemmiato. La terza ho messo una sedia in giardino e le ho detto: accomodati, tanto ormai conosci la strada. | Lawa zabrała mój dom trzy razy. Za pierwszym razem płakałam. Za drugim przeklinałam. Za trzecim postawiłam w ogrodzie krzesło i powiedziałam jej: rozgość się, i tak znasz już drogę.
* E hai sempre ricostruito? | I zawsze odbudowywałaś? > ricostruito ; cuore+1
* Io avrei cambiato città. | Ja zmienił{bym|abym} miasto. > cambiato
* Mio padre invece ha cancellato tutto. | A mój ojciec wszystko wymazał. > padre ; vero+1 ; cuore+1
# ricostruito
p: Sempre. Ogni volta un po’ più piccola, e ogni volta con una finestra in più. | Zawsze. Za każdym razem trochę mniejszy i za każdym razem z jednym oknem więcej.
> dolore
# cambiato
p: Anche altrove c’è un vulcano, tesoro. Solo che non fuma, e quindi nessuno ti avverte. | Gdzie indziej też jest wulkan, skarbie. Tylko że nie dymi, więc nikt cię nie ostrzega.
> dolore
# padre
n: Agata długo na ciebie patrzy, a potem kładzie ci na dłoni kawałek czarnej lawy. Jest jeszcze ciepły od słońca.
p: Chi cancella il fuoco, cancella anche la terra buona. Diglielo, quando lo vedrai. | Kto wymazuje ogień, ten wymazuje też dobrą ziemię. Powiedz mu to, kiedy go spotkasz.
> dolore
# dolore
p: Il dolore è così: se lo chiudi sotto terra, un giorno esplode. Se lo lasci uscire piano, diventa giardino. | Z bólem jest tak: jeśli zamkniesz go pod ziemią, któregoś dnia wybuchnie. Jeśli pozwolisz mu wychodzić powoli, stanie się ogrodem.
* Vorrei averlo saputo prima. | Szkoda, że nie wiedział{em|am} tego wcześniej. > prima ; cuore+1
* Che cosa pianti quest’anno? | Co sadzisz w tym roku? > pianti
# prima
p: Lo sai adesso, ed è già prima di domani. | Wiesz teraz, a to już wcześniej niż jutro.
> pianti
# pianti
p: Limoni, basilico, e un albero di fichi per qualcuno che non è ancora nato. Bisogna sempre piantare qualcosa per chi verrà. | Cytryny, bazylię i drzewo figowe dla kogoś, kto się jeszcze nie urodził. Zawsze trzeba posadzić coś dla tych, którzy przyjdą.
n: Ziemia drży lekko, jakby ktoś w środku przewrócił się na drugi bok.
p: Vedi? È d’accordo anche lei. Va’, adesso, e torna quando i fichi saranno maturi. | Widzisz? Ona też się zgadza. Idź już i wróć, kiedy figi dojrzeją.
! Agata z Taorminy trzy razy odbudowała dom pod wulkanem i wie, co robić z bólem.
`,window.SPOTKANIA);
