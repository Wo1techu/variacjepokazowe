# ItalianoVero

Kurs włoskiego w formie gry RPG: https://wo1techu.github.io/variacjepokazowe/

Osiem włoskich miast w rzucie izometrycznym, 40 lekcji jako spotkania z ludźmi, 8 pojedynków powtórkowych, fiszki z powtórkami w odstępach, 12 gier i 4 poziomy trudności. Świat jest średniowieczny, a rzeczy w nim można klikać: podświetlają się, podają włoską nazwę i trafiają do dziennika 194 słówek. Portal prowadzi też do zamku z ogrodem i do lochów, gdzie stwory pokonuje się znajomością słówek. Do domów można wejść: w izbach czekają gospodarze i nowe rzeczy. W walce zmieniają się zadania (słowo, luka w zdaniu, szyk, słuch, rodzajnik, pary), a zegar premiuje szybkie odpowiedzi. Cały plan nauki jest w [PLAN.md](PLAN.md).

Strona nie wymaga budowania. Lokalnie: `python3 -m http.server`, potem http://localhost:8000.

## Pliki

| Plik | Co zawiera |
|---|---|
| `gra/kurs1.js`, `gra/kurs2.js` | Treść lekcji i pojedynków; opis zapisu na początku `kurs1.js` |
| `gra/tresc.js` | Pierwsze fiszki (lekcje 1–2) i zamiana treści na dane gry |
| `gra/slowa.js` | Słówka, odmiana czasowników i liczby do gier |
| `gra/rzeczy.js` | Słówka do klikania w świecie i w kreatorze bohatera |
| `gra/wiecej.js` | 239 słów spoza mapy (czynności, cechy, ludzie, ciało, czas), 102 zwroty i 40 pytań z odpowiedziami |
| `gra/zadania.js` | Dodatkowe zadania walki i gry w zwroty: litery, zwrot, odpowiedź, przeciwieństwo, liczba, intruz, pamięć, nowe słowo |
| `gra/dziennik.js` | Klikanie w rzeczy, dziennik słówek, prośby mieszkańców, kreator bohatera |
| `gra/stan.js` | Zapis, powtórki, poziomy i kod do przenoszenia zapisu |
| `gra/ui.js`, `gra/styl.css` | Okna, lekcje, pojedynki, gry, mapa |
| `gra/silnik.js`, `gra/miasta.js`, `gra/budowle.js`, `gra/postacie.js`, `gra/swiat.js` | Świat 3D rysowany w całości kodem |
| `gra/farby.js` | Faktury, liście, filtr obrazu i ramy okien |
| `gra/malowane.js`, `gra/obrazy.js`, `gra/ludzie.js` | Malowane Ortisei i Wenecja: obrazy domów, rzeczy, zwierząt i ludzi ustawione w miejscu brył |
| `gra/lalka.js`, `gra/lalka_obrazy.js` | Bohater jako lalka ze stawami: stopa oparta o ziemię stoi w jednym miejscu mapy, ręce i tułów pracują osobno |
| `gra/kon.js`, `gra/kon_obrazy.js` | Malowany koń pod siodłem: widok z przodu i z tyłu, nogi zginane w stawach (obrazy składa kon.py) |
| `gra/glos.js`, `gra/glosy.js`, `gra/glosy/*.mp3` | Głosy lektorów (ElevenLabs): odtwarzacz, indeks „tekst → plik, początek, długość” i nagrania. Ceny powyżej stu, opis bohatera i część czasów składa się z kawałków. Tekst bez nagrania czyta włoski głos przeglądarki, jeśli jest. Zmiana włoskiego zdania w treści wymaga nowego nagrania |
| `gra/miejsca.js`, `gra/stwory.js` | Zamek, ogród, lochy, przedmioty i stwory |
| `gra/wnetrza.js` | Izby za drzwiami domów: siedem rodzajów wnętrz |
| `gra/malowane_stwory.js`, `gra/stwory_obrazy.js` | Malowane stwory i przeciwnicy z miast, po cztery klatki |
| `gra/historia.js` | Historia bohatera: 14 scen z wyborami; zapis scen opisany na początku pliku |
| `gra/spotkania.js` | Szesnaście rozmów z przechodniami (po dwie osoby w mieście) |
| `gra/atrakcje.js` | Po co jest każde miasto: mistrz z zajęciem i podarunkiem, ciekawostki, paszport z pieczęciami, powody wejścia do domów |
| `gra/karty.js` | Scopa w karczmie: karty, przeciwnicy, rozmowy przy stole, lekcja gry i podpowiedź przy każdym ruchu |
| `gra/rola.js`, `gra/odegraj.js` | Rozmowy na niby: 11 scenek (format opisany na początku `rola.js`) i ich odgrywanie: z wyborem lub pisaniem, z pamięci, z zamianą ról |
| `gra/cechy.js` | Karta bohatera: pięć cech, dziesięć umiejętności i to, co dają w walce, sklepie i nauce |
| `gra/kuznia.js` | Cztery zabawy językowe: kuźnia czasowników, łańcuch słów, krosno zgody, most przyimków. Listy pytań, powtórki w odstępach, te same pytania w walce |
| `gra/ksiazki.js`, `gra/czytelnia.js` | 18 książek (26 tekstów po kilkanaście zdań) z lukami, tłumaczeniem i słówkami; czytanie i zadania po tekście. Format opisany na początku `ksiazki.js` |
| `gra/zdania.js` | Zdania z poznanych słów: gotowe zdania i wzory, z których gra układa nowe |
| `gra/zbroja.js`, `gra/cuore_obrazy.js` | Zbroja, hełm i tarcza; obrazy Chiary i Malacody |
| `gra/przygoda.js`, `gra/rozmowy.js` | Odtwarzanie scen, rozmowy (wybór lub własne pisanie), kowal, misje, Księga przygód |
| `gra/zagadki.js`, `gra/bron.js` | 62 zagadki po włosku; miecze i łupy z cenami |
| `gra/kartki.js`, `gra/muzyka.js`, `gra/muzyka/*.mp3` | 40 zdań na spadających kartkach i 38 kwestii przechodniów; cicha muzyka w tle (miasta, lochy), która przycicha, gdy ktoś mówi |
| `vendor/three.min.js` | three.js r128 (licencja MIT) |

## Zmiany w treści

Postęp jest przypisany do identyfikatorów zwrotów. W lekcji mają one postać `l<numer>-<kolejność>`, więc nowe linie `C` dopisuj na końcu lekcji, a istniejących nie przestawiaj. Identyfikatorów pierwszych fiszek w `tresc.js` ani identyfikatorów słówek w `rzeczy.js` też nie zmieniaj.

Postęp jest zapisany tylko w przeglądarce. Kod w Opcjach przenosi go na inne urządzenie.
