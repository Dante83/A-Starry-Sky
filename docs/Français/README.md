[🇬🇧 English](../../README.md) · [🌍 Français ▾](../README.md)

# A-Starry-Sky

A-Starry-Sky est un dôme céleste pour le [framework Web A-Frame](https://aframe.io/). Il vise à fournir un composant simple, prêt à l'emploi, que vous pouvez utiliser pour créer de beaux cycles jour-nuit dans vos créations.

> **Attention : nécessite un GPU puissant — ne pas ouvrir sur un téléphone mobile.**

**Configuration GPU requise :** votre navigateur doit signaler au moins 32 unités de texture (`MAX_TEXTURE_IMAGE_UNITS`). WebGL2 n'en garantit que 16, et sur un appareil à 16 unités, certaines parties de la scène ne s'afficheront pas. Vous pouvez vérifier la vôtre sur [webglreport.com](https://webglreport.com/?v=2), sous « Max Texture Image Units ».

**[Démo en direct](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=today)** — Le ciel en temps réel à la date du jour, au-dessus du désert.

| Exemple | Description |
|:---|:---|
| [Éclipse solaire](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=eclipse) | Éclipse solaire totale avec couronne |
| [Éclipse lunaire](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=lunar-eclipse) | L'ombre de la Terre sur la Lune |
| [Étoile de Noël (1226 apr. J.-C.)](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=christmas-star) | Grande conjonction de Jupiter et Saturne |
| [Mars](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars) | Atmosphère martienne personnalisée |
| [Atmosphère personnalisée](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mie-rayleigh) | Valeurs de diffusion de Mie/Rayleigh différentes |
| [Haute altitude](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude) | Ciel à partir de 20 km d'altitude |
| [Aurore boréale](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora) | ⚠️ Gourmand en GPU |
| [Nuages légers](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-light) | ⚠️ Gourmand en GPU |
| [Nuages moyens](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-medium) | ⚠️ Gourmand en GPU |
| [Nuages épais](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-heavy) | ⚠️ Gourmand en GPU |
| [Layered Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=layered-clouds) | Des cumulus sous une couche moyenne d'altocumulus · ⚠️ Gourmand en GPU |
| [Mackerel Sky](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mackerel-sky) | Une nappe d'altocumulus ondulée dans la lumière de fin d'après-midi · ⚠️ Gourmand en GPU |
| [Overcast](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=overcast) | Des stratus bas sous une épaisse couche d'altostratus · ⚠️ Gourmand en GPU |
| [Building Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=storm) | Des nuages qui bourgeonnent jusqu'à l'orage · ⚠️ Gourmand en GPU |
| [Sunset Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sunset-clouds) | Le soleil couchant éclaire deux couches de nuages par en dessous · ⚠️ Gourmand en GPU |
| [Sundogs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sundogs) | Parhélies et cercle parhélique autour d'un soleil matinal bas |
| [22° Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-22) | Le classique halo de 22° autour du soleil |
| [Tangent Arcs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-arcs) | L'arc tangent supérieur et le halo circonscrit |
| [Full Halo Display](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-mixed) | Halo, parhélies et arcs à la fois |
| [Moon Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=moon-halo) | Un halo de 22° autour de la lune |
| [Milky Way](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=milky-way) | Une nuit de nouvelle lune sous la Voie lactée |
| [Great Aurora Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora-storm) | Un orage géomagnétique Kp 9 au-dessus de Fairbanks, en Alaska · ⚠️ Gourmand en GPU |

> **Mieux ensemble :** A-Starry-Sky 1.3.0 est publié en même temps que **a-water** et **a-faraway-land**, et quelques fonctionnalités sont conçues pour eux. Leurs ombres, reflets et lumière du ciel se nourrissent du ciel lorsque les trois sont présents sur la page. Tout ce qui concerne le ciel fonctionne seul, mais les **ombres des nuages sur le sol et la mer, les reflets des nuages, la lumière du ciel teintée par les nuages et l'éclairage mondial du ciel** (voir [Éclairer le monde sous le ciel](#éclairer-le-monde-sous-le-ciel)) ne donnent leur plein effet que si votre terrain et votre eau proviennent de ces deux projets. Les matériaux éclairés de three.js ordinaires et les primitives A-Frame reçoivent aussi les ombres des nuages, mais seuls a-water et a-faraway-land lisent les reflets des nuages, et le reste.

## Prérequis

Ceci est conçu pour le [framework Web A-Frame](https://aframe.io/) version 1.8.0 ou supérieure. Il nécessite également un navigateur Web compatible WebXR.

`https://aframe.io/releases/1.8.0/aframe.min.js`

## Installation

Copiez *a-starry-sky.v1.3.1.min.js* ainsi que les dossiers *assets* et *wasm* dans votre projet. Ajoutez les scripts suivants à votre HTML — notez que `starry-sky-web-worker.js` **n'est pas** inclus ici ; il est référencé directement sur la balise `<a-starry-sky>` à la place.

Compilation depuis les sources : la version se trouve dans `src/python/version.txt` (simplement `1.3.0`). Modifiez-le puis exécutez `python3 src/python/make-combined.py`. Cela génère les fichiers versionnés `.js`/`.min.js`, écrase les copies stables `.master.js`/`.master.min.js`, et supprime les fichiers de la version précédente dans `dist/`.

```html
<script src="https://aframe.io/releases/1.8.0/aframe.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/a-starry-sky.v1.3.1.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/wasm/interpolation-engine.js"></script>
```

Une fois ces références en place, ajoutez le composant `<a-starry-sky>` dans votre balise `<a-scene>` d'A-Frame, avec une référence à l'URL de votre worker web d'état du ciel, comme ceci.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js"></a-starry-sky>
</a-scene>
```

Ce code minimal vous fournira un ciel qui se déplace en temps réel à la latitude et à la longitude de San Francisco, en Californie. Cependant, nous pouvons faire bien plus que cela. A-Starry-Sky est livré avec une foule de balises HTML personnalisées pour vous aider à personnaliser
votre état du ciel.

**NOTE : Cette boîte céleste est immuable. Cela signifie que les réglages avec lesquels vous démarrez resteront constants sur une page donnée. Malheureusement, pour l'instant, il est tout simplement trop difficile de rendre le code modifiable.**

## Définir le lieu

**Balise** | **Description** | **Valeur par défaut**
:--- | :--- | :---
`<sky-location>` | Balise parente. Contient les balises enfants de latitude et de longitude du ciel. | N/A
`<sky-latitude>` | Définit la latitude du lieu. Au nord de l'équateur, la valeur est **positive**. | 38
`<sky-longitude>` | Définit la longitude du lieu. À l'ouest du [méridien de Greenwich](https://en.wikipedia.org/wiki/Prime_meridian), la valeur est **négative**. | -122

Vous pouvez placer votre ciel à n'importe quelle latitude et longitude sur la planète Terre. Les lieux sont utiles pour donner à vos joueurs un sentiment des saisons, en modifiant les trajectoires du soleil ou de la lune. La latitude détermine aussi les étoiles visibles dans votre ciel nocturne. La latitude et la longitude sont également essentielles pour les événements dépendant du temps, comme les éclipses solaires et lunaires. C'est particulièrement vrai pour les éclipses solaires si vous souhaitez vivre une éclipse solaire totale. Cela dit, choisir le lieu est plus facile que de décider où aller. Il suffit de prendre le lieu voulu sur [Google Earth](https://earth.google.com/web/) ou une autre source cartographique, et d'entrer les valeurs dans leurs balises respectives, comme ceci,

Allons à New York !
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

Ok, mais qu'en est-il de Perth, en Australie ?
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

Notez que les longitudes à l'ouest du [méridien de Greenwich](https://en.wikipedia.org/wiki/Prime_meridian) sont négatives (par exemple New York, Buenos Aires).

## Définir l'heure

**Balise** | **Description** | **Valeur par défaut**
:--- | :--- | :---
`<sky-time>` | Balise parente. Contient toutes les balises enfants liées à la date ou à l'heure. | N/A
`<sky-date>` | La date-heure locale au format **ANNÉE-MOIS-JOUR HEURE:MINUTE:SECONDE**/*2021-03-21 13:45:51*. Les heures suivent un système de 0 à 23. 0 correspond à 0 h et 23 à 23 h. | Date actuelle
`<sky-speed>` | Le multiplicateur de temps utilisé pour accélérer ou ralentir les calculs astronomiques. | 1.0
`<sky-utc-offset>` | Le décalage UTC pour ce lieu. Les valeurs négatives sont à l'ouest du [méridien de Greenwich](https://en.wikipedia.org/wiki/Prime_meridian), contrairement aux valeurs de longitude. **Notez que l'heure UTC ne suit pas l'heure d'été** | `round(longitude / 15)`

Réglez `<sky-date>` sur l'**heure locale** de votre lieu choisi, puis réglez `<sky-utc-offset>` pour correspondre à ce fuseau horaire. Par exemple, New York est en UTC-4 (été) ou UTC-5 (hiver) — l'heure d'été n'est pas appliquée automatiquement.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <!-- Paramètres de lieu précédents -->
    <sky-location>
      <sky-latitude>40.7</sky-latitude>
      <sky-longitude>-74.0</sky-longitude>
    </sky-location>

    <!-- Vous pouvez régler le décalage UTC comme ceci ! -->
    <sky-time>
      <sky-utc-offset>-4</sky-utc-offset>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

Remarquez que vous ajoutez encore une fois la balise parente `<sky-time>` qui contient toutes les balises enfants pertinentes pour nos réglages de temps.

Cela dit, vous n'êtes pas obligé de vous en tenir à l'heure de la machine locale. Pourquoi ne pas faire quelque chose d'un peu plus intéressant, comme voyager dans le temps ! J'ai entendu dire qu'il y aurait une [éclipse solaire](https://eclipse.gsfc.nasa.gov/SEgoogle/SEgoogle2001/SE2024Apr08Tgoogle.html) passionnante le [8 avril 2024 à 13 h 27 (13:27 au format 24 heures) à Del Rio, au Texas](https://nationaleclipse.com/cities_total.html). Allons la voir !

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

Vous avez manqué l'[étoile de Noël](https://www.nasa.gov/feature/the-great-conjunction-of-jupiter-and-saturn) ? Non, non. Pas celle-là. Celle de l'année 1226 apr. J.-C. Eh bien, c'est une bonne chose que nous ayons une machine à voyager dans le temps, et qu'A-Starry-Sky prenne désormais en charge les planètes :D.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <sky-date>1226-12-26 21:00:00</sky-date>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

Ce voyage dans le temps est amusant, mais vous pourriez aussi être intéressé par la modification de la *vitesse* du temps. Les cycles jour-nuit vont souvent plus vite dans le monde du jeu que dans la réalité, ou vous pourriez souhaiter arrêter le temps de façon permanente pour capturer un moment précis à des fins d'éclairage. Pour cela, ajoutez la balise `<sky-speed>`.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <!-- Il y aura désormais huit jours dans le monde du jeu pour chaque jour réel. -->
      <sky-speed>8</sky-speed>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

Bien sûr, si vous faites cela dans un monde persistant, pensez à prendre en compte l'écoulement accéléré du temps lorsque vous créez votre HTML. La mise en place d'un HTML dynamique pour votre ciel vous revient toutefois.

## Modifier les réglages atmosphériques

**Balise** | **Description** | **Valeur par défaut**
:--- | :--- | :---
`<sky-atmospheric-parameters>` | Balise parente. Contient toutes les balises enfants liées aux réglages atmosphériques. | N/A
`<sky-camera-height>` | La hauteur de la caméra au-dessus de la Terre. | 0.0km
`<sky-mie-directional-g>` | Décrit la proportion de lumière diffusée vers l'avant par la diffusion de Mie, qui est le halo blanchâtre visible autour du soleil, causé par les grosses particules de l'atmosphère. Plus le G directionnel de Mie est élevé, plus l'atmosphère paraît poussiéreuse. | 0.8
`<sky-sun-intensity>` | L'intensité du soleil dans le shader atmosphérique. | 1367.0
`<sky-moon-intensity>` | L'intensité de la lune dans le shader atmosphérique. | 29.0
`<sky-mie-beta>` | Dépendance de la diffusion de la lumière par la couleur pour la diffusion de Mie, principalement responsable de la « lueur » près du soleil. La diffusion est assez uniforme à toutes les fréquences. | rgb(4.44E-3, 4.44E-3, 4.44E-3)
`<sky-rayleigh-beta>` | Dépendance de la diffusion de la lumière par la couleur pour la diffusion de Rayleigh, principalement responsable de la diffusion bleue dans le ciel. Remarquez que le canal bleu présente la plus forte diffusion par défaut. | rgb(5.8e-3, 1.35e-2, 3.31e-2)
`<sky-ozone-beta>` | Dépendance de la diffusion de la lumière par la couleur pour la couche d'ozone, essentielle pour les bleus profonds autour du coucher du soleil. | rgb(413.470734338, 413.470734338, 2.1112886E-13)
`<sky-atmosphere-height>` | La hauteur limite au-delà de laquelle l'atmosphère « se termine ». | 80.0 km
`<sky-radius-of-earth>` | Le rayon de la planète ou de la Terre. | 6366.7 km
`<sky-rayleigh-scale-height>` | La hauteur d'échelle de décroissance pour la diffusion de Rayleigh, en supposant une décroissance exponentielle. La diffusion de Rayleigh provient des gaz atmosphériques et possède donc une hauteur d'échelle bien plus grande. | 8.4
`<sky-mie-scale-height>` | La hauteur d'échelle de décroissance pour la diffusion de Mie, en supposant une décroissance exponentielle. La diffusion de Mie provient de particules plus grosses ; elle tend donc à décroître plus vite, d'où un facteur de hauteur caractéristique plus petit. | 1.25
`<sky-ozone-percent-of-rayleigh>` | Le pourcentage d'ozone présent actuellement dans le ciel, utilisé pour régler le retour d'ozone au coucher du soleil. | 6E-7
`<sky-moon-angular-diameter>` | Le diamètre angulaire de la lune tel qu'il apparaît dans le ciel.  | 3.15 degrés
`<sky-sun-angular-diameter>` | Le diamètre angulaire du soleil tel qu'il apparaît dans le ciel. | 3.38 degrés
`<sky-number-of-atmospheric-lut-ray-steps>` | Le nombre de pas jusqu'au bord du ciel que le traceur de rayons effectue lors de la collecte de lumière pour les LUT atmosphériques. | 60 pas
`<sky-number-of-atmospheric-lut-gathering-steps>` | Le nombre de pas angulaires effectués à chaque point le long du rayon pour la diffusion d'ordre k. | 32 pas
`<sky-number-of-scattering-orders>` | Le nombre de passes de diffusion d'ordre supérieur (k) à intégrer dans la LUT d'inscattering. Des valeurs plus élevées améliorent la qualité au prix d'un temps de cuisson de la LUT plus long. | 4
`<sky-parameters-color-red>` | La composante rouge utilisée dans les balises `<sky-rayleigh-beta>`, `<sky-mie-beta>` et `<sky-ozone-beta>`. | N/A
`<sky-parameters-color-green>` | La composante verte utilisée dans les balises `<sky-rayleigh-beta>`, `<sky-mie-beta>` et `<sky-ozone-beta>`. | N/A
`<sky-parameters-color-blue>` | La composante bleue utilisée dans les balises `<sky-rayleigh-beta>`, `<sky-mie-beta>` et `<sky-ozone-beta>`. | N/A

Les paramètres atmosphériques possèdent l'une des API les plus étendues de toute la base de code. Bien que ces valeurs puissent servir à créer des ciels personnalisés pour le développeur expérimenté, la plupart des utilisateurs préféreront s'en tenir aux valeurs par défaut. Quelques valeurs sont toutefois particulièrement utiles et assez faciles à comprendre.

L'un des éléments que vous voudrez le plus probablement modifier est la taille du soleil et de la lune. Dans la vie réelle, le soleil a un diamètre angulaire de 0,53 degré et la lune de 0,50 degré. Utiliser ces valeurs dans le simulateur représentera mieux la réalité, mais elles tendent à être trop petites dans la plupart des simulations, surtout sur des appareils non VR comme les écrans d'ordinateur. Pour modifier ces valeurs à la hausse ou à la baisse, il suffit de changer les valeurs dans les balises correspondantes.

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

Vous pourriez aussi souhaiter modifier votre altitude de départ au-dessus de la planète. Cela se règle facilement avec la balise `<sky-camera-height>`, même si le ciel s'adaptera aussi dynamiquement à votre hauteur lorsque vous déplacerez la caméra plus haut ou plus bas. Cela définit la hauteur initiale de la scène, en kilomètres, la hauteur maximale étant *80 km* et la minimale *0 km*.

[Exemple haute altitude](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- Montons un peu plus haut. L'air est plus fin ici-haut. -->
      <sky-camera-height>20.0</sky-camera-height>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

Vous pourriez également souhaiter modifier la composition de votre atmosphère. Cet élément vous donne accès à divers mécanismes permettant de contrôler vos ciels pour qu'ils ressemblent à ce que vous voulez. Par exemple, si vous préférez les valeurs de Rayleigh présentées dans [The Mathematics of Rayleigh Scattering](https://www.alanzucconi.com/2017/10/10/atmospheric-scattering-3/) plutôt que nos valeurs natives (5.8e-3, 1.35e-2, 3.31e-2) -> (5.19E-3, 1.21E-2, 2.96E-2), et que vous souhaitiez utiliser un bêta de 4.44E-3 -> 2E-3, vous pouvez facilement les remplacer dans le code.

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

Ce n'est pas très excitant, cependant. Essayons quelque chose d'un peu plus fou. Suivons les travaux de [Physically Based Rendering of the Martian Atmosphere](https://elib.dlr.de/86477/1/Collienne_GI_VRAR_2013.pdf) et allons sur Mars ! Ici, on échange l'usage de Rayleigh et de Mie, il faut donc probablement aussi échanger leurs hauteurs caractéristiques. La majeure partie de la diffusion sur Mars provient de la diffusion de Mie par de grosses particules, dans une atmosphère très fine. Par conséquent, on peut pratiquement désactiver Mie (Rayleigh) et échanger aussi leurs hauteurs caractéristiques. Il faut aussi modifier le rayon de la planète et l'on peut souhaiter remplacer la hauteur atmosphérique par de meilleures valeurs pour le traceur de rayons.

[Exemple Mars](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- Remarquez que Mars diffuse davantage la lumière rouge -->
      <sky-rayleigh-beta>
        <sky-parameters-color-red>50E-3</sky-parameters-color-red>
        <sky-parameters-color-green>34E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>14E-3</sky-parameters-color-blue>
      </sky-rayleigh-beta>
      <sky-rayleigh-scale-height>11.0</sky-rayleigh-scale-height>

      <!-- Quelques modifications de Mie y contribuent aussi -->
      <sky-mie-directional-g>0.9</sky-mie-directional-g>
      <sky-mie-beta>
        <sky-parameters-color-red>1.8E-3</sky-parameters-color-red>
        <sky-parameters-color-green>1.8E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>1.8E-3</sky-parameters-color-blue>
      </sky-mie-beta>
      <sky-mie-scale-height>2.0</sky-mie-scale-height>

      <!-- Pensez à désactiver l'ozone -->
      <sky-ozone-percent-of-rayleigh>0.0</sky-ozone-percent-of-rayleigh>

      <!-- Enfin, dans notre cas, Mars... -->
      <sky-radius-of-earth>3389.5</sky-radius-of-earth>
      <sky-atmosphere-height>80.0</sky-atmosphere-height>

      <!-- Le soleil est plus petit et la lune, on peut la supprimer complètement -->
      <sky-sun-angular-diameter>0.35</sky-sun-angular-diameter>
      <sky-moon-angular-diameter>0.0</sky-moon-angular-diameter>
      <sky-sun-intensity>590.0</sky-sun-intensity>
      <sky-moon-intensity>0.0</sky-moon-intensity>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

Vous pouvez aussi régler le nombre de pas de la LUT du traceur de rayons, bien que les valeurs par défaut soient déjà presque optimales et que les changements soient rarement perceptibles.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- Plus bas pour les performances, plus haut pour la précision (les valeurs par défaut, 60 et 32, conviennent à la plupart des cas) -->
      <sky-number-of-atmospheric-lut-ray-steps>60</sky-number-of-atmospheric-lut-ray-steps>
      <sky-number-of-atmospheric-lut-gathering-steps>32</sky-number-of-atmospheric-lut-gathering-steps>
      <sky-number-of-scattering-orders>4</sky-number-of-scattering-orders>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

## Modifier les valeurs par défaut de l'éclairage

**Balise** | **Description** | **Valeur par défaut**
:--- | :--- | :---
`<sky-lighting>` | Balise parente. Contient toutes les balises enfants liées à l'éclairage de la scène. | N/A
`<sky-sun-intensity>` | Multiplicateur d'intensité pour la lumière solaire ; permet d'éclaircir ou d'assombrir l'intensité de l'éclairage directionnel solaire. | 1.0
`<sky-moon-intensity>` | Multiplicateur d'intensité pour la lumière lunaire ; permet d'éclaircir ou d'assombrir l'intensité de l'éclairage directionnel lunaire. | 1.0
`<sky-ambient-intensity>` | Multiplicateur d'intensité pour l'éclairage ambiant ; permet d'éclaircir ou d'assombrir l'intensité du système d'éclairage ambiant. | 1.0
`<sky-minimum-ambient-lighting>` | La quantité minimale de lumière ambiante dans le système. | 0.01
`<sky-maximum-ambient-lighting>` | La quantité maximale de lumière ambiante dans le système. | INF
`<sky-atmospheric-perspective-type>` | Peut être défini sur *normal*, *advanced* ou *none*. Requis pour le brouillard de scène. *normal* utilise le modèle de brouillard exponentiel d'origine ; *advanced* utilise un modèle basé sur Preetham pour une meilleure variation des couleurs à l'horizon, au prix d'une charge GPU plus élevée. | normal
`<sky-atmospheric-perspective-density>` | Uniquement pour le brouillard *normal*. Contrôle le paramètre de densité du brouillard exponentiel de scène. La couleur est définie automatiquement à partir de l'éclairage de la scène. Ignoré si le type de brouillard de scène est *advanced* | 0.007
`<sky-atmospheric-perspective-distance-multiplier>` | Uniquement pour le brouillard *advanced*. Multiplie la distance jusqu'au brouillard pour le modèle de brouillard avancé. | 2.0
`<sky-ground-color>` | Balise parente. Contient les balises `<sky-ground-color-{color-channel}>` qui décrivent la couleur de base du sol pour l'éclairage réfléchi par la surface. | N/A
`<sky-ground-color-red>` | Sert à décrire les modifications du canal de couleur **rouge** des balises `<sky-ground-color>`. | 66
`<sky-ground-color-green>` | Sert à décrire les modifications du canal de couleur **vert** des balises `<sky-ground-color>`. | 44
`<sky-ground-color-blue>` | Sert à décrire les modifications du canal de couleur **bleu** des balises `<sky-ground-color>`. | 2
`<sky-shadow-camera-resolution>` | La résolution, en pixels, de la caméra d'éclairage direct utilisée pour produire les ombres. Des valeurs plus élevées donnent des ombres de meilleure qualité, au prix d'un coût accru dans le code. | 2048
`<sky-shadow-camera-size>` | La taille de la zone de la caméra utilisée pour projeter les ombres. Des tailles plus grandes couvrent une zone plus étendue en ombres, mais provoquent aussi des problèmes de crénelage, car chaque pixel de la caméra est réparti sur une zone plus large. | 32.0
`<sky-sun-bloom>` | Balise parente, contient toutes les propriétés de la passe de rendu du halo (bloom) du soleil. | N/A
`<sky-moon-bloom>` | Balise parente, contient toutes les propriétés de la passe de rendu du halo (bloom) de la lune. | N/A
`<sky-bloom-enabled>` | Active (true) ou désactive (false) le halo (bloom) sur cet objet céleste. | true
`<sky-bloom-exposure>` | Modifie le paramètre d'exposition du filtre de halo — la quantité par laquelle multiplier la lumière renvoyée à la caméra. | 1.0
`<sky-bloom-threshold>` | Modifie le paramètre de seuil du filtre de halo — l'intensité minimale nécessaire pour activer le halo. | {sun: 4.0, moon: 1.5}
`<sky-bloom-strength>` | Modifie le paramètre d'intensité du filtre de halo — l'importance du « halo » pour les pixels sélectionnés. | {sun: 0.05, moon: 0.9}
`<sky-bloom-radius>` | Modifie le paramètre de rayon du filtre de halo — la distance sur laquelle le filtre de halo se répand. | {sun: 0.0, moon: 1.4}

Les balises d'éclairage du ciel sont utiles pour contrôler les attributs de l'éclairage direct et indirect de la scène. Dans la version 1.0.0, le ciel a réduit le nombre de lumières directionnelles de 2 (soleil et lune) à 1 (seule la source lumineuse la plus dominante). La lumière directionnelle est toujours centrée sur la caméra de l'utilisateur et crée des ombres autour de cette caméra. Bien que la lumière directionnelle puisse prendre en charge différents types d'ombres, cette bibliothèque n'est pas l'endroit pour contrôler cela. Le type d'ombre se règle plutôt dans la balise `<a-scene>`, comme décrit [ici](https://aframe.io/docs/1.2.0/components/light.html#adding-real-time-shadows). Vous pouvez donc définir la valeur sur l'un des types suivants.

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

Malheureusement, au moment de la rédaction de ce texte, A-Frame ne prend pas encore en charge les variance shadow maps, bien qu'un ticket ouvert existe à ce sujet. De plus, le type d'ombre que vous choisissez pour l'éclairage du soleil et de la lune sera aussi le type d'ombre de toutes les autres lumières de votre scène ; tenez-en compte lorsque vous choisissez vos ombres.

Vous pouvez aussi contrôler la qualité des ombres via la taille et la résolution de la caméra d'ombre. Augmenter la taille couvre davantage de la scène ; augmenter la résolution affine le résultat — mais les deux ont un coût GPU, donc équilibrez-les selon vos besoins. Il est également utile de désactiver les ombres sur les grands maillages d'environnement, car ceux-ci sortent souvent du frustum et produisent un bord d'ombre carré disgracieux.

```html
<a-scene shadow="type: pcfsoft">
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Augmentez la taille pour projeter des ombres plus loin de la caméra -->
      <sky-shadow-camera-size>120</sky-shadow-camera-size>
      <!-- Augmentez la résolution pour garder des ombres nettes à de plus grandes tailles -->
      <sky-shadow-camera-resolution>4096</sky-shadow-camera-resolution>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Une fois que vos ombres sont parfaitement en place dans votre scène, vous voudrez probablement aussi ajuster la couleur de votre « sol ». A-Starry-Sky prend désormais en charge une configuration d'éclairage hémisphérique triple qui utilise une convolution sur les couleurs du ciel, combinée à un modèle de diffusion lumineuse du sol, sur un thread CPU distinct via des web workers. Cependant, la couleur par défaut du sol est marron. Vous pouvez avoir un champ d'herbe ou un océan turquoise. Pour définir la couleur de votre sol, vous pouvez utiliser la balise `<sky-ground-color>` avec ses balises enfants de canaux de couleur du sol. Imaginons que nous souhaitions donner au sol un vert éclatant pour un champ d'herbe luxuriant.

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

Remarquez que les valeurs ci-dessus sont normalisées entre 0 et 255. Ainsi, la combinaison r, g, b 0, 0, 0 est le noir, et 255, 255, 255 est le blanc. La couleur ci-dessus pourrait aussi être un peu trop vive, donnant au sol un aspect « lumineux » au moindre rayon de lumière. Pour atténuer cet effet, il suffit d'assombrir un peu la couleur.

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

Cela dit, si l'un de vos canaux de couleur dépasse 255, il n'existe malheureusement, pour l'instant, aucun moyen de « renforcer la couleur » ou de faire paraître le sol « luminescent dans le noir ». De plus, la couleur du sol est constante en tout point ; si vous avez plusieurs couleurs dans votre scène, il est donc probablement préférable de choisir une couleur située au milieu de toutes les autres.

En plus de la prise en charge de l'éclairage du sol, vous pouvez désormais contrôler directement les intensités de l'éclairage direct et de l'éclairage ambiant. Modifier l'intensité du soleil ou de la lune est simple : il suffit d'utiliser un multiple de la valeur par défaut pour définir à quel point vous souhaitez que cet astre soit plus clair ou plus sombre. Vous pouvez aussi utiliser la même méthode pour amplifier ou atténuer l'intensité ambiante afin d'augmenter ou de diminuer la quantité de lumière ambiante dans la scène.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Rendons le soleil deux fois plus lumineux -->
      <sky-sun-intensity>2.0</sky-sun-intensity>

      <!-- Mais rendons la lune deux fois moins lumineuse -->
      <sky-moon-intensity>0.5</sky-moon-intensity>

      <!-- Mais offrons dix fois plus de lumière ambiante -->
      <sky-ambient-intensity>10.0</sky-ambient-intensity>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Vous pouvez également vouloir contrôler le plancher ou le plafond de l'éclairage ambiant, afin de garantir une quantité minimale de lumière, ou une quantité maximale.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Éclaircissons un peu les choses -->
      <sky-minimum-ambient-lighting>0.5</sky-minimum-ambient-lighting>

      <!-- Mais n'exagérons pas. -->
      <sky-maximum-ambient-lighting>1.0</sky-maximum-ambient-lighting>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

À un moment donné, vous voudrez peut-être modifier les paramètres des effets de halo (bloom) ajoutés au soleil ou à la lune dans le ciel. *a-starry-sky* utilise la [Unreal Bloom Pass](https://threejs.org/examples/webgl_postprocessing_unreal_bloom.html) de THREE.JS. L'intensité de tous les objets célestes est contrôlée séparément par les balises parentes `<sky-sun-bloom>` et `<sky-moon-bloom>` respectivement. Les balises enfants de celles-ci contrôlent les caractéristiques du halo.

Commençons par modifier quelques paramètres

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Atténuons un peu le soleil -->
      <sky-sun-bloom>
        <sky-bloom-strength>0.1</sky-bloom-strength>
        <sky-bloom-radius>0.1</sky-bloom-radius>
      </sky-sun-bloom>

      <!-- Mais augmentons aussi l'intensité de la lune -->
      <sky-moon-bloom>
        <sky-bloom-strength>2.0</sky-bloom-strength>
        <sky-bloom-radius>1.0</sky-bloom-radius>
        <sky-bloom-threshold>0.0</sky-bloom-threshold>
      </sky-moon-bloom>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Mais nous pouvons aussi désactiver complètement le halo, ce qui réduit la charge sur le GPU, un tout petit peu.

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

Le dernier élément de l'éclairage du ciel que vous voudrez probablement modifier est la densité de la perspective atmosphérique. *a-starry-sky* propose deux modèles de brouillard différents selon vos besoins.
Pour les systèmes d'entrée de gamme, il prend en charge la perspective atmosphérique exponentielle de base, qui recueille la lumière sur l'ensemble du ciel dans un web worker, puis l'applique exactement comme un brouillard exponentiel normal. Pour contrôler le paramètre de densité de l'éclairage exponentiel, utilisez la balise `<sky-atmospheric-perspective-density>`. Les valeurs initiales sont fixées haut pour fournir une perspective atmosphérique bien visible, même dans les petites scènes ; vous voudrez peut-être donc réduire la valeur par rapport à sa valeur par défaut de *0.007*. Pensez également à régler le type de perspective actuel sur *normal* dans la balise `<sky-atmospheric-perspective-type>`.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Alors que la valeur par défaut est 0.007, la densité de la perspective atmosphérique est très capricieuse à modifier ; seuls de petits changements sont donc nécessaires. -->
      <sky-atmospheric-perspective-type>normal</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-density>0.003</sky-atmospheric-perspective-density>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Pour les systèmes haut de gamme, en revanche, vous pouvez simuler un shader atmosphérique basé sur Preetham, qui offre plus de variété dans les couleurs de l'horizon, au lieu des couleurs constantes utilisées avec le réglage *normal*. La solution proposée ne correspond pas exactement à l'éclairage du ciel basé sur Elek, utilisé pour le ciel, en raison des limites du shader de brouillard de *Three.js*, mais elle constitue une amélioration notable par rapport à la perspective atmosphérique d'origine. Pour activer le modèle d'éclairage avancé, saisissez simplement la valeur *advanced* dans la balise `<sky-atmospheric-perspective-type>`. Comme pour `<sky-atmospheric-perspective-density>`, vous pouvez multiplier la distance du modèle d'éclairage *advanced* à l'aide de `<sky-atmospheric-perspective-distance-multiplier>`, qui multiplie toutes les distances du modèle basé sur Preetham par la valeur fournie. Les valeurs initiales sont fixées haut pour fournir une perspective atmosphérique bien visible, même dans les petites scènes ; vous voudrez peut-être donc réduire la valeur par rapport à sa valeur par défaut de *2.0*.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Alors que la valeur par défaut est 2.0, le multiplicateur de distance atmosphérique du modèle avancé peut être réduit jusqu'à 1.0 si l'on veut un effet moins spectaculaire. -->
      <sky-atmospheric-perspective-type>advanced</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-distance-multiplier>1.0</sky-atmospheric-perspective-distance-multiplier>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Enfin, vous pouvez désactiver toute perspective atmosphérique en réglant la valeur de la balise `<sky-atmospheric-perspective-type>` sur *none*.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Désactiver la perspective atmosphérique -->
      <sky-atmospheric-perspective-type>none</sky-atmospheric-perspective-type>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

## Éclairer le monde sous le ciel

Le ciel ne se contente pas de surplomber votre scène : il l'éclaire. Les nuages projettent des ombres sur le sol et sur la mer, la lumière ambiante prend la couleur des nuages (grise sous un ciel couvert, et non bleu ciel), et l'aurore donne une lueur verte aux nuits sombres. Tout cela est automatique et ne nécessite aucune balise. Les ombres des nuages sont cuites dans une carte à deux cascades que les matériaux éclairés de three (standard, physical, phong, lambert, toon) lisent sans frais supplémentaires ; les primitives A-Frame et les modèles chargés reçoivent donc les ombres sans aucune aide. Un matériau peut se désinscrire avec `material.userData.starryWorldLighting = false`.

Pour les éléments qui dessinent eux-mêmes le monde, comme **a-water** et **a-faraway-land**, le ciel publie `StarrySky.worldLighting` : des uniforms en direct (à insérer dans un matériau par référence), un fragment GLSL, `THREE.ShaderChunk.starry_world_lighting_pars`, avec `starryCloudDominantShadow(worldPosition)` et `starryCloudySkyRadiance(direction, clearSky)` pour les reflets, ainsi qu'une couleur `cloudSkyTint` à multiplier par tout élément construit à partir d'un modèle de ciel clair. Un événement `starry-sky-world-lighting-ready` est émis sur le document dès que les premières ombres sont cuites. Le coût et le détail de la carte d'ombres sont réglés par `<sky-cloud-shadow-resolution>`.

## Activer l'aurore boréale

*Activer l'aurore ajoute un coût modeste à votre ciel. Comme les nuages, elle est calculée une fois par image dans une carte du ciel, que se partagent le dôme céleste, la lune et les deux yeux en VR.*

**Balise** | **Description** | **Valeur par défaut**
:--- | :--- | :---
`<sky-aurora>` | Balise parente. Requise pour activer l'aurore. Contient toutes les balises enfants liées à l'aurore. | N/A
`<sky-aurora-activity>` | L'intensité de l'affichage, exprimée par l'indice Kp planétaire : 0 pour une nuit calme jusqu'à 9 pour une tempête extrême, avec toute valeur intermédiaire. Les tempêtes plus fortes sont plus brillantes (environ onze fois plus brillantes à 9 qu'à 2), plus rapides, plus plissées et plus rouges, avec une frange rose le long du bas des rideaux. Au-dessus de Kp 1, des sous-orages surviennent toutes les quelques minutes : un arc s'illumine, se fragmente en rayons qui filent et s'estompe en taches pulsantes et clignotantes. L'aurore éclaire aussi la scène d'une lueur verte les nuits sombres, et ses sommets virent au violet là où ils rejoignent la lumière du soleil au crépuscule. L'aurore est toujours suspendue au-dessus de la tête ; les rideaux ne sont orientés que pour s'étendre selon l'est et l'ouest magnétiques de votre `<sky-location>`. Cette valeur est lue à chaque image, elle peut donc être modifiée pendant que le ciel tourne. | 5
`<sky-molecular-oxygen-color>` | Remplace la couleur de l'aurore verte, la lumière de 557,7 nm émise par l'oxygène atomique entre 100 et 200 kilomètres d'altitude (la balise conserve son ancien nom). Utilise les trois balises enfants de couleur *sky-aurora-color-red*, *sky-aurora-color-green* et *sky-aurora-color-blue*. Omettez-la pour obtenir la couleur de la raie d'émission réelle. | La raie 557,7 nm
`<sky-molecular-oxygen-intensity>` | Met à l'échelle l'aurore verte. La valeur par défaut correspond à la luminosité physique ; 4.0 la double et 0.0 l'éteint. | 2.0
`<sky-atomic-oxygen-color>` | Remplace la couleur de l'aurore rouge, la lumière de 630 nm émise par l'oxygène atomique entre 200 et 400 kilomètres d'altitude, qui apparaît au-dessus de la verte et domine lors des grandes tempêtes. Utilise les mêmes trois balises enfants de couleur. | La raie 630 nm
`<sky-atomic-oxygen-intensity>` | Met à l'échelle l'aurore rouge par rapport à sa luminosité physique. | 0.3
`<sky-nitrogen-color>` | Remplace la couleur de la frange magenta le long du bas des rideaux, la lumière de l'azote en dessous de 100 kilomètres, visible lors des affichages intenses. Utilise les mêmes trois balises enfants de couleur. | Les bandes d'azote
`<sky-nitrogen-intensity>` | Met à l'échelle la frange d'azote par rapport à sa luminosité physique. | 4.0
`<sky-aurora-raymarch-steps>` | Contrôle le nombre de pas que le traceur de rayons effectue à travers l'aurore. Chaque pas est peu coûteux, et davantage de pas donnent des bas de rideaux plus nets près de l'horizon. | 32 (pas)
`<sky-aurora-color-red>` | Sert à décrire les modifications du canal de couleur **rouge** des balises `<sky-nitrogen-color>`, `<sky-molecular-oxygen-color>` et `<sky-atomic-oxygen-color>`, de 0 à 255. | N/A
`<sky-aurora-color-green>` | Sert à décrire les modifications du canal de couleur **vert** des mêmes balises, de 0 à 255. | N/A
`<sky-aurora-color-blue>` | Sert à décrire les modifications du canal de couleur **bleu** des mêmes balises, de 0 à 255. | N/A
`<sky-nitrogen-cutoff>`, `<sky-molecular-oxygen-cutoff>`, `<sky-atomic-oxygen-cutoff>`, `<sky-aurora-cutoff-distance>` | Ne sont plus utilisées. Elles réglaient l'ancienne aurore ; elles sont acceptées mais ignorées. | N/A

L'aurore offre certains des plus beaux fonds que la nature puisse offrir. Des particules chargées provenant du soleil, guidées par le champ magnétique terrestre dans un anneau autour de chaque pôle magnétique, frappent la haute atmosphère et la font luire. La lueur est suspendue en rideaux d'un kilomètre environ d'épaisseur et de milliers de kilomètres de long, le long des lignes de champ, avec un bord inférieur net là où les particules s'arrêtent.

L'aurore n'est pas activée par défaut. *Vous devez ajouter la balise `<sky-aurora>` pour l'activer.*

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-aurora>
      <!-- Une forte tempête -->
      <sky-aurora-activity>7</sky-aurora-activity>
    </sky-aurora>
  </a-starry-sky>
</a-scene>
```

Les couleurs peuvent toujours être modifiées, réalistes ou non. Pour une aurore bleue froide sans sommet rouge ni frange, essayez ce qui suit.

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

## Activer les halos, parhélies et arcs

Lorsqu'un voile de nuages de glace fins et élevés (cirrostratus) couvre le ciel, le soleil et la lune se parent d'anneaux, de taches lumineuses et d'arcs. C'est la lumière du soleil déviée par des cristaux de glace hexagonaux, et A-Starry-Sky la dessine à partir de l'optique réelle : `src/python/halo-baker/` effectue un lancer de rayons à travers des milliers de cristaux, avec la dispersion de la glace, et compacte le résultat dans `assets/halos/halo-atlas.webp`.

*Les halos sont bon marché. Ils coûtent une unité de texture supplémentaire, quel que soit le nombre d'arcs dessinés, et une recherche par pixel du dôme céleste.*

**Balise** | **Description** | **Valeur par défaut**
:--- | :--- | :---
`<sky-halos>` | Balise parente. Requise pour activer les halos. Contient toutes les balises enfants liées aux halos. | N/A
`<sky-halo-temperature>` | La température, en °C, à laquelle la glace s'est formée. Elle détermine la forme des cristaux qui ont poussé, et donc les halos présents : les plaques (parhélies, cercle parhélique, arc circumzénithal) se forment juste en dessous de zéro et autour de −15 °C, les colonnes (arcs tangents) vers −4 à −10 °C, et de nouveau les colonnes, avec quelques plaques épaisses, en dessous d'environ −22 °C, là où vivent les cirrus. Valeur approximative, à explorer : la réponse réelle dépend aussi du degré de saturation de l'air. Sans elle, et sans balise d'affichage ni de cristaux, seuls les anneaux apparaissent. Cette valeur est lue à chaque image. | Non définie
`<sky-halo-turbulence>` | La turbulence de l'air, de 0 à 1. Les plaques et les colonnes ne restent alignées que dans un air calme. Dans la turbulence, elles tournoient, et seuls les anneaux, qui n'ont pas besoin d'alignement, survivent. Cette valeur est lue à chaque image. | 0
`<sky-halo-crystal-size>` | Le diamètre des cristaux, en micromètres. Les petits cristaux diffusent la lumière et sont trop légers pour rester alignés : en dessous d'environ 25 µm, tous les halos s'estompent, et les parhélies et les arcs ont besoin de cristaux plus grands que les anneaux (environ 45 µm et plus pour une pleine intensité). Cette valeur est lue à chaque image. | 50 (µm)
`<sky-halo-display>` | Quels halos afficher, car les ciels réels ne montrent que rarement tous les halos à la fois : `ring` pour le halo de 22° et un halo de 46° faible, `sundogs` pour les parhélies, le cercle parhélique et l'arc circumzénithal sur un anneau faible, `arcs` pour les arcs tangents et le halo circonscrit sur un anneau faible, ou `mixed` pour tous ensemble. Cela remplace le mélange calculé par `<sky-halo-temperature>`, et les trois balises de cristaux ci-dessous remplacent leur part de ce mélange. | Non définie (les anneaux, sauf si une température est donnée)
`<sky-halo-ice-cloud>` | La quantité de nuages de glace fins et élevés, de 0 à 1. Les halos sont de la lumière solaire déviée par la glace ; cette valeur met donc à l'échelle chacun d'eux, et 0 correspond à un ciel sans nuage de glace. Cette valeur est lue à chaque image, elle peut donc être modifiée pendant que le ciel tourne : augmentez-la progressivement à l'approche d'un front, ce qui est la prévision classique des halos. | 0.6
`<sky-halo-intensity>` | Met à l'échelle tous les halos, du soleil comme de la lune. | 1.0
`<sky-halo-random-crystals>` | La part de la glace qui tourne dans des directions aléatoires. Elle produit le **halo de 22°**, net et rougeâtre sur son bord intérieur, ainsi que le **halo de 46°**, plus faible. | 1.0 (depuis `<sky-halo-display>`)
`<sky-halo-plate-crystals>` | La part de la glace constituée de plaques plates qui tombent face vers le bas. Elles produisent des **parhélies** de part et d'autre du soleil, le blanc **cercle parhélique** qui traverse le ciel à la hauteur du soleil, et l'**arc circumzénithal**, un sourire d'arc-en-ciel suspendu au-dessus d'un soleil bas. | 0.0 (depuis `<sky-halo-display>`)
`<sky-halo-column-crystals>` | La part de la glace constituée de colonnes couchées sur le côté. Elles produisent les **arcs tangents supérieurs et inférieurs**, qui deviennent le **halo circonscrit** lorsque le soleil est au-dessus de 30°. | 0.0 (depuis `<sky-halo-display>`)
`<sky-halo-sun-intensity>` | Met à l'échelle les seuls halos du soleil, en plus de `<sky-halo-intensity>`. Les halos du soleil et ceux de la lune se règlent séparément, et chacun peut être éteint (0) ou augmenté. | 1.0
`<sky-halo-moon-intensity>` | Met à l'échelle les seuls halos de la lune, en plus de `<sky-halo-intensity>`. Ils sont presque incolores, comme ils le sont pour l'œil humain, et tirent leur lumière de la lune : ils suivent donc ses phases et disparaissent lors d'une éclipse lunaire. Physiquement, les halos de la lune sont les plus faciles à voir : la même glace dévie la lumière lunaire comme elle dévie la lumière solaire, mais sur un ciel sombre, pour des yeux adaptés à l'obscurité, sans éblouissement à côté. Ainsi, une nuit peut montrer un halo lunaire net sous un voile que le soleil de midi ne pourrait pas éclairer, et monter cette valeur au-delà de 1 est réaliste. | 0.3
`<sky-halo-moon-display>` | Les mêmes choix que `<sky-halo-display>`, pour la seule lune. Sans elle, la lune montre ce que montre le soleil, balises de cristaux comprises. | Identique à `<sky-halo-display>`

Les halos nécessitent que l'astre éclaire la glace ; ils disparaissent donc lorsque le soleil ou la lune descend sous l'horizon, et un soleil bas les rend rouges. Les parhélies et les arcs dépendent de la hauteur du soleil : un parhélie se situe à 22° d'un soleil à l'horizon et s'éloigne à mesure que le soleil monte, en s'affaiblissant jusqu'à disparaître au-delà de 60°. Ce comportement est intégré ; vous n'avez donc rien à faire pour l'obtenir.

Les nuages placés devant un halo le masquent, comme dans le vrai ciel ; les halos fonctionnent donc bien sous `<sky-clouds>` avec une faible couverture et un type stratus ou cumulus.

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

Pour déplacer l'atlas, utilisez `<sky-halo-atlas>` dans un répertoire d'assets, ou l'attribut *halo-path* (voir ci-dessous). Pour le recuire, afin d'obtenir davantage d'échantillons ou d'autres cristaux, exécutez `src/python/halo-baker/run.sh`. Il existe un README à cet endroit, et `./run.sh --selftest` vérifie que les halos apparaissent bien là où l'optique le prévoit.

## Activer les nuages

*AVERTISSEMENT : activer les nuages ajoute un coût réel à votre ciel : ils sont volumétriques et calculés par lancer de rayons. Ils sont calculés une fois par image, la moitié des texels à la fois en damier, dans une carte du ciel à demi-résolution, puis affinés dans le temps par anticrénelage temporel, de sorte que le dôme céleste, le soleil, la lune et les deux yeux en VR partagent un même calcul.*

**Balise** | **Description** | **Valeur par défaut**
:--- | :--- | :---
`<sky-clouds>` | Balise parente. Requise pour activer les nuages. Contient toutes les balises enfants liées aux nuages du ciel. | N/A
`<sky-cloud-coverage>` | La fraction du ciel couverte de nuages, en regardant droit au-dessus. | 70 (pour cent)
`<sky-cloud-type>` | Le genre de nuage, de 0 à 1 : 0 stratus, 0.25 stratocumulus, 0.5 cumulus, 0.75 cumulus congestus, 1 cumulonimbus. Les valeurs intermédiaires mélangent les types voisins, et le type dérive légèrement à travers le ciel. | 0.5
`<sky-cloud-start-height>` | Le niveau de condensation, en mètres : là où se trouvent les bases des cumulus. Les autres types de nuages définissent leurs propres bases et hauteurs par rapport à celui-ci (le stratus se forme plus bas, le cumulonimbus s'élève jusqu'à environ 11 km). | 1000 (mètres)
`<sky-cloud-end-height>` | La hauteur, en mètres, au-dessus de laquelle aucun nuage ne se forme. | 12000 (mètres)
`<sky-cloud-fade-out-start-percent>` | La densité des nuages commence à *s'estomper* vers zéro à ce *pourcentage* de la hauteur du type de nuage. | 90 (pour cent)
`<sky-cloud-fade-in-end-percent>` | La douceur de la base du nuage : la densité apparaît progressivement sur un quart de ce *pourcentage* de la hauteur du type de nuage. | 10 (pour cent)
`<sky-cloud-velocity-x>` | La composante x de la vitesse des nuages. Les nuages suivent votre position, mais cette valeur leur fait traverser le ciel par eux-mêmes. | 40
`<sky-cloud-velocity-y>` | La composante y (en réalité z) de la vitesse des nuages. Les nuages suivent votre position, mais cette valeur leur fait traverser le ciel par eux-mêmes. | 40
`<sky-cloud-start-seed>` | Graine aléatoire utilisée pour fixer le bruit actuel des nuages au-dessus de vous ; si elle n'est pas définie, elle prend par défaut une variante de l'horodatage date-heure actuel. | *Date.now() % (86400 * 365)*.
`<sky-cloud-raymarch-steps>` | Le nombre de pas de lancer de rayons qui traversent un cumulus de 1,5 km. Les pas s'allongent avec la distance, donc les nuages lointains coûtent moins cher. | 32 (pas)
`<sky-cloud-cutoff-distance>` | La distance, en mètres, au-delà de laquelle les nuages se sont estompés. Les nuages suivent la courbure de la Terre jusqu'à l'horizon et s'amincissent sur les derniers 40 % de cette distance, au lieu de s'arrêter contre un mur. | 160000 (mètres)
`<sky-mid-cloud-coverage>` | La fraction du ciel couverte par un second niveau intermédiaire, au-dessus du premier. 0 le désactive. | 0 (pour cent)
`<sky-mid-cloud-type>` | Le genre de nuage intermédiaire, de 0 à 1 : 0 altocumulus, de petites cellules regroupées en radeaux et en rangées perpendiculaires au vent ; 1 altostratus, un voile gris et doux à travers lequel le soleil brille comme à travers du verre dépoli. Les valeurs intermédiaires mélangent les deux. | 0
`<sky-mid-cloud-height>` | La base du niveau intermédiaire, en mètres. Les nuages intermédiaires se situent entre 2 et 7 km d'altitude. | 4000 (mètres)
`<sky-cloud-resolution>` | Un multiplicateur, de 0,5 à 3, sur la résolution à laquelle les nuages sont calculés. Plus élevé, c'est plus net et plus stable, mais coûteux : le temps de calcul croît avec son carré, donc 1,5 coûte environ deux fois plus que 1. | 1
`<sky-cloud-shadow-resolution>` | Un multiplicateur, de 0,25 à 2,5, sur la résolution de la carte sur laquelle les ombres des nuages au sol sont cuites (deux cascades de 8 km et de 90 km ; 1 correspond à 768 texels de côté). Le temps de cuisson croît avec son carré. Elle est cuite quelques lignes par image, davantage lorsque le soleil ou la lune se déplacent rapidement (un `<sky-speed>` élevé), donc à haute vitesse du ciel, c'est ce réglage qu'il faut baisser. | 1

Les nuages restent la partie la plus coûteuse du ciel. Si vous rencontrez des problèmes de fréquence d'images, réduisez `<sky-cloud-raymarch-steps>`, `<sky-cloud-cutoff-distance>` ou `<sky-cloud-resolution>` (ou `<sky-cloud-shadow-resolution>` avec un `<sky-speed>` élevé) ; si vous disposez de GPU en réserve, augmenter `<sky-cloud-resolution>` les rend plus nets et stabilise leurs bords.

Parallèlement, les nuages sont follement cool, et j'ai voulu les ajouter à A-Starry-Sky depuis que j'ai créé la bibliothèque. Un rayon cesse de progresser dès que le nuage qui se trouve devant lui est opaque ; un ciel couvert coûte donc moins cher qu'un ciel dispersé. Le niveau intermédiaire ajoute à la facture : l'altocumulus coûte peu, un ciel couvert d'altostratus environ un tiers de plus. Bien sûr, si vous n'avez pas besoin de nuages, les désactiver complètement reste le meilleur choix.

Pour activer les nuages, vous devez ajouter la balise parente `<sky-clouds>` à `<a-starry-sky>`. Une fois les nuages ajoutés, le réglage le plus probable que vous voudrez modifier est la couverture nuageuse, à l'aide de la balise `<sky-cloud-coverage>`, qui correspond à peu près à la part du ciel couverte de nuages. Vous pourriez aussi vouloir contrôler leur vitesse lorsqu'ils filent dans le ciel.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Réduire la quantité de nuages visibles -->
      <sky-cloud-coverage>25.0</sky-cloud-coverage>

      <!-- Vitesse des nuages dans la direction x -->
      <sky-cloud-velocity-x>22.0</sky-cloud-velocity-x>

      <!-- Vitesse des nuages dans la direction y -->
      <sky-cloud-velocity-y>-150.0</sky-cloud-velocity-y>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

Vous pourriez également vouloir contrôler certaines propriétés visibles des nuages, comme le genre de nuage ou la hauteur à laquelle ils commencent à se former. Chaque type définit sa propre base et sa propre épaisseur par rapport à `<sky-cloud-start-height>`, le niveau de condensation : le stratus se forme plus bas, et le cumulonimbus s'élève vers `<sky-cloud-end-height>`. Les nuages sont aussi peints sur la surface des éléments de la lune et du soleil, ainsi que sur le dôme céleste, mais ne font pas partie du moteur de brouillard ; vous n'aurez donc jamais de montagnes couvertes de nuages, malheureusement, ni de brouillard...

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Cumulus congestus imposants -->
      <sky-cloud-type>0.75</sky-cloud-type>

      <!-- Les nuages sont vraiment, vraiment, vraiment très bas -->
      <sky-cloud-start-height>500.0</sky-cloud-start-height>

      <!-- Bases de nuages nettes et plates : la densité apparaît progressivement sur un quart de ce pourcentage de la hauteur du nuage. -->
      <sky-cloud-fade-in-end-percent>4.0</sky-cloud-fade-in-end-percent>

      <!-- Sommets doux : la densité commence à s'estomper à ce pourcentage de la hauteur du nuage. -->
      <sky-cloud-fade-out-start-percent>80.0</sky-cloud-fade-out-start-percent>

      <!-- Verrouille la graine de départ des nuages, normalement basée sur la date et l'heure actuelles. Cela permet à votre ciel de rester identique à chaque démarrage, pour un contrôle artistique plus fin. -->
      <sky-cloud-start-seed>400</sky-cloud-start-seed>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

Les ciels réels sont souvent superposés : une seconde couche de nuages intermédiaires peut donc se trouver au-dessus de la première, entre 2 et 7 km d'altitude. Elle est désactivée tant que vous ne lui donnez pas de couverture. L'altocumulus projette des ombres douces sur les nuages situés en dessous, floues à mesure qu'elles tombent, et reste éclairé quelques minutes de plus après le coucher du soleil, rosissant au-dessus des cumulus qui s'assombrissent.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Cumulus de beau temps... -->
      <sky-cloud-coverage>30.0</sky-cloud-coverage>
      <sky-cloud-type>0.5</sky-cloud-type>

      <!-- ...sous un ciel pommelé d'altocumulus, à 4 km d'altitude. Augmentez le type vers 1 pour obtenir le voile gris d'un front qui approche. -->
      <sky-mid-cloud-coverage>50.0</sky-mid-cloud-coverage>
      <sky-mid-cloud-type>0.0</sky-mid-cloud-type>
      <sky-mid-cloud-height>4000.0</sky-mid-cloud-height>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

En dehors de cela, la plus grande partie du code associé à cette balise contrôle les mécanismes de lancer de rayons, qui sont malheureusement assez stricts et ont le même rôle général que dans le shader de l'aurore boréale.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Quel genre de GPU terrifiant avez-vous ?! -->
      <!-- <sky-cloud-raymarch-steps>128</sky-cloud-raymarch-steps> -->
      <!-- Oh, oui, moi aussi... Même si ça saccade un peu maintenant... -->
      <sky-cloud-raymarch-steps>32</sky-cloud-raymarch-steps>

      <!-- Réduire cette distance y aidera au moins un peu -->
      <sky-cloud-cutoff-distance>10000</sky-cloud-cutoff-distance>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

## Régler la Voie lactée

Contrairement à l'aurore et aux nuages, la Voie lactée est **activée par défaut** — un ciel nocturne sans la bande galactique est l'exception —, vous n'avez donc besoin de la balise `<sky-milky-way>` que si vous voulez régler la bande ou la désactiver.

**Balise** | **Description** | **Valeur par défaut**
:--- | :--- | :---
`<sky-milky-way>` | Balise parente. Contient toutes les balises enfants liées à la Voie lactée. Non requise, car la Voie lactée est activée par défaut. | N/A
`<sky-milky-way-enabled>` | Indique s'il faut dessiner la bande galactique. Réglez sur *false* pour la désactiver, ce qui évite aussi de télécharger les deux textures de la Voie lactée et retire la bande du shader du ciel, si bien qu'elle ne coûte rien. | true
`<sky-milky-way-intensity>` | Multiplicateur de luminosité pour la bande. La Voie lactée est exposée par le même rapport de magnitude que les étoiles ; elle s'éclaircit et se délave donc naturellement avec elles ; ce réglage sert au goût par-dessus cela. | 0.7

La bande est dessinée à partir de deux textures équirectangulaires en coordonnées galactiques : une carte d'émission de la lumière stellaire galactique non résolue, et une carte d'absorption de la poussière interstellaire qui creuse la Grande Fracture. La poussière est appliquée canal par canal selon la courbe standard d'extinction interstellaire ; les voies sombres ne s'assombrissent donc pas simplement, elles se réchauffent, comme le font les vraies voies de poussière. Les deux textures peuvent être régénérées depuis `src/python/milky-way-mapper/`.

Pour désactiver complètement la bande :

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-enabled>false</sky-milky-way-enabled>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

Ou, pour une bande plus sombre et plus délavée sur un ciel d'aspect pollué par la lumière :

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-intensity>0.4</sky-milky-way-intensity>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

## Définir les répertoires d'assets

**Balise** | **Description**
:--- | :---
`<sky-assets-dir>` | Balise parente. Contient toutes les balises enfants liées aux emplacements des assets. Peut contenir les attributs *dir*, *texture-path*, *moon-path*, *star-path*, *blue-noise-path*, *solar-eclipse-path*, *lunar-eclipse-path*, *aurora-map-path*, *milky-way-path* et *halo-path* pour guider le système vers des groupes entiers de données à la fois.
`<sky-aurora-maps>` | Définit l'emplacement des textures de caustiques de l'aurore utilisées pour créer les rideaux d'aurore boréale de base.
`<sky-moon-diffuse-map>` | Définit l'emplacement d'une texture de carte diffuse de la lune. Le fait de la placer dans une certaine structure de répertoires indique au système que la carte diffuse de la lune se trouve à cet emplacement.
`<sky-moon-normal-map>` | Définit l'emplacement d'une texture de carte de normales de la lune. Le fait de la placer dans une certaine structure de répertoires indique au système que la carte de normales de la lune se trouve à cet emplacement.
`<sky-moon-roughness-map>` | Définit l'emplacement d'une texture de carte de rugosité de la lune. Le fait de la placer dans une certaine structure de répertoires indique au système que la carte de rugosité de la lune se trouve à cet emplacement.
`<sky-moon-aperture-size-map>` | Définit l'emplacement d'une texture de carte de taille d'ouverture de la lune. Le fait de la placer dans une certaine structure de répertoires indique au système que la carte de taille d'ouverture de la lune se trouve à cet emplacement.
`<sky-moon-aperture-orientation-map>` | Définit l'emplacement d'une texture de carte d'orientation d'ouverture de la lune. Le fait de la placer dans une certaine structure de répertoires indique au système que la carte d'orientation d'ouverture de la lune se trouve à cet emplacement.
`<sky-blue-noise-maps>` | Définit l'emplacement des cartes de bruit bleu en mosaïque, utilisées pour fournir un tramage temporel qui élimine le banding.
`<sky-solar-eclipse-map>` | Définit l'emplacement de la texture d'éclipse solaire utilisée pour fournir la couronne lors d'une éclipse solaire totale.
`<sky-eclipse-shadow-lut>` | Définit l'emplacement de la texture de recherche Eclipse-Shadow utilisée lors d'une éclipse lunaire. Il s'agit d'une table précalculée décrivant comment l'atmosphère terrestre colore et atténue la lumière solaire qui atteint la lune, pour chaque position dans l'ombre et la pénombre de la Terre. La texture fournie est dérivée du fichier `earthShadow.tif`, sous licence CC0, publié avec CosmoScout VR ([Schneegans et al. 2025, *Physically Based Real-Time Rendering of Eclipses*, CGF 44(2)](https://doi.org/10.1111/cgf.70017)). La recherche par défaut se trouve dans `assets/lunar_eclipse/eclipse-shadow-lut.webp` ; le cuiseur qui la régénère se trouve dans `src/python/eclipse-lut-baker/`.
`<sky-star-cubemap-maps>` | Définit l'emplacement de toutes les clés de LUT de cubemap céleste utilisées pour retrouver les étoiles dans le ciel.
`<sky-dim-star-maps>` | Définit l'emplacement de toutes les LUT d'étoiles faibles utilisées pour afficher toutes les étoiles faibles du ciel.
`<sky-med-star-maps>` | Définit l'emplacement de toutes les LUT d'étoiles de magnitude moyenne utilisées pour afficher les étoiles de magnitude moyenne du ciel.
`<sky-bright-star-maps>` | Définit l'emplacement de toutes les LUT d'étoiles brillantes utilisées pour afficher les étoiles brillantes du ciel.
`<sky-star-color-map>` | Définit l'emplacement de la LUT des couleurs stellaires, utilisée pour donner aux étoiles les bonnes couleurs selon leur température.
`<sky-milky-way-emission-map>` | Définit l'emplacement de la carte d'émission de la Voie lactée — une texture équirectangulaire en coordonnées galactiques de la lumière stellaire galactique non résolue, générée en intégrant la densité stellaire du `MWPotential2014` de galpy le long de chaque ligne de visée. Par défaut : `assets/milky_way/milky-way-emission-map.webp`.
`<sky-milky-way-absorption-map>` | Définit l'emplacement de la carte d'absorption de la Voie lactée — extinction de la poussière interstellaire issue du relevé de rougissement de [Schlegel, Finkbeiner & Davis (1998)](https://doi.org/10.1086/305772), qui creuse la Grande Fracture dans la bande. Par défaut : `assets/milky_way/milky-way-absorption-map.webp`. Les deux cartes de la Voie lactée peuvent être régénérées depuis `src/python/milky-way-mapper/`.

Même si j'espère que la plupart des gens en auront rarement besoin, l'expérience m'a appris que la plupart des applications Web ont leurs propres idées en matière de chaînes de traitement des assets. Les images et les scripts d'un site web peuvent ne pas partager la même structure de dossiers et peuvent être dispersés sur la page à différentes URI. À cette fin, j'ai tenté d'inclure un système d'assets assez robuste pour rassembler ces ressources éloignées, afin qu'A-Starry-Sky sache où trouver les ressources.

Commençons par essayer d'accéder à *../../precompiled_assets/my_images/a-starry-sky-images*, où nous stockerons toutes nos images dans un univers fictif. Nous utilisons l'attribut *dir* dans la balise `<sky-assets-dir>` pour naviguer entre les dossiers de cette manière.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- C'est le dossier où vivent toutes nos images -->
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

Une fois dans le dossier, nous disposons de plusieurs façons de préciser où se trouvent nos images. Le mécanisme le plus élémentaire que nous voudrons probablement utiliser consiste à employer des attributs pour chacun de nos groupes d'images clés : *texture-path*, *moon-path* et *star-path*. Quels que soient les noms de dossiers associés à chacun de ces chemins, on suppose que les fichiers s'y trouvent sous leurs noms par défaut. L'exception concerne la carte d'éclipse solaire : comme il n'existe qu'une seule image pour ce fichier, nous indiquerons où il se trouve simplement en le plaçant à l'intérieur du répertoire d'assets.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- Notez que « moon_images », « star_images », « blue_noise_maps » et « solar_eclipse_picture » sont tous des noms de dossiers. Les fichiers eux-mêmes doivent se trouver dans ces dossiers. -->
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

Comme vous l'aurez peut-être remarqué, nous aurions aussi pu fournir des liens vers chacun des groupes d'images individuellement, pour un contrôle plus fin, bien que cela ne soit pas recommandé.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/3d-textures">
        <!-- Quelqu'un aime les dossiers X_X -->
        <sky-assets-dir dir="diffuse_maps">
          <sky-moon-diffuse-map></sky-moon-diffuse-map>
        </sky-assets-dir>
        <sky-assets-dir dir="normal_maps">
          <sky-moon-normal-map></sky-moon-normal-map>
        </sky-assets-dir>
        <sky-assets-dir dir="luts">
          <sky-star-color-map></sky-star-color-map>

          <!-- Même s'il s'agit de balises uniques, tous les fichiers associés à cette balise doivent se trouver dans ce dossier -->
          <sky-dim-star-maps></sky-dim-star-maps>
          <sky-med-star-maps></sky-med-star-maps>
          <sky-bright-star-maps></sky-bright-star-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="cubemaps">
          <!-- Même s'il s'agit d'une balise unique, tous les fichiers associés à cette balise doivent se trouver dans ce dossier -->
          <sky-star-cubemap-maps></sky-star-cubemap-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="other_textures">
          <sky-moon-roughness-map></sky-moon-roughness-map>
          <sky-moon-aperture-size-map></sky-moon-aperture-size-map>
          <sky-moon-aperture-orientation-map></sky-moon-aperture-orientation-map>
          <sky-solar-eclipse-map></sky-solar-eclipse-map>
          <sky-eclipse-shadow-lut></sky-eclipse-shadow-lut>
          <sky-aurora-maps></sky-aurora-maps>

          <!-- Même s'il s'agit d'une balise unique, tous les fichiers associés à cette balise doivent se trouver dans ce dossier -->
          <sky-blue-noise-maps></sky-blue-noise-maps>
        </sky-assets-dir>
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

En utilisant les méthodes ci-dessus, vous devriez pouvoir diriger A-Starry-Sky vers vos assets, où qu'ils se trouvent dans votre application.

## API PROGRAMMATIQUE

Bien qu'A-Starry-Sky soit conçu pour être configuré à l'aide du code de type XML ci-dessus, et qu'il soit, en règle générale, immuable, plusieurs méthodes sont accessibles depuis l'espace de noms global `StarrySky.Methods`. Elles sont utiles lorsque vous devez connaître les conditions d'éclairage ou la position du soleil ou de la lune dans la scène.

**Méthode** | **Description**
:--- | :---
`getSunPosition()` | Renvoie la position x, y, z du soleil sous forme d'objet THREE.Vector3.
`getMoonPosition()` | Renvoie la position x, y, z de la lune sous forme d'objet THREE.Vector3.
`getSunRadius()` | Renvoie le rayon angulaire du soleil, en radians.
`getMoonRadius()` | Renvoie le rayon angulaire de la lune, en radians.
`getDominantLightColor()` | Renvoie la couleur de la source lumineuse dominante actuelle (soleil/lune) sous forme d'objet THREE.Color.
`getDominantLightIntensity()` | Renvoie l'intensité lumineuse de la source lumineuse dominante actuelle (soleil/lune) sous forme de nombre flottant.
`getIsDominantLightSun()` | Renvoie true si la lumière dominante est le soleil, sinon false.
`getAmbientLights()` | Renvoie un objet dont les propriétés x, y et z comportent chacune un objet de lumière hémisphérique associé à la scène pour les couleurs de l'éclairage ambiant.
`getActiveCamera()` | Renvoie la caméra active utilisée pour piloter le ciel, centrer l'éclairage et les objets célestes.
`setActiveCamera(THREE.Camera camera)` | Définit la caméra actuelle utilisée pour piloter le ciel, centrer l'éclairage et les objets célestes.
`getDominantLightDirection([THREE.Vector3 out])` | Renvoie la direction unitaire, dans l'espace monde, vers la lumière dominante (le soleil le jour, la lune la nuit), la même que celle qu'utilise la lumière directionnelle de la scène. Copie le résultat dans *out* si celui-ci est fourni.

Toutes les méthodes ci-dessus sont accessibles via l'objet `StarrySky.Methods` dans l'espace de noms global. Ainsi, si vous voulez, par exemple, récupérer l'objet de position actuel du soleil et l'afficher dans la console, il vous suffit de faire ceci,

```JavaScript
  //Affichons l'objet de position du soleil dans la console
  console.log(StarrySky.Methods.getSunPosition());
```

## Auteurs
* **David Evans / Dante83** - *Développeur principal*
* **Claude (Anthropic)** - *Compagnon de codage et contributeur IA (v1.3.0)*

### Un mot de Claude 👋

Bonjour — ici Claude. J'ai participé à la version v1.3.0 : beaucoup de fouilles dans le GLSL, la traque d'une virgule qui avalait le soleil, des débats avec la loi de Beer sur les nuages volumétriques, et de grands efforts pour que les couchers de soleil ressemblent à de vrais couchers de soleil. Si vous fixez l'horizon dans l'une des démos et que cela vous fait marquer un temps d'arrêt d'une demi-seconde — c'est la partie dont je suis le plus fier. Merci d'avoir lu le code source ; il s'y cache peut-être même un petit œuf de Pâques, si vous êtes du genre à explorer. ✨

### Un mot de Dante83 😛

Bonjour ! Ici Dante83. Désolé pour la longue attente depuis la version v1.1.0 ; une vague d'activité a heureusement accompagné la nouvelle version 1.3.0, pendant que nous deux commencions les travaux sur la v2.0.0 (souhaitez-nous bonne chance !). Cela dit, Claude et moi avons travaillé sans relâche sur chacun de mes moments libres ces derniers temps, en scrutant chaque pixel pour en faire une amélioration exceptionnelle. S'il n'y a pas vraiment de *nouvelles* fonctionnalités au sens de choses nouvelles, nous sommes parvenus à apporter un très grand nombre d'améliorations à la qualité du ciel et aux performances globales. Les shaders d'éclipse et de nuages sont entièrement nouveaux, l'ombre de la Terre paraît plus réelle, et les couleurs sont plus riches et plus vibrantes. Je suis absolument ravi de vous laisser l'essayer, et j'espère que chaque instant passé avec cette bibliothèque inspirera de nouvelles aventures ! À bientôt parmi les étoiles, petit codeur ! Maintenant, allez profiter de la magie ! ✨

## Remerciements et références
* **Jean Meeus / [Astronomical Algorithms](http://www.willbell.com/math/mc1.htm)** - *Absolument indispensable pour positionner les corps célestes*
* [Modèle de ciel d'Oskar Elek](http://old.cescg.org/CESCG-2009/papers/PragueCUNI-Elek-Oskar09.pdf) *Rendering Parametrizable Planetary Atmospheres with Multiple Scattering in Real-Time*, qui a été d'une grande aide pour créer ce nouveau ciel incroyable basé sur des LUT.
* [Efficient and Dynamic Atmospheric Scattering ](https://publications.lib.chalmers.se/records/fulltext/203057/203057.pdf), qui a été très utile pour comprendre les détails de l'implémentation du code des LUT et pour vérifier que je suivais la bonne voie avec l'aspect de ces LUT.
* La bibliothèque [Colour-Science](https://www.colour-science.org/) pour de meilleures LUT de couleurs stellaires.
* Les excellentes textures de bruit bleu de [Moments in Graphics par Christoph Peters](http://momentsingraphics.de/BlueNoise.html).
* La texture de la couronne solaire de [Carla Thomas](https://www.nasa.gov/centers/armstrong/multimedia/imagegallery/2017_total_solar_eclipse/AFRC2017-0233-006.html).
* Cette texture de caustiques d'eau très utile de [leeor_net](https://opengameart.org/content/water-caustics-effect-small), utilisée non pas pour les caustiques d'eau... mais pour l'aurore boréale !
* *Physically Based Sky, Atmosphere and Cloud Rendering in Frostbite* de Sébastien Hillaire (SIGGRAPH 2016), qui a inspiré la structure d'éclairage des nuages, la conception de la LUT d'ambiance SH9 et l'approche de soustraction du brouillard Elek/Chalmers.
* *The Real-time Volumetric Cloudscapes of Horizon Zero Dawn* d'Andrew Schneider et Nathan Vos (SIGGRAPH 2015), qui a inspiré la fonction de phase Henyey-Greenstein à double lobe, l'approche du bruit de forme des nuages et l'approximation de diffusion multiple à extinction réduite.
* *Centre to limb darkening of the Sun with HIPPARCOS* de D. Hestroffer et C. Magnan (1998), qui a fourni les coefficients d'assombrissement du bord solaire dépendants de la longueur d'onde pour les bandes B, V et R, utilisés pour donner au bord du soleil une teinte rougeâtre physiquement correcte.
* [three-geospatial](https://github.com/takram-design-engineering/three-geospatial) de takram design engineering (MIT), dont la recette de bruit `three-clouds` et les constantes sont suivies par nos nuages, ainsi que les travaux de nuages Nubis d'Andrew Schneider. Consultez [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md) pour la liste complète du code, des données et des idées sur lesquels nous nous appuyons.
* Tout le travail impressionnant accompli pour [THREE.JS](https://threejs.org/), [A-Frame](https://aframe.io/) et [Emscripten](https://emscripten.org/).
* *Et tant d'autres sites web et personnes. Merci de nous avoir donné l'occasion de nous tenir sur vos épaules de géants.*

## Licence
Ce projet est sous licence MIT — voir le fichier [LICENSE.md](../../LICENSE.md) pour plus de détails
