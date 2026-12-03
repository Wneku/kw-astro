---
title: Information Gain w SEO. Jak tworzyć treści, które wnoszą coś nowego?
seoTitle: Information Gain w SEO. Jak tworzyć treści, które wnoszą coś nowego? | Kamil Wnęk
description: Czym jest information gain w SEO? Poznaj patent Google, 6 źródeł nowych informacji i 5 metod sprawdzania, czy Twój tekst wnosi więcej niż konkurencja.
pubDate: 2026-12-04T00:00:00+01:00
categories:
  - content-seo
faq:
  - question: Co to jest information gain w SEO w prostych słowach?
    answer: "To informacja, której czytelnik nie dostał z innych tekstów na ten sam temat: własny pomiar, test, korekta błędu, aktualny fakt ze źródła pierwotnego albo decyzja eksperta z uzasadnieniem. Liczy się na poziomie fragmentów, nie całej strony."
  - question: Czy information gain jest czynnikiem rankingowym Google?
    answer: "Google tego nie potwierdził. Istnieje patent o tej nazwie, ale patent nie mówi, czy i gdzie metoda jest używana. Oficjalnie jest co innego: dokumentacja Google z 02.12.2026 zaleca treści “non-commodity” z unikalnym punktem widzenia zamiast powtarzania tego, co jest już w sieci."
  - question: Co opisuje patent Google o information gain?
    answer: Patent US11354342B2, przyznany 07.06.2022, opisuje ocenę nowych dokumentów względem dokumentów już pokazanych użytkownikowi, głównie przez automatycznego asystenta. Model liczy, ile nowej informacji wnosi każdy dokument, i ustala kolejność. Patent nie opisuje porównania strony z top 10 ani liczenia encji.
  - question: Czym information gain różni się od unikalnej treści?
    answer: Information gain oznacza, że tekst dostarcza odbiorcy nowych, przydatnych informacji względem źródeł, z którymi miał już kontakt. Unikalność językowa nie oznacza automatycznie unikalności informacji.
  - question: Czy tekst napisany przez AI może mieć information gain?
    answer: "Tak, jeśli zawiera elementy, których model sam nie wygeneruje: Twoje dane, wynik testu, doświadczenie, aktualny fakt ze źródła pierwotnego. Google ocenia treść, nie narzędzie, ale ostrzega przed treściami, które „mógłby łatwo wytworzyć model generatywny”."
  - question: Jak sprawdzić information gain swojego tekstu?
    answer: Porównaj pytania, atrybuty, ich wartości i konkretne twierdzenia swojego tekstu z konkurencją. Informacje nieobecne lub rzadko występujące w analizowanych źródłach są kandydatami na information gain. Następnie zweryfikuj ich prawdziwość i przydatność dla czytelnika.
  - question: Czym jest information gain score?
    answer: To potoczna nazwa wyniku, który według patentu model przypisuje dokumentowi za ilość nowej informacji. Google nie publikuje takiego wyniku dla stron, a narzędzia, które go podają, liczą własne przybliżenia. Taki wynik może pomóc w porównaniu wersji tekstu, ale nie jest metryką Google.
cover: ../../assets/images/blog/information-gain-w-seo-jak-tworzyc-tresci-ktore-wnosza-cos-nowego/cover.png
coverAlt: lupa, która leży na kartce papieru z wykresem
---

Information gain to nowa, prawdziwa i przydatna informacja, której czytelnik nie dostał z innych źródeł na ten sam temat. Google nie potwierdza go jako czynnika rankingowego, ale w dokumentacji wprost zaleca treści oryginalne zamiast “commodity”. Pokazuję, skąd brać taką informację i jak zmierzyć ją przed publikacją.

<Ramka typ="skrot">

- **Definicja**. Information gain to przyrost informacji ponad to, co odbiorca już widział. Liczy się na poziomie twierdzeń i fragmentów, nie całej strony.
- **Patent i jego granice**. Patent Google opisuje ocenę nowych dokumentów względem dokumentów już pokazanych użytkownikowi. Nie opisuje porównania strony z top 10 ani liczenia encji.
- **Skąd go brać?** Z sześciu źródeł: własnego pomiaru, testu, korekty błędu, aktualizacji ze źródła pierwotnego, warunku brzegowego i decyzji eksperta z uzasadnieniem.
- **Jak sprawdzić?&#x20;**&#x50;ięcioma prostymi testami: pod-pytania, ramka tematu, porównanie atrybutów, konkretne twierdzenia i porównanie fragmentów z konkurencją.

</Ramka>

## Czym jest information gain w SEO?

Information gain to ilość nowej, użytecznej informacji, którą treść wnosi ponad to, co czytelnik już zobaczył w innych źródłach na ten sam temat. Po polsku: przyrost informacji.

Ta definicja ma dwie konsekwencje, o których łatwo zapomnieć.

**Nowość jest względna**. Nie chodzi o to, czy informacja istnieje gdziekolwiek w internecie, tylko o to, czy odbiorca miał ją przed sobą. Ten sam akapit jest nowy dla kogoś, kto przeczytał trzy ogólne poradniki, i powtórką dla kogoś, kto czytał źródło pierwotne.

**Information gain warto analizować na poziomie pojedynczych twierdzeń i fragmentów, a nie tylko całej strony**. Google opisuje w dokumentacji funkcji AI dwa mechanizmy: retrieval-augmented generation (pobieranie stron z indeksu, żeby oprzeć na nich odpowiedź) i query fan-out (model rozbija pytanie na kilka powiązanych zapytań i pobiera dla nich dodatkowe wyniki). Odpowiedź w AI Overviews czy AI Mode składa się więc z fragmentów wielu stron. Artykuł może w 90% powtarzać konsensus i mieć jeden akapit, którego nie ma nikt inny. To właśnie ten akapit ma szansę być potrzebny.

![Wizualizacja przedstawiająca konsensus i information gain](../../assets/images/blog/information-gain-w-seo-jak-tworzyc-tresci-ktore-wnosza-cos-nowego/infografika-konsensus-i-information-gain.png)

Nie myl tego z pojęciem z uczenia maszynowego. Tam information gain to spadek entropii po podziale zbioru danych, używany m.in. do budowy drzew decyzyjnych. Dlatego zapytanie “information gain” bez dopisku “SEO” zwraca w Google wyniki o statystyce i wzory. Pojęcie SEO pożycza tę nazwę. Chodzi o to, ile niepewności czytelnika usuwa Twój tekst, czego nie usunęły inne.

## Co mówi patent Google o information gain, a czego nie mówi?

Patent “Contextual estimation of link information gain” opisuje ocenę dokumentów, których użytkownik jeszcze nie widział, względem dokumentów już mu pokazanych. Kontekstem jest rozmowa z automatycznym asystentem, a nie porównywanie strony z top 10.

Podstawowe dane: zgłoszenie z priorytetem **18.10.2018**, publikacja wniosku US20200349181A1 **05.11.2020**, przyznanie patentu US11354342B2 **07.06.2022**, właściciel Google LLC, 16 zastrzeżeń. Rodzina ma w USA trzy kontynuacje: US11720613B2, US12013887B2 i US12326889B2.

Zastrzeżenie 1. Gdy asystent już pokazał użytkownikowi kilka dokumentów na ten temat, model uczenia maszynowego ocenia kolejne dokumenty według tego, ile nowego wnoszą względem już pokazanych, i ustala ich kolejność. Dla praktyka SEO istotne jest to, że model może porównywać dokumenty na podstawie ich reprezentacji semantycznych, np. embeddingów. Pozwala to ocenić prawdopodobieństwo znaczenia tekstów, a nie tylko występowania tych samych słów.

![uproszczony schemat wyboru dokumentów przez AI](../../assets/images/blog/information-gain-w-seo-jak-tworzyc-tresci-ktore-wnosza-cos-nowego/uproszczony-schemat-wyboru-dokumentow.png)

W patencie nie ma porównania strony z top 10 (punktem odniesienia jest to co widział ten użytkownik), nie ma liczenia encji i nie ma informacji, czy Google tę metodę stosuje. Najlepsze polskie analizy czytają patent poprawnie, dlatego pozwolę sobie nie powielać szczegółów.

Patent opisuje logikę “co jeszcze warto pokazać temu użytkownikowi”. To bardzo przypomina wieloetapową rozmowę w AI Mode, gdzie każda kolejna odpowiedź ma sens tylko wtedy, gdy dodaje coś do poprzedniej. To jednak moja analogia, a nie dowód, że AI Mode korzysta z tego patentu.

## Czy Google nagradza information gain?

Google nie używa nazwy “information gain” w swoich wytycznych. W dokumentacji o funkcjach AI zaktualizowanej 2 grudnia 2026 roku wprost zaleca jednak treści “non-commodity” z unikalnym punktem widzenia zamiast podsumowań tego, co już jest w sieci.

Strona “Optimizing your website for generative AI features on Google Search” ma sekcję “Create valuable, non-commodity content for your audience”. Najważniejsze sformułowania z tej strony:

- **Unikalny punkt widzenia**. Systemy AI przeglądają wiele źródeł, więc pomaga perspektywa, która się wyróżnia. Recenzja z pierwszej ręki daje własną perspektywę, a podsumowanie istniejących treści tylko powtarza to, co jest dostępne gdzie indziej. Google wprost pisze “Don’t just recycle what others on the internet have already said, or could easily be produced by a generative AI model” (tłumaczenie: Nie ograniczaj się do powielania tego, co inni już napisali w internecie lub co z łatwością mógłby wygenerować model sztucznej inteligencji).
- **Commodity i non-commodity**. Treść commodity, np. “7 wskazówek dla osób, które kupują dom pierwszy raz”, opiera się na wiedzy powszechnej, którą mógłby napisać każdy. Treść non-commodity, np. “Dlaczego zrezygnowaliśmy z inspekcji i zaoszczędziliśmy pieniądze: spojrzenie do wnętrza przewodu kanalizacyjnego”, daje ekspercką wiedzę albo opartą na doświadczeniu perspektywę wykraczającą poza wiedzę powszechną.
- **Nie przesadzaj ze skalą**. Tworzenie treści pod każdy wariant zapytania, także pod zapytania fan-out, głównie po to, żeby manipulować rankingiem lub odpowiedziami AI, narusza zasady dotyczące masowo tworzonych treści (scaled content abuse). Google dodaje, że to także nieskuteczna strategia, bo duża liczba stron nie czyni serwisu lepszym.

![wycinek z zaznaczoną informacją o pisaniu pod ai](../../assets/images/blog/information-gain-w-seo-jak-tworzyc-tresci-ktore-wnosza-cos-nowego/wycinek-z-dokumentacji-google-o-tresciach.png)

Ta sama strona zamyka temat skrótów. AEO i GEO z perspektywy Google to wciąż SEO, a wiele proponowanych trików nie ma oparcia w tym, jak działa wyszukiwarka.

Starszy dokument “Creating helpful, reliable, people-first content” daje pytania kontrolne, które są praktyczną definicją information gain:

- Czy treść zawiera oryginalne informacje, relacje, badania lub analizy?
- Czy daje wnikliwą analizę lub informacje wykraczające poza oczywistość?
- Czy wnosi znaczącą wartość w porównaniu z innymi stronami w wynikach wyszukiwania?
- Czy tylko podsumowuje to, co napisali inni, bez dodania czegoś od siebie?

To samo hasło “unique, non-commodity content” pojawiło się w poradach Google o widoczności w wyszukiwarce AI z 21 maja 2025 roku. Zasada jest oficjalna, metryka nie. Nie wiadomo, czy istnieje “information gain score”, ale wiadomo, czego oczekuje od treści Google.

## Information gain a unikalność, długość, gęstość informacji i E-E-A-T

Information gain to nie to samo co unikalność w antyplagiacie, długość ani gęstość informacji. Tekst może być w 100% unikalny, długi i pełen faktów, a mimo to nie wnosić nic nowego.

| **Pojęcie**              | **Co mierzy?**                                            | **Tekst, który je spełnia, a nie ma information gain**                                                                                                                  |
| ------------------------ | --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Unikalność (antyplagiat) | Czy zdania nie są skopiowane?                             | Parafraza tekstów z top 10 innymi słowami. 100% unikalności, ale zero nowych informacji                                                                                 |
| Długość                  | Liczbę słów                                               | 5000 słów, które pokrywają te same punkty co konkurencja, tylko szerzej                                                                                                 |
| Gęstość informacji       | Ile faktów przypada na zdanie?                            | Tekst gęsty od faktów, ale tych samych, które pojawiają się w każdym innym tekście. Gęstość odpowiada na pytanie "ile?", information gain "czego nie ma gdzie indziej?" |
| E-E-A-T                  | Sygnały doświadczenia, wiedzy, autorytetu i wiarygodności | Ekspert z bogatym doświadczeniem, który napisał ogólnik. Doświadczenie bywa źródłem nowej informacji, ale samo jej nie daje                                             |
| Content gap              | Temat nieobecny u konkurencji                             | Sekcja o czymś, czego nikt nie opisał, bo nikt tego nie potrzebuje                                                                                                      |
| Kompletność              | Pokrycie tematów, które mają wszyscy                      | Tekst, który ma wszystko, co ma konsensus i nic ponad to                                                                                                                |

Dobra treść powinna zarówno odpowiadać na podstawowe pytania czytelnika, jak i dostarczać informacji wykraczających poza to, co opisuje konkurencja. Pokrycie konsensusu sprawia, że tekst odpowiada na podstawowe pytania i nie wygląda na niekompletny. **Przyrost** sprawia, że ma powód istnieć obok dziesięciu innych. W metodologii semantycznego SEO do planowania tych dwóch warstw można wykorzystać atrybuty **ROOT** (podstawowe elementy tematu) i **UNIQUE** (elementy rzadko opisywane przez konkurencję). Pokazuję to w części o planowaniu briefu.

## Skąd brać information gain? Sześć typów nowej informacji

W praktyce contentowej wyróżniam sześć źródeł information gain: własnego pomiaru, testu, korekty błędu powtarzanego w wynikach, aktualizacji ze źródła pierwotnego, warunku brzegowego lub kontrprzykładu oraz decyzji eksperta podanej z uzasadnieniem.

Nie wszystkie te źródła wymagają budżetu. Czasem wystarczy samodzielny test, dokładne przeczytanie dokumentacji lub zweryfikowanie twierdzeń konkurencji. Każde z nich wymaga pracy wykraczającej poza streszczenie cudzych tekstów.

1. **Własny pomiar**. Liczba, której nie ma nikt inny, bo nikt inny jej nie zmierzył. W artykule o [Site Focus i Site Radius](/blog/site-focus-i-site-radius-jak-zmierzyc-spojnosc-tematyczna-serwisu-embeddingami/) policzyłem spójność tematyczną własnego serwisu embeddingami i pokazałem, które podstrony odstają. Konkurencja opisywała pola z wycieku, ale nikt ich nie zmierzył.
2. **Test**. Uruchomienie czegoś zamiast opisywania. Zamiast przepisywać zapowiedź nowej funkcji w Search Console, sprawdź ją na własnym koncie i opisz, co działa, a co nie. Ograniczenie, które znajdziesz w praktyce, jest informacją, której nie ma w komunikacie producenta ani w tekstach, które go streszczają.
3. **Korekta błędu powtarzanego w wynikach**. Wiele tekstów o crawl budgecie twierdzi, że strony 404 marnują budżet indeksowania. Google na stronie z mitami pisze, że strony 4xx (poza 429) budżetu nie marnują. Tekst, który poprawia taki błąd i podaje źródło, wnosi więcej niż dziesiąty tekst, który go powtarza.
4. **Aktualizacja ze źródła pierwotnego**. Dokumentacja zmienia się szybciej niż artykuły, które ją cytują. Przewodnik Google o crawl budgecie zmienił się 22.07.2026. Budżet liczy się dla każdego hostname osobno, a limit wydajności jest wspólny dla wszystkich robotów Google. Teksty sprzed tej daty tego nie mają, więc sama data zmiany i jej skutek są nową informacją.
5. **Warunek brzegowy lub kontrprzykład**. Pokazanie, kiedy reguła nie działa. Crawl budget nie dotyczy małego bloga, chyba że ten sam generuje tysiące adresów z filtrów albo kalendarza. Jedno zdanie o tym, kogo reguła nie dotyczy, często oszczędza czytelnikowi więcej pracy niż cała lista porad.
6. **Decyzja z uzasadnieniem**. Ekspert nie tylko wymienia opcje, ale mówi, którą wybrać i dlaczego. Krótki test w trzech pytaniach albo tabela “w sytuacji A zrób X, w sytuacji B zrób Y” mówią czytelnikowi, co zrobić w jego sytuacji. Listy “10 sposobów” tego nie robią.

Korekta błędów i aktualizacja informacji ze źródła pierwotnego są zazwyczaj najmniej kosztowne. Własne pomiary i testy mają natomiast duży potencjał, ponieważ dostarczają danych, których konkurencja nie uzyska przez samo analizowanie istniejących artykułów.

## Jak zaplanować information gain w briefie? (EAV i atrybuty UNIQUE)

Do planowania information gain wykorzystuję model EAV (encja-atrybut-wartość). Pozwala on uporządkować informacje zawarte w tekstach konkurencji: czego dotyczą, jaki aspekt tematu opisują i co konkretnie o nim mówią. Dzięki temu mogę znaleźć zarówno pominięte atrybuty, jak i nowe informacje dotyczące atrybutów, które konkurencja opisuje.

Tak wygląda proces, którego używam przy każdym briefie:

1. **SERP**. Pobieram wyniki dla frazy głównej i jej wariantów.
2. **Korpus**. Pobieram treść 8-10 najlepszych tekstów.
3. **EAV**. Z każdego tekstu wypisuję atrybuty głównej encji oraz przypisane im wartości. Dla encji “information gain” atrybutem może być “status jako czynnik rankingowy”, a jego wartością “niepotwierdzony przez Google”. Porównuję więc nie tylko to, jakie aspekty tematu opisuje konkurencja, ale również jakie informacje na ich temat podaje.
4. **Klasyfikacja**. W swojej metodzie stosuję trzy progi występowania atrybutów w analizowanych tekstach. ROOT (5 lub więcej tekstów) to podstawowe elementy tematu, RARE (3-4 teksty) to elementy rzadziej opisywane, a UNIQUE (0-2 teksty) to potencjalne obszary information gain. Są to przyjęte przeze mnie (i nie tylko) progi analityczne, a nie metryki Google.
5. **Weryfikacja**. Każdy atrybut UNIQUE sprawdzam w źródle pierwotnym. Rzadkość atrybutu nie oznacza jeszcze jego wartości. Informacja przypisana do niego może być błędna, nieaktualna lub nieistotna dla czytelnika.
6. **Przypisanie**. Zweryfikowane atrybuty UNIQUE trafiają do leadu i do osobnych sekcji, a nie ostatniego akapitu.

Prawdziwe liczby z briefu tego artykułu: w 8 tekstach z top 10 było 7 atrybutów ROOT, 3 RARE i 10 UNIQUE, z czego 4 nie miał żaden tekst. Wśród nich: aktualna dokumentacja Google z 2.12.2026, EAV jako mapa nowej informacji i sposoby sprawdzenia tekstu przed publikacją.

Ważne rozróżnienie: **UNIQUE w macierzy oznacza atrybut rzadko opisywany w top 10**. Information gain oznacza natomiast nową, prawdziwą i przydatną informację. Może ona dotyczyć zarówno pominiętego atrybutu UNIQUE, jak i powszechnie opisywanego atrybutu ROOT, jeśli dostarczymy na jego temat nowych danych. Macierz daje listę kandydatów, nie gotowy wynik. Przy information gain jedna z rzadkich tez w wynikach brzmi “Google porównuje stronę z top 10 i liczy encje”. Jest rzadka, bo nie wynika z patentu.

## Jak sprawdzić information gain przed publikacją?

Nie ma jednego wskaźnika, który pokaże, ile nowej informacji wnosi tekst. Można to ocenić na pięciu poziomach: pytań użytkownika, ramki semantycznej tematu, atrybutów, konkretnych twierdzeń i podobieństwa fragmentów. Żadna z tych metod nie jest metryką Google. Razem pomagają wskazać, które informacje w tekście wykraczają poza to, co opisuje konkurencja.

1. **Rozbij temat na pytania szczegółowe**. Wykorzystaj logikę query fan-out, czyli rozbij główne zapytanie na powiązane pytania i zagadnienia. Dla frazy “information gain w SEO” mogą to być pytania: “Czy information gain jest czynnikiem rankingowym?”, “Jak zmierzyć przyrost informacji?” lub “Czy information gain wymaga własnych badań?”. Sprawdź, na które pytania konkurencja nie odpowiada lub odpowiada powierzchownie. To potencjalne miejsce na dodanie nowej informacji.
2. **Przeanalizuj ramkę semantyczną tematu**. Ramka semantyczna pozwala opisać dane zjawisko przez elementy i relacje, które nadają mu znaczenie: kto wykonuje działanie, czego dotyczy, jak przebiega, w jakich warunkach i z jakim skutkiem. Sprawdź, które z tych elementów konkurencja pomija. Przykładowo teksty o crawl budgecie mogą wyjaśniać jego definicję i metody optymalizacji, a nie odpowiadać na pytanie, kiedy właściciel małej witryny powinien się nim interesować. Analiza ramki pomaga znaleźć takie pominięte warunki, ograniczenia i wyjątki.
3. **Porównaj atrybuty i ich wartości**. Dodaj swój tekst do macierzy EAV z poprzedniej części. Sprawdź, czy opisujesz atrybuty, które konkurencja pomija (UNIQUE), oraz czy dostarczasz nowych wartości dla atrybutów już przez nią opisanych (ROOT i RARE). Przykładowo wszyscy mogą opisywać patent Google, ale nie uwzględniać jego późniejszych kontynuacji. Atrybut pozostaje ten sam, ale informacja jest nowa.
4. **Zidentyfikuj konkretne twierdzenia**. Wyodrębnij z tekstu konkretne informacje, które można zweryfikować, np. fakty, wyniki pomiarów, ograniczenia lub wnioski. Następnie sprawdź, czy konkurencja przekazuje te same informacje, nawet jeśli używa innych słów. Twierdzenia bez odpowiednika w analizowanych tekstach są kandydatami na information gain. Możesz policzyć ich udział we wszystkich twierdzeniach artykułu, aby porównać różne wersje tekstu. Sam wynik nie mówi jednak nic o ich prawdziwości ani przydatności.
5. **Porównaj podobieństwo semantyczne fragmentów**. Podziel swój tekst i teksty konkurencji na fragmenty, np. akapity, a następnie zamień je na embeddingi za pomocą tego samego modelu. Dla każdego własnego fragmentu znajdź najbardziej podobny znaczeniowo fragment w tekstach konkurencji, wykorzystując podobieństwo cosinusowe (cosine similarity). Niski wynik podobieństwa wskazuje fragment, które warto sprawdzić pod kątem nowych informacji. Wysoki wynik może wskazywać na powtarzanie konsensusu. W obu przypadkach potrzebna jest dodatkowa analiza treści, ponieważ podobne znaczeniowo akapity mogą różnić się istotnymi faktami.

W przypadku tego artykułu analiza konkurencji pokazała, że większość tekstów wymienia podobne źródła information gain: własne dane, badania i wiedzę ekspertów. Znacznie rzadziej pokazuje konkretne przykłady pozyskiwania takich informacji i sposoby ich weryfikacji. Dlatego rozbudowałem tę część artykułu, a opis patentu ograniczyłem do elementów istotnych dla praktyka SEO. Informacji, które tworzą konsensus, nie trzeba na siłę przedstawiać jako nowych. Wystarczy przekazać je zwięźle i poprawnie.

Wszystkie pięć metod pomaga wykryć potencjalnie nowe informacje, ale żadna nie potwierdza automatycznie ich prawdziwości ani przydatności. Fałszywe twierdzenie również może nie mieć odpowiednika u konkurencji, podobnie jak ciekawostka niezwiązana z tematem. Dlatego każdy wykryty element information gain należy zweryfikować pod kątem poprawności merytorycznej i użyteczności dla odbiorcy.

## Kiedy nowa informacja szkodzi?

Brak podobnej informacji w innych źródłach może wynikać z tego, że jest ona nieprawdziwa. Sama odmienność od konsensusu nie stanowi dowodu wartości informacji.

Cztery przypadki:

1. **Fałsz**. Informacja jest nowa, bo nikt jej nie napisał, a nikt jej nie napisał, bo jest nieprawdziwa. Przykład z wyników dla danego tematu “Google porównuje stronę z top 10 i liczy unikalne encje”. To nowość względem patentu, ale z patentu nie wynika.
2. **Nietrafność**. Ciekawostka obok tego, po co przyszedł czytelnik. Historia patentu nie pomaga komuś, kto chce wiedzieć, co dopisać do briefu.
3. **Szum**. Dane bez interpretacji. Tabela z liczbami, z której nie wynika żadna decyzja, jest nowa i bezużyteczna.
4. **Skala**. Strony tworzone pod każdy wariant zapytania i każde zapytanie fan-out. Google w dokumentacji z 02.12.2026 nazywa to wprost naruszeniem zasad dotyczących masowo tworzonych treści. Zasada obowiązuje niezależnie od tego, czy treść napisał człowiek, czy model AI.

Reguła, której pilnuję w briefach: **każdy element information gain ma źródło albo jest oznaczony jako opinia lub model autora**. W tym artykule tak oznaczona jest analogia z AI Mode.

## Information gain w strategii contentowej na 2027 rok

W strategii contentowej na 2027 roku information gain traktuję jako element, który należy zaplanować na etapie briefu. Zanim rozpocznie się pisanie artykułu, określam, jakie nowe informacje ma on dostarczyć i skąd zostaną pozyskane. Każdy tekst powinien zawierać przynajmniej jeden wartościowy element, którego nie da się uzyskać przez samo streszczenie wyników z top 10.

W praktyce to trzy zasady:

- **Information gain jako kryterium publikacji**. Jeśli brief nie przewiduje żadnej nowej, zweryfikowanej i przydatnej informacji, warto rozważyć aktualizację istniejącego tekstu zamiast tworzenia kolejnego artykułu powtarzającego konsensus.
- **Mniej, ale z pomiarem**. Pomiar, test czy przeczytanie źródła pierwotnego kosztują czas. To argument za mniejszą liczbą tekstów, a nie za skracaniem researchu.
- **Fragment ponad stronę**. Moja hipoteza, a nie fakt. Skoro odpowiedzi AI składają się z fragmentów pobranych dla wielu pod-zapytań, szansę na wybór ma fragment, który odpowiada na pod-zapytanie lepiej niż konsensus.

Chcesz sprawdzić, które Twoje teksty powtarzają konsensus? W ramach [audytu SEO](/oferta/audyt-seo/) mierzę nowość treści względem top 10 i wskazuję fragmenty do przepisania. Pojedyncze teksty i briefy omówimy na [konsultacji SEO](/oferta/konsultacje-seo/).

**Źródła**

- Patent Google „Contextual estimation of link information gain”, US11354342B2: <LinkRel href="https://patents.google.com/patent/US11354342B2/en" nofollow>https\://patents.google.com/patent/US11354342B2/en</LinkRel>
- Google Search Central, „Optimizing your website for generative AI features on Google Search” (aktualizacja 2.12.2026): <LinkRel href="https://developers.google.com/search/docs/appearance/ai-features" nofollow>https\://developers.google.com/search/docs/appearance/ai-features</LinkRel>
- Google Search Central, „Creating helpful, reliable, people-first content” (aktualizacja 5.10.2026): <LinkRel href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content" nofollow>https\://developers.google.com/search/docs/fundamentals/creating-helpful-content</LinkRel>

  <LinkRel href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content" nofollow>4.Google</LinkRel>
- Search Central Blog, „Top ways to ensure your content performs well in Google's AI experiences on Search” (21.05.2025): <LinkRel href="https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search" nofollow>https\://developers.google.com/search/blog/2025/05/succeeding-in-ai-search</LinkRel>

  <LinkRel href="https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search" nofollow>5.Google</LinkRel>
- Search Central, „Spam policies for Google web search”, sekcja scaled content abuse (aktualizacja 23.11.2026): <LinkRel href="https://developers.google.com/search/docs/essentials/spam-policies" nofollow>https\://developers.google.com/search/docs/essentials/spam-policies</LinkRel>

  <LinkRel href="https://developers.google.com/search/docs/essentials/spam-policies" nofollow>6.Google</LinkRel>,
- „Myths and facts about crawling”: <LinkRel href="https://developers.google.com/crawling/docs/myths-about-crawling" nofollow>https\://developers.google.com/crawling/docs/myths-about-crawling</LinkRel>
- Google, przewodnik o crawl budgecie (aktualizacja 22.07.2026): <LinkRel href="https://developers.google.com/crawling/docs/crawl-budget" nofollow>https\://developers.google.com/crawling/docs/crawl-budget</LinkRel>
