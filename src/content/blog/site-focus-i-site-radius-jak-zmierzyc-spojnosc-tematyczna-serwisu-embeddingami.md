---
title: Site Focus i Site Radius. Jak zmierzyć spójność tematyczną serwisu embeddingami?
seoTitle: Site Focus i Site Radius. Jak zmierzyć spójność tematyczną serwisu embeddingami? | Kamil Wnęk
description: Czym są siteFocusScore i siteRadius z wycieku Google i jak samodzielnie zmierzyć spójność tematyczną serwisu embeddingami. Metodologia, interpretacja i gotowy kod w Pythonie.
pubDate: 2026-12-01
categories:
  - techniczne-seo
faq:
  - question: Czy Google na pewno używa siteRadius w rankingu?
    answer: Nie wiadomo. Pole siteRadius istnieje w ujawnionej dokumentacji Content Warehouse API, ale dokumentacja nie mówi, czy i jak wpływa na ranking. Google po wycieku przestrzegał przed wnioskami z informacji wyrwanych z kontekstu lub nieaktualnych.
  - question: Jaki model embeddingów wybrać do polskich treści?
    answer: Do polskich treści dobrze sprawdza się gemini-embedding-001, którego używa notatnik. Ważniejsze od wyboru modelu jest to, żeby używać zawsze tego samego i z tymi samymi ustawieniami, bo wyniki z różnych modeli nie są porównywalne.
  - question: Ile podstron potrzeba, żeby pomiar miał sens?
    answer: Sensowny pomiar zaczyna się od ok. 30 podstron z treścią. Przy mniejszych serwisach pojedyncza strona mocno przesuwa centroid i wynik jest niestabilny. Mniejszy serwis też można zmierzyć, ale wynik traktuj jako orientacyjny.
  - question: Czy mogę mierzyć spójność serwisu konkurencji?
    answer: "Tak, tym samym notatnikiem: wystarczy wpisać w SITEMAP_URL sitemapę konkurenta. Pamiętaj, że notatnik pobiera każdą stronę po kolei z jego serwera, więc przy dużych serwisach ustaw rozsądny MAX_URLS i szanuj zasady z pliku robots.txt."
  - question: Czy niska spójność oznacza karę?
    answer: Nie. Nie ma dowodu na karę za rozproszenie tematyczne. Niska spójność może utrudniać budowę topical authority, ale portale wielotematyczne i marketplace’y z natury mają szeroki rozkład i dobrze sobie radzą. Wynik pomiaru to wskazówka diagnostyczna, nie ocena.
cover: ../../assets/images/blog/site-focus-i-site-radius-jak-zmierzyc-spojnosc-tematyczna-serwisu-embeddingami/cover.png
coverAlt: Randar przedstawiający wizualizację site focus i site radius
---

siteFocusScore i SiteRadius to pola z dokumentacji Google Content Warehouse API ujawnionej w maju 2024 roku. Opisują, jak mocno serwis skupia się na jednym temacie i jak daleko poszczególne strony od niego odbiegają. Google nie publikuje formuły, ale podobną analizę można wykonać samodzielnie: embeddingi każdej podstrony, centroid serwisu i odległość kosinusowa. W artykule przedstawię Ci metodologię i kod, który uruchomisz na własnej stronie.

<Ramka typ="skrot">

- **Czym są:&#x20;**&#x64;wa pola w module QualityAuthorityTopicEmbeddingsVersionedItem. Site Focus to liczba mówiąca, jak bardzo serwis skupia się na jednym temacie. Site Radius mierzy, jak daleko embeddingi podstron odbiegają od embeddingu całej witryny.
- **Czego nie wiemy:&#x20;**&#x66;ormuły, modelu embeddingów, wagi w rankingu, ani tego czy dziś pola są używane.
- **Jak mierzyć:&#x20;**&#x35; kroków: URL-e z sitemapy, główna treść, embeddingi, centroid, odległość podstrony od centroidu.
- **Jak czytać wynik:&#x20;**&#x70;atrz na rozkład i konkretne podstrony, a nie na jedną liczbę. Porównuj serwis sam ze sobą w czasie albo segmenty między sobą.

</Ramka>

## Czym są Site Focus i Site Radius?

Site Focus opisuje, jak bardzo serwis koncentruje się na jednym temacie, a Site Radius to, jak daleko embeddingi odbiegają od embeddingu całej witryny. Oba pojęcia pochodzą z wewnętrznej dokumentacji Google i są w niej opisane jednym zdaniem każde.

### Skąd pochodzą siteFocusScore i SiteRadius (wyciek Content Warehouse API, maj 2024)

Pod koniec maja 2024 roku do sieci trafiła dokumentacja Google Content Warehouse API składająca się z tysiąca modułów i tysięcy atrybutów opisujących dane, które Google przechowuje o dokumentach i serwisach. Jednym z modułów jest QualityAuthorityTopicEmbeddingsVersionedItem, opisany jako wersjonowany zapis wyników “TopicEmbeddings”. Ma pięć pól:

| **Pole**       | Typ              | Opis w dokumentacji                                                       | Tłumaczenie                                                                 |
| -------------- | ---------------- | ------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| siteFocusScore | liczba           | „Number denoting how much a site is focused on one topic.”                | Liczba określająca, jak bardzo serwis skupia się na jednym temacie.         |
| siteRadius     | liczba           | „The measure of how far page_embeddings deviate from the site_embedding.” | Miara tego, jak daleko embeddingi podstron odbiegają od embeddingu serwisu. |
| siteEmbedding  | tekst            | „Compressed site/page embeddings.”                                        | Skompresowane embeddingi serwisu/podstrony.                                 |
| pageEmbedding  | tekst            | brak opisu                                                                | -                                                                           |
| versionedId    | liczba całkowita | brak opisu                                                                | -                                                                           |

*Źródło: dokumentacja biblioteki google_api_content_warehouse v0.4.0 na&#x20;*_<LinkRel href="https://hexdocs.pm" nofollow>hexdocs.pm</LinkRel>_.

To wszystko, co dokumentacja mówi wprost. Cała reszta, którą przeczytasz w artykułach o “Site Focus” (także w tym), to interpretacja.

Warto też pamiętać o stanowisku Google. Po wycieku firma przestrzegała przed wyciąganiem wniosków na podstawie informacji “wyrwanych z kontekstu, nieaktualnych lub niepełnych”. Dokumentacja pokazuje, jakie dane istnieją w systemach Google. Nie pokazuje, czy i jak wpływają na ranking.

### Site Focus a Site Radius - czym się różnią?

Obie metryki opisują to samo zjawisko, czyli spójność tematyczną, ale z dwóch stron i w przeciwnych kierunkach.

| **Metryka**        | Co opisuje?                                                    | Kierunek                     | Poziom                                |
| ------------------ | -------------------------------------------------------------- | ---------------------------- | ------------------------------------- |
| **siteFocusScore** | Na ile serwis jako całość skupia się na jednym temacie         | Wyżej = bardziej skupiony    | Serwis                                |
| **siteRadius**     | Jak daleko embeddingi podstron odbiegają od embeddingu serwisu | Wyżej = większe rozproszenie | Serwis, liczony z odległości podstron |

### Czego o nich nie wiemy?

Nie znamy czterech rzeczy, które decydują o praktycznym znaczeniu tych pól:

1. **Formuły**. Nie wiadomo, czy siteRadius to średnia, mediana, maksimum czy jeszcze coś innego. Nie wiadomo też, jak liczony jest siteFocusScore.
2. **Modelu embeddingów**. Google ma własne modele i nie wiemy, który zasila te z pola ani z jakiej treści strony powstaje embedding.
3. **Wagi w rankingu**. Obecność pola w dokumentacji nie oznacza, że jest sygnałem rankingowym, ani tym bardziej, jak silnym.
4. **Aktualności**. Nie wiadomo, czy pola są dziś używane.

Wniosek jest prosty. siteFocusScore i siteRadius nie są KPI, który da się podbić. Są za to dobrą inspiracją do własnej diagnostyki, jeśli Google uznał za warte zapisania, jak daleko podstrony odbiegają od tematu serwisu, warto umieć to sprawdzić samemu.

## Dlaczego spójność tematyczna ma znaczenie dla SEO i AI?

Spójny serwis łatwiej przypisać do konkretnego obszaru wiedzy, a to wspiera topical authority i szansę na wybór strony jako źródła. Spójność nie oznacza jednak, że każdy tekst musi dotyczyć jednego wąskiego tematu

### Spójność a topical authority

Topical authority buduje się poprzez wyczerpujące pokrycie jednego obszaru tematycznego. To wiele powiązanych tekstów, które razem odpowiadają na pytanie użytkowników w danej dziedzinie. Serwis, którego podstrony leżą blisko wspólnego centrum, daje wyszukiwarce czytelny sygnał, o czym jest. Serwis, w którym obok poradników SEO są przepisy kulinarne i recenzje telefonów, takiego sygnału nie daje, nawet jeśli każdy pojedynczy tekst jest dobry.

Pomiar embeddingami nie mierzy autorytetu. Mierzy jego warunek wstępny, czy treści w ogóle tworzą jeden obszar.

### Spójność a wybór źródeł przez systemy AI

Modele AI wybierają fragmenty do odpowiedzi na podstawie prawdopodobieństwa semantycznego do zapytania i sygnałów jakości źródła. Nie wiem, czy którykolwiek z nich korzysta z metryk podobnych do siteRadius. Rozsądnie jest jednak założyć, że serwis konsekwentnie piszący o jednym obszarze ma więcej treści dopasowanych do zapytań z tego obszaru, a więc więcej okazji do zacytowania.

### Kiedy rozproszenie jest naturalne?

Duży promień nie zawsze jest problemem. Rozproszenie jest naturalne, gdy np.:

- **serwis jest portalem wielotematycznym**, np. serwis informacyjny z działami sport, biznes i kultura.
- **serwis jest marketplace'em** z setkami kategorii produktów.

W takich serwisach jeden centroid dla całej domeny ma mało sensu. Lepiej liczyć spójność osobno dla każdego segmentu.

## Jak zmierzyć spójność serwisu embeddingami? Metodologia

Pomiar ma 5 kroków:

1. Zebranie URL-i.
2. Ekstrakcja głównej treści.
3. Embedding każdej podstrony.
4. Wyznaczenie centroidu.
5. Policzenie odległości kosinusowej każdej podstrony od centroidu.

### Czym jest embedding i odległość kosinusowa?

**Embedding** to wektor, czyli lista kilkuset lub kilku tysięcy liczb, którą model językowy przypisuje tekstowi. Teksty o podobnym znaczeniu dostają wektory skierowane w podobną stronę, nawet jeśli nie mają wspólnych słów. “Audyt techniczny strony” i “sprawdzenie błędów indeksowania” trafią blisko siebie, a “przepis na sernik” daleko od obu.

**Podobieństwo kosinusowe** mierzy kąt między dwoma wektorami. Wynik 1 oznacza ten sam kierunek, czyli bardzo zbliżone znaczenie. Im mniejsza wartość, tym bardziej teksty się różnią. Odległość kosinusowa to po prostu 1 minus podobieństwo: 0 oznacza identyczny kierunek, a większa wartość większe odejście od tematu.

**Centroid** to średnia ze wszystkich wektorów podstron, czyli matematyczny środek serwisu. Odległość podstrony od centroidu mówi, jak bardzo dany tekst odbiega od przeciętnego tematu witryny. To właśnie najbliższy, mierzalny odpowiednik opisu pola siteRadius.

### Krok 1. Zbierz adresy URL

Źródłem zwykle jest sitemap.xml (lub indeks sitemap). Z listy wyklucz strony, które nie reprezentują tematyki serwisu:

- strony z noindex,
- paginację (/page/2/),
- strony tagów, autorów, kategorii, które są tylko listami linków,
- strony prawne: polityka prywatności, regulamin, cookies,
- stronę kontaktową.

Jeśli zostawisz te strony, centroid przesunie się w stronę treści, które nic nie mówią o tematyce serwisu.

### Krok 2. Wyciągnij głowną treść

Embedding powinien powstać z treści artykułu lub opisu usługi, a nie z całego HTML-a. Menu, stopka, sidebar i bannery cookies są takie same na każdej podstronie. Jeśli trafią do embeddingu, "ściągną" wszystkie strony do siebie, a pomiar pokaże sztucznie małe rozproszenie. Do wycinania głównej treści dobrze sprawdza się biblioteka trafilatura lub Reader API od Jina.

Strony z bardzo krótką treścią (poniżej 150 słów) warto pominąć. Ich embedding jest niestabilny i często opisuje bardziej szablon niż temat.

### Krok 3. Utwórz embeddingi

W skrypcie używam modelu Gemini gemini-embedding-001 przez API. Dobrze radzi sobie z polskim, a za tokeny płacisz niewiele. Przy kilkuset stronach to grosze. Ma jednak limit 2048 tokenów na zapytanie, więc długie teksty przekraczają limit modelu. Rozwiązaniem jest podzielenie tekstu na fragmenty (chunking), policz embeddingi każdego fragmentu, a potem uśrednij znormalizowane wektory.

**Najważniejsza zasada:&#x20;**&#x70;orównuj wyniki tylko w obrębie tego samego modelu. Różne modele dają różne skale podobieństwa. Wynik 0,95 z jednego modelu i 0,80 z drugiego mogą oznaczać dokładnie tą samą spójność.

### Krok 4. Wyznacz centroid

Centroid to średnia znormalizowanych wektorów wszystkich podstron, znormalizowana jeszcze raz. Normalizacja (sprowadzenie każdego wektora do długości 1) sprawia, że liczy się tylko kierunek, czyli znaczenie, a nie długość wektora.

Opcjonalnie możesz liczyć centroid ważony, np. ruchem z Google Search Console. Wtedy środek serwisu wyznaczają strony, które realnie zbierają ruch, a nie wszystkie opublikowane.

### Krok 5. Policz odległość każdej podstrony od cetroidu

Dla każdej podstrony liczysz podobieństwo kosinusowe jej wektora do centroidu i odległość (1 − podobieństwo). Wynik to tabela: URL, segment, podobieństwo, odległość. Wszystko, co dalej, to interpretacja tej tabeli.

### Jak przełożyć wynik na "Site Focus" i "Site Radius"

Poniższe wyniki to moja operacjonalizacja , a nie formuła Google.

- **Site Focus&#x20;**- średnie podobieństwo kosinusowe podstron od centroidu. Wyżej = serwis bardziej skupiony.
- **Site Radius&#x20;**- mediana i 90. percentyl odległość od centroidu. Mediana mówi, jak daleko od środka leży typowa podstrona. 90. percentyl mówi, jak szeroki jest "ogon" najbardziej odstających treści.

Dlaczego mediana i percentyl, a nie średnia? Bo kilka bardzo odległych stron mocno przesuwa średnią, a mediana pokazuje typowy obraz. Percentyl osobno pokazuje, czy ogon w ogóle istnieje.

## Kod do analizy Site Focus i Site Radius własnego serwisu

Gotowy notatnik w Google Collab pobiera adresy z sitemapy, wyciąga treść podstron, liczy embeddingi modelem gemini-embedding-001 i pokazuje Site Focus, Site Radius, listę podstron najdalej od głównego tematu oraz wykres. Nie musisz niczego instalować na komputerze, wystarczy konto Google i klucz API Gemini.

**Notatnik:&#x20;**<LinkRel href="https://colab.research.google.com/drive/1WY3X6qWijkNOh9-ZMjaBhwgMEuucL0zn" nofollow>Site Focus i Site Radius (Google Collab)</LinkRel>

### Zanim zaczniesz: kopia notatnika i klucz API Gemini

Przygotowania zajmuje około 5 minut i robisz je tylko raz.

**Krok A. Utwórz własną kopię notatnika**

1. Otwórz link do notatnika powyżej.
2. W menu Colaba wybierz **Plik -> Zapisz kopię na Dysku&#x20;**(w angielskiej wersji File -> Save a copy in Drive)
3. Kopia otworzy się na nowej karcie, a jej nazwa zacznie się od "Kopia...". Od teraz pracuj w niej. Oryginał możesz tylko odczytać, a kopia jest Twoja i zapisuje się na Twoim Dysku Google, w folderze Colab Notebooks.

**Krok B. Wygeneruj klucz API Gemini**

1. Wejdź na stronę Google AI Studio -> API keys i zaloguj się swoim kontem Google.
2. Kliknij **Create API key** (Utwórz klucz API). Przy pierwszym kluczu AI Studio może poprosić o akceptację warunków korzystania i wybór albo utworzenie projektu Google Cloude. Wystarczą ustawienia domyślne.
3. Skopiuj wygenerowany klucz.

Klucz jest darmowy. Na darmowym planie obowiązują limity liczby zapytań, ale do analizy serwisu o kilkudziesięciu czy kilkuset podstronach w zupełności wystarczą. Traktuj klucz jak hasło: nie wklejaj go do kodu i nikomu go nie wysyłaj.

**Krok C. Dodaj klucz do notatnika (Sekrety w Colabie)**

1. W swojej kopii notatnika kliknij ikonę **klucza** **🔑&#x20;**(Sekrety/Secrets) w lewym panelu.
2. Kliknij **Dodaj nowy obiekt tajny&#x20;**(Add new secret).
3. W polu Nazwa wpisz dokładnie GEMINI_API_KEY, a w polu Wartość wklej klucz.
4. Włącz przełącznik **Dostęp do notatnika** (Notebook access).

Sekret jest zapisany na Twoim koncie Google, a nie w pliku notatnika. Kod pobiera go poleceniem userdata.get("GEMINI_API_KEY"), więc klucz nigdy nie pojawia się w kodzie, a notatnik możesz bezpiecznie udostępniać dalej.

**Krok D. Wpisz adres sitemapy i uruchom**

1. W sekcji **2. Ustawienia** wpisz w polu SITEMAP_URL adres sitemapy swojego serwisu, a w MAX_URLS maksymalną liczbę do analizy (domyślnie 100).
2. Wybierz **Środowisko wykonawcze -> Uruchom wszystko** (Runtime -> Run all).
3. Jeśli Colab wyświetla ostrzeżenie, że notatnik nie został utworzony przez Google, potwierdź uruchomienie. Jeśli zapyta o dostęp do sekretu GEMINI_API_KEY, zezwól.

Nie wiesz, gdzie jest Twoja sitemapa? Zajrzyj do pliku twojadomena.pl/robots.txt (linia Sitemap:) albo sprawdź typowe adresy: /sitemap_index.xml lub po prostu /sitemap.xml.

### Kod krok po kroku

Notatnik ma 8 sekcji. Sekcje 3-6 odpowiadają krokom 1-5 metodologii opisywanej wyżej. Poniżej pokazuję kod każdej z nich i wyjaśniam, co robi.

**Instalacja i ustawienia (sekcje 1-2)**

```python
!pip -q install trafilatura

SITEMAP_URL = "https://kamilwnek.pl/sitemap_index.xml"  # @param {type:"string"}
MAX_URLS = 100  # @param {type:"integer"}
```

Colab ma większość bibliotek zainstalowaną od razu, więc doinstalowujemy tylko trafilatura do wycinania treści. Komentarze # @param sprawiają, że Colab pokazuje te zmienne jako pola formularza, więc nie musisz edytować kodu.

**Krok 1. Zbierz adresy URL (sekcja 3)**

```python
import requests
from xml.etree import ElementTree as ET

def get_urls(sitemap_url):
    xml = requests.get(sitemap_url, timeout=20).content
    root = ET.fromstring(xml)
    locs = [el.text.strip() for el in root.findall("./*/{*}loc")]  # bez <image:loc>
    if root.tag.endswith("sitemapindex"):  # sitemapa z podsitemapami (np. WordPress)
        return [u for sm in locs for u in get_urls(sm)]
    return locs

urls = get_urls(SITEMAP_URL)[:MAX_URLS]
print(f"Znaleziono {len(urls)} adresów URL")
```

Funkcja czyta zarówno zwykłą sitemapę, jak i indeks sitemap, z którego rekurencyjnie pobiera podsitemapy. Wzorzec ./\*/{\*}loc bierze tylko adresy stron i pomija adresy obrazków (\<image:loc>). Notatnik nie wyklucza żadnych adresów, więc w wynikach znajdziesz też politykę prywatności czy kontakt. Jeśli chcesz zbadać tylko jedną część serwisu, podaj w SITEMAP_URL konkretną podsitemapę, np. post-sitemap.xml (same wpisy blogowe).

**Krok 2. Wyciągnij główną treść (sekcja 4)**

```python
import trafilatura
import lxml.html
from tqdm.auto import tqdm

pages = []
for url in tqdm(urls):
    try:
        html = requests.get(url, timeout=20).content.decode("utf-8", errors="replace")
    except requests.RequestException:
        continue
    text = trafilatura.extract(html) or ""
    if len(text.split()) < 50:  # pomijamy strony prawie bez treści
        continue
    doc = lxml.html.fromstring(html)
    name = " ".join(doc.xpath("string(//h1)").split()) or doc.findtext(".//title") or url
    pages.append({"url": url, "name": name.strip(), "text": text})

print(f"Strony z treścią: {len(pages)}")
```

trafilatura wycina menu, stopkę i sidebar, więc zostaje sama treść. Strony z mniej niż 50 słowami są pomijane, bo ich embedding opisywałby bardziej szablon niż temat. Jako nazwę strony notatnik bierze nagłówek H1, a gdy go brak, znacznik \<title>.

**Krok 3. Utwórz embeddingi (sekcja 5)**

```python
import time
import numpy as np
from google import genai
from google.genai import types
from google.colab import userdata

client = genai.Client(api_key=userdata.get("GEMINI_API_KEY"))

# model przyjmuje do 2048 tokenów – bierzemy tytuł + pierwsze ~700 słów
texts = [p["name"] + ". " + " ".join(p["text"].split()[:700]) for p in pages]

vectors = []
for i in tqdm(range(0, len(texts), 50)):
    for attempt in range(5):
        try:
            res = client.models.embed_content(
                model="gemini-embedding-001",
                contents=texts[i:i + 50],
                config=types.EmbedContentConfig(task_type="SEMANTIC_SIMILARITY",
                                                output_dimensionality=768),
            )
            break
        except Exception as e:  # np. limit zapytań na darmowym planie
            print("Czekam 30 s:", str(e)[:80])
            time.sleep(30)
    vectors += [e.values for e in res.embeddings]

emb = np.array(vectors)
emb /= np.linalg.norm(emb, axis=1, keepdims=True)
print("Embeddingi:", emb.shape)
```

Każda strona trafia do modelu jako „nazwa + pierwsze 700 słów”. Tyle mieści się w limicie 2048 tokenów, a początek tekstu zwykle najlepiej oddaje jego temat. Teksty idą do API paczkami po 50. Gdy API zwróci błąd (najczęściej przekroczenie limitu na darmowym planie), notatnik czeka 30 sekund i próbuje ponownie, maksymalnie 5 razy. Wektory mają 768 wymiarów i są normalizowane do długości 1, więc liczy się tylko ich kierunek, czyli znaczenie.

**Krok 4 i 5. Wyznacz centroid i policz odległości (sekcja 6)**

```python
import pandas as pd

centroid = emb.mean(axis=0)
site_focus = np.linalg.norm(centroid)  # = średnie podobieństwo do centroidu
centroid /= site_focus

dist = 1 - emb @ centroid
site_radius = np.percentile(dist, 90)

print(f"SITE FOCUS: {site_focus:.4f}")
print(f"SITE RADIUS: {site_radius:.4f}")

df = pd.DataFrame({
    "Adres URL": [p["url"] for p in pages],
    "Nazwa (H1 / title)": [p["name"] for p in pages],
    "Odległość od centroidu": dist.round(4),
}).sort_values("Odległość od centroidu", ascending=False)

print("\nPodstrony najdalej od głównego tematu:")
df.head(10)
```

Tu dzieje się najważniejsza część:

- **Centroid** to średnia ze wszystkich wektorów, czyli "główny temat" serwisu.
- **Site Focus** to długość tej średniej przed normalizacją. Gdy wektory stron mają długość 1, długość ich średniej jest dokładnie równa średniemu podobieństwu kosinusowemu stron do centroidu. Jeśli wszystkie strony mówią o tym samym, wektory wskazują w jedną stronę i wynik zbliża się do 1. Jeśli rozchodzą się w różne strony, średnia "kurczy się" i wynik spada.
- **Odległość podstrony&#x20;**&#x74;o 1 minus jej podobieństwo kosinusowe od centroidu.
- **Site Radius** to 90. percentyl odległości, czyli promień, w którym mieści się 90% podstron.

Na koniec notatnik buduje tabelę posortowaną od strony najdalszej od głównego tematu i pokazuje pierwszych 10 pozycji.

**Wykres (sekcja 7)**

```python
import plotly.graph_objects as go
from sklearn.decomposition import PCA

# odległość od środka = prawdziwa odległość; kierunek z PCA, żeby podobne strony leżały obok siebie
pc = PCA(n_components=2).fit_transform(emb)
angle = np.arctan2(pc[:, 1], pc[:, 0])
x, y = dist * np.cos(angle), dist * np.sin(angle)
names = [p["name"][:35] for p in pages]

fig = go.Figure()
fig.add_shape(type="circle", x0=-site_radius, y0=-site_radius, x1=site_radius, y1=site_radius,
              line=dict(color="gray", dash="dash"))
fig.add_trace(go.Scatter(x=x, y=y, mode="markers+text", text=names, textposition="top center",
                         textfont=dict(size=10), marker=dict(size=9),
                         hovertext=[p["url"] for p in pages], showlegend=False))
fig.add_trace(go.Scatter(x=[0], y=[0], mode="markers", showlegend=False, hovertext=["Centroid"],
                         marker=dict(symbol="star", size=22, color="black")))
lim = dist.max() * 1.2
fig.update_layout(title=f"Site Focus {site_focus:.3f} · Site Radius {site_radius:.3f}",
                  template="simple_white", height=750, width=850,
                  xaxis=dict(visible=False, range=[-lim, lim]),
                  yaxis=dict(visible=False, range=[-lim, lim], scaleanchor="x"))
fig.show()
```

Wykres łączy dwie informacje. **Odległość kropki od gwiazdki to prawdziwa odległość** podstrony od centroidu. **Kierunek** pochodzi z rzutu PCA, dzięki czemu strony o podobnej tematyce leżą obok siebie. Przerywany okrąg to Site Radius: wszystko, co leży poza nim, należy do 10% stron najdalszych od głównego tematu. Po najechaniu kursorem na kropkę zobaczysz jej adres URL.

**Eksport do CSV (sekcja 8)**

```python
from google.colab import files

df.to_csv("site_focus.csv", index=False, sep=";", decimal=",", encoding="utf-8-sig")
files.download("site_focus.csv")
```

Plik ma średnik jako separator kolumn i przecinek dziesiętny, więc polska wersja Excela otworzy go poprawnie bez importu. Kodowanie utf-8-sig dba o polskie znaki

### Wynik: liczby, tabela, wykres i plik CSV

Po uruchomieniu wszystkich komórek dostajesz cztery rzeczy:

1. **Dwie liczby**: SITE FOCUS (wyżej = bardziej spójne) i SITE RADIUS (wyżej = bardziej rozproszona treść).
2. **Tabelę 10 podstron najdalej od głównego tematu**, z adresem URL, nazwą (H1 lub title) i odległość od centroidu.
3. **Wykres&#x20;**&#x7A; centroidem w środku, podstronami wokół niego i okręgiem Site Radius.
4. **Plik site_focus.csv&#x20;**&#x7A;e wszystkimi analizowanymi podstronami, który pobierze się automatycznie.

Fragment prawdziwego pliku CSV z pomiaru mojej strony:

| **Adres URL**                                                            | **Nazwa (H1 / title)**                         | **Odległość od centroidu** |
| ------------------------------------------------------------------------ | ---------------------------------------------- | -------------------------- |
| <https://kamilwnek.pl/polityka-prywatnosci/>                             | Polityka prywatności                           | 0,1528                     |
| <https://kamilwnek.pl/blog/llms-txt-co-to-jest-i-czy-warto-go-stosowac/> | llms.txt - co to jest i czy warto go stosować? | 0,1362                     |
| <https://kamilwnek.pl/oferta/pozycjonowanie-stron/>                      | Pozycjonowanie stron                           | 0,0595                     |
| <https://kamilwnek.pl/>                                                  | Kamil Wnęk                                     | 0,0487                     |

### Najczęstsze problemy

- **Błąd przy sekrecie&#x20;**&#x47;EMINI_API_KEY. Sprawdź, czy nazwa sekretu jest wpisana dokładnie tak (wielkie litery, podkreślenie) i czy przełącznik Dostęp do notatnika jest włączony.
- **Błąd prasowania sitemapy**. Adres w SITEMAP_URL nie zwraca poprawnego XML-a: jest literówka, sitemapa jest spakowana (.gz), albo serwer blokuje zapytania i zawraca stronę błędu. Otwórz adres w przeglądarce i sprawdź, czy widzisz listę adresów.
- **"Strony z treścią" jest dużo mniej niż "Znaleziono adresów URL"**. Strona prawdopodobnie ładuje treść JavaScriptem, więc w surowym HTML-u nie ma tekstu, a trafilatura nie ma czego wyciąć. Takie strony wypadają przez próg 50 słów.
- **Limit zapytań API**. Komunikat "Czekam 30 s" oznacza, że przekroczyłeś limit darmowego planu. Notatnik sam stanowi próbę. Jeśli błąd się powtarza, zmniejsz MAX_URLS albo uruchom analizę później.
- **Wynik nie obejmuje całego serwisu.&#x20;**&#x4D;AX_URLS bierze pierwsze adresy w kolejności z sitemapy. W indeksie sitemap pierwsza podsitemapa to często wpisy blogowe, więc przy limicie 100 strony oferty mogą się nie załapać. Zwiększ limit albo analizuj podsitemapy osobno.
- **Długie artykuły**. Do embeddingu trafia tylko nazwa i pierwsze 700 słów. Jeśli artykuł zmienia temat w drugiej połowie, pomiar tego nie zobaczy.

## Jak interpretować wyniki?

Liczy się rozkład odległości i wskazanie konkretnych podstron, a nie jedna liczba dla całej domeny. Wartość bezwzględna zależy od modelu, więc porównuj serwis sam ze sobą w czasie albo różne części serwisu między sobą.

### Nie ma uniwersalnego "dobrego" wyniku

Modele embeddingowe dają wysokie podobieństwa nawet między dość różnymi tekstami, zwłaszcza z jednej branży i w jednym języku. W moim pomiarze Site Focus wyszedł 0,91, a najdalsza podstrona (polityka prywatności) miała podobieństwo do centroidu prawie 0,85. Wartości bezwzględne są więc „ściśnięte” w wąskim przedziale i inny model albo inne ustawienia (liczba wymiarów, typ zadania) dadzą inne liczby dla tego samego serwisu.

Dlatego nie szukaj progu typu „Site Radius poniżej 0,1 jest dobry”. Szukaj różnic: między pomiarami w czasie, między częściami serwisu, między Twoim serwisem a konkurencją. Zawsze z tymi samymi ustawieniami notatnika.

### Site Focus, Site Radius i lista outlierów

Obie liczby czytaj razem:

- **Wysoki Focus, niski Radius** - serwis wyspecjalizowany. Strony skupiają się wokół jednego tematu, a nawet te najdalsze nie odbiegają od niego mocno.
- **Wysoki Focus, wyraźnie wyższy Radius** - zwarty rdzeń i kilka stron, które odstają. To najczęstszy i najłatwiejszy przypadek: tabela najdalszych podstron dokładnie mówi, które adresy obejrzeć.
- **Niski Focus, wysoki Radius** - treść rozproszona po wielu tematach. Serwis albo ma kilka centrów tematycznych (wtedy analizuj je osobno), albo naprawdę pisze o wszystkim.

Na wykresie zwróć uwagę na dwie rzeczy: które kropki leżą poza okręgiem Site Radius i czy strony układają się w jedną chmurę, czy w kilka grup po różnych stronach gwiazdki.

### Analiza części serwisu zamiast całej domeny

Jeden centroid dla całej domeny bywa mylący. Jeśli serwis ma 200 stron oferty i 40 artykułów, centroid wyląduje blisko oferty, a blog z definicji będzie „daleko”, nawet jeśli sam w sobie jest bardzo spójny.

Najprościej rozwiązać to w notatniku przez zmianę SITEMAP_URL: uruchom analizę osobno dla podsitemapy wpisów (np. post-sitemap.xml), osobno dla stron (page-sitemap.xml) i porównaj wyniki. Część, która ma niski Radius względem własnego centrum, jest spójna, nawet jeśli w analizie całej domeny leży daleko od środka.

### Daleko do centroidu =/ do usunięcia

Odległość od centroidu to sygnał do przyjrzenia się stronie, a nie wyrok. Zanim cokolwiek zmienisz, sprawdź, jaką rolę strona pełni w serwisie.

| **Outlier**                             | Sprawdź                                                | Akcja                                                               |
| --------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------- |
| Ma ruch, konwersje lub linki zewnętrzne | Czy temat jest powiązany z głowną tematyką?            | **Zostaw**. Ewentualnie dodaj kontekst i linki do głównych tematów. |
| Temat powiązany, ale ujęty zbyt ogólnie | Czy da się go przepisać z perspektywy głównego tematu? | **Przepisz** pod główny temat serwisu.                              |
| Dobry tekst, ale z innego obszaru       | Czy pasuje do innego serwisu lub sekcji?               | **Przenieś** (z przekierowaniem 301).                               |
| Kilka słabych testów o tym samym        | Czy razem tworzą jeden dobry tekst?                    | **Scal** w jedną stronę.                                            |
| Brak ruchu, linków i funkcji            | Czy ktokolwiek zauważyłby jej brak?                    | **Usuń** z przekierowaniem lub kodem 410.                           |

Strony takie jak polityka prywatności, kontakt czy „O mnie” prawie zawsze leżą dalej od centrum, bo pełnią inną funkcję niż treści eksperckie. Są potrzebne użytkownikom i budują zaufanie (E-E-A-T), więc nie usuwaj ich z powodu wyniku pomiaru.

## Przykład. Analiza spójności serwisu kamilwnek.pl

Pomiar mojego serwisu pokazał, że jego środek wyznaczają strona główna i strony usługowe z klasycznego SEO, a artykuły o AI Search, czyli temat, w którym chcę się specjalizować, leżą na obrzeżach.

### Dane i ustawienia

- **Data pomiaru:&#x20;**&#x31; grudnia 2026.
- **Narzędzie:&#x20;**&#x6E;otatnik z artykułu, ustawienia domyślne (gemini-embedding-001, 768 wymiarów, SEMANTIC_SIMILARITY, nazwa + pierwsze 700 słów).
- **Sitemapa:&#x20;**<LinkRel href="https://kamilwnek.pl/sitemap_index.xml" nofollow>https\://kamilwnek.pl/sitemap_index.xml</LinkRel>.
- **Adresy URL:&#x20;**&#x32;2 znalezione, 21 z treścią (jedna strona kategorii bloga miała mniej niż 50 słów).
- **Wykluczenia:&#x20;**&#x62;rak. Celowo zostawiłem stronę polityki prywatności, kontakt i strony kategorii wpisów, żeby pokazać, jak wygląda wynik "prosto z notatnika".

To mały serwis. Przy 21 stronach jedna strona mocno przesuwa centroid, więc traktuję ten pomiar jako punkt wyjścia do kolejnych porównań, a nie twardą diagnozę.

### Wyniki

| **Wskaźnik**                           | Wartość |
| -------------------------------------- | ------- |
| Site Focus                             | 0,9121  |
| Site Radius (90. percentyl odległości) | 0,1255  |
| Mediana odległości                     | 0,0815  |
| Maksymalna odległość                   | 0,1528  |

![Wykres przedstawiający site focus i site radius dla strony kamilwnek.pl](../../assets/images/blog/site-focus-i-site-radius-jak-zmierzyc-spojnosc-tematyczna-serwisu-embeddingami/newplot-1.png)

Najdalej od głównego tematu:

| **Podstrona**                                  | Odległość |
| ---------------------------------------------- | --------- |
| Polityka prywatności                           | 0,1528    |
| llms.txt - co to jest i czy warto go wdrożyć?  | 0,1362    |
| Google patentuje strony generowane przez AI    | 0,1255    |
| Kontakt ("Porozmawiajmy o Twojej widoczności") | 0,1074    |
| Dane strukturalne - czym są i jak je wdrożyć?  | 0,1043    |

Najbliżej głównego tematu:

| **Podstrona**                         | **Odległość** |
| ------------------------------------- | ------------- |
| Strona główna                         | 0,0487        |
| Oferta ("Co mogę dla Ciebie zrobić?") | 0,0579        |
| Pozycjonowanie stron                  | 0,0595        |
| Audyt SEO                             | 0,0602        |

Na wykresie widać dwie grupy. Po prawej stronie gwiazdki leżą strony oferty (pozycjonowanie, link building, audyt, konsultacje), po lewej wpisy i kategorie bloga. Artykuły o llms.txt i patencie Google na strony generowane przez AI są na samym skraju lewej grupy, na granicy okręgu Site Radius albo poza nim.

### Wnioski i decyzje

1. **Najdalsza strona to polityka prywatności i to jest okej**. Tekst prawny z natury nie dotyczy SEO. Nie zmieniam go, a w kolejnych pomiarach będę go pomijał przy czytaniu listy. To dobra lekcja, pierwsze miejsce w tabeli nie zawsze jest problemem.
2. **Nie usuwam outlierów, tylko rozbudowuje ich temat.** Artykuły o AI są daleko, bo należą do obszaru, który dopiero buduję. Decyzja jest odwrotna niż „usuń”: rozbudowuję klastry o AI Search i semantycznym SEO według topical map, a w opisach usług mocniej akcentuję podejście semantyczne. Po publikacji kolejnych tekstów centroid powinien przesunąć się w stronę tych tematów. Sprawdzę to tym samym notatnikiem i z tymi samymi ustawieniami.

**Ograniczenia pomiaru:&#x20;**&#x6D;ała próba (21 stron, w tym strony prawne, kontakt i kategorie), jeden model embeddingów, do modelu trafia tylko początek każdego tekstu. Wynik pokazuje kierunek, a nie precyzyjną wartość.

## Jak poprawić spójność tematyczną serwisu?

Spójność poprawia się przez architekturę treści: topical map, jasne role podstron, linkowanie i porządkowanie treści odstających, a nie przez dopisywanie słów kluczowych.

### Topical map i role podstron

Zacznij od mapy tematów: jaki jest temat centralny serwisu, jakie podtematy go wspierają, która strona jest filarem, a które ją uzupełniają. Topical map pokazuje, czego brakuje i które istniejące teksty nie pasują do żadnego klastra. Nowe treści planuj tak, żeby wypełniały luki w mapie, a nie pojawiały się „bo temat jest modny”.

### Linkowanie wewnętrzne między powiązanymi tekstami

Linki nie zmieniają embeddingu pojedynczej strony, ale pokazują wyszukiwarce, które teksty tworzą wspólny obszar. Artykuły z jednego klastra powinny linkować do filaru i do siebie nawzajem, z anchorami opisującymi temat docelowej strony.

### Treści odstające: przepisz, przenieś, scal lub usuń

Tabela najdalszych podstron to gotowa lista do przeglądu. Pomiń strony o innej funkcji (prawne, kontakt), a dla pozostałych przejdź przez tabelę decyzji z sekcji o interpretacji. Najczęściej wystarczy przepisanie: ten sam temat, ale opisany z perspektywy głównej tematyki serwisu. Tekst „jak działa ChatGPT” na blogu o SEO może zostać przepisany na „jak ChatGPT wybiera strony do cytowania”.

### Pomiar cykliczny

Jeden pomiar daje zdjęcie, a wartość mają porównania. Powtarzaj pomiar regularnie, np. raz na kwartał, zawsze z tą samą sitemapą i tymi samymi ustawieniami notatnika. Zapisuj Site Focus, Site Radius i plik CSV z każdego pomiaru, a potem porównuj, czy liczby i lista najdalszych podstron się zmieniają. Jeśli zmienisz model, liczbę wymiarów albo typ zadania, policz od nowa także pomiary historyczne, bo takich wyników nie da się porównać.

## Podsumowanie

siteFocusScore i siteRadius to tylko dwa opisy pól w dokumentacji Google, ale wskazują na mierzalne zjawisko: jak daleko poszczególne strony odbiegają od tematu serwisu. Ten sam pomiar zrobisz w Google Colab w kilka minut, a jego największa wartość to nie dwie liczby, tylko lista konkretnych podstron do przejrzenia i porównanie wyników w czasie.
