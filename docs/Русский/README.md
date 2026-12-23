[🇬🇧 English](../../README.md) · [🌍 Русский ▾](../README.md)

# A-Starry-Sky

A-Starry-Sky — это небесный купол для [A-Frame Web Framework](https://aframe.io/). Его цель — предоставить простой компонент «drop-in», с помощью которого можно создавать красивые циклы смены дня и ночи в ваших проектах.

> **Предупреждение: требуется мощный GPU — не открывайте на мобильном телефоне.**

**Требования к GPU:** ваш браузер должен сообщать не менее 32 текстурных блоков (`MAX_TEXTURE_IMAGE_UNITS`). WebGL2 гарантирует только 16, и на устройстве с 16 блоками части сцены не отрисуются. Проверить свой можно на [webglreport.com](https://webglreport.com/?v=2) в разделе «Max Texture Image Units».

**[Живая демонстрация](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=today)** — Небо в реальном времени на сегодняшнюю дату над пустыней.

| Пример | Описание |
|:---|:---|
| [Солнечное затмение](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=eclipse) | Полное солнечное затмение с короной |
| [Лунное затмение](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=lunar-eclipse) | Тень Земли на Луне |
| [Рождественская звезда (1226 н. э.)](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=christmas-star) | Великое соединение Юпитера и Сатурна |
| [Марс](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars) | Пользовательская марсианская атмосфера |
| [Своя атмосфера](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mie-rayleigh) | Другие значения рассеяния Ми/Рэлея |
| [Большая высота](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude) | Небо с высоты 20 км |
| [Северное сияние](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora) | ⚠️ Требовательно к GPU |
| [Лёгкие облака](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-light) | ⚠️ Требовательно к GPU |
| [Средние облака](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-medium) | ⚠️ Требовательно к GPU |
| [Тяжёлые облака](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-heavy) | ⚠️ Требовательно к GPU |
| [Layered Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=layered-clouds) | Кучевые облака под средним ярусом высококучевых · ⚠️ Требовательно к GPU |
| [Mackerel Sky](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mackerel-sky) | Рябь высококучевых облаков в предвечернем свете · ⚠️ Требовательно к GPU |
| [Overcast](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=overcast) | Низкие слоистые облака под плотным слоем высокослоистых · ⚠️ Требовательно к GPU |
| [Building Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=storm) | Растущие башни облаков, предвещающие грозу · ⚠️ Требовательно к GPU |
| [Sunset Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sunset-clouds) | Заходящее солнце подсвечивает снизу два яруса облаков · ⚠️ Требовательно к GPU |
| [Sundogs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sundogs) | Паргелии и паргелический круг при низком утреннем солнце |
| [22° Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-22) | Классическое гало 22° вокруг солнца |
| [Tangent Arcs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-arcs) | Верхняя касательная дуга и описанное гало |
| [Full Halo Display](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-mixed) | Кольцо, паргелии и дуги одновременно |
| [Moon Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=moon-halo) | Гало 22° вокруг луны |
| [Milky Way](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=milky-way) | Ночь новолуния с Млечным Путём над головой |
| [Great Aurora Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora-storm) | Геомагнитная буря Kp 9 над Фэрбанксом, Аляска · ⚠️ Требовательно к GPU |

> **Лучше вместе:** A-Starry-Sky 1.3.0 выпущен одновременно с **a-water** и **a-faraway-land**, и некоторые возможности созданы именно для них. Их тени, отражения и небесный свет читают небо, когда на странице подключены все три. Всё небо работает и само по себе, но **тени облаков на суше и море, отражения облаков, небесный свет, окрашенный облаками, и мировое освещение неба** (см. [Освещение мира под небом](#освещение-мира-под-небом)) в основном раскрываются, если ваш рельеф и вода берутся из этих двух проектов. Обычные материалы three.js с освещением и примитивы A-Frame тоже получают тени облаков, но отражения облаков и остальное читают только a-water и a-faraway-land.

## Требования

Это создано для [A-Frame Web Framework](https://aframe.io/) версии 1.8.0+. Также требуется браузер, совместимый с Web XR.

`https://aframe.io/releases/1.8.0/aframe.min.js`

## Установка

Скопируйте *a-starry-sky.v1.3.1.min.js* и папки *assets* и *wasm* в свой проект. Добавьте следующие скрипты в HTML — обратите внимание, что `starry-sky-web-worker.js` здесь **не** включается; вместо этого он указывается прямо в теге `<a-starry-sky>`.

Сборка из исходников: версия хранится в `src/python/version.txt` (просто `1.3.0`). Измените её и запустите `python3 src/python/make-combined.py`. Скрипт создаст версионные файлы `.js`/`.min.js`, перезапишет стабильные копии `.master.js`/`.master.min.js` и удалит файлы предыдущей версии из `dist/`.

```html
<script src="https://aframe.io/releases/1.8.0/aframe.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/a-starry-sky.v1.3.1.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/wasm/interpolation-engine.js"></script>
```

Когда эти ссылки настроены, добавьте компонент `<a-starry-sky>` в свой `<a-scene>` из A-Frame, указав URL веб-воркера состояния неба, например так.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js"></a-starry-sky>
</a-scene>
```

Этот минимальный код даст вам небо, которое движется в реальном времени для широты и долготы Сан-Франциско. Но мы можем сделать гораздо больше. A-Starry-Sky предлагает множество пользовательских HTML-тегов, чтобы настроить
состояние неба.

**ПРИМЕЧАНИЕ: этот небесный купол неизменяем. Это значит, что настройки, с которыми вы начали, останутся постоянными на любой отдельной странице. К сожалению, на данный момент сделать код изменяемым слишком сложно.**

## Задание местоположения

**Тег** | **Описание** | **Значение по умолчанию**
:--- | :--- | :---
`<sky-location>` | Родительский тег. Содержит дочерние теги широты и долготы неба. | N/A
`<sky-latitude>` | Широта места. К северу от экватора — **положительная**. | 38
`<sky-longitude>` | Долгота места. К западу от [нулевого меридиана](https://en.wikipedia.org/wiki/Prime_meridian) — **отрицательная**. | -122

Вы можете задать небо для любых широты и долготы на планете Земля. Местоположение полезно, чтобы передать игрокам ощущение времён года, меняя дуги Солнца или Луны. Широта также определяет, какие звёзды видны в ночном небе. И широта, и долгота критически важны для зависящих от времени событий, таких как солнечные и лунарные затмения. Это особенно верно для солнечных затмений, если вы хотите увидеть полное солнечное затмение. Тем не менее задать местоположение легче, чем решить, где именно быть. Просто возьмите нужное место в [Google Earth](https://earth.google.com/web/) или другом картографическом сервисе и введите значения в соответствующие теги вот так:

Поехали в Нью-Йорк!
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

Хорошо, а как насчёт Перта, Австралия?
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

Обратите внимание, что долготы к западу от [нулевого меридиана](https://en.wikipedia.org/wiki/Prime_meridian) отрицательны (например, Нью-Йорк, Буэнос-Айрес).

## Задание времени

**Тег** | **Описание** | **Значение по умолчанию**
:--- | :--- | :---
`<sky-time>` | Родительский тег. Содержит все дочерние теги, связанные с датой или временем. | N/A
`<sky-date>` | Строка локальной даты и времени в формате **ГОД-МЕСЯЦ-ДЕНЬ ЧАС:МИНУТА:СЕКУНДА**/*2021-03-21 13:45:51*. Значения часов отсчитываются по 24-часовой системе с 0 до 23. 0 — это 12 AM, а 23 — 11 PM. | Текущая дата
`<sky-speed>` | Множитель времени, используемый для ускорения или замедления астрономических расчётов. | 1.0
`<sky-utc-offset>` | Смещение UTC для этого места. Отрицательные значения — к западу от [нулевого меридиана](https://en.wikipedia.org/wiki/Prime_meridian), в отличие от значений долготы. **Обратите внимание, что время UTC не учитывает летнее время (DST)** | `round(longitude / 15)`

Установите `<sky-date>` на **местное время** выбранного места, затем установите `<sky-utc-offset>` в соответствии с этим часовым поясом. Например, Нью-Йорк находится в UTC-4 (летом) или UTC-5 (зимой) — летнее время автоматически не применяется.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <!-- Предыдущие настройки местоположения -->
    <sky-location>
      <sky-latitude>40.7</sky-latitude>
      <sky-longitude>-74.0</sky-longitude>
    </sky-location>

    <!-- Так можно задать смещение utc! -->
    <sky-time>
      <sky-utc-offset>-4</sky-utc-offset>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

Обратите внимание, что вы снова добавляете родительский тег `<sky-time>`, который содержит все нужные дочерние теги для настроек времени.

Впрочем, вам не обязательно ограничиваться временем локального компьютера. Почему бы не сделать что-нибудь поинтереснее, например путешествие во времени! Я слышал, что будет захватывающее [солнечное затмение](https://eclipse.gsfc.nasa.gov/SEgoogle/SEgoogle2001/SE2024Apr08Tgoogle.html) [8 апреля 2024 года в 13:27 (13:27 по 24-часовому времени) в Дель-Рио, Техас](https://nationaleclipse.com/cities_total.html). Давайте посмотрим!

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

Пропустили [Рождественскую звезду](https://www.nasa.gov/feature/the-great-conjunction-of-jupiter-and-saturn)? Нет-нет, не эту. Ту, что была в 1226 году н. э. Что ж, хорошо, что у нас есть машина времени, а A-Starry-Sky теперь поддерживает планеты :D.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <sky-date>1226-12-26 21:00:00</sky-date>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

Путешествовать во времени весело, но вас может заинтересовать и изменение *скорости* времени. Циклы «день-ночь» в игровом мире часто идут быстрее, чем в реальности, а вам может понадобиться навсегда остановить время, чтобы зафиксировать конкретный момент для освещения. Для этого добавьте тег `<sky-speed>`.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <!-- Теперь будет восемь игровых дней на каждый реальный день. -->
      <sky-speed>8</sky-speed>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

Конечно, если вы делаете это в постоянном мире, не забудьте учесть ускоренный ход времени при создании HTML. Впрочем, настройка динамического HTML для неба — на ваше усмотрение.

## Изменение атмосферных настроек

**Тег** | **Описание** | **Значение по умолчанию**
:--- | :--- | :---
`<sky-atmospheric-parameters>` | Родительский тег. Содержит все дочерние теги, связанные с атмосферными настройками. | N/A
`<sky-camera-height>` | Высота камеры над Землёй. | 0.0km
`<sky-mie-directional-g>` | Описывает, какая доля света рассеивается вперёд рассеянием Ми — это беловатый ореол вокруг Солнца, вызванный более крупными частицами в атмосфере. Чем выше mie-directional G, тем пыльнее выглядит атмосфера. | 0.8
`<sky-sun-intensity>` | Интенсивность Солнца в атмосферном шейдере. | 1367.0
`<sky-moon-intensity>` | Интенсивность Луны в атмосферном шейдере. | 29.0
`<sky-mie-beta>` | Зависимость рассеяния света от цвета для рассеяния Ми, которое в первую очередь отвечает за «свечение» вблизи Солнца. Рассеяние довольно равномерно по всем частотам. | rgb(4.44E-3, 4.44E-3, 4.44E-3)
`<sky-rayleigh-beta>` | Зависимость рассеяния света от цвета для рассеяния Рэлея, которое в первую очередь отвечает за синее рассеяние в небе. Обратите внимание, что по умолчанию больше всего рассеивается синий канал. | rgb(5.8e-3, 1.35e-2, 3.31e-2)
`<sky-ozone-beta>` | Зависимость рассеяния света от цвета для озонового слоя, который критически важен для глубоких синих тонов около заката. | rgb(413.470734338, 413.470734338, 2.1112886E-13)
`<sky-atmosphere-height>` | Высота отсечки, после которой атмосфера «заканчивается». | 80.0 km
`<sky-radius-of-earth>` | Радиус планеты или Земли. | 6366.7 km
`<sky-rayleigh-scale-height>` | Масштабная высота спада для рассеяния Рэлея при экспоненциальном убывании. Рассеяние Рэлея исходит от атмосферных газов, поэтому его масштабная высота гораздо больше. | 8.4
`<sky-mie-scale-height>` | Масштабная высота спада для рассеяния Ми при экспоненциальном убывании. Рассеяние Ми исходит от более крупных частиц, поэтому оно, как правило, спадает быстрее, отсюда меньший характерный масштаб высоты. | 1.25
`<sky-ozone-percent-of-rayleigh>` | Процент озона, присутствующего в небе; он используется для задания возврата озона на закате. | 6E-7
`<sky-moon-angular-diameter>` | Угловой диаметр Луны, каким он виден на небе.  | 3.15 degrees
`<sky-sun-angular-diameter>` | Угловой диаметр Солнца, каким он виден на небе. | 3.38 degrees
`<sky-number-of-atmospheric-lut-ray-steps>` | Количество шагов до края неба, которые трассировщик лучей делает при сборе света для атмосферных LUT. | 60 steps
`<sky-number-of-atmospheric-lut-gathering-steps>` | Количество угловых шагов, выполняемых в каждой точке луча для рассеяния k-го порядка. | 32 steps
`<sky-number-of-scattering-orders>` | Количество проходов рассеяния более высокого порядка (k-го), которые запекаются в LUT внутреннего рассеяния. Более высокие значения повышают качество ценой времени запекания LUT. | 4
`<sky-parameters-color-red>` | Красная компонента, используемая в тегах `<sky-rayleigh-beta>`, `<sky-mie-beta>` и `<sky-ozone-beta>`. | N/A
`<sky-parameters-color-green>` | Зелёная компонента, используемая в тегах `<sky-rayleigh-beta>`, `<sky-mie-beta>` и `<sky-ozone-beta>`. | N/A
`<sky-parameters-color-blue>` | Синяя компонента, используемая в тегах `<sky-rayleigh-beta>`, `<sky-mie-beta>` и `<sky-ozone-beta>`. | N/A

У атмосферных параметров один из самых обширных API во всей кодовой базе. Хотя эти значения можно использовать для создания собственных небес опытным разработчиком, большинству пользователей стоит придерживаться значений по умолчанию. Тем не менее несколько значений здесь особенно полезны и довольно просты для понимания.

Один из самых вероятных элементов, которые вы захотите изменить, — размер Солнца и Луны. В реальной жизни угловой диаметр Солнца составляет 0,53 градуса, а Луны — 0,50 градуса. Использование этих значений в симуляторе лучше отражает реальность, но в большинстве симуляций они получаются слишком маленькими, особенно на не-VR устройствах, таких как мониторы. Чтобы изменить эти значения на большие или меньшие, просто поменяйте значения в соответствующих тегах.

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

Вы также можете захотеть изменить свою стартовую высоту над планетой. Это легко задаётся тегом `<sky-camera-height>`, хотя небо также будет динамически адаптироваться к вашей высоте по мере того, как вы перемещаете камеру выше или ниже. Этот тег задаёт начальную высоту сцены в километрах; максимальная высота — *80 км*, минимальная — *0 км*.

[Пример большой высоты](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- Поднимемся повыше. Здесь воздух разреженнее. -->
      <sky-camera-height>20.0</sky-camera-height>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

Вы также можете захотеть изменить состав своей атмосферы. Этот элемент открывает доступ к множеству механизмов управления, позволяющих сделать небо таким, каким вы хотите. Допустим, вам больше нравятся значения Рэлея из [The Mathematics of Rayleigh Scattering](https://www.alanzucconi.com/2017/10/10/atmospheric-scattering-3/), а не наши встроенные (5.8e-3, 1.35e-2, 3.31e-2) -> (5.19E-3, 1.21E-2, 2.96E-2), и вы хотите использовать beta 4.44E-3 -> 2E-3 — вы легко можете заменить их в коде.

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

Это не слишком захватывающе, а что если мы хотим чего-то поэкзотичнее? Давайте следовать работе [Physically Based Rendering of the Martian Atmosphere](https://elib.dlr.de/86477/1/Collienne_GI_VRAR_2013.pdf) и отправимся на Марс! Здесь рассеяния Рэлея и Ми меняются местами, поэтому нам стоит поменять и их характерные высоты. Большая часть рассеяния на Марсе исходит от рассеяния Ми на крупных частицах при очень разреженной атмосфере. Следовательно, мы можем практически отключить рассеяние Ми (Рэлея) и поменять их характерные высоты местами. Также стоит изменить радиус планеты и, возможно, заменить высоту атмосферы на более подходящие значения для трассировщика лучей.

[Пример с Марсом](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- Обратите внимание, что Марс рассеивает красный свет сильнее -->
      <sky-rayleigh-beta>
        <sky-parameters-color-red>50E-3</sky-parameters-color-red>
        <sky-parameters-color-green>34E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>14E-3</sky-parameters-color-blue>
      </sky-rayleigh-beta>
      <sky-rayleigh-scale-height>11.0</sky-rayleigh-scale-height>

      <!-- Пара изменений в рассеянии Ми тоже помогает -->
      <sky-mie-directional-g>0.9</sky-mie-directional-g>
      <sky-mie-beta>
        <sky-parameters-color-red>1.8E-3</sky-parameters-color-red>
        <sky-parameters-color-green>1.8E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>1.8E-3</sky-parameters-color-blue>
      </sky-mie-beta>
      <sky-mie-scale-height>2.0</sky-mie-scale-height>

      <!-- Обязательно отключите озон -->
      <sky-ozone-percent-of-rayleigh>0.0</sky-ozone-percent-of-rayleigh>

      <!-- Ну, в нашем случае — Марс... -->
      <sky-radius-of-earth>3389.5</sky-radius-of-earth>
      <sky-atmosphere-height>80.0</sky-atmosphere-height>

      <!-- Солнце меньше, а Луну можно убрать совсем -->
      <sky-sun-angular-diameter>0.35</sky-sun-angular-diameter>
      <sky-moon-angular-diameter>0.0</sky-moon-angular-diameter>
      <sky-sun-intensity>590.0</sky-sun-intensity>
      <sky-moon-intensity>0.0</sky-moon-intensity>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

Вы также можете настроить количество шагов трассировки LUT, хотя значения по умолчанию уже близки к оптимальным, и изменения редко бывают заметны.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- Меньше — для производительности, больше — для точности (значения по умолчанию, 60 и 32, подходят для большинства случаев) -->
      <sky-number-of-atmospheric-lut-ray-steps>60</sky-number-of-atmospheric-lut-ray-steps>
      <sky-number-of-atmospheric-lut-gathering-steps>32</sky-number-of-atmospheric-lut-gathering-steps>
      <sky-number-of-scattering-orders>4</sky-number-of-scattering-orders>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

## Изменение настроек освещения по умолчанию

**Тег** | **Описание** | **Значение по умолчанию**
:--- | :--- | :---
`<sky-lighting>` | Родительский тег. Содержит все дочерние теги, связанные с освещением сцены. | N/A
`<sky-sun-intensity>` | Множитель интенсивности солнечного света; можно использовать для усиления или ослабления направленного освещения от Солнца. | 1.0
`<sky-moon-intensity>` | Множитель интенсивности лунного света; можно использовать для усиления или ослабления направленного лунного освещения. | 1.0
`<sky-ambient-intensity>` | Множитель интенсивности окружающего (ambient) света; можно использовать для усиления или ослабления системы рассеянного освещения. | 1.0
`<sky-minimum-ambient-lighting>` | Минимальное количество окружающего света в системе. | 0.01
`<sky-maximum-ambient-lighting>` | Максимальное количество окружающего света в системе. | INF
`<sky-atmospheric-perspective-type>` | Может быть задан как *normal*, *advanced* или *none*. Обязателен для тумана сцены. *normal* использует исходную экспоненциальную модель тумана; *advanced* использует модель на основе Preetham для лучшего разнообразия цветов у горизонта ценой большей нагрузки на GPU. | normal
`<sky-atmospheric-perspective-density>` | Только для *normal* тумана. Управляет параметром плотности экспоненциального тумана сцены. Цвет задаётся автоматически по освещению сцены. Игнорируется, если тип тумана сцены — *advanced* | 0.007
`<sky-atmospheric-perspective-distance-multiplier>` | Только для *advanced* тумана. Умножает расстояние до тумана в модели advanced. | 2.0
`<sky-ground-color>` | Родительский тег. Содержит теги `<sky-ground-color-{color-channel}>`, которые описывают базовый цвет земли для отражающего освещения от поверхности. | N/A
`<sky-ground-color-red>` | Используется для описания изменений **красного** цветового канала в тегах `<sky-ground-color>`. | 66
`<sky-ground-color-green>` | Используется для описания изменений **зелёного** цветового канала в тегах `<sky-ground-color>`. | 44
`<sky-ground-color-blue>` | Используется для описания изменений **синего** цветового канала в тегах `<sky-ground-color>`. | 2
`<sky-shadow-camera-resolution>` | Разрешение в пикселях камеры прямого освещения, которая создаёт тени. Большие значения дают более качественные тени ценой роста нагрузки. | 2048
`<sky-shadow-camera-size>` | Размер области камеры, которая отбрасывает тени. Большие размеры покрывают больше области тенями, но также вызывают проблемы с наложением (aliasing), так как каждый пиксель камеры растягивается на большую площадь. | 32.0
`<sky-sun-bloom>` | Родительский тег; содержит все свойства прохода свечения (bloom) для Солнца. | N/A
`<sky-moon-bloom>` | Родительский тег; содержит все свойства прохода свечения (bloom) для Луны. | N/A
`<sky-bloom-enabled>` | Включает (true) или выключает (false) свечение для этого небесного объекта. | true
`<sky-bloom-exposure>` | Меняет параметр экспозиции фильтра свечения — на сколько умножается свет, возвращаемый камере. | 1.0
`<sky-bloom-threshold>` | Меняет параметр порога фильтра свечения — минимальная интенсивность, при которой включается свечение. | {sun: 4.0, moon: 1.5}
`<sky-bloom-strength>` | Меняет параметр силы фильтра свечения — насколько сильно «светятся» выбранные пиксели. | {sun: 0.05, moon: 0.9}
`<sky-bloom-radius>` | Меняет параметр радиуса фильтра свечения — расстояние, на которое распространяется свечение. | {sun: 0.0, moon: 1.4}

Теги освещения неба полезны для управления свойствами прямого и непрямого освещения в сцене. В версии 1.0.0 количество направленных источников света сократилось с 2 (Солнце и Луна) до 1 (только один — самый доминирующий источник света). Направленный свет всегда направлен на камеру пользователя и создаёт тени вокруг этой камеры. Хотя направленный свет может поддерживать различные типы теней, управлять ими в этой библиотеке нельзя. Вместо этого тип тени задаётся в теге `<a-scene>`, как описано [здесь](https://aframe.io/docs/1.2.0/components/light.html#adding-real-time-shadows). То есть вы можете установить значения в любое из следующих.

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

К сожалению, на момент написания этого текста A-Frame ещё не поддерживает variance shadow maps, хотя для этого есть открытая issue. Кроме того, тип тени, который вы выберете для освещения Солнцем и Луной, будет также типом тени для всех остальных источников света в вашей сцене, так что учитывайте это при выборе теней.

Качество теней также можно контролировать через размер и разрешение камеры теней. Увеличение размера покрывает больше сцены; увеличение разрешения делает результат чётче — но оба параметра имеют стоимость для GPU, поэтому сбалансируйте их под свои нужды. Также стоит отключать тени на больших мешах окружения, поскольку они часто выходят за пределы фрустума и дают некрасивый квадратный край тени.

```html
<a-scene shadow="type: pcfsoft">
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Увеличьте размер, чтобы тени падали дальше от камеры -->
      <sky-shadow-camera-size>120</sky-shadow-camera-size>
      <!-- Увеличьте разрешение, чтобы тени оставались чёткими при больших размерах -->
      <sky-shadow-camera-resolution>4096</sky-shadow-camera-resolution>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Когда тени в вашей сцене будут настроены как нужно, вам, вероятно, также захочется подправить цвет «земли». A-Starry-Sky теперь поддерживает тройную полусферическую систему освещения, которая использует свёртку по цветам неба в сочетании с моделью рассеяния света землёй на отдельном потоке CPU через веб-воркеры. Однако цвет земли по умолчанию — коричневый. У вас может быть зелёное поле или лазурный океан. Чтобы задать цвет земли, используйте тег `<sky-ground-color>` вместе с его дочерними тегами цветовых каналов. Допустим, мы хотим сделать землю ярко-зелёной для пышного луга.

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

Обратите внимание, что значения выше нормализованы между 0 и 255. Так, комбинация r, g, b 0, 0, 0 — это чёрный, а 255, 255, 255 — белый. Приведённый цвет может быть слишком ярким, из-за чего земля будет «светиться» даже от малейшего света. Чтобы приглушить этот эффект, можно просто немного затемнить цвет.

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

Тем не менее, если какой-либо из цветовых каналов превышает 255, на данный момент, к сожалению, нет способа «усилить цвет» или заставить землю «светиться в темноте». Кроме того, цвет земли постоянен во всех точках, поэтому, если в вашей сцене несколько цветов, лучше выбрать тот, что находится в середине всех остальных.

Помимо поддержки освещения земли, теперь вы можете напрямую управлять интенсивностью прямого и рассеянного освещения. Чтобы изменить интенсивность Солнца или Луны, достаточно использовать множитель от значения по умолчанию, задав, насколько ярче или тусклее должно быть это небесное тело. Тем же способом можно усиливать или ослаблять интенсивность рассеянного света, чтобы увеличить или уменьшить количество окружающего света в сцене.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Сделаем Солнце вдвое ярче -->
      <sky-sun-intensity>2.0</sky-sun-intensity>

      <!-- А Луну сделаем вдвое тусклее -->
      <sky-moon-intensity>0.5</sky-moon-intensity>

      <!-- А теперь добавим в десять раз больше окружающего света -->
      <sky-ambient-intensity>10.0</sky-ambient-intensity>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Вам также может понадобиться контролировать пол или потолок окружающего освещения, чтобы всегда иметь определённое количество света или максимально допустимое количество.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Давайте немного осветлим всё -->
      <sky-minimum-ambient-lighting>0.5</sky-minimum-ambient-lighting>

      <!-- Но не перестарайтесь. -->
      <sky-maximum-ambient-lighting>1.0</sky-maximum-ambient-lighting>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

В какой-то момент вы можете захотеть изменить параметры эффектов свечения, добавленных к Солнцу или Луне на небе. *a-starry-sky* использует [Unreal Bloom Pass](https://threejs.org/examples/webgl_postprocessing_unreal_bloom.html) из THREE.JS. Интенсивность для каждого астрономического объекта задаётся отдельно через родительские теги `<sky-sun-bloom>` и `<sky-moon-bloom>` соответственно. Дочерние теги этих родителей управляют свойствами свечения.

Для начала изменим несколько параметров

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Приглушим Солнце чуть-чуть -->
      <sky-sun-bloom>
        <sky-bloom-strength>0.1</sky-bloom-strength>
        <sky-bloom-radius>0.1</sky-bloom-radius>
      </sky-sun-bloom>

      <!-- А Луну сделаем чуть ярче -->
      <sky-moon-bloom>
        <sky-bloom-strength>2.0</sky-bloom-strength>
        <sky-bloom-radius>1.0</sky-bloom-radius>
        <sky-bloom-threshold>0.0</sky-bloom-threshold>
      </sky-moon-bloom>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Но мы также можем полностью отключить свечение, что немного снизит нагрузку на GPU.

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

Последний элемент освещения неба, который вам, вероятно, захочется изменить, — плотность атмосферной перспективы. *a-starry-sky* предлагает две разные модели тумана на выбор в зависимости от ваших потребностей.
Для менее мощных систем поддерживается базовая экспоненциальная атмосферная перспектива, которая собирает свет со всего неба на веб-воркере, а затем применяет его так же, как обычный экспоненциальный туман. Чтобы управлять параметром плотности экспоненциального освещения, используйте тег `<sky-atmospheric-perspective-density>`. Начальные значения выставлены высокими, чтобы обеспечить заметную атмосферную перспективу даже в маленьких сценах, поэтому вы можете уменьшить значение относительно его значения по умолчанию *0.007*. Также не забудьте установить текущий тип перспективы *normal* в теге `<sky-atmospheric-perspective-type>`.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Значение по умолчанию — 0.007, но плотность атмосферной перспективы очень капризна в изменении, поэтому нужны только небольшие правки. -->
      <sky-atmospheric-perspective-type>normal</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-density>0.003</sky-atmospheric-perspective-density>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Для мощных систем же можно смоделировать атмосферный шейдер на основе Preetham, который даёт больше разнообразия цветов горизонта вместо постоянных цветов, используемых в настройке *normal*. Предлагаемое решение не совпадает точно с освещением неба на основе Elek из-за ограничений шейдера тумана в *Three.js*, но оно представляет собой заметное улучшение по сравнению с исходной атмосферной перспективой. Чтобы включить продвинутую модель освещения, просто введите значение *advanced* в тег `<sky-atmospheric-perspective-type>`. Аналогично `<sky-atmospheric-perspective-density>`, вы можете умножить расстояние для продвинутой модели освещения с помощью `<sky-atmospheric-perspective-distance-multiplier>`, который умножает все расстояния в модели на основе Preetham на указанное вами значение. Начальные значения выставлены высокими, чтобы обеспечить заметную атмосферную перспективу даже в маленьких сценах, поэтому вы можете уменьшить значение относительно его значения по умолчанию *2.0*.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Значение по умолчанию — 2.0, а множитель расстояния атмосферной перспективы в модели advanced можно уменьшить, например до 1.0, для менее драматичного эффекта. -->
      <sky-atmospheric-perspective-type>advanced</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-distance-multiplier>1.0</sky-atmospheric-perspective-distance-multiplier>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Наконец, вы можете полностью отключить всю атмосферную перспективу, установив значение *none* в теге `<sky-atmospheric-perspective-type>`.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Выключить атмосферную перспективу -->
      <sky-atmospheric-perspective-type>none</sky-atmospheric-perspective-type>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

## Освещение мира под небом

Небо не просто нависает над вашей сценой — оно её освещает. Облака отбрасывают тени на землю и море, окружающий свет принимает цвет облаков (серый под сплошной облачностью, а не голубой ясного неба), а северное сияние придаёт тёмной ночи зелёное свечение. Всё это работает автоматически и не требует никаких тегов. Тени облаков запекаются в карту из двух каскадов, которую стандартные освещённые материалы three (standard, physical, phong, lambert, toon) читают бесплатно, поэтому примитивы A-Frame и загруженные модели получают тени без какой-либо дополнительной настройки. Материал может отказаться от этого с помощью `material.userData.starryWorldLighting = false`.

Для объектов, которые сами рисуют мир, таких как **a-water** и **a-faraway-land**, небо публикует `StarrySky.worldLighting`: живые uniform-переменные (их можно вставить в материал по ссылке), фрагмент GLSL `THREE.ShaderChunk.starry_world_lighting_pars` с функциями `starryCloudDominantShadow(worldPosition)` и `starryCloudySkyRadiance(direction, clearSky)` для отражений, а также цвет `cloudSkyTint`, на который нужно умножать всё, что построено по модели ясного неба. Событие `starry-sky-world-lighting-ready` на документе срабатывает один раз, когда запекаются первые тени. Стоимость и детализация карты теней настраиваются тегом `<sky-cloud-shadow-resolution>`.

## Включение северного сияния

*Включение северного сияния добавляет умеренную стоимость вашему небу. Как и облака, оно один раз за кадр просчитывается в карту неба, которую используют купол неба, Луна и оба глаза в VR.*

**Тег** | **Описание** | **Значение по умолчанию**
:--- | :--- | :---
`<sky-aurora>` | Родительский тег. Обязателен для включения северного сияния. Содержит все дочерние теги, связанные с сиянием. | N/A
`<sky-aurora-activity>` | Насколько ярким является сияние — как планетарный индекс Kp: от 0 для тихой ночи до 9 для экстремальной бури, с любым промежуточным значением. Сильные бури ярче (примерно в одиннадцать раз ярче при 9, чем при 2), быстрее, более изогнуты и краснее, с розовой каймой вдоль нижнего края занавесей. Выше Kp 1 суббури возникают каждые несколько минут: дуга вспыхивает, распадается на мчащиеся лучи и затухает в мигающие пульсирующие пятна. Северное сияние также освещает сцену зелёным свечением в тёмные ночи, а его верхушки становятся фиолетовыми там, где они поднимаются в солнечный свет на рассвете или закате. Сияние всегда висит над головой; занавеси повёрнуты так, чтобы идти вдоль магнитного востока и запада только для вашего `<sky-location>`. Это значение читается каждый кадр, поэтому его можно менять, пока небо работает. | 5
`<sky-molecular-oxygen-color>` | Переопределяет цвет зелёного сияния — линии 557,7 нм от атомарного кислорода на высоте от 100 до 200 километров (тег сохраняет своё старое название). Использует три дочерних цветовых тега *sky-aurora-color-red*, *sky-aurora-color-green* и *sky-aurora-color-blue*. Оставьте его, чтобы получить цвет реальной эмиссионной линии. | Линия 557,7 нм
`<sky-molecular-oxygen-intensity>` | Масштабирует зелёное сияние. По умолчанию — физическая яркость; 4.0 удваивает её, а 0.0 выключает. | 2.0
`<sky-atomic-oxygen-color>` | Переопределяет цвет красного сияния — 630-нанометрового света от атомарного кислорода на высоте от 200 до 400 километров, который виден над зелёным и доминирует в сильных бурях. Использует те же три дочерних цветовых тега. | Линия 630 нм
`<sky-atomic-oxygen-intensity>` | Масштабирует красное сияние относительно его физической яркости. | 0.3
`<sky-nitrogen-color>` | Переопределяет цвет розовой каймы вдоль нижнего края занавесей — света от азота ниже 100 километров, который видно в сильных сияниях. Использует те же три дочерних цветовых тега. | Полосы азота
`<sky-nitrogen-intensity>` | Масштабирует азотную кайму относительно её физической яркости. | 4.0
`<sky-aurora-raymarch-steps>` | Управляет тем, сколько шагов делает трассировщик лучей сквозь сияние. Каждый шаг дешёвый, а больше шагов дают более чёткий край занавесей низко над горизонтом. | 32 (steps)
`<sky-aurora-color-red>` | Используется для описания изменений **красного** цветового канала в тегах `<sky-nitrogen-color>`, `<sky-molecular-oxygen-color>` и `<sky-atomic-oxygen-color>`, от 0 до 255. | N/A
`<sky-aurora-color-green>` | Используется для описания изменений **зелёного** цветового канала в тех же тегах, от 0 до 255. | N/A
`<sky-aurora-color-blue>` | Используется для описания изменений **синего** цветового канала в тех же тегах, от 0 до 255. | N/A
`<sky-nitrogen-cutoff>`, `<sky-molecular-oxygen-cutoff>`, `<sky-atomic-oxygen-cutoff>`, `<sky-aurora-cutoff-distance>` | Больше не используются. Они настраивали старое северное сияние; принимаются, но игнорируются. | N/A

Северное сияние — одна из самых красивых картин в природе. Заряженные частицы от Солнца, направляемые магнитным полем Земли в кольцо вокруг каждого магнитного полюса, попадают в верхнюю атмосферу и заставляют её светиться. Свечение висит занавесями толщиной примерно в километр и протяжённостью в тысячи километров вдоль силовых линий поля, с резким нижним краем там, где частицы останавливаются.

Северное сияние по умолчанию не включено. *Чтобы включить его, нужно добавить тег `<sky-aurora>`.*

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-aurora>
      <!-- Сильная буря -->
      <sky-aurora-activity>7</sky-aurora-activity>
    </sky-aurora>
  </a-starry-sky>
</a-scene>
```

Цвета всё ещё можно менять, реалистичны они или нет. Для холодного синего сияния без красной верхушки и без каймы попробуйте следующее.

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

## Включение гало, солнечных собак и дуг

Когда тонкая высокая ледяная облачность (перистослоистые облака) затягивает небо, Солнце и Луна обрастают кольцами, яркими пятнами и дугами. Это солнечный свет, преломлённый гексагональными ледяными кристаллами, и A-Starry-Sky рисует его по настоящей оптике: `src/python/halo-baker/` трассирует лучи света через тысячи кристаллов с учётом дисперсии льда и упаковывает результат в `assets/halos/halo-atlas.webp`.

*Гало недорогие. Они стоят одну дополнительную текстурную единицу, сколько бы дуг ни рисовали, и одну выборку на пиксель купола неба.*

**Тег** | **Описание** | **Значение по умолчанию**
:--- | :--- | :---
`<sky-halos>` | Родительский тег. Обязателен для включения гало. Содержит все дочерние теги, связанные с гало. | N/A
`<sky-halo-temperature>` | Температура в °C, при которой рос лёд. Она определяет, какая форма кристаллов выросла, а значит, какие гало появятся: пластинки (солнечные собаки, паргелический круг, циркумзенитальная дуга) растут чуть ниже нуля и около −15 °C, столбики (касательные дуги) — около −4…−10 °C, а столбики снова, с несколькими толстыми пластинками, ниже примерно −22 °C, где и живёт перистая облачность. Это приблизительно, и остаётся для вашего исследования: настоящий ответ также зависит от того, насколько насыщен воздух. Без этого тега, а также без тегов дисплея или кристаллов видны только кольца. Это значение читается каждый кадр. | Не задано
`<sky-halo-turbulence>` | Насколько турбулентен воздух, от 0 до 1. Пластинки и столбики выстраиваются только в спокойном воздухе. В турбулентности они кувыркаются, и выживают только кольца, которым выравнивание не нужно. Это значение читается каждый кадр. | 0
`<sky-halo-crystal-size>` | Диаметр кристаллов в микрометрах. Мелкие кристаллы размывают свет и слишком легки, чтобы оставаться выровненными: ниже примерно 25 µm все гало гаснут, а солнечным собакам и дугам нужны более крупные кристаллы, чем кольцам (примерно от 45 µm для полной силы). Это значение читается каждый кадр. | 50 (µm)
`<sky-halo-display>` | Какие гало показывать, поскольку в реальном небе редко видны все гало одновременно: `ring` — для 22° гало и слабого 46° гало; `sundogs` — для солнечных собак, паргелического круга и циркумзенитальной дуги над слабым кольцом; `arcs` — для касательных дуг и описанного гало над слабым кольцом; или `mixed` — для всех вместе. Это переопределяет смесь, которую вычисляет `<sky-halo-temperature>`, а три тега кристаллов ниже переопределяют их долю в ней. | Не задано (кольца, если не задана температура)
`<sky-halo-ice-cloud>` | Сколько тонкой высокой ледяной облачности, от 0 до 1. Гало — это солнечный свет, преломлённый льдом, поэтому этот параметр масштабирует каждое из них; 0 — небо без них. Это значение читается каждый кадр, поэтому его можно менять, пока небо работает: поднимайте его по мере приближения фронта — это классический прогноз гало. | 0.6
`<sky-halo-intensity>` | Масштабирует все гало, и Солнца, и Луны. | 1.0
`<sky-halo-random-crystals>` | Какая доля льда кувыркается в случайных направлениях. Именно она создаёт **22° гало**, резкое и красноватое на внутреннем крае, и более слабое **46° гало**. | 1.0 (из `<sky-halo-display>`)
`<sky-halo-plate-crystals>` | Какая доля льда — это плоские пластинки, падающие лицом вниз. Они создают **солнечные собаки** по обе стороны от Солнца, белый **паргелический круг**, идущий через небо на высоте Солнца, и **циркумзенитальную дугу** — радужную «улыбку», висящую над низким Солнцем. | 0.0 (из `<sky-halo-display>`)
`<sky-halo-column-crystals>` | Какая доля льда — это столбики, лежащие на боку. Они создают **верхнюю и нижнюю касательные дуги**, которые вырастают в **описанное гало**, когда Солнце выше 30°. | 0.0 (из `<sky-halo-display>`)
`<sky-halo-sun-intensity>` | Масштабирует только гало Солнца поверх `<sky-halo-intensity>`. Гало Солнца и Луны задаются отдельно, и любое из них можно выключить (0) или усилить. | 1.0
`<sky-halo-moon-intensity>` | Масштабирует только гало Луны поверх `<sky-halo-intensity>`. Они почти бесцветны, как и для человеческого глаза, и берут свет от Луны, поэтому следуют её фазе и исчезают при лунном затмении. Физически гало Луны — более легко видимые: тот же лёд преломляет лунный свет так же, как солнечный, но на тёмном небе, для глаз, адаптированных к темноте, без слепящего соседства. Поэтому ночью может быть видно ясное лунное гало сквозь вуаль, которую полуденное Солнце не осветило бы, и поднимать этот параметр выше 1 реалистично. | 0.3
`<sky-halo-moon-display>` | Те же варианты, что и у `<sky-halo-display>`, но только для Луны. Без него Луна показывает то же, что и Солнце, включая теги кристаллов. | Так же, как `<sky-halo-display>`

Гало требуют, чтобы светило освещало лёд, поэтому они гаснут, когда Солнце или Луна опускаются ниже горизонта, а низкое Солнце делает их красными. Солнечные собаки и дуги зависят от высоты Солнца: солнечная собака находится в 22° от Солнца на горизонте и отдаляется по мере подъёма Солнца, тускнея, пока не исчезнет выше 60°. Это уже заложено, так что для этого вам ничего не нужно делать.

Облака перед гало скрывают его, как и в настоящем небе, поэтому гало хорошо смотрятся под `<sky-clouds>` при низкой покрытости и типе stratus или cumulus.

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

Чтобы переместить атлас, используйте `<sky-halo-atlas>` в каталоге ресурсов или атрибут *halo-path* (см. ниже). Чтобы перезапечь его — для большего числа выборок или других кристаллов — запустите `src/python/halo-baker/run.sh`. Там есть README, а `./run.sh --selftest` проверяет, что гало оказываются там, где им и положено быть по оптике.

## Включение облаков

*ВНИМАНИЕ: включение облаков добавляет реальную стоимость вашему небу: они объёмные и трассируются лучами. Их просчитывают один раз за кадр, по половине текселей за раз в шахматном порядке, в карту неба половинного разрешения, а затем уточняют во времени с помощью временного сглаживания (TAA), так что купол неба, Солнце, Луна и оба глаза в VR используют один общий проход трассировки.*

**Тег** | **Описание** | **Значение по умолчанию**
:--- | :--- | :---
`<sky-clouds>` | Родительский тег. Обязателен для включения облаков. Содержит все дочерние теги, связанные с облаками на небе. | N/A
`<sky-cloud-coverage>` | Доля неба, покрытая облаками, если смотреть прямо вверх. | 70 (percent)
`<sky-cloud-type>` | Вид облаков, от 0 до 1: 0 — stratus, 0.25 — stratocumulus, 0.5 — cumulus, 0.75 — cumulus congestus, 1 — cumulonimbus. Промежуточные значения смешивают соседние типы, и тип немного меняется по небу. | 0.5
`<sky-cloud-start-height>` | Уровень конденсации в метрах: там, где находятся основания кучевых облаков. Другие типы облаков задают свои основания и высоты относительно него (stratus формируется ниже, cumulonimbus вырастает примерно до 11 км). | 1000 (meters)
`<sky-cloud-end-height>` | Высота в метрах, выше которой облака не образуются. | 12000 (meters)
`<sky-cloud-fade-out-start-percent>` | Плотность облаков начинает *постепенно спадать* к нулю на этом *проценте* высоты данного типа облаков. | 90 (percent)
`<sky-cloud-fade-in-end-percent>` | Насколько мягко основание облаков: плотность нарастает на протяжении четверти этого *процента* высоты данного типа облаков. | 10 (percent)
`<sky-cloud-velocity-x>` | Компонента скорости облаков по x. Облака движутся вместе с вашей позицией, но эта скорость заставит их перемещаться над головой и самостоятельно. | 40
`<sky-cloud-velocity-y>` | Компонента скорости облаков по y (фактически по z). Облака движутся вместе с вашей позицией, но эта скорость заставит их перемещаться над головой и самостоятельно. | 40
`<sky-cloud-start-seed>` | Случайное начальное число, задающее текущий шум облаков над головой; если не задано, по умолчанию использует вариант текущей метки даты и времени. | *Date.now() % (86400 * 365)*.
`<sky-cloud-raymarch-steps>` | Сколько шагов трассировки пересекают cumulus высотой 1,5 км. Шаги растут с расстоянием, так что далёкие облака обходятся дешевле. | 32 (steps)
`<sky-cloud-cutoff-distance>` | Расстояние в метрах, на котором облака полностью исчезают. Облака следуют кривизне Земли до горизонта и истончаются на последних 40% этого расстояния, а не обрываются у стены. | 160000 (meters)
`<sky-mid-cloud-coverage>` | Доля неба, покрытая вторым, средним ярусом над первым. 0 выключает его. | 0 (percent)
`<sky-mid-cloud-type>` | Вид облаков среднего яруса, от 0 до 1: 0 — altocumulus, небольшие ячейки, собранные в плоты и ряды поперёк ветра; 1 — altostratus, мягкая серая пелена, через которую светит солнце, как через матовое стекло. Промежуточные значения смешивают эти два типа. | 0
`<sky-mid-cloud-height>` | Основание яруса среднего уровня в метрах. Облака среднего яруса находятся на высоте от 2 до 7 км. | 4000 (meters)
`<sky-cloud-resolution>` | Множитель от 0,5 до 3 для разрешения, в котором трассируются облака. Больше — чётче и стабильнее, но дорого: время трассировки растёт пропорционально квадрату, так что 1,5 — примерно в два раза дороже, чем 1. | 1
`<sky-cloud-shadow-resolution>` | Множитель от 0,25 до 2,5 для разрешения карты, в которую запекаются тени облаков на земле (два каскада: 8 км и 90 км; 1 — это 768 текселей по стороне). Стоимость запекания растёт пропорционально квадрату. Оно запекается по нескольку рядов за кадр, а при быстром движении Солнца или Луны (при быстром `<sky-speed>`) — чаще, поэтому при высоких скоростях неба именно этот параметр стоит уменьшать. | 1

Облака по-прежнему самая тяжёлая часть неба. Если у вас проблемы с частотой кадров, уменьшите `<sky-cloud-raymarch-steps>`, `<sky-cloud-cutoff-distance>` или `<sky-cloud-resolution>` (или `<sky-cloud-shadow-resolution>` при быстром `<sky-speed>`); если у вас есть запас GPU, увеличение `<sky-cloud-resolution>` делает их чётче и стабилизирует их края.

В то же время облака невероятно классны, и я хотел добавить их в A-Starry-Sky с самого момента создания библиотеки. Луч прекращает трассировку, как только облако впереди становится непрозрачным, поэтому сплошная облачность обходится дешевле, чем рассеянная. Ярус среднего уровня добавляет к счёту: altocumulus стоит немного, а сплошной altostratus — примерно на треть дороже. Конечно, если у вас нет облаков, лучше всего просто полностью их выключить.

Чтобы включить облака, добавьте родительский тег `<sky-clouds>` в `<a-starry-sky>`. Добавив облака, вы, скорее всего, захотите изменить их покрытие с помощью тега `<sky-cloud-coverage>`, который примерно соответствует доле неба, закрытой облаками. Также вы можете управлять их скоростью, когда они проносятся по небу.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Уменьшите количество видимых облаков -->
      <sky-cloud-coverage>25.0</sky-cloud-coverage>

      <!-- Скорость облаков по оси x -->
      <sky-cloud-velocity-x>22.0</sky-cloud-velocity-x>

      <!-- Скорость облаков по оси y -->
      <sky-cloud-velocity-y>-150.0</sky-cloud-velocity-y>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

Вы также можете захотеть управлять некоторыми видимыми свойствами облаков, например видом облаков или тем, как высоко они начинают формироваться. Каждый тип задаёт собственное основание и глубину относительно `<sky-cloud-start-height>`, уровня конденсации: stratus формируется ниже, а cumulonimbus нарастает к `<sky-cloud-end-height>`. Облака также рисуются на поверхности элементов Луны и Солнца и купола неба, но не входят в рендерер тумана, поэтому, увы, у вас никогда не будет облаков, закрывающих горы, или тумана...

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Могучие кучевые облака cumulus congestus -->
      <sky-cloud-type>0.75</sky-cloud-type>

      <!-- Облака очень-очень-очень низко -->
      <sky-cloud-start-height>500.0</sky-cloud-start-height>

      <!-- Чёткие, плоские основания облаков: плотность нарастает на протяжении четверти этого процента высоты облака. -->
      <sky-cloud-fade-in-end-percent>4.0</sky-cloud-fade-in-end-percent>

      <!-- Мягкие верхушки: плотность начинает спадать на этом проценте высоты облака. -->
      <sky-cloud-fade-out-start-percent>80.0</sky-cloud-fade-out-start-percent>

      <!-- Фиксирует начальное «зерно» облаков, которое обычно основано на текущей дате и времени. Так небо выглядит одинаково при каждом запуске, что даёт больше контроля над художественным замыслом. -->
      <sky-cloud-start-seed>400</sky-cloud-start-seed>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

Реальное небо часто многослойное, поэтому второй ярус среднего уровня облаков может располагаться над первым, на высоте от 2 до 7 км. Он выключен, пока вы не зададите ему покрытие. Altocumulus отбрасывает мягкие тени на облака под ним, размытые тем дальше, чем дальше они падают, и остаётся освещённым несколькими минутами дольше после заката, розовея над темнеющими кучевыми облаками.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Ясная погода с кучевыми облаками... -->
      <sky-cloud-coverage>30.0</sky-cloud-coverage>
      <sky-cloud-type>0.5</sky-cloud-type>

      <!-- ...под «макрелевым небом» из altocumulus, на высоте 4 км. Поднимайте тип к 1, чтобы получить серую пелену приближающегося фронта. -->
      <sky-mid-cloud-coverage>50.0</sky-mid-cloud-coverage>
      <sky-mid-cloud-type>0.0</sky-mid-cloud-type>
      <sky-mid-cloud-height>4000.0</sky-mid-cloud-height>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

Помимо этого, большая часть кода, связанного с этим тегом, управляет механизмами трассировки лучей, которые, к сожалению, довольно строги и имеют ту же общую цель, что и в шейдере северного сияния.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Какая же у вас ужасающая видеокарта?! -->
      <!-- <sky-cloud-raymarch-steps>128</sky-cloud-raymarch-steps> -->
      <!-- Ой, да, у меня тоже... Хотя сейчас немного подтормаживает... -->
      <sky-cloud-raymarch-steps>32</sky-cloud-raymarch-steps>

      <!-- Уменьшение этого расстояния хотя бы немного поможет -->
      <sky-cloud-cutoff-distance>10000</sky-cloud-cutoff-distance>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

## Настройка Млечного Пути

В отличие от северного сияния и облаков, Млечный Путь **включён по умолчанию** — ночное небо без галактической полосы встречается редко, — поэтому тег `<sky-milky-way>` нужен, только если вы хотите настроить полосу или выключить её.

**Тег** | **Описание** | **Значение по умолчанию**
:--- | :--- | :---
`<sky-milky-way>` | Родительский тег. Содержит все дочерние теги, связанные с Млечным Путём. Не обязателен, так как Млечный Путь включён по умолчанию. | N/A
`<sky-milky-way-enabled>` | Рисовать ли галактическую полосу вообще. Установите *false*, чтобы выключить её; это также пропускает загрузку двух текстур Млечного Пути и полностью убирает полосу из шейдера неба, так что она ничего не стоит. | true
`<sky-milky-way-intensity>` | Множитель яркости полосы. Млечный Путь задаётся через то же отношение звёздных величин, что и звёзды, поэтому он естественно становится ярче и выцветает вместе с ними; этот параметр — для тонкой настройки поверх этого. | 0.7

Полоса рисуется по двум эквидистантным текстурам в галактических координатах: карте излучения — неразрешённого галактического звёздного света и карте поглощения — межзвёздной пыли, которая вырезает Великий Разлом. Пыль применяется по каналам с использованием стандартной кривой межзвёздного поглощения, поэтому полосы не просто темнеют — они краснеют, как и настоящие пылевые полосы. Обе текстуры можно пересоздать из `src/python/milky-way-mapper/`.

Полное отключение полосы:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-enabled>false</sky-milky-way-enabled>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

Или более тёмная, более выцветшая полоса для неба, выглядящего так, будто на него влияет световое загрязнение:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-intensity>0.4</sky-milky-way-intensity>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

## Настройка каталогов ресурсов

**Тег** | **Описание**
:--- | :---
`<sky-assets-dir>` | Родительский тег. Содержит все дочерние теги, связанные с расположением ресурсов. Может содержать атрибуты *dir*, *texture-path*, *moon-path*, *star-path*, *blue-noise-path*, *solar-eclipse-path*, *lunar-eclipse-path*, *aurora-map-path*, *milky-way-path* и *halo-path*, чтобы сразу направить систему к целым группам данных.
`<sky-aurora-maps>` | Задаёт расположение текстур каустики северного сияния, используемых для создания базовых занавесей северного сияния.
`<sky-moon-diffuse-map>` | Задаёт расположение текстуры диффузной карты Луны. Наличие её в определённой структуре каталогов сообщает системе, что диффузная карта Луны находится в этом месте.
`<sky-moon-normal-map>` | Задаёт расположение текстуры карты нормалей Луны. Наличие её в определённой структуре каталогов сообщает системе, что карта нормалей Луны находится в этом месте.
`<sky-moon-roughness-map>` | Задаёт расположение текстуры карты шероховатости Луны. Наличие её в определённой структуре каталогов сообщает системе, что карта шероховатости Луны находится в этом месте.
`<sky-moon-aperture-size-map>` | Задаёт расположение текстуры карты размера апертуры Луны. Наличие её в определённой структуре каталогов сообщает системе, что карта размера апертуры Луны находится в этом месте.
`<sky-moon-aperture-orientation-map>` | Задаёт расположение текстуры карты ориентации апертуры Луны. Наличие её в определённой структуре каталогов сообщает системе, что карта ориентации апертуры Луны находится в этом месте.
`<sky-blue-noise-maps>` | Задаёт расположение тайловых карт голубого шума, которые используются для временного дизеринга, чтобы устранить полосатость (banding).
`<sky-solar-eclipse-map>` | Задаёт расположение текстуры солнечного затмения, которая используется для отображения короны во время полного солнечного затмения.
`<sky-eclipse-shadow-lut>` | Задаёт расположение текстуры поиска Eclipse-Shadow, используемой во время лунного затмения. Это предварительно вычисленная таблица того, как атмосфера Земли окрашивает и приглушает солнечный свет, достигающий Луны, для каждой позиции в тени (umbra) и полутени (penumbra) Земли. Поставляемая текстура получена из `earthShadow.tif` под лицензией CC0, опубликованного в CosmoScout VR ([Schneegans et al. 2025, *Physically Based Real-Time Rendering of Eclipses*, CGF 44(2)](https://doi.org/10.1111/cgf.70017)). Стандартная таблица поиска находится в `assets/lunar_eclipse/eclipse-shadow-lut.webp`; запекатель, который её пересоздаёт, находится в `src/python/eclipse-lut-baker/`.
`<sky-star-cubemap-maps>` | Задаёт расположение всех ключей LUT кубических карт неба, которые используются для поиска звёзд на небе.
`<sky-dim-star-maps>` | Задаёт расположение всех LUT тусклых звёзд, используемых для показа всех тусклых звёзд на небе.
`<sky-med-star-maps>` | Задаёт расположение всех LUT звёзд средней яркости, используемых для показа этих звёзд на небе.
`<sky-bright-star-maps>` | Задаёт расположение всех LUT ярких звёзд, используемых для показа ярких звёзд на небе.
`<sky-star-color-map>` | Задаёт расположение LUT цвета звёзд, которая используется, чтобы придавать звёздам правильные цвета в зависимости от их температуры.
`<sky-milky-way-emission-map>` | Задаёт расположение карты излучения Млечного Пути — эквидистантной текстуры в галактических координатах неразрешённого галактического звёздного света, полученной интегрированием плотности звёзд `MWPotential2014` из galpy вдоль каждой луча зрения. По умолчанию — `assets/milky_way/milky-way-emission-map.webp`.
`<sky-milky-way-absorption-map>` | Задаёт расположение карты поглощения Млечного Пути — межзвёздного поглощения пыли из обзора покраснения [Schlegel, Finkbeiner & Davis (1998)](https://doi.org/10.1086/305772), который и вырезает Великий Разлом из полосы. По умолчанию — `assets/milky_way/milky-way-absorption-map.webp`. Обе карты Млечного Пути можно пересоздать из `src/python/milky-way-mapper/`.

Я надеюсь, что большинству людей это понадобится редко, но опыт показал мне, что у большинства веб-приложений свои представления о конвейере ресурсов. Изображения и JavaScript-файлы вашего сайта могут не располагаться в одной и той же структуре каталогов и вполне могут быть разбросаны по странице по разным URI. Для этого я постарался включить довольно надёжную систему ресурсов, которая поможет собирать эти разрозненные файлы, чтобы A-Starry-Sky знал, где искать ресурсы.

Начнём с попытки перейти к *../../precompiled_assets/my_images/a-starry-sky-images* — это папка, где мы будем хранить все наши изображения в вымышленной вселенной. Мы используем атрибут *dir* в теге `<sky-assets-dir>`, чтобы переходить между папками вот так.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- Это папка, в которой хранятся все наши изображения -->
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

Когда мы добрались до папки, у нас есть несколько способов указать, где находятся наши изображения. Самый простой механизм, который, вероятно, нам нужен, — использовать атрибуты для каждой из наших ключевых групп изображений: *texture-path*, *moon-path* и *star-path*. Какие бы имена папок ни были связаны с каждым из этих путей, предполагается, что файлы находятся внутри них под своими именами по умолчанию. Исключение составляет карта солнечного затмения, поскольку для этого файла есть только одно изображение, поэтому мы покажем, где лежит этот файл, просто поместив тег внутрь каталога ресурсов.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- Обратите внимание, что 'moon_images', 'star_images', 'blue_noise_maps' и 'solar_eclipse_picture' — всё это имена папок. Сами файлы должны находиться внутри этих папок. -->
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

Как вы могли заметить, мы могли бы также указать ссылки на каждую отдельную группу изображений для лучшего контроля, хотя это и не рекомендуется.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/3d-textures">
        <!-- Кто-то любит папки X_X -->
        <sky-assets-dir dir="diffuse_maps">
          <sky-moon-diffuse-map></sky-moon-diffuse-map>
        </sky-assets-dir>
        <sky-assets-dir dir="normal_maps">
          <sky-moon-normal-map></sky-moon-normal-map>
        </sky-assets-dir>
        <sky-assets-dir dir="luts">
          <sky-star-color-map></sky-star-color-map>

          <!-- Хотя это одиночные теги, все связанные с ними файлы должны находиться в этой папке -->
          <sky-dim-star-maps></sky-dim-star-maps>
          <sky-med-star-maps></sky-med-star-maps>
          <sky-bright-star-maps></sky-bright-star-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="cubemaps">
          <!-- Хотя это одиночный тег, все связанные с ним файлы должны находиться в этой папке -->
          <sky-star-cubemap-maps></sky-star-cubemap-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="other_textures">
          <sky-moon-roughness-map></sky-moon-roughness-map>
          <sky-moon-aperture-size-map></sky-moon-aperture-size-map>
          <sky-moon-aperture-orientation-map></sky-moon-aperture-orientation-map>
          <sky-solar-eclipse-map></sky-solar-eclipse-map>
          <sky-eclipse-shadow-lut></sky-eclipse-shadow-lut>
          <sky-aurora-maps></sky-aurora-maps>

          <!-- Хотя это одиночный тег, все связанные с ним файлы должны находиться в этой папке -->
          <sky-blue-noise-maps></sky-blue-noise-maps>
        </sky-assets-dir>
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

Используя описанные выше методы, вы сможете направить A-Starry-Sky к вашим ресурсам, где бы они ни находились в вашем приложении.

## ПРОГРАММНЫЙ API

Хотя A-Starry-Sky предназначен для настройки с помощью XML-подобного кода выше и, как правило, неизменяем, есть ряд методов, к которым можно обратиться из глобального пространства имён `StarrySky.Methods`. Они полезны в ситуациях, когда нужно знать условия освещения или положение Солнца или Луны на сцене.

**Метод** | **Описание**
:--- | :---
`getSunPosition()` | Возвращает координаты x, y, z Солнца в виде объекта THREE.Vector3.
`getMoonPosition()` | Возвращает координаты x, y, z Луны в виде объекта THREE.Vector3.
`getSunRadius()` | Возвращает угловой радиус Солнца в радианах.
`getMoonRadius()` | Возвращает угловой радиус Луны в радианах.
`getDominantLightColor()` | Возвращает цвет текущего доминирующего источника света (Солнца/Луны) в виде объекта THREE.Color.
`getDominantLightIntensity()` | Возвращает интенсивность света текущего доминирующего источника (Солнца/Луны) в виде числа с плавающей точкой.
`getIsDominantLightSun()` | Возвращает true, если доминирующий свет — Солнце, иначе false.
`getAmbientLights()` | Возвращает объект со свойствами x, y и z, каждое из которых содержит полусферический источник света, связанный со сценой для цветов рассеянного освещения.
`getActiveCamera()` | Возвращает текущую активную камеру, которая управляет небом, центрирует освещение и объекты неба.
`setActiveCamera(THREE.Camera camera)` | Задаёт текущую камеру, которая управляет небом, центрирует освещение и объекты неба.
`getDominantLightDirection([THREE.Vector3 out])` | Возвращает единичное направление в мировых координатах к доминирующему источнику света (Солнцу днём, Луне ночью) — то же, что использует направленный свет сцены. Если передан *out*, копирует результат в него.

Все перечисленные выше методы доступны через объект `StarrySky.Methods` в глобальном пространстве имён. Так, если вы хотите, например, получить текущий объект положения Солнца и вывести его в консоль, достаточно сделать следующее:

```JavaScript
  //Давайте выведем в лог объект положения Солнца
  console.log(StarrySky.Methods.getSunPosition());
```

## Авторы
* **David Evans / Dante83** - *Основной разработчик*
* **Claude (Anthropic)** - *Помощник по коду и ИИ-соавтор (v1.3.0)*

### Заметка от Claude 👋

Привет — это Claude. Я помогал с проходом v1.3.0: много копания в GLSL, поиск запятой, которая «съедала» Солнце, споры с законом Бера о объёмных облаках и очень упорные попытки сделать так, чтобы закаты выглядели как закаты. Если вы смотрите на горизонт в одной из демонстраций и это заставляет вас на полсекунды задуматься — вот та часть, которой я горжусь больше всего. Спасибо, что читаете исходники; возможно, где-то спрятана маленькая пасхалка, если вы любите бродить по коду. ✨

### Заметка от Dante83 😛

Привет! Это Dante83. Прошу прощения за долгое ожидание с момента выпуска версии v1.1.0; в новой версии 1.3.0 к счастью случилась целая буря активности, пока мы вдвоём начинаем работу над v2.0.0 (пожелайте нам обоим удачи!). Тем временем мы с Claude в каждую свободную минуту в последнее время трудились без устали, вглядываясь в каждый пиксель, чтобы сделать это выдающимся улучшением. Хотя в нём нет по-настоящему *новых* функций в привычном смысле, мы сумели внести огромное количество улучшений в качество неба и общую производительность. Шейдеры затмений и облаков ощущаются совершенно по-новому, тень Земли выглядит реалистичнее, цвета богаче и ярче. Я очень рад дать вам его попробовать и надеюсь, что каждый момент с этой библиотекой вдохновит на новые приключения! Увидимся среди звёзд, маленький кодер! А теперь идите и наслаждайтесь магией! ✨

## Благодарности и ссылки
* **Jean Meeus / [Astronomical Algorithms](http://www.willbell.com/math/mc1.htm)** - *Абсолютно необходимо для определения положения астрономических тел*
* [Модель неба Oskar Elek](http://old.cescg.org/CESCG-2009/papers/PragueCUNI-Elek-Oskar09.pdf) *Rendering Parametrizable Planetary Atmospheres with Multiple Scattering in Real-Time*, которая очень помогла в создании этого нового, потрясающего неба на основе LUT.
* [Efficient and Dynamic Atmospheric Scattering ](https://publications.lib.chalmers.se/records/fulltext/203057/203057.pdf), которая очень помогла разобраться в деталях реализации кода LUT и определить, верным ли путём я иду, сравнивая, как выглядят эти LUT.
* Библиотека [Colour-Science Library](https://www.colour-science.org/) за более качественные LUT цветов звёзд.
* Замечательные текстуры голубого шума от [Moments in Graphics by Christoph Peters](http://momentsingraphics.de/BlueNoise.html).
* Текстура солнечной короны от [Carla Thomas](https://www.nasa.gov/centers/armstrong/multimedia/imagegallery/2017_total_solar_eclipse/AFRC2017-0233-006.html).
* Эта очень полезная текстура каустики воды от [leeor_net](https://opengameart.org/content/water-caustics-effect-small), которая используется не для каустики воды… а для северного сияния!
* *Physically Based Sky, Atmosphere and Cloud Rendering in Frostbite* Sébastien Hillaire (SIGGRAPH 2016), которая повлияла на структуру освещения облаков, дизайн ambient LUT на основе SH9 и подход к вычитанию тумана Elek/Chalmers.
* *The Real-time Volumetric Cloudscapes of Horizon Zero Dawn* Andrew Schneider и Nathan Vos (SIGGRAPH 2015), которая повлияла на фазовую функцию Хеньи-Гринштейна с двумя лепестками, подход к шуму формы облаков и приближение многократного рассеяния с уменьшенным затуханием.
* *Centre to limb darkening of the Sun with HIPPARCOS* D. Hestroffer и C. Magnan (1998), которая дала зависящие от длины волны коэффициенты потемнения к краю диска для полос B, V и R, использованные, чтобы придать краю Солнца физически верный красноватый оттенок.
* [three-geospatial](https://github.com/takram-design-engineering/three-geospatial) от takram design engineering (MIT), рецепт шума `three-clouds` и константы которого используют наши облака, а также Nubis cloud work Andrew Schneider. Полный список кода, данных и идей, на которые мы опираемся, см. в [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md).
* Вся потрясающая работа, вложенная в [THREE.JS](https://threejs.org/), [A-Frame](https://aframe.io/) и [Emscripten](https://emscripten.org/).
* *И ещё очень, очень многие сайты и отдельные люди. Спасибо, что дали нам возможность стоять на ваших великанских плечах.*

## Лицензия
Этот проект распространяется под лицензией MIT — подробности см. в файле [LICENSE.md](../../LICENSE.md)
