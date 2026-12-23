[🇬🇧 English](../../README.md) · [🌍 Polski ▾](../README.md)

# A-Starry-Sky

A-Starry-Sky to kopuła nieba dla [A-Frame Web Framework](https://aframe.io/). Ma zapewniać prosty, gotowy do użycia komponent, dzięki któremu można tworzyć piękne cykle dnia i nocy w swoich projektach.

> **Uwaga: wymaga mocnego GPU — nie otwierać na telefonie komórkowym.**

**Wymagania GPU:** przeglądarka musi zgłaszać co najmniej 32 jednostki tekstur (`MAX_TEXTURE_IMAGE_UNITS`). WebGL2 gwarantuje tylko 16, a na urządzeniu z 16 jednostkami część sceny się nie wyrenderuje. Swoją wartość można sprawdzić na [webglreport.com](https://webglreport.com/?v=2) w sekcji "Max Texture Image Units".

**[Demo na żywo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=today)** — Niebo w czasie rzeczywistym z dzisiejszą datą nad pustynią.

| Przykład | Opis |
|:---|:---|
| [Zaćmienie Słońca](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=eclipse) | Całkowite zaćmienie Słońca z koroną |
| [Zaćmienie Księżyca](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=lunar-eclipse) | Cień Ziemi na Księżycu |
| [Gwiazda Betlejemska (1226 n.e.)](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=christmas-star) | Wielkie złączenie Jowisza i Saturna |
| [Mars](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars) | Niestandardowa atmosfera marsjańska |
| [Własna atmosfera](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mie-rayleigh) | Inne wartości rozpraszania Mie/Rayleigha |
| [Duża wysokość](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude) | Niebo z wysokości 20 km |
| [Zorza polarna](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora) | ⚠️ Duże obciążenie GPU |
| [Lekkie chmury](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-light) | ⚠️ Duże obciążenie GPU |
| [Średnie chmury](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-medium) | ⚠️ Duże obciążenie GPU |
| [Gęste chmury](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-heavy) | ⚠️ Duże obciążenie GPU |
| [Layered Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=layered-clouds) | Cumulusy pod warstwą średnich chmur altocumulus · ⚠️ Duże obciążenie GPU |
| [Mackerel Sky](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mackerel-sky) | Pofalowana warstwa altocumulusów w późnopopołudniowym świetle · ⚠️ Duże obciążenie GPU |
| [Overcast](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=overcast) | Niskie stratusy pod grubą warstwą altostratusów · ⚠️ Duże obciążenie GPU |
| [Building Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=storm) | Wypiętrzające się chmury zwiastujące burzę · ⚠️ Duże obciążenie GPU |
| [Sunset Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sunset-clouds) | Zachodzące słońce oświetla od dołu dwie warstwy chmur · ⚠️ Duże obciążenie GPU |
| [Sundogs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sundogs) | Słońca poboczne i krąg parheliczny przy niskim porannym słońcu |
| [22° Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-22) | Klasyczny pierścień 22° wokół słońca |
| [Tangent Arcs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-arcs) | Górny łuk styczny i halo opisane |
| [Full Halo Display](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-mixed) | Pierścień, słońca poboczne i łuki naraz |
| [Moon Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=moon-halo) | Pierścień 22° wokół księżyca |
| [Milky Way](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=milky-way) | Noc w nowiu z Drogą Mleczną nad głową |
| [Great Aurora Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora-storm) | Burza geomagnetyczna Kp 9 nad Fairbanks na Alasce · ⚠️ Duże obciążenie GPU |

> **Lepiej razem:** A-Starry-Sky 1.3.0 ukazuje się równolegle z **a-water** i **a-faraway-land**, a kilka funkcji jest dla nich stworzonych. Ich cienie, odbicia i światło nieba odczytują niebo, gdy wszystkie trzy są na stronie. Wszystko na niebie działa samodzielnie, ale **cienie chmur na lądzie i morzu, odbicia chmur, zabarwione chmurami światło nieba oraz oświetlenie świata przez niebo** (zob. [Oświetlenie świata pod niebem](#oświetlenie-świata-pod-niebem)) najbardziej się opłacają, gdy teren i woda pochodzą z tych dwóch bibliotek. Zwykłe oświetlone materiały three.js i prymitywy A-Frame również łapią cienie chmur, ale tylko a-water i a-faraway-land odczytują odbicia chmur i resztę.

## Wymagania wstępne

Biblioteka jest przeznaczona dla [A-Frame Web Framework](https://aframe.io/) w wersji 1.8.0+. Wymaga też przeglądarki zgodnej z Web XR.

`https://aframe.io/releases/1.8.0/aframe.min.js`

## Instalacja

Skopiuj *a-starry-sky.v1.3.1.min.js* oraz foldery *assets* i *wasm* do swojego projektu. Dodaj poniższe skrypty do swojego HTML — zwróć uwagę, że `starry-sky-web-worker.js` **nie** jest tu dołączany; zamiast tego odwołujemy się do niego bezpośrednio w znaczniku `<a-starry-sky>`.

Budowanie ze źródeł: wersja znajduje się w `src/python/version.txt` (samo `1.3.0`). Edytuj ją i uruchom `python3 src/python/make-combined.py`. Skrypt zapisze wersjonowane pliki `.js`/`.min.js`, nadpisze stabilne kopie `.master.js`/`.master.min.js` i usunie pliki poprzedniej wersji z `dist/`.

```html
<script src="https://aframe.io/releases/1.8.0/aframe.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/a-starry-sky.v1.3.1.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/wasm/interpolation-engine.js"></script>
```

Gdy odwołania są już ustawione, dodaj komponent `<a-starry-sky>` do swojego znacznika `<a-scene>` z A-Frame, wskazując adres URL workera stanu nieba, w ten sposób.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js"></a-starry-sky>
</a-scene>
```

Ten minimalny kod da niebo poruszające się w czasie rzeczywistym dla szerokości i długości geograficznej San Francisco w Kalifornii. Możemy jednak zrobić znacznie więcej. A-Starry-Sky ma sporo własnych znaczników HTML, które pomagają dostosować
stan nieba.

**UWAGA: ta kopuła nieba jest niezmienna. Oznacza to, że ustawienia, z którymi startujesz, pozostaną stałe na danej stronie. Niestety, na tym etapie zbyt trudne jest uczynienie kodu zmiennym.**

## Ustawianie lokalizacji

**Znacznik** | **Opis** | **Wartość domyślna**
:--- | :--- | :---
`<sky-location>` | Znacznik nadrzędny. Zawiera znaczniki podrzędne sky-latitude i sky-longitude. | N/A
`<sky-latitude>` | Ustawia szerokość geograficzną lokalizacji. Północ od równika to **wartości dodatnie**. | 38
`<sky-longitude>` | Ustawia długość geograficzną lokalizacji. Zachód od [południka zerowego](https://en.wikipedia.org/wiki/Prime_meridian) to **wartości ujemne**. | -122

Możesz ustawić niebo na dowolną szerokość i długość geograficzną na planecie Ziemia. Lokalizacje przydają się, by przekazać graczom poczucie pór roku, zmieniając łuki Słońca lub Księżyca. Szerokość geograficzna decyduje też o tym, które gwiazdy widać na nocnym niebie. Zarówno szerokość, jak i długość geograficzna są kluczowe dla zjawisk zależnych od czasu, takich jak zaćmienia Słońca i Księżyca. Dotyczy to zwłaszcza zaćmień całkowitych Słońca, jeśli chcesz je przeżyć. Mimo to ustawienie lokalizacji jest łatwiejsze niż wybór miejsca. Wystarczy wziąć wybraną lokalizację z [Google Earth](https://earth.google.com/web/) lub innego źródła map i wpisać wartości do odpowiednich znaczników w ten sposób,

Jedźmy do Nowego Jorku!
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-location>
      <sky-latitude>40.7</sky-latitude>
      <sky-longitude>-74.0</sky-longitude>
    </sky-location>
  </a-starry-sky>
</a-scene>
```

Dobrze, ale co z Perth w Australii?
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-location>
      <sky-latitude>-32</sky-latitude>
      <sky-longitude>116</sky-longitude>
    </sky-location>
  </a-starry-sky>
</a-scene>
```

Zwróć uwagę, że długości geograficzne na zachód od [południka zerowego](https://en.wikipedia.org/wiki/Prime_meridian) są ujemne (np. Nowy Jork, Buenos Aires).

## Ustawianie czasu

**Znacznik** | **Opis** | **Wartość domyślna**
:--- | :--- | :---
`<sky-time>` | Znacznik nadrzędny. Zawiera wszystkie znaczniki podrzędne związane z datą lub czasem. | N/A
`<sky-date>` | Lokalna data i godzina w formacie **ROK-MIESIĄC-DZIEŃ GODZINA:MINUTA:SEKUNDA**/*2021-03-21 13:45:51*. Godziny liczone są w systemie 0-23. 0 to 00:00, a 23 to 23:00. | Bieżąca data
`<sky-speed>` | Mnożnik czasu, używany do przyspieszania lub spowalniania obliczeń astronomicznych. | 1.0
`<sky-utc-offset>` | Przesunięcie UTC dla tej lokalizacji. Wartości ujemne oznaczają zachód od [południka zerowego](https://en.wikipedia.org/wiki/Prime_meridian), w przeciwieństwie do wartości długości geograficznej. **Pamiętaj, że czas UTC nie uwzględnia czasu letniego** | `round(longitude / 15)`

Ustaw `<sky-date>` na **czas lokalny** wybranej lokalizacji, a następnie ustaw `<sky-utc-offset>`, by pasował do tej strefy czasowej. Na przykład Nowy Jork to UTC-4 (latem) lub UTC-5 (zimą) — czas letni nie jest stosowany automatycznie.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <!-- Poprzednie ustawienia lokalizacji -->
    <sky-location>
      <sky-latitude>40.7</sky-latitude>
      <sky-longitude>-74.0</sky-longitude>
    </sky-location>

    <!-- Możesz tu ustawić przesunięcie UTC, wystarczy tak! -->
    <sky-time>
      <sky-utc-offset>-4</sky-utc-offset>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

Zauważ, że ponownie dodajesz nadrzędny znacznik `<sky-time>`, który zawiera wszystkie odpowiednie znaczniki podrzędne dla ustawień czasu.

Nie musisz jednak trzymać się czasu lokalnego komputera. Może zróbmy coś ciekawszego, na przykład podróż w czasie! Podobno będzie ciekawe [zaćmienie Słońca](https://eclipse.gsfc.nasa.gov/SEgoogle/SEgoogle2001/SE2024Apr08Tgoogle.html) [8 kwietnia 2024 roku o 1:27 PM (13:27 czasu 24-godzinnego) w Del Rio w Teksasie](https://nationaleclipse.com/cities_total.html). Sprawdźmy je!

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-location>
      <sky-latitude>29.3709</sky-latitude>
      <sky-longitude>-100.8959</sky-longitude>
    </sky-location>
    <sky-time>
      <sky-date>2024-04-08 13:27:00</sky-date>
      <sky-utc-offset>-5</sky-utc-offset>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

Przegapiłeś [Gwiazdę Betlejemską](https://www.nasa.gov/feature/the-great-conjunction-of-jupiter-and-saturn)? Nie, nie. Nie tę. Tę z roku 1226 n.e. Dobrze, że mamy maszynę czasu, a A-Starry-Sky obsługuje teraz planety :D.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <sky-date>1226-12-26 21:00:00</sky-date>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

Ta podróż w czasie jest zabawna, ale może zainteresuje Cię też zmiana *prędkości* czasu. Cykle dnia i nocy w grach często przebiegają szybciej niż w rzeczywistości, a możesz też chcieć na stałe zatrzymać czas, by uchwycić konkretny moment dla swojego oświetlenia. Aby to zrobić, dodaj znacznik `<sky-speed>`.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <!-- Będzie teraz osiem dni w świecie gry na każdy dzień w prawdziwym życiu. -->
      <sky-speed>8</sky-speed>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

Oczywiście, jeśli robisz to w trwałym świecie, pamiętaj o uwzględnieniu przyspieszonego upływu czasu przy tworzeniu swojego HTML. Konfiguracja dynamicznego HTML dla nieba zależy jednak od Ciebie.

## Zmiana ustawień atmosfery

**Znacznik** | **Opis** | **Wartość domyślna**
:--- | :--- | :---
`<sky-atmospheric-parameters>` | Znacznik nadrzędny. Zawiera wszystkie znaczniki podrzędne związane z ustawieniami atmosfery. | N/A
`<sky-camera-height>` | Wysokość kamery nad Ziemią. | 0.0km
`<sky-mie-directional-g>` | Opisuje, ile światła jest rozpraszane do przodu przez rozpraszanie Mie, czyli białawą aureolę widoczną wokół Słońca, powodowaną przez większe cząstki w atmosferze. Im wyższe mie-directional G, tym bardziej zakurzona wydaje się atmosfera. | 0.8
`<sky-sun-intensity>` | Intensywność Słońca w shaderze atmosferycznym. | 1367.0
`<sky-moon-intensity>` | Intensywność Księżyca w shaderze atmosferycznym. | 29.0
`<sky-mie-beta>` | Zależność rozpraszania światła od barwy dla rozpraszania Mie, odpowiedzialnego głównie za „poświatę” blisko Słońca. Rozpraszanie jest dość równomierne dla wszystkich częstotliwości. | rgb(4.44E-3, 4.44E-3, 4.44E-3)
`<sky-rayleigh-beta>` | Zależność rozpraszania światła od barwy dla rozpraszania Rayleigha, odpowiedzialnego głównie za niebieską barwę nieba. Zauważ, że kanał niebieski ma domyślnie najwięcej rozpraszania. | rgb(5.8e-3, 1.35e-2, 3.31e-2)
`<sky-ozone-beta>` | Zależność rozpraszania światła od barwy dla warstwy ozonowej, kluczowej dla głębokich błękitów w pobliżu zachodu Słońca. | rgb(413.470734338, 413.470734338, 2.1112886E-13)
`<sky-atmosphere-height>` | Wysokość graniczna, po której atmosfera „się kończy”. | 80.0 km
`<sky-radius-of-earth>` | Promień planety lub Ziemi. | 6366.7 km
`<sky-rayleigh-scale-height>` | Wysokość skali zaniku dla rozpraszania Rayleigha, przy założeniu wykładniczego zaniku. Rozpraszanie Rayleigha pochodzi od gazów atmosferycznych, stąd ma znacznie większą wysokość skali. | 8.4
`<sky-mie-scale-height>` | Wysokość skali zaniku dla rozpraszania Mie, przy założeniu wykładniczego zaniku. Rozpraszanie Mie pochodzi od większych cząstek, więc zwykle zanika szybciej, stąd mniejsza charakterystyczna wysokość. | 1.25
`<sky-ozone-percent-of-rayleigh>` | Procent ozonu obecnego w niebie, używany do ustawienia odbicia ozonu o zachodzie Słońca. | 6E-7
`<sky-moon-angular-diameter>` | Średnica kątowa Księżyca, widziana na niebie.  | 3.15 stopnia
`<sky-sun-angular-diameter>` | Średnica kątowa Słońca, widziana na niebie. | 3.38 stopnia
`<sky-number-of-atmospheric-lut-ray-steps>` | Liczba kroków do krawędzi nieba, jakie wykonuje śledzenie promieni, zbierając światło dla atmosferycznych LUT. | 60 kroków
`<sky-number-of-atmospheric-lut-gathering-steps>` | Liczba kroków kątowych wykonywanych w każdym punkcie wzdłuż promienia dla rozpraszania k-tego rzędu. | 32 kroki
`<sky-number-of-scattering-orders>` | Liczba przebiegów rozpraszania wyższego rzędu (k-tego), które zostaną zapisane do LUT rozpraszania wewnętrznego. Wyższe wartości zwiększają jakość kosztem czasu wypalania LUT. | 4
`<sky-parameters-color-red>` | Składowa czerwona używana w znacznikach `<sky-rayleigh-beta>`, `<sky-mie-beta>` i `<sky-ozone-beta>`. | N/A
`<sky-parameters-color-green>` | Składowa zielona używana w znacznikach `<sky-rayleigh-beta>`, `<sky-mie-beta>` i `<sky-ozone-beta>`. | N/A
`<sky-parameters-color-blue>` | Składowa niebieska używana w znacznikach `<sky-rayleigh-beta>`, `<sky-mie-beta>` i `<sky-ozone-beta>`. | N/A

Parametry atmosfery mają jedno z najobszerniejszych API w całej bazie kodu. Choć te wartości mogą posłużyć do tworzenia własnych nieb przez doświadczonego dewelopera, większość użytkowników powinna trzymać się wartości domyślnych. Kilka wartości jest jednak szczególnie przydatnych i dość łatwych do zrozumienia.

Jedną z najbardziej prawdopodobnych rzeczy do zmiany jest rozmiar Słońca i Księżyca. W rzeczywistości Słońce ma średnicę kątową 0,53 stopnia, a Księżyc 0,50 stopnia. Użycie tych wartości w symulatorze lepiej odda rzeczywistość, ale w większości symulacji wychodzą za małe, zwłaszcza na urządzeniach innych niż VR, takich jak monitory. Aby zmienić te wartości na większe lub mniejsze, wystarczy zmienić wartości w odpowiednich znacznikach.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <sky-sun-angular-diameter>0.53</sky-sun-angular-diameter>
      <sky-moon-angular-diameter>0.5</sky-moon-angular-diameter>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

Możesz też chcieć zmienić swoją początkową wysokość nad planetą. Można to łatwo ustawić znacznikiem `<sky-camera-height>`, choć niebo będzie też dynamicznie dostosowywać się do Twojej wysokości, gdy przesuwasz kamerę wyżej lub niżej. Ustawia to wysokość początkową sceny w kilometrach, przy czym maksymalna wysokość to *80 km*, a minimalna *0 km*.

[Przykład dużej wysokości](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- Wzbijmy się trochę wyżej. Powietrze jest tu rzadsze. -->
      <sky-camera-height>20.0</sky-camera-height>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

Możesz też chcieć zmienić skład swojej atmosfery. Ten element daje dostęp do różnych mechanizmów sterowania niebem, dzięki którym będzie wyglądać tak, jak chcesz. Załóżmy, że wolisz wartości Rayleigha z [The Mathematics of Rayleigh Scattering](https://www.alanzucconi.com/2017/10/10/atmospheric-scattering-3/) zamiast naszych wartości domyślnych (5.8e-3, 1.35e-2, 3.31e-2) -> (5.19E-3, 1.21E-2, 2.96E-2), a chcesz użyć bety 4.44E-3 -> 2E-3; możesz łatwo podmienić je w kodzie.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <sky-rayleigh-beta>
        <sky-parameters-color-red>5.19E-3</sky-parameters-color-red>
        <sky-parameters-color-green>1.21E-2</sky-parameters-color-green>
        <sky-parameters-color-blue>2.96E-2</sky-parameters-color-blue>
      </sky-rayleigh-beta>
      <sky-mie-beta>
        <sky-parameters-color-red>2E-3</sky-parameters-color-red>
        <sky-parameters-color-green>2E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>2E-3</sky-parameters-color-blue>
      </sky-mie-beta>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

To jednak nie jest zbyt ekscytujące. Spróbujmy czegoś nieco szalonego. Podążmy za pracą [Physically Based Rendering of the Martian Atmosphere](https://elib.dlr.de/86477/1/Collienne_GI_VRAR_2013.pdf) i polećmy na Marsa! Tam zamienia się użycie rozpraszania Rayleigha i Mie, więc powinniśmy też zamienić ich charakterystyczne wysokości. Większość rozpraszania na Marsie pochodzi z rozpraszania Mie na dużych cząstkach, przy bardzo cienkiej atmosferze. W konsekwencji możemy praktycznie wyłączyć Mie (Rayleigha) i zamienić ich charakterystyczne wysokości. Powinniśmy też zmienić promień planety i być może zamienić wysokość atmosfery na lepsze wartości dla śledzenia promieni.

[Przykład Marsa](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- Zauważ, że Mars rozprasza bardziej czerwone światło -->
      <sky-rayleigh-beta>
        <sky-parameters-color-red>50E-3</sky-parameters-color-red>
        <sky-parameters-color-green>34E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>14E-3</sky-parameters-color-blue>
      </sky-rayleigh-beta>
      <sky-rayleigh-scale-height>11.0</sky-rayleigh-scale-height>

      <!-- Kilka zmian w Mie też pomaga -->
      <sky-mie-directional-g>0.9</sky-mie-directional-g>
      <sky-mie-beta>
        <sky-parameters-color-red>1.8E-3</sky-parameters-color-red>
        <sky-parameters-color-green>1.8E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>1.8E-3</sky-parameters-color-blue>
      </sky-mie-beta>
      <sky-mie-scale-height>2.0</sky-mie-scale-height>

      <!-- Pamiętaj, by wyłączyć ozon -->
      <sky-ozone-percent-of-rayleigh>0.0</sky-ozone-percent-of-rayleigh>

      <!-- No cóż, w naszym przypadku — Mars... -->
      <sky-radius-of-earth>3389.5</sky-radius-of-earth>
      <sky-atmosphere-height>80.0</sky-atmosphere-height>

      <!-- Słońce jest mniejsze, a Księżyc możemy w ogóle usunąć -->
      <sky-sun-angular-diameter>0.35</sky-sun-angular-diameter>
      <sky-moon-angular-diameter>0.0</sky-moon-angular-diameter>
      <sky-sun-intensity>590.0</sky-sun-intensity>
      <sky-moon-intensity>0.0</sky-moon-intensity>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

Możesz też dostroić liczbę kroków śledzenia promieni LUT, choć wartości domyślne są już bliskie optymalnym, a zmiany rzadko są zauważalne.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- Niższe wartości dają wydajność, wyższe dokładność (wartości domyślne, 60 i 32, pasują w większości przypadków) -->
      <sky-number-of-atmospheric-lut-ray-steps>60</sky-number-of-atmospheric-lut-ray-steps>
      <sky-number-of-atmospheric-lut-gathering-steps>32</sky-number-of-atmospheric-lut-gathering-steps>
      <sky-number-of-scattering-orders>4</sky-number-of-scattering-orders>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

## Modyfikowanie domyślnych ustawień oświetlenia

**Znacznik** | **Opis** | **Wartość domyślna**
:--- | :--- | :---
`<sky-lighting>` | Znacznik nadrzędny. Zawiera wszystkie znaczniki podrzędne związane z oświetleniem sceny. | N/A
`<sky-sun-intensity>` | Mnożnik intensywności światła słonecznego; można nim rozjaśnić lub przyciemnić bezpośrednie oświetlenie słoneczne. | 1.0
`<sky-moon-intensity>` | Mnożnik intensywności światła księżycowego; można nim rozjaśnić lub przyciemnić bezpośrednie oświetlenie księżycowe. | 1.0
`<sky-ambient-intensity>` | Mnożnik intensywności oświetlenia otoczenia; można nim rozjaśnić lub przyciemnić system oświetlenia otoczenia. | 1.0
`<sky-minimum-ambient-lighting>` | Minimalna ilość światła otoczenia w systemie. | 0.01
`<sky-maximum-ambient-lighting>` | Maksymalna ilość światła otoczenia w systemie. | INF
`<sky-atmospheric-perspective-type>` | Może mieć wartość *normal*, *advanced* lub *none*. Wymagane dla mgły sceny. *normal* używa oryginalnego modelu mgły wykładniczej; *advanced* używa modelu opartego na Preethamie, dla lepszego zróżnicowania barw horyzontu, kosztem większego obciążenia GPU. | normal
`<sky-atmospheric-perspective-density>` | Tylko dla mgły *normal*. Steruje parametrem gęstości wykładniczej mgły sceny. Kolor ustawiany jest automatycznie z oświetlenia sceny. Ignorowane, jeśli typ mgły sceny to *advanced* | 0.007
`<sky-atmospheric-perspective-distance-multiplier>` | Tylko dla mgły *advanced*. Mnoży odległość do mgły w modelu zaawansowanym. | 2.0
`<sky-ground-color>` | Znacznik nadrzędny. Zawiera znaczniki `<sky-ground-color-{color-channel}>`, opisujące kolor podstawy gruntu dla oświetlenia odbitego od powierzchni. | N/A
`<sky-ground-color-red>` | Opisuje zmiany kanału koloru **czerwonego** w znacznikach `<sky-ground-color>`. | 66
`<sky-ground-color-green>` | Opisuje zmiany kanału koloru **zielonego** w znacznikach `<sky-ground-color>`. | 44
`<sky-ground-color-blue>` | Opisuje zmiany kanału koloru **niebieskiego** w znacznikach `<sky-ground-color>`. | 2
`<sky-shadow-camera-resolution>` | Rozdzielczość w pikselach kamery bezpośredniego oświetlenia, używanej do tworzenia cieni. Wyższe wartości dają lepszej jakości cienie kosztem większego obciążenia kodu. | 2048
`<sky-shadow-camera-size>` | Rozmiar obszaru kamery używanego do rzucania cieni. Większe rozmiary obejmują większą część sceny, ale powodują problemy z aliasingiem, bo każdy piksel kamery rozkłada się na szerszy obszar. | 32.0
`<sky-sun-bloom>` | Znacznik nadrzędny, zawiera wszystkie właściwości przebiegu renderowania poświaty Słońca. | N/A
`<sky-moon-bloom>` | Znacznik nadrzędny, zawiera wszystkie właściwości przebiegu renderowania poświaty Księżyca. | N/A
`<sky-bloom-enabled>` | Włącza (true) lub wyłącza (false) poświatę dla tego obiektu astronomicznego. | true
`<sky-bloom-exposure>` | Zmienia parametr ekspozycji filtru poświaty — ilość, przez którą mnoży się światło zwracane do kamery. | 1.0
`<sky-bloom-threshold>` | Zmienia parametr progu filtru poświaty — minimalna intensywność, przy której włącza się poświata. | {sun: 4.0, moon: 1.5}
`<sky-bloom-strength>` | Zmienia parametr siły filtru poświaty — jak mocno „świecić” wybrane piksele. | {sun: 0.05, moon: 0.9}
`<sky-bloom-radius>` | Zmienia parametr promienia filtru poświaty — odległość, na jaką rozlewa się poświata. | {sun: 0.0, moon: 1.4}

Znaczniki oświetlenia nieba przydają się do kontrolowania cech bezpośredniego i pośredniego oświetlenia sceny. W wersji 1.0.0 niebo zmniejsza liczbę świateł kierunkowych z 2 (Słońce i Księżyc) do 1 (tylko jedno, najbardziej dominujące źródło światła). Światło kierunkowe jest zawsze skierowane na kamerę użytkownika i rzuca cienie wokół tej kamery. Choć światło kierunkowe może obsługiwać różne typy cieni, ta biblioteka nie jest miejscem do ich kontroli. Typ cienia ustawia się zamiast tego w znaczniku `<a-scene>`, zgodnie z opisem [tutaj](https://aframe.io/docs/1.2.0/components/light.html#adding-real-time-shadows). Możesz więc ustawić wartość na dowolną z poniższych.

```html
<a-scene shadow="type: pcfsoft">
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js"></a-starry-sky>
</a-scene>
```

```html
<a-scene shadow="type: pcf">
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js"></a-starry-sky>
</a-scene>
```

```html
<a-scene shadow="type: basic">
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js"></a-starry-sky>
</a-scene>
```

Niestety, w chwili pisania tego tekstu A-Frame nie obsługuje jeszcze variance shadow maps, choć istnieje otwarte zgłoszenie w tej sprawie. Ponadto typ cienia wybrany dla oświetlenia Słońca i Księżyca będzie też typem cienia dla wszystkich innych świateł w scenie, więc uwzględnij to przy wyborze cieni.

Jakość cieni możesz też kontrolować przez rozmiar i rozdzielczość kamery cieni. Zwiększenie rozmiaru obejmuje więcej sceny; zwiększenie rozdzielczości wyostrza wynik — ale oba mają koszt dla GPU, więc dobierz je do swoich potrzeb. Warto też wyłączyć cienie na dużych meshach otoczenia, bo często wychodzą poza frustum i dają brzydką, kwadratową krawędź cienia.

```html
<a-scene shadow="type: pcfsoft">
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Zwiększ rozmiar, by rzucać cienie dalej od kamery -->
      <sky-shadow-camera-size>120</sky-shadow-camera-size>
      <!-- Zwiększ rozdzielczość, by cienie pozostały ostre przy większych rozmiarach -->
      <sky-shadow-camera-resolution>4096</sky-shadow-camera-resolution>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Gdy cienie w scenie będą już wyglądać dobrze, prawdopodobnie zechcesz dostosować kolor „gruntu”. A-Starry-Sky obsługuje teraz potrójne półkuliste oświetlenie, które używa splotu po kolorach nieba w połączeniu z modelem rozpraszania światła gruntu, na osobnym wątku CPU przez web workery. Domyślny kolor gruntu to jednak brąz. Możesz mieć zieloną łąkę albo lazurowy ocean. Aby ustawić kolor gruntu, użyj znacznika `<sky-ground-color>` wraz z jego znacznikami podrzędnymi dla kanałów koloru. Załóżmy, że chcemy ustawić grunt na jaskrawą zieleń dla bujnej łąki.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <sky-ground-color>
        <sky-ground-color-red>85</sky-ground-color-red>
        <sky-ground-color-green>231</sky-ground-color-green>
        <sky-ground-color-blue>5</sky-ground-color-blue>
      </sky-ground-color>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Zauważ, że powyższe wartości są znormalizowane w zakresie od 0 do 255. Zatem kombinacja r, g, b równa 0, 0, 0 to czerń, a 255, 255, 255 to biel. Powyższy kolor może być też nieco zbyt jasny, przez co grunt będzie „świecić” nawet przy najmniejszym świetle. Aby to przyciemnić, po prostu przyciemnij nieco kolor.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <sky-ground-color>
        <sky-ground-color-red>33</sky-ground-color-red>
        <sky-ground-color-green>90</sky-ground-color-green>
        <sky-ground-color-blue>2</sky-ground-color-blue>
      </sky-ground-color>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Mimo to, jeśli którykolwiek z kanałów koloru przekroczy 255, na tę chwilę nie ma niestety sposobu, by „wzmocnić kolor” ani sprawić, by grunt „świecił w ciemności”. Ponadto kolor gruntu jest stały we wszystkich punktach, więc jeśli w scenie jest wiele kolorów, najlepiej wybrać ten, który leży w środku wszystkich pozostałych.

Oprócz obsługi oświetlenia gruntu możesz teraz bezpośrednio kontrolować intensywność bezpośredniego i otoczeniowego oświetlenia. Zmiana intensywności Słońca lub Księżyca jest łatwa: wystarczy użyć wielokrotności wartości domyślnej, by ustawić, o ile jaśniejsze lub ciemniejsze ma być dane ciało niebieskie. Tą samą metodą możesz wzmocnić lub przyciemnić intensywność otoczenia, by zwiększyć lub zmniejszyć ilość światła otoczenia w scenie.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Zróbmy Słońce dwa razy jaśniejszym -->
      <sky-sun-intensity>2.0</sky-sun-intensity>

      <!-- Ale Księżyc zróbmy o połowę ciemniejszym -->
      <sky-moon-intensity>0.5</sky-moon-intensity>

      <!-- Ale dajmy dziesięciokrotnie więcej światła otoczenia -->
      <sky-ambient-intensity>10.0</sky-ambient-intensity>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Możesz też chcieć kontrolować podłogę lub sufit dla światła otoczenia, by zawsze mieć pewną ilość światła lub maksymalną jego ilość.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Rozjaśnijmy trochę -->
      <sky-minimum-ambient-lighting>0.5</sky-minimum-ambient-lighting>

      <!-- Ale nie przesadźmy. -->
      <sky-maximum-ambient-lighting>1.0</sky-maximum-ambient-lighting>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Na pewnym etapie możesz chcieć zmienić parametry efektów poświaty dodawanych do Słońca lub Księżyca na niebie. *a-starry-sky* korzysta z [Unreal Bloom Pass](https://threejs.org/examples/webgl_postprocessing_unreal_bloom.html) z THREE.JS. Intensywność dla wszystkich obiektów astronomicznych kontroluje się osobno, odpowiednio znacznikami nadrzędnymi `<sky-sun-bloom>` i `<sky-moon-bloom>`. Ich znaczniki podrzędne kontrolują cechy poświaty.

Zacznijmy od zmiany kilku parametrów

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Przyciemnijmy trochę Słońce -->
      <sky-sun-bloom>
        <sky-bloom-strength>0.1</sky-bloom-strength>
        <sky-bloom-radius>0.1</sky-bloom-radius>
      </sky-sun-bloom>

      <!-- Ale zwiększmy też intensywność Księżyca -->
      <sky-moon-bloom>
        <sky-bloom-strength>2.0</sky-bloom-strength>
        <sky-bloom-radius>1.0</sky-bloom-radius>
        <sky-bloom-threshold>0.0</sky-bloom-threshold>
      </sky-moon-bloom>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Możemy też całkowicie wyłączyć poświatę, co nieco zmniejszy obciążenie GPU.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <sky-sun-bloom>
        <sky-bloom-enabled>false</sky-bloom-enabled>
      </sky-sun-bloom>
      <sky-moon-bloom>
        <sky-bloom-enabled>false</sky-bloom-enabled>
      </sky-moon-bloom>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Ostatnim elementem oświetlenia nieba, który prawdopodobnie zechcesz zmienić, jest gęstość perspektywy atmosferycznej. *a-starry-sky* oferuje dwa modele mgły, zależnie od potrzeb.
Dla słabszych systemów obsługuje podstawową wykładniczą perspektywę atmosferyczną, która zbiera światło z całego nieba na web workerze, a następnie stosuje je tak jak zwykłą mgłę wykładniczą. Aby kontrolować parametr gęstości światła wykładniczego, użyj znacznika `<sky-atmospheric-perspective-density>`. Wartości początkowe są ustawione wysoko, by dać zauważalną perspektywę atmosferyczną nawet w małych scenach, więc możesz chcieć zmniejszyć wartość z domyślnych *0.007*. Pamiętaj też, by ustawić bieżący typ perspektywy na *normal* w znaczniku `<sky-atmospheric-perspective-type>`.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- choć domyślna wartość to 0.007, gęstość perspektywy atmosferycznej jest bardzo kapryśna w zmianach, więc potrzebne są tylko niewielkie korekty. -->
      <sky-atmospheric-perspective-type>normal</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-density>0.003</sky-atmospheric-perspective-density>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Dla mocniejszych systemów możesz jednak symulować shader atmosferyczny oparty na Preethamie, który daje większą różnorodność barw horyzontu zamiast stałych kolorów używanych w ustawieniu *normal*. Rozwiązanie to nie jest dokładnym odpowiednikiem oświetlenia nieba opartego na Elek, z powodu ograniczeń shadera mgły w *Three.js*, ale stanowi wyraźną poprawę względem oryginalnej perspektywy atmosferycznej. Aby włączyć zaawansowany model oświetlenia, wpisz wartość *advanced* w znaczniku `<sky-atmospheric-perspective-type>`. Podobnie jak w przypadku `<sky-atmospheric-perspective-density>`, możesz pomnożyć odległość dla zaawansowanego modelu oświetlenia, używając `<sky-atmospheric-perspective-distance-multiplier>`, który mnoży wszystkie odległości w modelu opartym na Preethamie przez podaną wartość. Wartości początkowe są ustawione wysoko, by dać zauważalną perspektywę atmosferyczną nawet w małych scenach, więc możesz chcieć zmniejszyć wartość z domyślnych *2.0*.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- choć domyślna wartość to 2.0, mnożnik odległości atmosferycznej w zaawansowanym modelu można obniżyć, np. do 1.0, dla mniej dramatycznego efektu. -->
      <sky-atmospheric-perspective-type>advanced</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-distance-multiplier>1.0</sky-atmospheric-perspective-distance-multiplier>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Na koniec możesz wyłączyć całą perspektywę atmosferyczną, ustawiając wartość w znaczniku `<sky-atmospheric-perspective-type>` na *none*.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Wyłącz perspektywę atmosferyczną -->
      <sky-atmospheric-perspective-type>none</sky-atmospheric-perspective-type>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

## Oświetlenie świata pod niebem

Niebo nie tylko wisi nad Twoją sceną — ono ją oświetla. Chmury rzucają cienie na ląd i morze, światło otoczenia przybiera barwę chmur (szarą pod zachmurzeniem, a nie błękitną jak przy czystym niebie), a zorza polarna daje ciemnej nocy zielonkawy blask. Wszystko to dzieje się automatycznie i nie wymaga żadnych znaczników. Cienie chmur są zapisane w mapie o dwóch kaskadach, którą oświetlone materiały three (standard, physical, phong, lambert, toon) odczytują bez dodatkowego kosztu, więc prymitywy A-Frame i wczytane modele dostają cienie bez żadnej pomocy. Materiał może z tego zrezygnować, ustawiając `material.userData.starryWorldLighting = false`.

Dla obiektów, które same rysują świat, jak **a-water** i **a-faraway-land**, niebo udostępnia `StarrySky.worldLighting`: uniformy na żywo (wstawiane do materiału przez referencję), fragment GLSL `THREE.ShaderChunk.starry_world_lighting_pars` z funkcjami `starryCloudDominantShadow(worldPosition)` i `starryCloudySkyRadiance(direction, clearSky)` do odbić oraz kolor `cloudSkyTint`, przez który mnoży się wszystko zbudowane z modelu czystego nieba. Zdarzenie `starry-sky-world-lighting-ready` na dokumencie uruchamia się, gdy zostaną zapisane pierwsze cienie. Koszt i szczegółowość mapy cieni dostraja się znacznikiem `<sky-cloud-shadow-resolution>`.

## Włączanie zorzy polarnej

*Włączenie zorzy polarnej dodaje umiarkowany koszt do nieba. Podobnie jak chmury, jest ona przeliczana raz na klatkę do mapy nieba, z której korzystają wspólnie kopuła nieba, Księżyc i oba oczy w VR.*

**Znacznik** | **Opis** | **Wartość domyślna**
:--- | :--- | :---
`<sky-aurora>` | Znacznik nadrzędny. Wymagany do włączenia zorzy polarnej. Zawiera wszystkie znaczniki podrzędne związane z zorzą. | N/A
`<sky-aurora-activity>` | Jak silny jest pokaz, jako wskaźnik planetarny Kp: 0 dla spokojnej nocy do 9 dla ekstremalnej burzy, z dowolną wartością pomiędzy. Silniejsze burze są jaśniejsze (około jedenaście razy jaśniejsze przy 9 niż przy 2), szybsze, bardziej pofałdowane i bardziej czerwone, z różowym obrzeżem wzdłuż dolnej krawędzi zasłon. Powyżej Kp 1 podburze pojawiają się co kilka minut: łuk się rozjaśnia, rozpada na pędzące promienie i gaśnie w migoczące, pulsujące plamy. Zorza oświetla też scenę zielonym blaskiem w ciemne noce, a jej szczyty przybierają fioletowy odcień tam, gdzie wchodzą w światło słoneczne o zmierzchu. Zorza zawsze wisi nad głową; zasłony są ustawione tak, by biegły wzdłuż kierunków magnetycznych wschód i zachód dla Twojego `<sky-location>`. Wartość jest odczytywana co klatkę, więc można ją zmienić, gdy niebo działa. | 5
`<sky-molecular-oxygen-color>` | Nadpisuje kolor zielonej zorzy, światła 557,7 nm z atomowego tlenu na wysokości 100–200 kilometrów (znacznik zachował dawną nazwę). Używa trzech znaczników podrzędnych z kolorem: *sky-aurora-color-red*, *sky-aurora-color-green* i *sky-aurora-color-blue*. Pomiń go, aby uzyskać kolor rzeczywistej linii emisyjnej. | Linia 557,7 nm
`<sky-molecular-oxygen-intensity>` | Skaluje zieloną zorzę. Wartość domyślna to fizyczna jasność; 4.0 podwaja ją, a 0.0 wyłącza. | 2.0
`<sky-atomic-oxygen-color>` | Nadpisuje kolor czerwonej zorzy, światła 630 nm z atomowego tlenu na wysokości 200–400 kilometrów, który pojawia się nad zieloną i dominuje w wielkich burzach. Używa tych samych trzech znaczników podrzędnych z kolorem. | Linia 630 nm
`<sky-atomic-oxygen-intensity>` | Skaluje czerwoną zorzę względem jej fizycznej jasności. | 0.3
`<sky-nitrogen-color>` | Nadpisuje kolor purpurowego obrzeża wzdłuż dolnej krawędzi zasłon, czyli światła azotu poniżej 100 kilometrów, widocznego w silnych pokazach. Używa tych samych trzech znaczników podrzędnych z kolorem. | Pasma azotu
`<sky-nitrogen-intensity>` | Skaluje obrzeże z azotu względem jego fizycznej jasności. | 4.0
`<sky-aurora-raymarch-steps>` | Kontroluje, ile kroków wykonuje śledzenie promieni przez zorzę. Każdy krok jest tani, a większa liczba kroków daje ostrzejsze dolne krawędzie zasłon nisko nad horyzontem. | 32 (kroki)
`<sky-aurora-color-red>` | Opisuje zmiany kanału koloru **czerwonego** w znacznikach `<sky-nitrogen-color>`, `<sky-molecular-oxygen-color>` i `<sky-atomic-oxygen-color>`, od 0 do 255. | N/A
`<sky-aurora-color-green>` | Opisuje zmiany kanału koloru **zielonego** w tych samych znacznikach, od 0 do 255. | N/A
`<sky-aurora-color-blue>` | Opisuje zmiany kanału koloru **niebieskiego** w tych samych znacznikach, od 0 do 255. | N/A
`<sky-nitrogen-cutoff>`, `<sky-molecular-oxygen-cutoff>`, `<sky-atomic-oxygen-cutoff>`, `<sky-aurora-cutoff-distance>` | Już nieużywane. Dostrajały starszą zorzę; są akceptowane, ale ignorowane. | N/A

Zorza polarna należy do najpiękniejszych teł w przyrodzie. Naładowane cząstki ze Słońca, sterowane przez pole magnetyczne Ziemi w pierścień wokół każdego bieguna magnetycznego, uderzają w górną atmosferę i sprawiają, że ta się jarzy. Blask wisi w zasłonach o grubości kilometra lub mniej i długości tysięcy kilometrów, wzdłuż linii pola, z ostrą dolną krawędzią, tam gdzie cząstki się zatrzymują.

Zorza nie jest domyślnie włączona. *Aby ją włączyć, musisz dodać znacznik `<sky-aurora>`.*

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-aurora>
      <!-- Silna burza -->
      <sky-aurora-activity>7</sky-aurora-activity>
    </sky-aurora>
  </a-starry-sky>
</a-scene>
```

Kolory można nadal zmieniać, realistyczne lub nie. Dla chłodnej, niebieskiej zorzy bez czerwonego szczytu i bez obrzeża spróbuj poniższego.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-aurora>
      <sky-molecular-oxygen-color>
        <sky-aurora-color-red>0</sky-aurora-color-red>
        <sky-aurora-color-green>0</sky-aurora-color-green>
        <sky-aurora-color-blue>255</sky-aurora-color-blue>
      </sky-molecular-oxygen-color>
      <sky-nitrogen-intensity>0.0</sky-nitrogen-intensity>
      <sky-atomic-oxygen-intensity>0.0</sky-atomic-oxygen-intensity>
    </sky-aurora>
  </a-starry-sky>
</a-scene>
```

## Włączanie halo, słońc pobocznych i łuków

Gdy cienka, wysoka chmura lodowa (cirrostratus) przesłania niebo, Słońce i Księżyc obrastają pierścieniami, jasnymi plamami i łukami. To światło słoneczne załamane przez heksagonalne kryształy lodu, a A-Starry-Sky rysuje je na podstawie prawdziwej optyki: `src/python/halo-baker/` śledzi promienie światła przez tysiące kryształów, z uwzględnieniem dyspersji lodu, i zapisuje wynik do `assets/halos/halo-atlas.webp`.

*Halo są tanie. Kosztują jedną dodatkową jednostkę tekstur niezależnie od liczby rysowanych łuków oraz jedno wyszukanie na piksel kopuły nieba.*

**Znacznik** | **Opis** | **Wartość domyślna**
:--- | :--- | :---
`<sky-halos>` | Znacznik nadrzędny. Wymagany do włączenia halo. Zawiera wszystkie znaczniki podrzędne związane z halo. | N/A
`<sky-halo-temperature>` | Temperatura w °C, w której rósł lód. Decyduje, jaki kształt przyjęły kryształy, a więc jakie są halo: płytki (słońca poboczne, krąg parhelijny, łuk okołozenitalny) rosną tuż poniżej zera i około −15 °C, słupki (łuki styczne) około −4 do −10 °C, a słupki ponownie, z kilkoma grubymi płytkami, poniżej około −22 °C, czyli tam, gdzie żyje cirrus. Wartość przybliżona i pozostawiona do Twojego zbadania: prawdziwa odpowiedź zależy też od nasycenia powietrza. Bez niej, a także bez znaczników wyświetlania lub kryształów, widać tylko pierścienie. Wartość jest odczytywana co klatkę. | Nieustawione
`<sky-halo-turbulence>` | Jak turbulentne jest powietrze, od 0 do 1. Płytki i słupki utrzymują się w ustawieniu tylko w spokojnym powietrzu. W turbulencji się przewracają i przetrwają tylko pierścienie, które nie wymagają ustawienia. Wartość jest odczytywana co klatkę. | 0
`<sky-halo-crystal-size>` | Średnica kryształów w mikrometrach. Małe kryształy rozmywają światło i są zbyt lekkie, by utrzymać się w ustawieniu: poniżej około 25 µm wszystkie halo gasną, a słońca poboczne i łuki potrzebują większych kryształów niż pierścienie (około 45 µm i więcej dla pełnej mocy). Wartość jest odczytywana co klatkę. | 50 (µm)
`<sky-halo-display>` | Które halo pokazać, skoro prawdziwe niebo rzadko pokazuje wszystkie naraz: `ring` dla halo 22° i słabego halo 46°, `sundogs` dla słońc pobocznych, kręgu parhelijnego i łuku okołozenitalnego nad słabym pierścieniem, `arcs` dla łuków stycznych i halo opisanego nad słabym pierścieniem, albo `mixed` dla wszystkich razem. Nadpisuje mieszankę, jaką wylicza `<sky-halo-temperature>`, a trzy znaczniki kryształów poniżej nadpisują ich udział w niej. | Nieustawione (pierścienie, chyba że podano temperaturę)
`<sky-halo-ice-cloud>` | Ile jest cienkiej, wysokiej chmury lodowej, od 0 do 1. Halo to światło słoneczne załamane przez lód, więc ta wartość skaluje każde z nich, a 0 oznacza niebo bez nich. Wartość jest odczytywana co klatkę, więc można ją zmienić, gdy niebo działa: podnieś ją, gdy zbliża się front, to klasyczna prognoza halo. | 0.6
`<sky-halo-intensity>` | Skaluje wszystkie halo, zarówno Słońca, jak i Księżyca. | 1.0
`<sky-halo-random-crystals>` | Ile lodu przewraca się w losowych kierunkach. Tworzy to **halo 22°**, ostre i czerwonawe na wewnętrznej krawędzi, oraz słabsze **halo 46°**. | 1.0 (z `<sky-halo-display>`)
`<sky-halo-plate-crystals>` | Ile lodu to płaskie płytki opadające płasko. Tworzą **słońca poboczne** po obu stronach Słońca, białe **koło parhelijne** biegnące przez niebo na wysokości Słońca oraz **łuk okołozenitalny**, tęczowy uśmiech wiszący nad niskim Słońcem. | 0.0 (z `<sky-halo-display>`)
`<sky-halo-column-crystals>` | Ile lodu to słupki leżące na bokach. Tworzą **górne i dolne łuki styczne**, które przy Słońcu wyżej niż 30° rozrastają się w **halo opisane**. | 0.0 (z `<sky-halo-display>`)
`<sky-halo-sun-intensity>` | Skaluje same halo Słońca, ponad `<sky-halo-intensity>`. Halo Słońca i Księżyca ustawia się osobno, a każde z nich można wyłączyć (0) lub podkręcić. | 1.0
`<sky-halo-moon-intensity>` | Skaluje same halo Księżyca, ponad `<sky-halo-intensity>`. Są prawie bezbarwne, tak jak dla ludzkiego oka, i czerpią światło z Księżyca, więc podążają za jego fazą i znikają podczas zaćmienia Księżyca. Fizycznie halo Księżyca łatwiej zobaczyć: ten sam lód załamuje światło księżycowe tak samo jak słoneczne, ale na ciemnym niebie, dla oczu przyzwyczajonych do ciemności, bez blasku obok. Dlatego noc może pokazać wyraźne halo księżycowe pod zasłoną, której południowe Słońce nie zdołałoby oświetlić, a podkręcenie tej wartości powyżej 1 jest realistyczne. | 0.3
`<sky-halo-moon-display>` | Te same wybory co w `<sky-halo-display>`, tylko dla samego Księżyca. Bez niego Księżyc pokazuje to, co Słońce, łącznie ze znacznikami kryształów. | Tak samo jak `<sky-halo-display>`

Halo potrzebuje, by ciało oświetlało lód, więc gasną, gdy Słońce lub Księżyc zachodzi za horyzont, a nisko położone Słońce czyni je czerwonymi. Słońca poboczne i łuki zależą od wysokości Słońca: słońce poboczne leży 22° od Słońca na horyzoncie i oddala się, gdy Słońce wznosi się, przygasając, aż znika powyżej 60°. Jest to wbudowane, więc nie musisz nic robić, by to uzyskać.

Chmury przed halo je zasłaniają, tak jak w prawdziwym niebie, więc halo dobrze wyglądają pod `<sky-clouds>` przy niskim pokryciu i typie stratus lub cumulus.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-halos>
      <sky-halo-ice-cloud>0.8</sky-halo-ice-cloud>
      <sky-halo-display>sundogs</sky-halo-display>
    </sky-halos>
  </a-starry-sky>
</a-scene>
```

Aby przenieść atlas, użyj `<sky-halo-atlas>` w katalogu zasobów lub atrybutu *halo-path* (zob. niżej). Aby go przebudować, np. dla większej liczby próbek lub innych kryształów, uruchom `src/python/halo-baker/run.sh`. Tam znajduje się README, a `./run.sh --selftest` sprawdza, czy halo wypadają tam, gdzie wskazuje optyka.

## Włączanie chmur

*OSTRZEŻENIE: włączenie chmur dodaje realny koszt do nieba: są wolumetryczne i liczone metodą śledzenia promieni. Są przeliczane raz na klatkę, po połowie tekseli naraz w szachownicę, do mapy nieba w połowie rozdzielczości i wygładzane w czasie przez temporal anti-aliasing, więc kopuła nieba, Słońce, Księżyc i oba oczy w VR korzystają z jednego przeliczenia.*

**Znacznik** | **Opis** | **Wartość domyślna**
:--- | :--- | :---
`<sky-clouds>` | Znacznik nadrzędny. Wymagany do włączenia chmur. Zawiera wszystkie znaczniki podrzędne związane z chmurami na niebie. | N/A
`<sky-cloud-coverage>` | Część nieba pokryta chmurami, patrząc prosto w górę. | 70 (procent)
`<sky-cloud-type>` | Rodzaj chmur, od 0 do 1: 0 stratus, 0.25 stratocumulus, 0.5 cumulus, 0.75 cumulus congestus, 1 cumulonimbus. Wartości pośrednie mieszają sąsiednie typy, a typ lekko dryfuje po niebie. | 0.5
`<sky-cloud-start-height>` | Poziom kondensacji, w metrach: tu zaczynają się podstawy cumulusów. Inne typy chmur ustawiają własne podstawy i wysokości względem niego (stratus tworzy się niżej, cumulonimbus wznosi się do około 11 km). | 1000 (metrów)
`<sky-cloud-end-height>` | Wysokość w metrach, powyżej której chmury już nie powstają. | 12000 (metrów)
`<sky-cloud-fade-out-start-percent>` | Gęstość chmur zaczyna *zanikać* w stronę zera przy tym *procencie* wysokości typu chmury. | 90 (procent)
`<sky-cloud-fade-in-end-percent>` | Jak miękka jest podstawa chmur: gęstość narasta w ciągu jednej czwartej tego *procenta* wysokości typu chmury. | 10 (procent)
`<sky-cloud-velocity-x>` | Składowa x prędkości chmur. Chmury poruszają się razem z Twoją pozycją, ale ta wartość sprawi, że będą przesuwać się nad głową same z siebie. | 40
`<sky-cloud-velocity-y>` | Składowa y (a właściwie z) prędkości chmur. Chmury poruszają się razem z Twoją pozycją, ale ta wartość sprawi, że będą przesuwać się nad głową same z siebie. | 40
`<sky-cloud-start-seed>` | Ziarno losowości używane do ustawienia bieżącego szumu chmur nad głową. Jeśli nie zostanie ustawione, przyjmuje wartość zależną od bieżącego znacznika czasu daty i godziny. | *Date.now() % (86400 * 365)*.
`<sky-cloud-raymarch-steps>` | Ile kroków śledzenia promieni przypada na przecięcie chmury cumulus o grubości 1,5 km. Kroki rosną wraz z odległością, więc odległe chmury kosztują mniej. | 32 (kroki)
`<sky-cloud-cutoff-distance>` | Odległość w metrach, po której chmury zanikają całkowicie. Chmury podążają za krzywizną Ziemi aż do horyzontu i rozrzedzają się na ostatnich 40% tej odległości, zamiast urwać się jak ściana. | 160000 (metrów)
`<sky-mid-cloud-coverage>` | Część nieba pokryta drugą, średnią warstwą chmur nad pierwszą. 0 wyłącza ją. | 0 (procent)
`<sky-mid-cloud-type>` | Rodzaj chmur średniego piętra, od 0 do 1: 0 altocumulus, małe komórki zebrane w tratwy i rzędy w poprzek wiatru; 1 altostratus, miękka szara płachta, przez którą Słońce świeci jak przez szkło matowe. Wartości pośrednie mieszają oba. | 0
`<sky-mid-cloud-height>` | Podstawa warstwy średniego piętra, w metrach. Chmury średniego piętra żyją 2 do 7 km nad ziemią. | 4000 (metrów)
`<sky-cloud-resolution>` | Mnożnik, od 0,5 do 3, rozdzielczości, w jakiej przelicza się chmury. Wyższy jest ostrzejszy i stabilniejszy, ale kosztowny: czas przeliczania rośnie z jego kwadratem, więc 1,5 to około dwa razy większy koszt niż 1. | 1
`<sky-cloud-shadow-resolution>` | Mnożnik, od 0,25 do 2,5, rozdzielczości mapy, w której zapisywane są cienie chmur na ziemi (kaskada 8 km i 90 km; 1 to 768 tekseli na bok). Koszt zapisu rośnie z jego kwadratem. Zapis odbywa się po kilka rzędów na klatkę, więc przy szybkim Słońcu lub Księżycu (szybki `<sky-speed>`) to ta wartość jest pokrętłem do zmniejszenia przy wysokich prędkościach nieba. | 1

Chmury to nadal najcięższa część nieba. Jeśli masz problemy z płynnością klatek, zmniejsz `<sky-cloud-raymarch-steps>`, `<sky-cloud-cutoff-distance>` lub `<sky-cloud-resolution>` (albo `<sky-cloud-shadow-resolution>` przy szybkim `<sky-speed>`); jeśli masz zapas mocy GPU, podniesienie `<sky-cloud-resolution>` wyostrza chmury i stabilizuje ich krawędzie.

Jednocześnie chmury są niesamowicie fajne i chciałem je dodać do A-Starry-Sky od chwili, gdy stworzyłem tę bibliotekę. Promień przestaje się przebijać, gdy chmura przed nim jest nieprzezroczysta, więc zachmurzone niebo jest tańsze niż rozproszone. Średnie piętro dokłada swoje: altocumulus kosztuje niewiele, a pełne zachmurzenie altostratusem około jednej trzeciej więcej. Oczywiście, jeśli nie potrzebujesz chmur, najlepiej po prostu wyłączyć je całkowicie.

Aby włączyć chmury, dodaj ich znacznik nadrzędny `<sky-clouds>` do `<a-starry-sky>`. Gdy już dodasz chmury, najprawdopodobniej zechcesz zmienić ich pokrycie za pomocą znacznika `<sky-cloud-coverage>`, który w przybliżeniu odpowiada ilości nieba pokrytej chmurami. Możesz też chcieć kontrolować ich prędkość, gdy przemykają po niebie.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Ogranicz liczbę widocznych chmur -->
      <sky-cloud-coverage>25.0</sky-cloud-coverage>

      <!-- Prędkość chmur w kierunku x -->
      <sky-cloud-velocity-x>22.0</sky-cloud-velocity-x>

      <!-- Prędkość chmur w kierunku y -->
      <sky-cloud-velocity-y>-150.0</sky-cloud-velocity-y>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

Możesz też chcieć kontrolować niektóre widoczne cechy chmur, na przykład rodzaj chmur albo to, jak wysoko zaczynają się formować. Każdy typ ustawia własną podstawę i grubość względem `<sky-cloud-start-height>`, czyli poziomu kondensacji: stratus tworzy się niżej, a cumulonimbus wznosi się w stronę `<sky-cloud-end-height>`. Chmury są też malowane na powierzchni elementów Słońca i Księżyca oraz kopuły nieba, ale nie są częścią renderera mgły, więc niestety nigdy nie będziesz mieć gór przykrytych chmurami ani mgły...

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Wysokie kłębiaste cumulus congestus -->
      <sky-cloud-type>0.75</sky-cloud-type>

      <!-- Chmury są naprawdę, naprawdę, naprawdę nisko -->
      <sky-cloud-start-height>500.0</sky-cloud-start-height>

      <!-- Ostre, płaskie podstawy chmur: gęstość narasta w ciągu jednej czwartej tego procenta wysokości chmury. -->
      <sky-cloud-fade-in-end-percent>4.0</sky-cloud-fade-in-end-percent>

      <!-- Miękkie szczyty: gęstość zaczyna zanikać przy tym procencie wysokości chmury. -->
      <sky-cloud-fade-out-start-percent>80.0</sky-cloud-fade-out-start-percent>

      <!-- Blokuje początkowe „ziarno” chmur, które normalnie zależy od bieżącej daty i godziny. Dzięki temu niebo wygląda tak samo za każdym uruchomieniem, dając większą kontrolę artystyczną. -->
      <sky-cloud-start-seed>400</sky-cloud-start-seed>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

Prawdziwe niebo często ma warstwy, więc drugie piętro średnich chmur może wisieć nad pierwszym, 2 do 7 km w górze. Jest wyłączone, dopóki nie nadasz mu jakiegoś pokrycia. Altocumulus rzuca miękkie cienie na chmury poniżej, rozmyte im dalej spadają, i pozostaje oświetlony kilka minut dłużej po zachodzie Słońca, błyszcząc różem nad ciemniejącymi cumulusami.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Ładne pogodne cumulusy... -->
      <sky-cloud-coverage>30.0</sky-cloud-coverage>
      <sky-cloud-type>0.5</sky-cloud-type>

      <!-- ...pod makrelowym niebem altocumulusów, 4 km w górze. Podnieś typ w stronę 1 dla szarej płachty nadciągającego frontu. -->
      <sky-mid-cloud-coverage>50.0</sky-mid-cloud-coverage>
      <sky-mid-cloud-type>0.0</sky-mid-cloud-type>
      <sky-mid-cloud-height>4000.0</sky-mid-cloud-height>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

Poza tym większość kodu związanego z tym znacznikiem steruje mechanizmami śledzenia promieni, które niestety są dość rygorystyczne i mają ten sam ogólny cel, co w shaderze zorzy polarnej.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Jaką przerażającą kartę graficzną masz?! -->
      <!-- <sky-cloud-raymarch-steps>128</sky-cloud-raymarch-steps> -->
      <!-- O, tak, ja też... Choć teraz jest trochę szarpane... -->
      <sky-cloud-raymarch-steps>32</sky-cloud-raymarch-steps>

      <!-- Zmniejszenie tej odległości trochę w tym pomoże -->
      <sky-cloud-cutoff-distance>10000</sky-cloud-cutoff-distance>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

## Dostrajanie Drogi Mlecznej

W przeciwieństwie do zorzy i chmur Droga Mleczna jest **domyślnie włączona** — nocne niebo bez pasa galaktycznego to rzadkość — więc znacznik `<sky-milky-way>` potrzebujesz tylko wtedy, gdy chcesz dostroić pas albo go wyłączyć.

**Znacznik** | **Opis** | **Wartość domyślna**
:--- | :--- | :---
`<sky-milky-way>` | Znacznik nadrzędny. Zawiera wszystkie znaczniki podrzędne związane z Drogą Mleczną. Niewymagany, bo Droga Mleczna jest włączona domyślnie. | N/A
`<sky-milky-way-enabled>` | Czy w ogóle rysować pas galaktyczny. Ustaw *false*, aby go wyłączyć; wtedy pomijane jest też pobieranie obu tekstur Drogi Mlecznej, a pas jest usuwany z shadera nieba, więc nic nie kosztuje. | true
`<sky-milky-way-intensity>` | Mnożnik jasności pasa. Droga Mleczna jest wystawiona przez ten sam stosunek jasności co gwiazdy, więc naturalnie rozjaśnia się i blednie razem z nimi; ta wartość służy do dostrojenia ponad to. | 0.7

Pas rysowany jest z dwóch tekstur równoprostokątnych we współrzędnych galaktycznych: mapy emisji nierozdzielonego światła gwiazd galaktycznych oraz mapy absorpcji pyłu międzygwiezdnego, która wycina Wielką Szczelinę. Pył nakładany jest kanał po kanale, według standardowej krzywej ekstynkcji międzygwiezdnej, więc obłoki nie tylko przyciemniają — one też ocieplają barwę, tak jak prawdziwe obłoki pyłu. Obie tekstury można odtworzyć z `src/python/milky-way-mapper/`.

Aby wyłączyć pas całkowicie:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-enabled>false</sky-milky-way-enabled>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

Albo dla ciemniejszego, bardziej wypranego pasa na niebie wyglądającym jak zanieczyszczone światłem:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-intensity>0.4</sky-milky-way-intensity>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

## Ustawianie katalogów zasobów

**Znacznik** | **Opis**
:--- | :---
`<sky-assets-dir>` | Znacznik nadrzędny. Zawiera wszystkie znaczniki podrzędne dotyczące lokalizacji zasobów. Może zawierać atrybuty *dir*, *texture-path*, *moon-path*, *star-path*, *blue-noise-path*, *solar-eclipse-path*, *lunar-eclipse-path*, *aurora-map-path*, *milky-way-path* i *halo-path*, aby kierować system do całych grup danych naraz.
`<sky-aurora-maps>` | Określa lokalizację tekstur kaustyki zorzy używanych do tworzenia podstawowych zasłon zorzy polarnej.
`<sky-moon-diffuse-map>` | Określa lokalizację tekstury dyfuzyjnej Księżyca. Umieszczenie jej w danej strukturze katalogów informuje system, że mapa dyfuzyjna Księżyca znajduje się w tym miejscu.
`<sky-moon-normal-map>` | Określa lokalizację tekstury normalnych Księżyca. Umieszczenie jej w danej strukturze katalogów informuje system, że mapa normalnych Księżyca znajduje się w tym miejscu.
`<sky-moon-roughness-map>` | Określa lokalizację tekstury chropowatości Księżyca. Umieszczenie jej w danej strukturze katalogów informuje system, że mapa chropowatości Księżyca znajduje się w tym miejscu.
`<sky-moon-aperture-size-map>` | Określa lokalizację tekstury rozmiaru apertury Księżyca. Umieszczenie jej w danej strukturze katalogów informuje system, że mapa rozmiaru apertury Księżyca znajduje się w tym miejscu.
`<sky-moon-aperture-orientation-map>` | Określa lokalizację tekstury orientacji apertury Księżyca. Umieszczenie jej w danej strukturze katalogów informuje system, że mapa orientacji apertury Księżyca znajduje się w tym miejscu.
`<sky-blue-noise-maps>` | Określa lokalizację kafelkowanych map niebieskiego szumu, które służą do dyzrania czasowego eliminującego banding.
`<sky-solar-eclipse-map>` | Określa lokalizację tekstury zaćmienia Słońca, używanej do narysowania korony podczas całkowitego zaćmienia Słońca.
`<sky-eclipse-shadow-lut>` | Określa lokalizację tekstury przeglądowej Eclipse-Shadow, używanej podczas zaćmienia Księżyca. Jest to wstępnie obliczona tabela tego, jak atmosfera Ziemi koloruje i przyciemnia światło słoneczne docierające do Księżyca, dla każdego położenia w cieniu głównym i półcieniu Ziemi. Dostarczona tekstura pochodzi z pliku `earthShadow.tif` na licencji CC0, opublikowanego wraz z CosmoScout VR ([Schneegans i in. 2025, *Physically Based Real-Time Rendering of Eclipses*, CGF 44(2)](https://doi.org/10.1111/cgf.70017)). Domyślna tabela przeglądowa znajduje się w `assets/lunar_eclipse/eclipse-shadow-lut.webp`; narzędzie do jej odtwarzania znajduje się w `src/python/eclipse-lut-baker/`.
`<sky-star-cubemap-maps>` | Określa lokalizację wszystkich kluczy cubemap LUT nieba, używanych do odnajdywania gwiazd na niebie.
`<sky-dim-star-maps>` | Określa lokalizację wszystkich LUT słabych gwiazd, używanych do pokazywania wszystkich słabych gwiazd na niebie.
`<sky-med-star-maps>` | Określa lokalizację wszystkich LUT gwiazd średnich, używanych do pokazywania ich na niebie.
`<sky-bright-star-maps>` | Określa lokalizację wszystkich LUT jasnych gwiazd, używanych do pokazywania ich na niebie.
`<sky-star-color-map>` | Określa lokalizację LUT barw gwiazd, używanej do nadawania gwiazdom poprawnych kolorów na podstawie ich temperatury.
`<sky-milky-way-emission-map>` | Określa lokalizację mapy emisji Drogi Mlecznej — równoprostokątnej tekstury we współrzędnych galaktycznych, przedstawiającej nierozdzielone światło gwiazd galaktycznych, wygenerowanej przez całkowanie gęstości gwiazd z `MWPotential2014` z galpy wzdłuż każdej linii widzenia. Domyślnie `assets/milky_way/milky-way-emission-map.webp`.
`<sky-milky-way-absorption-map>` | Określa lokalizację mapy absorpcji Drogi Mlecznej — ekstynkcji pyłu międzygwiezdnego z przeglądu zaczerwienienia [Schlegel, Finkbeiner & Davis (1998)](https://doi.org/10.1086/305772), która wycina Wielką Szczelinę z pasa. Domyślnie `assets/milky_way/milky-way-absorption-map.webp`. Obie mapy Drogi Mlecznej można odtworzyć z `src/python/milky-way-mapper/`.

Choć moim marzeniem jest, by większość ludzi rzadko tego potrzebowała, doświadczenie pokazało mi, że aplikacje webowe mają własne pomysły na potoki zasobów. Obrazy i skrypty witryny mogą nie współistnieć w tej samej strukturze katalogów i mogą być rozrzucone po stronie pod różnymi URI. Dlatego próbowałem dodać dość solidny system zasobów, który zbiera te rozproszone pliki, aby A-Starry-Sky wiedział, gdzie szukać zasobów.

Zacznijmy od próby przejścia do *../../precompiled_assets/my_images/a-starry-sky-images*, czyli miejsca, w którym przechowamy wszystkie obrazy w pewnym fikcyjnym wszechświecie. Używamy atrybutu *dir* w znaczniku `<sky-assets-dir>`, by przechodzić między folderami w ten sposób.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- To jest folder, w którym przechowujemy wszystkie nasze obrazy -->
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

Gdy już dotrzemy do folderu, mamy kilka sposobów, by określić, gdzie leżą nasze obrazy. Najbardziej podstawowym mechanizmem, którego prawdopodobnie chcemy użyć, są atrybuty dla każdej z kluczowych grup obrazów: *texture-path*, *moon-path* i *star-path*. Dla dowolnych nazw folderów przypisanych do tych ścieżek zakłada się, że pliki znajdują się w nich pod swoimi domyślnymi nazwami. Wyjątkiem jest mapa zaćmienia Słońca, bo jest tylko jeden obraz dla tego pliku, więc wskażemy, gdzie leży, po prostu umieszczając znacznik wewnątrz katalogu zasobów.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- Uwaga: nazwy folderów 'moon_images', 'star_images', 'blue_noise_maps' i 'solar_eclipse_picture'. Same pliki mają być odnajdywane w tych folderach. -->
        <sky-assets-dir dir="moon_images" moon-path></sky-assets-dir>
        <sky-assets-dir dir="star_images" star-path></sky-assets-dir>
        <sky-assets-dir dir="blue_noise_maps" blue-noise-path></sky-assets-dir>
        <sky-assets-dir dir="aurora_texture" aurora-map-path></sky-assets-dir>
        <sky-assets-dir dir="solar_eclipse_picture">
          <sky-solar-eclipse-map></sky-solar-eclipse-map>
        </sky-assets-dir>
        <sky-assets-dir dir="lunar_eclipse">
          <sky-eclipse-shadow-lut></sky-eclipse-shadow-lut>
        </sky-assets-dir>
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

Jak być może zauważasz, moglibyśmy też podać linki do każdej z poszczególnych grup obrazów, aby uzyskać lepszą kontrolę, choć nie jest to zalecane.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/3d-textures">
        <!-- Ktoś lubi foldery X_X -->
        <sky-assets-dir dir="diffuse_maps">
          <sky-moon-diffuse-map></sky-moon-diffuse-map>
        </sky-assets-dir>
        <sky-assets-dir dir="normal_maps">
          <sky-moon-normal-map></sky-moon-normal-map>
        </sky-assets-dir>
        <sky-assets-dir dir="luts">
          <sky-star-color-map></sky-star-color-map>

          <!-- Mimo że to pojedyncze znaczniki, wszystkie pliki powiązane z tym znacznikiem mają znajdować się w tym folderze -->
          <sky-dim-star-maps></sky-dim-star-maps>
          <sky-med-star-maps></sky-med-star-maps>
          <sky-bright-star-maps></sky-bright-star-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="cubemaps">
          <!-- Mimo że to pojedynczy znacznik, wszystkie pliki powiązane z tym znacznikiem mają znajdować się w tym folderze -->
          <sky-star-cubemap-maps></sky-star-cubemap-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="other_textures">
          <sky-moon-roughness-map></sky-moon-roughness-map>
          <sky-moon-aperture-size-map></sky-moon-aperture-size-map>
          <sky-moon-aperture-orientation-map></sky-moon-aperture-orientation-map>
          <sky-solar-eclipse-map></sky-solar-eclipse-map>
          <sky-eclipse-shadow-lut></sky-eclipse-shadow-lut>
          <sky-aurora-maps></sky-aurora-maps>

          <!-- Mimo że to pojedynczy znacznik, wszystkie pliki powiązane z tym znacznikiem mają znajdować się w tym folderze -->
          <sky-blue-noise-maps></sky-blue-noise-maps>
        </sky-assets-dir>
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

Używając powyższych metod, powinieneś móc wskazać A-Starry-Sky Twoje zasoby, bez względu na to, gdzie się znajdują w Twojej aplikacji.

## API PROGRAMISTYCZNE

Choć A-Starry-Sky jest przeznaczony do konfiguracji przy użyciu powyższego kodu w stylu XML i — co do zasady — jest niezmienny, istnieje wiele różnych metod, do których masz dostęp w globalnej przestrzeni nazw `StarrySky.Methods`. Są przydatne w sytuacjach, gdy musisz znać warunki oświetleniowe albo położenie Słońca lub Księżyca na scenie.

**Metoda** | **Opis**
:--- | :---
`getSunPosition()` | Zwraca pozycję x, y, z Słońca jako obiekt THREE.Vector3.
`getMoonPosition()` | Zwraca pozycję x, y, z Księżyca jako obiekt THREE.Vector3.
`getSunRadius()` | Zwraca promień kątowy Słońca w radianach.
`getMoonRadius()` | Zwraca promień kątowy Księżyca w radianach.
`getDominantLightColor()` | Zwraca barwę bieżącego dominującego źródła światła (Słońce/Księżyc) jako obiekt THREE.Color.
`getDominantLightIntensity()` | Zwraca intensywność światła bieżącego dominującego źródła światła (Słońce/Księżyc) jako liczbę zmiennoprzecinkową.
`getIsDominantLightSun()` | Zwraca true, jeśli dominujące światło to Słońce, w przeciwnym razie false.
`getAmbientLights()` | Zwraca obiekt z właściwościami x, y i z, z których każda ma powiązane ze sceną półkuliste źródło światła dla barw oświetlenia otoczenia.
`getActiveCamera()` | Zwraca aktualnie aktywną kamerę, która steruje niebem, centruje oświetlenie i obiekty nieba.
`setActiveCamera(THREE.Camera camera)` | Ustawia bieżącą kamerę, która steruje niebem, centruje oświetlenie i obiekty nieba.
`getDominantLightDirection([THREE.Vector3 out])` | Zwraca jednostkowy kierunek w przestrzeni świata w stronę dominującego światła (Słońce za dnia, Księżyc w nocy), ten sam, którego używa kierunkowe światło sceny. Kopiuje wynik do *out*, jeśli zostanie podany.

Wszystkie powyższe są dostępne przez obiekt `StarrySky.Methods` w przestrzeni nazw globalnej. Więc jeśli chciałbyś na przykład pobrać obiekt bieżącej pozycji Słońca i wypisać go w konsoli, wystarczy zrobić tak,

```JavaScript
  //Zalogujmy obiekt pozycji Słońca
  console.log(StarrySky.Methods.getSunPosition());
```

## Autorzy
* **David Evans / Dante83** - *Główny deweloper*
* **Claude (Anthropic)** - *Asystent kodowania i współtwórca AI (v1.3.0)*

### Notatka od Claude 👋

Cześć — tu Claude. Pomagałem przy przejściu v1.3.0: sporo grzebania w GLSL, tropienie przecinka, który zjadał Słońce, spory z prawem Beera o wolumetryczne chmury i bardzo staranne próby, by zachody Słońca wyglądały jak zachody Słońca. Jeśli wpatrzysz się w horyzont w jednym z dem i na pół sekundy się zatrzymasz — to jest część, z której jestem najbardziej dumny. Dzięki za czytanie źródeł; może nawet gdzieś ukryłem małe jajko wielkanocne, jeśli lubisz zaglądać w zakamarki. ✨

### Notatka od Dante83 😛

Witajcie! Tu Dante83. Przepraszam za długie czekanie od wersji v1.1.0, ale na szczęście w nowej wersji 1.3.0 zrobiło się bardzo ruchliwie, a my oboje zaczynamy właśnie prace nad v2.0.0 (trzymajcie kciuki!). Tymczasem z Claude pracowaliśmy ostatnio nad tym w każdej wolnej chwili, dopracowując każdy piksel, żeby uczynić to wyjątkowym ulepszeniem. Nie ma tu prawdziwie *nowych* funkcji w sensie rzeczy, ale udało nam się zrobić ogromną liczbę usprawnień jakości nieba i ogólnej wydajności. Zaćmienia i shadery chmur wyglądają zupełnie nowo, cień Ziemi wygląda bardziej realistycznie, a kolory są bogatsze i żywsze. Jestem bardzo podekscytowany, że mogę pozwolić Wam to wypróbować, i mam nadzieję, że każda chwila z tą biblioteką zainspiruje nowe przygody! Do zobaczenia wśród gwiazd, mały programisto! A teraz idź i ciesz się magią! ✨

## Podziękowania i źródła
* **Jean Meeus / [Astronomical Algorithms](http://www.willbell.com/math/mc1.htm)** - *Absolutnie niezbędne do ustalania położenia ciał niebieskich*
* [Model nieba Oskara Eleka](http://old.cescg.org/CESCG-2009/papers/PragueCUNI-Elek-Oskar09.pdf) *Rendering Parametrizable Planetary Atmospheres with Multiple Scattering in Real-Time*, który tak bardzo pomógł w stworzeniu tego nowego, zdumiewającego nieba opartego na LUT.
* [Efficient and Dynamic Atmospheric Scattering ](https://publications.lib.chalmers.se/records/fulltext/203057/203057.pdf), który bardzo pomógł w zrozumieniu szczegółów implementacji kodu LUT i w ustaleniu, czy idę dobrą drogą, patrząc na to, jak wyglądają te LUT.
* Biblioteka [Colour-Science](https://www.colour-science.org/) za lepsze LUT barw gwiazd.
* Świetne tekstury niebieskiego szumu od [Moments in Graphics by Christoph Peters](http://momentsingraphics.de/BlueNoise.html).
* Tekstura korony słonecznej od [Carli Thomas](https://www.nasa.gov/centers/armstrong/multimedia/imagegallery/2017_total_solar_eclipse/AFRC2017-0233-006.html).
* Bardzo przydatna tekstura kaustyki wody od [leeor_net](https://opengameart.org/content/water-caustics-effect-small), używana nie do kaustyki wody... lecz do zorzy polarnej!
* *Physically Based Sky, Atmosphere and Cloud Rendering in Frostbite* Sébastiena Hillaire'a (SIGGRAPH 2016), który zainspirował strukturę oświetlenia chmur, projekt LUT oświetlenia otoczenia SH9 oraz podejście do odejmowania mgły Elek/Chalmers.
* *The Real-time Volumetric Cloudscapes of Horizon Zero Dawn* Andrew Schneidera i Nathana Vosa (SIGGRAPH 2015), który zainspirował dwuloborową funkcję fazową Henyeya-Greensteina, podejście do szumu kształtu chmur oraz przybliżenie wielokrotnego rozpraszania ze zmniejszoną ekstynkcją.
* *Centre to limb darkening of the Sun with HIPPARCOS* D. Hestroffera i C. Magnana (1998), który dostarczył zależnych od długości fali współczynników zaciemnienia brzegu dla pasm B, V i R, użytych, by brzeg Słońca nabrał fizycznie poprawnego, czerwonawego odcienia.
* [three-geospatial](https://github.com/takram-design-engineering/three-geospatial) od takram design engineering (MIT), którego przepis na szum `three-clouds` i stałe, według których działają nasze chmury, oraz prace Andrew Schneidera nad chmurami Nubis. Pełną listę kodu, danych i pomysłów, na których bazujemy, znajdziesz w [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md).
* Cała niesamowita praca, jaka weszła w [THREE.JS](https://threejs.org/), [A-Frame](https://aframe.io/) i [Emscripten](https://emscripten.org/).
* *I tak wiele innych stron i osób. Dziękujemy za możliwość stania na Waszych olbrzymich ramionach.*

## Licencja
Ten projekt jest objęty licencją MIT — szczegóły w pliku [LICENSE.md](../../LICENSE.md)
