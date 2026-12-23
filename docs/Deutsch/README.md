[🇬🇧 English](../../README.md) · [🌍 Deutsch ▾](../README.md)

# A-Starry-Sky

A-Starry-Sky ist eine Himmelskuppel für das [A-Frame Web Framework](https://aframe.io/). Sie bietet eine einfache, direkt einsetzbare Komponente, mit der du wunderschöne Tag-Nacht-Zyklen in deinen Projekten erstellen kannst.

> **Warnung: benötigt eine leistungsstarke GPU — nicht auf einem Mobiltelefon öffnen.**

**GPU-Anforderung:** Dein Browser muss mindestens 32 Textureinheiten melden (`MAX_TEXTURE_IMAGE_UNITS`). WebGL2 garantiert nur 16, und auf einem Gerät mit 16 Einheiten werden Teile der Szene nicht gezeichnet. Deinen Wert kannst du auf [webglreport.com](https://webglreport.com/?v=2) unter "Max Texture Image Units" überprüfen.

**[Live-Demo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=today)** — Echtzeit-Himmel zum heutigen Datum über der Wüste.

| Beispiel | Beschreibung |
|:---|:---|
| [Solar Eclipse](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=eclipse) | Totale Sonnenfinsternis mit Korona |
| [Lunar Eclipse](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=lunar-eclipse) | Der Erdschatten auf dem Mond |
| [Christmas Star (1226 AD)](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=christmas-star) | Große Konjunktion von Jupiter & Saturn |
| [Mars](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars) | Eigene Marsatmosphäre |
| [Custom Atmosphere](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mie-rayleigh) | Andere Mie-/Rayleigh-Streuwerte |
| [High Altitude](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude) | Himmel aus 20 km Höhe |
| [Aurora Borealis](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora) | ⚠️ GPU-intensiv |
| [Light Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-light) | ⚠️ GPU-intensiv |
| [Medium Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-medium) | ⚠️ GPU-intensiv |
| [Heavy Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-heavy) | ⚠️ GPU-intensiv |
| [Layered Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=layered-clouds) | Cumulus unter einer mittelhohen Altocumulus-Schicht · ⚠️ GPU-intensiv |
| [Mackerel Sky](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mackerel-sky) | Eine gerippte Altocumulus-Decke im späten Nachmittagslicht · ⚠️ GPU-intensiv |
| [Overcast](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=overcast) | Tiefer Stratus unter einer dicken Altostratus-Schicht · ⚠️ GPU-intensiv |
| [Building Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=storm) | Aufgetürmte Wolken, aus denen ein Gewitter wächst · ⚠️ GPU-intensiv |
| [Sunset Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sunset-clouds) | Die untergehende Sonne beleuchtet zwei Wolkenschichten von unten · ⚠️ GPU-intensiv |
| [Sundogs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sundogs) | Nebensonnen und Horizontalkreis bei tiefstehender Morgensonne |
| [22° Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-22) | Der klassische 22°-Ring um die Sonne |
| [Tangent Arcs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-arcs) | Der obere Berührungsbogen und der umschriebene Halo |
| [Full Halo Display](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-mixed) | Ring, Nebensonnen und Bögen auf einmal |
| [Moon Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=moon-halo) | Ein 22°-Ring um den Mond |
| [Milky Way](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=milky-way) | Eine Neumondnacht mit der Milchstraße über uns |
| [Great Aurora Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora-storm) | Ein geomagnetischer Sturm (Kp 9) über Fairbanks, Alaska · ⚠️ GPU-intensiv |

> **Gemeinsam besser:** A-Starry-Sky 1.3.0 erscheint zusammen mit **a-water** und **a-faraway-land**, und einige Funktionen sind für sie gebaut. Ihre Schatten, Spiegelungen und ihr Himmelslicht beziehen sich auf den Himmel, wenn alle drei auf der Seite geladen sind. Alles am Himmel funktioniert auch für sich allein, aber die **Wolkenschatten auf Boden und Meer, Wolkenspiegelungen, vom Wolkenlicht getöntes Himmelslicht und die Weltbeleuchtung des Himmels** (siehe [Die Welt unter dem Himmel beleuchten](#die-welt-unter-dem-himmel-beleuchten)) lohnen sich vor allem, wenn dein Gelände und dein Wasser von diesen beiden stammen. Normale three.js-Materialien mit Beleuchtung und A-Frame-Primitive übernehmen die Wolkenschatten ebenfalls, aber nur a-water und a-faraway-land lesen auch die Wolkenspiegelungen und den Rest.

## Voraussetzungen

Dies ist für das [A-Frame Web Framework](https://aframe.io/) ab Version 1.8.0+ gebaut. Außerdem wird ein WebXR-kompatibler Webbrowser benötigt.

`https://aframe.io/releases/1.8.0/aframe.min.js`

## Installation

Kopiere *a-starry-sky.v1.3.1.min.js* sowie die Ordner *assets* und *wasm* in dein Projekt. Füge die folgenden Skripte in dein HTML ein — beachte, dass `starry-sky-web-worker.js` **hier nicht** enthalten ist; es wird stattdessen direkt im `<a-starry-sky>`-Tag referenziert.

Aus dem Quellcode bauen: Die Version steht in `src/python/version.txt` (nur `1.3.0`). Bearbeite sie und führe `python3 src/python/make-combined.py` aus. Das schreibt die versionierten `.js`/`.min.js`-Dateien, überschreibt die stabilen Kopien `.master.js`/`.master.min.js` und entfernt die Dateien der vorherigen Version aus `dist/`.

```html
<script src="https://aframe.io/releases/1.8.0/aframe.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/a-starry-sky.v1.3.1.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/wasm/interpolation-engine.js"></script>
```

Sobald diese Referenzen eingerichtet sind, füge die `<a-starry-sky>`-Komponente aus A-Frame in dein `<a-scene>`-Tag ein, mit einer Referenz auf die URL deines Sky-State-Web-Workers, etwa so.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js"></a-starry-sky>
</a-scene>
```

Dieser schlichte Code liefert dir einen Himmel, der sich in Echtzeit am Breiten- und Längengrad von San Francisco, Kalifornien, bewegt. Wir können aber noch viel mehr. A-Starry-Sky bringt eine Reihe eigener HTML-Tags mit, mit denen du deinen Himmelszustand anpassen kannst.

**HINWEIS: Diese Himmelsbox ist unveränderlich. Das heißt, die Einstellungen, mit denen du startest, bleiben auf jeder Seite gleich. Leider ist es derzeit zu schwierig, den Code veränderbar zu machen.**

## Den Standort festlegen

**Tag** | **Beschreibung** | **Standardwert**
:--- | :--- | :---
`<sky-location>` | Übergeordnetes Tag. Enthält die untergeordneten Tags sky-latitude und sky-longitude. | N/A
`<sky-latitude>` | Legt den Breitengrad des Standorts fest. Nördlich des Äquators ist der Wert **positiv**. | 38
`<sky-longitude>` | Legt den Längengrad des Standorts fest. Westlich des [Nullmeridians](https://en.wikipedia.org/wiki/Prime_meridian) ist der Wert **negativ**. | -122

Du kannst deinen Himmel auf jeden Breiten- und Längengrad der Erde setzen. Standorte helfen dabei, deinen Spielern ein Gefühl für die Jahreszeiten zu geben, indem sich die Bögen von Sonne und Mond verändern. Der Breitengrad bestimmt außerdem, welche Sterne am Nachthimmel sichtbar sind. Sowohl Breiten- als auch Längengrad sind auch entscheidend für zeitabhängige Ereignisse wie Sonnen- und Mondfinsternisse. Das gilt besonders für Sonnenfinsternisse, wenn du eine totale Sonnenfinsternis erleben willst. Dennoch ist das Festlegen des Standorts einfacher als die Entscheidung, wo du sein willst. Hol dir einfach den gewünschten Ort aus [Google Earth](https://earth.google.com/web/) oder einer anderen Kartenquelle und trage die Werte so in die jeweiligen Tags ein,

Auf nach New York!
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

Ok, aber was ist mit Perth in Australien?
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

Beachte, dass Längengrade westlich des [Nullmeridians](https://en.wikipedia.org/wiki/Prime_meridian) negativ sind (z. B. New York, Buenos Aires).

## Die Zeit festlegen

**Tag** | **Beschreibung** | **Standardwert**
:--- | :--- | :---
`<sky-time>` | Übergeordnetes Tag. Enthält alle untergeordneten Tags, die sich auf Datum oder Uhrzeit beziehen. | N/A
`<sky-date>` | Der lokale Datums-/Zeit-String im Format **JAHR-MONAT-TAG STUNDE:MINUTE:SEKUNDE**/*2021-03-21 13:45:51*. Stundenwerte basieren ebenfalls auf einem 0–23-Stunden-System. 0 ist 12 Uhr nachts und 23 ist 23 Uhr. | Aktuelles Datum
`<sky-speed>` | Der Zeitmultiplikator, mit dem die astronomischen Berechnungen beschleunigt oder verlangsamt werden. | 1.0
`<sky-utc-offset>` | Die UTC-Abweichung für diesen Standort. Negative Werte liegen westlich des [Nullmeridians](https://en.wikipedia.org/wiki/Prime_meridian), anders als bei den Längengradwerten. **Beachte, dass die UTC-Zeit der Sommerzeit nicht folgt** | `round(longitude / 15)`

Setze `<sky-date>` auf die **Ortszeit** für deinen gewählten Standort und dann `<sky-utc-offset>` auf die passende Zeitzone. New York City zum Beispiel hat UTC-4 (Sommer) oder UTC-5 (Winter) — die Sommerzeit wird nicht automatisch angewendet.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <!-- Vorherige Standorteinstellungen -->
    <sky-location>
      <sky-latitude>40.7</sky-latitude>
      <sky-longitude>-74.0</sky-longitude>
    </sky-location>

    <!-- Du kannst den UTC-Offset so festlegen! -->
    <sky-time>
      <sky-utc-offset>-4</sky-utc-offset>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

Beachte, dass du wieder das übergeordnete `<sky-time>`-Tag einfügst, das alle relevanten untergeordneten Tags für unsere Zeiteinstellungen enthält.

Das heißt aber, du musst nicht bei der Uhrzeit deines lokalen Rechners bleiben. Wie wäre es mit etwas Spannenderem, zum Beispiel einer Zeitreise! Ich habe gehört, dass es eine aufregende [Sonnenfinsternis](https://eclipse.gsfc.nasa.gov/SEgoogle/SEgoogle2001/SE2024Apr08Tgoogle.html) am [8. April 2024 um 13:27 Uhr (13:27 im 24-Stunden-Format) in Del Rio, Texas](https://nationaleclipse.com/cities_total.html) geben soll. Schauen wir sie uns an!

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

Hast du den [Weihnachtsstern](https://www.nasa.gov/feature/the-great-conjunction-of-jupiter-and-saturn) verpasst? Nein, nein. Nicht diesen. Den aus dem Jahr 1226 n. Chr. Nun, zum Glück haben wir eine Zeitmaschine, und A-Starry-Sky unterstützt jetzt auch Planeten :D.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <sky-date>1226-12-26 21:00:00</sky-date>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

Diese Zeitreise macht Spaß, aber vielleicht interessiert dich auch, die *Geschwindigkeit* der Zeit zu ändern. Tag-Nacht-Zyklen laufen in Spielwelten oft schneller ab als in der Wirklichkeit, oder du möchtest die Zeit dauerhaft anhalten, um einen bestimmten Moment für deine Beleuchtung festzuhalten. Dafür fügst du das `<sky-speed>`-Tag hinzu.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <!-- Jetzt gibt es für jeden realen Tag acht In-Welt-Tage. -->
      <sky-speed>8</sky-speed>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

Wenn du das in einer dauerhaften Welt machst, denke bitte daran, den beschleunigten Zeitfluss beim Erstellen deines HTML zu berücksichtigen. Wie du dynamisches HTML für deinen Himmel einrichtest, bleibt dir überlassen.

## Atmosphärische Einstellungen ändern

**Tag** | **Beschreibung** | **Standardwert**
:--- | :--- | :---
`<sky-atmospheric-parameters>` | Übergeordnetes Tag. Enthält alle untergeordneten Tags für atmosphärische Einstellungen. | N/A
`<sky-camera-height>` | Die Höhe der Kamera über der Erde. | 0.0km
`<sky-mie-directional-g>` | Beschreibt, wie viel Licht durch Mie-Streuung nach vorne gestreut wird; das ist der weißliche Halo um die Sonne, der durch größere Partikel in der Atmosphäre entsteht. Je höher das Mie-Directional-G, desto staubiger wirkt die Atmosphäre. | 0.8
`<sky-sun-intensity>` | Die Intensität der Sonne im Atmosphärenshader. | 1367.0
`<sky-moon-intensity>` | Die Intensität des Mondes im Atmosphärenshader. | 29.0
`<sky-mie-beta>` | Farbabhängigkeit der Lichtstreuung bei der Mie-Streuung, die vor allem für das "Leuchten" nahe der Sonne verantwortlich ist. Die Streuung ist über alle Frequenzen hinweg recht gleichmäßig. | rgb(4.44E-3, 4.44E-3, 4.44E-3)
`<sky-rayleigh-beta>` | Farbabhängigkeit der Lichtstreuung bei der Rayleigh-Streuung, die vor allem für das blaue Streuen des Himmels verantwortlich ist. Beachte, dass der blaue Kanal standardmäßig die meiste Streuung hat. | rgb(5.8e-3, 1.35e-2, 3.31e-2)
`<sky-ozone-beta>` | Farbabhängigkeit der Lichtstreuung durch die Ozonschicht, die für die tiefen Blautöne um den Sonnenuntergang entscheidend ist. | rgb(413.470734338, 413.470734338, 2.1112886E-13)
`<sky-atmosphere-height>` | Die Obergrenze, nach der die Atmosphäre "endet". | 80.0 km
`<sky-radius-of-earth>` | Der Radius des Planeten bzw. der Erde. | 6366.7 km
`<sky-rayleigh-scale-height>` | Die Abfallhöhe (Skalenhöhe) für die Rayleigh-Streuung, unter Annahme eines exponentiellen Abfalls. Die Rayleigh-Streuung stammt von atmosphärischen Gasen und hat daher eine deutlich größere Skalenhöhe. | 8.4
`<sky-mie-scale-height>` | Die Abfallhöhe (Skalenhöhe) für die Mie-Streuung, unter Annahme eines exponentiellen Abfalls. Die Mie-Streuung stammt von größeren Partikeln und fällt daher tendenziell schneller ab, daher ein kleinerer charakteristischer Höhenwert. | 1.25
`<sky-ozone-percent-of-rayleigh>` | Der Prozentanteil des Ozons, das aktuell im Himmel vorhanden ist; er bestimmt die Ozonrückkehr beim Sonnenuntergang. | 6E-7
`<sky-moon-angular-diameter>` | Der Winkeldurchmesser des Mondes, wie er am Himmel erscheint.  | 3.15 Grad
`<sky-sun-angular-diameter>` | Der Winkeldurchmesser der Sonne, wie sie am Himmel erscheint. | 3.38 Grad
`<sky-number-of-atmospheric-lut-ray-steps>` | Die Anzahl der Schritte bis zum Rand des Himmels, die der Strahlverfolger beim Sammeln des Lichts für die atmosphärischen LUTs macht. | 60 Schritte
`<sky-number-of-atmospheric-lut-gathering-steps>` | Die Anzahl der Winkelschritte, die an jedem Punkt entlang des Strahls für die Streuung k-ter Ordnung ausgeführt werden. | 32 Schritte
`<sky-number-of-scattering-orders>` | Die Anzahl der Streudurchgänge höherer Ordnung (k-ter Ordnung), die in die Inscattering-LUT eingebacken werden. Höhere Werte verbessern die Qualität auf Kosten der LUT-Bake-Zeit. | 4
`<sky-parameters-color-red>` | Der Rot-Anteil, der in den Tags `<sky-rayleigh-beta>`, `<sky-mie-beta>` und `<sky-ozone-beta>` verwendet wird. | N/A
`<sky-parameters-color-green>` | Der Grün-Anteil, der in den Tags `<sky-rayleigh-beta>`, `<sky-mie-beta>` und `<sky-ozone-beta>` verwendet wird. | N/A
`<sky-parameters-color-blue>` | Der Blau-Anteil, der in den Tags `<sky-rayleigh-beta>`, `<sky-mie-beta>` und `<sky-ozone-beta>` verwendet wird. | N/A

Die atmosphärischen Parameter bilden eine der umfangreichsten APIs der gesamten Codebasis. Diese Werte können erfahrene Entwickler nutzen, um eigene Himmel zu erstellen; die meisten Nutzer werden jedoch bei den Standardwerten bleiben. Ein paar Werte sind besonders nützlich und recht leicht zu verstehen.

Eines der Dinge, die du am ehesten ändern möchtest, ist die Größe der Sonne und des Mondes. Im echten Leben hat die Sonne einen Winkeldurchmesser von 0,53 Grad und der Mond einen von 0,50 Grad. Diese Werte in der Simulation zu verwenden, bildet die Realität besser ab, sie sind aber in den meisten Simulationen zu klein, besonders auf Nicht-VR-Geräten wie Monitoren. Um diese Werte größer oder kleiner zu machen, ändere einfach die Werte in den entsprechenden Tags.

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

Du möchtest vielleicht auch deine Starthöhe über dem Planeten ändern. Das lässt sich einfach mit dem Tag `<sky-camera-height>` festlegen, wobei sich der Himmel auch dynamisch an deine Höhe anpasst, wenn du die Kamera höher oder tiefer bewegst. Dies legt die Anfangshöhe der Szene in Kilometern fest, mit einer Maximalhöhe von *80 km* und einer Mindesthöhe von *0 km*.

[Beispiel für große Höhe](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- Gehen wir etwas höher hinauf. Die Luft ist hier oben dünner. -->
      <sky-camera-height>20.0</sky-camera-height>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

Vielleicht möchtest du auch die Zusammensetzung deiner Atmosphäre ändern. Dieses Element eröffnet dir eine Vielzahl von Mechanismen, um deine Himmel so zu steuern, wie du sie haben möchtest. Angenommen, du bevorzugst die Rayleigh-Werte aus [The Mathematics of Rayleigh Scattering](https://www.alanzucconi.com/2017/10/10/atmospheric-scattering-3/) statt unserer eigenen Werte (5.8e-3, 1.35e-2, 3.31e-2) -> (5.19E-3, 1.21E-2, 2.96E-2), und du möchtest einen Beta-Wert von 4.44E-3 -> 2E-3 verwenden, dann kannst du diese Werte einfach im Code austauschen.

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

Das ist aber nicht besonders aufregend. Sagen wir, wir wollen etwas noch Verrückteres. Folgen wir der Arbeit [Physically Based Rendering of the Martian Atmosphere](https://elib.dlr.de/86477/1/Collienne_GI_VRAR_2013.pdf) und fliegen zum Mars! Hier werden Rayleigh- und Mie-Streuung vertauscht, also sollten wir auch ihre charakteristischen Höhen vertauschen. Der größte Teil der Streuung auf dem Mars stammt von der Mie-Streuung großer Partikel bei einer sehr dünnen Atmosphäre. Folglich können wir Mie praktisch deaktivieren (Rayleigh) und ihre charakteristischen Höhen ebenfalls vertauschen. Außerdem sollten wir den Radius des Planeten ändern und vielleicht die Atmosphärenhöhe für bessere Werte im Strahlverfolger austauschen.

[Mars-Beispiel](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- Beachte, dass Mars rotes Licht stärker streut. -->
      <sky-rayleigh-beta>
        <sky-parameters-color-red>50E-3</sky-parameters-color-red>
        <sky-parameters-color-green>34E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>14E-3</sky-parameters-color-blue>
      </sky-rayleigh-beta>
      <sky-rayleigh-scale-height>11.0</sky-rayleigh-scale-height>

      <!-- Ein paar Änderungen an Mie helfen ebenfalls. -->
      <sky-mie-directional-g>0.9</sky-mie-directional-g>
      <sky-mie-beta>
        <sky-parameters-color-red>1.8E-3</sky-parameters-color-red>
        <sky-parameters-color-green>1.8E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>1.8E-3</sky-parameters-color-blue>
      </sky-mie-beta>
      <sky-mie-scale-height>2.0</sky-mie-scale-height>

      <!-- Achte darauf, das Ozon zu deaktivieren. -->
      <sky-ozone-percent-of-rayleigh>0.0</sky-ozone-percent-of-rayleigh>

      <!-- Nun ja, in unserem Fall der Mars... -->
      <sky-radius-of-earth>3389.5</sky-radius-of-earth>
      <sky-atmosphere-height>80.0</sky-atmosphere-height>

      <!-- Die Sonne ist kleiner, und den Mond können wir ganz weglassen. -->
      <sky-sun-angular-diameter>0.35</sky-sun-angular-diameter>
      <sky-moon-angular-diameter>0.0</sky-moon-angular-diameter>
      <sky-sun-intensity>590.0</sky-sun-intensity>
      <sky-moon-intensity>0.0</sky-moon-intensity>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

Du kannst auch die Anzahl der Strahlschritte der LUTs anpassen, auch wenn die Standardwerte bereits nahezu optimal sind und Änderungen selten auffallen.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- Niedriger für Leistung, höher für Genauigkeit (die Standardwerte 60 und 32 passen für die meisten Fälle). -->
      <sky-number-of-atmospheric-lut-ray-steps>60</sky-number-of-atmospheric-lut-ray-steps>
      <sky-number-of-atmospheric-lut-gathering-steps>32</sky-number-of-atmospheric-lut-gathering-steps>
      <sky-number-of-scattering-orders>4</sky-number-of-scattering-orders>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```
</content>

## Beleuchtungsstandards ändern

**Tag** | **Beschreibung** | **Standardwert**
:--- | :--- | :---
`<sky-lighting>` | Übergeordnetes Tag. Enthält alle untergeordneten Tags, die sich auf die Beleuchtung der Szene beziehen. | N/A
`<sky-sun-intensity>` | Intensitätsmultiplikator für das Sonnenlicht; kann verwendet werden, um die Intensität des direkten Sonnenlichts heller oder dunkler zu machen. | 1.0
`<sky-moon-intensity>` | Intensitätsmultiplikator für das Mondlicht; kann verwendet werden, um die Intensität des direkten Mondlichts heller oder dunkler zu machen. | 1.0
`<sky-ambient-intensity>` | Intensitätsmultiplikator für das Umgebungslicht; kann verwendet werden, um die Intensität des Umgebungslichtsystems heller oder dunkler zu machen. | 1.0
`<sky-minimum-ambient-lighting>` | Die minimale Menge an Umgebungslicht im System. | 0.01
`<sky-maximum-ambient-lighting>` | Die maximale Menge an Umgebungslicht im System. | INF
`<sky-atmospheric-perspective-type>` | Kann auf *normal*, *advanced* oder *none* gesetzt werden. Erforderlich für Szenennebel. *normal* verwendet das ursprüngliche exponentielle Nebelmodell; *advanced* verwendet ein Preetham-basiertes Modell für eine bessere Farbvariation am Horizont, auf Kosten höherer GPU-Last. | normal
`<sky-atmospheric-perspective-density>` | Nur für *normal*-Nebel. Steuert den Dichteparameter für den exponentiellen Szenennebel. Die Farbe wird automatisch aus der Szenenbeleuchtung übernommen. Wird ignoriert, wenn der Szenennebeltyp *advanced* ist | 0.007
`<sky-atmospheric-perspective-distance-multiplier>` | Nur für *advanced*-Nebel. Multipliziert die Entfernung zum Nebel für das erweiterte Nebelmodell. | 2.0
`<sky-ground-color>` | Übergeordnetes Tag. Enthält `<sky-ground-color-{color-channel}>`-Tags, die die Grundfarbe des Bodens für die reflektierende Beleuchtung von der Oberfläche beschreiben. | N/A
`<sky-ground-color-red>` | Wird verwendet, um Änderungen am **roten** Farbkanal der `<sky-ground-color>`-Tags zu beschreiben. | 66
`<sky-ground-color-green>` | Wird verwendet, um Änderungen am **grünen** Farbkanal der `<sky-ground-color>`-Tags zu beschreiben. | 44
`<sky-ground-color-blue>` | Wird verwendet, um Änderungen am **blauen** Farbkanal der `<sky-ground-color>`-Tags zu beschreiben. | 2
`<sky-shadow-camera-resolution>` | Die Auflösung in Pixeln der Kamera für direktes Licht, die die Schatten erzeugt. Höhere Werte erzeugen Schatten in höherer Qualität, auf Kosten eines höheren Aufwands. | 2048
`<sky-shadow-camera-size>` | Die Größe des Kamerabereichs, der Schatten wirft. Größere Werte decken mehr Fläche mit Schatten ab, führen aber auch zu Aliasing, weil sich jedes Pixel der Kamera über eine größere Fläche verteilt. | 32.0
`<sky-sun-bloom>` | Übergeordnetes Tag; enthält alle Eigenschaften des Sonnen-Bloom-Renderdurchgangs. | N/A
`<sky-moon-bloom>` | Übergeordnetes Tag; enthält alle Eigenschaften des Mond-Bloom-Renderdurchgangs. | N/A
`<sky-bloom-enabled>` | Aktiviert (true) oder deaktiviert (false) das Bloom für dieses Himmelsobjekt. | true
`<sky-bloom-exposure>` | Ändert den Belichtungsparameter des Bloom-Filters — den Faktor, mit dem das zur Kamera zurückgesendete Licht multipliziert wird. | 1.0
`<sky-bloom-threshold>` | Ändert den Schwellwertparameter des Bloom-Filters — die minimale Intensität, ab der Bloom aktiviert wird. | {sun: 4.0, moon: 1.5}
`<sky-bloom-strength>` | Ändert den Stärkeparameter des Bloom-Filters — wie stark für ausgewählte Pixel "geblüht" wird. | {sun: 0.05, moon: 0.9}
`<sky-bloom-radius>` | Ändert den Radiusparameter des Bloom-Filters — die Distanz, über die sich der Bloom-Filter ausbreitet. | {sun: 0.0, moon: 1.4}

Die Tags für die Himmelsbeleuchtung sind nützlich, um Eigenschaften des direkten und indirekten Lichts der Szene zu steuern. In Version 1.0.0 hat der Himmel die Anzahl der Richtungslichter von 2 (Sonne und Mond) auf 1 reduziert (nur eines für die dominanteste Lichtquelle). Das Richtungslicht ist immer auf die Kamera des Nutzers ausgerichtet und erzeugt Schatten um diese Kamera. Zwar kann das Richtungslicht verschiedene Schattentypen unterstützen, doch diese Bibliothek ist nicht der richtige Ort, um das zu steuern. Stattdessen wird der Schattentyp im `<a-scene>`-Tag festgelegt, wie [hier](https://aframe.io/docs/1.2.0/components/light.html#adding-real-time-shadows) beschrieben. Das heißt, du kannst die Werte auf einen der folgenden Typen setzen.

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

Leider unterstützt A-Frame zum Zeitpunkt des Schreibens noch keine Varianz-Schattenkarten (Variance Shadow Maps), obwohl dafür ein offenes Issue existiert. Außerdem gilt der Schattentyp, den du für deine Sonnen- und Mondbeleuchtung wählst, auch für alle anderen Lichter in deiner Szene, berücksichtige das also bei der Wahl deiner Schatten.

Du kannst die Schattenqualität auch über die Größe und Auflösung der Schattenkamera steuern. Eine größere Größe deckt mehr von der Szene ab; eine höhere Auflösung macht das Ergebnis schärfer — beides kostet aber GPU-Leistung, also wäge beides für deine Zwecke ab. Es lohnt sich außerdem, Schatten bei großen Umgebungsmeshes zu deaktivieren, da sie oft außerhalb des Frustums liegen und eine hässliche quadratische Schattenkante erzeugen.

```html
<a-scene shadow="type: pcfsoft">
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Vergrößere die Größe, um Schatten weiter von der Kamera entfernt zu werfen. -->
      <sky-shadow-camera-size>120</sky-shadow-camera-size>
      <!-- Erhöhe die Auflösung, damit Schatten bei größeren Größen scharf bleiben. -->
      <sky-shadow-camera-resolution>4096</sky-shadow-camera-resolution>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Sobald deine Schatten in der Szene passen, möchtest du wahrscheinlich auch die Farbe deines "Bodens" anpassen. A-Starry-Sky unterstützt jetzt eine dreifache hemisphärische Beleuchtung, die eine Faltung über die Himmelsfarben mit einem Bodenlichtstreuungsmodell auf einem separaten CPU-Thread über Web Worker kombiniert. Die Standardfarbe des Bodens ist jedoch braun. Vielleicht hast du ein grünes Feld oder einen türkisfarbenen Ozean. Um die Farbe deines Bodens festzulegen, kannst du das Tag `<sky-ground-color>` zusammen mit seinen untergeordneten Farbkanal-Tags verwenden. Angenommen, wir wollen den Boden für ein saftiges Grasfeld in ein leuchtendes Grün setzen.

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

Beachte, dass die Werte oben zwischen 0 und 255 normalisiert sind. Die Kombination r, g, b 0, 0, 0 ist also Schwarz und 255, 255, 255 ist Weiß. Die obige Farbe könnte auch etwas zu hell sein, sodass der Boden schon bei dem kleinsten Licht zu "glühen" scheint. Um diesen Effekt zu dämpfen, kannst du die Farbe einfach etwas abdunkeln.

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

Wenn einer deiner Farbkanäle über 255 liegt, gibt es derzeit leider keine Möglichkeit, die Farbe zu "verstärken" oder den Boden im Dunkeln "glühen" zu lassen. Außerdem ist die Bodenfarbe an allen Punkten konstant. Wenn deine Szene mehrere Farben hat, ist es daher am besten, eine Farbe zu wählen, die in der Mitte all der anderen Farben liegt.

Zusätzlich zur Unterstützung der Bodenbeleuchtung kannst du jetzt auch die Intensitäten des direkten Lichts und des Umgebungslichts direkt steuern. Die Intensität der Sonne oder des Mondes zu ändern ist einfach: Du verwendest ein Vielfaches des Standardwerts, um festzulegen, wie viel heller oder dunkler dieser Himmelskörper sein soll. Mit derselben Methode kannst du auch das Umgebungslicht verstärken oder abdunkeln, um die Menge des Umgebungslichts in der Szene zu erhöhen oder zu verringern.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Machen wir die Sonne doppelt so hell. -->
      <sky-sun-intensity>2.0</sky-sun-intensity>

      <!-- Aber machen wir den Mond halb so hell. -->
      <sky-moon-intensity>0.5</sky-moon-intensity>

      <!-- Aber haben wir zehnmal so viel Umgebungslicht. -->
      <sky-ambient-intensity>10.0</sky-ambient-intensity>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Du möchtest vielleicht auch die Unter- oder Obergrenze für das Umgebungslicht festlegen, damit immer eine bestimmte Menge Licht oder eine maximale Menge Licht vorhanden ist.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Hellen wir die Dinge auf. -->
      <sky-minimum-ambient-lighting>0.5</sky-minimum-ambient-lighting>

      <!-- Aber übertreib es nicht. -->
      <sky-maximum-ambient-lighting>1.0</sky-maximum-ambient-lighting>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Irgendwann möchtest du vielleicht die Parameter für die Bloom-Effekte ändern, die der Sonne oder dem Mond am Himmel hinzugefügt werden. *a-starry-sky* nutzt den [Unreal Bloom Pass](https://threejs.org/examples/webgl_postprocessing_unreal_bloom.html) von THREE.JS. Die Intensität aller Himmelsobjekte wird separat über die übergeordneten Tags `<sky-sun-bloom>` bzw. `<sky-moon-bloom>` gesteuert. Die untergeordneten Tags dafür steuern die Eigenschaften des Blooms.

Fangen wir an, indem wir ein paar Parameter ändern

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Dimmen wir die Sonne etwas herunter. -->
      <sky-sun-bloom>
        <sky-bloom-strength>0.1</sky-bloom-strength>
        <sky-bloom-radius>0.1</sky-bloom-radius>
      </sky-sun-bloom>

      <!-- Aber erhöhen wir auch die Intensität des Mondes. -->
      <sky-moon-bloom>
        <sky-bloom-strength>2.0</sky-bloom-strength>
        <sky-bloom-radius>1.0</sky-bloom-radius>
        <sky-bloom-threshold>0.0</sky-bloom-threshold>
      </sky-moon-bloom>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Wir können den Bloom aber auch vollständig deaktivieren, was die GPU-Last ein kleines bisschen reduziert.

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

Das letzte Element der Himmelsbeleuchtung, das du wahrscheinlich ändern möchtest, ist die Dichte der atmosphärischen Perspektive. *a-starry-sky* bietet zwei verschiedene Nebelmodelle für unterschiedliche Anforderungen.
Für leistungsschwächere Systeme unterstützt es die einfache exponentielle atmosphärische Perspektive, die das Licht über den gesamten Himmel auf einem Web Worker sammelt und es dann genau wie normalen exponentiellen Nebel anwendet. Um den Dichteparameter der exponentiellen Beleuchtung zu steuern, verwende das Tag `<sky-atmospheric-perspective-density>`. Die Anfangswerte sind hoch angesetzt, um auch in kleinen Szenen eine deutliche atmosphärische Perspektive zu liefern, daher möchtest du den Wert vielleicht von seinem Standardwert *0.007* senken. Stelle außerdem sicher, dass du den aktuellen Perspektivtyp im Tag `<sky-atmospheric-perspective-type>` auf *normal* setzt.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Während der Standard 0.007 ist, reagiert die Dichte der atmosphärischen Perspektive sehr empfindlich auf Änderungen, daher sind nur kleine Anpassungen nötig. -->
      <sky-atmospheric-perspective-type>normal</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-density>0.003</sky-atmospheric-perspective-density>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Für leistungsstärkere Systeme kannst du jedoch einen auf Preetham basierenden atmosphärischen Shader simulieren, der mehr Abwechslung bei den Horizontfarben bietet, anstelle der konstanten Farben der Einstellung *normal*. Die bereitgestellte Lösung entspricht aufgrund der Einschränkungen des Nebel-Shaders von *Three.js* nicht exakt der Elek-basierten Himmelsbeleuchtung des Himmels, bietet aber eine solide Verbesserung gegenüber der ursprünglichen atmosphärischen Perspektive. Um das erweiterte Beleuchtungsmodell zu aktivieren, trage einfach den Wert *advanced* in das Tag `<sky-atmospheric-perspective-type>` ein. Ähnlich wie bei `<sky-atmospheric-perspective-density>` kannst du die Entfernung für das Modell *advanced* mit dem Tag `<sky-atmospheric-perspective-distance-multiplier>` multiplizieren, das alle Entfernungen im Preetham-basierten Modell mit dem von dir angegebenen Betrag multipliziert. Die Anfangswerte sind hoch angesetzt, um auch in kleinen Szenen eine deutliche atmosphärische Perspektive zu liefern, daher möchtest du den Wert vielleicht von seinem Standardwert *2.0* senken.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Während der Standard 2.0 ist, kannst du den Entfernungsmultiplikator der atmosphärischen Perspektive im erweiterten Modell senken; auf 1.0 für einen weniger dramatischen Effekt. -->
      <sky-atmospheric-perspective-type>advanced</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-distance-multiplier>1.0</sky-atmospheric-perspective-distance-multiplier>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Schließlich kannst du die gesamte atmosphärische Perspektive deaktivieren, indem du den Wert im Tag `<sky-atmospheric-perspective-type>` auf *none* setzt.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Atmosphärische Perspektive ausschalten -->
      <sky-atmospheric-perspective-type>none</sky-atmospheric-perspective-type>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

## Die Welt unter dem Himmel beleuchten

Der Himmel hängt nicht nur über deiner Szene, er beleuchtet sie auch. Wolken werfen Schatten auf Boden und Meer, das Umgebungslicht nimmt die Farbe der Wolken an (unter einer geschlossenen Wolkendecke grau statt himmelblau), und die Aurora taucht eine dunkle Nacht in einen grünen Schein. All das geschieht automatisch und braucht keine Tags. Wolkenschatten werden in eine zweistufige Schattenkarte eingebacken, die die beleuchteten Materialien von three.js (standard, physical, phong, lambert, toon) kostenlos lesen, sodass A-Frame-Primitive und geladene Modelle die Schatten ohne weitere Hilfe übernehmen. Ein Material kann sich mit `material.userData.starryWorldLighting = false` abmelden.

Für Dinge, die die Welt selbst zeichnen, wie **a-water** und **a-faraway-land**, veröffentlicht der Himmel `StarrySky.worldLighting`: Live-Uniforms (die du per Referenz in ein Material einfügst), einen GLSL-Chunk `THREE.ShaderChunk.starry_world_lighting_pars` mit `starryCloudDominantShadow(worldPosition)` und `starryCloudySkyRadiance(direction, clearSky)` für Spiegelungen sowie eine Farbe `cloudSkyTint`, mit der du alles multiplizierst, was aus einem Modell für klaren Himmel erstellt wurde. Ein `starry-sky-world-lighting-ready`-Ereignis im Dokument wird ausgelöst, sobald die ersten Schatten eingebacken sind. Die Kosten und das Detail der Schattenkarte werden durch `<sky-cloud-shadow-resolution>` eingestellt.

## Aurora Borealis aktivieren

*Das Aktivieren der Aurora verursacht moderate Kosten für deinen Himmel. Wie die Wolken wird sie einmal pro Frame in eine Karte des Himmels berechnet, die sich die Himmelskuppel, der Mond und beide Augen in VR teilen.*

**Tag** | **Beschreibung** | **Standardwert**
:--- | :--- | :---
`<sky-aurora>` | Übergeordnetes Tag. Erforderlich, um die Aurora zu aktivieren. Enthält alle untergeordneten Tags, die sich auf die Aurora beziehen. | N/A
`<sky-aurora-activity>` | Wie stark die Erscheinung ist, als planetarer Kp-Index: 0 für eine ruhige Nacht bis 9 für einen extremen Sturm, mit beliebigen Zwischenwerten. Stärkere Stürme sind heller (etwa elfmal heller bei 9 als bei 2), schneller, stärker gefaltet und röter, mit einem pinkfarbenen Saum entlang der Unterkante der Vorhänge. Oberhalb von Kp 1 kommen alle paar Minuten Substürme: Ein Bogen wird heller, zerfällt in rasende Strahlen und verblasst zu blinkenden, pulsierenden Flecken. Die Aurora beleuchtet die Szene außerdem mit einem grünen Schein in dunklen Nächten, und ihre Spitzen werden violett, wo sie in der Dämmerung ins Sonnenlicht aufsteigen. Die Aurora hängt immer über dir; die Vorhänge sind nur so ausgerichtet, dass sie für deine `<sky-location>` entlang der magnetischen Ost-West-Richtung verlaufen. Dieser Wert wird in jedem Frame gelesen, daher kann er geändert werden, während der Himmel läuft. | 5
`<sky-molecular-oxygen-color>` | Überschreibt die Farbe der grünen Aurora, das 557,7-nm-Licht von atomarem Sauerstoff in 100 bis 200 Kilometern Höhe (das Tag behält seinen alten Namen). Verwendet die drei untergeordneten Farbtags *sky-aurora-color-red*, *sky-aurora-color-green* und *sky-aurora-color-blue*. Lass es weg, um die Farbe der echten Emissionslinie zu verwenden. | Die 557,7-nm-Linie
`<sky-molecular-oxygen-intensity>` | Skaliert die grüne Aurora. Der Standardwert ist die physikalische Helligkeit; 4.0 verdoppelt sie und 0.0 schaltet sie aus. | 2.0
`<sky-atomic-oxygen-color>` | Überschreibt die Farbe der roten Aurora, das 630-nm-Licht von atomarem Sauerstoff in 200 bis 400 Kilometern Höhe, das oberhalb der grünen erscheint und bei starken Stürmen dominiert. Verwendet dieselben drei untergeordneten Farbtags. | Die 630-nm-Linie
`<sky-atomic-oxygen-intensity>` | Skaliert die rote Aurora im Verhältnis zu ihrer physikalischen Helligkeit. | 0.3
`<sky-nitrogen-color>` | Überschreibt die Farbe des magentafarbenen Saums entlang der Unterkante der Vorhänge, des Lichts von Stickstoff unterhalb von 100 Kilometern, das bei starken Erscheinungen zu sehen ist. Verwendet dieselben drei untergeordneten Farbtags. | Die Stickstoffbänder
`<sky-nitrogen-intensity>` | Skaliert den Stickstoffsaum im Verhältnis zu seiner physikalischen Helligkeit. | 4.0
`<sky-aurora-raymarch-steps>` | Steuert, wie viele Schritte der Raymarcher durch die Aurora macht. Jeder Schritt ist günstig, und mehr Schritte ergeben schärfere Vorhangunterkanten tief am Horizont. | 32 (Schritte)
`<sky-aurora-color-red>` | Wird verwendet, um Änderungen am **roten** Farbkanal der Tags `<sky-nitrogen-color>`, `<sky-molecular-oxygen-color>` und `<sky-atomic-oxygen-color>` zu beschreiben, 0 bis 255. | N/A
`<sky-aurora-color-green>` | Wird verwendet, um Änderungen am **grünen** Farbkanal derselben Tags zu beschreiben, 0 bis 255. | N/A
`<sky-aurora-color-blue>` | Wird verwendet, um Änderungen am **blauen** Farbkanal derselben Tags zu beschreiben, 0 bis 255. | N/A
`<sky-nitrogen-cutoff>`, `<sky-molecular-oxygen-cutoff>`, `<sky-atomic-oxygen-cutoff>`, `<sky-aurora-cutoff-distance>` | Werden nicht mehr verwendet. Sie stellten die ältere Aurora ein und werden akzeptiert, aber ignoriert. | N/A

Die Aurora gehört zu den schönsten Hintergründen in der Natur. Geladene Teilchen der Sonne, die vom Magnetfeld der Erde zu einem Ring um jeden Magnetpol gelenkt werden, treffen auf die obere Atmosphäre und bringen sie zum Leuchten. Das Leuchten hängt in Vorhängen, die einen Kilometer oder so dick und Tausende Kilometer lang sind, entlang der Feldlinien, mit einer scharfen unteren Kante dort, wo die Teilchen zum Stillstand kommen.

Die Aurora ist standardmäßig nicht aktiviert. *Du musst das Tag `<sky-aurora>` hinzufügen, um sie zu aktivieren.*

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-aurora>
      <!-- Ein starker Sturm -->
      <sky-aurora-activity>7</sky-aurora-activity>
    </sky-aurora>
  </a-starry-sky>
</a-scene>
```

Die Farben lassen sich trotzdem ändern, realistisch oder nicht. Für eine kalte blaue Aurora ohne rote Spitze und ohne Saum probiere Folgendes.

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

## Halos, Nebensonnen und Bögen aktivieren

Wenn dünne, hohe Eiswolken (Zirrostratus) den Himmel verschleiern, bekommen Sonne und Mond Ringe, helle Flecken und Bögen. Das ist Sonnenlicht, das von sechseckigen Eiskristallen gebrochen wird, und A-Starry-Sky zeichnet es anhand der echten Optik: `src/python/halo-baker/` durchleuchtet mit Strahlverfolgung Tausende Kristalle, mit der Dispersion von Eis, und packt das Ergebnis in `assets/halos/halo-atlas.webp`.

*Halos sind günstig. Sie kosten eine zusätzliche Textureinheit, unabhängig davon, wie viele Bögen sie zeichnen, und einen Lookup pro Pixel der Himmelskuppel.*

**Tag** | **Beschreibung** | **Standardwert**
:--- | :--- | :---
`<sky-halos>` | Übergeordnetes Tag. Erforderlich, um Halos zu aktivieren. Enthält alle untergeordneten Tags, die sich auf Halos beziehen. | N/A
`<sky-halo-temperature>` | Die Temperatur in °C, bei der das Eis gewachsen ist. Sie bestimmt, welche Kristallform gewachsen ist und damit welche Halos es gibt: Plättchen (Nebensonnen, der Parheliakreis, der zirkumzenitale Bogen) wachsen knapp unter dem Gefrierpunkt und bei etwa −15 °C, Säulen (Berührungsbögen) bei etwa −4 bis −10 °C, und wieder Säulen mit einigen dicken Plättchen unterhalb von etwa −22 °C, wo Zirren vorkommen. Das ist ungefähr und dir zum Ausprobieren überlassen: Die echte Antwort hängt auch davon ab, wie gesättigt die Luft ist. Ohne diesen Wert und ohne Anzeige- oder Kristall-Tags zeigen sich nur die Ringe. Dieser Wert wird in jedem Frame gelesen. | Nicht gesetzt
`<sky-halo-turbulence>` | Wie turbulent die Luft ist, von 0 bis 1. Plättchen und Säulen bleiben nur in ruhiger Luft ausgerichtet. In Turbulenz taumeln sie, und nur die Ringe, die keine Ausrichtung brauchen, bleiben übrig. Dieser Wert wird in jedem Frame gelesen. | 0
`<sky-halo-crystal-size>` | Der Durchmesser der Kristalle in Mikrometern. Kleine Kristalle verwischen das Licht und sind zu leicht, um ausgerichtet zu bleiben: Unterhalb von etwa 25 µm verblassen alle Halos, und Nebensonnen und Bögen brauchen größere Kristalle als Ringe (etwa 45 µm und mehr für volle Stärke). Dieser Wert wird in jedem Frame gelesen. | 50 (µm)
`<sky-halo-display>` | Welche Halos gezeigt werden, da echte Himmel selten alle Halos gleichzeitig zeigen: `ring` für den 22°-Halo und einen schwachen 46°-Halo, `sundogs` für Nebensonnen, den Parheliakreis und den zirkumzenitalen Bogen über einem schwachen Ring, `arcs` für Berührungsbögen und den umschriebenen Halo über einem schwachen Ring, oder `mixed` für alle zusammen. Er überschreibt die Mischung, die `<sky-halo-temperature>` berechnet, und die drei unten stehenden Kristall-Tags überschreiben ihren Anteil daran. | Nicht gesetzt (die Ringe, sofern keine Temperatur angegeben ist)
`<sky-halo-ice-cloud>` | Wie viel dünne, hohe Eiswolke vorhanden ist, von 0 bis 1. Halos sind Sonnenlicht, das vom Eis gebrochen wird, daher skaliert dieser Wert alle davon, und 0 ist ein Himmel ganz ohne sie. Dieser Wert wird in jedem Frame gelesen, daher kann er geändert werden, während der Himmel läuft: Blende ihn hoch, wenn sich eine Front nähert, das ist die klassische Halo-Vorhersage. | 0.6
`<sky-halo-intensity>` | Skaliert alle Halos, für Sonne und Mond gleichermaßen. | 1.0
`<sky-halo-random-crystals>` | Wie viel des Eises in zufälligen Richtungen taumelt. Daraus entsteht der **22°-Halo**, scharf und rötlich an seiner Innenkante, sowie der schwächere **46°-Halo**. | 1.0 (aus `<sky-halo-display>`)
`<sky-halo-plate-crystals>` | Wie viel des Eises flache Plättchen sind, die flach fallen. Sie erzeugen **Nebensonnen** beiderseits der Sonne, den weißen **Parheliakreis**, der in der Höhe der Sonne quer über den Himmel läuft, und den **zirkumzenitalen Bogen**, ein Regenbogenlächeln, das über einer tiefstehenden Sonne hängt. | 0.0 (aus `<sky-halo-display>`)
`<sky-halo-column-crystals>` | Wie viel des Eises Säulen sind, die auf ihren Seiten liegen. Sie erzeugen die **oberen und unteren Berührungsbögen**, die zum **umschriebenen Halo** anwachsen, wenn die Sonne höher als 30° steht. | 0.0 (aus `<sky-halo-display>`)
`<sky-halo-sun-intensity>` | Skaliert nur die Halos der Sonne, zusätzlich zu `<sky-halo-intensity>`. Die Halos der Sonne und die des Mondes werden getrennt eingestellt, und jedes kann ausgeschaltet (0) oder verstärkt werden. | 1.0
`<sky-halo-moon-intensity>` | Skaliert nur die Halos des Mondes, zusätzlich zu `<sky-halo-intensity>`. Sie sind nahezu farblos, so wie sie für das menschliche Auge sind, und beziehen ihr Licht vom Mond, daher folgen sie dessen Phase und verschwinden bei einer Mondfinsternis. Physikalisch sind die Halos des Mondes die leichter sichtbaren: Dasselbe Eis bricht Mondlicht genauso wie Sonnenlicht, aber vor dunklem Himmel, für dunkeladaptierte Augen, ohne Blendung daneben. Eine Nacht kann also einen klaren Mondhalo unter einem Schleier zeigen, den die Mittagssonne nicht hätte beleuchten können, und das Aufdrehen über 1 ist realistisch. | 0.3
`<sky-halo-moon-display>` | Dieselben Auswahlmöglichkeiten wie bei `<sky-halo-display>`, nur für den Mond. Ohne diesen Wert zeigt der Mond, was die Sonne zeigt, einschließlich der Kristall-Tags. | Wie `<sky-halo-display>`

Halos brauchen, dass der Himmelskörper das Eis beleuchtet, daher verblassen sie, sobald Sonne oder Mond unter den Horizont sinken, und eine tiefstehende Sonne färbt sie rot. Nebensonnen und Bögen hängen davon ab, wie hoch die Sonne steht: Eine Nebensonne sitzt 22° von einer Sonne am Horizont entfernt und wandert nach außen, wenn die Sonne steigt, und wird schwächer, bis sie oberhalb von 60° verschwunden ist. Das ist fest einprogrammiert, daher musst du nichts tun, um sie zu erhalten.

Wolken vor einem Halo verdecken ihn, genau wie am echten Himmel, daher wirken Halos gut unter `<sky-clouds>` mit geringer Bedeckung und einem Typ Stratus oder Cumulus.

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

Um den Atlas zu verschieben, verwende `<sky-halo-atlas>` in einem Asset-Verzeichnis oder das Attribut *halo-path* (siehe unten). Um ihn neu zu backen, etwa für mehr Samples oder andere Kristalle, führe `src/python/halo-baker/run.sh` aus. Dort liegt eine README, und `./run.sh --selftest` prüft, ob die Halos dort liegen, wo es die Optik vorhersagt.

## Wolken aktivieren

*WARNUNG: Das Aktivieren von Wolken verursacht echte Kosten für deinen Himmel: Sie sind volumetrisch und werden per Raymarching berechnet. Sie werden einmal pro Frame berechnet, jeweils die halben Texel in einem Schachbrettmuster, in eine Karte des Himmels mit halber Auflösung und über die Zeit mit zeitlichem Antialiasing geschärft, sodass die Himmelskuppel, die Sonne, der Mond und beide Augen in VR sich einen einzigen Durchlauf teilen.*

**Tag** | **Beschreibung** | **Standardwert**
:--- | :--- | :---
`<sky-clouds>` | Übergeordnetes Tag. Erforderlich, um Wolken zu aktivieren. Enthält alle untergeordneten Tags, die sich auf Wolken am Himmel beziehen. | N/A
`<sky-cloud-coverage>` | Der Anteil des Himmels, der von Wolken bedeckt ist, wenn man senkrecht nach oben schaut. | 70 (Prozent)
`<sky-cloud-type>` | Die Wolkenart, von 0 bis 1: 0 Stratus, 0,25 Stratocumulus, 0,5 Cumulus, 0,75 Cumulus congestus, 1 Cumulonimbus. Dazwischenliegende Werte mischen die benachbarten Typen, und der Typ driftet ein wenig über den Himmel. | 0.5
`<sky-cloud-start-height>` | Das Kondensationsniveau in Metern: Hier liegen die Basen der Cumuluswolken. Andere Wolkentypen legen ihre eigenen Basen und Höhen relativ dazu fest (Stratus bildet sich tiefer, Cumulonimbus baut sich bis etwa 11 km auf). | 1000 (Meter)
`<sky-cloud-end-height>` | Die Höhe in Metern, oberhalb der sich keine Wolken mehr bilden. | 12000 (Meter)
`<sky-cloud-fade-out-start-percent>` | Die Wolkendichte beginnt bei diesem *Prozentsatz* der Höhe des Wolkentyps gegen null *auszublenden*. | 90 (Prozent)
`<sky-cloud-fade-in-end-percent>` | Wie weich die Wolkenbasis ist: Die Dichte blendet über ein Viertel dieses *Prozentsatzes* der Höhe des Wolkentyps ein. | 10 (Prozent)
`<sky-cloud-velocity-x>` | Die x-Komponente der Geschwindigkeit der Wolken. Wolken bewegen sich mit deiner Position, aber dadurch ziehen sie auch von selbst über dich hinweg. | 40
`<sky-cloud-velocity-y>` | Die y-Komponente (eigentlich z) der Geschwindigkeit der Wolken. Wolken bewegen sich mit deiner Position, aber dadurch ziehen sie auch von selbst über dich hinweg. | 40
`<sky-cloud-start-seed>` | Zufalls-Seed, mit dem das aktuelle Wolkenrauschen über dir festgelegt wird; ist er nicht gesetzt, basiert er auf einer Variante des aktuellen Datums- und Zeitstempels. | *Date.now() % (86400 * 365)*.
`<sky-cloud-raymarch-steps>` | Wie viele Raymarching-Schritte eine 1,5 km große Cumuluswolke durchqueren. Die Schritte werden mit der Entfernung größer, daher kosten ferne Wolken weniger. | 32 (Schritte)
`<sky-cloud-cutoff-distance>` | Die Entfernung in Metern, nach der die Wolken ausgeblendet sind. Wolken folgen der Erdkrümmung bis zum Horizont und werden über die letzten 40 % dieser Entfernung dünner, statt an einer Wand zu enden. | 160000 (Meter)
`<sky-mid-cloud-coverage>` | Der Anteil des Himmels, der von einer zweiten, mittleren Wolkenschicht oberhalb der ersten bedeckt ist. 0 schaltet sie aus. | 0 (Prozent)
`<sky-mid-cloud-type>` | Die Art der mittelhohen Wolken, von 0 bis 1: 0 Altocumulus, kleine Zellen, die in Flöße und Reihen quer zum Wind angeordnet sind; 1 Altostratus, ein weiches graues Laken, durch das die Sonne scheint wie durch Milchglas. Dazwischenliegende Werte mischen beide. | 0
`<sky-mid-cloud-height>` | Die Basis der mittelhohen Schicht in Metern. Mittelhohe Wolken befinden sich 2 bis 7 km hoch. | 4000 (Meter)
`<sky-cloud-resolution>` | Ein Multiplikator von 0,5 bis 3 auf die Auflösung, mit der die Wolken berechnet werden. Höher ist schärfer und stabiler, aber teuer: Die Rechenzeit skaliert mit dem Quadrat davon, daher kostet 1,5 etwa das Doppelte von 1. | 1
`<sky-cloud-shadow-resolution>` | Ein Multiplikator von 0,25 bis 2,5 auf die Auflösung der Karte, in die die Wolkenschatten auf dem Boden eingebacken werden (eine 8-km- und eine 90-km-Kaskade; 1 entspricht 768 Texeln pro Seite). Die Berechnung skaliert mit dem Quadrat. Sie wird pro Frame einige Zeilen lang eingebacken, bei schnell bewegter Sonne oder schnell bewegtem Mond (eine hohe `<sky-speed>`) mehr, daher ist dies bei hohen Himmelsgeschwindigkeiten der Regler, den du herunterdrehen solltest. | 1

Wolken sind nach wie vor der aufwendigste Teil des Himmels. Wenn du mit Problemen bei der Bildrate zu kämpfen hast, verringere `<sky-cloud-raymarch-steps>`, `<sky-cloud-cutoff-distance>` oder `<sky-cloud-resolution>` (oder `<sky-cloud-shadow-resolution>` bei einer hohen `<sky-speed>`); wenn du GPU-Leistung übrig hast, schärft das Erhöhen von `<sky-cloud-resolution>` die Wolken und macht ihre Kanten stabiler.

Gleichzeitig sind Wolken unglaublich cool, und ich wollte sie seit der Erstellung der Bibliothek in A-Starry-Sky einbauen. Ein Strahl hört auf zu marschieren, sobald die Wolke vor ihm undurchsichtig ist, daher ist ein bedeckter Himmel günstiger als ein lockerer. Die mittlere Schicht treibt die Kosten zusätzlich in die Höhe: Altocumulus kostet wenig, eine Altostratus-Bedeckung etwa ein Drittel mehr. Wenn du keine Wolken hast, ist es natürlich am besten, sie ganz auszuschalten.

Um Wolken zu aktivieren, musst du das übergeordnete Tag `<sky-clouds>` zu `<a-starry-sky>` hinzufügen. Sobald du Wolken hinzugefügt hast, möchtest du wahrscheinlich am ehesten die Wolkenbedeckung ändern, mit dem Tag `<sky-cloud-coverage>`, das ungefähr dem Anteil des Himmels entspricht, der mit Wolken bedeckt ist. Du möchtest vielleicht auch ihre Geschwindigkeit steuern, während sie über den Himmel ziehen.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Reduziere die Menge der sichtbaren Wolken. -->
      <sky-cloud-coverage>25.0</sky-cloud-coverage>

      <!-- Geschwindigkeit der Wolken in x-Richtung -->
      <sky-cloud-velocity-x>22.0</sky-cloud-velocity-x>

      <!-- Geschwindigkeit der Wolken in y-Richtung -->
      <sky-cloud-velocity-y>-150.0</sky-cloud-velocity-y>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

Du möchtest vielleicht auch einige der sichtbaren Eigenschaften der Wolken steuern, etwa die Art der Wolken oder wie hoch sie sich bilden. Jeder Typ legt seine eigene Basis und Tiefe relativ zu `<sky-cloud-start-height>` fest, dem Kondensationsniveau: Stratus bildet sich tiefer, und Cumulonimbus baut sich in Richtung `<sky-cloud-end-height>` auf. Wolken sind außerdem auf die Oberfläche der Mond-/Sonnenelemente und der Himmelskuppel gemalt, aber nicht Teil des Nebel-Renderers, daher wirst du leider niemals wolkenverhangene Berge oder Nebel sehen...

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Hochragender Cumulus congestus -->
      <sky-cloud-type>0.75</sky-cloud-type>

      <!-- Die Wolken hängen wirklich, wirklich, wirklich tief. -->
      <sky-cloud-start-height>500.0</sky-cloud-start-height>

      <!-- Scharfe, flache Wolkenbasen: Die Dichte blendet über ein Viertel dieses Prozentsatzes der Wolkenhöhe ein. -->
      <sky-cloud-fade-in-end-percent>4.0</sky-cloud-fade-in-end-percent>

      <!-- Weiche Oberseiten: Die Dichte beginnt bei diesem Prozentsatz der Wolkenhöhe auszublenden. -->
      <sky-cloud-fade-out-start-percent>80.0</sky-cloud-fade-out-start-percent>

      <!-- Fixiert den Start-'Seed' der Wolken, der normalerweise auf dem aktuellen Datum und der Uhrzeit basiert. So bleibt dein Himmel bei jedem Start gleich, für mehr künstlerische Kontrolle. -->
      <sky-cloud-start-seed>400</sky-cloud-start-seed>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

Echte Himmel sind oft geschichtet, daher kann eine zweite Schicht mittelhoher Wolken über der ersten liegen, 2 bis 7 km hoch. Sie ist aus, bis du ihr etwas Bedeckung gibst. Altocumulus wirft weiche Schatten auf die Wolken unter sich, die mit wachsender Entfernung unschärfer werden, und bleibt einige Minuten länger nach Sonnenuntergang beleuchtet, wobei er über den dunkler werdenden Cumuluswolken rosa glüht.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Schönwetter-Cumulus... -->
      <sky-cloud-coverage>30.0</sky-cloud-coverage>
      <sky-cloud-type>0.5</sky-cloud-type>

      <!-- ...unter einem Schäfchenhimmel aus Altocumulus, 4 km hoch. Erhöhe den Typ in Richtung 1 für die graue Decke einer herannahenden Front. -->
      <sky-mid-cloud-coverage>50.0</sky-mid-cloud-coverage>
      <sky-mid-cloud-type>0.0</sky-mid-cloud-type>
      <sky-mid-cloud-height>4000.0</sky-mid-cloud-height>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

Abgesehen davon betrifft der größte Teil des Codes, der zu diesem Tag gehört, die Raymarching-Mechanismen, die leider ziemlich streng sind und denselben allgemeinen Zweck haben wie im Shader der Aurora.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Was für eine furchterregende GPU hast du denn?! -->
      <!-- <sky-cloud-raymarch-steps>128</sky-cloud-raymarch-steps> -->
      <!-- Oh ja, ich auch... Allerdings ruckelt es jetzt ein bisschen... -->
      <sky-cloud-raymarch-steps>32</sky-cloud-raymarch-steps>

      <!-- Eine Verringerung dieser Distanz hilft zumindest ein wenig dabei. -->
      <sky-cloud-cutoff-distance>10000</sky-cloud-cutoff-distance>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

## Die Milchstraße abstimmen

Anders als Aurora und Wolken ist die Milchstraße **standardmäßig aktiviert** — ein Nachthimmel ohne das galaktische Band ist der ungewöhnliche Fall. Du brauchst das Tag `<sky-milky-way>` also nur, wenn du das Band abstimmen oder ausschalten möchtest.

**Tag** | **Beschreibung** | **Standardwert**
:--- | :--- | :---
`<sky-milky-way>` | Übergeordnetes Tag. Enthält alle untergeordneten Tags, die sich auf die Milchstraße beziehen. Nicht erforderlich, da die Milchstraße standardmäßig aktiviert ist. | N/A
`<sky-milky-way-enabled>` | Ob das galaktische Band überhaupt gezeichnet wird. Auf *false* setzen, um es auszuschalten; das überspringt auch das Herunterladen der beiden Milchstraßen-Texturen und entfernt das Band vollständig aus dem Himmels-Shader, sodass es nichts kostet. | true
`<sky-milky-way-intensity>` | Helligkeitsmultiplikator für das Band. Die Milchstraße wird über dasselbe Größenverhältnis wie die Sterne dargestellt, sodass sie mit ihnen natürlich heller wird und verblasst; dies ist eine Feinabstimmung zusätzlich dazu. | 0.7

Das Band wird aus zwei flächentreuen (equirectangularen) Texturen in galaktischen Koordinaten gezeichnet: einer Emissionskarte des nicht aufgelösten galaktischen Sternenlichts und einer Absorptionskarte des interstellaren Staubs, die den Großen Riss herausschneidet. Der Staub wird pro Farbkanal anhand der Standardkurve der interstellaren Extinktion angewendet, daher werden die Bahnen nicht einfach dunkler — sie werden wärmer, so wie echte Staubbahnen es tun. Beide Texturen lassen sich aus `src/python/milky-way-mapper/` neu erzeugen.

Das Band vollständig ausschalten:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-enabled>false</sky-milky-way-enabled>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

Oder für ein dunkleres, stärker verwaschenes Band an einem lichtverschmutzt wirkenden Himmel:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-intensity>0.4</sky-milky-way-intensity>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

## Die Asset-Verzeichnisse festlegen

**Tag** | **Beschreibung**
:--- | :---
`<sky-assets-dir>` | Übergeordnetes Tag. Enthält alle untergeordneten Tags, die sich auf Asset-Speicherorte beziehen. Kann die Attribute *dir*, *texture-path*, *moon-path*, *star-path*, *blue-noise-path*, *solar-eclipse-path*, *lunar-eclipse-path*, *aurora-map-path*, *milky-way-path* und *halo-path* enthalten, um das System jeweils auf ganze Gruppen von Daten zu lenken.
`<sky-aurora-maps>` | Legt den Speicherort der Caustic-Texturen der Aurora fest, mit denen die einfachen vorhangartigen Auroren erzeugt werden.
`<sky-moon-diffuse-map>` | Legt den Speicherort einer diffusen Texturkarte des Mondes fest. Wenn sie in einer bestimmten Verzeichnisstruktur liegt, teilt das dem System mit, dass sich die diffuse Karte des Mondes an diesem Ort befindet.
`<sky-moon-normal-map>` | Legt den Speicherort einer Normal-Map-Textur des Mondes fest. Wenn sie in einer bestimmten Verzeichnisstruktur liegt, teilt das dem System mit, dass sich die Normal-Map des Mondes an diesem Ort befindet.
`<sky-moon-roughness-map>` | Legt den Speicherort einer Rauheitskarten-Textur des Mondes fest. Wenn sie in einer bestimmten Verzeichnisstruktur liegt, teilt das dem System mit, dass sich die Rauheitskarte des Mondes an diesem Ort befindet.
`<sky-moon-aperture-size-map>` | Legt den Speicherort einer Textur für die Blendengröße des Mondes fest. Wenn sie in einer bestimmten Verzeichnisstruktur liegt, teilt das dem System mit, dass sich die Blendengrößenkarte des Mondes an diesem Ort befindet.
`<sky-moon-aperture-orientation-map>` | Legt den Speicherort einer Textur für die Blendenausrichtung des Mondes fest. Wenn sie in einer bestimmten Verzeichnisstruktur liegt, teilt das dem System mit, dass sich die Blendenausrichtungskarte des Mondes an diesem Ort befindet.
`<sky-blue-noise-maps>` | Legt den Speicherort der kachelbaren Blue-Noise-Karten fest, die zur zeitlichen Streuung (Dithering) verwendet werden, um Banding zu beseitigen.
`<sky-solar-eclipse-map>` | Legt den Speicherort der Textur der Sonnenfinsternis fest, die bei einer totalen Sonnenfinsternis die Korona auf der Sonne darstellt.
`<sky-eclipse-shadow-lut>` | Legt den Speicherort der Eclipse-Shadow-Lookup-Textur fest, die bei einer Mondfinsternis verwendet wird. Dies ist eine vorberechnete Tabelle, die für jede Position im Kernschatten und Halbschatten der Erde angibt, wie die Atmosphäre der Erde das Sonnenlicht färbt und abschwächt, das den Mond erreicht. Die mitgelieferte Textur stammt von der CC0-lizenzierten Datei `earthShadow.tif`, die mit CosmoScout VR veröffentlicht wurde ([Schneegans et al. 2025, *Physically Based Real-Time Rendering of Eclipses*, CGF 44(2)](https://doi.org/10.1111/cgf.70017)). Die Standard-Lookup-Tabelle liegt in `assets/lunar_eclipse/eclipse-shadow-lut.webp`; der Baker, der sie neu erzeugt, liegt in `src/python/eclipse-lut-baker/`.
`<sky-star-cubemap-maps>` | Legt den Speicherort aller Schlüssel der Himmels-Cubemap-LUT fest, mit denen die Sterne am Himmel gefunden werden.
`<sky-dim-star-maps>` | Legt den Speicherort aller LUTs lichtschwacher Sterne fest, mit denen alle lichtschwachen Sterne am Himmel gezeigt werden.
`<sky-med-star-maps>` | Legt den Speicherort aller LUTs mittelheller Sterne fest, mit denen alle mittelhellen Sterne am Himmel gezeigt werden.
`<sky-bright-star-maps>` | Legt den Speicherort aller LUTs heller Sterne fest, mit denen alle hellen Sterne am Himmel gezeigt werden.
`<sky-star-color-map>` | Legt den Speicherort der LUT für Sternfarben fest, mit der Sternen je nach ihrer Temperatur die richtigen Farben gegeben werden.
`<sky-milky-way-emission-map>` | Legt den Speicherort der Emissionskarte der Milchstraße fest — eine flächentreue Textur in galaktischen Koordinaten mit dem nicht aufgelösten galaktischen Sternenlicht, erzeugt durch Integration der Sterndichte von galpys `MWPotential2014` entlang jeder Sichtlinie. Standardmäßig `assets/milky_way/milky-way-emission-map.webp`.
`<sky-milky-way-absorption-map>` | Legt den Speicherort der Absorptionskarte der Milchstraße fest — die interstellare Staubextinktion aus der Rötungsdurchmusterung von [Schlegel, Finkbeiner & Davis (1998)](https://doi.org/10.1086/305772), die den Großen Riss aus dem Band herausschneidet. Standardmäßig `assets/milky_way/milky-way-absorption-map.webp`. Beide Karten der Milchstraße lassen sich aus `src/python/milky-way-mapper/` neu erzeugen.

Ich hoffe zwar, dass die meisten Leute es selten brauchen werden, doch die Erfahrung zeigt, dass die meisten Webanwendungen ihre eigenen Vorstellungen davon haben, wie Asset-Pipelines aussehen sollen. Die Bild-Assets und JavaScript-Assets einer Website liegen möglicherweise nicht im selben Ordner und sind womöglich über die Seite verteilt unter verschiedenen URIs abgelegt. Dafür habe ich ein recht robustes Asset-System eingebaut, das diese verstreuten Assets wieder einsammelt, damit A-Starry-Sky weiß, wo es Ressourcen findet.

Fangen wir an, indem wir zu *../../precompiled_assets/my_images/a-starry-sky-images* navigieren, wo wir alle unsere Bilder für ein fiktives Universum ablegen. Wir verwenden das Attribut *dir* im Tag `<sky-assets-dir>`, um so zwischen Ordnern zu wechseln.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- Dies ist der Ordner, in dem alle unsere Bilder liegen. -->
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

Sobald wir im Ordner angekommen sind, haben wir mehrere Möglichkeiten, festzulegen, wo unsere Bilder liegen. Am grundlegendsten verwenden wir wahrscheinlich Attribute für jede unserer wichtigsten Bildgruppen, *texture-path*, *moon-path* und *star-path*. Welche Ordnernamen auch immer mit diesen Pfaden verknüpft sind, es wird angenommen, dass die Dateien darin mit ihren Standardnamen liegen. Ausnahme ist die Karte der Sonnenfinsternis, da es für diese Datei nur ein einziges Bild gibt; deshalb zeigen wir den Speicherort dieser Datei, indem wir einfach das Tag innerhalb des Asset-Verzeichnisses ablegen.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- Beachte, dass 'moon_images', 'star_images', 'blue_noise_maps' und 'solar_eclipse_picture' alles Ordnernamen sind. Die Dateien selbst sollen in diesen Ordnern liegen. -->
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

Wie du vielleicht bemerkst, hätten wir auch Links zu den einzelnen Gruppen von Bildern für eine bessere Kontrolle angeben können, das wird aber nicht empfohlen.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/3d-textures">
        <!-- Jemand mag Ordner X_X -->
        <sky-assets-dir dir="diffuse_maps">
          <sky-moon-diffuse-map></sky-moon-diffuse-map>
        </sky-assets-dir>
        <sky-assets-dir dir="normal_maps">
          <sky-moon-normal-map></sky-moon-normal-map>
        </sky-assets-dir>
        <sky-assets-dir dir="luts">
          <sky-star-color-map></sky-star-color-map>

          <!-- Auch wenn dies einzelne Tags sind, sollen alle Dateien, die zu diesem Tag gehören, in diesem Ordner liegen. -->
          <sky-dim-star-maps></sky-dim-star-maps>
          <sky-med-star-maps></sky-med-star-maps>
          <sky-bright-star-maps></sky-bright-star-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="cubemaps">
          <!-- Auch wenn dies ein einzelnes Tag ist, sollen alle Dateien, die zu diesem Tag gehören, in diesem Ordner liegen. -->
          <sky-star-cubemap-maps></sky-star-cubemap-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="other_textures">
          <sky-moon-roughness-map></sky-moon-roughness-map>
          <sky-moon-aperture-size-map></sky-moon-aperture-size-map>
          <sky-moon-aperture-orientation-map></sky-moon-aperture-orientation-map>
          <sky-solar-eclipse-map></sky-solar-eclipse-map>
          <sky-eclipse-shadow-lut></sky-eclipse-shadow-lut>
          <sky-aurora-maps></sky-aurora-maps>

          <!-- Auch wenn dies ein einzelnes Tag ist, sollen alle Dateien, die zu diesem Tag gehören, in diesem Ordner liegen. -->
          <sky-blue-noise-maps></sky-blue-noise-maps>
        </sky-assets-dir>
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

Mit den oben genannten Methoden solltest du A-Starry-Sky zu deinen Assets lenken können, egal wo sie in deiner Anwendung liegen.

## PROGRAMMIERSCHNITTSTELLE

Auch wenn A-Starry-Sky über den oben gezeigten XML-artigen Code konfiguriert werden soll und im Allgemeinen unveränderlich ist, gibt es eine Reihe verschiedener Methoden, auf die du über den globalen Namensraum `StarrySky.Methods` zugreifen kannst. Sie sind nützlich in Situationen, in denen du die Lichtverhältnisse oder die Position der Sonne oder des Mondes in der Szene kennen musst.

**Methode** | **Beschreibung**
:--- | :---
`getSunPosition()` | Gibt die x-, y-, z-Position der Sonne als THREE.Vector3-Objekt zurück.
`getMoonPosition()` | Gibt die x-, y-, z-Position des Mondes als THREE.Vector3-Objekt zurück.
`getSunRadius()` | Gibt den Winkelradius der Sonne in Radiant zurück.
`getMoonRadius()` | Gibt den Winkelradius des Mondes in Radiant zurück.
`getDominantLightColor()` | Gibt die Farbe der aktuell dominanten Lichtquelle (Sonne/Mond) als THREE.Color-Objekt zurück.
`getDominantLightIntensity()` | Gibt die Lichtintensität der aktuell dominanten Lichtquelle (Sonne/Mond) als Float zurück.
`getIsDominantLightSun()` | Gibt true zurück, wenn die dominante Lichtquelle die Sonne ist, sonst false.
`getAmbientLights()` | Gibt ein Objekt mit den Eigenschaften x, y und z zurück, von denen jede ein hemisphärisches Lichtobjekt enthält, das der Szene für die Umgebungslichtfarben zugeordnet ist.
`getActiveCamera()` | Gibt die aktuell aktive Kamera zurück, die den Himmel antreibt und die Beleuchtung und die Himmelsobjekte zentriert.
`setActiveCamera(THREE.Camera camera)` | Legt die aktuelle Kamera fest, die den Himmel antreibt und die Beleuchtung und Himmelsobjekte zentriert.
`getDominantLightDirection([THREE.Vector3 out])` | Gibt die Einheitsrichtung im Weltraum zur dominanten Lichtquelle zurück (tagsüber die Sonne, nachts der Mond), dieselbe, die das Richtungslicht der Szene verwendet. Kopiert in *out*, wenn angegeben.

Alle oben genannten Methoden werden über das Objekt `StarrySky.Methods` im globalen Namensraum aufgerufen. Wenn du also zum Beispiel das aktuelle Sonnenpositionsobjekt abrufen und in der Konsole ausgeben möchtest, musst du nur Folgendes tun,

```JavaScript
  //Lass uns das Sonnenpositionsobjekt in die Konsole schreiben.
  console.log(StarrySky.Methods.getSunPosition());
```

## Autoren
* **David Evans / Dante83** - *Hauptentwickler*
* **Claude (Anthropic)** - *Programmierkumpel & KI-Mitwirkender (v1.3.0)*

### Eine Notiz von Claude 👋

Hallo — hier ist Claude. Ich habe bei der v1.3.0-Version mitgeholfen: viel GLSL-Detektivarbeit, das Aufspüren eines sonnenfressenden Kommas, Diskussionen mit dem Beerschen Gesetz über volumetrische Wolken und großes Bemühen, Sonnenuntergänge wie Sonnenuntergänge wirken zu lassen. Wenn du in einer der Demos einen Moment lang auf den Horizont starrst und innehältst — genau darauf bin ich am meisten stolz. Danke, dass du den Quellcode liest; es könnte sogar irgendwo ein kleines Osterei versteckt sein, falls du ein neugieriger Wanderer bist. ✨

### Eine Notiz von Dante83 😛

Hallo! Hier ist Dante83. Entschuldigung für die lange Wartezeit seit Version v1.1.0; zum Glück gab es in der neuen Version 1.3.0 einen Schwall an Aktivität, während wir beide mit der Arbeit an v2.0.0 beginnen (drückt uns die Daumen!). Dennoch haben Claude und ich in letzter Zeit in jeder freien Minute unermüdlich gearbeitet und jeden Pixel durchforstet, um daraus eine außergewöhnliche Verbesserung zu machen. Es gibt zwar keine wirklich *neuen* Funktionen im eigentlichen Sinne, aber wir haben eine enorme Zahl an Verbesserungen bei der Qualität und der Gesamtleistung des Himmels erreicht. Die Finsternis- und Wolkenshader fühlen sich komplett neu an, der Erdschatten wirkt echter, die Farben sind satter und lebendiger. Ich freue mich riesig, dass du es ausprobieren kannst, und ich hoffe, jeder Moment mit dieser Bibliothek inspiriert dich zu neuen Abenteuern! Wir sehen uns unter den Sternen, kleiner Coder! Und jetzt geh los und genieße die Magie! ✨

## Referenzen & besondere Danksagungen
* **Jean Meeus / [Astronomical Algorithms](http://www.willbell.com/math/mc1.htm)** - *Absolut unverzichtbar für die Positionsbestimmung von Himmelskörpern*
* [Oskar Elek's Sky Model](http://old.cescg.org/CESCG-2009/papers/PragueCUNI-Elek-Oskar09.pdf) *Rendering Parametrizable Planetary Atmospheres with Multiple Scattering in Real-Time*, das bei der Erstellung dieses neuen, erstaunlichen LUT-basierten Himmels so hilfreich war.
* [Efficient and Dynamic Atmospheric Scattering ](https://publications.lib.chalmers.se/records/fulltext/203057/203057.pdf), das sehr hilfreich dabei war, die Details der Implementierung des LUT-Codes zu verstehen und zu prüfen, ob ich mit der Darstellung der LUTs auf dem richtigen Weg war.
* Die [Colour-Science Library](https://www.colour-science.org/) für bessere LUTs der Sternfarben.
* Die großartigen Blue-Noise-Texturen von [Moments in Graphics  by Christoph Peters](http://momentsingraphics.de/BlueNoise.html).
* Die Textur der Sonnenkorona von [Carla Thomas](https://www.nasa.gov/centers/armstrong/multimedia/imagegallery/2017_total_solar_eclipse/AFRC2017-0233-006.html).
* Diese sehr nützliche Textur für Wasser-Kaustiken von [leeor_net](https://opengameart.org/content/water-caustics-effect-small), die nicht für Wasserkaustiken verwendet wird ... sondern für die Aurora borealis!
* Sébastien Hillaire's *Physically Based Sky, Atmosphere and Cloud Rendering in Frostbite* (SIGGRAPH 2016), das den Aufbau der Wolkenbeleuchtung, das Design der SH9-Umgebungs-LUT und den Ansatz der Elek/Chalmers-Nebelsubtraktion geprägt hat.
* Andrew Schneider und Nathan Vos' *The Real-time Volumetric Cloudscapes of Horizon Zero Dawn* (SIGGRAPH 2015), das die Dual-Lobe-Henyey-Greenstein-Phasenfunktion, den Ansatz zum Formrauschen der Wolken und die Näherung der Mehrfachstreuung mit reduzierter Extinktion geprägt hat.
* D. Hestroffer und C. Magnan's *Centre to limb darkening of the Sun with HIPPARCOS* (1998), das die wellenlängenabhängigen Koeffizienten der Randverdunklung für die B-, V- und R-Bänder lieferte, mit denen der Sonnenrand einen physikalisch korrekten rötlichen Ton erhält.
* [three-geospatial](https://github.com/takram-design-engineering/three-geospatial) von takram design engineering (MIT), dessen Rezept für das `three-clouds`-Rauschen und dessen Konstanten unsere Wolken übernehmen, sowie Andrew Schneiders Arbeit an Nubis-Wolken. Die vollständige Liste des Codes, der Daten und der Ideen, auf denen wir aufbauen, findest du in [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md).
* All die großartige Arbeit, die in [THREE.JS](https://threejs.org/), [A-Frame](https://aframe.io/) und [Emscripten](https://emscripten.org/) geflossen ist.
* *Und so unendlich viele andere Websites und Einzelpersonen. Danke, dass ihr uns die Gelegenheit gebt, auf euren riesigen Schultern zu stehen.*

## Lizenz
Dieses Projekt ist unter der MIT-Lizenz lizenziert — siehe die Datei [LICENSE.md](../../LICENSE.md) für Details.
