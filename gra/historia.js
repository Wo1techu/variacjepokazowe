// Historia bohatera: prolog, rozdział w każdym mieście, trzy sny i finał.
// @ id | miasto | nr lekcji rozmówcy (0 = zaczyna się sama) | tytuł | wymagana scena
// # węzeł   n: opis po polsku   p/a/o/j: włoski | polski (p rozmówca, a Argo, o Oblio, j bohater, l list)
// * wybór: włoski | polski > węzeł ; zmiany     ? flaga>=n na początku wyboru albo kwestii = warunek
// w: co napisać | wzór | słowa kluczowe (przecinek = i, ukośnik = albo) > węzeł ; zmiany
// {o|a} końcówka męska i żeńska, {N} imię bohatera
window.HISTORIA={};{const txt=`
@ prolog | ortisei | 3 | Prolog. Śnieg | 
# start
n: Budzisz się w ciepłej izbie. Za oknem pada śnieg. Nie wiesz, jak się tu znalazł{eś|aś}. W dłoni ściskasz połowę srebrnego medalionu. Przy łóżku siedzi kobieta, a pod drzwiami ktoś cicho skrobie.
p: Buongiorno! Finalmente apri gli occhi. Come stai? | Dzień dobry! Nareszcie otwierasz oczy. Jak się czujesz?
* Sto bene, grazie. Dove sono? | Dobrze, dziękuję. Gdzie jestem? > dove
* Ho freddo. Chi sei tu? | Zimno mi. Kim jesteś? > chi
* Non ricordo niente. | Niczego nie pamiętam. > niente ; vero+1
# dove
p: Sei a Ortisei, nelle montagne. Questa è la mia pensione. | Jesteś w Ortisei, w górach. To mój pensjonat.
> neve
# chi
p: Mi chiamo Greta. Questa è la mia pensione. Ecco, una coperta calda. | Nazywam się Greta. To mój pensjonat. Proszę, ciepły koc.
> neve
# niente
p: Niente? Neanche il tuo nome? Piano, piano. Io sono Greta. | Niczego? Nawet swojego imienia? Powoli, powoli. Jestem Greta.
> neve
# neve
p: Eri nella neve, vicino alla porta. Un lupo era con te. Tutta la notte. | Leżał{eś|aś} w śniegu, koło drzwi. Był z tobą wilk. Całą noc.
p: Come ti chiami? | Jak się nazywasz?
w: Przedstaw się: nazywam się… | Mi chiamo {N}. | mi chiamo/sono/il mio nome > nome
# nome
p: {N}! Un bel nome. Vedi? Qualcosa ricordi. | {N}! Piękne imię. Widzisz? Coś jednak pamiętasz.
p: E questo che cos’è? | A to co takiego?
n: Greta patrzy na medalion. Na złamanej krawędzi widać litery: RICOR…
* È una metà. Dov’è l’altra? | To połowa. Gdzie jest druga? > lettera ; vero+1
* Non lo so. È mio? | Nie wiem. Czy to moje? > lettera
* È un segreto. | To tajemnica. > segreto ; vero-1
# segreto
p: Va bene. Tutti hanno un segreto, qui. Ma c’è anche una lettera. | Dobrze. Każdy ma tu jakąś tajemnicę. Ale jest też list.
> lettera2
# lettera
p: Non lo so. Ma nella tua tasca c’è una lettera. | Nie wiem. Ale w twojej kieszeni jest list.
> lettera2
# lettera2
l: Cerca le otto città. Non ascoltare la nebbia. La nebbia conosce il tuo nome. | Szukaj ośmiu miast. Nie słuchaj mgły. Mgła zna twoje imię.
n: Reszta atramentu spłynęła. Pismo jest dziwnie znajome. Za drzwiami znowu coś skrobie.
p: È il lupo. Ha fame e ha freddo. Apro la porta? | To wilk. Jest głodny i zmarznięty. Otworzyć drzwi?
* Sì! Vieni qui, amico mio. | Tak! Chodź tu, przyjacielu. > lupo ; argo+2
* Un momento. È pericoloso? | Chwileczkę. Czy on jest niebezpieczny? > lupo ; argo+1
* No. I lupi vivono nel bosco. | Nie. Wilki mieszkają w lesie. > nolupo
# nolupo
p: Ma lui non va via. Guarda: ti aspetta. | Ale on nie odchodzi. Popatrz: czeka na ciebie.
> lupo
# lupo
n: Wilk wchodzi, kładzie łeb na twoim kolanie i wzdycha. Na szyi ma stary rzemień z wytartym napisem: ARGO.
a: Auuu. | Auuu. (Pamięta cię. A ty jego nie.)
p: Prendi questa vecchia spada. Fuori c’è la nebbia, e la nebbia ruba le parole. | Weź ten stary miecz. Na zewnątrz jest mgła, a mgła kradnie słowa.
* Grazie, Greta. Torno presto. | Dziękuję, Greto. Wrócę niedługo. > fine ; cuore+1
* Ladra di parole? Allora la fermo io. | Złodziejka słów? Więc ja ją zatrzymam. > fine ; vero+1
# fine
p: Buona fortuna, {N}. E parla con Nonno Toni: lui conosce le cose vecchie. | Powodzenia, {N}. I porozmawiaj z Nonno Toni: on zna się na starych rzeczach.
! Budzisz się u Grety bez pamięci. Masz połowę medalionu z napisem RICOR…, list i wilka, który nie chce odejść.

@ custodi | ortisei | 7 | Rozdział 1. Wilk i medalion | prolog
# start
n: Nonno Toni struga figurkę wilka. Kiedy widzi Argo, nóż zatrzymuje mu się w pół ruchu.
p: Questo lupo io lo conosco. E conosco anche il medaglione. | Tego wilka znam. I znam też medalion.
* Davvero? Che cos’è? | Naprawdę? Co to jest? > med
* Come conosci Argo? | Skąd znasz Argo? > arg
# arg
p: Molti anni fa, un uomo, una bambina e un lupo piccolo. Erano felici. | Wiele lat temu: mężczyzna, dziewczynka i mały wilk. Byli szczęśliwi.
> med
# med
p: È il segno dei Custodi. I Custodi delle Parole. Quando una parola è in pericolo, loro la salvano. | To znak Strażników. Strażników Słów. Kiedy słowo jest w niebezpieczeństwie, oni je ratują.
p: E tu, {N}, sei un Custode. Forse l’ultim{o|a}. | A ty, {N}, należysz do Strażników. Może jako {ostatni|ostatnia}.
* Io? Ma non ricordo niente. | Ja? Ale ja nic nie pamiętam. > karl
* Dove sono gli altri? | Gdzie są inni? > altri
# altri
p: La nebbia li prende uno a uno. Prima le parole, poi i ricordi. | Mgła zabiera ich po kolei. Najpierw słowa, potem wspomnienia.
> karl
# karl
n: Drzwi otwierają się z hukiem. To Karl z jarmarku, czerwony ze złości.
p: Karl dice che il lupo ha mangiato il suo prosciutto. Vuole il lupo. | Karl mówi, że wilk zjadł jego szynkę. Chce wilka.
n: Argo patrzy w podłogę. Na nosie ma okruszek.
* Il lupo è con me. Pago io il prosciutto. | Wilk jest ze mną. Ja zapłacę za szynkę. > pago ; argo+2 ; vero+1 ; monety-10
* Argo è innocente! | Argo jest niewinny! > bugia ; argo+1 ; vero-1
* Va bene, Karl. Prendi il lupo. | Dobrze, Karl. Bierz wilka. > dai ; argo-2
# pago
p: Karl sorride. Una persona onesta! Oggi è raro. | Karl się uśmiecha. Uczciwa osoba! Dziś to rzadkość.
> gig ; karl=1
# bugia
p: Mmm. Karl guarda il naso del lupo. Non è contento, ma va via. | Hmm. Karl patrzy na nos wilka. Nie jest zadowolony, ale odchodzi.
> gig
# dai
n: Karl wyciąga rękę. Argo nie warczy. Tylko patrzy na ciebie, długo. Karl opuszcza rękę.
p: Karl non può. Dice: «Questo lupo ha un amico. Io non prendo gli amici.» | Karl nie może. Mówi: „Ten wilk ma przyjaciela. Ja nie zabieram przyjaciół”.
> gig
# gig
p: Ascolta. Un vecchio è passato di qui con la nebbia. Piangeva. Andava a Venezia. | Posłuchaj. Przechodził tędy starzec z mgłą. Płakał. Szedł do Wenecji.
p: Ma prima, il Gigante di Neve. Lui chiude la strada. | Ale najpierw Śnieżny Olbrzym. To on zamyka drogę.
w: Powiedz, że masz miecz i że się nie boisz | Ho una spada e non ho paura. | ho, spada, paura/coraggio > fine ; vero+1
# fine
p: Bravo! Un vero Custode. Va’ a Venezia e cerca una donna che fa le maschere. | Świetnie! Prawdziwy z ciebie Strażnik. Idź do Wenecji i szukaj kobiety, która robi maski.
! Należysz do Custodi delle Parole, Strażników Słów. Przez Ortisei szedł z mgłą płaczący starzec. Trop prowadzi do wytwórczyni masek w Wenecji.

@ maschera | venezia | 9 | Rozdział 2. Maska bez ust | custodi
# start
n: W pracowni Donatelli wiszą setki twarzy. Jedna leży osobno, zakryta czarnym płótnem.
p: Benvenut{o|a}! Cerchi una maschera? | Witaj! Szukasz maski?
* Cerco un vecchio che piange. | Szukam starca, który płacze. > vecchio ; vero+1
* Sì, una maschera per la festa. | Tak, maski na zabawę. > festa ; vero-1
# festa
p: Tu non sai dire le bugie. Hai gli occhi troppo sinceri. | Ty nie umiesz kłamać. Masz zbyt szczere oczy.
> vecchio
# vecchio
p: Parla piano! Qui la nebbia ascolta. | Mów cicho! Tutaj mgła słucha.
p: È venuto di notte. Voleva una maschera senza bocca. «Così non dico più il suo nome», diceva. | Przyszedł w nocy. Chciał maski bez ust. „Wtedy nie wypowiem już jej imienia”, mówił.
* Il nome di chi? | Czyjego imienia? > nome
* E tu hai fatto la maschera? | I zrobiłaś tę maskę? > fatta
# fatta
p: Sì. Avevo paura. E avevo bisogno di soldi. | Tak. Bałam się. I potrzebowałam pieniędzy.
> nome
# nome
p: Non posso dirlo. Ho promesso. Ma il suo nome è nel mio libro degli ordini. | Nie mogę powiedzieć. Obiecałam. Ale jego nazwisko jest w mojej księdze zamówień.
n: Księga leży na stole. Donatella odwraca się do okna, może trochę za długo.
* Ti prego, Donatella. Aiutami. | Proszę cię, Donatello. Pomóż mi. > prego ; vero+1 ; donatella=1
* Guardo il libro senza parlare. | Zaglądam do księgi bez słowa. > libro ; vero-1
* Una promessa è una promessa. Non guardo. | Obietnica to obietnica. Nie zaglądam. > promessa ; cuore+1 ; donatella=1
# prego
w: Poproś ją grzecznie, żeby otworzyła księgę | Per favore, apri il libro. | per favore/ti prego/per piacere, libro > prego2
# prego2
p: Sei gentile. Va bene, il libro è aperto. Io non ho visto niente. | Miło prosisz. Dobrze, księga jest otwarta. Ja nic nie widziałam.
> libro
# libro
l: Una maschera senza bocca. Pagato. Firma: Aurelio, Custode. | Maska bez ust. Zapłacono. Podpis: Aurelio, Strażnik.
j: Un Custode? Come me? | Strażnik? Jak ja?
> fine
# promessa
p: Nessuno mi ha mai risposto così. Allora ti dico solo una cosa: anche lui era un Custode. Come te. | Nikt mi tak nigdy nie odpowiedział. Więc powiem ci tylko jedno: on też był Strażnikiem. Jak ty.
> fine
# fine
p: Prima di uscire ha lasciato questo. | Zanim wyszedł, zostawił to.
n: Na dłoni Donatelli leży dziecięca wstążka. Argo wącha ją i zaczyna cicho wyć.
* Argo, che cosa ricordi? | Argo, co pamiętasz? > koniec ; argo+1
* Tienila tu. Un giorno torno. | Zatrzymaj ją tu. Kiedyś wrócę. > koniec
# koniec
p: È andato verso Firenze. Attenzione, {N}: chi porta quella maschera, dimentica il suo volto. | Poszedł w stronę Florencji. Uważaj, {N}: kto nosi tę maskę, zapomina własną twarz.
! Starzec z mgły zamówił maskę bez ust, żeby nie wypowiadać czyjegoś imienia. Podpisał się: Aurelio, Custode. Był Strażnikiem, tak jak Ty.

@ sogno1 | firenze | 0 | Sen pierwszy | maschera
# start
n: Tej nocy śnisz. Stoisz we mgle. Ktoś mówi do ciebie ciepłym, zmęczonym głosem.
o: Ciao, {N}. Hai camminato molto. Sei stanc{o|a}? | Cześć, {N}. Długa droga za tobą. Zmęczenie daje się we znaki?
* Chi sei? Come sai il mio nome? | Kim jesteś? Skąd znasz moje imię? > chi
* Sì, sono stanc{o|a}. | Tak, to prawda, jestem zmęczon{y|a}. > stanco
* Non parlo con la nebbia. | Nie rozmawiam z mgłą. > no ; vero+1
# chi
o: Il tuo nome è l’ultima cosa che ho dimenticato di te. Quasi. | Twoje imię to ostatnia rzecz, jaką o tobie zapomniałem. Prawie.
> dono
# stanco
o: Lo so. Ricordare è pesante. Io ti posso aiutare. | Wiem. Pamiętanie jest ciężkie. Mogę ci pomóc.
> dono
# no
o: Eppure mi ascolti. | A jednak mnie słuchasz.
> dono
# dono
o: Dammi un ricordo brutto. Uno solo. Io lo prendo, e tu dormi bene. | Daj mi jedno złe wspomnienie. Tylko jedno. Ja je wezmę, a ty będziesz dobrze spać.
* No. Anche i ricordi brutti sono miei. | Nie. Złe wspomnienia też są moje. > tieni ; vero+1
* Prendi. Non lo voglio più. | Weź. Już go nie chcę. > dai ; sogno+1
* Perché piangi? | Dlaczego płaczesz? > piangi ; cuore+1
# tieni
o: Anche lei parlava così. | Ona też tak mówiła.
> fine
# dai
n: Przez chwilę jest ci bardzo lekko. Potem próbujesz sobie przypomnieć, co oddał{eś|aś}, i czujesz tylko zimno.
> fine
# piangi
o: Piango? Non lo sapevo. | Płaczę? Nie wiedziałem.
> fine
# fine
n: Argo liże cię po twarzy. Budzisz się. Na szybie ktoś napisał palcem: BUONANOTTE.
! We śnie mówiła do Ciebie mgła. Zna Twoje imię i wspomina jakąś „ją”.

@ ladra | firenze | 14 | Rozdział 3. Złodziejka stron | maschera
# start
n: Inspektor Neri trzyma za kołnierz chudą dziewczynę. Na podłodze leży wyrwana, stara strona.
p: Buongiorno. Ho preso una ladra. Si chiama Nina. Ha rubato una pagina dal Libro delle Parole. | Dzień dobry. Złapałem złodziejkę. Nazywa się Nina. Ukradła stronę z Księgi Słów.
* Nina, perché l’hai fatto? | Nino, dlaczego to zrobiłaś? > perche ; cuore+1
* Che cosa c’è sulla pagina? | Co jest na tej stronie? > pagina
* Una ladra è una ladra. | Złodziejka to złodziejka. > dura ; cuore-1
# dura
p: Giusto. Ma lei dice che aveva fame. | Racja. Ale ona mówi, że była głodna.
> perche
# perche
p: Dice: «Un vecchio mi ha promesso del pane. Voleva solo una pagina». | Mówi: „Pewien starzec obiecał mi chleb. Chciał tylko jednej strony”.
> pagina
# pagina
l: Aurelio, Grande Custode. Due figli: Livia e… | Aurelio, Wielki Strażnik. Dwoje dzieci: Livia i…
n: Drugie imię ktoś zeskrobał nożem. Papier w tym miejscu jest jeszcze ciepły.
j: Livia… Conosco questo nome. | Livia… Znam to imię.
p: Allora, {N}. Tu sei un Custode, il libro è tuo. Che cosa faccio con Nina? | A więc, {N}. Należysz do Strażników, księga jest twoja. Co mam zrobić z Niną?
* La lasci andare. Aveva fame. | Proszę ją wypuścić. Była głodna. > libera ; cuore+2 ; nina=1
* Lavora per noi: Nina, trova altre pagine! | Pracuj dla nas: Nino, znajdź inne strony! > lavora ; nina=2 ; vero+1
* La porti in prigione, ispettore. | Proszę ją zabrać do więzienia, inspektorze. > prigione ; nina=-1
# libera
p: Sei generos{o|a}. Io non ho visto niente, tu non hai visto niente. | Masz dobre serce. Ja nic nie widziałem, ty nic nie widział{eś|aś}.
n: W drzwiach Nina odwraca się i wciska ci w rękę pół bułki. Swojej.
> scrivi
# lavora
p: Una ladra che cerca pagine per un Custode? Firenze è una città strana. | Złodziejka, która szuka stron dla Strażnika? Florencja to dziwne miasto.
n: Nina uśmiecha się pierwszy raz. „Znajdę wszystkie”, mówi po cichu.
> scrivi
# prigione
n: Nina nie płacze. Patrzy tylko na Argo, jakby to on miał ją obronić. Argo odwraca łeb od ciebie.
> scrivi ; argo-1
# scrivi
p: Per il verbale: che cosa è successo? Scriva una frase. | Do protokołu: co się stało? Proszę napisać jedno zdanie.
w: Napisz, że Nina ukradła stronę | Nina ha rubato una pagina. | nina/lei, ha rubato/ha preso, pagina > fine
# fine
p: Perfetto. Il vecchio ha preso la strada del mare. Vernazza. C’è un faro. | Doskonale. Starzec poszedł drogą nad morze. Vernazza. Jest tam latarnia.
! Aurelio, Wielki Strażnik, miał dwoje dzieci: Livię i kogoś, czyje imię zeskrobano z Księgi Słów. Zdecydowałeś też o losie Niny.

@ lettera | vernazza | 21 | Rozdział 4. List do siebie | ladra
# start
n: Na szczycie latarni wieje. Elena patrzy na ciebie, jakby zobaczyła ducha.
p: Sei tornat{o|a}! Mi avevi detto: «Se torno e non mi ricordo di te, dammi la lettera». | Wróci{łeś|łaś}! Mówi{łeś|łaś} mi: „Jeśli wrócę i nie będę cię pamiętać, daj mi list”.
* Ci conosciamo? | Znamy się? > ci
* Quale lettera? | Jaki list? > quale
# ci
p: Certo! Siamo amici da tre anni. Ti alzavi presto e guardavi il mare con me. | Oczywiście! Przyjaźnimy się od trzech lat. Wstawa{łeś|łaś} wcześnie i patrzy{łeś|łaś} ze mną na morze.
n: To boli bardziej, niż się spodziewasz: ktoś ma wspomnienie o tobie, a ty nie.
* Mi dispiace. Vorrei ricordare. | Przykro mi. Chciał{bym|abym} pamiętać. > quale ; cuore+1 ; elena=1
* Racconta! Com’ero? | Opowiadaj! Jak{i|a} wtedy by{łem|łam}? > com ; elena=1
# com
p: Ridevi sempre. E parlavi con il lupo come con un fratello. | Zawsze się śmia{łeś|łaś}. I rozmawia{łeś|łaś} z wilkiem jak z bratem.
> quale ; argo+1
# quale
n: Elena wyjmuje kopertę. Na wierzchu jest twoje własne pismo.
* La leggo subito. | Czytam od razu. > leggi ; vero+2
* Leggila tu, per favore. Io ho paura. | Ty przeczytaj, proszę. Ja się boję. > leggi ; elena=1
* La brucio. Non voglio sapere. | Palę go. Nie chcę wiedzieć. > brucia ; sogno+1
# brucia
n: Papier zajmuje się ogniem. Argo skacze i wyrywa go z płomienia. Połowa listu ocalała.
a: Grrr. | Grrr. (Nie po to cię szukałem.)
> leggi ; argo-1
# leggi
l: Se leggi queste parole, ho dimenticato un’altra volta. Il vecchio della nebbia si chiama Aurelio. È nostro padre. | Jeśli czytasz te słowa, to znowu wszystko zapomnia{łem|łam}. Starzec z mgły nazywa się Aurelio. To nasz ojciec.
l: Livia era nostra sorella. Quando lei è morta, lui ha cominciato a cancellare le parole. Prima il suo nome. Poi tutto. | Livia była naszą siostrą. Kiedy umarła, on zaczął wymazywać słowa. Najpierw jej imię. Potem wszystko.
l: Non odiarlo. Ma fermalo. | Nie nienawidź go. Ale go zatrzymaj.
n: Morze uderza o skały. Elena bierze cię za rękę i nic nie mówi.
* Mio padre… è l’Oblio? | Mój ojciec… to Oblio? > padre ; vero+1
* Povero papà. | Biedny tata. > padre ; cuore+1
* Non lo perdono. | Nie wybaczę mu. > padre ; ira+1
# padre
p: Quante volte l’hai già scoperto, {N}? Ogni volta lui ti cancella la memoria. E ogni volta tu ti alzi e riparti. | Ile razy już to odkry{łeś|łaś}, {N}? On za każdym razem kasuje ci pamięć. A ty za każdym razem wstajesz i ruszasz dalej.
w: Napisz, że tym razem będziesz pamiętać (albo: że się nie poddajesz) | Questa volta non mi arrendo. | non, arrendo/dimentico/fermo > fine ; vero+1
# fine
p: Allora vai a Roma. Lì la gente fa la fila per dimenticare. | Więc idź do Rzymu. Tam ludzie stoją w kolejce, żeby zapomnieć.
! List od Ciebie do Ciebie: starzec z mgły to Aurelio, Twój ojciec. Livia była Twoją siostrą. Po jej śmierci zaczął wymazywać słowa, a Tobie już nieraz skasował pamięć.

@ sogno2 | roma | 0 | Sen drugi | lettera
# start
n: Śnisz o kuchni. Trzy krzesła przy stole, czwarte puste. Przy oknie stoi starzec w masce bez ust.
o: Adesso lo sai. Mi dispiace, figli{o|a} mi{o|a}. | Teraz już wiesz. Przykro mi, moje dziecko.
* Papà, perché? | Tato, dlaczego? > perche ; cuore+1
* Non chiamarmi così. | Nie nazywaj mnie tak. > cosi ; ira+1
* Dov’è Livia? | Gdzie jest Livia? > livia ; vero+1
# perche
o: Tu piangevi ogni notte. Io volevo solo farti dormire. | Płaka{łeś|łaś} każdej nocy. Chciałem tylko, żebyś spa{ł|ła}.
> sedia
# cosi
o: Hai ragione. Un padre protegge. Io ho solo cancellato. | Masz rację. Ojciec chroni. Ja tylko wymazywałem.
> sedia
# livia
o: Non dire quel nome! | Nie wypowiadaj tego imienia!
n: Szyby pękają. Mgła wlewa się do kuchni.
> sedia
# sedia
o: Resta qui. Qui nessuno manca. Qui nessuno muore. | Zostań tutaj. Tu nikogo nie brakuje. Tu nikt nie umiera.
* Qui nessuno vive, papà. | Tu nikt nie żyje, tato. > vive ; vero+1 ; cuore+1
* Solo per un minuto. | Tylko na minutę. > minuto ; sogno+1
* Io ti fermo. | Powstrzymam cię. > fermo ; ira+1
# vive
o: … | …
n: Starzec wyciąga rękę do pustego krzesła i po raz pierwszy jej nie cofa.
> fine
# minuto
n: Siadasz. Jest ciepło. Gdy się budzisz, przez chwilę nie wiesz, jak ma na imię wilk.
> fine ; argo-1
# fermo
o: Lo spero. | Mam nadzieję.
> fine
# fine
n: Budzisz się w Rzymie. Dzwony biją, a na poduszce leży szary włos z wilczej sierści.
! Ojciec przyszedł do Ciebie we śnie. Wymazywał Ci pamięć, bo co noc płakało się w Waszym domu za Livią.

@ acqua | roma | 25 | Rozdział 5. Woda zapomnienia | lettera
# start
n: Przed apteką doktor Fabbri stoi długa kolejka. Każdy trzyma pustą buteleczkę.
p: Mi dica, che cosa vuole dimenticare? | Proszę powiedzieć, co chce {pan|pani} zapomnieć?
* Niente! Che cos’è quest’acqua? | Nic! Co to za woda? > acqua ; vero+1
* Mi dia una bottiglia, per favore. | Poproszę jedną buteleczkę. > una
# una
p: Ecco. Ma prima mi ascolti: chi beve, non torna indietro. | Proszę. Ale najpierw proszę posłuchać: kto wypije, ten już nie zawróci.
> acqua ; boccetta=1
# acqua
p: È acqua di nebbia. Un vecchio me la porta ogni settimana. La gente soffre, e io la aiuto. | To woda z mgły. Co tydzień przynosi mi ją pewien starzec. Ludzie cierpią, a ja im pomagam.
n: Mężczyzna w kolejce mówi, że chce zapomnieć o wojnie. Kobieta, że o synu. Mały chłopiec, że o złej ocenie z matematyki.
* Dottoressa, questa non è una medicina. | Pani doktor, to nie jest lekarstwo. > med ; vero+1
* Butti via tutto, subito! | Proszę to wszystko wylać, natychmiast! > butta
* Lasciamo scegliere a loro. | Niech sami wybiorą. > scelta ; cuore+1
# med
p: Lo so. Ma quando uno piange davanti a me, che cosa gli do? | Wiem. Ale kiedy ktoś płacze przede mną, co mam mu dać?
w: Podpowiedz: proszę go wysłuchać (Pani, forma grzecznościowa) | Lo ascolti. | ascolti/ascoltare/lo ascolti/parli > ascolta ; cuore+1 ; fabbri=1
# ascolta
p: Ascoltare… È gratis, e io l’avevo dimenticato. Anch’io bevevo quell’acqua, sa? | Słuchać… To nic nie kosztuje, a ja o tym zapomniałam. Ja też piłam tę wodę, wie {pan|pani}?
> fine
# butta
n: Butelki tłuką się o bruk. Mgła ucieka do kanału. Część ludzi klaszcze, część płacze.
p: E adesso chi li aiuta? Lei? | I kto im teraz pomoże? {Pan|Pani}?
* Sì. Noi due, insieme. | Tak. My dwoje, razem. > fine ; fabbri=1 ; cuore+1
* Non è un problema mio. | To nie mój problem. > fine ; cuore-1
# scelta
n: Ustawiasz krzesło przy drzwiach i pytasz każdego, o czym chce zapomnieć. Mówią długo. Do wieczora tylko troje ludzi bierze buteleczkę.
p: Incredibile. Volevano solo raccontare. | Niewiarygodne. Oni chcieli tylko opowiedzieć.
> fine ; fabbri=1 ; vero+1
# fine
p: Il vecchio ha lasciato una cosa a Napoli, in un cinema chiuso. Diceva sempre: «Lì c’è l’ultima volta che ha riso». | Starzec zostawił coś w Neapolu, w zamkniętym kinie. Zawsze mówił: „Tam jest ostatni raz, kiedy się śmiała”.
! W Rzymie ludzie pili wodę z mgły, żeby zapomnieć o bólu. Ślad prowadzi do zamkniętego kina w Neapolu.

@ cinema | napoli | 28 | Rozdział 6. Ostatni film | acqua
# start
n: Kino Don Cira pachnie kurzem i pomarańczami. Na projektorze leży pusta szpula.
p: Quando ero giovane, questo cinema era sempre pieno. Poi la nebbia ha mangiato i film. | Kiedy byłem młody, to kino było zawsze pełne. Potem mgła zjadła filmy.
* Cerco un film di Aurelio. | Szukam filmu Aurelia. > film
* Com’era la vita, allora? | Jakie było wtedy życie? > vita ; cuore+1
# vita
p: Più lenta e più rumorosa. La gente cantava per strada. Oggi non ricorda più le canzoni. | Wolniejsze i głośniejsze. Ludzie śpiewali na ulicy. Dziś nie pamiętają już piosenek.
> film
# film
? nina>=1 n: Ktoś puka w okno. To Nina z Florencji, zdyszana, z blaszaną puszką pod pachą. „Mówiłam, że się odwdzięczę”.
? nina>=1 p: Questa ragazza ha portato la bobina da Firenze a piedi! | Ta dziewczyna przyniosła szpulę z Florencji na piechotę!
? nina<=0 p: Ho solo un pezzo. Il resto l’ha rubato qualcuno, a Firenze. Nessuno l’ha più trovato. | Mam tylko kawałek. Resztę ktoś ukradł we Florencji. Nikt jej już nie znalazł.
n: Projektor terkocze. Na ekranie: plaża, wiatr, trójka ludzi. Młody Aurelio. Ty, dużo mniejsz{y|a}. I dziewczynka z wstążką we włosach, która goni małego wilka.
? nina>=1 n: Film ma dźwięk. Livia odwraca się do kamery i woła: „{N}! Ricordami!”. Na jej szyi błyszczy cały medalion.
? nina<=0 n: Film nie ma dźwięku. Livia odwraca się do kamery i coś woła. Nie słyszysz co. Potem obraz się urywa.
* Livia… | Livia… > livia ; cuore+1
* Argo, sei tu! Eri il suo lupo. | Argo, to ty! Byłeś jej wilkiem. > argo ; argo+2
* Spenga, per favore. Fa male. | Proszę wyłączyć. To boli. > male
# argo
a: Auuu… | Auuu… (Szukał jej wszędzie. Znalazł ciebie.)
> livia
# male
p: Lo so. Ma guardi: Lei piange e sorride insieme. Questo la nebbia non lo sa fare. | Wiem. Ale proszę spojrzeć: płacze {pan|pani} i uśmiecha się jednocześnie. Tego mgła nie potrafi.
> livia
# livia
p: Era il giorno prima della tempesta. La barca non è tornata. Aurelio l’ha aspettata per un anno. | To było dzień przed burzą. Łódź nie wróciła. Aurelio czekał na nią przez rok.
n: Na stole leży stary zeszyt gości. Ostatni wpis jest sprzed lat, dziecięcym pismem.
w: Napisz do Livii jedno zdanie, na przykład: pamiętam o tobie | Mi ricordo di te. | ricordo/ricordi/ricorderò/dimentico/amo/voglio bene > fine ; vero+1 ; livia=1
# fine
p: Bello. Questa pagina non la chiudo più. Vada ad Alberobello, dalla Zia Lucrezia. Lei legge quello che ancora non c’è. | Pięknie. Tej strony już nie zamknę. Proszę iść do Alberobello, do Zia Lucrezia. Ona czyta to, czego jeszcze nie ma.
! Stary film pokazał Livię, Twoją siostrę, i małego Argo. Zginęła na morzu dzień po nagraniu. Na jej szyi wisiał cały medalion: RICORDAMI, pamiętaj o mnie.

@ sogno3 | alberobello | 0 | Sen trzeci | cinema
# start
n: Tym razem to ty czekasz we mgle. Starzec przychodzi bez maski. Ma twoje oczy.
o: Hai visto il film. | Widzia{łeś|łaś} ten film.
* Sì. Rideva. | Tak. Śmiała się. > rideva ; cuore+1
* L’hai nascosto a me per anni. | Ukrywałeś to przede mną latami. > anni ; vero+1
# rideva
o: Rideva sempre. Io ricordo solo la tempesta. | Zawsze się śmiała. A ja pamiętam tylko burzę.
> patto
# anni
o: Se tu avessi ricordato, avrei dovuto ricordare anch’io. E non ce la facevo. | Gdybyś ty pamięta{ł|ła}, ja też musiałbym pamiętać. A nie dawałem rady.
> patto
# patto
o: A Taormina finisce tutto. Se vinci, torna ogni parola. Anche il suo nome. Anche il dolore. | W Taorminie wszystko się skończy. Jeśli wygrasz, wróci każde słowo. Także jej imię. Także ból.
* Il dolore lo portiamo in due. | Ból poniesiemy we dwoje. > due ; cuore+2
* Sono pront{o|a}. | Mogę to znieść. > pronto ; vero+1
* Preferirei non venire. | Wola{łbym|łabym} nie przychodzić. > pref ; sogno+1
# due
o: In tre. C’è anche il lupo. | We troje. Jest jeszcze wilk.
> fine
# pronto
o: Anche lei diceva così, prima di salire sulla barca. | Ona też tak mówiła, zanim wsiadła do łodzi.
> fine
# pref
o: Anch’io. | Ja też.
> fine
# fine
n: Mgła rzednie. Pierwszy raz budzisz się wyspan{y|a}.
! Ojciec przyszedł do snu bez maski. W Taorminie wszystko się rozstrzygnie: jeśli wygrasz, wróci każde słowo, także imię Livii i ból.

@ destino | alberobello | 33 | Rozdział 7. Trzy przyszłości | cinema
# start
n: Zia Lucrezia rozkłada na stole trzy karty. Wszystkie są puste.
p: Vedo tre strade, {N}. Le carte sono bianche perché scriverai tu. | Widzę trzy drogi, {N}. Karty są białe, bo to ty je zapiszesz.
* Che cosa succederà a mio padre? | Co się stanie z moim ojcem? > padre ; cuore+1
* Vincerò? | Wygram? > vincero
* E Argo? Che cosa farà? | A Argo? Co on zrobi? > argo ; argo+1
# padre
p: Dipende da chi avrà davanti: un nemico o un figlio. | To zależy, kogo będzie miał przed sobą: wroga czy własne dziecko.
> carte
# vincero
p: La spada vincerà. Ma dopo la spada, che cosa dirai? | Miecz wygra. Ale po mieczu, co powiesz?
> carte
# argo
? argo>=4 p: Lui verrà con te fino alla fine. E un po’ più in là. | On pójdzie z tobą do końca. I kawałek dalej.
? argo<=3 p: Lui ci sarà. Ma vorrebbe sentire il suo nome, ogni tanto. | On tam będzie. Ale chciałby czasem usłyszeć swoje imię.
> carte
# carte
p: Scegli una carta. Non è magia, è una promessa. | Wybierz kartę. To nie magia, to obietnica.
* Gli porterò il ricordo di Livia. | Zaniosę mu wspomnienie Livii. > c1 ; droga=1 ; cuore+1
* Chiuderò la nebbia per sempre. | Zamknę mgłę na zawsze. > c2 ; droga=2 ; ira+1
* Prenderò io il suo posto, se serve. | Zajmę jego miejsce, jeśli będzie trzeba. > c3 ; droga=3
# c1
n: Na białej karcie pojawia się wstążka.
> scrivi
# c2
n: Na białej karcie pojawia się zamek bez klucza.
> scrivi
# c3
n: Na białej karcie pojawia się maska bez ust. Argo kładzie na niej łapę, jakby chciał ją zakryć.
> scrivi
# scrivi
p: Adesso scrivi che cosa farai domani. Una frase sola, al futuro. | A teraz napisz, co zrobisz jutro. Jedno zdanie, w czasie przyszłym.
w: Napisz, że jutro pojedziesz do Taorminy | Domani andrò a Taormina. | andrò/partirò/sarò/arriverò/viaggerò, taormina/sicilia > fine
# fine
p: Bene. Le parole scritte sono strade. Se fossi in te, dormirei un po’, prima. | Dobrze. Zapisane słowa to drogi. Na twoim miejscu najpierw bym się trochę przespała.
! Zia Lucrezia pokazała trzy puste karty. Wybór tej, która się zapisze, należał do Ciebie.

@ teatro | taormina | 41 | Rozdział 8. Teatr imion | destino
# start
n: W starożytnym teatrze profesor Bellini zapala lampy. Za sceną stoi ściana mgły.
p: Se i Custodi avessero ancora un tempio, sarebbe questo. Qui le parole dette ad alta voce non si perdono. | Gdyby Strażnicy mieli jeszcze jakąś świątynię, byłaby to ta. Tutaj słowa wypowiedziane na głos nie giną.
* Che cosa devo fare? | Co mam zrobić? > fare
* Mio padre è lì dentro? | Czy mój ojciec jest tam w środku? > dentro ; cuore+1
# dentro
p: Quello che resta di lui, sì. Credo che ti stia aspettando. | To, co z niego zostało, tak. Myślę, że na ciebie czeka.
> fare
# fare
p: Chi ricorda, viene chiamato. Chiama i tuoi amici: chi hai aiutato, verrà. | Kto pamięta, tego się woła. Zawołaj przyjaciół: przyjdzie ten, komu pomog{łeś|łaś}.
n: Stajesz na scenie i mówisz ich imiona.
? karl>=1 n: Karl z Ortisei. Przyniósł szynkę. Dwie, w razie czego.
? donatella>=1 n: Donatella z Wenecji. W rękach ma maskę z ustami, które się uśmiechają.
? nina>=1 n: Nina z Florencji. Usiadła w pierwszym rzędzie, z całym plikiem odnalezionych stron.
? nina<=-1 n: Wołasz Ninę. Echo odpowiada tylko raz.
? elena>=1 n: Elena z Vernazzy. Zostawiła zapaloną latarnię.
? fabbri>=1 n: Doktor Fabbri z Rzymu. Z nią ludzie z kolejki. Przyszli opowiadać.
? livia>=1 n: Don Ciro z Neapolu. Rozstawia projektor.
a: Auuu! | Auuu! (Jestem. Byłem cały czas.)
p: Vedi? Benché tu abbia perso la memoria, loro non hanno perso te. | Widzisz? Choć ty straci{łeś|łaś} pamięć, oni nie stracili ciebie.
w: Powiedz im coś od siebie, na przykład: dziękuję, że przyszliście | Grazie di essere venuti. | grazie/siete/insieme/amici > fine ; vero+1
# fine
p: Va’, {N}. L’Oblio ti aspetta. Qualunque cosa succeda, dilla ad alta voce. | Idź, {N}. Oblio na ciebie czeka. Cokolwiek się stanie, powiedz to na głos.
! Przyjaciele z całej drogi przyszli do teatru w Taorminie. Każdy z nich osłabi mgłę w ostatnim pojedynku.

@ confronto | taormina | -1 | Finał. Oblio | teatro
# start
n: Mgła otwiera się jak kurtyna. Na scenie stoi Oblio, ogromny i siwy. Pod kapturem widzisz twarz ze snu.
o: Se tu fossi rimast{o|a} a casa, saresti felice. | Gdybyś został{|a} w domu, by{łbyś|łabyś} szczęśliw{y|a}.
* Non sarei stat{o|a} io. | To nie by{łbym|łabym} ja. > io ; vero+1
* Papà, torna a casa con me. | Tato, wróć ze mną do domu. > casa ; cuore+1
* Basta parole. Combatti. | Dość słów. Walcz. > basta ; ira+1
# io
o: No. Saresti stat{o|a} un{|a} bambin{o|a} che dorme. | Nie. By{łbyś|łabyś} dzieckiem, które śpi.
> livia
# casa
o: Casa… Non so più dove sia. | Dom… Nie wiem już, gdzie jest.
> livia
# basta
o: Parli proprio come me, quando ho cominciato. | Mówisz zupełnie jak ja, kiedy zaczynałem.
> livia
# livia
n: Argo wychodzi przed ciebie. Nie warczy. Merda ogonem.
o: Tu… Io ti conosco, lupo. | Ty… Ja cię znam, wilku.
n: Mgła drży, a potem uderza ze zdwojoną siłą. Ona nie odda go bez walki.
> fine
# fine
o: Se vuoi il tuo nome, vieni a prenderlo! | Jeśli chcesz swojego imienia, chodź po nie!
! Stajesz naprzeciw Oblio. Pod kapturem jest twarz Twojego ojca.

@ finale | taormina | -1 | Zakończenie | confronto
# start
n: Ostatni kłąb mgły opada. Na deskach klęczy stary człowiek. Trzyma drugą połowę medalionu: …DAMI.
o: {N}? Quanto sei cresciut{o|a}… | {N}? Ależ uros{łeś|łaś}…
* Ricordala con me, papà. Livia. | Wspominaj ją ze mną, tato. Livia. > perdono ; fin=1
* La nebbia finisce qui. E anche il Custode Aurelio. | Mgła kończy się tutaj. I Strażnik Aurelio też. > sigillo ; fin=2
* Dammi la maschera. La porto io. | Daj mi maskę. Ja ją poniosę. > maschera ; fin=3
? cuore>=8 * Sediamoci. Tutti. E raccontiamo di lei. | Usiądźmy. Wszyscy. I opowiadajmy o niej. > insieme ; fin=4
# perdono
o: Li… Livia. | Li… Livia.
n: Wypowiada to imię pierwszy raz od lat i świat się nie kończy. Dwie połowy medalionu pasują do siebie: RICORDAMI. Wracacie na północ, powoli, bo ojciec chce znowu poznać nazwę każdej rzeczy po drodze.
> koniec
# sigillo
n: Zamykasz mgłę w teatrze, a razem z nią człowieka, który nie chce wyjść. Słowa wracają do ośmiu miast. Czasem, gdy wieje od morza, słyszysz, jak ktoś za kamieniami powtarza jedno imię. Coraz wyraźniej.
> koniec
# maschera
n: Maska jest lekka i zimna. Ojciec wstaje wolny i nie pamięta, za co ci dziękuje. Ty zostajesz, żeby pilnować mgły, zamiast jej służyć. Argo kładzie się w poprzek progu. Dopóki tu leży, nie zapomnisz, kim jesteś.
> koniec
# insieme
n: Siadacie na scenie: ojciec, Argo i wszyscy, którzy przyszli. Najpierw mówisz ty. Potem Elena, Nina, doktor Fabbri. Na końcu Aurelio opowiada, jak Livia uczyła wilka włoskiego. Śmiejecie się do rana. Nad Etną wstaje słońce i nie ma już ani jednego kłębka mgły.
> koniec
# koniec
j: Ricordami. E io ti ricorderò. | Pamiętaj o mnie. A ja będę pamiętać o tobie.
n: Tak kończy się historia Strażnika Słów. Ale mgła lubi wracać tam, gdzie nikt nie powtarza. Zeszyt masz przy sobie.
! Ostatni wybór należał do Ciebie.
`;let s=null,w=null;const par=x=>{const[a,...r]=x.split(' ; ');return[a.trim(),r.map(q=>{const m=q.trim().match(/^(\w+)\s*(\+|-|=)\s*(-?\d+)$/);if(!m)throw Error('zmiana: '+q);return[m[1],m[2],+m[3]]})]};
for(let l of txt.split('\n')){l=l.trim();if(!l)continue;let c=null;const m=l.match(/^\? (\w+)(>=|<=)(-?\d+) (.*)$/);if(m){c=[m[1],m[2],+m[3]];l=m[4]}
  if(l[0]==='@'){const f=l.slice(1).split('|').map(x=>x.trim());s=HISTORIA[f[0]]={id:f[0],town:f[1],n:+f[2],t:f[3],po:f[4],w:{}}}
  else if(l[0]==='#')w=s.w[l.slice(2)]={k:[],o:[]};
  else if(l[0]==='!')s.wpis=l.slice(2);
  else if(l[0]==='>'){const[a,z]=par(l.slice(2));w.dalej=a;w.z=z}
  else if(l[0]==='*'){const i=l.lastIndexOf(' > '),[it,pl]=l.slice(2,i).split(' | '),[a,z]=par(l.slice(i+3));w.o.push({it,pl,a,z,c})}
  else if(l.startsWith('w: ')){const i=l.lastIndexOf(' > '),[ask,model,kl]=l.slice(3,i).split(' | '),[a,z]=par(l.slice(i+3));w.p={ask,model,kl:kl.split(',').map(q=>q.trim().split('/')),a,z}}
  else{const k=l[0],[it,pl]=l.slice(3).split(' | ');w.k.push(k==='n'?{k,pl:it,c}:{k,it,pl,c})}}
}
