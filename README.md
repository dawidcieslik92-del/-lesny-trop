# -lesny-trop
Przeglądarkowa gra 3D o grzybobraniu

## Leśny Trop
Prototyp 0.2.0, przeglądarkowe grzybobranie dla jednej osoby. Otwórz dist/index.html w przeglądarce. Gra działa bez instalacji. Uruchom testy poleceniem node test.cjs.

WASD lub drążek steruje ruchem. Przeciąganie obraca widok. Shift lub Bieg pozwala uciekać, E zbiera i oddaje przedmioty, P zatrzymuje grę. Runda trwa cztery minuty. W koszyku mieści się osiem grzybów. Borowik, koźlarz i złoty borowik dają przy sprzedaży odpowiednio 10, 6 i 50 pkt. Butelki, opony i puszki dają po 3 pkt przy wyrzuceniu do pojemnika obok skupu.

Pajęczyna zasłania widok, komary wymuszają drapanie, korzeń może rozsypać zbiory, a deszcz zwiększa poślizg. Dzik i rój rozpoczynają pościgi. Wdepnięcie w odchody wywołuje komentarz z przekleństwem. Synteza mowy zależy od przeglądarki. Grafika 2,5D z fotorealistycznymi teksturami i stałą mapą. Do weryfikacji na fizycznych telefonach.

## Zmiany w 0.2.0

Przesunięcie palcem w prawo obraca kamerę w prawo. W lewo działa symetrycznie. Testy obejmują oba kierunki. Strzałki na klawiaturze pozostają bez zmian.

Katalog dist zawiera cztery lokalne tekstury WebP wygenerowane do gry. Podłoże jest rzutowane perspektywicznie. Pnie, roślinność i obiekty to płaskie obrazy w przestrzeni. Dalszy plan to panorama. Przy przenoszeniu wersji offline zachowaj cały katalog dist.
