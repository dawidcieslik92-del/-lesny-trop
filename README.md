# Leśny Trop 0.9.0

[Stan projektu i dalsze kroki](docs/PROJECT_STATE.md)
Grzybobranie z widokiem pierwszoosobowym. Samotna wyprawa nie ma limitu czasu: eksploruj większy las, zbieraj odrastające grzyby i dbaj o cztery segmenty zdrowia. Pojedynek nadal trwa cztery minuty. Kompas znajduje się u góry po prawej. Osobna strzałka pokazuje kierunek do straganu. Kosz na śmieci znajdziesz obok niego.

## Start

- Na komputerze rozpakuj cały ZIP. Plik dist/index.html działa bez instalacji w trybie 2,5D. Zachowaj wszystkie pliki w folderze dist.
- Dla pełnej grafiki i gry na telefonach uruchom na komputerze z Node.js 22 lub nowszym plik Gra-WiFi.cmd (Windows) albo polecenie node lan.cjs w katalogu projektu. Otwórz adres wyświetlony w terminalu na obu urządzeniach. Korzystaj z zaufanej sieci domowej. Serwer nasłuchuje na porcie 8080, używa HTTP i działa do zamknięcia okna. Nie przekierowuj portu na internet.
- Gra dla każdego z linkiem działa też bez instalacji pod adresem https://dawidcieslik92-del.github.io/-lesny-trop/
- Telefon obsługuje dwa drążki. Lewy porusza postacią, prawy obraca kamerę i pozwala spojrzeć pod nogi. Dotknięcie lasu nie steruje kamerą. Na komputerze użyj WASD, strzałek w lewo i prawo lub przeciągania myszą, E do akcji, Shift do biegu i P do menu. Menu zatrzymuje tylko rundę solo.

Na iPhonie otwórz adres gry w Safari, wybierz Udostępnij → Dodaj do ekranu początkowego i zatwierdź. Na Androidzie użyj opcji instalacji Chrome. Gra uruchomi się z ikony jako PWA, bez App Store.

Ikona plecaka przy kompasie lub klawisz B otwiera ekwipunek. Pod ikoną widać zajęte miejsca. Plecak ma wydzielone zakładki Wyposażenie, Noże, Prowiant, Zbiory, Odpady i Materiały, z realistycznymi ilustracjami. Przycisk widoku pod GPS umożliwia powrót z lornetki 3× do 1×; w ustawieniach można zresetować widok. Przycisk z trzema kreskami otwiera menu gry.

## Rozwój

Zaczynasz na parkingu. Grzyby rosną wyłącznie w lesie. Wielkość zależy od masy, a cena od gatunku i noża. Odpady odkładaj do osobnego worka. Po wyrzuceniu ich do kosza odzyskane materiały pozwalają kupić nóż leśnika. Ostrze wybierzesz w plecaku. Lornetka (L) przybliża obraz trzykrotnie. Zwierzęta reagują lokalnie na graczy.

Dotknięcie salda pokazuje ceny. Na zakupy podejdź do sklepiku obok skupu. Przy sprzedaży otrzymujesz monety, wynik i doświadczenie. Co 100 PD awansujesz. Nożyk zwiększa zapłatę o 25% po zaokrągleniu. W sklepie wybierasz pojemniki na 18, 22, 28, 36, 46 oraz 64 sztuki (część wymaga wcześniejszego zakupu i poziomu). W plecaku możesz przełączać posiadane warianty ubrania, obuwia, pojemników i plecaków; bonusy jednego slotu nie sumują się. Wyższe poziomy odblokowują kolejne warianty. Buty pomagają w deszczu, a lupa ostrzega przed niejadalnymi okazami. Repelent jest czasowo wycofany do powrotu owadów; właściciele otrzymują jednorazowy zwrot 120 monet. Kolejne rundy zachowują pieniądze, rekord, PD i wyposażenie w pamięci tej przeglądarki pod tym samym adresem. Nie ma synchronizacji kont.

Atlas zawiera 6 zwykłych gatunków na sprzedaż, złotego borowika i 4 gatunki karane. Zebranie niejadalnego okazu odbiera maksymalnie 10 PD, 5 monet i 5 pkt. Salda nie spadają poniżej zera. Śmieci dają po 3 pkt przy wyrzuceniu. To fikcyjna gra z uproszczonymi modelami. Nie oceniaj na jej podstawie bezpieczeństwa prawdziwych grzybów.

## Pojedynek

Na ekranie startowym wybierz Pojedynek albo Graj ze znajomym. Wybierz Bot, aby grać bez połączenia z drugim urządzeniem, albo Gracz, żeby otworzyć pokój. Pierwszy gracz tworzy pokój i podaje drugiemu sześciocyfrowy kod. Drugi wpisuje go i wybiera Dołącz. Obaj używają tej samej wersji i trybu połączenia. Wynik widać na żywo. Każdy ma identyczną mapę, osobne zbiory i podstawowy sprzęt. Zamiast czasu dzik odbiera punkty. Po meczu wróć do menu głównego.

- Serwer domowy łączy graczy przez Wi-Fi bez zewnętrznej sygnalizacji. Adres z terminala działa w tej samej sieci. Sieci gościnne mogą blokować połączenia między urządzeniami.
- Poza serwerem domowym gra oferuje eksperymentalne WebRTC przez PeerJS Cloud i STUN. Połączenie jest nawiązywane dopiero po utworzeniu pokoju lub dołączeniu. Udostępniaj kod wyłącznie znajomemu. Obie osoby otwierają ten sam link. Brak własnego TURN, więc część sieci może blokować zestawienie połączenia.
- Pojedynek opiera się na wynikach podawanych przez klientów. Nie jest przeznaczony do publicznego rankingu. Nie synchronizuje awatarów ani podnoszenia wspólnych obiektów.

## Grafika i źródła

Tryb WebGL 2 zawiera teren proceduralny, pnie i grzyby przestrzenne, światło kierunkowe i mgłę. Część obiektów i roślinności to płaskie obrazy. Gdy WebGL 2 jest niedostępne, uruchamia się wariant zgodności. Bieżący tryb sprawdzisz w Menu → Jak grać.

- Interfejs korzysta z Tabler Icons 3.31.0 (MIT) i Barlow Semi Condensed z Fontsource 6.0.1 (OFL). Pliki osadzone w dist/assets.css działają lokalnie. Układ opisują dist/hud.css i dist/interface.css. Joysticki: NippleJS 0.10.2 (MIT) z regulacją czułości, martwej strefy i przezroczystości. Każde okno wyprawy ma przycisk X i obsługuje Esc.
- Three.js 0.180.0 i simplex-noise 4.0.3 do grafiki i terenu. PeerJS 1.5.5 do połączeń. Licencje w dist/NOTICE.txt.
- Poly Haven, CC0, tekstury zmniejszone do WebP z 1K JPG. https://polyhaven.com/a/forest_ground_05 i https://polyhaven.com/a/pine_bark (kolor i normalne OpenGL) oraz https://polyhaven.com/a/forest_leaves_03 (kolor). https://polyhaven.com/license
- Panorama, atlas i tekstury z wersji 0.2 powstały na potrzeby projektu z użyciem generatora obrazów.

Testy logiki i lokalnej wymiany wyników uruchom przez npm test. Do odtworzenia pakietu graficznego użyj npm ci, node scripts/import-wildlife.mjs i npm run build. Modele GLB zapisano lokalnie, aby budowa nie zależała od ich dostawców. Kod aplikacji jest w dist/index.html, dist/hiker.js oraz src/forest.js.

## Wyprawy i turnieje w 0.6

Dotknij minimapy pod kompasem lub wciśnij M, aby wyjąć telefon z GPS. Powtórz gest, żeby go schować. Telefon pokazuje położenie w grze, bez geolokalizacji urządzenia. Animacje postaci działają w warstwie Canvas 2D na pierwszym planie. Spójrz w dół prawym drążkiem, przeciągając mysz lub klawiszem Page Down: niedopracowany widok nóg usunięto; zachowano animacje rąk, przedmiotów i GPS. Dzwonek kasy po udanej sprzedaży możesz wyciszyć w menu niezależnie od głosu.

W turnieju serwer wylicza pulę z liczby graczy obecnych na starcie, czasu i konkurencji. Przy dwóch graczach i dwóch minutach tryb liczbowy ma 128 grzybów, utarg 116, różnorodność 110, a sprzątanie 100. Każda kolejna osoba zwiększa pulę o 8. Gra na 4 minuty dodaje 6, na 8 minut dodaje 12. Czysty las ma też 42–66 odpadów. Na starcie serwer losuje mapę. Skład gatunków zależy od lasu i celu. W wyścigu wagowym pierwszy gracz, który zbierze ustaloną masę wybranego gatunku, wygrywa. W zawodach wszyscy korzystają z worka na 10 okazów.

 Flaga wskazuje start, strzałka pokazuje pozycję i kierunek patrzenia. Pojedynek ma 120 grzybów w stałym układzie. Solo ma do 188 losowo rozmieszczonych okazów, każdy ścięty okaz odradza się w innym miejscu po 30–75 s aktywnej rozgrywki. Gdy nie ma bezpiecznego miejsca, następuje kolejna próba po kilku sekundach. Teren solo powiększono z ok. 144×145 m do 180×182 m. Bieg zużywa kondycję. Marsz i postój ją odbudowują. Głód i odwodnienie zwiększają koszt biegu i spowalniają regenerację; w solo poniżej 50% każdego wskaźnika stopniowo spada prędkość ruchu. Dzik ostrzega od 12 m, czeka 3,5 s przed szarżą, goni maksymalnie 8 s i odbiera jeden segment zdrowia. Po utracie czwartego wyprawa się kończy. Dotknij pasków nad lewym drążkiem, aby otworzyć prowiant. Sklep solo sprzedaje kanapki, wodę, izotonik i plastry (9 monet, +1 segment zdrowia). Kanapka nie leczy. W skupie cennik podaje bazową wartość każdego gatunku oraz premię noża. Każdy uczestnik rywalizacji zaczyna z kanapką, dwiema wodami i izotonikiem.

Statyczny wariant dist zachowuje pojedynek. Aby zbudować wersję PHP ze wspólnymi turniejami, uruchom `node tournament/build.cjs`. Powstanie katalog build/turniej. Instrukcje są w [tournament/INSTALACJA.txt](tournament/INSTALACJA.txt).

Testy lokalne obejmują `npm test` oraz po zbudowaniu `node tournament/client-test.cjs`. Do testu serwera uruchom w katalogu repozytorium na Linuksie poniższe polecenia. Test zmienia zegary pokoi, więc korzysta wyłącznie z osobnego katalogu tymczasowego.

```sh
export TROP_DATA=$(mktemp -d /tmp/trop-test-XXXXXX)
PHP_CLI_SERVER_WORKERS=4 setsid php -S 127.0.0.1:8898 -t build/turniej &
pid=$!
sleep 1
node tournament/test.cjs
kill -- -$pid
```



