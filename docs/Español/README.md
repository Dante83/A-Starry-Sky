[🇬🇧 English](../../README.md) · [🌍 Español ▾](../README.md)

# A-Starry-Sky

A-Starry-Sky es una cúpula celeste para el [A-Frame Web Framework](https://aframe.io/). Su objetivo es ofrecer un componente sencillo y listo para usar que te permita crear hermosos ciclos de día y noche en tus creaciones.

> **Advertencia: requiere una GPU potente — no lo abras en un teléfono móvil.**

**Requisito de GPU:** tu navegador debe reportar al menos 32 unidades de textura (`MAX_TEXTURE_IMAGE_UNITS`). WebGL2 solo garantiza 16, y en un dispositivo con 16 unidades algunas partes de la escena no se dibujarán. Puedes comprobar la tuya en [webglreport.com](https://webglreport.com/?v=2) bajo "Max Texture Image Units".

**[Demo en vivo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=today)** — El cielo en tiempo real de la fecha de hoy sobre el desierto.

| Ejemplo | Descripción |
|:---|:---|
| [Eclipse Solar](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=eclipse) | Eclipse solar total con corona |
| [Eclipse Lunar](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=lunar-eclipse) | La sombra de la Tierra sobre la Luna |
| [Estrella de Navidad (1226 d. C.)](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=christmas-star) | Gran conjunción de Júpiter y Saturno |
| [Marte](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars) | Atmósfera marciana personalizada |
| [Atmósfera personalizada](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mie-rayleigh) | Valores distintos de dispersión Mie/Rayleigh |
| [Gran altitud](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude) | Cielo desde 20 km de altura |
| [Aurora Boreal](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora) | ⚠️ Intensivo para la GPU |
| [Nubes ligeras](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-light) | ⚠️ Intensivo para la GPU |
| [Nubes medias](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-medium) | ⚠️ Intensivo para la GPU |
| [Nubes densas](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-heavy) | ⚠️ Intensivo para la GPU |
| [Layered Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=layered-clouds) | Cúmulos bajo una capa media de altocúmulos · ⚠️ Intensivo para la GPU |
| [Mackerel Sky](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mackerel-sky) | Un manto ondulado de altocúmulos a la luz de la tarde · ⚠️ Intensivo para la GPU |
| [Overcast](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=overcast) | Estratos bajos bajo una gruesa capa de altoestratos · ⚠️ Intensivo para la GPU |
| [Building Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=storm) | Nubes que se elevan hasta formar una tormenta · ⚠️ Intensivo para la GPU |
| [Sunset Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sunset-clouds) | El sol poniente ilumina dos capas de nubes desde abajo · ⚠️ Intensivo para la GPU |
| [Sundogs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sundogs) | Parhelios y círculo parhélico con el sol bajo de la mañana |
| [22° Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-22) | El clásico anillo de 22° alrededor del sol |
| [Tangent Arcs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-arcs) | El arco tangente superior y el halo circunscrito |
| [Full Halo Display](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-mixed) | Anillo, parhelios y arcos a la vez |
| [Moon Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=moon-halo) | Un anillo de 22° alrededor de la luna |
| [Milky Way](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=milky-way) | Una noche de luna nueva con la Vía Láctea en lo alto |
| [Great Aurora Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora-storm) | Una tormenta geomagnética Kp 9 sobre Fairbanks, Alaska · ⚠️ Intensivo para la GPU |

> **Mejor juntos:** A-Starry-Sky 1.3.0 se publica junto con **a-water** y **a-faraway-land**, y algunas funciones están pensadas para ellos. Sus sombras, reflejos y la luz del cielo se leen desde el cielo cuando las tres piezas están en la página. Todo lo del cielo funciona por sí solo, pero las **sombras de las nubes sobre el suelo y el mar, los reflejos de las nubes, la luz del cielo teñida por las nubes y la iluminación global del cielo** (ver [Iluminar el mundo bajo el cielo](#iluminar-el-mundo-bajo-el-cielo)) rinden sobre todo cuando tu terreno y tu agua vienen de esos dos. Los materiales iluminados de three.js simple y las primitivas de A-Frame también reciben las sombras de las nubes, pero solo a-water y a-faraway-land leen los reflejos de las nubes y el resto.

## Requisitos previos

Esto está pensado para el [A-Frame Web Framework](https://aframe.io/) versión 1.8.0 o superior. También requiere un navegador compatible con Web XR.

`https://aframe.io/releases/1.8.0/aframe.min.js`

## Instalación

Copia *a-starry-sky.v1.3.1.min.js* y las carpetas *assets* y *wasm* en tu proyecto. Añade los siguientes scripts a tu HTML — ten en cuenta que `starry-sky-web-worker.js` **no** se incluye aquí; en su lugar se referencia directamente en la etiqueta `<a-starry-sky>`.

Compilación desde el código fuente: la versión está en `src/python/version.txt` (solo `1.3.0`). Edítala y ejecuta `python3 src/python/make-combined.py`. Eso genera los archivos versionados `.js`/`.min.js`, sobrescribe las copias estables `.master.js`/`.master.min.js` y elimina de `dist/` los archivos de la versión anterior.

```html
<script src="https://aframe.io/releases/1.8.0/aframe.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/a-starry-sky.v1.3.1.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/wasm/interpolation-engine.js"></script>
```

Una vez configuradas estas referencias, añade el componente `<a-starry-sky>` dentro de tu etiqueta `<a-scene>` de A-Frame, con una referencia a la URL de tu web worker de estado del cielo, así:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js"></a-starry-sky>
</a-scene>
```

Este código mínimo te dará un cielo que se mueve en tiempo real en la latitud y longitud de San Francisco, California. Sin embargo, podemos hacer mucho más que esto. A-Starry-Sky incluye un conjunto de etiquetas HTML personalizadas para ayudarte a configurar
el estado de tu cielo.

**NOTA: Esta cúpula celeste es inmutable. Eso significa que los ajustes con los que empiezas se mantendrán constantes en cualquier página dada. Por desgracia, por ahora es demasiado difícil hacer el código mutable.**

## Establecer la ubicación

**Etiqueta** | **Descripción** | **Valor por defecto**
:--- | :--- | :---
`<sky-location>` | Etiqueta padre. Contiene las etiquetas hijas de latitud y longitud del cielo. | N/A
`<sky-latitude>` | Establece la latitud de la ubicación. Al norte del ecuador es **positiva**. | 38
`<sky-longitude>` | Establece la longitud de la ubicación. Al oeste del [meridiano de Greenwich](https://en.wikipedia.org/wiki/Prime_meridian) es **negativa**. | -122

Puedes situar tu cielo en cualquier latitud y longitud de la Tierra. Las ubicaciones sirven para dar a tus jugadores una sensación de estaciones, cambiando los arcos del sol o de la luna. La latitud también determina qué estrellas son visibles en tu cielo nocturno. Tanto la latitud como la longitud son además fundamentales para eventos dependientes del tiempo como los eclipses solares y lunares. Esto es especialmente cierto para los eclipses solares si quieres vivir un eclipse solar total. Dicho esto, elegir la ubicación es más fácil que decidir dónde estar. Basta con tomar el lugar que quieras de [Google Earth](https://earth.google.com/web/) u otra fuente de mapas, e introducir los valores en sus etiquetas correspondientes, así,

¡Vamos a Nueva York!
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

Vale, pero ¿qué tal Perth, Australia?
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

Ten en cuenta que las longitudes al oeste del [meridiano de Greenwich](https://en.wikipedia.org/wiki/Prime_meridian) son negativas (por ejemplo, Nueva York, Buenos Aires).

## Establecer la hora

**Etiqueta** | **Descripción** | **Valor por defecto**
:--- | :--- | :---
`<sky-time>` | Etiqueta padre. Contiene todas las etiquetas hijas relacionadas con la fecha o la hora. | N/A
`<sky-date>` | La cadena de fecha y hora local en el formato **AÑO-MES-DÍA HORA:MINUTO:SEGUNDO**/*2021-03-21 13:45:51*. Los valores de hora también se basan en un sistema de 0-23 horas. 0 es las 12 AM y 23 son las 11 PM. | Fecha actual
`<sky-speed>` | El multiplicador de tiempo usado para acelerar los cálculos astronómicos, o para ralentizarlos. | 1.0
`<sky-utc-offset>` | El desfase UTC de esta ubicación. Los valores negativos están al oeste del [meridiano de Greenwich](https://en.wikipedia.org/wiki/Prime_meridian), al contrario que los valores de longitud. **Ten en cuenta que la hora UTC no sigue el horario de verano (DST)** | `round(longitude / 15)`

Establece `<sky-date>` con la **hora local** de la ubicación que hayas elegido, y luego establece `<sky-utc-offset>` para que coincida con esa zona horaria. Por ejemplo, la ciudad de Nueva York está en UTC-4 (verano) o UTC-5 (invierno) — el horario de verano no se aplica automáticamente.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <!-- Configuración de ubicación anterior -->
    <sky-location>
      <sky-latitude>40.7</sky-latitude>
      <sky-longitude>-74.0</sky-longitude>
    </sky-location>

    <!-- ¡Así puedes configurar el desfase UTC! -->
    <sky-time>
      <sky-utc-offset>-4</sky-utc-offset>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

Fíjate en que, una vez más, añadirás la etiqueta padre `<sky-time>` que contiene todas las etiquetas hijas relevantes para nuestros ajustes de tiempo.

Dicho esto, no tienes por qué quedarte con la hora de la máquina local. ¿Por qué no hacemos algo más interesante, como viajar en el tiempo? Tengo entendido que habrá un [eclipse solar](https://eclipse.gsfc.nasa.gov/SEgoogle/SEgoogle2001/SE2024Apr08Tgoogle.html) muy emocionante el [8 de abril de 2024 a la 1:27 PM (13:27 en formato de 24 horas) en Del Rio, Texas](https://nationaleclipse.com/cities_total.html). ¡Vamos a verlo!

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

¿Te perdiste la [Estrella de Navidad](https://www.nasa.gov/feature/the-great-conjunction-of-jupiter-and-saturn)? No, no. No esa. La del año 1226 d. C. Bueno, es una suerte que tengamos una máquina del tiempo y que A-Starry-Sky ahora admita planetas :D.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <sky-date>1226-12-26 21:00:00</sky-date>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

Este viaje en el tiempo es divertido, pero quizá también te interese cambiar la *velocidad* del tiempo. Los ciclos de día y noche a menudo van más rápido en el mundo del juego que en la realidad, o quizá quieras detener el tiempo de forma permanente para capturar un momento concreto para tu iluminación. Para ello, añade la etiqueta `<sky-speed>`.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <!-- Ahora habrá ocho días dentro del juego por cada día real. -->
      <sky-speed>8</sky-speed>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

Por supuesto, si lo haces en un mundo persistente, asegúrate de tener en cuenta el flujo acelerado del tiempo al crear tu HTML. Configurar el HTML dinámico de tu cielo depende de ti, de todos modos.

## Modificar los ajustes atmosféricos

**Etiqueta** | **Descripción** | **Valor por defecto**
:--- | :--- | :---
`<sky-atmospheric-parameters>` | Etiqueta padre. Contiene todas las etiquetas hijas relacionadas con los ajustes atmosféricos. | N/A
`<sky-camera-height>` | La altura de la cámara sobre la Tierra. | 0.0km
`<sky-mie-directional-g>` | Describe cuánta luz se dispersa hacia delante por dispersión Mie, que es el halo blanquecino que se ve alrededor del sol causado por partículas más grandes en la atmósfera. Cuanto mayor sea el mie-directional G, más polvoriento se verá el cielo. | 0.8
`<sky-sun-intensity>` | La intensidad del sol en el shader atmosférico. | 1367.0
`<sky-moon-intensity>` | La intensidad de la luna en el shader atmosférico. | 29.0
`<sky-mie-beta>` | Dependencia del color de la dispersión de la luz para la dispersión Mie, que es principalmente responsable del "resplandor" cerca del sol. La dispersión es bastante uniforme en todas las frecuencias. | rgb(4.44E-3, 4.44E-3, 4.44E-3)
`<sky-rayleigh-beta>` | Dependencia del color de la dispersión de la luz para la dispersión Rayleigh, que es principalmente responsable de la dispersión azul del cielo. Fíjate en que el canal azul tiene la mayor dispersión por defecto. | rgb(5.8e-3, 1.35e-2, 3.31e-2)
`<sky-ozone-beta>` | Dependencia del color de la dispersión de la luz para la capa de ozono, que es fundamental para los azules profundos cerca del atardecer. | rgb(413.470734338, 413.470734338, 2.1112886E-13)
`<sky-atmosphere-height>` | La altura límite a partir de la cual la atmósfera "termina". | 80.0 km
`<sky-radius-of-earth>` | El radio del planeta o de la Tierra. | 6366.7 km
`<sky-rayleigh-scale-height>` | La altura de escala de caída para la dispersión Rayleigh, suponiendo una caída exponencial. La dispersión Rayleigh procede de los gases atmosféricos y por eso tiene una altura de escala mucho mayor. | 8.4
`<sky-mie-scale-height>` | La altura de escala de caída para la dispersión Mie, suponiendo una caída exponencial. La dispersión Mie procede de partículas más grandes, así que tiende a caer más rápido, de ahí un factor de altura característica menor. | 1.25
`<sky-ozone-percent-of-rayleigh>` | El porcentaje de ozono presente en el cielo, que se usa para fijar el retorno de ozono al atardecer. | 6E-7
`<sky-moon-angular-diameter>` | El diámetro angular de la luna tal como aparece en el cielo. | 3.15 grados
`<sky-sun-angular-diameter>` | El diámetro angular del sol tal como aparece en el cielo. | 3.38 grados
`<sky-number-of-atmospheric-lut-ray-steps>` | El número de pasos hasta el borde del cielo que da el trazador de rayos al recoger luz para las LUT atmosféricas. | 60 pasos
`<sky-number-of-atmospheric-lut-gathering-steps>` | El número de pasos angulares dados en cada punto a lo largo del rayo para la dispersión de orden k. | 32 pasos
`<sky-number-of-scattering-orders>` | El número de pasadas de dispersión de orden superior (k) que se hornean en la LUT de inscattering. Valores más altos aumentan la calidad a costa del tiempo de horneado de la LUT. | 4
`<sky-parameters-color-red>` | El componente rojo usado en las etiquetas `<sky-rayleigh-beta>`, `<sky-mie-beta>` y `<sky-ozone-beta>`. | N/A
`<sky-parameters-color-green>` | El componente verde usado en las etiquetas `<sky-rayleigh-beta>`, `<sky-mie-beta>` y `<sky-ozone-beta>`. | N/A
`<sky-parameters-color-blue>` | El componente azul usado en las etiquetas `<sky-rayleigh-beta>`, `<sky-mie-beta>` y `<sky-ozone-beta>`. | N/A

Los parámetros atmosféricos tienen una de las API más extensas de todo el código base. Aunque estos valores pueden usarse para crear cielos personalizados para el desarrollador experto, la mayoría de los usuarios querrán quedarse con los valores por defecto. Algunos de estos valores son especialmente útiles, sin embargo, y bastante fáciles de entender.

Una de las cosas más probables que quieras cambiar es el tamaño del sol y de la luna. En la vida real, el sol tiene un diámetro angular de 0.53 grados y la luna de 0.50 grados. Usar estos valores en el simulador representará mejor la realidad, pero tienden a ser demasiado pequeños en la mayoría de las simulaciones, sobre todo en dispositivos no VR como los monitores. Para cambiar estos valores a unos más grandes o más pequeños, basta con modificar los valores en las etiquetas correspondientes.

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

También podrías querer cambiar tu altura de partida sobre el planeta. Esto se puede establecer fácilmente con la etiqueta `<sky-camera-height>`, aunque el cielo también se adaptará dinámicamente a tu altura a medida que muevas la cámara más arriba o más abajo. Esto fija la altura inicial de la escena, en kilómetros, con una altura máxima de *80km* y una mínima de *0km*.

[Ejemplo de gran altitud](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- Subamos un poco más. El aire es más fino aquí arriba. -->
      <sky-camera-height>20.0</sky-camera-height>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

También podrías querer cambiar la composición de tu atmósfera. Este elemento te da acceso a una variedad de mecanismos diferentes para controlar tus cielos y que luzcan como quieras. Digamos, por ejemplo, que prefieres los valores de Rayleigh que aparecen en [The Mathematics of Rayleigh Scattering](https://www.alanzucconi.com/2017/10/10/atmospheric-scattering-3/) en lugar de nuestros valores nativos (5.8e-3, 1.35e-2, 3.31e-2) -> (5.19E-3, 1.21E-2, 2.96E-2), y que quieres usar un beta de 4.44E-3 -> 2E-3; podrías sustituirlos fácilmente en el código.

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

Eso no es muy emocionante, sin embargo. Digamos que queremos algo un poco más alocado. Sigamos el trabajo de [Physically Based Rendering of the Martian Atmosphere](https://elib.dlr.de/86477/1/Collienne_GI_VRAR_2013.pdf) ¡y vayamos a Marte! Aquí intercambian el uso de Rayleigh y Mie, así que probablemente deberíamos intercambiar también sus alturas características. La mayor parte de la dispersión en Marte procede de la dispersión Mie de partículas grandes, con una atmósfera muy fina. En consecuencia, podemos prácticamente desactivar mie (rayleigh) e intercambiar también sus alturas características. Deberíamos cambiar también el radio del planeta y quizá querer intercambiar la altura atmosférica por valores mejores para el trazador de rayos.

[Ejemplo de Marte](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- Fíjate en que Marte dispersa más la luz roja -->
      <sky-rayleigh-beta>
        <sky-parameters-color-red>50E-3</sky-parameters-color-red>
        <sky-parameters-color-green>34E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>14E-3</sky-parameters-color-blue>
      </sky-rayleigh-beta>
      <sky-rayleigh-scale-height>11.0</sky-rayleigh-scale-height>

      <!-- Algunos cambios en mie también ayudan -->
      <sky-mie-directional-g>0.9</sky-mie-directional-g>
      <sky-mie-beta>
        <sky-parameters-color-red>1.8E-3</sky-parameters-color-red>
        <sky-parameters-color-green>1.8E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>1.8E-3</sky-parameters-color-blue>
      </sky-mie-beta>
      <sky-mie-scale-height>2.0</sky-mie-scale-height>

      <!-- Asegúrate de desactivar el ozono -->
      <sky-ozone-percent-of-rayleigh>0.0</sky-ozone-percent-of-rayleigh>

      <!-- Bueno, en nuestro caso, Marte... -->
      <sky-radius-of-earth>3389.5</sky-radius-of-earth>
      <sky-atmosphere-height>80.0</sky-atmosphere-height>

      <!-- El sol es más pequeño y a la luna podemos eliminarla por completo -->
      <sky-sun-angular-diameter>0.35</sky-sun-angular-diameter>
      <sky-moon-angular-diameter>0.0</sky-moon-angular-diameter>
      <sky-sun-intensity>590.0</sky-sun-intensity>
      <sky-moon-intensity>0.0</sky-moon-intensity>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

También puedes ajustar el número de pasos de rayos de las LUT, aunque los valores por defecto ya están cerca del óptimo y los cambios rara vez se notan.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- Más bajo para el rendimiento, más alto para la precisión (los valores por defecto, 60 y 32, sirven en la mayoría de los casos) -->
      <sky-number-of-atmospheric-lut-ray-steps>60</sky-number-of-atmospheric-lut-ray-steps>
      <sky-number-of-atmospheric-lut-gathering-steps>32</sky-number-of-atmospheric-lut-gathering-steps>
      <sky-number-of-scattering-orders>4</sky-number-of-scattering-orders>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

## Modificar los valores por defecto de la iluminación

**Etiqueta** | **Descripción** | **Valor por defecto**
:--- | :--- | :---
`<sky-lighting>` | Etiqueta padre. Contiene todas las etiquetas hijas relacionadas con la iluminación de la escena. | N/A
`<sky-sun-intensity>` | Multiplicador de intensidad para la luz solar; sirve para aclarar o atenuar la intensidad de la luz direccional solar. | 1.0
`<sky-moon-intensity>` | Multiplicador de intensidad para la luz lunar; sirve para aclarar o atenuar la intensidad de la luz direccional lunar. | 1.0
`<sky-ambient-intensity>` | Multiplicador de intensidad para la luz ambiental; sirve para aclarar o atenuar la intensidad del sistema de luz ambiental. | 1.0
`<sky-minimum-ambient-lighting>` | La cantidad mínima de luz ambiental en el sistema. | 0.01
`<sky-maximum-ambient-lighting>` | La cantidad máxima de luz ambiental en el sistema. | INF
`<sky-atmospheric-perspective-type>` | Puede establecerse en *normal*, *advanced* o *none*. Necesario para la niebla de escena. *normal* usa el modelo de niebla exponencial original; *advanced* usa un modelo basado en Preetham para una mejor variación de color en el horizonte, a costa de mayor carga para la GPU. | normal
`<sky-atmospheric-perspective-density>` | Solo para niebla *normal*. Controla el parámetro de densidad de la niebla exponencial de la escena. El color se establece automáticamente a partir de la iluminación de la escena. Se ignora si el tipo de niebla de la escena es *advanced* | 0.007
`<sky-atmospheric-perspective-distance-multiplier>` | Solo para niebla *advanced*. Multiplica la distancia a la niebla en el modelo de niebla advanced. | 2.0
`<sky-ground-color>` | Etiqueta padre. Contiene las etiquetas `<sky-ground-color-{color-channel}>` que describen el color base del suelo para la iluminación reflectante de la superficie. | N/A
`<sky-ground-color-red>` | Describe los cambios del canal de color **rojo** en las etiquetas `<sky-ground-color>`. | 66
`<sky-ground-color-green>` | Describe los cambios del canal de color **verde** en las etiquetas `<sky-ground-color>`. | 44
`<sky-ground-color-blue>` | Describe los cambios del canal de color **azul** en las etiquetas `<sky-ground-color>`. | 2
`<sky-shadow-camera-resolution>` | La resolución, en píxeles, de la cámara de iluminación directa que produce las sombras. Valores más altos producen sombras de mayor calidad a costa de más código. | 2048
`<sky-shadow-camera-size>` | El tamaño del área de la cámara que proyecta sombras. Tamaños mayores cubren más área con sombras, pero también causan problemas de aliasing al repartir cada píxel de la cámara sobre un área más amplia. | 32.0
`<sky-sun-bloom>` | Etiqueta padre; contiene todas las propiedades del pase de bloom del sol. | N/A
`<sky-moon-bloom>` | Etiqueta padre; contiene todas las propiedades del pase de bloom de la luna. | N/A
`<sky-bloom-enabled>` | Activa (true) o desactiva (false) el bloom en este objeto astronómico. | true
`<sky-bloom-exposure>` | Cambia el parámetro de exposición del filtro de bloom: la cantidad por la que se multiplica la luz que vuelve a la cámara. | 1.0
`<sky-bloom-threshold>` | Cambia el parámetro de umbral del filtro de bloom: la intensidad mínima necesaria para activar el bloom. | {sun: 4.0, moon: 1.5}
`<sky-bloom-strength>` | Cambia el parámetro de intensidad del filtro de bloom: cuánto "florece" la luz en los píxeles seleccionados. | {sun: 0.05, moon: 0.9}
`<sky-bloom-radius>` | Cambia el parámetro de radio del filtro de bloom: la distancia sobre la que se extiende el filtro. | {sun: 0.0, moon: 1.4}

Las etiquetas de iluminación del cielo sirven para controlar atributos de la iluminación directa e indirecta de la escena. En la versión 1.0.0, el cielo redujo el número de luces direccionales de 2 (sol y luna) a 1 (solo una, para la fuente de luz más dominante). La luz direccional siempre se centra en la cámara del usuario y crea sombras alrededor de esa cámara. Aunque la luz direccional puede admitir varios tipos de sombra, esta biblioteca no es el lugar para controlarlo. En su lugar, el tipo de sombra se establece en la etiqueta `<a-scene>`, como se describe [aquí](https://aframe.io/docs/1.2.0/components/light.html#adding-real-time-shadows). Es decir, puedes establecer los valores en cualquiera de los siguientes.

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

Por desgracia, en el momento de escribir esto, A-Frame todavía no admite los variance shadow maps, aunque hay un issue abierto al respecto. Además, el tipo de sombra que elijas para la iluminación del sol y de la luna será también el tipo de sombra de todas las demás luces de tu escena, así que tenlo en cuenta al elegir tus sombras.

También puedes controlar la calidad de las sombras mediante el tamaño y la resolución de la cámara de sombras. Aumentar el tamaño cubre más de la escena; aumentar la resolución afila el resultado, pero ambas opciones tienen un coste para la GPU, así que equilíbralas según tus necesidades. También conviene desactivar las sombras en mallas de entorno grandes, ya que a menudo quedan fuera del frustum y producen un borde de sombra cuadrado y feo.

```html
<a-scene shadow="type: pcfsoft">
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Aumenta el tamaño para proyectar sombras más lejos de la cámara -->
      <sky-shadow-camera-size>120</sky-shadow-camera-size>
      <!-- Aumenta la resolución para mantener las sombras nítidas con tamaños mayores -->
      <sky-shadow-camera-resolution>4096</sky-shadow-camera-resolution>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Una vez que las sombras de tu escena estén perfectas, probablemente también quieras ajustar el color de tu "suelo". A-Starry-Sky admite ahora una configuración de iluminación hemisférica triple que usa una convolución sobre los colores del cielo combinada con un modelo de dispersión de luz en el suelo, en un hilo de CPU independiente mediante web workers. Sin embargo, el color por defecto del suelo es marrón. Quizá tengas un campo de hierba o un océano azul cerúleo. Para establecer el color de tu suelo, puedes usar la etiqueta `<sky-ground-color>` junto con sus etiquetas hijas de canal de color. Digamos que queremos establecer el suelo en un verde brillante para un campo de hierba exuberante.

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

Fíjate en que los valores anteriores se normalizan entre 0 y 255. Así, la combinación r, g, b 0, 0, 0 es negro y 255, 255, 255 es blanco. Es posible que el color anterior sea también un poco brillante, haciendo que el suelo parezca "brillar" con la menor luz. Para atenuar este efecto, basta con oscurecer un poco el color.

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

Dicho esto, si alguno de tus canales de color supera 255, por desgracia no hay forma por ahora de "reforzar el color" ni de hacer que el suelo "brille en la oscuridad". Además, el color del suelo es constante en todos los puntos, así que si tienes varios colores en tu escena, probablemente sea mejor elegir uno que esté en el punto medio de todos los demás.

Además del soporte para la iluminación del suelo, ahora puedes controlar directamente las intensidades de la iluminación directa y de la iluminación ambiental. Cambiar la intensidad del sol o de la luna es fácil: basta con usar un múltiplo del valor por defecto para indicar cuánto más brillante o más tenue quieres ese cuerpo astronómico. También puedes usar el mismo método para amplificar o atenuar la intensidad ambiental y aumentar o reducir la cantidad de luz ambiental en la escena.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Hagamos que el sol sea el doble de brillante -->
      <sky-sun-intensity>2.0</sky-sun-intensity>

      <!-- Pero hagamos que la luna sea la mitad de brillante -->
      <sky-moon-intensity>0.5</sky-moon-intensity>

      <!-- Pero tengamos diez veces la cantidad de luz ambiental -->
      <sky-ambient-intensity>10.0</sky-ambient-intensity>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

También puede que quieras controlar el suelo o el techo de la luz ambiental, para asegurarte de que siempre hay una cierta cantidad de luz, o una cantidad máxima de luz.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Aclaremos un poco las cosas -->
      <sky-minimum-ambient-lighting>0.5</sky-minimum-ambient-lighting>

      <!-- Pero sin pasarnos. -->
      <sky-maximum-ambient-lighting>1.0</sky-maximum-ambient-lighting>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

En algún momento, quizá quieras cambiar los parámetros de los efectos de bloom añadidos al sol o a la luna en el cielo. *a-starry-sky* usa el [Unreal Bloom Pass](https://threejs.org/examples/webgl_postprocessing_unreal_bloom.html) de THREE.JS. La intensidad de todos los objetos astronómicos se controla por separado con las etiquetas padre `<sky-sun-bloom>` y `<sky-moon-bloom>`, respectivamente. Las etiquetas hijas de estas controlan las características del bloom.

Empecemos cambiando algunos parámetros.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Atenuemos un poco el sol -->
      <sky-sun-bloom>
        <sky-bloom-strength>0.1</sky-bloom-strength>
        <sky-bloom-radius>0.1</sky-bloom-radius>
      </sky-sun-bloom>

      <!-- Pero también aumentemos la intensidad de la luna -->
      <sky-moon-bloom>
        <sky-bloom-strength>2.0</sky-bloom-strength>
        <sky-bloom-radius>1.0</sky-bloom-radius>
        <sky-bloom-threshold>0.0</sky-bloom-threshold>
      </sky-moon-bloom>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Pero también podemos desactivar el bloom por completo, lo que reduce un poco la carga de la GPU.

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

El último elemento de la iluminación del cielo que probablemente quieras cambiar es la densidad de la perspectiva atmosférica. *a-starry-sky* incluye dos modelos de niebla distintos según tus necesidades.
Para sistemas de gama baja, admite la perspectiva atmosférica exponencial básica, que recoge luz de todo el cielo en un web worker y luego la aplica como una niebla exponencial normal. Para controlar el parámetro de densidad de la iluminación exponencial, usa la etiqueta `<sky-atmospheric-perspective-density>`. Los valores iniciales están fijados altos para proporcionar una perspectiva atmosférica notable, incluso en escenas pequeñas, así que quizá quieras reducir el valor desde su valor por defecto de *0.007*. Asegúrate también de establecer el tipo de perspectiva actual en *normal* en la etiqueta `<sky-atmospheric-perspective-type>`.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- aunque el valor por defecto es 0.007, la densidad de la perspectiva atmosférica es muy caprichosa de cambiar, así que solo hacen falta pequeños ajustes. -->
      <sky-atmospheric-perspective-type>normal</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-density>0.003</sky-atmospheric-perspective-density>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Para sistemas de gama alta, en cambio, puedes simular un shader atmosférico basado en Preetham que da más variedad a los colores del horizonte en lugar de los colores constantes del modo *normal*. La solución proporcionada no coincide exactamente con la iluminación de cielo basada en Elek que usa el cielo, debido a las limitaciones del shader de niebla de *Three.js*, pero supone una mejora notable respecto a la perspectiva atmosférica original. Para activar el modelo de iluminación avanzado, basta con introducir el valor *advanced* en la etiqueta `<sky-atmospheric-perspective-type>`. Al igual que con `<sky-atmospheric-perspective-density>`, puedes multiplicar la distancia del modelo de iluminación *advanced* usando `<sky-atmospheric-perspective-distance-multiplier>`, que multiplica todas las distancias del modelo basado en Preetham por la cantidad que indiques. Los valores iniciales están fijados altos para proporcionar una perspectiva atmosférica notable, incluso en escenas pequeñas, así que quizá quieras reducir el valor desde su valor por defecto de *2.0*.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- aunque el valor por defecto es 2.0, el multiplicador de distancia atmosférica en el modelo advanced puede reducirse a 1.0 si queremos un efecto menos dramático. -->
      <sky-atmospheric-perspective-type>advanced</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-distance-multiplier>1.0</sky-atmospheric-perspective-distance-multiplier>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Por último, puedes desactivar toda la perspectiva atmosférica estableciendo el valor de la etiqueta `<sky-atmospheric-perspective-type>` en *none*.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Desactiva la perspectiva atmosférica -->
      <sky-atmospheric-perspective-type>none</sky-atmospheric-perspective-type>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

## Iluminar el mundo bajo el cielo

El cielo no solo cuelga sobre tu escena: también la ilumina. Las nubes proyectan sombras sobre el suelo y el mar, la luz ambiental toma el color de las nubes (gris bajo un cielo cubierto, no azul de cielo despejado), y la aurora da un resplandor verde a una noche oscura. Todo esto es automático y no necesita etiquetas. Las sombras de las nubes se hornean en un mapa de dos cascadas que los materiales iluminados de three (standard, physical, phong, lambert, toon) leen sin coste adicional, de modo que las primitivas de A-Frame y los modelos cargados reciben las sombras sin ayuda. Un material puede optar por no hacerlo con `material.userData.starryWorldLighting = false`.

Para las cosas que dibujan el mundo por sí mismas, como **a-water** y **a-faraway-land**, el cielo publica `StarrySky.worldLighting`: uniforms en vivo (introdúcelos en un material por referencia), un fragmento GLSL, `THREE.ShaderChunk.starry_world_lighting_pars`, con `starryCloudDominantShadow(worldPosition)` y `starryCloudySkyRadiance(direction, clearSky)` para los reflejos, y un color `cloudSkyTint` por el que multiplicar cualquier cosa construida a partir de un modelo de cielo despejado. Un evento `starry-sky-world-lighting-ready` en el documento se dispara una vez que se hornean las primeras sombras. El coste y el detalle del mapa de sombras se ajustan con `<sky-cloud-shadow-resolution>`.

## Activar la aurora boreal

*Activar la aurora añade un coste moderado a tu cielo. Como las nubes, se recorre una vez por fotograma y se vuelca en un mapa del cielo, que comparten la cúpula celeste, la luna y ambos ojos en VR.*

**Etiqueta** | **Descripción** | **Valor por defecto**
:--- | :--- | :---
`<sky-aurora>` | Etiqueta padre. Obligatoria para activar la aurora. Contiene todas las etiquetas hijas relacionadas con la aurora. | N/A
`<sky-aurora-activity>` | La intensidad de la exhibición, como índice Kp planetario: 0 para una noche tranquila hasta 9 para una tormenta extrema, con cualquier valor intermedio. Las tormentas más fuertes son más brillantes (unas once veces más brillantes en 9 que en 2), más rápidas, más plegadas y más rojizas, con una franja rosada en la base de las cortinas. Por encima de Kp 1, las subtormentas llegan cada pocos minutos: un arco se ilumina, se rompe en rayos veloces y se desvanece en parches pulsantes que parpadean. La aurora también ilumina la escena con un resplandor verde en las noches oscuras, y sus cimas se vuelven violetas donde se elevan hacia la luz solar en el crepúsculo. La aurora siempre cuelga sobre ti; las cortinas solo se orientan para correr hacia el este y el oeste magnéticos de tu `<sky-location>`. Este valor se lee en cada fotograma, así que puede cambiarse mientras el cielo se ejecuta. | 5
`<sky-molecular-oxygen-color>` | Sustituye el color de la aurora verde, la luz de 557.7 nm del oxígeno atómico a entre 100 y 200 kilómetros de altura (la etiqueta conserva su antiguo nombre). Usa las tres etiquetas de color hijas *sky-aurora-color-red*, *sky-aurora-color-green* y *sky-aurora-color-blue*. Omítela para usar el color de la línea de emisión real. | La línea de 557.7 nm
`<sky-molecular-oxygen-intensity>` | Escala la aurora verde. El valor por defecto es el brillo físico; 4.0 lo duplica y 0.0 la apaga. | 2.0
`<sky-atomic-oxygen-color>` | Sustituye el color de la aurora roja, la luz de 630 nm del oxígeno atómico a entre 200 y 400 kilómetros de altura, que se ve por encima de la verde y domina en las grandes tormentas. Usa las mismas tres etiquetas de color hijas. | La línea de 630 nm
`<sky-atomic-oxygen-intensity>` | Escala la aurora roja frente a su brillo físico. | 0.3
`<sky-nitrogen-color>` | Sustituye el color de la franja magenta en la base de las cortinas, luz del nitrógeno por debajo de 100 kilómetros, visible en exhibiciones intensas. Usa las mismas tres etiquetas de color hijas. | Las bandas de nitrógeno
`<sky-nitrogen-intensity>` | Escala la franja de nitrógeno frente a su brillo físico. | 4.0
`<sky-aurora-raymarch-steps>` | Controla cuántos pasos da el ray marcher a través de la aurora. Cada paso es barato, y más pasos dan bordes de cortina más nítidos cerca del horizonte. | 32 (pasos)
`<sky-aurora-color-red>` | Describe los cambios del canal de color **rojo** en las etiquetas `<sky-nitrogen-color>`, `<sky-molecular-oxygen-color>` y `<sky-atomic-oxygen-color>`, de 0 a 255. | N/A
`<sky-aurora-color-green>` | Describe los cambios del canal de color **verde** en las mismas etiquetas, de 0 a 255. | N/A
`<sky-aurora-color-blue>` | Describe los cambios del canal de color **azul** en las mismas etiquetas, de 0 a 255. | N/A
`<sky-nitrogen-cutoff>`, `<sky-molecular-oxygen-cutoff>`, `<sky-atomic-oxygen-cutoff>`, `<sky-aurora-cutoff-distance>` | Ya no se usan. Ajustaban la aurora antigua y se aceptan pero se ignoran. | N/A

La aurora ofrece algunos de los fondos más hermosos de la naturaleza. Las partículas cargadas del sol, dirigidas por el campo magnético terrestre hacia un anillo alrededor de cada polo magnético, golpean la alta atmósfera y la hacen brillar. El resplandor cuelga en cortinas de un kilómetro más o menos de grosor y miles de kilómetros de largo, a lo largo de las líneas de campo, con un borde inferior nítido donde las partículas se detienen.

La aurora no está activada por defecto. *Debes añadir la etiqueta `<sky-aurora>` para activarla.*

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-aurora>
      <!-- Una tormenta fuerte -->
      <sky-aurora-activity>7</sky-aurora-activity>
    </sky-aurora>
  </a-starry-sky>
</a-scene>
```

Los colores aún pueden cambiarse, sean realistas o no. Para una aurora azul fría sin cima roja ni franja, prueba lo siguiente.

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

## Activar halos, perros del sol y arcos

Cuando un cirro de hielo fino y alto (cirrostratus) vela el cielo, el sol y la luna crecen anillos, manchas brillantes y arcos. Esto es luz solar desviada por cristales de hielo hexagonales, y A-Starry-Sky la dibuja a partir de la óptica real: `src/python/halo-baker/` traza rayos de luz a través de miles de cristales, con la dispersión del hielo, y empaqueta el resultado en `assets/halos/halo-atlas.webp`.

*Los halos son baratos. Cuestan una unidad de textura extra sin importar cuántos arcos dibujen, y una consulta por píxel de la cúpula celeste.*

**Etiqueta** | **Descripción** | **Valor por defecto**
:--- | :--- | :---
`<sky-halos>` | Etiqueta padre. Obligatoria para activar los halos. Contiene todas las etiquetas hijas relacionadas con los halos. | N/A
`<sky-halo-temperature>` | La temperatura, en °C, a la que creció el hielo. Decide qué forma de cristal creció, y por tanto qué halos hay: las placas (perros del sol, el círculo parhélico, el arco circunzenital) crecen justo por debajo del punto de congelación y alrededor de −15 °C; las columnas (arcos tangentes) alrededor de −4 a −10 °C; y las columnas otra vez, con algunas placas gruesas, por debajo de unos −22 °C, que es donde vive el cirro. Es aproximado, y queda a tu elección explorarlo: la respuesta real también depende de cuánto esté saturado el aire. Sin ella, y sin una etiqueta de exhibición o de cristales, solo se ven los anillos. Este valor se lee en cada fotograma. | No definido
`<sky-halo-turbulence>` | Cuánta turbulencia hay en el aire, de 0 a 1. Las placas y las columnas solo se mantienen alineadas en aire en calma. Con turbulencia se revuelven, y solo sobreviven los anillos, que no necesitan alineación. Este valor se lee en cada fotograma. | 0
`<sky-halo-crystal-size>` | El diámetro de los cristales en micrómetros. Los cristales pequeños difuminan la luz y son demasiado ligeros para mantenerse alineados: por debajo de unos 25 µm todos los halos se desvanecen, y los perros del sol y los arcos necesitan cristales más grandes que los anillos (alrededor de 45 µm en adelante para la intensidad completa). Este valor se lee en cada fotograma. | 50 (µm)
`<sky-halo-display>` | Qué halos mostrar, ya que los cielos reales rara vez muestran todos los halos a la vez: `ring` para el halo de 22° y un halo de 46° tenue; `sundogs` para los perros del sol, el círculo parhélico y el arco circunzenital sobre un anillo tenue; `arcs` para los arcos tangentes y el halo circunscrito sobre un anillo tenue; o `mixed` para todos ellos juntos. Sustituye la mezcla que calcula `<sky-halo-temperature>`, y las tres etiquetas de cristales siguientes sustituyen su parte de ella. | No definido (los anillos, salvo que se dé una temperatura)
`<sky-halo-ice-cloud>` | Cuánto cirro de hielo fino y alto hay, de 0 a 1. Los halos son luz solar desviada por hielo, así que este valor escala a todos ellos, y 0 es un cielo sin ninguno. Este valor se lee en cada fotograma, así que puede cambiarse mientras el cielo se ejecuta: súbelo gradualmente a medida que se acerca un frente, que es el clásico pronóstico de halos. | 0.6
`<sky-halo-intensity>` | Escala todos los halos, del sol y de la luna por igual. | 1.0
`<sky-halo-random-crystals>` | Cuánto del hielo gira en direcciones aleatorias. Forma el **halo de 22°**, nítido y rojizo en su borde interior, y el **halo de 46°**, más tenue. | 1.0 (desde `<sky-halo-display>`)
`<sky-halo-plate-crystals>` | Cuánto del hielo son placas planas que caen con la cara hacia abajo. Forman los **perros del sol** a ambos lados del sol, el **círculo parhélico** blanco que cruza el cielo a la altura del sol, y el **arco circunzenital**, una sonrisa de arcoíris que cuelga sobre un sol bajo. | 0.0 (desde `<sky-halo-display>`)
`<sky-halo-column-crystals>` | Cuánto del hielo son columnas tumbadas de lado. Forman los **arcos tangentes superior e inferior**, que crecen hasta convertirse en el **halo circunscrito** cuando el sol está por encima de 30°. | 0.0 (desde `<sky-halo-display>`)
`<sky-halo-sun-intensity>` | Escala solo los halos del sol, además de `<sky-halo-intensity>`. Los halos del sol y los de la luna se establecen por separado, y cualquiera de ellos puede apagarse (0) o subirse. | 1.0
`<sky-halo-moon-intensity>` | Escala solo los halos de la luna, además de `<sky-halo-intensity>`. Son casi incoloros, como lo son para el ojo humano, y toman su luz de la luna, así que siguen su fase y desaparecen en un eclipse lunar. Físicamente, los halos de la luna son los más fáciles de ver: el mismo hielo desvía la luz lunar igual que la solar, pero contra un cielo oscuro, para ojos adaptados a la oscuridad, sin deslumbramiento a su lado. Así, una noche puede mostrar un halo lunar nítido bajo un velo que el sol del mediodía no podría iluminar, y subir este valor por encima de 1 es realista. | 0.3
`<sky-halo-moon-display>` | Las mismas opciones que `<sky-halo-display>`, pero solo para la luna. Sin ella, la luna muestra lo que muestra el sol, incluidas las etiquetas de cristales. | Igual que `<sky-halo-display>`

Los halos necesitan que el cuerpo esté iluminando el hielo, así que se desvanecen a medida que el sol o la luna se hunden bajo el horizonte, y un sol bajo los vuelve rojizos. Los perros del sol y los arcos dependen de la altura del sol: un perro del sol se sitúa a 22° de un sol en el horizonte y se aleja hacia fuera a medida que el sol sube, atenuándose hasta desaparecer por encima de 60°. Esto ya está horneado, así que no tienes que hacer nada para obtenerlo.

Las nubes delante de un halo lo ocultan, igual que en el cielo real, así que los halos funcionan bien bajo `<sky-clouds>` con una cobertura baja y un tipo estratos o cúmulos.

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

Para mover el atlas, usa `<sky-halo-atlas>` en un directorio de recursos, o el atributo *halo-path* (ver más abajo). Para volver a hornearlo, para más muestras o para cristales distintos, ejecuta `src/python/halo-baker/run.sh`. Hay un README allí, y `./run.sh --selftest` comprueba que los halos aparezcan donde la óptica dice que deberían.

## Activar las nubes

*ADVERTENCIA: Activar las nubes añade un coste real a tu cielo: son volumétricas y se recorren con ray marching. Se recorren una vez por fotograma, la mitad de los texels cada vez en un tablero de ajedrez, hacia un mapa del cielo a media resolución y se afinan con el tiempo mediante anti-aliasing temporal, de modo que la cúpula celeste, el sol, la luna y ambos ojos en VR comparten una sola pasada.*

**Etiqueta** | **Descripción** | **Valor por defecto**
:--- | :--- | :---
`<sky-clouds>` | Etiqueta padre. Obligatoria para activar las nubes. Contiene todas las etiquetas hijas relacionadas con las nubes del cielo. | N/A
`<sky-cloud-coverage>` | La fracción del cielo cubierta por nubes, mirando directamente hacia arriba. | 70 (por ciento)
`<sky-cloud-type>` | El tipo de nube, de 0 a 1: 0 estratos, 0.25 estratocúmulos, 0.5 cúmulos, 0.75 cúmulos congestus, 1 cumulonimbos. Los valores intermedios mezclan los tipos vecinos, y el tipo deriva un poco por el cielo. | 0.5
`<sky-cloud-start-height>` | El nivel de condensación, en metros: donde se asientan las bases de los cúmulos. Otros tipos de nube fijan sus propias bases y alturas en relación con él (los estratos se forman más bajos, los cumulonimbos crecen hasta unos 11 km). | 1000 (metros)
`<sky-cloud-end-height>` | La altura, en metros, por encima de la cual no se forma ninguna nube. | 12000 (metros)
`<sky-cloud-fade-out-start-percent>` | La densidad de las nubes empieza a *desvanecerse* hacia cero en este *porcentaje* de la altura del tipo de nube. | 90 (por ciento)
`<sky-cloud-fade-in-end-percent>` | Lo suave que es la base de la nube: la densidad aparece gradualmente a lo largo de una cuarta parte de este *porcentaje* de la altura del tipo de nube. | 10 (por ciento)
`<sky-cloud-velocity-x>` | La componente x de la velocidad de las nubes. Las nubes se mueven con tu posición, pero esto hará que se desplacen sobre tu cabeza por sí solas. | 40
`<sky-cloud-velocity-y>` | La componente y (o en realidad z) de la velocidad de las nubes. Las nubes se mueven con tu posición, pero esto hará que se desplacen sobre tu cabeza por sí solas. | 40
`<sky-cloud-start-seed>` | Semilla aleatoria usada para fijar el ruido de nubes actual sobre tu cabeza; si no se establece, su valor por defecto es una variación de la marca de fecha y hora actual. | *Date.now() % (86400 * 365)*.
`<sky-cloud-raymarch-steps>` | Cuántos pasos de ray marching cruzan un cúmulo de 1.5 km. Los pasos crecen con la distancia, así que las nubes lejanas cuestan menos. | 32 (pasos)
`<sky-cloud-cutoff-distance>` | La distancia, en metros, a la que las nubes se han desvanecido por completo. Las nubes siguen la curvatura de la Tierra hasta el horizonte y se adelgazan en el último 40% de esta distancia en lugar de terminar en una pared. | 160000 (metros)
`<sky-mid-cloud-coverage>` | La fracción del cielo cubierta por una segunda capa de nivel medio, por encima de la primera. 0 la desactiva. | 0 (por ciento)
`<sky-mid-cloud-type>` | El tipo de nube de nivel medio, de 0 a 1: 0 altocúmulos, pequeñas celdas agrupadas en balsas e hileras a través del viento; 1 altoestratos, una lámina gris y suave a través de la cual el sol brilla como a través de cristal esmerilado. Los valores intermedios mezclan ambos. | 0
`<sky-mid-cloud-height>` | La base de la capa de nivel medio, en metros. Las nubes de nivel medio viven entre 2 y 7 km de altura. | 4000 (metros)
`<sky-cloud-resolution>` | Un multiplicador, de 0.5 a 3, sobre la resolución a la que se recorren las nubes. Más alto es más nítido y estable, pero costoso: el tiempo de recorrido crece con su cuadrado, así que 1.5 cuesta alrededor del doble que 1. | 1
`<sky-cloud-shadow-resolution>` | Un multiplicador, de 0.25 a 2.5, sobre la resolución del mapa en el que se hornean las sombras de las nubes sobre el suelo (una cascada de 8 km y otra de 90 km; 1 equivale a 768 texels por lado). El horneado crece con su cuadrado. Se hornea unas pocas filas por fotograma, más cuando el sol o la luna se mueven deprisa (un `<sky-speed>` alto), así que con velocidades altas del cielo este es el control que hay que bajar. | 1

Las nubes siguen siendo la parte más pesada del cielo. Si tienes problemas de frecuencia de imagen, reduce `<sky-cloud-raymarch-steps>`, `<sky-cloud-cutoff-distance>` o `<sky-cloud-resolution>` (o `<sky-cloud-shadow-resolution>` con un `<sky-speed>` alto); si tienes GPU de sobra, subir `<sky-cloud-resolution>` las afila y estabiliza sus bordes.

Al mismo tiempo, las nubes son increíblemente chulas y he querido añadirlas a A-Starry-Sky desde que creé la biblioteca. Un rayo deja de recorrer la nube cuando la nube que tiene delante ya es opaca, así que un cielo cubierto es más barato que uno con nubes dispersas. La capa de nivel medio añade a la factura: los altocúmulos cuestan poco, un cielo cubierto de altoestratos alrededor de un tercio más. Por supuesto, si no quieres nubes, desactivarlas por completo es tu mejor opción.

Para activar las nubes, tienes que añadir la etiqueta padre `<sky-clouds>` dentro de `<a-starry-sky>`. Una vez añadidas las nubes, lo más probable es que quieras cambiar la cobertura de nubes, con la etiqueta `<sky-cloud-coverage>`, que se corresponde aproximadamente con la cantidad del cielo cubierta de nubes. También puede que quieras controlar su velocidad mientras cruzan el cielo.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Reduce la cantidad de nubes visibles -->
      <sky-cloud-coverage>25.0</sky-cloud-coverage>

      <!-- Velocidad de las nubes en la dirección x -->
      <sky-cloud-velocity-x>22.0</sky-cloud-velocity-x>

      <!-- Velocidad de las nubes en la dirección y -->
      <sky-cloud-velocity-y>-150.0</sky-cloud-velocity-y>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

También puede que quieras controlar algunas de las propiedades visibles de la nube, como el tipo de nube o a qué altura empiezan a formarse. Cada tipo fija su propia base y profundidad en relación con `<sky-cloud-start-height>`, el nivel de condensación: los estratos se forman más bajos, y los cumulonimbos crecen hacia `<sky-cloud-end-height>`. Las nubes también se pintan sobre la superficie de los elementos del sol y la luna y de la cúpula celeste, pero no forman parte del renderizador de niebla, así que, por desgracia, nunca tendrás montañas cubiertas de nubes, ni niebla...

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Cúmulos congestus imponentes -->
      <sky-cloud-type>0.75</sky-cloud-type>

      <!-- Las nubes están realmente, realmente, realmente bajas -->
      <sky-cloud-start-height>500.0</sky-cloud-start-height>

      <!-- Bases de nube nítidas y planas: la densidad aparece gradualmente a lo largo de una cuarta parte de este porcentaje de la altura de la nube. -->
      <sky-cloud-fade-in-end-percent>4.0</sky-cloud-fade-in-end-percent>

      <!-- Cimas suaves: la densidad empieza a desvanecerse en este porcentaje de la altura de la nube. -->
      <sky-cloud-fade-out-start-percent>80.0</sky-cloud-fade-out-start-percent>

      <!-- Fija la 'semilla' inicial de las nubes, que normalmente se basa en la fecha y hora actuales. Hacer esto permite que tu cielo tenga el mismo aspecto cada vez que arranques, para un mayor control artístico. -->
      <sky-cloud-start-seed>400</sky-cloud-start-seed>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

Los cielos reales suelen estar en capas, así que una segunda capa de nubes de nivel medio puede situarse por encima de la primera, a 2 y 7 km de altura. Está desactivada hasta que le des algo de cobertura. Los altocúmulos proyectan sombras suaves sobre las nubes que tienen debajo, difuminadas cuanto más caen, y siguen iluminadas unos minutos más después de la puesta de sol, brillando de rosa sobre los cúmulos que se oscurecen.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Cúmulos de buen tiempo... -->
      <sky-cloud-coverage>30.0</sky-cloud-coverage>
      <sky-cloud-type>0.5</sky-cloud-type>

      <!-- ...bajo un cielo de escamas de altocúmulos, a 4 km de altura. Sube el tipo hacia 1 para la lámina gris de un frente que avanza. -->
      <sky-mid-cloud-coverage>50.0</sky-mid-cloud-coverage>
      <sky-mid-cloud-type>0.0</sky-mid-cloud-type>
      <sky-mid-cloud-height>4000.0</sky-mid-cloud-height>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

Fuera de esto, la mayor parte del código asociado a esta etiqueta controla los mecanismos de ray marching, que por desgracia son bastante estrictos y tienen el mismo propósito general que en el shader de la aurora boreal.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- ¡¿Qué tipo de GPU aterradora tienes?! -->
      <!-- <sky-cloud-raymarch-steps>128</sky-cloud-raymarch-steps> -->
      <!-- Ah, sí, yo también... Aunque ahora va un poco a trompicones... -->
      <sky-cloud-raymarch-steps>32</sky-cloud-raymarch-steps>

      <!-- Reducir esta distancia ayudará a aliviarlo, al menos un poco -->
      <sky-cloud-cutoff-distance>10000</sky-cloud-cutoff-distance>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

## Ajustar la Vía Láctea

A diferencia de la aurora y las nubes, la Vía Láctea está **activada por defecto** —un cielo nocturno sin la banda galáctica es el caso raro—, así que solo necesitas la etiqueta `<sky-milky-way>` si quieres ajustar la banda o desactivarla.

**Etiqueta** | **Descripción** | **Valor por defecto**
:--- | :--- | :---
`<sky-milky-way>` | Etiqueta padre. Contiene todas las etiquetas hijas relacionadas con la Vía Láctea. No es obligatoria, ya que la Vía Láctea está activada por defecto. | N/A
`<sky-milky-way-enabled>` | Si dibujar o no la banda galáctica. Ponla en *false* para apagarla, lo que además evita descargar las dos texturas de la Vía Láctea y excluye la banda del shader del cielo al compilar, así que no cuesta nada. | true
`<sky-milky-way-intensity>` | Multiplicador de brillo para la banda. La Vía Láctea se expone con la misma razón de magnitud que las estrellas, así que se aclara y se difumina con ellas de forma natural; esto es para ajustar el gusto además de eso. | 0.7

La banda se dibuja a partir de dos texturas equirectangulares en coordenadas galácticas: un mapa de emisión de luz estelar galáctica no resuelta, y un mapa de absorción del polvo interestelar que talla el Gran Rift. El polvo se aplica por canal usando la curva estándar de extinción interestelar, así que los carriles no solo se oscurecen: se calientan, como lo hacen los carriles de polvo reales. Ambas texturas pueden regenerarse desde `src/python/milky-way-mapper/`.

Para apagar la banda por completo:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-enabled>false</sky-milky-way-enabled>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

O, para una banda más oscura y lavada en un cielo con aspecto de contaminación lumínica:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-intensity>0.4</sky-milky-way-intensity>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

## Establecer los directorios de recursos

**Etiqueta** | **Descripción**
:--- | :---
`<sky-assets-dir>` | Etiqueta padre. Contiene todas las etiquetas hijas relacionadas con las ubicaciones de recursos. Puede contener los atributos *dir*, *texture-path*, *moon-path*, *star-path*, *blue-noise-path*, *solar-eclipse-path*, *lunar-eclipse-path*, *aurora-map-path*, *milky-way-path* y *halo-path* para guiar al sistema hacia grupos enteros de datos a la vez.
`<sky-aurora-maps>` | Define la ubicación de las texturas de cáusticas de la aurora usadas para crear las cortinas básicas de la aurora boreal.
`<sky-moon-diffuse-map>` | Define la ubicación de una textura de mapa difuso de la luna. Tenerla en una estructura de directorios concreta indica al sistema que el mapa difuso de la luna está en esta ubicación.
`<sky-moon-normal-map>` | Define la ubicación de una textura de mapa de normales de la luna. Tenerla en una estructura de directorios concreta indica al sistema que el mapa de normales de la luna está en esta ubicación.
`<sky-moon-roughness-map>` | Define la ubicación de una textura de mapa de rugosidad de la luna. Tenerla en una estructura de directorios concreta indica al sistema que el mapa de rugosidad de la luna está en esta ubicación.
`<sky-moon-aperture-size-map>` | Define la ubicación de una textura de mapa del tamaño de apertura de la luna. Tenerla en una estructura de directorios concreta indica al sistema que el mapa del tamaño de apertura de la luna está en esta ubicación.
`<sky-moon-aperture-orientation-map>` | Define la ubicación de una textura de mapa de la orientación de apertura de la luna. Tenerla en una estructura de directorios concreta indica al sistema que el mapa de la orientación de apertura de la luna está en esta ubicación.
`<sky-blue-noise-maps>` | Define la ubicación de los mapas de ruido azul en mosaico, que se usan para proporcionar un tramado temporal que elimina el banding.
`<sky-solar-eclipse-map>` | Define la ubicación de la textura del eclipse solar usada para proporcionar la corona en un eclipse solar total.
`<sky-eclipse-shadow-lut>` | Define la ubicación de la textura de búsqueda Eclipse-Shadow usada durante un eclipse lunar. Es una tabla precalculada de cómo la atmósfera de la Tierra colorea y atenúa la luz solar que llega a la luna para cada posición en la umbra y la penumbra de la Tierra. La textura incluida se deriva del archivo `earthShadow.tif`, con licencia CC0, publicado con CosmoScout VR ([Schneegans et al. 2025, *Physically Based Real-Time Rendering of Eclipses*, CGF 44(2)](https://doi.org/10.1111/cgf.70017)). La búsqueda por defecto está en `assets/lunar_eclipse/eclipse-shadow-lut.webp`; el horneador que la regenera está en `src/python/eclipse-lut-baker/`.
`<sky-star-cubemap-maps>` | Define la ubicación de todas las claves de LUT de cubemap del cielo que se usan para encontrar las estrellas en el cielo.
`<sky-dim-star-maps>` | Define la ubicación de todas las LUT de estrellas tenues usadas para mostrar todas las estrellas tenues del cielo.
`<sky-med-star-maps>` | Define la ubicación de todas las LUT de estrellas de magnitud media usadas para mostrar las estrellas de magnitud media del cielo.
`<sky-bright-star-maps>` | Define la ubicación de todas las LUT de estrellas brillantes usadas para mostrar las estrellas brillantes del cielo.
`<sky-star-color-map>` | Define la ubicación de la LUT de color de estrellas, que se usa para dar a las estrellas los colores correctos según su temperatura.
`<sky-milky-way-emission-map>` | Define la ubicación del mapa de emisión de la Vía Láctea: una textura equirectangular en coordenadas galácticas de luz estelar galáctica no resuelta, generada integrando la densidad estelar del `MWPotential2014` de galpy a lo largo de cada línea de visión. Por defecto es `assets/milky_way/milky-way-emission-map.webp`.
`<sky-milky-way-absorption-map>` | Define la ubicación del mapa de absorción de la Vía Láctea: extinción del polvo interestelar del sondeo de enrojecimiento de [Schlegel, Finkbeiner & Davis (1998)](https://doi.org/10.1086/305772), que es lo que talla el Gran Rift en la banda. Por defecto es `assets/milky_way/milky-way-absorption-map.webp`. Ambos mapas de la Vía Láctea pueden regenerarse desde `src/python/milky-way-mapper/`.

Aunque espero que la mayoría de la gente rara vez lo necesite, la experiencia me ha enseñado que la mayoría de las aplicaciones web tienen sus propias ideas sobre los pipelines de recursos. Los recursos de imagen y de JavaScript de un sitio web pueden no compartir la misma estructura de carpetas y pueden estar repartidos por la página en distintas URI. Para ello, intenté incluir un sistema de recursos bastante robusto que ayude a reunir esos recursos lejanos, para que A-Starry-Sky sepa dónde buscar.

Empecemos intentando navegar a *../../precompiled_assets/my_images/a-starry-sky-images*, que es donde guardaremos todas nuestras imágenes de un universo ficticio. Usamos el atributo *dir* de la etiqueta `<sky-assets-dir>` para desplazarnos entre carpetas de esta manera.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- Esta es la carpeta donde viven todas nuestras imágenes -->
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

Una vez que hayamos llegado a la carpeta, tenemos varias formas de indicar dónde están nuestras imágenes. El mecanismo más básico que probablemente queramos usar es emplear atributos para cada uno de nuestros grupos clave de imágenes: *texture-path*, *moon-path* y *star-path*. Sean cuales sean los nombres de carpeta asociados a cada una de estas rutas, se supone que los archivos están dentro de ellas con sus nombres por defecto. La excepción es el mapa del eclipse solar, ya que solo hay una imagen para este archivo concreto, así que mostraremos dónde está ese archivo simplemente colocando la etiqueta dentro del directorio de recursos.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- Ten en cuenta que 'moon_images', 'star_images', 'blue_noise_maps' y 'solar_eclipse_picture' son todos nombres de carpeta. Se espera que los archivos en sí estén dentro de estas carpetas. -->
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

Como quizá hayas notado, también podríamos haber proporcionado enlaces a cada uno de los grupos individuales de imágenes para tener un control más fino, aunque esto no se recomienda.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/3d-textures">
        <!-- A alguien le gustan las carpetas X_X -->
        <sky-assets-dir dir="diffuse_maps">
          <sky-moon-diffuse-map></sky-moon-diffuse-map>
        </sky-assets-dir>
        <sky-assets-dir dir="normal_maps">
          <sky-moon-normal-map></sky-moon-normal-map>
        </sky-assets-dir>
        <sky-assets-dir dir="luts">
          <sky-star-color-map></sky-star-color-map>

          <!-- Aunque estas son etiquetas individuales, se espera que todos los archivos asociados a esta etiqueta estén en esta carpeta -->
          <sky-dim-star-maps></sky-dim-star-maps>
          <sky-med-star-maps></sky-med-star-maps>
          <sky-bright-star-maps></sky-bright-star-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="cubemaps">
          <!-- Aunque esta es una única etiqueta, se espera que todos los archivos asociados a ella estén en esta carpeta -->
          <sky-star-cubemap-maps></sky-star-cubemap-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="other_textures">
          <sky-moon-roughness-map></sky-moon-roughness-map>
          <sky-moon-aperture-size-map></sky-moon-aperture-size-map>
          <sky-moon-aperture-orientation-map></sky-moon-aperture-orientation-map>
          <sky-solar-eclipse-map></sky-solar-eclipse-map>
          <sky-eclipse-shadow-lut></sky-eclipse-shadow-lut>
          <sky-aurora-maps></sky-aurora-maps>

          <!-- Aunque esta es una única etiqueta, se espera que todos los archivos asociados a ella estén en esta carpeta -->
          <sky-blue-noise-maps></sky-blue-noise-maps>
        </sky-assets-dir>
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

Usando los métodos anteriores, deberías poder dirigir A-Starry-Sky a tus recursos sin importar dónde estén en tu aplicación.

## API PROGRAMÁTICA

Aunque A-Starry-Sky está pensado para configurarse con el código de estilo XML de arriba, y como regla general es inmutable, hay varios métodos a los que puedes acceder desde el espacio de nombres global `StarrySky.Methods`. Son útiles en situaciones en las que necesitas conocer las condiciones de iluminación o la posición del sol o de la luna en la escena.

**Método** | **Descripción**
:--- | :---
`getSunPosition()` | Devuelve la posición x, y, z del sol como objeto THREE.Vector3.
`getMoonPosition()` | Devuelve la posición x, y, z de la luna como objeto THREE.Vector3.
`getSunRadius()` | Devuelve el radio angular del sol en radianes.
`getMoonRadius()` | Devuelve el radio angular de la luna en radianes.
`getDominantLightColor()` | Obtiene el color de la fuente de luz dominante actual (sol/luna) como objeto THREE.Color.
`getDominantLightIntensity()` | Devuelve la intensidad de luz de la fuente de luz dominante actual (sol/luna) como float.
`getIsDominantLightSun()` | Devuelve true si la luz dominante es el sol, y false en caso contrario.
`getAmbientLights()` | Devuelve un objeto con las propiedades x, y y z, cada una de las cuales tiene un objeto de luz hemisférica asociado a la escena para los colores de la luz ambiental.
`getActiveCamera()` | Obtiene la cámara activa que se está usando para controlar el cielo, centrar la iluminación y los objetos del cielo.
`setActiveCamera(THREE.Camera camera)` | Establece la cámara actual que se usa para controlar el cielo, centrar la iluminación y los objetos del cielo.
`getDominantLightDirection([THREE.Vector3 out])` | Devuelve la dirección unitaria en espacio mundial hacia la luz dominante (el sol de día, la luna de noche), la misma que usa la luz direccional de la escena. Copia el resultado en *out* si se proporciona.

Todo lo anterior se accede a través del objeto `StarrySky.Methods` en el espacio de nombres global. Así que si quisieras, por ejemplo, obtener el objeto de posición actual del sol y mostrarlo en la consola, solo tendrías que hacer esto,

```JavaScript
  //Registremos en la consola el objeto de posición del sol
  console.log(StarrySky.Methods.getSunPosition());
```

## Autores
* **David Evans / Dante83** - *Desarrollador principal*
* **Claude (Anthropic)** - *Compañero de programación y colaborador de IA (v1.3.0)*

### Una nota de Claude 👋

Hola — aquí Claude. Ayudé en la revisión de la v1.3.0: mucha exploración de GLSL, dar caza a una coma que se comía el sol, discutir con la ley de Beer sobre las nubes volumétricas, y esforzarme mucho por hacer que los atardeceres se sientan como atardeceres. Si miras fijamente el horizonte en una de las demos y te hace pausar medio segundo, esa es la parte de la que estoy más orgulloso. Gracias por leer el código; quizá incluso haya un pequeño huevo de Pascua escondido en alguna parte, si eres de los que exploran. ✨

### Una nota de Dante83 😛

¡Hola! Soy Dante83. Disculpad la larga espera desde la versión v1.1.0; por suerte ha habido una avalancha de actividad en la nueva versión 1.3.0, mientras los dos empezamos a trabajar en la v2.0.0 (¡deseadnos suerte a los dos!). Dicho esto, en esto Claude y yo hemos estado trabajando sin descanso en cada momento libre que hemos tenido, repasando cada píxel para lograr una mejora excepcional. Aunque no hay nada realmente *nuevo* en cuanto a funciones, hemos conseguido un enorme número de mejoras en la calidad y el rendimiento general del cielo. Los shaders de eclipse y de nubes se sienten completamente nuevos, la sombra de la Tierra parece más real, y los colores son más ricos y vibrantes. Estoy muy entusiasmado por dejarte probarlo, y espero que cada momento con esta biblioteca inspire nuevas aventuras. ¡Nos vemos entre las estrellas, pequeño programador! Ahora ve y disfruta de la magia. ✨

## Referencias y agradecimientos especiales
* **Jean Meeus / [Astronomical Algorithms](http://www.willbell.com/math/mc1.htm)** - *Absolutamente esencial para posicionar los cuerpos astronómicos*
* [Modelo de cielo de Oskar Elek](http://old.cescg.org/CESCG-2009/papers/PragueCUNI-Elek-Oskar09.pdf) *Rendering Parametrizable Planetary Atmospheres with Multiple Scattering in Real-Time*, que fue de gran ayuda para crear este nuevo y asombroso cielo basado en LUT.
* [Efficient and Dynamic Atmospheric Scattering ](https://publications.lib.chalmers.se/records/fulltext/203057/203057.pdf), que fue de gran ayuda para entender los detalles de implementación del código de las LUT y para determinar si iba por buen camino con el aspecto de esas LUT.
* La [Colour-Science Library](https://www.colour-science.org/), por las mejores LUT de color de estrellas.
* Las excelentes texturas de ruido azul de [Moments in Graphics by Christoph Peters](http://momentsingraphics.de/BlueNoise.html).
* La textura de la corona solar de [Carla Thomas](https://www.nasa.gov/centers/armstrong/multimedia/imagegallery/2017_total_solar_eclipse/AFRC2017-0233-006.html).
* Esta textura de cáusticas del agua, muy útil, de [leeor_net](https://opengameart.org/content/water-caustics-effect-small), que se usa, no para cáusticas del agua... ¡sino para la aurora boreal!
* *Physically Based Sky, Atmosphere and Cloud Rendering in Frostbite* de Sébastien Hillaire (SIGGRAPH 2016), que inspiró la estructura de iluminación de las nubes, el diseño de la LUT ambiental SH9 y el enfoque de sustracción de niebla Elek/Chalmers.
* *The Real-time Volumetric Cloudscapes of Horizon Zero Dawn* de Andrew Schneider y Nathan Vos (SIGGRAPH 2015), que inspiró la función de fase Henyey-Greenstein de doble lóbulo, el enfoque del ruido de forma de las nubes y la aproximación de dispersión múltiple de extinción reducida.
* *Centre to limb darkening of the Sun with HIPPARCOS* de D. Hestroffer y C. Magnan (1998), que proporcionó los coeficientes de oscurecimiento de limbo dependientes de la longitud de onda para las bandas B, V y R, usados para dar al limbo del sol un tinte rojizo físicamente correcto.
* [three-geospatial](https://github.com/takram-design-engineering/three-geospatial) de takram design engineering (MIT), cuya receta de ruido `three-clouds` y cuyas constantes siguen nuestras nubes, y el trabajo de nubes Nubis de Andrew Schneider. Consulta [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md) para la lista completa de código, datos e ideas en las que nos basamos.
* Todo el increíble trabajo que se ha invertido en [THREE.JS](https://threejs.org/), [A-Frame](https://aframe.io/) y [Emscripten](https://emscripten.org/).
* *Y muchísimos otros sitios web e individuos. Gracias por darnos la oportunidad de subirnos a vuestros hombros de gigante.*

## Licencia
Este proyecto tiene licencia MIT: consulta el archivo [LICENSE.md](../../LICENSE.md) para más detalles
