# Leśny Trop 0.4.0

Grzybobranie z widokiem pierwszoosobowym. Zbieraj okazy i przed końcem czterech minut oddaj je w skupie. Zegar rusza przy pierwszym kroku. Kompas znajduje się u góry po prawej. Osobna strzałka pokazuje kierunek do straganu. Kosz na śmieci znajdziesz obok niego.

## Start

- Na komputerze rozpakuj cały ZIP. Plik dist/index.html działa bez instalacji w trybie 2,5D. Zachowaj wszystkie pliki w folderze dist.
- Dla pełnej grafiki i gry na telefonach uruchom na komputerze z Node.js 22 lub nowszym plik Gra-WiFi.cmd (Windows) albo polecenie node lan.cjs w katalogu projektu. Otwórz adres wyświetlony w terminalu na obu urządzeniach. Korzystaj z zaufanej sieci domowej. Serwer nasłuchuje na porcie 8080, używa HTTP i działa do zamknięcia okna. Nie przekierowuj portu na internet.
- Podgląd prywatny właściciela działa też bez instalacji pod adresem https://lesny-trop-grzybobranie.awareember128.chatgpt.site
- Telefon obsługuje dwa drążki. Lewy porusza postacią, prawy obraca kamerę i pozwala spojrzeć pod nogi. Dotknięcie lasu nie steruje kamerą. Na komputerze użyj WASD, strzałek w lewo i prawo lub przeciągania myszą, E do akcji, Shift do biegu i P do menu. Menu zatrzymuje tylko rundę solo.

## Rozwój

Sklep otwiera się po dotknięciu poziomu i salda. Przy sprzedaży otrzymujesz monety, wynik i doświadczenie. Co 100 PD awansujesz. Nożyk zwiększa zapłatę o 25% po zaokrągleniu. Kosze mają 8, 14 i 24 miejsca. Buty pomagają w deszczu, lupa ostrzega przed niejadalnymi okazami, a repelent skraca drapanie. Kolejne rundy zachowują pieniądze, rekord, PD i wyposażenie w pamięci tej przeglądarki pod tym samym adresem. Nie ma synchronizacji kont.

Atlas zawiera 6 zwykłych gatunków na sprzedaż, złotego borowika i 4 gatunki karane. Zebranie niejadalnego okazu odbiera maksymalnie 10 PD, 5 monet i 5 pkt. Salda nie spadają poniżej zera. Śmieci dają po 3 pkt przy wyrzuceniu. To fikcyjna gra z uproszczonymi modelami. Nie oceniaj na jej podstawie bezpieczeństwa prawdziwych grzybów.

## Pojedynek

Przed pierwszym krokiem wejdź w Menu → Pojedynek 1 na 1. Pierwszy gracz tworzy pokój i podaje drugiemu sześciocyfrowy kod. Drugi wpisuje go i wybiera Dołącz. Obaj używają tej samej wersji i trybu połączenia. Wynik widać na żywo. Każdy ma identyczną mapę, osobne zbiory i podstawowy sprzęt. Zamiast czasu dzik i pszczoły odbierają punkty. Po meczu wróć do solo przez Nową rundę.

- Serwer domowy łączy graczy przez Wi-Fi bez zewnętrznej sygnalizacji. Adres z terminala działa w tej samej sieci. Sieci gościnne mogą blokować połączenia między urządzeniami.
- Poza serwerem domowym gra oferuje eksperymentalne WebRTC przez PeerJS Cloud i STUN. Połączenie jest nawiązywane dopiero po utworzeniu pokoju lub dołączeniu. Udostępniaj kod wyłącznie znajomemu. Obie osoby muszą mieć dostęp do gry, np. własną rozpakowaną kopię. Prywatny link właściciela nie udostępnia gry innym kontom. Brak własnego TURN, więc część sieci może blokować zestawienie połączenia.
- Pojedynek opiera się na wynikach podawanych przez klientów. Nie jest przeznaczony do publicznego rankingu. Nie synchronizuje awatarów ani podnoszenia wspólnych obiektów.

## Grafika i źródła

Tryb WebGL 2 zawiera teren proceduralny, pnie i grzyby przestrzenne, światło kierunkowe i mgłę. Część obiektów i roślinności to płaskie obrazy. Gdy WebGL 2 jest niedostępne, uruchamia się wariant zgodności. Bieżący tryb sprawdzisz w Menu → Jak grać.

- Three.js 0.180.0 i simplex-noise 4.0.3 do grafiki i terenu. PeerJS 1.5.5 do połączeń. Licencje w dist/NOTICE.txt.
- Poly Haven, CC0, tekstury zmniejszone do WebP z 1K JPG. https://polyhaven.com/a/forest_ground_05 i https://polyhaven.com/a/pine_bark (kolor i normalne OpenGL) oraz https://polyhaven.com/a/forest_leaves_03 (kolor). https://polyhaven.com/license
- Panorama, atlas i tekstury z wersji 0.2 powstały na potrzeby projektu z użyciem generatora obrazów.

Testy logiki i lokalnej wymiany wyników uruchom przez npm test. Do odtworzenia pakietu graficznego i PeerJS użyj npm ci i npm run build. Kod aplikacji jest w dist/index.html oraz src/forest.js.

## Zmiany w 0.4

Dotknij minimapy lub wciśnij M, aby przełączyć widok. Flaga wskazuje start, strzałka pokazuje pozycję i kierunek patrzenia. 48 grzybów w stałym układzie, minimum 8 m między okazami na starcie. Bieg zużywa kondycję. Marsz i postój ją odbudowują. Głód i odwodnienie zwiększają koszt biegu i spowalniają regenerację. Dotknij pasków nad lewym drążkiem, aby otworzyć prowiant. Sklep solo sprzedaje kanapki, wodę i izotonik. Każdy uczestnik rywalizacji zaczyna z kanapką, dwiema wodami i izotonikiem.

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
