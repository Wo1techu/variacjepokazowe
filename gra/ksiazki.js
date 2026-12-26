// Książki do czytania. Zapis:
// @ id | tytuł | po polsku | miasto | poziom | kolor okładki | o czym
// # tytuł rozdziału (opowieść: dwa rozdziały to jeden tekst do czytania) | po polsku
// zdanie | tłumaczenie; [dobre/złe/złe] to luka, {słowo:znaczenie} to nowe słówko
// ? pytanie | po polsku | dobrze | źle | źle
// Id książek i kolejność rozdziałów trzymają postęp, więc nowe rozdziały dopisywać na końcu książki.
{
const TXT=`
@ mattina | La mia mattina | Mój poranek | ortisei | A1 | #b5762a | Pobudka, śniadanie i droga do pracy.
# La mia mattina | Mój poranek
Mi chiamo Carla e abito in una casa piccola. | Mam na imię Carla i mieszkam w małym domu.
La mattina mi [sveglio/chiudo/costo] alle sette. | Rano budzę się o siódmej.
Apro la {finestra:okno} e guardo le montagne. | Otwieram okno i patrzę na góry.
Oggi c’è il sole, ma fa [freddo/fredda/fame]. | Dziś świeci słońce, ale jest zimno.
Vado in cucina e preparo il {caffè:kawa}. | Idę do kuchni i robię kawę.
Mangio il pane con il burro e la {marmellata:dżem}. | Jem chleb z masłem i dżemem.
Il mio cane dorme ancora [sotto/ieri/quando] il tavolo. | Mój pies jeszcze śpi pod stołem.
Poi mi lavo e mi vesto. | Potem się myję i ubieram.
Metto un [cappotto/cucchiaio/biglietto] rosso e una sciarpa. | Zakładam czerwony płaszcz i szalik.
Alle otto esco di casa. | O ósmej wychodzę z domu.
Vado al lavoro a {piedi:nogi, stopy; a piedi = pieszo}. | Idę do pracy pieszo.
Per strada saluto il fornaio: «Buongiorno!» | Po drodze pozdrawiam piekarza: „Dzień dobry!”
Lui mi [dà/do/dai] sempre un biscotto. | On zawsze daje mi ciastko.
Così la giornata comincia bene. | Tak dobrze zaczyna się dzień.
? A che ora si sveglia Carla? | O której budzi się Carla? | Alle sette. | Alle otto. | A mezzogiorno.
? Dov’è il cane? | Gdzie jest pies? | Sotto il tavolo. | In strada. | Sul letto.
? Come va al lavoro? | Jak idzie do pracy? | A piedi. | In treno. | In bicicletta.
@ bar | Al bar | W barze | venezia | A1 | #6b3f24 | Zamawianie, rachunek i jedna pomyłka.
# Al bar | W barze
È mezzogiorno e il bar è pieno. | Jest południe i bar jest pełen.
Luca e Marta cercano un {tavolo:stolik} libero. | Luca i Marta szukają wolnego stolika.
«Ecco, vicino alla [finestra/pioggia/testa]!» dice Marta. | „O, tam, przy oknie!”, mówi Marta.
Il {cameriere:kelner} arriva subito. | Kelner przychodzi od razu.
«Buongiorno, che cosa [prendete/prendo/prendi]?» | „Dzień dobry, co państwo biorą?”
«Per me un panino con il {formaggio:ser}», dice Luca. | „Dla mnie kanapka z serem”, mówi Luca.
«Io [vorrei/sono/vado] una zuppa e un bicchiere d’acqua.» | „Ja poproszę zupę i szklankę wody”.
Dopo dieci minuti il cameriere porta due zuppe. | Po dziesięciu minutach kelner przynosi dwie zupy.
Luca guarda il {piatto:talerz} e ride. | Luca patrzy na talerz i się śmieje.
«Va bene, oggi mangio la zuppa!» | „W porządku, dziś zjem zupę!”
La zuppa è [calda/caldo/caldi] e molto buona. | Zupa jest ciepła i bardzo dobra.
«Il [conto/canto/ponte], per favore», dice Marta. | „Poproszę rachunek”, mówi Marta.
«Una zuppa è gratis», risponde il cameriere. | „Jedna zupa jest gratis”, odpowiada kelner.
«Grazie! Allora torniamo domani.» | „Dziękujemy! W takim razie wrócimy jutro”.
? Dov’è il tavolo? | Gdzie jest stolik? | Vicino alla finestra. | Vicino alla porta. | Fuori.
? Che cosa voleva Luca? | Czego chciał Luca? | Un panino. | Una pizza. | Un gelato.
? Che cosa mangia Luca? | Co je Luca? | La zuppa. | Il panino. | Niente.
@ mercato | Al mercato | Na targu | firenze | A1 | #3d6b3a | Owoce, ceny i dobra rada sprzedawcy.
# Al mercato | Na targu
Il sabato mattina vado al mercato con mia [madre/mano/mela]. | W sobotę rano chodzę z mamą na targ.
Le bancarelle sono piene di frutta e {verdura:warzywa}. | Stragany są pełne owoców i warzyw.
Compriamo [prima/primo/ieri] le mele e le arance. | Najpierw kupujemy jabłka i pomarańcze.
«Quanto {costano:kosztują} i pomodori?» chiede mia madre. | „Ile kosztują pomidory?”, pyta mama.
«Due euro al {chilo:kilogram}, signora.» | „Dwa euro za kilogram, proszę pani”.
«Sono [freschi/fresca/fresco]?» «Certo, sono di oggi!» | „Są świeże?” „Oczywiście, są z dzisiaj!”
Prendiamo un chilo di pomodori e una cipolla. | Bierzemy kilogram pomidorów i cebulę.
Poi andiamo dal signore del [pesce/letto/libro]. | Potem idziemy do pana od ryb.
Lui ci dà una {ricetta:przepis}: pesce, limone e olio. | On daje nam przepis: ryba, cytryna i oliwa.
La {borsa:torba} adesso è molto pesante. | Torba jest teraz bardzo ciężka.
Io porto la borsa e mia madre porta i [fiori/muri/treni]. | Ja niosę torbę, a mama niesie kwiaty.
A casa cuciniamo insieme. | W domu gotujemy razem.
Il pesce è buono e la cucina profuma di limone. | Ryba jest dobra, a kuchnia pachnie cytryną.
? Quando vanno al mercato? | Kiedy idą na targ? | Il sabato. | La domenica. | Il lunedì.
? Quanto costano i pomodori? | Ile kosztują pomidory? | Due euro al chilo. | Dieci euro. | Un euro.
? Che cosa porta la madre? | Co niesie mama? | I fiori. | La borsa. | Il pesce.
@ treno | Il treno delle nove | Pociąg o dziewiątej | roma | A1 | #41506e | Dworzec, bilet i walizka, która została.
# Il treno delle nove | Pociąg o dziewiątej
Oggi Giorgio va a Roma in [treno/forno/fuoco]. | Dziś Giorgio jedzie do Rzymu pociągiem.
La {stazione:dworzec} è grande e c’è molta gente. | Dworzec jest duży i jest dużo ludzi.
Giorgio compra un [biglietto/tappeto/coltello] di seconda classe. | Giorgio kupuje bilet drugiej klasy.
«Da quale {binario:peron, tor} parte il treno?» | „Z którego peronu odjeżdża pociąg?”
«Dal binario quattro, [alle/alla/al] nove.» | „Z czwartego, o dziewiątej”.
Sono le nove meno cinque: Giorgio corre. | Jest za pięć dziewiąta: Giorgio biegnie.
Sale sul treno e trova il suo {posto:miejsce}. | Wsiada do pociągu i znajduje swoje miejsce.
Vicino a lui c’è una signora con un [libro/lupo/letto]. | Obok niego siedzi pani z książką.
Il treno parte e Giorgio guarda fuori. | Pociąg rusza i Giorgio wygląda przez okno.
Sul binario c’è una {valigia:walizka} nera. | Na peronie stoi czarna walizka.
«Oh no, è la [mia/mio/miei]!» dice Giorgio. | „O nie, to moja!”, mówi Giorgio.
La signora ride e chiama il controllore. | Pani się śmieje i woła konduktora.
«Non si preoccupi, arriva con il treno delle dieci.» | „Proszę się nie martwić, przyjedzie pociągiem o dziesiątej”.
? Da quale binario parte il treno? | Z którego peronu odjeżdża pociąg? | Dal quattro. | Dal nove. | Dal due.
? Che cosa ha la signora? | Co ma pani? | Un libro. | Un gatto. | Un ombrello.
? Dov’è la valigia? | Gdzie jest walizka? | Sul binario. | Sul treno. | A casa.
@ camera | La mia camera | Mój pokój | vernazza | A1 | #7a5b8c | Meble, kolory i zguba, którą znasz.
# La mia camera | Mój pokój
La mia camera è piccola, ma ha molta [luce/legna/lana]. | Mój pokój jest mały, ale ma dużo światła.
A destra c’è il {letto:łóżko} con una coperta blu. | Po prawej stoi łóżko z niebieskim kocem.
A sinistra c’è l’{armadio:szafa} con i vestiti. | Po lewej jest szafa z ubraniami.
Sul [muro/mare/fiume] c’è un quadro di mio nonno. | Na ścianie wisi obraz mojego dziadka.
Il {tappeto:dywan} è verde e molto vecchio. | Dywan jest zielony i bardzo stary.
Sulla scrivania ci sono tre libri e una [lampada/pecora/nuvola]. | Na biurku są trzy książki i lampa.
Stamattina cerco i miei {occhiali:okulary}. | Dziś rano szukam swoich okularów.
Non sono sul letto e non sono [nell’/sull’/dall’]armadio. | Nie ma ich na łóżku i nie ma ich w szafie.
Guardo sotto il tappeto: niente. | Patrzę pod dywan: nic.
Chiedo a mia sorella: «Hai visto i miei occhiali?» | Pytam siostrę: „Widziałaś moje okulary?”
Lei mi guarda e [ride/costa/piove]. | Ona patrzy na mnie i się śmieje.
«Sono sulla tua {testa:głowa}!» | „Są na twojej głowie!”
? Di che colore è la coperta? | Jakiego koloru jest koc? | È blu. | È verde. | È rossa.
? Che cosa c’è sulla scrivania? | Co jest na biurku? | Tre libri e una lampada. | Un quadro. | Gli occhiali.
? Dove sono gli occhiali? | Gdzie są okulary? | Sulla testa. | Nell’armadio. | Sotto il letto.
@ famiglia | La mia famiglia | Moja rodzina | vernazza | A1 | #a04a52 | Kto jest kim przy niedzielnym stole.
# La mia famiglia | Moja rodzina
La [domenica/finestra/spiaggia] tutta la famiglia mangia insieme. | W niedzielę cała rodzina je razem.
Mia nonna Teresa ha ottant’anni e cucina ancora. | Moja babcia Teresa ma osiemdziesiąt lat i jeszcze gotuje.
Mio nonno [apparecchia/nevica/costa] la tavola. | Mój dziadek nakrywa do stołu.
Mio padre è alto e porta la {barba:broda}. | Mój tata jest wysoki i nosi brodę.
Mia madre ha gli {occhi:oczy} verdi. | Moja mama ma zielone oczy.
Ho un fratello e due [sorelle/sorella/fratello]. | Mam brata i dwie siostry.
Mio fratello Dario è {simpatico:sympatyczny}, ma parla troppo. | Mój brat Dario jest sympatyczny, ale za dużo mówi.
Le mie sorelle hanno i capelli lunghi. | Moje siostry mają długie włosy.
Lo {zio:wujek} Franco porta sempre il vino. | Wujek Franco zawsze przynosi wino.
Mangiamo la pasta, poi il [pesce/sasso/libro] e la torta. | Jemy makaron, potem rybę i tort.
Il cane aspetta sotto la tavola. | Pies czeka pod stołem.
Dopo pranzo il nonno [dorme/vola/costa] sulla poltrona. | Po obiedzie dziadek śpi w fotelu.
Noi giochiamo a carte fino a sera. | My gramy w karty do wieczora.
? Quando mangiano insieme? | Kiedy jedzą razem? | La domenica. | Il venerdì. | Ogni mattina.
? Chi porta il vino? | Kto przynosi wino? | Lo zio Franco. | Il nonno. | Dario.
? Che cosa fa il nonno dopo pranzo? | Co robi dziadek po obiedzie? | Dorme. | Gioca a carte. | Lava i piatti.
@ medico | Dal medico | U lekarza | roma | A1 | #3c7a78 | Boli gardło. Objawy, rady i zupa.
# Dal medico | U lekarza
Oggi Sara non sta [bene/buona/bello]. | Dziś Sara nie czuje się dobrze.
Ha mal di {gola:gardło} e un po’ di febbre. | Boli ją gardło i ma lekką gorączkę.
Telefona al medico e prende un {appuntamento:umówiona wizyta}. | Dzwoni do lekarza i umawia wizytę.
Il medico è gentile e ha i [baffi/tetti/remi] bianchi. | Lekarz jest miły i ma białe wąsy.
«Che cosa ha, signora?» chiede. | „Co pani dolega?”, pyta.
«Mi [fa/faccio/fanno] male la gola e sono stanca.» | „Boli mnie gardło i jestem zmęczona”.
«Apra la {bocca:usta}, per favore. Dica: aaa.» | „Proszę otworzyć usta. Proszę powiedzieć: aaa”.
Il medico guarda e scrive una ricetta. | Lekarz patrzy i wypisuje receptę.
«Prenda questa medicina due [volte/case/torri] al giorno.» | „Proszę brać ten lek dwa razy dziennie”.
«E deve bere molta acqua e {dormire:spać}.» | „I musi pani pić dużo wody i spać”.
Sara va in farmacia e poi torna a casa. | Sara idzie do apteki, a potem wraca do domu.
La sua vicina porta una zuppa [calda/caldo/caldi]. | Jej sąsiadka przynosi ciepłą zupę.
Dopo tre giorni Sara sta di nuovo bene. | Po trzech dniach Sara znów czuje się dobrze.
? Che cosa fa male a Sara? | Co boli Sarę? | La gola. | La mano. | Il piede.
? Quante volte al giorno prende la medicina? | Ile razy dziennie bierze lek? | Due. | Una. | Dieci.
? Chi porta la zuppa? | Kto przynosi zupę? | La vicina. | Il medico. | La madre.
@ pioggia | Un giorno di pioggia | Deszczowy dzień | napoli | A1 | #4a5f7d | Zmiana planów, księgarnia i nowa znajomość.
# Un giorno di pioggia | Deszczowy dzień
Oggi Pietro vuole andare al [mare/muro/miele]. | Dziś Pietro chce iść nad morze.
Prende un {asciugamano:ręcznik} e un libro. | Bierze ręcznik i książkę.
Ma il cielo è grigio e [piove/legge/suona] forte. | Ale niebo jest szare i mocno pada.
«Che {peccato:szkoda}!» dice Pietro. | „Jaka szkoda!”, mówi Pietro.
Prende l’{ombrello:parasol} ed esce lo stesso. | Bierze parasol i mimo to wychodzi.
Per strada non c’è [nessuno/niente/mai], solo un gatto bagnato. | Na ulicy nie ma nikogo, tylko mokry kot.
Pietro entra in una libreria per aspettare. | Pietro wchodzi do księgarni, żeby poczekać.
Una ragazza legge lo {stesso:ten sam} libro! | Jakaś dziewczyna czyta tę samą książkę!
«Ti [piace/piaci/piacciono]?» chiede Pietro. | „Podoba ci się?”, pyta Pietro.
«Sì, ma il finale è triste», risponde lei. | „Tak, ale zakończenie jest smutne”, odpowiada ona.
Parlano per due ore e bevono un tè. | Rozmawiają dwie godziny i piją herbatę.
Quando escono, non piove [più/poi/però]. | Kiedy wychodzą, już nie pada.
Pietro dimentica l’ombrello, ma non il suo {nome:imię}: Irene. | Pietro zapomina parasola, ale nie jej imienia: Irene.
? Dove voleva andare Pietro? | Dokąd chciał iść Pietro? | Al mare. | A scuola. | Al cinema.
? Dove aspetta? | Gdzie czeka? | In una libreria. | In chiesa. | Alla stazione.
? Che cosa dimentica? | Czego zapomina? | L’ombrello. | Il libro. | Il nome della ragazza.
@ amico | Un amico a quattro zampe | Czworonożny przyjaciel | alberobello | A1 | #8a6a2f | Pies bez domu i dom bez psa.
# Un amico a quattro zampe | Czworonożny przyjaciel
Davanti alla mia casa c’è un [cane/pane/mare] marrone. | Przed moim domem siedzi brązowy pies.
È magro e ha le {orecchie:uszy} lunghe. | Jest chudy i ma długie uszy.
Non ha un {padrone:właściciel} e non ha un nome. | Nie ma właściciela i nie ma imienia.
Gli do un po’ d’acqua e una [salsiccia/spada/candela]. | Daję mu trochę wody i kiełbasę.
Lui mangia tutto in un minuto. | Zjada wszystko w minutę.
La sera è ancora lì, [davanti/durante/domani] alla porta. | Wieczorem nadal tam jest, przed drzwiami.
Fuori fa freddo, così apro la porta. | Na dworze jest zimno, więc otwieram drzwi.
Il cane entra e dorme {vicino:blisko} al camino. | Pies wchodzi i śpi przy kominku.
La mattina andiamo insieme al [parco/pane/piatto]. | Rano idziemy razem do parku.
Lui corre dietro alle farfalle e io rido. | On biega za motylami, a ja się śmieję.
Tutti chiedono: «Come si chiama?» | Wszyscy pytają: „Jak się nazywa?”
«Si chiama Biscotto», [rispondo/risponde/rispondono]. | „Nazywa się Biscotto”, odpowiadam.
Adesso la mia casa non è più {vuota:pusta}. | Teraz mój dom nie jest już pusty.
? Com’è il cane? | Jaki jest pies? | È magro. | È grasso. | È bianco.
? Dove dorme il cane? | Gdzie śpi pies? | Vicino al camino. | In giardino. | Nel letto.
? Come si chiama? | Jak się nazywa? | Biscotto. | Nero. | Argo.
@ festa | La festa di compleanno | Urodziny | taormina | A1 | #b0483a | Tajne przygotowania i tort, który znika.
# La festa di compleanno | Urodziny
Domani è il {compleanno:urodziny} di Giulia. | Jutro są urodziny Giulii.
I suoi amici preparano una [sorpresa/stazione/pioggia]. | Jej przyjaciele przygotowują niespodziankę.
Marco compra i palloncini e Anna fa una {torta:tort}. | Marco kupuje balony, a Anna robi tort.
Per la torta servono uova, zucchero e [farina/legna/sabbia]. | Do tortu potrzebne są jajka, cukier i mąka.
Paolo scrive un biglietto con tutti i nomi. | Paolo pisze kartkę ze wszystkimi imionami.
Alle sette tutti sono in casa, al {buio:ciemność}. | O siódmej wszyscy są w domu, po ciemku.
«Silenzio! [Arriva/Arrivo/Arrivi] Giulia!» | „Cicho! Giulia idzie!”
Giulia apre la porta e accende la luce. | Giulia otwiera drzwi i zapala światło.
«Tanti {auguri:życzenia; tanti auguri = wszystkiego najlepszego}!» gridano gli amici. | „Wszystkiego najlepszego!”, krzyczą przyjaciele.
Ma sul tavolo la torta non c’è [più/molto/dopo]. | Ale na stole nie ma już tortu.
Sotto il tavolo c’è il cane, tutto bianco di zucchero. | Pod stołem siedzi pies, cały biały od cukru.
Giulia ride: «È il [regalo/regali/regalare] più bello!» | Giulia się śmieje: „To najpiękniejszy prezent!”
Allora ordinano sei pizze e {ballano:tańczą} fino a mezzanotte. | Wtedy zamawiają sześć pizz i tańczą do północy.
? Chi fa la torta? | Kto robi tort? | Anna. | Marco. | Giulia.
? Chi ha mangiato la torta? | Kto zjadł tort? | Il cane. | Paolo. | Nessuno.
? Che cosa ordinano? | Co zamawiają? | Sei pizze. | Una torta. | Il gelato.
@ gatto | Il gatto sul tetto | Kot na dachu | ortisei | A1 | #7a2f36 | Nero znika w śnieżną noc. Zdania krótkie, czas teraźniejszy.
# Una notte fredda | Zimna noc
Greta ha un [gatto/letto/ponte] nero. | Greta ma czarnego kota.
Il gatto si chiama Nero e ha tre anni. | Kot nazywa się Nero i ma trzy lata.
Fuori fa freddo e c’è molta [neve/sete/carta]. | Na zewnątrz jest zimno i leży dużo śniegu.
Greta chiude la porta e accende il {camino:kominek}. | Greta zamyka drzwi i rozpala w kominku.
Ma dov’è Nero? | Ale gdzie jest Nero?
Non è sulla sedia e non è [sotto/dopo/verso] il letto. | Nie ma go na krześle i nie ma go pod łóżkiem.
Greta apre la {finestra:okno} e sente un piccolo miao. | Greta otwiera okno i słyszy ciche miau.
? Di che colore è il gatto? | Jakiego koloru jest kot? | È nero. | È bianco. | È grigio.
? Che cosa sente Greta? | Co słyszy Greta? | Un miao. | Una campana. | La musica.
# La scala | Drabina
Nero è sul [tetto/pane/fuoco] e ha paura. | Nero jest na dachu i się boi.
Greta prende la {scala:drabina, schody}, ma la scala è corta. | Greta bierze drabinę, ale drabina jest za krótka.
Chiama il {vicino:sąsiad}, il signor Karl. | Woła sąsiada, pana Karla.
Karl è vecchio, ma è [forte/fredda/vuota]. | Karl jest stary, ale silny.
Lui porta una scala lunga e una {torcia:latarka, pochodnia}. | Przynosi długą drabinę i latarkę.
Karl sale piano, un gradino dopo l’altro. | Karl wchodzi powoli, stopień po stopniu.
Nero guarda Karl e poi [salta/legge/scrive] sul balcone. | Nero patrzy na Karla, a potem skacze na balkon.
? Com’è la scala di Greta? | Jaka jest drabina Grety? | È corta. | È lunga. | È rossa.
? Chi aiuta Greta? | Kto pomaga Grecie? | Il vicino. | Il medico. | Il fornaio.
# La sorpresa | Niespodzianka
Adesso il gatto è in casa, ma non è [solo/dolce/aperto]. | Teraz kot jest w domu, ale nie sam.
Sul balcone c’è un gatto piccolo e bianco. | Na balkonie jest mały biały kot.
Il gattino ha {fame:głód} e trema di freddo. | Kotek jest głodny i trzęsie się z zimna.
Greta prende una [tazza/ruota/spada] di latte caldo. | Greta bierze kubek ciepłego mleka.
Il gattino beve tutto e chiude gli {occhi:oczy}. | Kotek wypija wszystko i zamyka oczy.
Nero dorme vicino a lui, davanti al fuoco. | Nero śpi obok niego, przy ogniu.
Karl ride: «Adesso hai [due/secondo/prima] gatti!» | Karl się śmieje: „Teraz masz dwa koty!”
? Dov’è il gatto bianco? | Gdzie jest biały kot? | Sul balcone. | In chiesa. | Sotto il ponte.
? Che cosa beve il gattino? | Co pije kotek? | Il latte. | L’acqua. | Il tè.
# Un nome nuovo | Nowe imię
La mattina il [sole/sale/sogno] entra dalla finestra. | Rano słońce wpada przez okno.
Greta fa colazione con pane, {burro:masło} e miele. | Greta je na śniadanie chleb, masło i miód.
I due gatti mangiano insieme, dallo stesso {piatto:talerz}. | Dwa koty jedzą razem, z jednego talerza.
«Come ti chiami, piccolo?» chiede Greta. | „Jak masz na imię, mały?”, pyta Greta.
Il gattino è bianco come la neve. | Kotek jest biały jak śnieg.
Allora Greta [scrive/beve/dorme] un nome sulla porta: Fiocco. | Więc Greta pisze na drzwiach imię: Fiocco.
Da oggi la casa ha due gatti e un [cuore/muro/coltello] più grande. | Od dziś dom ma dwa koty i większe serce.
? Che cosa mangia Greta? | Co je Greta? | Pane, burro e miele. | Pesce e patate. | Una zuppa.
? Come si chiama il gattino? | Jak nazywa się kotek? | Fiocco. | Nero. | Karl.
@ maschera | La maschera blu | Niebieska maska | venezia | A1 | #234f7d | Ktoś zostawia maskę w gondoli. Pytania, liczby, kierunki.
# In gondola | W gondoli
Marco è un gondoliere e lavora sul [canale/tetto/campo]. | Marco jest gondolierem i pracuje na kanale.
Ogni sera pulisce la sua {barca:łódź}. | Co wieczór czyści swoją łódź.
Stasera trova una [maschera/finestra/gallina] sotto il cuscino. | Dziś wieczorem znajduje pod poduszką maskę.
La maschera è blu, con due stelle d’{oro:złoto}. | Maska jest niebieska, z dwiema złotymi gwiazdami.
Dentro c’è un biglietto con una parola: «Mezzanotte». | W środku jest karteczka z jednym słowem: „Północ”.
Marco guarda l’[orologio/uovo/ombrello]: sono le undici. | Marco patrzy na zegarek: jest jedenasta.
Ha solo un’{ora:godzina} per capire. | Ma tylko godzinę, żeby zrozumieć.
? Che lavoro fa Marco? | Czym zajmuje się Marco? | È gondoliere. | È pittore. | È cuoco.
? Che ora è? | Która jest godzina? | Sono le undici. | È mezzanotte. | Sono le due.
# La bottega di Lucia | Warsztat Lucii
Marco conosce una signora che fa le maschere. | Marco zna panią, która robi maski.
La sua bottega è [dietro/durante/mentre] la chiesa. | Jej warsztat jest za kościołem.
«Buonasera, Lucia. Di chi è questa maschera?» | „Dobry wieczór, Lucio. Czyja jest ta maska?”
Lucia mette gli {occhiali:okulary} e guarda bene. | Lucia zakłada okulary i dokładnie się przygląda.
«È [mia/due/dove]! Ma non la vedo da vent’anni.» | „Moja! Ale nie widziałam jej od dwudziestu lat”.
«Un ragazzo l’ha comprata per una {festa:przyjęcie, zabawa}.» | „Pewien chłopak kupił ją na zabawę”.
«Vai al ponte piccolo, poi gira a [destra/tardi/meno].» | „Idź do małego mostu, potem skręć w prawo”.
? Dov’è la bottega? | Gdzie jest warsztat? | Dietro la chiesa. | Sul ponte. | Vicino al mare.
? Perché il ragazzo ha comprato la maschera? | Po co chłopak kupił maskę? | Per una festa. | Per sua madre. | Per un film.
# Il ponte piccolo | Mały most
Marco cammina in fretta, perché è [tardi/caldo/dolce]. | Marco idzie szybko, bo jest późno.
La {nebbia:mgła} copre le strade e non si vede niente. | Mgła zasłania ulice i nic nie widać.
Sul ponte c’è un uomo con un cappotto [nero/nera/neri]. | Na moście stoi mężczyzna w czarnym płaszczu.
L’uomo ha in mano una maschera uguale, ma {rossa:czerwona}. | Mężczyzna trzyma w ręce taką samą maskę, ale czerwoną.
«Aspetto una persona», dice piano. | „Czekam na kogoś”, mówi cicho.
«Ogni anno, a mezzanotte, [vengo/viene/venite] qui.» | „Co roku o północy tu przychodzę”.
Le {campane:dzwony} suonano dodici volte. | Dzwony biją dwanaście razy.
? Che cosa copre le strade? | Co zasłania ulice? | La nebbia. | La neve. | L’acqua.
? Di che colore è la maschera dell’uomo? | Jakiego koloru jest maska mężczyzny? | È rossa. | È blu. | È verde.
# Mezzanotte | Północ
Una donna arriva sul ponte e [sorride/costa/piove]. | Na most przychodzi kobieta i uśmiecha się.
«Hai trovato la mia maschera!» dice a Marco. | „Znalazłeś moją maskę!”, mówi do Marca.
L’uomo la guarda e non trova le {parole:słowa}. | Mężczyzna patrzy na nią i nie znajduje słów.
Vent’anni fa hanno [ballato/bevuto/chiuso] insieme tutta la notte. | Dwadzieścia lat temu przetańczyli razem całą noc.
Poi lei è partita senza lasciare un {indirizzo:adres}. | Potem wyjechała i nie zostawiła adresu.
Marco li porta in gondola, sotto le stelle. | Marco wiezie ich gondolą pod gwiazdami.
«Quanto [costa/pesa/dorme] il giro?» «Stasera niente.» | „Ile kosztuje przejażdżka?” „Dziś nic”.
? Quando hanno ballato insieme? | Kiedy razem tańczyli? | Vent’anni fa. | Ieri sera. | Un mese fa.
? Quanto costa il giro in gondola? | Ile kosztuje przejażdżka gondolą? | Niente. | Venti euro. | Cento euro.
@ quadro | Il quadro che parla | Obraz, który mówi | firenze | A2 | #7d5a1e | Strażnik muzeum słyszy głos. Czas przeszły passato prossimo.
# Il primo giorno | Pierwszy dzień
Paolo ha [trovato/dormito/piovuto] un lavoro in un museo. | Paolo znalazł pracę w muzeum.
È il {custode:strażnik, dozorca} della notte. | Jest nocnym strażnikiem.
La direttrice gli ha dato le chiavi e una torcia. | Dyrektorka dała mu klucze i latarkę.
«Non [toccare/mangiare/partire] i quadri», ha detto. | „Nie dotykaj obrazów”, powiedziała.
Alle dieci Paolo ha chiuso il {portone:brama} e ha spento le luci. | O dziesiątej Paolo zamknął bramę i zgasił światła.
Ha camminato da solo nelle [sale/scarpe/mele] vuote. | Chodził sam po pustych salach.
Poi ha sentito una {voce:głos}: «Ho sete». | Potem usłyszał głos: „Pić mi się chce”.
? Quando lavora Paolo? | Kiedy pracuje Paolo? | Di notte. | Di mattina. | Solo la domenica.
? Che cosa ha detto la voce? | Co powiedział głos? | «Ho sete.» | «Ho sonno.» | «Ho freddo.»
# La signora in verde | Dama w zieleni
Paolo ha [acceso/bevuto/venduto] la torcia. | Paolo zapalił latarkę.
Davanti a lui c’era il {ritratto:portret} di una signora in verde. | Przed nim był portret damy w zieleni.
«Sono qui da quattrocento anni», ha detto la signora. | „Jestem tu od czterystu lat”, powiedziała dama.
«Il pittore non ha mai [finito/mangiato/pagato] il mio quadro.» | „Malarz nigdy nie skończył mojego obrazu”.
«Guarda la mia mano: manca un {bicchiere:kieliszek, szklanka}.» | „Spójrz na moją rękę: brakuje kieliszka”.
Paolo ha guardato e ha capito. | Paolo spojrzał i zrozumiał.
La mano era aperta, ma era [vuota/vuoto/vuoti]. | Dłoń była otwarta, ale pusta.
? Da quanto tempo la signora è nel quadro? | Od jak dawna dama jest na obrazie? | Da quattrocento anni. | Da quattro giorni. | Da un anno.
? Che cosa manca nel quadro? | Czego brakuje na obrazie? | Un bicchiere. | Un cane. | Una finestra.
# Colori e pennelli | Farby i pędzle
Il giorno dopo Paolo è [andato/andata/andare] in un negozio. | Następnego dnia Paolo poszedł do sklepu.
Ha comprato un {pennello:pędzel} e tre colori. | Kupił pędzel i trzy farby.
Da ragazzo ha studiato pittura, ma poi ha [smesso/preso/visto]. | Jako chłopak uczył się malarstwa, ale potem przestał.
Per due notti ha {disegnato:narysował, rysował} bicchieri sulla carta. | Przez dwie noce rysował kieliszki na papierze.
La terza notte ha aperto la scatola dei colori. | Trzeciej nocy otworzył pudełko z farbami.
«Hai [paura/fame/ragione]?» ha chiesto la signora. | „Boisz się?”, zapytała dama.
«Sì», ha risposto Paolo, «ma ho anche {voglia:ochota} di provare.» | „Tak”, odpowiedział Paolo, „ale mam też ochotę spróbować”.
? Che cosa ha comprato Paolo? | Co kupił Paolo? | Un pennello e tre colori. | Una torcia. | Un bicchiere di vino.
? Che cosa ha studiato da ragazzo? | Czego uczył się jako chłopak? | Pittura. | Musica. | Medicina.
# Il bicchiere | Kieliszek
Paolo ha dipinto tutta la [notte/stazione/torta]. | Paolo malował całą noc.
All’{alba:świt} il bicchiere era finito, pieno di acqua chiara. | O świcie kieliszek był gotowy, pełen czystej wody.
La signora ha bevuto e ha detto: «Grazie». | Dama wypiła i powiedziała: „Dziękuję”.
Da quel giorno non ha più [parlato/nevicato/guidato]. | Od tamtego dnia już się nie odezwała.
La direttrice ha guardato il quadro a lungo. | Dyrektorka długo patrzyła na obraz.
«Strano», ha detto, «non {ricordavo:pamiętałam} il bicchiere.» | „Dziwne”, powiedziała, „nie pamiętałam kieliszka”.
Paolo ha sorriso e ha [nascosto/lavato/rotto] le mani dietro la schiena. | Paolo uśmiechnął się i schował ręce za plecami.
? Quando ha finito Paolo? | Kiedy Paolo skończył? | All’alba. | A mezzogiorno. | La sera.
? Che cosa c’è nel bicchiere? | Co jest w kieliszku? | Acqua chiara. | Vino rosso. | Olio.
@ bottiglia | Una lettera dal mare | List z morza | vernazza | A2 | #1f6b72 | Butelka na plaży i bardzo stary list. Pogoda, rodzina, zaimki.
# La bottiglia | Butelka
Anna abita in una casa rosa vicino al [mare/muro/museo]. | Anna mieszka w różowym domu nad morzem.
Dopo la {tempesta:burza, sztorm} è scesa in spiaggia. | Po sztormie zeszła na plażę.
Tra le {reti:sieci} ha visto una bottiglia verde. | Wśród sieci zobaczyła zieloną butelkę.
L’ha [presa/preso/prendere] in mano e l’ha aperta. | Wzięła ją do ręki i otworzyła.
Dentro c’era una lettera, asciutta e gialla. | W środku był list, suchy i pożółkły.
«Cara Rosa, il mare è [calmo/calma/calmi] e penso a te.» | „Droga Roso, morze jest spokojne i myślę o tobie”.
La {data:data} era del 1951. | Data była z 1951 roku.
? Dove ha trovato la bottiglia Anna? | Gdzie Anna znalazła butelkę? | Tra le reti. | In cucina. | Sul treno.
? Per chi è la lettera? | Dla kogo jest list? | Per Rosa. | Per Anna. | Per il sindaco.
# La nonna sa tutto | Babcia wie wszystko
Anna ha portato la lettera alla [nonna/neve/luna]. | Anna zaniosła list babci.
«Conosci una Rosa?» le ha chiesto. | „Znasz jakąś Rosę?”, zapytała ją.
La nonna ha posato il {coltello:nóż} e il pesce. | Babcia odłożyła nóż i rybę.
«Rosa era la mia [migliore/meglio/bene] amica», ha risposto. | „Rosa była moją najlepszą przyjaciółką”, odpowiedziała.
«Suo {marito:mąż} era pescatore, si chiamava Pietro.» | „Jej mąż był rybakiem, nazywał się Pietro”.
«Un giorno è partito e non è [tornato/tornata/tornare].» | „Pewnego dnia wypłynął i nie wrócił”.
«Lei ha aspettato alla finestra tutta la {vita:życie}.» | „Ona czekała przy oknie całe życie”.
? Chi era Pietro? | Kim był Pietro? | Il marito di Rosa. | Il fratello di Anna. | Un medico.
? Che cosa ha fatto Rosa? | Co zrobiła Rosa? | Ha aspettato. | Ha venduto la casa. | È partita.
# La casa in alto | Dom na górze
Rosa ha novant’anni e abita ancora nel [paese/pesce/peso]. | Rosa ma dziewięćdziesiąt lat i wciąż mieszka w miasteczku.
La sua casa è in alto, dopo cento {gradini:stopnie}. | Jej dom jest wysoko, za setką stopni.
Pioveva, ma Anna non ha preso l’[ombrello/albero/anello]. | Padało, ale Anna nie wzięła parasola.
Ha tenuto la lettera sotto la {giacca:kurtka}. | Trzymała list pod kurtką.
Rosa ha aperto la porta e l’ha fatta entrare. | Rosa otworzyła drzwi i wpuściła ją do środka.
«Che bel viso, sei [tutta/mai/molto] bagnata!» | „Jaka ładna buzia, jesteś cała mokra!”
Anna le ha dato la lettera senza parlare. | Anna dała jej list bez słowa.
? Quanti anni ha Rosa? | Ile lat ma Rosa? | Novanta. | Venti. | Cinquantuno.
? Dove ha tenuto la lettera Anna? | Gdzie Anna trzymała list? | Sotto la giacca. | In una borsa. | Nel libro.
# Settant’anni dopo | Siedemdziesiąt lat później
Rosa ha letto la lettera due [volte/giorni/porte]. | Rosa przeczytała list dwa razy.
«Torno prima dell’{inverno:zima}. Metti il pane in tavola.» | „Wracam przed zimą. Postaw chleb na stole”.
Ha [riso/dormito/cucinato] e ha pianto nello stesso momento. | Śmiała się i płakała w tej samej chwili.
Poi ha preso il pane e tre bicchieri. | Potem wzięła chleb i trzy kieliszki.
«Uno per me, uno per te e uno per [lui/loro/voi].» | „Jeden dla mnie, jeden dla ciebie i jeden dla niego”.
Fuori il {vento:wiatr} è finito e il mare è tornato calmo. | Na zewnątrz wiatr ustał i morze znów się uspokoiło.
Il mare è lento, ma non [dimentica/mangia/chiama] niente. | Morze jest powolne, ale niczego nie zapomina.
? Quante volte ha letto la lettera? | Ile razy przeczytała list? | Due volte. | Dieci volte. | Mai.
? Per chi è il terzo bicchiere? | Dla kogo jest trzeci kieliszek? | Per Pietro. | Per la nonna. | Per il vicino.
@ cuoco | Il cuoco dell’imperatore | Kucharz cesarza | roma | A2 | #8a3b1c | Pałacowa kuchnia, spór o sól i sprytna pomywaczka. Jedzenie i polecenia.
# La cucina grande | Wielka kuchnia
L’imperatore mangia sempre [troppo/dove/sotto] e non è mai contento. | Cesarz zawsze je za dużo i nigdy nie jest zadowolony.
In un mese ha mandato via cinque {cuochi:kucharze}. | W jeden miesiąc wyrzucił pięciu kucharzy.
Il nuovo cuoco si chiama Tito e ha molta paura. | Nowy kucharz nazywa się Tito i bardzo się boi.
In cucina lavora anche Livia, che [lava/legge/suona] i piatti. | W kuchni pracuje też Livia, która myje naczynia.
Livia ascolta tutto e non dice {niente:nic}. | Livia słucha wszystkiego i nic nie mówi.
«Stasera voglio una cosa nuova!» ha gridato l’imperatore. | „Dziś wieczorem chcę czegoś nowego!”, krzyknął cesarz.
Tito ha guardato il pesce, le uova e il [formaggio/martello/tamburo]. | Tito popatrzył na rybę, jajka i ser.
? Com’è l’imperatore? | Jaki jest cesarz? | Non è mai contento. | È molto gentile. | È sempre stanco.
? Che cosa fa Livia? | Co robi Livia? | Lava i piatti. | Canta. | Porta il vino.
# Manca qualcosa | Czegoś brakuje
Tito ha preparato una {zuppa:zupa} di pesce. | Tito przygotował zupę rybną.
L’ha [assaggiata/guidata/scritta]: era buona, ma triste. | Spróbował jej: była dobra, ale smutna.
«Che cosa manca?» ha chiesto ad alta voce. | „Czego brakuje?”, zapytał na głos.
«Il limone», ha detto Livia dal fondo della cucina. | „Cytryny”, powiedziała Livia z głębi kuchni.
«E meno [sale/sole/sala], per favore.» | „I mniej soli, proszę”.
Tito ha riso, ma poi ha {tagliato:pokroił} un limone. | Tito się zaśmiał, ale potem pokroił cytrynę.
La zuppa è diventata [leggera/leggero/leggeri] e allegra. | Zupa stała się lekka i wesoła.
? Che cosa manca nella zuppa? | Czego brakuje w zupie? | Il limone. | Il pane. | L’aglio.
? Chi dà il consiglio? | Kto daje radę? | Livia. | L’imperatore. | Un soldato.
# Il silenzio | Cisza
L’imperatore ha preso il {cucchiaio:łyżka}. | Cesarz wziął łyżkę.
Nella sala nessuno [parlava/pioveva/costava]. | W sali nikt nie rozmawiał.
Ha mangiato un po’, poi ancora, poi tutto. | Zjadł trochę, potem jeszcze, potem wszystko.
«Chi ha {cucinato:ugotował} questa zuppa?» | „Kto ugotował tę zupę?”
Tito ha pensato: posso dire la verità o una [bugia/chiave/sedia]. | Tito pomyślał: mogę powiedzieć prawdę albo kłamstwo.
«Io ho cucinato, ma l’idea è di Livia», ha detto. | „Ja gotowałem, ale pomysł jest Livii”, powiedział.
L’imperatore ha {smesso:przestał} di mangiare. | Cesarz przestał jeść.
? Quanto ha mangiato l’imperatore? | Ile zjadł cesarz? | Tutto. | Niente. | Solo il pane.
? Che cosa dice Tito? | Co mówi Tito? | La verità. | Una bugia. | Niente.
# La sesta cuoca | Szósta kucharka
«Una ragazza che lava i piatti?» ha [chiesto/venuto/dormito] l’imperatore. | „Dziewczyna, która myje naczynia?”, zapytał cesarz.
«Assaggio tutto quello che resta nei piatti», ha detto Livia. | „Próbuję wszystkiego, co zostaje na talerzach”, powiedziała Livia.
«Così {conosco:znam} i tuoi gusti meglio di te.» | „Dlatego znam twoje gusty lepiej niż ty”.
L’imperatore ha riso per la prima [volta/porta/ora] in un anno. | Cesarz zaśmiał się pierwszy raz od roku.
Da quel giorno Livia e Tito hanno cucinato insieme. | Od tamtego dnia Livia i Tito gotowali razem.
E i piatti? Li ha lavati un {generale:generał}. | A naczynia? Zmywał je pewien generał.
Era più [bravo/brava/bravi] con i piatti che con la spada. | Lepiej szły mu naczynia niż miecz.
? Perché Livia conosce i gusti dell’imperatore? | Skąd Livia zna gusty cesarza? | Assaggia quello che resta. | Legge i libri. | È sua figlia.
? Chi lava i piatti alla fine? | Kto na końcu zmywa? | Un generale. | Tito. | Nessuno.
@ vulcano | Il bambino e il vulcano | Chłopiec i wulkan | napoli | B1 | #a33d1f | Dawne lata pod Wezuwiuszem. Czas imperfetto: jak było kiedyś.
# Quando ero piccolo | Kiedy byłem mały
Quando ero piccolo, [abitavo/abito/abiterò] vicino al vulcano. | Kiedy byłem mały, mieszkałem koło wulkanu.
Ogni sera lo guardavo dalla finestra. | Co wieczór patrzyłem na niego przez okno.
Mio {nonno:dziadek} diceva: «Il vulcano dorme, parla piano». | Mój dziadek mówił: „Wulkan śpi, mów cicho”.
Io gli [credevo/bevevo/vendevo], e camminavo in punta di piedi. | Wierzyłem mu i chodziłem na palcach.
Gli altri bambini {ridevano:śmiali się} di me. | Inne dzieci śmiały się ze mnie.
Io però gli portavo dei regali: un sasso, un [fiore/treno/letto], una mela. | Ja jednak nosiłem mu prezenty: kamień, kwiat, jabłko.
La mattina dopo i regali non c’erano {più:już, więcej}. | Następnego ranka prezentów już nie było.
? Dove abitava il bambino? | Gdzie mieszkał chłopiec? | Vicino al vulcano. | In città. | Su un’isola.
? Che cosa portava al vulcano? | Co nosił wulkanowi? | Dei regali. | Dei libri. | Il pane.
# Il fumo | Dym
Un giorno dal vulcano [usciva/entrava/dormiva] un fumo grigio. | Pewnego dnia z wulkanu wydobywał się szary dym.
Tutti avevano paura e chiudevano le finestre. | Wszyscy się bali i zamykali okna.
Mia madre metteva i vestiti in una {valigia:walizka}. | Mama wkładała ubrania do walizki.
Mio nonno invece [beveva/scriveva/correva] il caffè, tranquillo. | Dziadek za to spokojnie pił kawę.
«Non è {arrabbiato:zły, rozgniewany}», diceva, «ha solo freddo.» | „Nie jest zły”, mówił, „tylko mu zimno”.
Allora io ho preso la mia [coperta/campana/barca] rossa. | Wtedy wziąłem swój czerwony koc.
E sono uscito di casa da solo. | I sam wyszedłem z domu.
? Che cosa faceva la madre? | Co robiła mama? | Preparava la valigia. | Beveva il caffè. | Dormiva.
? Perché il vulcano fuma, secondo il nonno? | Dlaczego według dziadka wulkan dymi? | Perché ha freddo. | Perché ha fame. | Perché è arrabbiato.
# La salita | Wspinaczka
La strada era lunga e il {cielo:niebo} era giallo. | Droga była długa, a niebo żółte.
Mentre salivo, [sentivo/mangiavo/compravo] un rumore sotto i piedi. | Gdy wchodziłem, czułem pod stopami hałas.
Sembrava il respiro di un {gigante:olbrzym}. | Przypominał oddech olbrzyma.
Sopra una pietra c’erano tutti i miei regali. | Na kamieniu leżały wszystkie moje prezenty.
Il fiore era secco, ma [nessuno/nessuna/niente] lo aveva toccato. | Kwiat był suchy, ale nikt go nie dotknął.
Vicino ai regali c’era una {volpe:lis} con gli occhi d’oro. | Obok prezentów siedział lis o złotych oczach.
Mi guardava come se mi [conoscesse/conosci/conosco]. | Patrzył na mnie, jakby mnie znał.
? Che cosa c’era sopra la pietra? | Co było na kamieniu? | I regali. | Una coperta. | La valigia.
? Che animale ha visto il bambino? | Jakie zwierzę zobaczył chłopiec? | Una volpe. | Un lupo. | Un gatto.
# La coperta rossa | Czerwony koc
Ho messo la coperta sulla pietra e ho [aspettato/piovuto/pagato]. | Położyłem koc na kamieniu i czekałem.
La volpe ci è salita sopra e ha chiuso gli occhi. | Lis wszedł na niego i zamknął oczy.
Piano piano il fumo è diventato {sottile:cienki}. | Powoli dym zrobił się cienki.
Quando sono tornato, mio nonno mi aspettava alla [porta/pasta/festa]. | Kiedy wróciłem, dziadek czekał na mnie przy drzwiach.
«Dorme?» mi ha chiesto. «Dorme», ho risposto. | „Śpi?”, zapytał. „Śpi”, odpowiedziałem.
Oggi sono vecchio e il nonno sono io. | Dziś jestem stary i to ja jestem dziadkiem.
E quando passo sotto il vulcano, [parlo/parli/parlano] ancora piano. | A kiedy przechodzę pod wulkanem, wciąż mówię cicho.
? Chi è salito sulla coperta? | Kto wszedł na koc? | La volpe. | Il nonno. | Un bambino.
? Che cosa fa oggi il narratore vicino al vulcano? | Co dziś robi narrator koło wulkanu? | Parla piano. | Canta. | Corre.
@ olivo | La casa di pietra | Kamienny dom | alberobello | B1 | #51662c | Dwoje ludzi, stary dom i plany. Czas przyszły i vorrei.
# L’annuncio | Ogłoszenie
Un giorno Elena ha letto un {annuncio:ogłoszenie} sul giornale. | Pewnego dnia Elena przeczytała ogłoszenie w gazecie.
«Vendo casa di pietra. Prezzo: un [euro/anno/ora].» | „Sprzedam kamienny dom. Cena: jedno euro”.
«È uno {scherzo:żart}», ha detto suo marito Bruno. | „To żart”, powiedział jej mąż Bruno.
«Forse, ma domani [andremo/andavamo/andati] a vederla.» | „Może, ale jutro pojedziemy go zobaczyć”.
La casa aveva un tetto rotto e una porta senza {serratura:zamek w drzwiach}. | Dom miał dziurawy dach i drzwi bez zamka.
In mezzo al cortile c’era un ulivo enorme. | Na środku podwórza rosło ogromne drzewo oliwne.
Elena ha detto [subito/domani/mai]: «La prendiamo». | Elena od razu powiedziała: „Bierzemy go”.
? Quanto costa la casa? | Ile kosztuje dom? | Un euro. | Mille euro. | Cento euro.
? Com’è il tetto? | Jaki jest dach? | È rotto. | È nuovo. | È rosso.
# I progetti | Plany
«Qui [metteremo/mettevamo/messo] un tavolo lungo», diceva Elena. | „Tu postawimy długi stół”, mówiła Elena.
«E là dormiranno i nostri amici.» | „A tam będą spać nasi przyjaciele”.
Bruno contava i {soldi:pieniądze} e non parlava. | Bruno liczył pieniądze i milczał.
«Chi [riparerà/mangerà/berrà] il tetto?» ha chiesto. | „Kto naprawi dach?”, zapytał.
«Lo faremo noi, un sasso alla volta.» | „My to zrobimy, kamień po kamieniu”.
«Non siamo {muratori:murarze}», ha detto lui. | „Nie jesteśmy murarzami”, powiedział.
«Tra un anno lo [saremo/siamo/eravamo].» | „Za rok nimi będziemy”.
? Che cosa conta Bruno? | Co liczy Bruno? | I soldi. | Gli ulivi. | I giorni.
? Chi riparerà il tetto? | Kto naprawi dach? | Elena e Bruno. | Gli amici. | Nessuno.
# Sotto l’ulivo | Pod oliwką
Per togliere una {radice:korzeń}, Bruno ha scavato vicino all’ulivo. | Żeby usunąć korzeń, Bruno kopał koło oliwki.
La [pala/pelle/palla] ha toccato qualcosa di duro. | Łopata uderzyła o coś twardego.
Era una {scatola:pudełko} di ferro, piccola e pesante. | Było to żelazne pudełko, małe i ciężkie.
«Se è oro, [compreremo/compravamo/comprato] un tetto nuovo!» | „Jeśli to złoto, kupimy nowy dach!”
Dentro non c’era oro: c’erano {semi:nasiona} e un biglietto. | W środku nie było złota: były nasiona i kartka.
«Chi trova questi semi avrà sempre [ombra/ombrello/uomo] e pane.» | „Kto znajdzie te nasiona, zawsze będzie miał cień i chleb”.
Bruno ha guardato l’albero e per la prima volta ha sorriso. | Bruno spojrzał na drzewo i po raz pierwszy się uśmiechnął.
? Che cosa c’era nella scatola? | Co było w pudełku? | Dei semi e un biglietto. | Dell’oro. | Una chiave.
? Dov’era la scatola? | Gdzie było pudełko? | Vicino all’ulivo. | Sul tetto. | In cucina.
# Un anno dopo | Rok później
Adesso il tetto è finito e non [entra/entrano/entro] più acqua. | Teraz dach jest gotowy i nie wpada już woda.
Nel cortile crescono venti ulivi piccoli. | Na podwórzu rośnie dwadzieścia małych oliwek.
Bruno li {bagna:podlewa} ogni sera e parla con loro. | Bruno co wieczór je podlewa i z nimi rozmawia.
«Quando saranno grandi, noi saremo [vecchi/vecchia/vecchie].» | „Kiedy będą duże, my będziemy starzy”.
«Allora qualcuno mangerà il nostro olio», risponde Elena. | „Wtedy ktoś będzie jadł naszą oliwę”, odpowiada Elena.
Lei scrive un biglietto e lo mette nella scatola. | Pisze kartkę i wkłada ją do pudełka.
Poi la mettono di nuovo sotto {terra:ziemia}, [vicino/vicina/vicini] all’albero più vecchio. | Potem znów chowają je pod ziemię, blisko najstarszego drzewa.
? Quanti ulivi piccoli ci sono? | Ile jest małych oliwek? | Venti. | Due. | Cento.
? Che cosa mette Elena nella scatola? | Co Elena wkłada do pudełka? | Un biglietto. | I soldi. | Una chiave.
@ teatro | L’ultima marionetta | Ostatnia lalka | taormina | B1 | #5a2a63 | Lalkarz, jego uczennica i rycerz, który chce odejść. Życzenia i przypuszczenia.
# Il vecchio teatro | Stary teatr
Don Turi aveva un piccolo [teatro/sale/raffreddore] di marionette. | Don Turi miał mały teatr lalek.
Una volta la gente {faceva la fila:stała w kolejce} per entrare. | Dawniej ludzie stali w kolejce, żeby wejść.
Ora venivano solo tre bambini e un cane. | Teraz przychodziło tylko troje dzieci i pies.
«Penso che sia ora di [chiudere/bere/nuotare]», disse una sera. | „Myślę, że czas zamykać”, powiedział pewnego wieczoru.
Sua {nipote:wnuczka} Agata non era d’accordo. | Jego wnuczka Agata się nie zgadzała.
«Se tu mi insegnassi, potrei [aiutarti/aiutarmi/aiutarci].» | „Gdybyś mnie nauczył, mogłabym ci pomóc”.
Don Turi le diede una marionetta: un cavaliere senza {spada:miecz}. | Don Turi dał jej lalkę: rycerza bez miecza.
? Quante persone vengono a teatro? | Ile osób przychodzi do teatru? | Tre bambini. | Cento persone. | Nessuno.
? Che cosa manca al cavaliere? | Czego brakuje rycerzowi? | La spada. | La testa. | Il cavallo.
# I fili | Sznurki
Le mani di Agata erano lente e i {fili:nitki, sznurki} si rompevano. | Dłonie Agaty były wolne, a sznurki się rwały.
«Non devi [tirare/dormire/pagare]», diceva il nonno, «devi ascoltare.» | „Nie masz ciągnąć”, mówił dziadek, „masz słuchać”.
Una notte il cavaliere ha {mosso:poruszył} la mano da solo. | Pewnej nocy rycerz sam poruszył ręką.
«Vorrei vedere il mare», ha detto con una voce di legno. | „Chciałbym zobaczyć morze”, powiedział drewnianym głosem.
«Sono cento anni che [combatto/combatte/combattere] lo stesso drago.» | „Od stu lat walczę z tym samym smokiem”.
Agata non ha avuto {paura:strach}: ha preso il cavaliere sotto il braccio. | Agata się nie przestraszyła: wzięła rycerza pod pachę.
Sono usciti [insieme/ieri/invece] dalla porta di dietro. | Razem wyszli tylnymi drzwiami.
? Che cosa vuole il cavaliere? | Czego chce rycerz? | Vedere il mare. | Una spada nuova. | Dormire.
? Da quanto tempo combatte? | Od jak dawna walczy? | Da cento anni. | Da ieri. | Da un mese.
# Davanti al mare | Nad morzem
La luna era alta e la spiaggia era [vuota/vuoti/vuoto]. | Księżyc był wysoko, a plaża pusta.
Il cavaliere guardava le {onde:fale} in silenzio. | Rycerz w ciszy patrzył na fale.
«Se avessi un cuore, adesso [batterebbe/batteva/batte] forte.» | „Gdybym miał serce, teraz biłoby mocno”.
«Forse ce l’hai», ha risposto Agata. | „Może je masz”, odpowiedziała Agata.
«Allora vorrei un’altra storia, senza draghi.» | „W takim razie chciałbym innej historii, bez smoków”.
«Quale?» «Quella di un cavaliere che ha [paura/fretta/fame] dell’acqua.» | „Jakiej?” „O rycerzu, który boi się wody”.
Agata ha preso un {quaderno:zeszyt} e ha cominciato a scrivere. | Agata wzięła zeszyt i zaczęła pisać.
? Che cosa guarda il cavaliere? | Na co patrzy rycerz? | Le onde. | Le montagne. | Il teatro.
? Che cosa comincia a fare Agata? | Co zaczyna robić Agata? | Scrive. | Nuota. | Piange.
# La storia nuova | Nowa historia
Prima dello spettacolo Agata ha appeso un {cartello:tablica, szyld} in piazza. | Przed przedstawieniem Agata powiesiła na placu tablicę.
«Stasera il cavaliere non [combatte/combatto/combattono].» | „Dziś rycerz nie walczy”.
La gente era {curiosa:ciekawa} e il teatro si è riempito. | Ludzie byli ciekawi i teatr się zapełnił.
Quando il cavaliere ha messo un piede nell’acqua, tutti hanno [riso/costato/nevicato]. | Kiedy rycerz włożył stopę do wody, wszyscy się zaśmiali.
Quando ha trovato il coraggio, qualcuno ha pianto. | Kiedy znalazł odwagę, ktoś się rozpłakał.
Don Turi era nell’ultima fila, vicino al cane. | Don Turi siedział w ostatnim rzędzie, obok psa.
«Spero che non [finisca/finisce/finiva] mai», ha detto piano. | „Mam nadzieję, że to się nigdy nie skończy”, powiedział cicho.
? Dove ha messo il cartello Agata? | Gdzie Agata powiesiła tablicę? | In piazza. | Sulla spiaggia. | In chiesa.
? Dov’era Don Turi? | Gdzie był Don Turi? | Nell’ultima fila. | Sul palco. | A casa.
`;
const B=[];let b,r;
for(const l of TXT.trim().split('\n')){const p=s=>s.split(' | ').map(x=>x.trim());
  if(l[0]==='@'){const[id,it,pl,t,poz,kol,op]=p(l.slice(2));B.push(b={id,it,pl,t,poz,kol,op,r:[]})}
  else if(l[0]==='#'){const[it,pl]=p(l.slice(2));b.r.push(r={it,pl,z:[],q:[],sl:[]})}
  else if(l[0]==='?'){const[it,pl,good,...zle]=p(l.slice(2));r.q.push({it,pl,good,zle})}
  else{const[raw,pl]=p(l),cz=[];let i=0;
    for(const m of raw.matchAll(/\[([^\]]+)\]|\{([^}:]+):([^}]+)\}/g)){if(m.index>i)cz.push({t:raw.slice(i,m.index)});if(m[1]){const o=m[1].split('/');cz.push({g:o[0],o})}else{cz.push({t:m[2],pl:m[3]});r.sl.push({it:m[2],pl:m[3]})}i=m.index+m[0].length}
    if(i<raw.length)cz.push({t:raw.slice(i)});r.z.push({cz,pl,it:cz.map(c=>c.g||c.t).join('')})}}
// Opowieści czyta się po dwa rozdziały naraz, żeby każdy tekst miał kilkanaście zdań
for(const b of B){const t=[];for(let i=0;i<b.r.length;i+=2){const l=b.r.slice(i,i+2);t.push({it:l.map(r=>r.it).join(' / '),pl:l.map(r=>r.pl).join(' / '),r:l,z:l.flatMap(r=>r.z),q:l.flatMap(r=>r.q),sl:l.flatMap(r=>r.sl)})}b.t2=t}
window.KSIAZKI=B;
}
