'use strict';
// Więcej słów i zwrotów: słowa, których nie da się kliknąć na mapie (czynności, cechy, ludzie, ciało, czas), zwroty i gotowe odpowiedzi.
// Słowa: id|włoski|polski|przykład|tłumaczenie|przeciwieństwo (id innego słowa). Id trzyma postęp, więc go nie zmieniamy.
{
const T={
'Czynności':`
v_andare|andare|iść, jechać|Vorrei andare al mare.|Chcę pojechać nad morze.|v_venire
v_venire|venire|przychodzić|Vuoi venire con me?|Chcesz iść ze mną?|v_andare
v_mangiare|mangiare|jeść|Cosa vuoi mangiare?|Co chcesz zjeść?
v_bere|bere|pić|Vorrei bere qualcosa.|Chcę się czegoś napić.
v_dormire|dormire|spać|Devo dormire un po'.|Muszę się trochę przespać.
v_parlare|parlare|mówić, rozmawiać|Può parlare più piano?|Czy może pan/pani mówić wolniej?|v_ascoltare
v_ascoltare|ascoltare|słuchać|Mi piace ascoltare la musica.|Lubię słuchać muzyki.|v_parlare
v_capire|capire|rozumieć|Non riesco a capire.|Nie mogę zrozumieć.
v_leggere|leggere|czytać|Voglio leggere questo libro.|Chcę przeczytać tę książkę.|v_scrivere
v_scrivere|scrivere|pisać|Può scrivere il suo nome?|Czy może pan/pani napisać swoje imię?|v_leggere
v_comprare|comprare|kupować|Devo comprare il pane.|Muszę kupić chleb.|v_vendere
v_vendere|vendere|sprzedawać|Vuole vendere la casa.|Chce sprzedać dom.|v_comprare
v_pagare|pagare|płacić|Posso pagare con la carta?|Czy mogę zapłacić kartą?
v_aprire|aprire|otwierać|Puoi aprire la finestra?|Możesz otworzyć okno?|v_chiudere
v_chiudere|chiudere|zamykać|Devi chiudere la porta.|Musisz zamknąć drzwi.|v_aprire
v_entrare|entrare|wchodzić|Possiamo entrare?|Czy możemy wejść?|v_uscire
v_uscire|uscire|wychodzić|Stasera voglio uscire.|Dziś wieczorem chcę wyjść.|v_entrare
v_salire|salire|wchodzić na górę, wsiadać|Dobbiamo salire sul treno.|Musimy wsiąść do pociągu.|v_scendere
v_scendere|scendere|schodzić, wysiadać|Dove devo scendere?|Gdzie mam wysiąść?|v_salire
v_cercare|cercare|szukać|Vado a cercare le chiavi.|Idę poszukać kluczy.|v_trovare
v_trovare|trovare|znajdować|Non riesco a trovare la strada.|Nie mogę znaleźć drogi.|v_cercare
v_perdere|perdere|gubić, przegrywać|Non voglio perdere il treno.|Nie chcę spóźnić się na pociąg.|v_vincere
v_vincere|vincere|wygrywać|Oggi possiamo vincere!|Dzisiaj możemy wygrać!|v_perdere
v_aiutare|aiutare|pomagać|Mi può aiutare?|Czy może mi pan/pani pomóc?
v_aspettare|aspettare|czekać|Può aspettare un momento?|Czy może pan/pani chwilę poczekać?
v_chiedere|chiedere|pytać, prosić|Posso chiedere una cosa?|Czy mogę o coś zapytać?|v_rispondere
v_rispondere|rispondere|odpowiadać|Devo rispondere a una lettera.|Muszę odpowiedzieć na list.|v_chiedere
v_ricordare|ricordare|pamiętać|Voglio ricordare tutto.|Chcę wszystko pamiętać.|v_dimenticare
v_dimenticare|dimenticare|zapominać|Non devi dimenticare il passaporto.|Nie możesz zapomnieć paszportu.|v_ricordare
v_lavorare|lavorare|pracować|Domani devo lavorare.|Jutro muszę pracować.|v_riposare
v_riposare|riposare|odpoczywać|Adesso voglio riposare.|Teraz chcę odpocząć.|v_lavorare
v_correre|correre|biegać|Mi piace correre la mattina.|Lubię biegać rano.
v_nuotare|nuotare|pływać|So nuotare bene.|Umiem dobrze pływać.
v_ballare|ballare|tańczyć|Vuoi ballare con me?|Chcesz ze mną zatańczyć?
v_cantare|cantare|śpiewać|Mia sorella sa cantare.|Moja siostra umie śpiewać.
v_giocare|giocare|grać, bawić się|I bambini vogliono giocare.|Dzieci chcą się bawić.
v_cucinare|cucinare|gotować|Non so cucinare.|Nie umiem gotować.
v_lavare|lavare|myć, prać|Devo lavare i piatti.|Muszę umyć naczynia.
v_viaggiare|viaggiare|podróżować|Mi piace viaggiare in treno.|Lubię podróżować pociągiem.
v_vedere|vedere|widzieć, oglądać|Voglio vedere il mare.|Chcę zobaczyć morze.
v_portare|portare|nosić, przynosić|Può portare il conto?|Czy może pan/pani przynieść rachunek?
v_prendere|prendere|brać|Devo prendere l'autobus.|Muszę wsiąść w autobus.|v_lasciare
v_lasciare|lasciare|zostawiać|Posso lasciare qui la valigia?|Czy mogę tu zostawić walizkę?|v_prendere
v_cominciare|cominciare|zaczynać|Possiamo cominciare adesso.|Możemy zacząć teraz.|v_finire
v_finire|finire|kończyć|Devo finire il lavoro.|Muszę skończyć pracę.|v_cominciare
v_imparare|imparare|uczyć się|Voglio imparare l'italiano.|Chcę się nauczyć włoskiego.`,
'Jaki to jest':`
a_grande|grande|duży|La piazza è molto grande.|Plac jest bardzo duży.|a_piccolo
a_piccolo|piccolo|mały|Il mio paese è piccolo.|Moje miasteczko jest małe.|a_grande
a_alto|alto|wysoki|Il monte è molto alto.|Góra jest bardzo wysoka.|a_basso
a_basso|basso|niski|Il soffitto è basso.|Sufit jest niski.|a_alto
a_lungo|lungo|długi|Il viaggio è lungo.|Podróż jest długa.|a_corto
a_corto|corto|krótki|Il vestito è troppo corto.|Sukienka jest za krótka.|a_lungo
a_nuovo|nuovo|nowy|Ho un lavoro nuovo.|Mam nową pracę.|a_vecchio
a_vecchio|vecchio|stary|Il mio telefono è vecchio.|Mój telefon jest stary.|a_nuovo
a_bello|bello|piękny|Il tramonto è bello.|Zachód słońca jest piękny.|a_brutto
a_brutto|brutto|brzydki|Oggi il tempo è brutto.|Dzisiaj jest brzydka pogoda.|a_bello
a_buono|buono|dobry|Il gelato è molto buono.|Lody są bardzo dobre.|a_cattivo
a_cattivo|cattivo|zły, niedobry|Il drago non è cattivo.|Smok nie jest zły.|a_buono
a_caldo|caldo|ciepły, gorący|Il caffè è ancora caldo.|Kawa jest jeszcze gorąca.|a_freddo
a_freddo|freddo|zimny|Il mare è freddo oggi.|Morze jest dziś zimne.|a_caldo
a_aperto|aperto|otwarty|Il museo è aperto.|Muzeum jest otwarte.|a_chiuso
a_chiuso|chiuso|zamknięty|Il negozio è chiuso.|Sklep jest zamknięty.|a_aperto
a_pieno|pieno|pełny|Il treno è pieno.|Pociąg jest pełny.|a_vuoto
a_vuoto|vuoto|pusty|Il frigo è vuoto.|Lodówka jest pusta.|a_pieno
a_facile|facile|łatwy|Questo gioco è facile.|Ta gra jest łatwa.|a_difficile
a_difficile|difficile|trudny|L'esame è difficile.|Egzamin jest trudny.|a_facile
a_veloce|veloce|szybki|Il mio cavallo è veloce.|Mój koń jest szybki.|a_lento
a_lento|lento|wolny, powolny|L'autobus è troppo lento.|Autobus jest za wolny.|a_veloce
a_forte|forte|silny, mocny|Il vento è molto forte.|Wiatr jest bardzo silny.|a_debole
a_debole|debole|słaby|Mi sento debole.|Czuję się słabo.|a_forte
a_ricco|ricco|bogaty|Il mercante è ricco.|Kupiec jest bogaty.|a_povero
a_povero|povero|biedny|Il pescatore è povero.|Rybak jest biedny.|a_ricco
a_felice|felice|szczęśliwy|Oggi sono molto felice.|Dzisiaj jestem bardzo szczęśliwy/szczęśliwa.|a_triste
a_triste|triste|smutny|Perché sei triste?|Dlaczego ci smutno?|a_felice
a_stanco|stanco|zmęczony|Il cavallo è stanco.|Koń jest zmęczony.
a_pulito|pulito|czysty|Il bagno è pulito.|Łazienka jest czysta.|a_sporco
a_sporco|sporco|brudny|Il piatto è sporco.|Talerz jest brudny.|a_pulito
a_giovane|giovane|młody|Il re è ancora giovane.|Król jest jeszcze młody.|a_anziano
a_anziano|anziano|starszy (o osobie)|Mio nonno è anziano.|Mój dziadek jest w podeszłym wieku.|a_giovane
a_leggero|leggero|lekki|Lo zaino è leggero.|Plecak jest lekki.|a_pesante
a_pesante|pesante|ciężki|La spada è pesante.|Miecz jest ciężki.|a_leggero
a_dolce|dolce|słodki|Il vino è un po' dolce.|Wino jest trochę słodkie.|a_amaro
a_amaro|amaro|gorzki|Il caffè è amaro.|Kawa jest gorzka.|a_dolce
a_vicino|vicino|blisko, bliski|L'albergo è qui vicino.|Hotel jest tu blisko.|a_lontano
a_lontano|lontano|daleko, daleki|Il mare è lontano?|Czy morze jest daleko?|a_vicino`,
'Ludzie i rodzina':`
l_madre|la madre|matka|La madre di Marco è gentile.|Matka Marca jest miła.
l_padre|il padre|ojciec|Mio padre lavora a Roma.|Mój ojciec pracuje w Rzymie.
l_fratello|il fratello|brat|Mio fratello è alto.|Mój brat jest wysoki.
l_sorella|la sorella|siostra|Mia sorella vive a Napoli.|Moja siostra mieszka w Neapolu.
l_figlia|la figlia|córka|La figlia studia medicina.|Córka studiuje medycynę.
l_marito|il marito|mąż|Il marito di Greta è cuoco.|Mąż Grety jest kucharzem.
l_nonno|il nonno|dziadek|Il nonno racconta una storia.|Dziadek opowiada historię.
l_zio|lo zio|wujek|Lo zio ha una barca.|Wujek ma łódź.
l_zia|la zia|ciocia|La zia fa la pasta in casa.|Ciocia robi makaron w domu.
l_amico|l'amico|przyjaciel, kolega|Luca è l'amico di Marco.|Luca jest przyjacielem Marca.|
l_amica|l'amica|przyjaciółka, koleżanka|Sara è l'amica di Giulia.|Sara jest przyjaciółką Giulii.
l_bambino|il bambino|dziecko, chłopiec|Il bambino ha fame.|Dziecko jest głodne.
l_ragazzo|il ragazzo|chłopak|Il ragazzo suona la chitarra.|Chłopak gra na gitarze.
l_ragazza|la ragazza|dziewczyna|La ragazza legge un libro.|Dziewczyna czyta książkę.
l_uomo|l'uomo|mężczyzna, człowiek|L'uomo aspetta alla porta.|Mężczyzna czeka przy drzwiach.
l_donna|la donna|kobieta|La donna compra il pesce.|Kobieta kupuje rybę.
l_medico|il medico|lekarz|Ho bisogno di un medico.|Potrzebuję lekarza.
l_cuoco|il cuoco|kucharz|Il cuoco prepara la cena.|Kucharz przygotowuje kolację.
l_vicino|il vicino|sąsiad|Il vicino ha tre gatti.|Sąsiad ma trzy koty.
l_ospite|l'ospite|gość|L'ospite arriva domani.|Gość przyjeżdża jutro.
l_re|il re|król|Il re abita nel castello.|Król mieszka w zamku.
l_regina|la regina|królowa|La regina ha una corona d'oro.|Królowa ma złotą koronę.
l_contadino|il contadino|rolnik|Il contadino lavora nel campo.|Rolnik pracuje na polu.
l_pescatore|il pescatore|rybak|Il pescatore esce all'alba.|Rybak wypływa o świcie.`,
'Ciało i zdrowie':`
c_testa|la testa|głowa|Mi fa male la testa.|Boli mnie głowa.
c_mano|la mano|ręka, dłoń|Dammi la mano.|Podaj mi rękę.
c_piede|il piede|stopa|Mi fa male il piede.|Boli mnie stopa.
c_gamba|la gamba|noga|La gamba è rotta.|Noga jest złamana.
c_braccio|il braccio|ramię, ręka|Non riesco a muovere il braccio.|Nie mogę ruszyć ręką.
c_occhio|l'occhio|oko|L'occhio è rosso.|Oko jest czerwone.
c_naso|il naso|nos|Il naso è freddo.|Nos jest zimny.
c_bocca|la bocca|usta|Apra la bocca, per favore.|Proszę otworzyć usta.
c_orecchio|l'orecchio|ucho|Mi fa male l'orecchio.|Boli mnie ucho.
c_dente|il dente|ząb|Il dente mi fa male.|Boli mnie ząb.
c_cuore|il cuore|serce|Il cuore batte forte.|Serce mocno bije.
c_schiena|la schiena|plecy|Ho la schiena bloccata.|Mam sztywne plecy.
c_pancia|la pancia|brzuch|La pancia è piena.|Brzuch jest pełny.
c_febbre|la febbre|gorączka|Il bambino ha la febbre.|Dziecko ma gorączkę.
c_tosse|la tosse|kaszel|Ho la tosse da tre giorni.|Mam kaszel od trzech dni.
c_farmacia|la farmacia|apteka|La farmacia è in piazza.|Apteka jest na placu.
c_ospedale|l'ospedale|szpital|L'ospedale è lontano.|Szpital jest daleko.
c_dolore|il dolore|ból|Il dolore è passato.|Ból minął.`,
'Czas i pogoda':`
t_giorno|il giorno|dzień|Il giorno è lungo.|Dzień jest długi.|t_notte
t_notte|la notte|noc|La notte è fredda.|Noc jest zimna.|t_giorno
t_mattina|la mattina|rano, poranek|La mattina bevo il caffè.|Rano piję kawę.|t_sera
t_sera|la sera|wieczór|La sera leggo un po'.|Wieczorem trochę czytam.|t_mattina
t_settimana|la settimana|tydzień|La settimana ha sette giorni.|Tydzień ma siedem dni.
t_mese|il mese|miesiąc|Il mese prossimo parto.|W przyszłym miesiącu wyjeżdżam.
t_anno|l'anno|rok|L'anno nuovo comincia domani.|Nowy rok zaczyna się jutro.
t_ora|l'ora|godzina|È l'ora di cena.|Pora na kolację.
t_minuto|il minuto|minuta|Il minuto passa in fretta.|Minuta szybko mija.
t_estate|l'estate|lato|L'estate è calda.|Lato jest gorące.|t_inverno
t_inverno|l'inverno|zima|L'inverno è freddo qui.|Zima jest tu mroźna.|t_estate
t_primavera|la primavera|wiosna|La primavera arriva a marzo.|Wiosna przychodzi w marcu.|t_autunno
t_autunno|l'autunno|jesień|L'autunno è pieno di colori.|Jesień jest pełna kolorów.|t_primavera
t_pioggia|la pioggia|deszcz|La pioggia è finita.|Deszcz się skończył.
t_neve|la neve|śnieg|La neve è bianca.|Śnieg jest biały.
t_vento|il vento|wiatr|Il vento viene dal mare.|Wiatr wieje od morza.
t_nuvola|la nuvola|chmura|C'è una nuvola nera.|Jest czarna chmura.
t_temporale|il temporale|burza|Il temporale fa paura al cane.|Burza straszy psa.
t_cielo|il cielo|niebo|Il cielo è azzurro.|Niebo jest błękitne.
t_sole|il sole|słońce|Oggi c'è il sole.|Dzisiaj świeci słońce.`,
'Jedzenie':`
g_carne|la carne|mięso|Non mangio la carne.|Nie jem mięsa.
g_pollo|il pollo|kurczak|Il pollo è al forno.|Kurczak jest pieczony.
g_riso|il riso|ryż|Il riso è pronto.|Ryż jest gotowy.
g_pasta|la pasta|makaron|La pasta è al dente.|Makaron jest al dente.
g_insalata|l'insalata|sałatka|L'insalata è fresca.|Sałatka jest świeża.
g_verdura|la verdura|warzywa|Compro la verdura al mercato.|Kupuję warzywa na targu.
g_gelato|il gelato|lody|Il gelato al limone è buono.|Lody cytrynowe są dobre.
g_miele|il miele|miód|Metto il miele nel tè.|Dodaję miód do herbaty.
g_sale|il sale|sól|Mi passa il sale?|Poda mi pan/pani sól?
g_zucchero|lo zucchero|cukier|Lo zucchero è finito.|Cukier się skończył.
g_olio|l'olio|oliwa, olej|L'olio è della Toscana.|Oliwa jest z Toskanii.
g_vino|il vino|wino|Il vino rosso è secco.|Czerwone wino jest wytrawne.
g_birra|la birra|piwo|La birra è fresca.|Piwo jest zimne.
g_acqua|l'acqua|woda|L'acqua è nella brocca.|Woda jest w dzbanku.
g_succo|il succo|sok|Il succo di mela è dolce.|Sok jabłkowy jest słodki.
g_colazione|la colazione|śniadanie|La colazione è alle otto.|Śniadanie jest o ósmej.
g_pranzo|il pranzo|obiad|Il pranzo è pronto.|Obiad jest gotowy.
g_cena|la cena|kolacja|La cena è alle nove.|Kolacja jest o dziewiątej.
g_conto|il conto|rachunek|Il conto, per favore.|Poproszę rachunek.
g_cameriera|la cameriera|kelnerka|La cameriera porta il menù.|Kelnerka przynosi menu.`,
'Podróż i miasto':`
p_strada|la strada|droga, ulica|La strada è lunga.|Droga jest długa.
p_piazza|la piazza|plac|La piazza è piena di gente.|Plac jest pełen ludzi.
p_treno|il treno|pociąg|Il treno parte alle dieci.|Pociąg odjeżdża o dziesiątej.
p_autobus|l'autobus|autobus|L'autobus è in ritardo.|Autobus ma opóźnienie.
p_macchina|la macchina|samochód|La macchina è rossa.|Samochód jest czerwony.
p_stazione|la stazione|dworzec|La stazione è a destra.|Dworzec jest po prawej.
p_aereo|l'aereo|samolot|L'aereo arriva a mezzogiorno.|Samolot przylatuje w południe.
p_valigia|la valigia|walizka|La valigia è pesante.|Walizka jest ciężka.
p_biglietto|il biglietto|bilet|Il biglietto costa due euro.|Bilet kosztuje dwa euro.
p_passaporto|il passaporto|paszport|Ho perso il passaporto.|Zgubiłem/zgubiłam paszport.
p_mappa|la mappa|mapa|La mappa è molto vecchia.|Mapa jest bardzo stara.
p_albergo|l'albergo|hotel|L'albergo è in centro.|Hotel jest w centrum.
p_camera|la camera|pokój|La camera è al primo piano.|Pokój jest na pierwszym piętrze.
p_bagno|il bagno|łazienka, toaleta|Dov'è il bagno?|Gdzie jest toaleta?
p_negozio|il negozio|sklep|Il negozio apre alle nove.|Sklep otwiera się o dziewiątej.
p_mercato|il mercato|targ|Il mercato è il sabato.|Targ jest w soboty.
p_banca|la banca|bank|La banca è di fronte.|Bank jest naprzeciwko.
p_scuola|la scuola|szkoła|La scuola è vicino al parco.|Szkoła jest koło parku.
p_montagna|la montagna|góra|La montagna è coperta di neve.|Góra jest pokryta śniegiem.
p_bosco|il bosco|las|Il bosco è buio.|Las jest ciemny.
p_isola|l'isola|wyspa|L'isola è piccola.|Wyspa jest mała.
p_spiaggia|la spiaggia|plaża|La spiaggia è bellissima.|Plaża jest przepiękna.`,
'Małe ważne słowa':`
m_sempre|sempre|zawsze|Bevo sempre il tè.|Zawsze piję herbatę.|m_mai
m_mai|mai|nigdy|Non sono mai in ritardo.|Nigdy się nie spóźniam.|m_sempre
m_oggi|oggi|dzisiaj|Oggi è lunedì.|Dzisiaj jest poniedziałek.
m_domani|domani|jutro|Ci vediamo domani.|Do zobaczenia jutro.|m_ieri
m_ieri|ieri|wczoraj|Ieri ero a casa.|Wczoraj byłem/byłam w domu.|m_domani
m_adesso|adesso|teraz|Adesso ho fame.|Teraz jestem głodny/głodna.|m_dopo
m_dopo|dopo|potem, później|Andiamo dopo.|Pójdziemy później.|m_adesso
m_prima|prima|najpierw, wcześniej|Prima mangiamo.|Najpierw zjemy.
m_presto|presto|wcześnie, wkrótce|Mi alzo presto.|Wstaję wcześnie.|m_tardi
m_tardi|tardi|późno|È troppo tardi.|Jest za późno.|m_presto
m_qui|qui|tutaj|Abito qui da un anno.|Mieszkam tu od roku.|m_la
m_la|là|tam|Il gatto è là.|Kot jest tam.|m_qui
m_sopra|sopra|nad, na górze|Abito sopra il bar.|Mieszkam nad barem.|m_sotto
m_sotto|sotto|pod|Il cane è sotto il letto.|Pies jest pod łóżkiem.|m_sopra
m_dentro|dentro|w środku|Venga dentro, fa freddo.|Proszę wejść do środka, jest zimno.|m_fuori
m_fuori|fuori|na zewnątrz|Aspetto fuori.|Czekam na zewnątrz.|m_dentro
m_destra|destra|prawa strona|Giri a destra.|Proszę skręcić w prawo.|m_sinistra
m_sinistra|sinistra|lewa strona|La chiesa è a sinistra.|Kościół jest po lewej.|m_destra
m_con|con|z (kimś, czymś)|Vengo con mia sorella.|Przyjdę z siostrą.|m_senza
m_senza|senza|bez|Un caffè senza zucchero.|Kawa bez cukru.|m_con
m_molto|molto|bardzo, dużo|Sono molto contento.|Bardzo się cieszę.|m_poco
m_poco|poco|mało|Dormo poco.|Mało śpię.|m_molto
m_anche|anche|też, także|Vengo anche io.|Ja też idę.
m_perche|perché|dlaczego, bo|Perché non vieni?|Dlaczego nie idziesz?
m_quando|quando|kiedy|Quando parte il treno?|Kiedy odjeżdża pociąg?
m_quanto|quanto|ile|Quanto costa?|Ile to kosztuje?
m_dove|dove|gdzie|Dove abiti?|Gdzie mieszkasz?
m_chi|chi|kto|Chi è alla porta?|Kto jest przy drzwiach?`,
'Przygoda i uczucia':`
z_paura|la paura|strach|La paura passa subito.|Strach szybko mija.|z_coraggio
z_coraggio|il coraggio|odwaga|Il coraggio aiuta.|Odwaga pomaga.|z_paura
z_amore|l'amore|miłość|L'amore è cieco.|Miłość jest ślepa.
z_gioia|la gioia|radość|La gioia è contagiosa.|Radość jest zaraźliwa.
z_sogno|il sogno|sen, marzenie|Il sogno era strano.|Sen był dziwny.
z_segreto|il segreto|sekret|Il segreto è nel libro.|Sekret jest w książce.
z_tesoro|il tesoro|skarb|Il tesoro è sotto la torre.|Skarb jest pod wieżą.
z_nemico|il nemico|wróg|Il nemico è vicino.|Wróg jest blisko.
z_battaglia|la battaglia|bitwa|La battaglia è finita.|Bitwa się skończyła.
z_vittoria|la vittoria|zwycięstwo|La vittoria è nostra!|Zwycięstwo jest nasze!
z_viaggio|il viaggio|podróż|Il viaggio comincia qui.|Podróż zaczyna się tutaj.
z_nebbia|la nebbia|mgła|La nebbia copre la città.|Mgła zakrywa miasto.
z_ombra|l'ombra|cień|L'ombra del lupo è lunga.|Cień wilka jest długi.
z_luce|la luce|światło|La luce è accesa.|Światło jest zapalone.
z_voce|la voce|głos|La voce viene dal pozzo.|Głos dochodzi ze studni.
z_silenzio|il silenzio|cisza|Il silenzio fa paura.|Cisza budzi strach.|z_rumore
z_rumore|il rumore|hałas|Il rumore viene da sotto.|Hałas dochodzi z dołu.|z_silenzio
z_parola|la parola|słowo|La parola magica è grazie.|Magiczne słowo to dziękuję.
z_domanda|la domanda|pytanie|La domanda è difficile.|Pytanie jest trudne.|z_risposta
z_risposta|la risposta|odpowiedź|La risposta è giusta.|Odpowiedź jest dobra.|z_domanda
z_errore|l'errore|błąd|L'errore è piccolo.|Błąd jest mały.
z_fortuna|la fortuna|szczęście, los|La fortuna aiuta gli audaci.|Szczęście sprzyja odważnym.`};
const {W,ORDER}=RZECZY,TEM=[],FEM=new Set('g_insalata l_amica p_isola g_acqua t_ora t_estate z_ombra'.split(' '));
for(const n in T){const ids=[];for(const l of T[n].trim().split('\n')){const[id,it,pl,ex,exPl,op]=l.split('|'),a=it.split(/[ ']/)[0],rz=/^(il|lo|la|i|gli|le) |^l'/.test(it);W[id]={id,it,pl,ex,exPl,carry:false,many:false,b:n,op:op||'',g:!rz?'':a==='la'||(a==='l'&&FEM.has(id))?'f':'m'};ORDER.push(id);ids.push(id)}TEM.push([n,ids])}

/* zwroty: polski|włoski; tematy pomagają dobrać podobne złe odpowiedzi */
const Z={
'Grzeczność':`
Miło mi pana/panią poznać.|Piacere di conoscerla.
Nie ma za co.|Non c'è di che.
Bardzo pan miły/pani miła.|Lei è molto gentile.
Przepraszam za spóźnienie.|Scusi il ritardo.
Nic nie szkodzi.|Non fa niente.
Proszę się rozgościć.|Si accomodi.
Czy mogę wejść?|Permesso, posso entrare?
Życzę miłego dnia.|Le auguro una buona giornata.
Pozdrowienia dla rodziny.|Tanti saluti alla famiglia.
Na zdrowie! (po kichnięciu)|Salute!
Wszystkiego najlepszego!|Tanti auguri!
Szczęśliwej podróży!|Buon viaggio!`,
'Rozmowa':`
Może pan/pani powtórzyć?|Può ripetere, per favore?
Jak to się mówi po włosku?|Come si dice in italiano?
Co to znaczy?|Che cosa significa?
Nie wiem.|Non lo so.
Nie pamiętam.|Non mi ricordo.
Masz rację.|Hai ragione.
Zgadzam się.|Sono d'accordo.
Nie zgadzam się.|Non sono d'accordo.
To zależy.|Dipende.
Jestem pewien/pewna.|Ne sono certo.
Opowiedz mi o sobie.|Raccontami di te.
O czym mówimy?|Di che cosa parliamo?
Wszystko w porządku?|Tutto a posto?
Jak minął dzień?|Com'è andata la giornata?
Niech mi pan/pani zaufa.|Si fidi di me.
Powiedz mi prawdę.|Dimmi la verità.`,
'W karczmie i restauracji':`
Mamy rezerwację na ósmą.|Abbiamo una prenotazione per le otto.
Czy to miejsce jest wolne?|È libero questo posto?
Co pan/pani poleca?|Che cosa mi consiglia?
Wezmę to samo.|Prendo lo stesso.
Jestem na diecie.|Sono a dieta.
Nie jem mięsa.|Non mangio carne.
Czy jest coś bez glutenu?|C'è qualcosa senza glutine?
Jeszcze trochę wina, proszę.|Ancora un po' di vino, per favore.
Było pyszne!|Era squisito!
Reszty nie trzeba.|Tenga il resto.
Ja zapraszam.|Offro io.
Płacimy osobno.|Paghiamo separatamente.`,
'Na targu i w sklepie':`
Tylko oglądam, dziękuję.|Do solo un'occhiata, grazie.
Czy jest większy rozmiar?|C'è una taglia più grande?
To za drogo.|È troppo caro.
Czy może pan/pani obniżyć cenę?|Mi può fare uno sconto?
Biorę to.|Lo prendo.
Czy mogę przymierzyć?|Posso provarlo?
O której zamykacie?|A che ora chiudete?
Poproszę pół kilo.|Mezzo chilo, per favore.
Poproszę torebkę.|Un sacchetto, per favore.
Chcę to wymienić.|Vorrei cambiarlo.
To wszystko, dziękuję.|È tutto, grazie.
Ile płacę?|Quanto le devo?`,
'W drodze':`
Zgubiłem/zgubiłam się.|Mi sono perso.
Jak dojść do dworca?|Come arrivo alla stazione?
Proszę iść prosto.|Vada sempre dritto.
To dwa kroki stąd.|È a due passi da qui.
Z którego peronu odjeżdża?|Da quale binario parte?
Poproszę bilet w obie strony.|Un biglietto di andata e ritorno, per favore.
Czy ten autobus jedzie do centrum?|Questo autobus va in centro?
Gdzie mam wysiąść?|Dove devo scendere?
Proszę się tu zatrzymać.|Si fermi qui, per favore.
Pociąg jest spóźniony.|Il treno è in ritardo.
Ile czasu to zajmie?|Quanto tempo ci vuole?
Jest korek.|C'è traffico.`,
'Samopoczucie':`
Źle się czuję.|Mi sento male.
Jest mi zimno.|Ho freddo.
Jest mi gorąco.|Ho caldo.
Chce mi się pić.|Ho sete.
Chce mi się spać.|Ho sonno.
Spieszy mi się.|Ho fretta.
Boję się.|Ho paura.
Nudzę się.|Mi annoio.
Tęsknię za tobą.|Mi manchi.
Jestem z ciebie dumny/dumna.|Sono fiero di te.
Potrzebuję pomocy.|Ho bisogno di aiuto.
Już mi lepiej.|Sto già meglio.`,
'Walka i przygoda':`
Uważaj na plecy!|Attento alle spalle!
Za mną!|Seguitemi!
Schowaj się!|Nasconditi!
Nie ruszaj się!|Non muoverti!
Odwagi!|Coraggio!
Uciekajmy!|Scappiamo!
Poddaj się!|Arrenditi!
Nie boję się ciebie.|Non ho paura di te.
Udało się!|Ce l'abbiamo fatta!
Jeszcze jeden wysiłek!|Ancora uno sforzo!
Coś się tam rusza.|Là si muove qualcosa.
Jestem gotowy/gotowa.|Eccomi, andiamo!
Trzymaj się!|Tieni duro!
Szybko, tędy!|Presto, di qua!`,
'Dom i umawianie się':`
O której się spotykamy?|A che ora ci vediamo?
Dziś wieczorem nie mogę.|Stasera non posso.
Może jutro?|Che ne dici di domani?
Czekam na ciebie na dole.|Ti aspetto giù.
Zadzwonię później.|Ti chiamo dopo.
Zaraz przyjdę.|Arrivo subito.
Jestem prawie gotowy/gotowa.|Sono quasi pronto.
Świetny pomysł!|Ottima idea!
Kto zmywa naczynia?|Chi lava i piatti?
Czuj się jak u siebie.|Fai come a casa tua.
Zostań jeszcze chwilę.|Resta ancora un po'.
Do zobaczenia wkrótce.|A presto.`};
const ZW=[];for(const t in Z)Z[t].trim().split('\n').forEach((l,i)=>{const[pl,it]=l.split('|');ZW.push({id:t.slice(0,4)+i,t,it,pl})});

/* odpowiedzi: pytanie|po polsku|dobra odpowiedź|po polsku|zła|zła */
const OD=`
Come sta?|Jak się pan/pani ma?|Bene, grazie. E Lei?|Dobrze, dziękuję. A pan/pani?|Sono le tre.|A destra.
Di dove sei?|Skąd jesteś?|Sono polacco, di Varsavia.|Jestem z Polski, z Warszawy.|Sono stanco.|Ho trent'anni.
Quanti anni hai?|Ile masz lat?|Ho quarant'anni.|Mam czterdzieści lat.|Sono quarant'anni.|Ho due euro.
Che ore sono?|Która godzina?|Sono le sette e mezza.|Jest wpół do ósmej.|È lunedì.|Costa sette euro.
Che lavoro fa?|Czym się pan/pani zajmuje?|Lavoro in un ufficio.|Pracuję w biurze.|Vado in ufficio domani.|Fa freddo.
Che tempo fa?|Jaka jest pogoda?|Piove da stamattina.|Pada od rana.|Non ho tempo.|È tardi.
Dov'è il bagno?|Gdzie jest toaleta?|In fondo a sinistra.|Na końcu po lewej.|Alle nove.|Con la carta.
Quanto costa?|Ile kosztuje?|Dodici euro.|Dwanaście euro.|Dodici anni.|Alle dodici.
Come paga?|Jak pan/pani płaci?|Con la carta, per favore.|Kartą, proszę.|Con il latte.|Con mia sorella.
Ti piace il caffè?|Lubisz kawę?|Sì, ma senza zucchero.|Tak, ale bez cukru.|Sì, a piedi.|No, è chiuso.
Cosa prende da bere?|Co podać do picia?|Un bicchiere d'acqua.|Szklankę wody.|Una bistecca.|Un biglietto.
Quando parte il treno?|Kiedy odjeżdża pociąg?|Tra dieci minuti.|Za dziesięć minut.|Dieci euro.|Da Roma.
Dove abiti?|Gdzie mieszkasz?|In centro, vicino alla chiesa.|W centrum, koło kościoła.|Con il treno.|Abito dieci minuti.
Hai fratelli?|Masz rodzeństwo?|Sì, una sorella.|Tak, siostrę.|Sì, due gatti.|No, sono in ritardo.
Perché sei in ritardo?|Dlaczego się spóźniasz?|Ho perso l'autobus.|Autobus mi uciekł.|Ho una sorella.|Mi piace il mare.
Vuoi venire al cinema?|Chcesz iść do kina?|Volentieri! A che ora?|Chętnie! O której?|Sì, era buonissimo.|No, sono polacco.
Che cosa ti fa male?|Co cię boli?|Mi fa male la schiena.|Bolą mnie plecy.|Mi fa piacere.|Fa caldo.
Posso aiutarla?|Czy mogę panu/pani pomóc?|Sì, cerco una farmacia.|Tak, szukam apteki.|Sì, sono una farmacia.|No, è a destra.
Con chi vai in vacanza?|Z kim jedziesz na wakacje?|Con i miei amici.|Z przyjaciółmi.|Con la macchina.|In agosto.
Come vai al lavoro?|Jak jeździsz do pracy?|In bicicletta.|Rowerem.|Alle otto.|Sono le otto.
Di che colore è la porta?|Jakiego koloru są drzwi?|È verde.|Są zielone.|È aperta.|È di legno.
Com'era il film?|Jaki był film?|Bello, ma troppo lungo.|Ładny, ale za długi.|Domani sera.|Al cinema.
Chi è quella donna?|Kim jest ta kobieta?|È mia zia.|To moja ciocia.|È mio zio.|È una mela.
Che giorno è oggi?|Jaki dziś dzień?|È venerdì.|Jest piątek.|È mezzogiorno.|È aprile.
Hai fame?|Jesteś głodny/głodna?|Sì, mangiamo qualcosa!|Tak, zjedzmy coś!|Sì, ho sete di pane.|No, ho dieci anni.
Ha una camera libera?|Czy jest wolny pokój?|Sì, per quante notti?|Tak, na ile nocy?|Sì, per due caffè.|No, a sinistra.
Scusi, è lontano il castello?|Przepraszam, czy zamek jest daleko?|No, cinque minuti a piedi.|Nie, pięć minut pieszo.|No, cinque euro.|Sì, è molto vecchio.
Cosa fai domani?|Co robisz jutro?|Vado al mare.|Jadę nad morze.|Sono andato al mare.|È martedì.
Cosa hai fatto ieri?|Co robiłeś/robiłaś wczoraj?|Ho dormito fino a tardi.|Spałem/spałam do późna.|Dormo domani.|Andrò a scuola.
Ti va un gelato?|Masz ochotę na lody?|Sì, al limone!|Tak, cytrynowe!|Sì, a Roma.|No, ho un gatto.
Chi bussa alla porta?|Kto puka do drzwi?|Sono io, apri!|To ja, otwórz!|È chiusa a chiave.|La porta è rossa.
Hai visto le mie chiavi?|Widziałeś/widziałaś moje klucze?|Sono sul tavolo.|Są na stole.|Sono le due.|Sono contento.
Come si chiama il tuo cane?|Jak się wabi twój pies?|Si chiama Argo.|Wabi się Argo.|Chiama domani.|È un gatto.
Grazie mille!|Wielkie dzięki!|Prego, figurati!|Proszę, nie ma za co!|Buonanotte ieri.|Per favore!
In bocca al lupo!|Powodzenia!|Crepi!|Nie dziękuję! (tak się odpowiada)|Prego!|Buon appetito!
Buon appetito!|Smacznego!|Grazie, altrettanto!|Dziękuję, nawzajem!|Crepi!|Piacere!
Permesso?|Można?|Avanti, entra!|Proszę, wejdź!|Scusa, esci ieri!|Quanto costa?
Pronto, chi parla?|Halo, kto mówi?|Sono Marco, ciao!|Tu Marco, cześć!|Parlo italiano.|Sono pronto.
Quanto resta in città?|Jak długo zostaje pan/pani w mieście?|Solo due giorni.|Tylko dwa dni.|Solo due euro.|Due giorni fa.
Preferisci il tè o il caffè?|Wolisz herbatę czy kawę?|Preferisco il tè.|Wolę herbatę.|Sì, preferisco.|Il tè è lì ieri.`.trim().split('\n').map((l,i)=>{const[q,qp,a,ap,...z]=l.split('|');return{id:'od'+i,q,qp,a,ap,z}});
Object.assign(RZECZY,{TEM});window.ZWROTY={ZW,OD};
}
