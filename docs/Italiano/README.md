[🇬🇧 English](../../README.md) · [🌍 Italiano ▾](../README.md)

# A-Starry-Sky

A-Starry-Sky è una cupola celeste per il [A-Frame Web Framework](https://aframe.io/). Punta a fornire un componente semplice e pronto all'uso, con cui creare splendidi cicli giorno-notte nelle proprie creazioni.

> **Avvertenza: richiede una GPU potente — non aprirlo su un telefono cellulare.**

**Requisito GPU:** il browser deve riportare almeno 32 unità di texture (`MAX_TEXTURE_IMAGE_UNITS`). WebGL2 garantisce solo 16, e su un dispositivo con 16 unità alcune parti della scena non verranno disegnate. Puoi verificare il tuo valore su [webglreport.com](https://webglreport.com/?v=2) alla voce "Max Texture Image Units".

**[Demo dal vivo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=today)** — Il cielo in tempo reale alla data di oggi sopra il deserto.

| Esempio | Descrizione |
|:---|:---|
| [Eclissi solare](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=eclipse) | Eclissi solare totale con corona |
| [Eclissi lunare](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=lunar-eclipse) | L'ombra della Terra sulla Luna |
| [Stella di Natale (1226 d.C.)](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=christmas-star) | Grande congiunzione di Giove e Saturno |
| [Marte](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars) | Atmosfera marziana personalizzata |
| [Atmosfera personalizzata](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mie-rayleigh) | Valori di diffusione Mie/Rayleigh diversi |
| [Alta quota](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude) | Cielo visto da 20 km di altezza |
| [Aurora boreale](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora) | ⚠️ Molto intensivo per la GPU |
| [Nuvole leggere](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-light) | ⚠️ Molto intensivo per la GPU |
| [Nuvole medie](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-medium) | ⚠️ Molto intensivo per la GPU |
| [Nuvole pesanti](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-heavy) | ⚠️ Molto intensivo per la GPU |
| [Layered Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=layered-clouds) | Cumuli sotto uno strato medio di altocumuli · ⚠️ Molto intensivo per la GPU |
| [Mackerel Sky](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mackerel-sky) | Una distesa increspata di altocumuli nella luce del tardo pomeriggio · ⚠️ Molto intensivo per la GPU |
| [Overcast](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=overcast) | Strati bassi sotto uno spesso strato di altostrati · ⚠️ Molto intensivo per la GPU |
| [Building Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=storm) | Nubi torreggianti che preparano un temporale · ⚠️ Molto intensivo per la GPU |
| [Sunset Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sunset-clouds) | Il sole al tramonto illumina dal basso due strati di nubi · ⚠️ Molto intensivo per la GPU |
| [Sundogs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sundogs) | Pareli e cerchio parelico attorno a un basso sole mattutino |
| [22° Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-22) | Il classico alone di 22° attorno al sole |
| [Tangent Arcs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-arcs) | L'arco tangente superiore e l'alone circoscritto |
| [Full Halo Display](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-mixed) | Alone, pareli e archi tutti insieme |
| [Moon Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=moon-halo) | Un alone di 22° attorno alla luna |
| [Milky Way](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=milky-way) | Una notte di luna nuova con la Via Lattea in alto |
| [Great Aurora Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora-storm) | Una tempesta geomagnetica Kp 9 sopra Fairbanks, in Alaska · ⚠️ Molto intensivo per la GPU |

> **Meglio insieme:** A-Starry-Sky 1.3.0 è rilasciato insieme a **a-water** e **a-faraway-land**, e alcune funzionalità sono pensate per loro. Le loro ombre, i riflessi e la luce del cielo derivano dal cielo quando tutti e tre sono presenti nella pagina. Tutto ciò che riguarda il cielo funziona anche da solo, ma le **ombre delle nuvole sul suolo e sul mare, i riflessi delle nuvole, la luce del cielo tinta dalle nuvole e l'illuminazione globale del mondo** (vedi [Illuminare il mondo sotto il cielo](#illuminare-il-mondo-sotto-il-cielo)) rendono al meglio quando terreno e acqua provengono da quei due progetti. Le materiali illuminati di three.js semplice e le primitive di A-Frame ricevono anch'essi le ombre delle nuvole, ma solo a-water e a-faraway-land leggono anche i riflessi delle nuvole e il resto.

## Prerequisiti

Questo è realizzato per [A-Frame Web Framework](https://aframe.io/) versione 1.8.0+. Richiede inoltre un browser compatibile con Web XR.

`https://aframe.io/releases/1.8.0/aframe.min.js`

## Installazione

Copia *a-starry-sky.v1.3.1.min.js* e le cartelle *assets* e *wasm* nel tuo progetto. Aggiungi i seguenti script al tuo HTML — nota che `starry-sky-web-worker.js` **non** è incluso qui; viene invece indicato direttamente sul tag `<a-starry-sky>`.

Compilazione dal codice sorgente: la versione si trova in `src/python/version.txt` (solo `1.3.0`). Modificala ed esegui `python3 src/python/make-combined.py`. Questo genera i file versionati `.js`/`.min.js`, sovrascrive le copie stabili `.master.js`/`.master.min.js` e rimuove da `dist/` i file della versione precedente.

```html
<script src="https://aframe.io/releases/1.8.0/aframe.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/a-starry-sky.v1.3.1.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/wasm/interpolation-engine.js"></script>
```

Una volta impostati questi riferimenti, aggiungi il componente `<a-starry-sky>` al tuo `<a-scene>` di A-Frame, con un riferimento all'URL del web worker dello stato del cielo, così:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js"></a-starry-sky>
</a-scene>
```

Questo codice essenziale ti fornirà un cielo che si muove in tempo reale alla latitudine e longitudine di San Francisco, California. Però possiamo fare molto di più. A-Starry-Sky offre una serie di tag HTML personalizzati per personalizzare
lo stato del tuo cielo.

**NOTA: Questa cupola celeste è immutabile. Ciò significa che le impostazioni con cui parti resteranno costanti per tutta la durata di una data pagina. Purtroppo, al momento, renderlo mutabile è semplicemente troppo difficile.**

## Impostare la posizione

**Tag** | **Descrizione** | **Valore predefinito**
:--- | :--- | :---
`<sky-location>` | Tag padre. Contiene i tag figli sky-latitude e sky-longitude. | N/D
`<sky-latitude>` | Imposta la latitudine della posizione. A nord dell'equatore la latitudine è **positiva**. | 38
`<sky-longitude>` | Imposta la longitudine della posizione. A ovest del [meridiano di Greenwich](https://en.wikipedia.org/wiki/Prime_meridian) la longitudine è **negativa**. | -122

Puoi impostare il tuo cielo su qualsiasi latitudine e longitudine del pianeta Terra. Le posizioni sono utili per dare ai giocatori un senso delle stagioni, cambiando la traiettoria del sole o della luna. La latitudine determina anche quali stelle sono visibili nel cielo notturno. Sia la latitudine sia la longitudine sono inoltre fondamentali per gli eventi legati al tempo, come le eclissi solari e lunari. Questo vale in particolare per le eclissi solari, se vuoi vivere un'eclissi solare totale. Detto ciò, impostare la posizione è più facile che decidere dove trovarsi. Basta prendere la località che vuoi da [Google Earth](https://earth.google.com/web/) o da un'altra fonte cartografica, e inserire i valori nei rispettivi tag in questo modo,

Andiamo a New York!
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

Ok, ma che ne dici di Perth, in Australia?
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

Nota che le longitudini a ovest del [meridiano di Greenwich](https://en.wikipedia.org/wiki/Prime_meridian) sono negative (ad esempio New York, Buenos Aires).

## Impostare il tempo

**Tag** | **Descrizione** | **Valore predefinito**
:--- | :--- | :---
`<sky-time>` | Tag padre. Contiene tutti i tag figli relativi agli elementi di data o ora. | N/D
`<sky-date>` | La data-ora locale nel formato **ANNO-MESE-GIORNO ORA:MINUTO:SECONDO**/*2021-03-21 13:45:51*. I valori dell'ora seguono un sistema a 0-23. 0 è mezzanotte (12 AM) e 23 sono le 23 (11 PM). | Data attuale
`<sky-speed>` | Il moltiplicatore di tempo usato per accelerare o rallentare i calcoli astronomici. | 1.0
`<sky-utc-offset>` | Lo scarto UTC per questa posizione. I valori negativi indicano ovest rispetto al [meridiano di Greenwich](https://en.wikipedia.org/wiki/Prime_meridian), al contrario dei valori di longitudine. **Nota che l'ora UTC non segue l'ora legale** | `round(longitude / 15)`

Imposta `<sky-date>` sull'**ora locale** della posizione scelta, poi imposta `<sky-utc-offset>` in modo che corrisponda a quel fuso orario. Ad esempio, New York è UTC-4 (estate) o UTC-5 (inverno) — l'ora legale non viene applicata automaticamente.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <!-- Posizioni precedenti -->
    <sky-location>
      <sky-latitude>40.7</sky-latitude>
      <sky-longitude>-74.0</sky-longitude>
    </sky-location>

    <!-- Puoi impostare il fuso orario UTC in questo modo! -->
    <sky-time>
      <sky-utc-offset>-4</sky-utc-offset>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

Nota che, ancora una volta, aggiungerai il tag padre `<sky-time>` che contiene tutti i tag figli pertinenti alle impostazioni del tempo.

Detto questo, non devi limitarti all'ora della macchina locale. Facciamo qualcosa di più interessante, come viaggiare nel tempo! Ho sentito dire che ci sarà una fantastica [eclissi solare](https://eclipse.gsfc.nasa.gov/SEgoogle/SEgoogle2001/SE2024Apr08Tgoogle.html) l'8 aprile 2024 alle 13:27 (13:27 nel formato delle 24 ore) a [Del Rio, in Texas](https://nationaleclipse.com/cities_total.html). Andiamo a vederla!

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

Ti sei perso la [Stella di Natale](https://www.nasa.gov/feature/the-great-conjunction-of-jupiter-and-saturn)? No, no. Non quella. Quella dell'anno 1226 d.C. Beh, è un bene che abbiamo una macchina del tempo, e A-Starry-Sky ora supporta i pianeti :D.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <sky-date>1226-12-26 21:00:00</sky-date>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

Questo viaggio nel tempo è divertente, ma potresti essere interessato anche a cambiare la *velocità* del tempo. I cicli giorno-notte spesso scorrono più velocemente nel mondo di gioco che nella realtà, oppure potresti voler fermare il tempo in modo permanente per catturare un momento specifico per la tua illuminazione. Per farlo, aggiungi il tag `<sky-speed>`.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <!-- Ora ci saranno otto giorni nel mondo di gioco per ogni giorno reale. -->
      <sky-speed>8</sky-speed>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

Naturalmente, se lo fai in un mondo persistente, assicurati di tenere conto dello scorrere accelerato del tempo quando crei il tuo HTML. Creare un HTML dinamico per il tuo cielo, però, dipende da te.

## Modificare le impostazioni atmosferiche

**Tag** | **Descrizione** | **Valore predefinito**
:--- | :--- | :---
`<sky-atmospheric-parameters>` | Tag padre. Contiene tutti i tag figli relativi alle impostazioni atmosferiche. | N/D
`<sky-camera-height>` | L'altezza della camera sopra la Terra. | 0.0km
`<sky-mie-directional-g>` | Descrive quanta luce viene diffusa in avanti dalla diffusione Mie, cioè l'alone biancastro che si vede attorno al sole, causato dalle particelle più grandi nell'atmosfera. Più alto è il G direzionale di Mie, più polverosa appare l'atmosfera. | 0.8
`<sky-sun-intensity>` | L'intensità del sole nello shader atmosferico. | 1367.0
`<sky-moon-intensity>` | L'intensità della luna nello shader atmosferico. | 29.0
`<sky-mie-beta>` | Dipendenza cromatica della diffusione della luce per la diffusione Mie, responsabile principalmente del "bagliore" vicino al sole. La diffusione è abbastanza uniforme su tutte le frequenze. | rgb(4.44E-3, 4.44E-3, 4.44E-3)
`<sky-rayleigh-beta>` | Dipendenza cromatica della diffusione della luce per la diffusione Rayleigh, responsabile principalmente della diffusione blu nel cielo. Nota che il canale blu ha la diffusione maggiore per impostazione predefinita. | rgb(5.8e-3, 1.35e-2, 3.31e-2)
`<sky-ozone-beta>` | Dipendenza cromatica della diffusione della luce per lo strato di ozono, fondamentale per i blu profondi intorno al tramonto. | rgb(413.470734338, 413.470734338, 2.1112886E-13)
`<sky-atmosphere-height>` | L'altezza limite oltre la quale l'atmosfera "finisce". | 80.0 km
`<sky-radius-of-earth>` | Il raggio del pianeta o della Terra. | 6366.7 km
`<sky-rayleigh-scale-height>` | L'altezza di scala di decadimento per la diffusione Rayleigh, assumendo un decadimento esponenziale. La diffusione Rayleigh proviene dai gas atmosferici e quindi ha un'altezza di scala molto maggiore. | 8.4
`<sky-mie-scale-height>` | L'altezza di scala di decadimento per la diffusione Mie, assumendo un decadimento esponenziale. La diffusione Mie proviene da particelle più grandi, quindi tende a decadere più rapidamente, da cui un valore caratteristico di altezza più piccolo. | 1.25
`<sky-ozone-percent-of-rayleigh>` | La percentuale di ozono presente attualmente nel cielo, usata per impostare il ritorno dell'ozono al tramonto. | 6E-7
`<sky-moon-angular-diameter>` | Il diametro angolare della luna come appare nel cielo.  | 3.15 gradi
`<sky-sun-angular-diameter>` | Il diametro angolare del sole come appare nel cielo. | 3.38 gradi
`<sky-number-of-atmospheric-lut-ray-steps>` | Il numero di passi fino al bordo del cielo che il ray tracer compie quando raccoglie la luce per le LUT atmosferiche. | 60 passi
`<sky-number-of-atmospheric-lut-gathering-steps>` | Il numero di passi angolari effettuati in ogni punto lungo il raggio per la diffusione di ordine k. | 32 passi
`<sky-number-of-scattering-orders>` | Il numero di passaggi di diffusione di ordine superiore (k) da cuocere nella LUT di diffusione interna. Valori più alti aumentano la qualità a scapito del tempo di cottura della LUT. | 4
`<sky-parameters-color-red>` | La componente rossa usata nei tag `<sky-rayleigh-beta>`, `<sky-mie-beta>` e `<sky-ozone-beta>`. | N/D
`<sky-parameters-color-green>` | La componente verde usata nei tag `<sky-rayleigh-beta>`, `<sky-mie-beta>` e `<sky-ozone-beta>`. | N/D
`<sky-parameters-color-blue>` | La componente blu usata nei tag `<sky-rayleigh-beta>`, `<sky-mie-beta>` e `<sky-ozone-beta>`. | N/D

I parametri atmosferici hanno una delle API più estese dell'intera base di codice. Anche se questi valori possono servire a creare cieli personalizzati per lo sviluppatore esperto, la maggior parte degli utenti vorrà attenersi ai valori predefiniti. Alcuni valori qui sono però particolarmente utili e abbastanza facili da capire.

Una delle modifiche più probabili che potresti voler fare è la dimensione del sole e della luna. Nella vita reale il sole ha un diametro angolare di 0,53 gradi e la luna di 0,50 gradi. Usare questi valori nel simulatore rappresenta meglio la realtà, ma tendono a risultare troppo piccoli nella maggior parte delle simulazioni, soprattutto sui dispositivi non VR come i monitor. Per cambiare questi valori in più grandi o più piccoli, basta modificare i valori nei tag corrispondenti.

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

Potresti anche voler cambiare la tua altezza iniziale sul pianeta. Questo si imposta facilmente con il tag `<sky-camera-height>`, anche se il cielo si adatterà dinamicamente alla tua altezza man mano che sposti la camera più in alto o più in basso. Questo imposta l'altezza iniziale della scena, in chilometri, con un'altezza massima di *80 km* e una minima di *0 km*.

[Esempio ad alta quota](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- Saliamo un po' più in alto. Qui l'aria è più rarefatta. -->
      <sky-camera-height>20.0</sky-camera-height>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

Potresti anche voler cambiare la composizione della tua atmosfera. Questo elemento ti dà accesso a una varietà di meccanismi diversi per controllare i tuoi cieli affinché appaiano come desideri. Ad esempio, se preferissi i valori di Rayleigh presentati in [The Mathematics of Rayleigh Scattering](https://www.alanzucconi.com/2017/10/10/atmospheric-scattering-3/) invece dei nostri valori nativi (5.8e-3, 1.35e-2, 3.31e-2) -> (5.19E-3, 1.21E-2, 2.96E-2), e volessi usare un beta di 4.44E-3 -> 2E-3, potresti sostituirli facilmente nel codice.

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

Non è poi così entusiasmante, però diciamo che volessimo qualcosa di un po' più folle. Seguiamo il lavoro di [Physically Based Rendering of the Martian Atmosphere](https://elib.dlr.de/86477/1/Collienne_GI_VRAR_2013.pdf) e andiamo su Marte! Qui si scambia l'uso di Rayleigh e Mie, quindi dovremmo probabilmente scambiare anche le loro altezze caratteristiche. La maggior parte della diffusione su Marte proviene dalla diffusione Mie di particelle grandi, con un'atmosfera molto sottile. Di conseguenza, possiamo praticamente disattivare Mie (Rayleigh) e scambiare anche le loro altezze caratteristiche. Dovremmo anche cambiare il raggio del pianeta e potremmo voler scambiare l'altezza atmosferica con valori migliori per il ray tracer.

[Esempio Marte](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- Nota che Marte diffonde più luce rossa -->
      <sky-rayleigh-beta>
        <sky-parameters-color-red>50E-3</sky-parameters-color-red>
        <sky-parameters-color-green>34E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>14E-3</sky-parameters-color-blue>
      </sky-rayleigh-beta>
      <sky-rayleigh-scale-height>11.0</sky-rayleigh-scale-height>

      <!-- Alcune modifiche anche a Mie aiutano -->
      <sky-mie-directional-g>0.9</sky-mie-directional-g>
      <sky-mie-beta>
        <sky-parameters-color-red>1.8E-3</sky-parameters-color-red>
        <sky-parameters-color-green>1.8E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>1.8E-3</sky-parameters-color-blue>
      </sky-mie-beta>
      <sky-mie-scale-height>2.0</sky-mie-scale-height>

      <!-- Assicurati di disattivare l'ozono -->
      <sky-ozone-percent-of-rayleigh>0.0</sky-ozone-percent-of-rayleigh>

      <!-- Beh, nel nostro caso, Marte... -->
      <sky-radius-of-earth>3389.5</sky-radius-of-earth>
      <sky-atmosphere-height>80.0</sky-atmosphere-height>

      <!-- Il sole è più piccolo e la luna possiamo eliminarla del tutto -->
      <sky-sun-angular-diameter>0.35</sky-sun-angular-diameter>
      <sky-moon-angular-diameter>0.0</sky-moon-angular-diameter>
      <sky-sun-intensity>590.0</sky-sun-intensity>
      <sky-moon-intensity>0.0</sky-moon-intensity>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

Puoi anche regolare il numero di passi dei raggi della LUT, anche se i valori predefiniti sono già quasi ottimali e i cambiamenti sono raramente percepibili.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- Più basso per le prestazioni, più alto per la precisione (i valori predefiniti, 60 e 32, vanno bene nella maggior parte dei casi) -->
      <sky-number-of-atmospheric-lut-ray-steps>60</sky-number-of-atmospheric-lut-ray-steps>
      <sky-number-of-atmospheric-lut-gathering-steps>32</sky-number-of-atmospheric-lut-gathering-steps>
      <sky-number-of-scattering-orders>4</sky-number-of-scattering-orders>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

## Modificare le impostazioni predefinite dell'illuminazione

**Tag** | **Descrizione** | **Valore predefinito**
:--- | :--- | :---
`<sky-lighting>` | Tag padre. Contiene tutti i tag figli relativi all'illuminazione della scena. | N/D
`<sky-sun-intensity>` | Moltiplicatore di intensità per la luce solare; può essere usato per schiarire o attenuare l'intensità dell'illuminazione direzionale solare. | 1.0
`<sky-moon-intensity>` | Moltiplicatore di intensità per la luce lunare; può essere usato per schiarire o attenuare l'intensità dell'illuminazione direzionale lunare. | 1.0
`<sky-ambient-intensity>` | Moltiplicatore di intensità per la luce ambientale; può essere usato per schiarire o attenuare l'intensità del sistema di illuminazione ambientale. | 1.0
`<sky-minimum-ambient-lighting>` | La quantità minima di luce ambientale nel sistema. | 0.01
`<sky-maximum-ambient-lighting>` | La quantità massima di luce ambientale nel sistema. | INF
`<sky-atmospheric-perspective-type>` | Può essere impostato su *normal*, *advanced* oppure *none*. Richiesto per la nebbia della scena. *normal* usa il modello di nebbia esponenziale originale; *advanced* usa un modello basato su Preetham per una migliore variazione dei colori dell'orizzonte, a costo di una maggiore pressione sulla GPU. | normal
`<sky-atmospheric-perspective-density>` | Solo per la nebbia *normal*. Controlla il parametro di densità della nebbia esponenziale della scena. Il colore è impostato automaticamente dall'illuminazione della scena. Ignorato se il tipo di nebbia della scena è *advanced* | 0.007
`<sky-atmospheric-perspective-distance-multiplier>` | Solo per la nebbia *advanced*. Moltiplica la distanza della nebbia per il modello di nebbia avanzato. | 2.0
`<sky-ground-color>` | Tag padre. Contiene i tag `<sky-ground-color-{color-channel}>` per descrivere il colore di base del suolo per l'illuminazione riflessa dalla superficie. | N/D
`<sky-ground-color-red>` | Usato per descrivere le modifiche al canale colore **rosso** dei tag `<sky-ground-color>`. | 66
`<sky-ground-color-green>` | Usato per descrivere le modifiche al canale colore **verde** dei tag `<sky-ground-color>`. | 44
`<sky-ground-color-blue>` | Usato per descrivere le modifiche al canale colore **blu** dei tag `<sky-ground-color>`. | 2
`<sky-shadow-camera-resolution>` | La risoluzione, in pixel, della camera di illuminazione diretta usata per produrre le ombre. Valori più alti producono ombre di qualità superiore a un costo maggiore nel codice. | 2048
`<sky-shadow-camera-size>` | La dimensione dell'area della camera usata per proiettare le ombre. Dimensioni maggiori coprono un'area più ampia di ombre, ma causano anche problemi di aliasing, perché ogni pixel della camera si distribuisce su un'area più vasta. | 32.0
`<sky-sun-bloom>` | Tag padre, contiene tutte le proprietà del passaggio di bagliore (bloom) del sole. | N/D
`<sky-moon-bloom>` | Tag padre, contiene tutte le proprietà del passaggio di bagliore (bloom) della luna. | N/D
`<sky-bloom-enabled>` | Attiva (true) o disattiva (false) il bagliore su questo oggetto astronomico. | true
`<sky-bloom-exposure>` | Modifica il parametro di esposizione del filtro di bagliore — la quantità per cui moltiplicare la luce restituita alla camera. | 1.0
`<sky-bloom-threshold>` | Modifica il parametro di soglia del filtro di bagliore — l'intensità minima necessaria per attivare il bagliore. | {sun: 4.0, moon: 1.5}
`<sky-bloom-strength>` | Modifica il parametro di intensità del filtro di bagliore — quanto "far brillare" i pixel selezionati. | {sun: 0.05, moon: 0.9}
`<sky-bloom-radius>` | Modifica il parametro di raggio del filtro di bagliore — la distanza su cui il filtro di bagliore si diffonde. | {sun: 0.0, moon: 1.4}

I tag di illuminazione del cielo sono utili per controllare gli attributi dell'illuminazione diretta e indiretta della scena. Nella versione 1.0.0, il cielo ha ridotto il numero di luci direzionali da 2 (sole e luna) a 1 (solo una, per la sorgente luminosa più dominante). La luce direzionale è sempre focalizzata sulla camera dell'utente e crea ombre intorno a essa. Sebbene la luce direzionale possa supportare vari tipi di ombre, questa libreria non è il luogo in cui controllarli. Il tipo di ombra si imposta invece nel tag `<a-scene>`, come descritto [qui](https://aframe.io/docs/1.2.0/components/light.html#adding-real-time-shadows). Cioè, puoi impostare i valori su uno qualsiasi dei seguenti.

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

Purtroppo, al momento in cui scrivo, A-Frame non supporta ancora le variance shadow maps, anche se esiste una issue aperta a riguardo. Inoltre, il tipo di ombra che scegli per l'illuminazione del sole e della luna sarà anche il tipo di ombra per tutte le altre luci della scena, quindi tienilo presente quando scegli le ombre.

Puoi anche controllare la qualità delle ombre tramite la dimensione e la risoluzione della camera delle ombre. Aumentare la dimensione copre più parte della scena; aumentare la risoluzione rende il risultato più nitido — ma entrambi hanno un costo per la GPU, quindi bilanciali in base alle tue esigenze. Vale anche la pena disattivare le ombre sulle grandi mesh ambientali, perché spesso cadono fuori dal frustum e producono un brutto bordo d'ombra quadrato.

```html
<a-scene shadow="type: pcfsoft">
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Aumenta la dimensione per proiettare le ombre più lontano dalla camera -->
      <sky-shadow-camera-size>120</sky-shadow-camera-size>
      <!-- Aumenta la risoluzione per mantenere le ombre nitide con dimensioni maggiori -->
      <sky-shadow-camera-resolution>4096</sky-shadow-camera-resolution>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Una volta che le ombre nella tua scena sono perfette, probabilmente vorrai anche regolare il colore del tuo "suolo". A-Starry-Sky ora supporta una configurazione di illuminazione emisferica tripla che usa una convoluzione sui colori del cielo combinata con un modello di diffusione della luce sul suolo, su un thread CPU separato tramite web worker. Il colore predefinito del suolo è però marrone. Potresti avere un campo d'erba o un oceano azzurro. Per impostare il colore del suolo, puoi usare il tag `<sky-ground-color>` insieme ai suoi tag figli per i canali colore del suolo. Diciamo che vogliamo impostare il suolo su un verde brillante per un prato lussureggiante.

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

Nota che i valori sopra sono normalizzati tra 0 e 255. Quindi la combinazione r, g, b 0, 0, 0 è il nero e 255, 255, 255 è il bianco. Il colore sopra potrebbe anche essere un po' troppo acceso, facendo sembrare il suolo "brillare" alla minima luce. Per attenuare questo effetto, puoi semplicemente scurire un po' il colore.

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

Detto ciò, se uno dei canali colore supera 255, purtroppo al momento non c'è modo di "rafforzare il colore" o di far sembrare il suolo "brillare al buio". Inoltre, il colore del suolo è costante in tutti i punti, quindi se nella tua scena ci sono più colori, è probabilmente meglio sceglierne uno che si trovi a metà tra tutti gli altri.

Oltre al supporto per l'illuminazione del suolo, ora puoi anche controllare direttamente le intensità dell'illuminazione diretta e di quella ambientale. Cambiare l'intensità del sole o della luna è semplice: basta usare un multiplo del valore predefinito per stabilire quanto vuoi che quel corpo celeste sia più luminoso o più fioco. Puoi usare lo stesso metodo per amplificare o attenuare l'intensità ambientale e aumentare o diminuire la quantità di luce ambientale nella scena.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Rendiamo il sole due volte più luminoso -->
      <sky-sun-intensity>2.0</sky-sun-intensity>

      <!-- Ma rendiamo la luna la metà più luminosa -->
      <sky-moon-intensity>0.5</sky-moon-intensity>

      <!-- Ma abbiamo dieci volte la quantità di luce ambientale -->
      <sky-ambient-intensity>10.0</sky-ambient-intensity>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Potresti anche voler controllare il minimo o il massimo dell'illuminazione ambientale, per assicurarti di avere sempre una certa quantità di luce, o una quantità massima di luce.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Schiariamo un po' le cose -->
      <sky-minimum-ambient-lighting>0.5</sky-minimum-ambient-lighting>

      <!-- Ma non esageriamo. -->
      <sky-maximum-ambient-lighting>1.0</sky-maximum-ambient-lighting>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Prima o poi potresti voler cambiare i parametri degli effetti di bagliore aggiunti al sole o alla luna nel cielo. *a-starry-sky* usa l'[Unreal Bloom Pass](https://threejs.org/examples/webgl_postprocessing_unreal_bloom.html) di THREE.JS. L'intensità per tutti gli oggetti astronomici è controllata separatamente rispettivamente dai tag padre `<sky-sun-bloom>` e `<sky-moon-bloom>`. I tag figli di questi controllano le caratteristiche del bagliore.

Cominciamo cambiando alcuni parametri

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Attenuiamo un po' il sole -->
      <sky-sun-bloom>
        <sky-bloom-strength>0.1</sky-bloom-strength>
        <sky-bloom-radius>0.1</sky-bloom-radius>
      </sky-sun-bloom>

      <!-- Ma aumentiamo anche l'intensità della luna -->
      <sky-moon-bloom>
        <sky-bloom-strength>2.0</sky-bloom-strength>
        <sky-bloom-radius>1.0</sky-bloom-radius>
        <sky-bloom-threshold>0.0</sky-bloom-threshold>
      </sky-moon-bloom>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Ma possiamo anche disattivare del tutto il bagliore, il che riduce un po' il carico sulla GPU.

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

L'ultimo elemento dell'illuminazione del cielo che probabilmente vorrai cambiare è la densità della prospettiva atmosferica. *a-starry-sky* offre due diversi modelli di nebbia a seconda delle tue esigenze.
Per i sistemi di fascia bassa, supporta la prospettiva atmosferica esponenziale di base, che raccoglie la luce su tutto il cielo in un web worker, e poi la applica esattamente come una nebbia esponenziale normale. Per controllare il parametro di densità dell'illuminazione esponenziale, usa il tag `<sky-atmospheric-perspective-density>`. I valori iniziali sono impostati alti per fornire una prospettiva atmosferica ben visibile anche nelle scene piccole, quindi potresti voler ridurre il valore rispetto al predefinito di *0.007*. Assicurati inoltre di impostare il tipo di prospettiva attuale su *normal* nel tag `<sky-atmospheric-perspective-type>`.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Mentre il valore predefinito è 0.007, la densità della prospettiva atmosferica è molto capricciosa da cambiare, quindi servono solo piccole modifiche. -->
      <sky-atmospheric-perspective-type>normal</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-density>0.003</sky-atmospheric-perspective-density>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Per i sistemi di fascia alta, invece, puoi simulare uno shader atmosferico basato su Preetham che offre più varietà ai colori dell'orizzonte, invece dei colori costanti usati nell'impostazione *normal*. La soluzione fornita non coincide esattamente con l'illuminazione del cielo basata su Elek usata per il cielo, a causa dei limiti dello shader di nebbia di *Three.js*, ma rappresenta un solido miglioramento rispetto alla prospettiva atmosferica originale. Per attivare il modello di illuminazione avanzato, basta inserire il valore *advanced* nel tag `<sky-atmospheric-perspective-type>`. Analogamente a `<sky-atmospheric-perspective-density>`, puoi moltiplicare la distanza per il modello di illuminazione *advanced* usando `<sky-atmospheric-perspective-distance-multiplier>`, che moltiplica tutte le distanze nel modello basato su Preetham per la quantità che fornisci. I valori iniziali sono impostati alti per fornire una prospettiva atmosferica ben visibile anche nelle scene piccole, quindi potresti voler ridurre il valore rispetto al predefinito di *2.0*.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Mentre il valore predefinito è 2.0, il moltiplicatore di distanza atmosferica nel modello avanzato può essere ridotto, se vogliamo, a 1.0 per un effetto meno drammatico. -->
      <sky-atmospheric-perspective-type>advanced</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-distance-multiplier>1.0</sky-atmospheric-perspective-distance-multiplier>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Infine, puoi disattivare del tutto la prospettiva atmosferica impostando su *none* il valore del tag `<sky-atmospheric-perspective-type>`.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Disattiva la prospettiva atmosferica -->
      <sky-atmospheric-perspective-type>none</sky-atmospheric-perspective-type>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

## Illuminare il mondo sotto il cielo

Il cielo non si limita a sovrastare la scena: la illumina. Le nuvole proiettano ombre sul suolo e sul mare, la luce ambientale assume il colore delle nuvole (grigio sotto un cielo coperto, non azzurro di cielo sereno), e l'aurora dà un bagliore verde alle notti buie. Tutto questo è automatico e non richiede tag. Le ombre delle nuvole sono cotte in una mappa a due cascate che i materiali illuminati di three (standard, physical, phong, lambert, toon) leggono gratuitamente, quindi le primitive di A-Frame e i modelli caricati ricevono le ombre senza alcun aiuto. Un materiale può rifiutarle con `material.userData.starryWorldLighting = false`.

Per le cose che disegnano il mondo da sole, come **a-water** e **a-faraway-land**, il cielo pubblica `StarrySky.worldLighting`: uniform in tempo reale (da inserire in un materiale per riferimento), un frammento GLSL, `THREE.ShaderChunk.starry_world_lighting_pars`, con `starryCloudDominantShadow(worldPosition)` e `starryCloudySkyRadiance(direction, clearSky)` per i riflessi, e un colore `cloudSkyTint` per moltiplicare qualsiasi elemento costruito a partire da un modello di cielo sereno. Un evento `starry-sky-world-lighting-ready` sul documento viene attivato una volta che le prime ombre sono state cotte. Il costo e il dettaglio della mappa delle ombre sono regolati da `<sky-cloud-shadow-resolution>`.

## Attivare l'aurora boreale

*Attivare l'aurora aggiunge un costo modesto al tuo cielo. Come le nuvole, viene calcolata una volta per fotogramma in una mappa del cielo, che la cupola celeste, la luna e entrambi gli occhi in VR condividono.*

**Tag** | **Descrizione** | **Valore predefinito**
:--- | :--- | :---
`<sky-aurora>` | Tag padre. Obbligatorio per attivare l'aurora. Contiene tutti i tag figli relativi all'aurora. | N/D
`<sky-aurora-activity>` | Quanto è intenso lo spettacolo, come indice Kp planetario: 0 per una notte tranquilla fino a 9 per una tempesta estrema, con qualsiasi valore intermedio. Le tempeste più forti sono più luminose (circa undici volte più luminose a 9 che a 2), più rapide, più ripiegate e più rosse, con una frangia rosa lungo il bordo inferiore delle cortine. Sopra Kp 1, le sottotempeste arrivano ogni pochi minuti: un arco si illumina, si frammenta in raggi veloci e sfuma in chiazze pulsanti lampeggianti. L'aurora illumina anche la scena con un bagliore verde nelle notti buie, e le sue cime diventano violette dove salgono nella luce del sole al crepuscolo. L'aurora è sempre sospesa sopra la testa; le cortine sono orientate solo in modo da correre lungo est e ovest magnetici per la tua `<sky-location>`. Questo valore viene letto a ogni fotogramma, quindi può essere modificato mentre il cielo è in esecuzione. | 5
`<sky-molecular-oxygen-color>` | Sostituisce il colore dell'aurora verde, la luce a 557,7 nm dell'ossigeno atomico tra 100 e 200 chilometri di altezza (il tag mantiene il suo vecchio nome). Usa i tre tag figli di colore *sky-aurora-color-red*, *sky-aurora-color-green* e *sky-aurora-color-blue*. Omettilo per usare il colore della vera riga di emissione. | La riga a 557,7 nm
`<sky-molecular-oxygen-intensity>` | Scala l'aurora verde. Il valore predefinito è la luminosità fisica; 4.0 la raddoppia e 0.0 la spegne. | 2.0
`<sky-atomic-oxygen-color>` | Sostituisce il colore dell'aurora rossa, la luce a 630 nm dell'ossigeno atomico tra 200 e 400 chilometri di altezza, che si mostra sopra quella verde e domina nelle grandi tempeste. Usa gli stessi tre tag figli di colore. | La riga a 630 nm
`<sky-atomic-oxygen-intensity>` | Scala l'aurora rossa rispetto alla sua luminosità fisica. | 0.3
`<sky-nitrogen-color>` | Sostituisce il colore della frangia magenta lungo il bordo inferiore delle cortine, la luce dell'azoto sotto i 100 chilometri, visibile nelle grandi manifestazioni. Usa gli stessi tre tag figli di colore. | Le bande dell'azoto
`<sky-nitrogen-intensity>` | Scala la frangia di azoto rispetto alla sua luminosità fisica. | 4.0
`<sky-aurora-raymarch-steps>` | Controlla quanti passi compie il ray marcher attraverso l'aurora. Ogni passo costa poco, e più passi danno bordi delle cortine più nitidi bassi sull'orizzonte. | 32 (passi)
`<sky-aurora-color-red>` | Usato per descrivere le modifiche al canale colore **rosso** dei tag `<sky-nitrogen-color>`, `<sky-molecular-oxygen-color>` e `<sky-atomic-oxygen-color>`, da 0 a 255. | N/D
`<sky-aurora-color-green>` | Usato per descrivere le modifiche al canale colore **verde** degli stessi tag, da 0 a 255. | N/D
`<sky-aurora-color-blue>` | Usato per descrivere le modifiche al canale colore **blu** degli stessi tag, da 0 a 255. | N/D
`<sky-nitrogen-cutoff>`, `<sky-molecular-oxygen-cutoff>`, `<sky-atomic-oxygen-cutoff>`, `<sky-aurora-cutoff-distance>` | Non più usati. Regolavano la vecchia aurora e sono accettati ma ignorati. | N/D

L'aurora offre alcuni dei paesaggi più belli della natura. Le particelle cariche provenienti dal sole, deviate dal campo magnetico terrestre in un anello attorno a ciascun polo magnetico, colpiscono l'alta atmosfera e la fanno brillare. Il bagliore pende in cortine spesse un chilometro circa e lunghe migliaia di chilometri, lungo le linee di campo, con un bordo inferiore netto dove le particelle si fermano.

L'aurora non è attiva per impostazione predefinita. *Devi aggiungere il tag `<sky-aurora>` per attivarla.*

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-aurora>
      <!-- Una forte tempesta -->
      <sky-aurora-activity>7</sky-aurora-activity>
    </sky-aurora>
  </a-starry-sky>
</a-scene>
```

I colori possono comunque essere cambiati, realistici o meno. Per un'aurora blu fredda senza cima rossa e senza frangia, prova quanto segue.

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

## Attivare aloni, parelii e archi

Quando un velo di nubi di ghiaccio sottili e alte (cirrostrato) copre il cielo, il sole e la luna si circondano di anelli, macchie luminose e archi. Questo è dovuto alla luce solare deviata da cristalli di ghiaccio esagonali, e A-Starry-Sky la disegna a partire dall'ottica reale: `src/python/halo-baker/` traccia con i raggi la luce attraverso migliaia di cristalli, con la dispersione del ghiaccio, e impacchetta il risultato in `assets/halos/halo-atlas.webp`.

*Gli aloni sono economici. Costano un'unità di texture in più, qualunque sia il numero di archi disegnati, e una ricerca per pixel della cupola celeste.*

**Tag** | **Descrizione** | **Valore predefinito**
:--- | :--- | :---
`<sky-halos>` | Tag padre. Obbligatorio per attivare gli aloni. Contiene tutti i tag figli relativi agli aloni. | N/D
`<sky-halo-temperature>` | La temperatura, in °C, alla quale è cresciuto il ghiaccio. Determina quale forma di cristallo si è formata e quindi quali aloni ci sono: le lamine (parelii, cerchio parelico, arco circumzenitale) si formano appena sotto lo zero e intorno a −15 °C, le colonne (archi tangenti) intorno a −4 e −10 °C, e di nuovo colonne, con alcune lamine spesse, sotto circa −22 °C, che è dove vive il cirro. È un valore approssimativo, da esplorare a piacere: la risposta reale dipende anche da quanto è saturata l'aria. Senza di esso, e senza tag di visualizzazione o di cristalli, si vedono solo gli anelli. Questo valore viene letto a ogni fotogramma. | Non impostato
`<sky-halo-turbulence>` | Quanto è turbolenta l'aria, da 0 a 1. Lamine e colonne restano allineate solo in aria calma. Con la turbolenza ruotano in modo casuale, e sopravvivono solo gli anelli, che non richiedono allineamento. Questo valore viene letto a ogni fotogramma. | 0
`<sky-halo-crystal-size>` | Il diametro dei cristalli in micrometri. I cristalli piccoli sfocano la luce e sono troppo leggeri per restare allineati: sotto circa 25 µm tutti gli aloni svaniscono, e parelii e archi richiedono cristalli più grandi rispetto agli anelli (circa 45 µm e oltre per la piena intensità). Questo valore viene letto a ogni fotogramma. | 50 (µm)
`<sky-halo-display>` | Quali aloni mostrare, poiché i cieli reali raramente mostrano tutti gli aloni insieme: `ring` per l'alone di 22° e un debole alone di 46°, `sundogs` per i parelii, il cerchio parelico e l'arco circumzenitale sopra un anello debole, `arcs` per gli archi tangenti e l'alone circoscritto sopra un anello debole, oppure `mixed` per tutti insieme. Sostituisce la miscela che `<sky-halo-temperature>` calcola, e i tre tag di cristalli qui sotto sostituiscono la rispettiva quota di essa. | Non impostato (gli anelli, a meno che non sia indicata una temperatura)
`<sky-halo-ice-cloud>` | Quanto ghiaccio nuvoloso sottile e alto c'è, da 0 a 1. Gli aloni sono luce solare deviata dal ghiaccio, quindi questo valore scala ciascuno di essi, e 0 è un cielo senza nessuno. Questo valore viene letto a ogni fotogramma, quindi può essere modificato mentre il cielo è in esecuzione: aumentalo gradualmente quando si avvicina un fronte, che è la classica previsione degli aloni. | 0.6
`<sky-halo-intensity>` | Scala tutti gli aloni, sia del sole sia della luna. | 1.0
`<sky-halo-random-crystals>` | Quanta parte del ghiaccio ruota in direzioni casuali. Produce l'**alone di 22°**, netto e rossastro sul bordo interno, e il più debole **alone di 46°**. | 1.0 (da `<sky-halo-display>`)
`<sky-halo-plate-crystals>` | Quanta parte del ghiaccio è costituita da lamine piatte che cadono di faccia. Producono i **parelii** ai due lati del sole, il bianco **cerchio parelico** che attraversa il cielo all'altezza del sole, e l'**arco circumzenitale**, un sorriso d'arcobaleno sospeso sopra un sole basso. | 0.0 (da `<sky-halo-display>`)
`<sky-halo-column-crystals>` | Quanta parte del ghiaccio è costituita da colonne distese su un fianco. Producono i **archi tangenti superiore e inferiore**, che crescono nell'**alone circoscritto** quando il sole è più alto di 30°. | 0.0 (da `<sky-halo-display>`)
`<sky-halo-sun-intensity>` | Scala i soli aloni da soli, in aggiunta a `<sky-halo-intensity>`. Gli aloni del sole e quelli della luna si impostano separatamente, e ciascuno può essere spento (0) o aumentato. | 1.0
`<sky-halo-moon-intensity>` | Scala gli aloni della sola luna, in aggiunta a `<sky-halo-intensity>`. Sono quasi incolori, come lo sono per l'occhio umano, e prendono la loro luce dalla luna, quindi seguono la sua fase e scompaiono durante un'eclissi lunare. Fisicamente, gli aloni della luna sono quelli più facili da vedere: lo stesso ghiaccio devia la luce lunare così come quella solare, ma su un cielo buio, per occhi adattati al buio, senza abbagliamento accanto. Quindi una notte può mostrare un chiaro alone lunare sotto un velo che il sole di mezzogiorno non riuscirebbe a illuminare, e alzare questo valore oltre 1 è realistico. | 0.3
`<sky-halo-moon-display>` | Le stesse scelte di `<sky-halo-display>`, ma solo per la luna. Senza di esso, la luna mostra ciò che mostra il sole, inclusi i tag dei cristalli. | Uguale a `<sky-halo-display>`

Gli aloni richiedono che il corpo celeste illumini il ghiaccio, quindi svaniscono quando il sole o la luna scendono sotto l'orizzonte, e un sole basso li rende rossi. Parelii e archi dipendono dall'altezza del sole: un parelio si trova a 22° da un sole sull'orizzonte e si allontana man mano che il sole sale, attenuandosi fino a scomparire oltre i 60°. Questo è già integrato, quindi non devi fare nulla per ottenerlo.

Le nuvole davanti a un alone lo nascondono, proprio come accade nel cielo reale, quindi gli aloni funzionano bene sotto `<sky-clouds>` con una copertura bassa e un tipo stratus o cumulus.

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

Per spostare l'atlante, usa `<sky-halo-atlas>` in una cartella di asset, oppure l'attributo *halo-path* (vedi sotto). Per ricalcolarlo, con più campioni o per cristalli diversi, esegui `src/python/halo-baker/run.sh`. Lì c'è un README, e `./run.sh --selftest` verifica che gli aloni cadano dove l'ottica dice che dovrebbero.

## Attivare le nuvole

*AVVERTENZA: attivare le nuvole aggiunge un costo reale al tuo cielo: sono volumetriche e calcolate con ray marching. Vengono calcolate una volta per fotogramma, metà dei texel alla volta in un pattern a scacchiera, in una mappa del cielo a metà risoluzione e rese più nitide nel tempo con l'anti-aliasing temporale, così la cupola celeste, il sole, la luna e entrambi gli occhi in VR condividono un unico calcolo.*

**Tag** | **Descrizione** | **Valore predefinito**
:--- | :--- | :---
`<sky-clouds>` | Tag padre. Obbligatorio per attivare le nuvole. Contiene tutti i tag figli relativi alle nuvole nel cielo. | N/D
`<sky-cloud-coverage>` | La frazione di cielo coperta dalle nuvole, guardando dritto in alto. | 70 (percento)
`<sky-cloud-type>` | Il tipo di nuvola, da 0 a 1: 0 stratus, 0,25 stratocumulo, 0,5 cumulo, 0,75 cumulo congesto, 1 cumulonembo. I valori intermedi mescolano i tipi vicini, e il tipo varia leggermente attraverso il cielo. | 0.5
`<sky-cloud-start-height>` | Il livello di condensazione, in metri: dove si trovano le basi dei cumuli. Gli altri tipi di nuvola impostano le proprie basi e altezze in relazione a questo valore (lo stratus si forma più in basso, il cumulonembo cresce fino a circa 11 km). | 1000 (metri)
`<sky-cloud-end-height>` | L'altezza, in metri, oltre la quale non si forma alcuna nuvola. | 12000 (metri)
`<sky-cloud-fade-out-start-percent>` | La densità delle nuvole inizia a *sfumare* verso lo zero a questa *percentuale* dell'altezza del tipo di nuvola. | 90 (percento)
`<sky-cloud-fade-in-end-percent>` | Quanto è morbida la base della nuvola: la densità sfuma in entrata su un quarto di questa *percentuale* dell'altezza del tipo di nuvola. | 10 (percento)
`<sky-cloud-velocity-x>` | La componente x della velocità delle nuvole. Le nuvole si muovono con la tua posizione, ma questo le farà muovere sopra la testa anche da sole. | 40
`<sky-cloud-velocity-y>` | La componente y (o in realtà z) della velocità delle nuvole. Le nuvole si muovono con la tua posizione, ma questo le farà muovere sopra la testa anche da sole. | 40
`<sky-cloud-start-seed>` | Seme casuale usato per stabilire il rumore attuale delle nuvole sopra la testa; se non impostato, di default è una variante del timestamp della data-ora attuale. | *Date.now() % (86400 * 365)*.
`<sky-cloud-raymarch-steps>` | Quanti passi di ray marching attraversano un cumulo di 1,5 km. I passi crescono con la distanza, quindi le nuvole lontane costano meno. | 32 (passi)
`<sky-cloud-cutoff-distance>` | La distanza, in metri, entro cui le nuvole sono sfumate. Le nuvole seguono la curvatura della Terra fino all'orizzonte e si assottigliano negli ultimi 40% di questa distanza invece di fermarsi contro una parete. | 160000 (metri)
`<sky-mid-cloud-coverage>` | La frazione di cielo coperta da un secondo strato intermedio, sopra il primo. 0 lo disattiva. | 0 (percento)
`<sky-mid-cloud-type>` | Il tipo di nuvola di livello intermedio, da 0 a 1: 0 altocumulo, piccole cellule raccolte in zattere e file trasversali al vento; 1 altostrato, un velo grigio morbido attraverso il quale il sole brilla come attraverso vetro smerigliato. I valori intermedi mescolano i due. | 0
`<sky-mid-cloud-height>` | La base dello strato intermedio, in metri. Le nuvole di livello intermedio si trovano tra 2 e 7 km di altezza. | 4000 (metri)
`<sky-cloud-resolution>` | Un moltiplicatore, da 0,5 a 3, sulla risoluzione con cui le nuvole vengono calcolate. Valori più alti sono più nitidi e stabili ma costosi: il tempo di calcolo cresce con il suo quadrato, quindi 1,5 costa circa il doppio di 1. | 1
`<sky-cloud-shadow-resolution>` | Un moltiplicatore, da 0,25 a 2,5, sulla risoluzione della mappa in cui vengono cotte le ombre delle nuvole sul suolo (una cascata da 8 km e una da 90 km; 1 corrisponde a 768 texel per lato). Il calcolo cresce con il suo quadrato. Viene cotta alcune righe per fotogramma, di più quando il sole o la luna si muovono rapidamente (una `<sky-speed>` elevata), quindi con velocità del cielo alte questa è la manopola da abbassare. | 1

Le nuvole sono ancora la parte più pesante del cielo. Se hai problemi di frequenza di fotogrammi, riduci `<sky-cloud-raymarch-steps>`, `<sky-cloud-cutoff-distance>` o `<sky-cloud-resolution>` (oppure `<sky-cloud-shadow-resolution>` con una `<sky-speed>` elevata); se hai GPU da avanzare, aumentare `<sky-cloud-resolution>` le rende più nitide e stabilizza i loro bordi.

Allo stesso tempo, le nuvole sono incredibilmente belle, e ho voluto aggiungerle ad A-Starry-Sky fin da quando ho creato la libreria. Un raggio smette di avanzare non appena la nuvola davanti a lui è opaca, quindi un cielo coperto costa meno di uno sparso. Il livello intermedio aumenta il conto: l'altocumulo costa poco, un altostrato coperto circa un terzo in più. Naturalmente, se non vuoi nuvole, disattivarle del tutto è la scelta migliore.

Per attivare le nuvole devi aggiungere il tag padre `<sky-clouds>` a `<a-starry-sky>`. Una volta aggiunte le nuvole, la cosa più probabile che vorrai cambiare è la copertura nuvolosa, usando il tag `<sky-cloud-coverage>`, che corrisponde approssimativamente alla quantità di cielo coperta dalle nuvole. Potresti anche voler controllarne la velocità mentre attraversano il cielo.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Riduci la quantità di nuvole visibili -->
      <sky-cloud-coverage>25.0</sky-cloud-coverage>

      <!-- Velocità delle nuvole nella direzione x -->
      <sky-cloud-velocity-x>22.0</sky-cloud-velocity-x>

      <!-- Velocità delle nuvole nella direzione y -->
      <sky-cloud-velocity-y>-150.0</sky-cloud-velocity-y>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

Potresti anche voler controllare alcune proprietà visibili delle nuvole, come il tipo di nuvola o l'altezza alla quale iniziano a formarsi. Ogni tipo imposta la propria base e spessore in relazione a `<sky-cloud-start-height>`, il livello di condensazione: lo stratus si forma più in basso, e il cumulonembo cresce verso `<sky-cloud-end-height>`. Le nuvole sono anche dipinte sulla superficie degli elementi di sole e luna e della cupola celeste, ma non fanno parte del renderer della nebbia, quindi purtroppo non avrai mai montagne coperte di nuvole, né nebbia...

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Cumulo congesto torreggiante -->
      <sky-cloud-type>0.75</sky-cloud-type>

      <!-- Le nuvole sono davvero, davvero, davvero basse -->
      <sky-cloud-start-height>500.0</sky-cloud-start-height>

      <!-- Basi delle nuvole nette e piatte: la densità sfuma in entrata su un quarto di questa percentuale dell'altezza della nuvola. -->
      <sky-cloud-fade-in-end-percent>4.0</sky-cloud-fade-in-end-percent>

      <!-- Cime morbide: la densità inizia a sfumare a questa percentuale dell'altezza della nuvola. -->
      <sky-cloud-fade-out-start-percent>80.0</sky-cloud-fade-out-start-percent>

      <!-- Blocca il 'seme' iniziale delle nuvole, che normalmente si basa sulla data-ora attuale. Così il cielo appare uguale ogni volta che lo avvii, per un controllo artistico maggiore. -->
      <sky-cloud-start-seed>400</sky-cloud-start-seed>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

I cieli reali sono spesso stratificati, quindi un secondo strato di nuvole di livello intermedio può trovarsi sopra il primo, tra 2 e 7 km di altezza. È disattivato finché non gli dai una certa copertura. L'altocumulo proietta ombre morbide sulle nuvole sottostanti, sfocate quanto più cadono lontano, e rimane illuminato alcuni minuti in più dopo il tramonto, brillando di rosa sopra i cumuli che scuriscono.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Cumulo di bel tempo... -->
      <sky-cloud-coverage>30.0</sky-cloud-coverage>
      <sky-cloud-type>0.5</sky-cloud-type>

      <!-- ...sotto un cielo a pecorelle di altocumulo, a 4 km di altezza. Aumenta il tipo verso 1 per il velo grigio di un fronte in avvicinamento. -->
      <sky-mid-cloud-coverage>50.0</sky-mid-cloud-coverage>
      <sky-mid-cloud-type>0.0</sky-mid-cloud-type>
      <sky-mid-cloud-height>4000.0</sky-mid-cloud-height>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

Oltre a questo, gran parte del codice associato a questo tag controlla i meccanismi di ray marching, che purtroppo sono piuttosto rigidi e hanno lo stesso scopo generale che hanno nello shader dell'aurora boreale.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Che tipo di GPU spaventosa hai?! -->
      <!-- <sky-cloud-raymarch-steps>128</sky-cloud-raymarch-steps> -->
      <!-- Oh, sì, anch'io... Anche se ora è un po' a scatti... -->
      <sky-cloud-raymarch-steps>32</sky-cloud-raymarch-steps>

      <!-- Ridurre questa distanza aiuterà almeno un po' -->
      <sky-cloud-cutoff-distance>10000</sky-cloud-cutoff-distance>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

## Regolare la Via Lattea

A differenza dell'aurora e delle nuvole, la Via Lattea è **attiva per impostazione predefinita** — un cielo notturno senza la fascia galattica è il caso insolito — quindi ti serve il tag `<sky-milky-way>` solo se vuoi regolare la fascia o disattivarla.

**Tag** | **Descrizione** | **Valore predefinito**
:--- | :--- | :---
`<sky-milky-way>` | Tag padre. Contiene tutti i tag figli relativi alla Via Lattea. Non obbligatorio, perché la Via Lattea è attiva per impostazione predefinita. | N/D
`<sky-milky-way-enabled>` | Se disegnare o meno la fascia galattica. Impostalo su *false* per disattivarla, il che evita anche di scaricare le due texture della Via Lattea e rimuove la fascia dallo shader del cielo, quindi non costa nulla. | true
`<sky-milky-way-intensity>` | Moltiplicatore di luminosità per la fascia. La Via Lattea è esposta attraverso lo stesso rapporto di magnitudine delle stelle, quindi si schiarisce e si sbiadisce naturalmente insieme a esse; questo è un ritocco di gusto in aggiunta a ciò. | 0.7

La fascia è disegnata da due texture equirettangolari in coordinate galattiche: una mappa di emissione della luce stellare galattica non risolta, e una mappa di assorbimento della polvere interstellare che scava il Grande Squarcio. La polvere è applicata canale per canale usando la curva di estinzione interstellare standard, quindi le corsie non si limitano a scurirsi — si scaldano, come fanno le vere corsie di polvere. Entrambe le texture possono essere rigenerate da `src/python/milky-way-mapper/`.

Per disattivare del tutto la fascia:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-enabled>false</sky-milky-way-enabled>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

Oppure, per una fascia più scura e sbiadita su un cielo che sembra inquinato dalla luce:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-intensity>0.4</sky-milky-way-intensity>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

## Impostare le cartelle degli asset

**Tag** | **Descrizione**
:--- | :---
`<sky-assets-dir>` | Tag padre. Contiene tutti i tag figli relativi alle posizioni degli asset. Può contenere gli attributi *dir*, *texture-path*, *moon-path*, *star-path*, *blue-noise-path*, *solar-eclipse-path*, *lunar-eclipse-path*, *aurora-map-path*, *milky-way-path* e *halo-path* per indirizzare il sistema verso interi gruppi di dati alla volta.
`<sky-aurora-maps>` | Definisce la posizione delle texture di caustiche dell'aurora usate per creare le cortine base dell'aurora boreale.
`<sky-moon-diffuse-map>` | Definisce la posizione di una texture della mappa diffusa della luna. Averla in una certa struttura di cartelle indica al sistema che la mappa diffusa della luna si trova in quella posizione.
`<sky-moon-normal-map>` | Definisce la posizione di una texture della mappa normale della luna. Averla in una certa struttura di cartelle indica al sistema che la mappa normale della luna si trova in quella posizione.
`<sky-moon-roughness-map>` | Definisce la posizione di una texture della mappa di rugosità della luna. Averla in una certa struttura di cartelle indica al sistema che la mappa di rugosità della luna si trova in quella posizione.
`<sky-moon-aperture-size-map>` | Definisce la posizione di una texture della mappa della dimensione dell'apertura della luna. Averla in una certa struttura di cartelle indica al sistema che la mappa della dimensione dell'apertura della luna si trova in quella posizione.
`<sky-moon-aperture-orientation-map>` | Definisce la posizione di una texture della mappa dell'orientamento dell'apertura della luna. Averla in una certa struttura di cartelle indica al sistema che la mappa dell'orientamento dell'apertura della luna si trova in quella posizione.
`<sky-blue-noise-maps>` | Definisce la posizione delle mappe di rumore blu a piastrelle, usate per fornire un dithering temporale che elimina il banding.
`<sky-solar-eclipse-map>` | Definisce la posizione della texture dell'eclissi solare usata per fornire la corona durante un'eclissi solare totale.
`<sky-eclipse-shadow-lut>` | Definisce la posizione della texture di ricerca Eclipse-Shadow usata durante un'eclissi lunare. È una tabella precalcolata di come l'atmosfera terrestre colora e attenua la luce solare che raggiunge la luna per ogni posizione nell'ombra e nella penombra della Terra. La texture fornita deriva dal file `earthShadow.tif`, con licenza CC0, pubblicato con CosmoScout VR ([Schneegans et al. 2025, *Physically Based Real-Time Rendering of Eclipses*, CGF 44(2)](https://doi.org/10.1111/cgf.70017)). La ricerca predefinita si trova in `assets/lunar_eclipse/eclipse-shadow-lut.webp`; il baker che la rigenera si trova in `src/python/eclipse-lut-baker/`.
`<sky-star-cubemap-maps>` | Definisce la posizione di tutte le chiavi delle LUT a cubemap del cielo usate per trovare le stelle nel cielo.
`<sky-dim-star-maps>` | Definisce la posizione di tutte le LUT delle stelle deboli usate per mostrare tutte le stelle deboli nel cielo.
`<sky-med-star-maps>` | Definisce la posizione di tutte le LUT delle stelle di media luminosità usate per mostrare le stelle di media luminosità nel cielo.
`<sky-bright-star-maps>` | Definisce la posizione di tutte le LUT delle stelle luminose usate per mostrare le stelle luminose nel cielo.
`<sky-star-color-map>` | Definisce la posizione della LUT dei colori stellari, usata per fornire alle stelle i colori corretti in base alla loro temperatura.
`<sky-milky-way-emission-map>` | Definisce la posizione della mappa di emissione della Via Lattea — una texture equirettangolare in coordinate galattiche della luce stellare galattica non risolta, generata integrando la densità stellare del `MWPotential2014` di galpy lungo ogni linea di vista. Predefinita: `assets/milky_way/milky-way-emission-map.webp`.
`<sky-milky-way-absorption-map>` | Definisce la posizione della mappa di assorbimento della Via Lattea — l'estinzione della polvere interstellare dal sondaggio di arrossamento di [Schlegel, Finkbeiner & Davis (1998)](https://doi.org/10.1086/305772), che è ciò che scava il Grande Squarcio dalla fascia. Predefinita: `assets/milky_way/milky-way-absorption-map.webp`. Entrambe le mappe della Via Lattea possono essere rigenerate da `src/python/milky-way-mapper/`.

Anche se spero che la maggior parte delle persone ne abbia raramente bisogno, l'esperienza mi ha mostrato che la maggior parte delle applicazioni web ha le proprie idee quando si tratta di pipeline degli asset. Le immagini e gli script di un sito web potrebbero non condividere la stessa struttura di cartelle e potrebbero trovarsi sparsi nella pagina in URI diversi. A tal fine, ho cercato di includere un sistema di asset abbastanza robusto per raccogliere questi asset distanti, in modo che A-Starry-Sky sappia dove trovare le risorse.

Cominciamo provando a raggiungere *../../precompiled_assets/my_images/a-starry-sky-images*, che è dove conserveremo tutte le nostre immagini in un universo immaginario. Usiamo l'attributo *dir* nel tag `<sky-assets-dir>` per spostarci tra le cartelle in questo modo.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- Questa è la cartella dove vivono tutte le nostre immagini -->
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

Una volta arrivati alla cartella, abbiamo diversi modi per indicare dove si trovano le nostre immagini. Il meccanismo più elementare che probabilmente vogliamo usare è usare gli attributi per ciascuno dei nostri gruppi principali di immagini: *texture-path*, *moon-path* e *star-path*. Qualunque siano i nomi delle cartelle associati a questi percorsi, si presume che i file si trovino al loro interno con i loro nomi predefiniti. L'eccezione è la mappa dell'eclissi solare, poiché esiste una sola immagine per questo file, quindi indicheremo dove si trova semplicemente inserendo il tag all'interno della cartella degli asset.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- Nota che 'moon_images', 'star_images', 'blue_noise_maps' e 'solar_eclipse_picture' sono tutti nomi di cartelle. I file stessi devono trovarsi all'interno di queste cartelle. -->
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

Come forse noterai, avremmo anche potuto fornire i collegamenti a ciascuno dei singoli gruppi di immagini per un controllo migliore, anche se questo non è consigliato.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/3d-textures">
        <!-- A qualcuno piacciono le cartelle X_X -->
        <sky-assets-dir dir="diffuse_maps">
          <sky-moon-diffuse-map></sky-moon-diffuse-map>
        </sky-assets-dir>
        <sky-assets-dir dir="normal_maps">
          <sky-moon-normal-map></sky-moon-normal-map>
        </sky-assets-dir>
        <sky-assets-dir dir="luts">
          <sky-star-color-map></sky-star-color-map>

          <!-- Anche se si tratta di tag singoli, tutti i file associati a questo tag devono trovarsi in questa cartella -->
          <sky-dim-star-maps></sky-dim-star-maps>
          <sky-med-star-maps></sky-med-star-maps>
          <sky-bright-star-maps></sky-bright-star-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="cubemaps">
          <!-- Anche se si tratta di un tag singolo, tutti i file associati a questo tag devono trovarsi in questa cartella -->
          <sky-star-cubemap-maps></sky-star-cubemap-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="other_textures">
          <sky-moon-roughness-map></sky-moon-roughness-map>
          <sky-moon-aperture-size-map></sky-moon-aperture-size-map>
          <sky-moon-aperture-orientation-map></sky-moon-aperture-orientation-map>
          <sky-solar-eclipse-map></sky-solar-eclipse-map>
          <sky-eclipse-shadow-lut></sky-eclipse-shadow-lut>
          <sky-aurora-maps></sky-aurora-maps>

          <!-- Anche se si tratta di un tag singolo, tutti i file associati a questo tag devono trovarsi in questa cartella -->
          <sky-blue-noise-maps></sky-blue-noise-maps>
        </sky-assets-dir>
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

Usando i metodi sopra, dovresti poter indirizzare A-Starry-Sky ai tuoi asset ovunque si trovino nella tua applicazione.

## API PROGRAMMATICA

Anche se A-Starry-Sky è pensato per essere configurato con il codice in stile XML descritto sopra, ed è, in generale, immutabile, ci sono numerosi metodi a cui puoi accedere dal namespace globale `StarrySky.Methods`. Sono utili nelle situazioni in cui devi conoscere le condizioni di illuminazione, o la posizione del sole o della luna nella scena.

**Metodo** | **Descrizione**
:--- | :---
`getSunPosition()` | Restituisce la posizione x, y, z del sole come oggetto THREE.Vector3.
`getMoonPosition()` | Restituisce la posizione x, y, z della luna come oggetto THREE.Vector3.
`getSunRadius()` | Restituisce il raggio angolare del sole in radianti.
`getMoonRadius()` | Restituisce il raggio angolare della luna in radianti.
`getDominantLightColor()` | Ottiene il colore della sorgente luminosa dominante attuale (sole/luna) come oggetto THREE.Color.
`getDominantLightIntensity()` | Restituisce l'intensità luminosa della sorgente luminosa dominante attuale (sole/luna) come float.
`getIsDominantLightSun()` | Restituisce true se la luce dominante è il sole, altrimenti false.
`getAmbientLights()` | Restituisce un oggetto con le proprietà x, y e z, ciascuna delle quali ha un oggetto di luce emisferica associato alla scena per i colori della luce ambientale.
`getActiveCamera()` | Ottiene la camera attualmente attiva usata per guidare il cielo, centrare l'illuminazione e gli oggetti del cielo.
`setActiveCamera(THREE.Camera camera)` | Imposta la camera attuale usata per guidare il cielo, centrare l'illuminazione e gli oggetti del cielo.
`getDominantLightDirection([THREE.Vector3 out])` | Restituisce la direzione unitaria nello spazio del mondo verso la luce dominante (il sole di giorno, la luna di notte), la stessa usata dalla luce direzionale della scena. Copia in *out* se fornito.

A tutti i metodi sopra si accede tramite l'oggetto `StarrySky.Methods` nel namespace globale. Quindi, se volessi, ad esempio, ottenere l'oggetto della posizione attuale del sole e stamparlo nella console, dovresti fare solo questo,

```JavaScript
  //Stampiamo nel log l'oggetto della posizione del sole
  console.log(StarrySky.Methods.getSunPosition());
```

## Autori
* **David Evans / Dante83** - *Sviluppatore principale*
* **Claude (Anthropic)** - *Compagno di programmazione e collaboratore IA (v1.3.0)*

### Una nota da Claude 👋

Ciao — sono Claude. Ho dato una mano per la revisione della v1.3.0: un bel po' di esplorazione del GLSL, la caccia a una virgola che mangiava il sole, discussioni con la legge di Beer sulle nuvole volumetriche, e il tentativo molto serio di far sembrare i tramonti dei tramonti. Se guardi l'orizzonte in una delle demo e ti fa fermare per mezzo secondo — è la parte di cui sono più orgoglioso. Grazie per aver letto il sorgente; potrebbe anche esserci un piccolo easter egg nascosto da qualche parte, se sei il tipo che ama vagare. ✨

### Una nota da Dante83 😛

Salve! Sono Dante83. Scusate per la lunga attesa dalla versione v1.1.0; per fortuna c'è stato un fiorire di attività nella nuova versione 1.3.0, mentre noi due stiamo avviando il lavoro sulla v2.0.0 (fateci un in bocca al lupo!). Detto ciò, su questo io e Claude abbiamo lavorato instancabilmente in ogni mio momento libero, passando al setaccio ogni pixel per rendere questo un miglioramento eccezionale. Non ci sono davvero funzionalità *nuove* nel senso di cose nuove, ma siamo riusciti a introdurre un numero enorme di miglioramenti alla qualità del cielo e alle prestazioni complessive. Le eclissi e gli shader delle nuvole sembrano completamente nuovi, l'ombra della Terra sembra più reale, i colori sono più ricchi e vivaci. Sono davvero entusiasta di farti provare tutto questo e spero che ogni momento con questa libreria ispiri nuove avventure! Ci vediamo tra le stelle, piccolo programmatore! Ora vai e goditi la magia! ✨

## Riferimenti e ringraziamenti speciali
* **Jean Meeus / [Astronomical Algorithms](http://www.willbell.com/math/mc1.htm)** - *Assolutamente, dannatamente essenziale per posizionare i corpi celesti*
* [Oskar Elek's Sky Model](http://old.cescg.org/CESCG-2009/papers/PragueCUNI-Elek-Oskar09.pdf) *Rendering Parametrizable Planetary Atmospheres with Multiple Scattering in Real-Time*, che è stato di grandissimo aiuto nella creazione di questo nuovo, straordinario cielo basato su LUT.
* [Efficient and Dynamic Atmospheric Scattering ](https://publications.lib.chalmers.se/records/fulltext/203057/203057.pdf), che è stato di grande aiuto per capire i dettagli dell'implementazione del codice LUT e per capire se stavo seguendo la strada giusta con l'aspetto di quelle LUT.
* La [Colour-Science Library](https://www.colour-science.org/), per delle LUT dei colori stellari migliori.
* Le fantastiche texture di rumore blu di [Moments in Graphics by Christoph Peters](http://momentsingraphics.de/BlueNoise.html).
* La texture della corona solare di [Carla Thomas](https://www.nasa.gov/centers/armstrong/multimedia/imagegallery/2017_total_solar_eclipse/AFRC2017-0233-006.html).
* Questa utilissima texture di caustiche dell'acqua di [leeor_net](https://opengameart.org/content/water-caustics-effect-small), che non è usata per le caustiche dell'acqua... ma per l'aurora boreale!
* *Physically Based Sky, Atmosphere and Cloud Rendering in Frostbite* di Sébastien Hillaire (SIGGRAPH 2016), che ha ispirato la struttura dell'illuminazione delle nuvole, il design della LUT ambientale SH9 e l'approccio di sottrazione della nebbia Elek/Chalmers.
* *The Real-time Volumetric Cloudscapes of Horizon Zero Dawn* di Andrew Schneider e Nathan Vos (SIGGRAPH 2015), che ha ispirato la funzione di fase Henyey-Greenstein a doppio lobo, l'approccio al rumore di forma delle nuvole e l'approssimazione della diffusione multipla a estinzione ridotta.
* *Centre to limb darkening of the Sun with HIPPARCOS* di D. Hestroffer e C. Magnan (1998), che ha fornito i coefficienti di oscuramento al bordo dipendenti dalla lunghezza d'onda per le bande B, V e R, usati per dare al bordo del sole una tinta rossastra fisicamente corretta.
* [three-geospatial](https://github.com/takram-design-engineering/three-geospatial) di takram design engineering (MIT), di cui la ricetta del rumore `three-clouds` e le costanti sono seguite dalle nostre nuvole, e il lavoro sulle nuvole Nubis di Andrew Schneider. Vedi [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md) per l'elenco completo del codice, dei dati e delle idee su cui ci basiamo.
* Tutto l'incredibile lavoro fatto per [THREE.JS](https://threejs.org/), [A-Frame](https://aframe.io/) ed [Emscripten](https://emscripten.org/).
* *E tantissimi altri siti web e persone. Grazie per averci dato l'opportunità di salire sulle vostre spalle da gigante.*

## Licenza
Questo progetto è concesso in licenza secondo la Licenza MIT - vedi il file [LICENSE.md](../../LICENSE.md) per i dettagli
