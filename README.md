# ItalianoVero

Kurs włoskiego w formie gry RPG: https://wo1techu.github.io/variacjepokazowe/

Osiem włoskich miast w rzucie izometrycznym, 40 lekcji jako spotkania z ludźmi, 8 pojedynków powtórkowych, fiszki z powtórkami w odstępach, 6 gier i 4 poziomy trudności. Cały plan nauki jest w [PLAN.md](PLAN.md).

Strona nie wymaga budowania. Lokalnie: `python3 -m http.server`, potem http://localhost:8000.

## Pliki

| Plik | Co zawiera |
|---|---|
| `gra/kurs1.js`, `gra/kurs2.js` | Treść lekcji i pojedynków; opis zapisu na początku `kurs1.js` |
| `gra/tresc.js` | Pierwsze fiszki (lekcje 1–2) i zamiana treści na dane gry |
| `gra/slowa.js` | Słówka, odmiana czasowników i liczby do gier |
| `gra/stan.js` | Zapis, powtórki, poziomy i kod do przenoszenia zapisu |
| `gra/ui.js`, `gra/styl.css` | Okna, lekcje, pojedynki, gry, mapa |
| `gra/silnik.js`, `gra/miasta.js`, `gra/postacie.js`, `gra/swiat.js` | Świat 3D rysowany w całości kodem |
| `vendor/three.min.js` | three.js r128 (licencja MIT) |

## Zmiany w treści

Postęp jest przypisany do identyfikatorów zwrotów. W lekcji mają one postać `l<numer>-<kolejność>`, więc nowe linie `C` dopisuj na końcu lekcji, a istniejących nie przestawiaj. Identyfikatorów pierwszych fiszek w `tresc.js` też nie zmieniaj.

Postęp jest zapisany tylko w przeglądarce. Kod w Opcjach przenosi go na inne urządzenie.
