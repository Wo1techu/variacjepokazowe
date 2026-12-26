'use strict';
// Odgrywanie rozmów: krótkie scenki z życia, w których gracz ma cel i sam wybiera albo pisze kwestie.
// W nawiasach {on/ona}. Format: @id|osoba|miejsce|tytuł|cel; N = kwestia rozmówcy; G = pasująca kwestia gracza|po polsku|reakcja|po polsku; Z = zdanie poprawne, ale nie na miejscu|po polsku|dlaczego nie teraz
{
const TXT=`
@stalla|berto|stalla|Koń na jeden dzień|Wypożycz konia w stajni i dowiedz się, ile to kosztuje.
N Buongiorno! Benvenut{o/a} alla stalla. Che cosa desidera?|Dzień dobry! Witamy w stajni. Czego sobie {pan/pani} życzy?
G Buongiorno! Vorrei un cavallo per oggi.|Dzień dobry! Chcę konia na dzisiaj.|Per oggi? Va bene. Ho due cavalli liberi.|Na dzisiaj? Dobrze. Mam dwa wolne konie.
G Buongiorno! Quanto costa un cavallo per un giorno?|Dzień dobry! Ile kosztuje koń na jeden dzień?|Dipende dal cavallo. Adesso Le spiego.|To zależy od konia. Zaraz wyjaśnię.
Z Buongiorno! Vorrei una camera doppia.|Dzień dobry! Chcę pokój dwuosobowy.|To zdanie na nocleg, a tu śpią konie.
N La nera è veloce, il bianco è tranquillo. Quale preferisce?|Czarna jest szybka, biały jest spokojny. Którego {pan/pani} woli?
G Preferisco il bianco. Non sono espert{o/a} di cavalli.|Wolę białego. Nie znam się na koniach.|Ottima scelta! Si chiama Neve ed è molto buono.|Świetny wybór! Nazywa się Śnieg i jest bardzo dobry.
G Prendo la nera. Ho fretta!|Biorę czarną. Spieszy mi się!|Allora tenga bene le redini! Si chiama Notte.|Więc proszę mocno trzymać lejce! Nazywa się Noc.
Z Lo prendo con il latte, grazie.|Wezmę z mlekiem, dziękuję.|Tak zamawia się kawę, a nie wybiera konia.
N Sono quindici monete. Fino a dove va?|To piętnaście monet. Dokąd {pan/pani} jedzie?
G Vado al villaggio dopo il bosco.|Jadę do wioski za lasem.|Bene. Segua la strada e stia attent{o/a} al ghiaccio.|Dobrze. Proszę trzymać się drogi i uważać na lód.
G Quindici monete? È un po’ caro.|Piętnaście monet? To trochę drogo.|E va bene, dodici. Ma mi porti una carota per lui!|No dobrze, dwanaście. Ale proszę mu przynieść marchewkę!
Z Sono le quindici e trenta.|Jest piętnasta trzydzieści.|To godzina, a pytanie było o drogę i cenę.
N Che cosa deve ricordare? Il cavallo mangia e beve a mezzogiorno.|O czym trzeba pamiętać? Koń je i pije w południe.
G Certo. Che cosa mangia?|Oczywiście. Co on je?|Fieno e, se è bravo, una mela.|Siano i, jeśli jest grzeczny, jabłko.
G D’accordo. Dove trovo l’acqua?|Zgoda. Gdzie znajdę wodę?|Alla fontana, prima del ponte. Non può sbagliare.|Przy fontannie, przed mostem. Nie sposób się pomylić.
Z No, grazie, sono a dieta.|Nie, dziękuję, jestem na diecie.|Mowa o jedzeniu konia, a nie o Twoim.
N Perfetto. Quando torna?|Doskonale. Kiedy {pan/pani} wraca?
G Torno stasera, prima delle otto.|Wracam wieczorem, przed ósmą.|Benissimo. La stalla chiude alle otto. Buon viaggio!|Świetnie. Stajnia zamyka się o ósmej. Szczęśliwej podróży!
G Torno domani mattina, va bene?|Wracam jutro rano, dobrze?|Allora sono due giorni. Va bene, ci fidiamo. Buon viaggio!|To już dwa dni. Dobrze, ufamy {panu/pani}. Szczęśliwej podróży!
Z Sono tornat{o/a} da Roma ieri.|Wczoraj był powrót z Rzymu.|Pytanie dotyczy przyszłości: quando torna?

@cura|berto|stalla|Chory koń|Pomóż stajennemu: opisz, co dolega koniowi.
N Mi aiuti, per favore! Il cavallo non mangia da ieri.|Proszę mi pomóc! Koń nie je od wczoraj.
G Poverino! Che cosa ha?|Biedactwo! Co mu jest?|Non lo so. Guardi, tiene la testa bassa.|Nie wiem. Proszę spojrzeć, trzyma głowę nisko.
G Mi dispiace. Beve almeno un po’ d’acqua?|Przykro mi. Pije chociaż trochę wody?|Un po’ sì, ma il fieno non lo tocca.|Trochę tak, ale siana nie rusza.
Z Buon appetito!|Smacznego!|Koń nic nie je, więc to nie pora na życzenie smacznego.
N Secondo Lei, che cosa gli fa male?|{Pana/Pani} zdaniem, co go boli?
G Forse gli fa male la pancia.|Może boli go brzuch.|È possibile. Ha mangiato troppe mele.|Możliwe. Zjadł za dużo jabłek.
G Forse gli fa male una zampa.|Może boli go noga.|Vediamo... Ha ragione! C’è un chiodo.|Zobaczmy... Ma {pan/pani} rację! Tu jest gwóźdź.
Z Mi fanno male le scarpe.|Bolą mnie buty.|Pytanie jest o konia: che cosa gli fa male?
N E adesso che cosa facciamo?|I co teraz zrobimy?
G Chiamiamo la guaritrice!|Zawołajmy zielarkę!|Buona idea. Abita vicino alla cappella.|Dobry pomysł. Mieszka koło kaplicy.
G Bisogna dargli acqua calda e una coperta.|Trzeba mu dać ciepłej wody i koc.|Sì, prendo subito la coperta rossa.|Tak, zaraz wezmę czerwony koc.
Z Andiamo a ballare!|Chodźmy tańczyć!|Najpierw trzeba pomóc koniowi.
N Guardi! Adesso sta meglio e mangia una carota.|Proszę spojrzeć! Teraz ma się lepiej i je marchewkę.
G Che bello! Sono content{o/a} per lui.|Jak pięknie! Cieszę się ze względu na niego.|Anch’io! Lei è un vero amico dei cavalli.|Ja też! Z {pana/pani} prawdziwy przyjaciel koni.
G Meno male! Deve riposare ancora un po’.|Całe szczęście! Musi jeszcze trochę odpocząć.|Certo. Stanotte dormo qui con lui.|Oczywiście. Dziś w nocy śpię tu z nim.
Z Che peccato!|Jaka szkoda!|Koń zdrowieje, więc to dobra wiadomość.

@osteria|locandiera|osteria|Kolacja w karczmie|Zamów coś do jedzenia i picia, a potem poproś o rachunek.
N Buonasera! Un tavolo per quante persone?|Dobry wieczór! Stolik dla ilu osób?
G Buonasera! Solo per me, grazie.|Dobry wieczór! Tylko dla mnie, dziękuję.|Prego, si sieda vicino al camino. È il posto più caldo.|Proszę usiąść przy kominku. To najcieplejsze miejsce.
G Per due. Aspetto un’amica.|Dla dwóch. Czekam na przyjaciółkę.|Che bello! Allora Le do il tavolo con la candela.|Jak miło! To dam stolik ze świecą.
Z Due biglietti, per favore.|Dwa bilety, proszę.|Bilety kupisz w teatrze albo na kolejce.
N Che cosa prende da mangiare?|Co podać do jedzenia?
G Per me la zuppa del giorno, per favore.|Dla mnie zupę dnia, proszę.|Oggi è zuppa di funghi. Le piacerà!|Dziś jest zupa grzybowa. Będzie smakować!
G Che cosa mi consiglia?|Co mi pani poleca?|Il formaggio fuso con le patate. È la specialità della casa.|Topiony ser z ziemniakami. To specjalność domu.
Z Mangio sempre alle sette.|Zawsze jem o siódmej.|Pytanie jest o to, co zamawiasz, a nie o której jesz.
N E da bere?|A do picia?
G Mezzo litro di vino rosso, per favore.|Pół litra czerwonego wina, proszę.|Subito. Viene dalle colline di mio fratello.|Już podaję. Pochodzi ze wzgórz mojego brata.
G Solo acqua, grazie.|Tylko wodę, dziękuję.|Naturale o frizzante? Scherzo, qui c’è solo quella della fontana!|Gazowaną czy niegazowaną? Żartuję, tu jest tylko ta z fontanny!
Z Bevo il pane.|Piję chleb.|Chleb się je: mangio il pane.
N Allora, com’è? Le piace?|No i jak? Smakuje?
G È buonissimo! Complimenti alla cuoca.|Jest pyszne! Gratulacje dla kucharki.|Grazie! La cuoca sono io.|Dziękuję! Kucharką jestem ja.
G È buono, ma manca un po’ di sale.|Dobre, ale brakuje trochę soli.|Ecco il sale. Mio marito dice sempre la stessa cosa!|Oto sól. Mój mąż zawsze mówi to samo!
Z Mi piacciono i cavalli.|Lubię konie.|Pani pyta, czy smakuje Ci danie.
N Desidera altro? Un dolce, un caffè?|Coś jeszcze? Deser, kawa?
G No, grazie. Il conto, per favore.|Nie, dziękuję. Poproszę rachunek.|Sono otto monete. Grazie e torni presto!|Osiem monet. Dziękuję i proszę wracać niedługo!
G Un pezzo di torta e poi il conto, per favore.|Kawałek ciasta, a potem rachunek, proszę.|Torta di mele! In tutto sono dieci monete. Buona serata!|Szarlotka! Razem dziesięć monet. Miłego wieczoru!
Z No, il conto è chiuso ieri.|Nie, rachunek jest zamknięty wczoraj.|To zdanie nic tu nie znaczy. O rachunek prosi się: il conto, per favore.

@conto|locandiera|osteria|Pomyłka w rachunku|Na rachunku jest coś, czego nie było na stole. Wyjaśnij to grzecznie.
N Ecco il conto. Sono venti monete.|Oto rachunek. Dwadzieścia monet.
G Scusi, forse c’è un errore.|Przepraszam, chyba jest pomyłka.|Un errore? Vediamo insieme.|Pomyłka? Zobaczmy razem.
G Venti? Posso vedere il conto, per favore?|Dwadzieścia? Czy mogę zobaczyć rachunek?|Certo, eccolo. Legga pure con calma.|Oczywiście, proszę. Można czytać spokojnie.
Z Grazie, sono in ritardo di venti minuti.|Dziękuję, jestem spóźnion{y/a} o dwadzieścia minut.|Tu chodzi o monety, a nie o minuty.
N Zuppa, pane, vino e pesce. È giusto?|Zupa, chleb, wino i ryba. Zgadza się?
G No, non ho preso il pesce.|Nie, nie było u mnie ryby.|Niente pesce? Allora l’ha mangiato il signore laggiù.|Bez ryby? To zjadł ją tamten pan.
G La zuppa sì, ma il pesce no.|Zupa tak, ale ryba nie.|Ha ragione, il pesce era per un altro tavolo.|Ma {pan/pani} rację, ryba była do innego stolika.
Z Sì, vado a pescare domani.|Tak, jutro idę na ryby.|Pytanie dotyczy tego, co zjedzone dziś.
N Mi scusi tanto! Che figura!|Bardzo przepraszam! Co za wstyd!
G Non si preoccupi, può succedere.|Proszę się nie martwić, to się zdarza.|Lei è molto gentile. Il vino lo offro io.|To bardzo uprzejme. Wino ja stawiam.
G Va bene così, nessun problema.|Już dobrze, nie ma problemu.|Grazie. Allora sono solo dodici monete.|Dziękuję. W takim razie tylko dwanaście monet.
Z Che bella figura!|Jak wspaniale to wypadło!|Che figura! to wstyd, a bella figura to pochwała.
N Ecco il resto. Ci vediamo domani?|Oto reszta. Widzimy się jutro?
G Certo! La zuppa era ottima.|Oczywiście! Zupa była wyśmienita.|Domani faccio i ravioli. L’aspetto!|Jutro robię pierożki. Czekam!
G Volentieri. Tenga pure il resto!|Z przyjemnością. Proszę zatrzymać resztę!|Grazie mille! Lei porta fortuna.|Wielkie dzięki! Pan/pani przynosi szczęście.
Z Ci siamo visti domani.|Widzieliśmy się jutro.|Domani to przyszłość, a czas przeszły tu nie pasuje.

@forno|fornaio|forno|Zakupy w piekarni|Kup chleb i coś słodkiego. Zapytaj, co jest świeże.
N Buongiorno! Il pane è appena uscito dal forno. Quanto ne vuole?|Dzień dobry! Chleb właśnie wyszedł z pieca. Ile podać?
G Un chilo, per favore.|Kilogram, proszę.|Un chilo giusto. Senta che profumo!|Równo kilogram. Proszę poczuć, jak pachnie!
G Ne prendo mezzo, grazie.|Wezmę pół, dziękuję.|Ecco qui. Attenzione, scotta ancora!|Proszę. Uwaga, jeszcze parzy!
Z Ne ho trentadue.|Mam trzydzieści dwa.|Tak powiesz o wieku: quanti anni ha?
N Lo vuole bianco o integrale?|Biały czy razowy?
G Integrale, per favore. È più sano.|Razowy, proszę. Jest zdrowszy.|Brav{o/a}! Dura anche di più.|Brawo! Dłużej też wytrzymuje.
G Bianco, ma ben cotto.|Biały, ale dobrze wypieczony.|Con la crosta dura, come piace a me.|Z twardą skórką, tak jak lubię.
Z La camicia bianca, grazie.|Białą koszulę, dziękuję.|To zdanie do krawcowej.
N Altro? Oggi ci sono i biscotti alle mandorle.|Coś jeszcze? Dziś są ciastka migdałowe.
G Sì, mi dia quattro biscotti.|Tak, poproszę cztery ciastka.|Quattro per Lei e uno in regalo.|Cztery dla {pana/pani} i jedno w prezencie.
G C’è qualcosa senza mandorle?|Czy jest coś bez migdałów?|Certo, la torta di mele. L’ha fatta mia nonna.|Oczywiście, szarlotka. Upiekła ją moja babcia.
Z No, non parlo francese.|Nie, nie mówię po francusku.|Piekarz pyta o zakupy, a nie o języki.
N Fanno sei monete.|To będzie sześć monet.
G Ecco a Lei. Mi dà un sacchetto?|Proszę bardzo. Da mi pan torebkę?|Eccolo. Arrivederci e buona giornata!|Oto ona. Do widzenia i miłego dnia!
G Ho solo una moneta da dieci. Va bene?|Mam tylko monetę dziesiątkę. Może być?|Nessun problema, ecco quattro di resto.|Żaden problem, oto cztery monety reszty.
Z Fa sei gradi.|Jest sześć stopni.|Tak mówi się o pogodzie.

@fabbro|fabbro|bottega|Naprawa miecza|Oddaj miecz do naprawy i ustal termin.
N Salve! Che cosa è successo alla Sua spada?|Witam! Co się stało z {pana/pani} mieczem?
G Si è rotta durante un combattimento.|Złamał się podczas walki.|Contro uno scheletro? Hanno le ossa dure!|Z kościotrupem? Mają twarde kości!
G Non taglia più bene.|Już nie tnie dobrze.|Vedo. Bisogna affilarla.|Widzę. Trzeba go naostrzyć.
Z È successo un anno di vacanza.|Zdarzył się rok wakacji.|To zdanie nie ma sensu. Powiedz, co się stało z mieczem.
N Posso ripararla, ma ci vuole tempo.|Mogę go naprawić, ale to wymaga czasu.
G Quanto tempo ci vuole?|Ile to potrwa?|Due giorni, se il fuoco è buono.|Dwa dni, jeśli ogień będzie dobry.
G Ne ho bisogno per domani.|Potrzebuję go na jutro.|Domani? Allora lavoro anche stanotte.|Na jutro? To popracuję też w nocy.
Z Che tempo fa domani?|Jaka jutro pogoda?|Tempo to i czas, i pogoda. Tu chodzi o czas: quanto tempo ci vuole?
N La vuole più leggera o più robusta?|Ma być lżejszy czy mocniejszy?
G Più leggera, per favore. Devo camminare molto.|Lżejszy, proszę. Dużo chodzę.|Giusto. Una spada pesante stanca il braccio.|Słusznie. Ciężki miecz męczy ramię.
G Più robusta. Mi aspetta un drago!|Mocniejszy. Czeka na mnie smok!|Un drago? Allora uso il ferro migliore.|Smok? To użyję najlepszego żelaza.
Z Più dolce, per favore.|Słodszy, proszę.|Słodka jest kawa albo ciasto.
N Sono venti monete, metà subito.|Dwadzieścia monet, połowa od razu.
G Va bene, ecco dieci monete.|Dobrze, oto dziesięć monet.|Grazie. Venga domani dopo pranzo.|Dziękuję. Proszę przyjść jutro po obiedzie.
G Può farmi uno sconto?|Czy może pan zrobić zniżkę?|Per un Custode? Diciotto, ma non lo dica a nessuno.|Dla Strażnika? Osiemnaście, ale proszę nikomu nie mówić.
Z La metà della notte.|Połowa nocy.|Chodzi o połowę zapłaty.

@libro|mercante|biblioteca|Książka do wypożyczenia|Znajdź książkę, zapytaj o temat i ustal, kiedy ją oddasz.
N Silenzio, per favore... Ah, è Lei! Cerca un libro?|Cisza, proszę... Ach, to {pan/pani}! Szuka {pan/pani} książki?
G Sì, cerco un libro sulla storia della città.|Tak, szukam książki o historii miasta.|Terzo scaffale, in alto. È pieno di polvere.|Trzecia półka, na górze. Pełno na niej kurzu.
G Sì, qualcosa di facile. Studio l’italiano.|Tak, czegoś łatwego. Uczę się włoskiego.|Allora prenda le favole. Frasi brevi e belle parole.|To proszę wziąć baśnie. Krótkie zdania i piękne słowa.
Z Sì, cerco la stazione.|Tak, szukam stacji.|O stację zapytasz na ulicy.
N Le piacciono le storie d’amore o le avventure?|Woli {pan/pani} historie miłosne czy przygodowe?
G Mi piacciono le avventure.|Lubię przygodowe.|Anche a me! Pirati, draghi, tesori...|Ja też! Piraci, smoki, skarby...
G Preferisco le storie d’amore.|Wolę historie miłosne.|Allora questo libro La farà piangere.|To ta książka doprowadzi {pana/panią} do łez.
Z Mi piace la pizza.|Lubię pizzę.|Pytanie jest o książki.
N Può tenerlo due settimane. È d’accordo?|Można ją zatrzymać dwa tygodnie. Zgoda?
G Sì, lo riporto fra due settimane.|Tak, oddam ją za dwa tygodnie.|Perfetto. Mi scriva qui il Suo nome.|Doskonale. Proszę wpisać tu swoje nazwisko.
G Leggo piano. Posso tenerlo un mese?|Czytam powoli. Czy mogę ją zatrzymać miesiąc?|Un mese? Va bene, ma lontano dalla zuppa!|Miesiąc? Dobrze, ale z dala od zupy!
Z L’ho letto fra due settimane.|Książka przeczytana za dwa tygodnie.|Fra due settimane to przyszłość: lo leggo fra due settimane.
N Di solito dove legge?|Gdzie zwykle {pan/pani} czyta?
G Leggo a letto, prima di dormire.|Czytam w łóżku, przed snem.|Attenzione alla candela, allora!|W takim razie proszę uważać na świecę!
G Leggo in viaggio, vicino al fuoco.|Czytam w podróży, przy ognisku.|Che vita romantica! Buona lettura.|Co za romantyczne życie! Miłej lektury.
Z Leggo gli spaghetti.|Czytam spaghetti.|Spaghetti się je: mangio gli spaghetti.

@camera|contadina|casa|Nocleg u gospodyni|Poproś o pokój na noc i zapytaj o śniadanie.
N Chi è? È tardi e fuori nevica!|Kto tam? Jest późno, a na dworze pada śnieg!
G Buonasera, cerco una camera per la notte.|Dobry wieczór, szukam pokoju na noc.|Entri, entri! Non resti al freddo.|Proszę wejść! Proszę nie stać na zimnie.
G Mi scusi per l’ora. Posso dormire qui?|Przepraszam za porę. Czy mogę tu przenocować?|Con questa neve? Certo che può!|Przy takim śniegu? Oczywiście, że tak!
Z Buongiorno, ha dormito bene?|Dzień dobry, dobrze się spało?|Jest późny wieczór i dopiero prosisz o nocleg.
N Ho una camera piccola, ma calda. Quante notti resta?|Mam pokój mały, ale ciepły. Ile nocy {pan/pani} zostaje?
G Solo una notte, grazie.|Tylko jedną noc, dziękuję.|Va bene. La camera è in fondo a destra.|Dobrze. Pokój jest w głębi po prawej.
G Due notti, se è possibile.|Dwie noce, jeśli to możliwe.|Con piacere. Domani Le mostro la valle.|Z przyjemnością. Jutro pokażę {panu/pani} dolinę.
Z Due cucchiai, grazie.|Dwie łyżki, dziękuję.|Pytanie jest o liczbę nocy: quante notti?
N Ha già mangiato?|Czy jest {pan/pani} po jedzeniu?
G No, ho molta fame!|Nie, jestem bardzo głodn{y/a}!|Ho ancora un po’ di zuppa e del pane.|Mam jeszcze trochę zupy i chleba.
G Sì, grazie, ma ho sete.|Tak, dziękuję, ale chce mi się pić.|Le porto una tazza di latte caldo.|Przyniosę kubek ciepłego mleka.
Z No, ho molta strada.|Nie, mam dużo drogi.|O głodzie powiesz: ho fame.
N A che ora La sveglio domani?|O której mam {pana/panią} obudzić?
G Alle sette, per favore.|O siódmej, proszę.|Alle sette canta anche il gallo.|O siódmej pieje też kogut.
G Non importa, mi sveglio da sol{o/a}.|Nie trzeba, obudzę się {sam/sama}.|Come vuole. La colazione è alle otto.|Jak {pan/pani} woli. Śniadanie jest o ósmej.
Z Alle sette di ieri.|O siódmej wczoraj.|Chodzi o jutro rano.
N Se ha freddo, c’è una coperta nell’armadio. Buonanotte!|Gdyby było zimno, w szafie jest koc. Dobranoc!
G Buonanotte e grazie di tutto!|Dobranoc i dziękuję za wszystko!|Sogni d’oro!|Złotych snów!
G Lei è molto gentile. A domani!|Jest pani bardzo miła. Do jutra!|A domani! E chiuda bene la finestra.|Do jutra! I proszę dobrze zamknąć okno.
Z Piacere, mi chiamo Buonanotte.|Miło mi, nazywam się Dobranoc.|Buonanotte to pożegnanie przed snem, a nie imię.

@mercato|rosa|mercato|Targowanie na rynku|Kup warzywa i spróbuj zbić cenę.
N Patate, carote, mele! Tutto fresco! Che cosa Le do?|Ziemniaki, marchew, jabłka! Wszystko świeże! Co podać?
G Un chilo di patate, per favore.|Kilogram ziemniaków, proszę.|Ecco. Con queste si fa una zuppa meravigliosa.|Proszę. Z nich wychodzi cudowna zupa.
G Le mele sono dolci?|Czy jabłka są słodkie?|Dolcissime! Assaggi, assaggi!|Bardzo słodkie! Proszę spróbować!
Z Vorrei un chilo di acqua.|Chcę kilogram wody.|Wodę liczy się w litrach, a na straganie są warzywa.
N Oggi le carote costano tre monete al mazzo.|Dziś marchew kosztuje trzy monety za pęczek.
G Tre monete? Facciamo due?|Trzy monety? Może dwie?|Due! E i miei figli che cosa mangiano? Va bene, due e mezzo.|Dwie! A co zjedzą moje dzieci? No dobrze, dwie i pół.
G Se ne prendo due mazzi, mi fa uno sconto?|Jeśli wezmę dwa pęczki, dostanę zniżkę?|Lei sa trattare! Cinque monete per due.|Umie się {pan/pani} targować! Pięć monet za dwa.
Z Tre monete sono blu.|Trzy monety są niebieskie.|Rozmowa jest o cenie, a nie o kolorze.
N Le servono anche le cipolle?|Czy potrzebna jest też cebula?
G No, le cipolle ce le ho già.|Nie, cebulę już mam.|Allora un limone? Fa bene alla gola.|To może cytryna? Dobra na gardło.
G Sì, ma solo due.|Tak, ale tylko dwie.|Due cipolle belle grosse, ecco.|Dwie porządne cebule, proszę.
Z No, le cipolle dormono.|Nie, cebule śpią.|Cebule nie śpią. Odpowiedz, czy je kupujesz.
N Ecco la borsa. È pesante!|Oto torba. Jest ciężka!
G Quanto pago in tutto?|Ile płacę razem?|Sei monete. E una mela per il Suo lupo!|Sześć monet. I jabłko dla {pana/pani} wilka!
G Grazie! Ce la faccio.|Dziękuję! Dam radę.|Che forza! Alla prossima!|Co za siła! Do następnego razu!
Z Sono pesante anch’io.|Ja też jestem ciężk{i/a}.|To ciężka torba. Zapytaj o cenę albo podziękuj.

@guardia|guardia|porta|Przy bramie miasta|Strażnik pyta, kim jesteś. Przedstaw się i powiedz, po co przyjeżdżasz.
N Alt! Chi è Lei e da dove viene?|Stać! Kim {pan/pani} jest i skąd przybywa?
G Buongiorno. Vengo dalla Polonia.|Dzień dobry. Przyjeżdżam z Polski.|Dalla Polonia? È un viaggio lungo!|Z Polski? To długa podróż!
G Sono un Custode delle Parole.|Należę do Strażników Słów.|Un Custode! Mio nonno parlava sempre di voi.|Strażnik! Mój dziadek zawsze o was opowiadał.
Z Sono le tre del pomeriggio.|Jest trzecia po południu.|Pytanie jest o Ciebie, a nie o godzinę.
N Perché è qui a Ortisei?|Po co jest {pan/pani} w Ortisei?
G Sono qui per imparare l’italiano.|Jestem tu, żeby uczyć się włoskiego.|Bene! Allora parliamo piano.|Dobrze! To mówmy powoli.
G Cerco una persona. Si chiama Chiara.|Szukam pewnej osoby. Ma na imię Chiara.|La cantante? Tutti la conoscono qui.|Śpiewaczka? Wszyscy ją tu znają.
Z Perché ho mangiato troppo.|Bo zjedzone było za dużo.|Tak odpowiesz lekarzowi, a nie strażnikowi.
N Che cosa porta nella borsa?|Co {pan/pani} niesie w torbie?
G Un libro, del pane e una candela.|Książkę, chleb i świecę.|Niente di pericoloso, a parte il libro!|Nic niebezpiecznego, poza książką!
G Solo vestiti e un vecchio medaglione.|Tylko ubrania i stary medalion.|Un medaglione? Lo tenga nascosto, la notte.|Medalion? Nocą proszę go ukrywać.
Z Porto mia sorella a scuola.|Zawożę siostrę do szkoły.|Portare to i nosić, i zawozić. Tu chodzi o rzeczy w torbie.
N E il lupo? È pericoloso?|A wilk? Jest niebezpieczny?
G No, è buono come un cane.|Nie, jest dobry jak pies.|Ha anche gli occhi dolci. Può entrare.|I ma łagodne oczy. Może wejść.
G Solo con i mostri della nebbia!|Tylko dla potworów z mgły!|Allora è benvenut{o/a}! Prego, passi.|W takim razie witamy! Proszę przejść.
Z Sì, abito al terzo piano.|Tak, mieszkam na trzecim piętrze.|Strażnik pyta o wilka.

@guaritrice|guaritrice|erbe|U zielarki|Powiedz, co Ci dolega, i dowiedz się, jak brać lekarstwo.
N Venga, si sieda. Che cosa si sente?|Proszę usiąść. Co {pan/pani} czuje?
G Ho mal di testa da due giorni.|Od dwóch dni boli mnie głowa.|Due giorni? Forse dorme poco.|Dwa dni? Może za mało {pan/pani} śpi.
G Mi fa male la gola e ho la tosse.|Boli mnie gardło i mam kaszel.|È colpa del freddo. Apra la bocca... sì, è rossa.|To przez zimno. Proszę otworzyć usta... tak, jest czerwone.
Z Mi sento la radio.|Słucham radia.|Che cosa si sente? to pytanie o samopoczucie.
N Ha anche la febbre?|Ma {pan/pani} też gorączkę?
G Sì, un po’. Stanotte ho avuto freddo.|Tak, trochę. W nocy było mi zimno.|Capisco. Le preparo una tisana calda.|Rozumiem. Przygotuję ciepły napar.
G No, credo di no.|Nie, chyba nie.|Bene. Allora basta una tisana di erbe.|Dobrze. To wystarczy napar z ziół.
Z No, ho una bicicletta.|Nie, mam rower.|Zielarka pyta o gorączkę: la febbre.
N Ecco la medicina. È amara, ma funziona.|Oto lekarstwo. Jest gorzkie, ale działa.
G Quante volte al giorno la prendo?|Ile razy dziennie mam je brać?|Tre volte al giorno, dopo i pasti.|Trzy razy dziennie, po posiłkach.
G Posso berla con il miele?|Czy mogę je pić z miodem?|Con il miele è perfetta. Un cucchiaio basta.|Z miodem jest idealne. Wystarczy łyżka.
Z È amara, la compro per il gatto.|Jest gorzkie, kupuję je dla kota.|Lekarstwo jest dla Ciebie. Zapytaj, jak je brać.
N E mi raccomando, deve riposare!|I bardzo proszę: trzeba odpoczywać!
G Va bene, oggi resto a letto.|Dobrze, dziś zostanę w łóżku.|Brav{o/a}. E domani starà meglio.|Brawo. A jutro będzie lepiej.
G Non posso, devo andare a Venezia!|Nie mogę, muszę jechać do Wenecji!|Venezia aspetta. La salute, no!|Wenecja poczeka. Zdrowie nie!
Z Mi raccomando, chiuda la valigia!|Bardzo proszę zamknąć walizkę!|To rada dla kogoś, kto wyjeżdża. Teraz rada jest dla Ciebie.
N Allora buona guarigione!|W takim razie szybkiego powrotu do zdrowia!
G Grazie mille! Quanto Le devo?|Wielkie dzięki! Ile jestem pani {winien/winna}?|Niente. Mi porti solo un fiore di montagna.|Nic. Proszę mi tylko przynieść górski kwiat.
G Grazie, Lei è un angelo.|Dziękuję, jest pani aniołem.|Un angelo con le mani piene di erbe!|Aniołem z rękami pełnymi ziół!
Z Buon compleanno anche a Lei!|Wszystkiego najlepszego także dla pani!|Guarigione to powrót do zdrowia, a nie urodziny.
`;
const m=(o)=>({sex:'m',hair:'#3a2416',style:'krótkie',top:'#7a5a3a',bottom:'#4a3a2c',extra:'-',...o}),f=o=>({...m({style:'długie'}),sex:'f',...o});
const OSOBY={
  stalla:{it:'Berto lo stalliere',n:'Berto',rola:'stajenny',look:m({obraz:'drwal',extra:'słomkowy'})},
  mercato:{it:'Rosa del mercato',n:'Rosa',rola:'handlarka warzywami',look:f({obraz:'mieszcz',extra:'chusta'})},
  guardia:{it:'La guardia',n:'Strażnik',rola:'strażnik przy bramie',look:m({extra:'hełm',top:'#5a6a8a'})},
  guaritrice:{it:'La guaritrice',n:'Zielarka',rola:'zielarka',look:f({obraz:'babcia',extra:'płaszcz'})},
  osteria:{it:'La locandiera',n:'Karczmarka',rola:'karczmarka',look:f({obraz:'karczmarka'})},
  forno:{it:'Il fornaio',n:'Piekarz',rola:'piekarz',look:m({obraz:'piekarz'})},
  bottega:{it:'Il fabbro',n:'Kowal',rola:'kowal',look:m({obraz:'kowal'})},
  biblioteca:{it:'Il mercante',n:'Bibliotekarz',rola:'opiekun książek',look:m({obraz:'kupiec'})},
  casa:{it:'La contadina',n:'Gospodyni',rola:'gospodyni',look:f({obraz:'mieszcz'})}};
// która osoba prowadzi scenkę i gdzie jej szukać
const KTO={berto:['stalla','w stajni, w Ortisei'],locandiera:['osteria','w karczmach'],fornaio:['forno','w piekarniach'],fabbro:['bottega','w warsztatach'],mercante:['biblioteca','w izbach z książkami'],contadina:['casa','w domach mieszkalnych'],rosa:['mercato','na południowym rynku, w Ortisei'],guardia:['guardia','przy bramie, w Ortisei'],guaritrice:['guaritrice','przy kaplicy, w Ortisei']};
const SCENKI=[];let s,k;for(const w of TXT.trim().split('\n')){if(!w.trim())continue;if(w[0]==='@'){const[id,kto,miejsce,t,cel]=w.slice(1).split('|');s={id,kto,o:KTO[kto][0],gdzie:KTO[kto][1],miejsce,t,cel,kroki:[]};SCENKI.push(s);continue}const p=w.slice(2).split('|').map(x=>x.trim());if(w[0]==='N')s.kroki.push(k={n:p,g:[],z:[]});else(w[0]==='G'?k.g:k.z).push(p)}
window.ROLE={OSOBY,SCENKI,dla:o=>SCENKI.filter(s=>s.o===o)};
}
