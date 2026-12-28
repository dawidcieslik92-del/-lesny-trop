# Leśny Trop 0.9.0 • 28 grudnia 2026

## Aktualizacja 0.9.0 — survival i sklep
- Solo bez limitu czasu, około 180×182 m lasu (ok. 57% większa powierzchnia niż wcześniej), 188 slotów grzybów losowanych od nowa przy wejściu. Po ścięciu odnowa w innej lokalizacji po 30–75 s aktywnej gry; recykling slotów ogranicza zużycie pamięci. Pojedynki i turnieje zachowują swoje zegary, pulę i granice.
- Dzik ostrzega w promieniu 12 m, daje 3,5 s na reakcję, goni z prędkością 3 m/s maks. 8 s. Po ataku odpuszcza na 25 s; globalna ochrona przez 6 s. Nie goni do parkingu. Słupki odsunięto z obrysów budynków, dachu i pojemnika.
- Solo: cztery segmenty zdrowia, atak dzika zabiera jeden; trujące okazy także mogą zabrać segment jako dotychczasowa kara w grze (zaokrąglona do 25%). Przy zerze koniec wyprawy. Uzupełnianie przez plaster za 9 monet, nie kanapkę. Spowolnienie ruchu do 60% przy pustych wskaźnikach głodu i wody, wolniejszy ubytek zasobów w solo. Włącznik biegu rozróżnia stan aktywacji, sprint i odpoczynek.
- Skup: cennik bazowy według gatunku, premia noża oraz informacja o PD. Co 100 PD poziom; poziomy 2–4 odblokowują kolejne warianty, bez samoczynnego zwiększania statystyk. Ekwipunek umożliwia przełączanie zakupionych wariantów. Dodano 15 typów nowych przedmiotów (w tym plaster) z realistycznym atlasem items-extra.webp: kosze 22/36/64 miejsca, koszulki/kamizelka, nakrycia głowy, spodnie, buty i plecaki. Bonusy z jednego slotu nie sumują się. Zachowano dawne zakupy, salda i PD. Zapis samej wyprawy nie jest trwały; powrót do menu rozpoczyna nową mapę.
- Usunięto nieproporcjonalne nogi w widoku FPP, zachowano animacje rąk, grzybobrania, pojemnika i GPS.
- Testy obejmują 1000 odrodzeń bez rozrostu listy obiektów, granice mapy, brak nakładania słupków, cztery trafienia i śmierć, cennik, zakupy, zmianę wyposażenia, zdrowie i osobny tryb czasowy.

## Aktualizacja 0.8.0
- Ekwipunek podzielony na zakładki: Wyposażenie (ubranie i sprzęt), Noże, Prowiant, Zbiory, Odpady, Materiały. Ilustracje rzeczywistych typów przedmiotów, wspólny atlas items.webp oraz dotychczasowe tekstury grzybów i odpadów. Sklep ma osobne grupy i analogiczne ilustracje.
- Widoczny przycisk Widok 1× / Lornetka 3× / Odsuń 1×. Otwarcie okna, Escape podczas zoomu i zmiana orientacji wyłączają przybliżenie. Zabezpieczono gesty przeglądarki również w oknach; istniejące powiększenie Safari można wyłączyć gestem lub ustawieniem 100%.
- PWA: manifest, oryginalna ikona, tryb standalone, service worker z sieciowym pierwszeństwem oraz instrukcja dodawania ikony na iOS i Androidzie. Pamięć lokalna może być odrębna pomiędzy Safari i aplikacją na ekranie początkowym. Nie ma jeszcze kont ani synchronizacji chmurowej.
- Test fizycznego iPhone'a i faktyczne dodanie do jego ekranu początkowego pozostają do wykonania przez użytkownika.

## Aktualizacja 0.7.1
- Repelent wycofany ze sklepu i ekwipunku, ponieważ owady są wyłączone. Dawne zakupy mają automatyczny jednorazowy zwrot 120 monet przy wczytaniu lokalnego profilu; miejsce w ekwipunku zajmuje istniejąca lornetka.

## Aktualizacja 0.7.0
- Wspólny pakiet: nowe menu startowe (solo, pojedynek, zaproszenie znajomego, turnieje), oddzielne panele sklepu, skupu, odpadów, plecaka i ustawień. X i Escape zamykają okna; wybór trybu przed wejściem na mapę.
- NippleJS 0.10.2 (MIT), lokalna biblioteka; regulacja czułości ruchu i kamery, martwej strefy, przezroczystości. Domyślna czułość kamery 65%, martwa strefa 15%; zapis ustawień lokalny.
- Oba auta na z=-4.5, za punktem startowym, nie zasłaniają stoisk. Dzik jedynym aktywnym zwierzęciem. Model Mint z animacjami Idle/Walk/Run/Attack wczytywany przed gotowością WebGL; obrót w stronę gracza i animacja ataku.
- Modele dzika oraz handlarzy lokalne w dist/animals; importer waliduje je i kopiuje transcoder. LAN serwuje również GLB, manifest i WASM.
- Testy npm test oraz tournament/client-test.cjs przeszły. Chromium: mobilny viewport 390×844, jednoczesne dwa dotyki, X, sklep, sprzedaż, WebGL i widok dzika z dwóch stron. Fizyczny iPhone i połączenie LTE nadal do sprawdzenia.
- Publiczne wydanie GitHub Pages: https://dawidcieslik92-del.github.io/-lesny-trop/ . Osobny hosting PHP turniejów nadal niewdrożony; opcja w menu publicznej wersji informuje o tym. Wariant PHP zachowuje obsługę turniejów. Wersja ChatGPT Sites to odrębna starsza publikacja.

---

Punkt wznowienia pracy. Repozytorium prywatne dawidcieslik92-del/-lesny-trop, gałąź main. Osobny projekt od Pogranicza i od.nowa. Przed zmianami porównaj ten dokument z ostatnimi commitami, zachowaj zmiany użytkownika, po testach aktualizuj dokument i zapisuj na GitHub. Kierunek zaakceptowany do pierwszych prób, Dawid chce teraz grać i zgłaszać poprawki. Oryginalna polska gra FPP o grzybobraniu, realizm lasu, bez kopiowania cudzej gry.

## Gdzie grać i co wdrażać

- Adres dla znajomych https://lesny-trop-grzybobranie.awareember128.chatgpt.site . Użytkownik zaakceptował dostęp dla każdego z linkiem. To osobne wdrożenie katalogu dist na ChatGPT Sites. Commit na GitHub sam nie publikuje zmian. Zweryfikuj aktualny dostęp i wdrożenie po zmianach. Bez własnej domeny i bez kont graczy. Postęp solo w localStorage trop3.
- Przed pierwszym krokiem otwórz menu i Pojedynek 1 na 1. Bot rusza od razu. Gracz otwiera tworzenie pokoju i dołączanie przez 6 cyfr. Klient online używa PeerJS i STUN bez TURN. W sieci lokalnej można użyć node lan.cjs. W pojedynku 4 minuty, podstawowe wyposażenie, osobne zbiory na identycznej mapie, dla ludzi wymiana wyników bez pozycji. Bot ma własną kopię jadalnych okazów, znacznik GPS i worek 10 sztuk. Idzie do najbliższego okazu i sprzedaje w skupie. Nie symuluje jeszcze kolizji, kondycji ani zagrożeń. Nie zastępuje człowieka automatycznie.
- Osobny build PHP do zamkniętych prób 2–8 osób. Brak wdrożenia na Getspace. Zgłoszenie 9921352 potwierdza możliwość subdomeny. Sprawdzić aktualne HTTPS, PHP 8.1+, blokowanie plików i ograniczenia ruchu. Nie zmieniaj strony gabinetu. Użyj tournament/INSTALACJA.txt i po teście usuń sprawdz.php. Kod lub lista pokoi, limit i start przez gospodarza. Tryby liczby, utargu, różnorodności, sprzątania i wyścigu do 250/500/1000/1500 g zadanego gatunku. Serwer generuje mapę na start, wspólne zbiory i pozycje rywali na GPS. Biom losowy, liściasty, iglasty lub mieszany. 100–188 grzybów zależnie od ustawień. Brak stałych kont, powrotu po rozłączeniu i pełnej kontroli ruchu. Przed otwartymi zawodami dodać limity prób kodu i testy obciążenia.

## Stan gry

- Wersja 0.6.2 poprawia parking. WebGL używa modeli z src/parking.js, z kołami na poziomie żwiru i cieniami kontaktowymi. Słupki, znaki, sklepik, skup i kosz korzystają z bufora głębokości. Tryb Canvas zachowuje płaskie auta z cieniami pod oponami. Testuj z parkingu i od strony lasu.

- Start na parkingu. Solo 120 grzybów tylko w lesie, w tym trujące i złoty borowik, rozstaw co najmniej 8 m. Masa skaluje model, cena za sztukę. Po cięciu znika cień i zostaje trzon. Atlas fikcyjny. Śmieci w osobnym worku. Odzysk z pojemnika przy skupie odblokowuje zakup noża leśnika.
- Sklep przy skupie, poziomy i monety, pojemność 10/18/28/46, prowiant, lornetka 3× pod L, ekwipunek kafelkowy z sylwetką. Ostrze wybierane w plecaku jest widoczne w animacji. GPS w telefonie M, plecak B, menu P. Dwa drążki na ekranach dotykowych. Ruch, picie, cięcie, stopy, telefon i sprzedaż z dzwonkiem. Pajęczyny, odchody, dzik, korzenie, deszcz, głód i pragnienie. Uciekające zwierzęta są symulowane lokalnie.
- dist/index.html zawiera logikę i HUD. src/forest.js buduje się do dist/forest.js. dist/hiker.js, trail.js, wildlife.js i style edytuj bezpośrednio. Grafika mieszana WebGL 2, tekstury i obrazy 2D, awaryjne Canvas. Źródła i licencje w dist/NOTICE.txt. Serwer PHP w tournament. Nie edytuj generowanego build/turniej.
- Testy i budowa według README. Wykonano npm test, test UI turnieju, PHP z wieloma procesami i 5 trybami, lokalne próby przeglądarkowe WebGL, telefonu i bota. Test bota ze skróconym zegarem dał 194 pkt. Nie potwierdzono połączenia dwóch niezależnych sieci mobilnych.

## Następne kroki

1. Zebrać uwagi Dawida po rozgrywce, sprawdzić płynność i sterowanie na fizycznym iPhonie oraz zestawienie pokoju Wi-Fi ↔ LTE. Priorytetem jest naturalne światło, skala i spójność lasu, grzybów i postaci.
2. Przetestować pełny turniej na osobnym adresie HTTPS po ustaleniu hostingu. Dążyć do jednej wersji z wyborem trybu i wspólną mapą dla ludzi. Sprawdzić synchronizację pozycji, widoczność rywali i rozłączenia.
3. Po testach dostroić trudność bota, uwzględnić przeszkody, zmęczenie i błędy rozpoznawania. Nie zmieniać prywatności GitHub ani nie kupować domeny.

## Prace po 0.6.2 — nieopublikowane

Commit 4291a03c2e99e0a27369a5d7938b22eb2f5ea7f4 dodaje przestrzenne drewniane stanowiska skupu i sklepiku w src/parking.js. Przed wydaniem sprawdzić orientację wejścia, dachy, kolizje i wydajność, przebudować dist/forest.js i uruchomić testy. Nie wykonano jeszcze budowy ani testów wizualnych. Następnie model dzika 3D.

## Obowiązkowy kierunek grafiki — decyzja użytkownika

Wszystkie zwierzęta, nie tylko dzik, muszą otrzymać pełne modele 3D w trybie WebGL. Dotyczy każdego obecnego i przyszłego gatunku. Płaskie billboardy nie są akceptowane jako docelowe modele. Zachować naturalne proporcje, animacje, zachowania i wydajność mobilną. Przed wydaniem zinwentaryzować wszystkie gatunki, sprawdzić modele z różnych stron i przebudować klienta. Tryb awaryjny Canvas pozostaje osobnym trybem zgodności.

## Zweryfikowani kandydaci modeli zwierząt (CC0)

- Dzik: https://3dassets.dev/assets/fps-survival-forest-outpost-creature-boar-2eae041a — GLB https://cdn.3dassets.dev/assets/32710/v1/model.glb, 166 KB, idle/head-turn, brak animacji biegu.
- Lis Red Fox, sarna Roe Deer, zając European Brown Hare: https://mint.gg/free-3d-models/collection/forest-and-woodland-animals/realistic — statyczne GLB CC0, odpowiednio 1.7/1.9/2.6 MB. Nie kupować animacji. Weryfikacja wizualna, pobranie i rigowanie nadal wymagane. Preferować gotowe darmowe animowane alternatywy przed własnym rigowaniem. Wszystkie modele lokalnie w dist po imporcie, bez zależności od CDN w wydaniu.

## Kryteria importu gotowych bibliotek

Gotowe darmowe biblioteki są podstawową metodą budowy całego świata. Każde zwierzę musi mieć animowany model 3D, naturalne proporcje, idle/walk/run oraz attack dla agresywnych gatunków. Statyczne modele nie są docelowe. Quaternius Ultimate Animated Animal Pack (https://poly.pizza/bundle/Animated-Animal-Pack-ILAPXeUYiS) potwierdzony CC0, glTF, lis i jeleń, ponad 12 animacji; rezerwowy ze względu na stylizację. Forest Boar Indie Forge ma tylko idle/head-turn, nie spełnia wymagań. Nie publikować zamienników bez testu wizualnego i animacji.



