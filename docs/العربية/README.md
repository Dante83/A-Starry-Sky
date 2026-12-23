[🇬🇧 English](../../README.md) · [🌍 العربية ▾](../README.md)

# A-Starry-Sky

A-Starry-Sky هو قبة سماء لـ [A-Frame Web Framework](https://aframe.io/). يهدف إلى توفير مكوّن بسيط وجاهز للإدراج، يمكنك استخدامه لإنشاء دورات نهار وليل جميلة في أعمالك.

> **تحذير: يتطلب وحدة معالجة رسومية (GPU) قوية — لا تفتحه على الهاتف المحمول.**

**متطلبات وحدة معالجة الرسوميات:** يجب أن يبلّغ متصفحك عن 32 وحدة نسيج على الأقل (`MAX_TEXTURE_IMAGE_UNITS`). يضمن WebGL2 فقط 16 وحدة، وعلى جهاز يحوي 16 وحدة لن ترسم بعض أجزاء المشهد. يمكنك التحقق من جهازك عبر [webglreport.com](https://webglreport.com/?v=2) تحت "Max Texture Image Units".

**[العرض المباشر](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=today)** — سماء بالوقت الحقيقي لتاريخ اليوم فوق الصحراء.

| المثال | الوصف |
|:---|:---|
| [كسوف الشمس](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=eclipse) | كسوف شمسي كلي مع الإكليل |
| [كسوف القمر](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=lunar-eclipse) | ظل الأرض على القمر |
| [نجمة الميلاد (1226 م)](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=christmas-star) | الاقتران العظيم بين المشتري وزحل |
| [المريخ](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars) | غلاف جوي مريخي مخصص |
| [غلاف جوي مخصص](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mie-rayleigh) | قيم استطارة Mie/Rayleigh مختلفة |
| [ارتفاع كبير](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude) | السماء من ارتفاع 20 كم |
| [الشفق القطبي الشمالي](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora) | ⚠️ يستهلك الكثير من وحدة معالجة الرسوميات |
| [غيوم خفيفة](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-light) | ⚠️ يستهلك الكثير من وحدة معالجة الرسوميات |
| [غيوم متوسطة](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-medium) | ⚠️ يستهلك الكثير من وحدة معالجة الرسوميات |
| [غيوم كثيفة](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-heavy) | ⚠️ يستهلك الكثير من وحدة معالجة الرسوميات |
| [Layered Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=layered-clouds) | سحب ركامية تحت طبقة متوسطة من الركام المتوسط · ⚠️ يستهلك الكثير من وحدة معالجة الرسوميات |
| [Mackerel Sky](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mackerel-sky) | صفحة متموجة من الركام المتوسط في ضوء آخر النهار · ⚠️ يستهلك الكثير من وحدة معالجة الرسوميات |
| [Overcast](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=overcast) | سحب طبقية منخفضة تحت طبقة سميكة من الطبقي المتوسط · ⚠️ يستهلك الكثير من وحدة معالجة الرسوميات |
| [Building Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=storm) | سحب شاهقة تتنامى نحو عاصفة · ⚠️ يستهلك الكثير من وحدة معالجة الرسوميات |
| [Sunset Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sunset-clouds) | الشمس الغاربة تضيء طبقتين من السحب من الأسفل · ⚠️ يستهلك الكثير من وحدة معالجة الرسوميات |
| [Sundogs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sundogs) | شموس كاذبة ودائرة شمسية حول شمس الصباح المنخفضة |
| [22° Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-22) | الهالة الكلاسيكية بزاوية 22° حول الشمس |
| [Tangent Arcs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-arcs) | القوس المماسي العلوي والهالة المحيطة |
| [Full Halo Display](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-mixed) | الهالة والشموس الكاذبة والأقواس معًا |
| [Moon Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=moon-halo) | هالة بزاوية 22° حول القمر |
| [Milky Way](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=milky-way) | ليلة محاق ودرب التبانة فوق الرأس |
| [Great Aurora Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora-storm) | عاصفة مغناطيسية أرضية Kp 9 فوق فيربانكس في ألاسكا · ⚠️ يستهلك الكثير من وحدة معالجة الرسوميات |

> **أفضل معًا:** صدر A-Starry-Sky 1.3.0 بالتزامن مع **a-water** و**a-faraway-land**، وقد صُممت بعض الميزات لأجلهما. تقرأ ظلالهما وانعكاساتهما وإضاءة السماء من السماء عندما تكون الثلاثة في الصفحة نفسها. كل ما في السماء يعمل وحده، لكن **ظلال الغيوم على الأرض والبحر، وانعكاسات الغيوم، وإضاءة السماء المصبوغة بلون الغيوم، والإضاءة العالمية للسماء** (انظر [الإضاءة للعالم تحت السماء](#الإضاءة-للعالم-تحت-السماء)) تُثمر أساسًا عندما تأتي تضاريسك ومياهك من هذين المكونين. تلتقط المواد المضاءة في three.js العادية والأشكال البدائية في A-Frame ظلال الغيوم أيضًا، لكن a-water وa-faraway-land وحدهما يقرآن انعكاسات الغيوم، وما عداهما لا يفعل.

## المتطلبات الأساسية

هذا مبني لـ [A-Frame Web Framework](https://aframe.io/) بالإصدار 1.8.0 فما فوق. ويتطلب أيضًا متصفحًا متوافقًا مع Web XR.

`https://aframe.io/releases/1.8.0/aframe.min.js`

## التثبيت

انسخ *a-starry-sky.v1.3.1.min.js* ومجلدي *assets* و*wasm* إلى مشروعك. أضف السكربتات التالية إلى HTML الخاص بك — لاحظ أن `starry-sky-web-worker.js` **غير مُضمّن هنا**؛ بل يُشار إليه مباشرةً على وسم `<a-starry-sky>`.

البناء من المصدر: يوجد الإصدار في `src/python/version.txt` (وهو `1.3.0` فقط). عدّله ثم شغّل `python3 src/python/make-combined.py`. يكتب هذا الملفين `.js`/`.min.js` المرقّمين بالإصدار، ويعيد كتابة نسختي `.master.js`/`.master.min.js` الثابتتين، ويحذف ملفات الإصدار السابق من `dist/`.

```html
<script src="https://aframe.io/releases/1.8.0/aframe.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/a-starry-sky.v1.3.1.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/wasm/interpolation-engine.js"></script>
```

بعد إعداد هذه المراجع، أضف مكوّن `<a-starry-sky>` إلى وسم `<a-scene>` الخاص بـ A-Frame مع إشارة إلى عنوان URL لعامل الويب (web worker) الخاص بحالة السماء، على النحو التالي.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js"></a-starry-sky>
</a-scene>
```

هذا الكود الأساسي يوفّر لك سماءً تتحرك في الوقت الحقيقي على خط العرض وخط الطول لسان فرانسيسكو، كاليفورنيا. لكن يمكننا فعل ما هو أكثر من ذلك بكثير. يأتي A-Starry-Sky بمجموعة كبيرة من وسوم HTML المخصصة للمساعدة في تخصيص
حالة سمائك.

**ملاحظة: صندوق السماء هذا غير قابل للتغيير. أي أن الإعدادات التي تبدأ بها ستبقى ثابتة في أي صفحة معينة. للأسف، في الوقت الحالي، يصعب جدًا جعل الكود قابلًا للتغيير.**

## تحديد الموقع

**الوسم** | **الوصف** | **القيمة الافتراضية**
:--- | :--- | :---
`<sky-location>` | الوسم الأب. يحتوي على وسمي خط العرض وخط الطول الفرعيين. | غير متاح
`<sky-latitude>` | يحدد خط عرض الموقع. شمال خط الاستواء **موجب**. | 38
`<sky-longitude>` | يحدد خط طول الموقع. غرب [خط الزوال الرئيسي](https://en.wikipedia.org/wiki/Prime_meridian) **سالب**. | -122

يمكنك ضبط سمائك على أي خط عرض وخط طول على كوكب الأرض. تفيد المواقع في منح لاعبيك إحساسًا بالفصول، عبر تغيير مسارات الشمس أو القمر. كما يحدد خط العرض النجوم التي تُرى في سماء ليلك. ويعدّ كل من خط العرض وخط الطول أيضًا أمرين حاسمين للأحداث المرتبطة بالوقت، مثل كسوف الشمس والقمر. وهذا صحيح بصفة خاصة في كسوف الشمس إن كنت تسعى لتجربة كسوف شمسي كلي. ومع ذلك، فإن تحديد الموقع أسهل من تحديد المكان الذي تريد أن تكون فيه. فقط خذ الموقع الذي تريده من [Google Earth](https://earth.google.com/web/) أو أي مصدر خرائط آخر، وأدخل القيم في وسومها المعنية على النحو التالي،

هيا بنا نذهب إلى نيويورك!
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

حسنًا، لكن ماذا عن بيرث في أستراليا؟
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

لاحظ أن خطوط الطول الواقعة غرب [خط الزوال الرئيسي](https://en.wikipedia.org/wiki/Prime_meridian) تكون سالبة (مثل نيويورك وبوينس آيرس).

## تحديد الوقت

**الوسم** | **الوصف** | **القيمة الافتراضية**
:--- | :--- | :---
`<sky-time>` | الوسم الأب. يحتوي على جميع الوسوم الفرعية المتعلقة بعناصر التاريخ أو الوقت. | غير متاح
`<sky-date>` | سلسلة التاريخ والوقت المحليين بالصيغة **السنة-الشهر-اليوم الساعة:الدقيقة:الثانية**/*2021-03-21 13:45:51*. قيم الساعة تعتمد أيضًا على نظام 0-23 ساعة. 0 تعني 12 صباحًا و23 تعني 11 مساءً. | التاريخ الحالي
`<sky-speed>` | مضاعِف الوقت المستخدم لتسريع الحسابات الفلكية أو إبطائها. | 1.0
`<sky-utc-offset>` | فرق التوقيت العالمي المنسّق (UTC) لهذا الموقع. القيم السالبة تعني غرب [خط الزوال الرئيسي](https://en.wikipedia.org/wiki/Prime_meridian)، على عكس قيم خط الطول. **لاحظ أن التوقيت العالمي المنسّق لا يتبع التوقيت الصيفي** | `round(longitude / 15)`

اضبط `<sky-date>` على **الوقت المحلي** للموقع الذي اخترته، ثم اضبط `<sky-utc-offset>` ليطابق المنطقة الزمنية هذه. على سبيل المثال، توقيت مدينة نيويورك هو UTC-4 (في الصيف) أو UTC-5 (في الشتاء) — ولا يُطبَّق التوقيت الصيفي تلقائيًا.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <!-- الموقع السابق للإعدادات -->
    <sky-location>
      <sky-latitude>40.7</sky-latitude>
      <sky-longitude>-74.0</sky-longitude>
    </sky-location>

    <!-- يمكنك ضبط فرق التوقيت UTC هكذا! -->
    <sky-time>
      <sky-utc-offset>-4</sky-utc-offset>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

لاحظ أنك ستضيف مرة أخرى وسم `<sky-time>` الأب الذي يحتوي على جميع وسوم الوقت الفرعية ذات الصلة.

مع ذلك، لست مضطرًا للبقاء مع توقيت الجهاز المحلي. فلنفعل شيئًا أكثر إثارة، مثل السفر عبر الزمن! سمعت أنه سيحدث [كسوف شمسي](https://eclipse.gsfc.nasa.gov/SEgoogle/SEgoogle2001/SE2024Apr08Tgoogle.html) مثير في [8 أبريل 2024 الساعة 1:27 مساءً (13:27 بتوقيت 24 ساعة) في دل ريو، تكساس](https://nationaleclipse.com/cities_total.html). هيا نذهب لنشاهده!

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

هل فاتتك [نجمة الميلاد](https://www.nasa.gov/feature/the-great-conjunction-of-jupiter-and-saturn)؟ لا، لا. ليس تلك. بل التي ظهرت عام 1226 م. حسنًا، من الجيد أن لدينا آلة زمن الآن، وأن A-Starry-Sky يدعم الكواكب الآن :D.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <sky-date>1226-12-26 21:00:00</sky-date>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

السفر عبر الزمن ممتع، لكنك قد تكون مهتمًا أيضًا بتغيير *سرعة* الوقت. غالبًا ما تسير دورات النهار والليل أسرع في عالم اللعبة منه في الواقع، أو قد ترغب في إيقاف الوقت نهائيًا لالتقاط لحظة محددة لأغراض الإضاءة لديك. لفعل ذلك، أضف وسم `<sky-speed>`.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <!-- سيكون هناك ثمانية أيام داخل العالم لكل يوم حقيقي. -->
      <sky-speed>8</sky-speed>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

بالطبع، إن كنت تفعل ذلك في عالم دائم، فاحرص على أخذ التدفق المتسارع للوقت في الحسبان عند إنشاء HTML الخاص بك. إعداد HTML ديناميكي لسمائك يعود إليك على أي حال.

## تعديل الإعدادات الجوية

**الوسم** | **الوصف** | **القيمة الافتراضية**
:--- | :--- | :---
`<sky-atmospheric-parameters>` | الوسم الأب. يحتوي على جميع الوسوم الفرعية المتعلقة بالإعدادات الجوية. | غير متاح
`<sky-camera-height>` | ارتفاع الكاميرا فوق الأرض. | 0.0km
`<sky-mie-directional-g>` | يصف مقدار الضوء المستطار للأمام بفعل استطارة Mie، وهي الهالة البيضاء التي تُرى حول الشمس بسبب الجسيمات الأكبر في الغلاف الجوي. كلما ارتفعت قيمة Mie-directional G، بدا الغلاف الجوي أكثر غبارًا. | 0.8
`<sky-sun-intensity>` | شدة الشمس في مظلّل الغلاف الجوي. | 1367.0
`<sky-moon-intensity>` | شدة القمر في مظلّل الغلاف الجوي. | 29.0
`<sky-mie-beta>` | اعتماد استطارة الضوء على اللون في استطارة Mie، وهي المسؤولة أساسًا عن "التوهج" القريب من الشمس. الاستطارة متجانسة تقريبًا عبر جميع الترددات. | rgb(4.44E-3, 4.44E-3, 4.44E-3)
`<sky-rayleigh-beta>` | اعتماد استطارة الضوء على اللون في استطارة Rayleigh، وهي المسؤولة أساسًا عن الاستطارة الزرقاء في السماء. لاحظ أن القناة الزرقاء تملك أكبر قدر من الاستطارة بشكل افتراضي. | rgb(5.8e-3, 1.35e-2, 3.31e-2)
`<sky-ozone-beta>` | اعتماد استطارة الضوء على اللون في طبقة الأوزون، وهي حاسمة للأزرق العميق قرب الغروب. | rgb(413.470734338, 413.470734338, 2.1112886E-13)
`<sky-atmosphere-height>` | ارتفاع القطع الذي ينتهي بعده "الغلاف الجوي". | 80.0 km
`<sky-radius-of-earth>` | نصف قطر الكوكب أو الأرض. | 6366.7 km
`<sky-rayleigh-scale-height>` | ارتفاع المقياس لتناقص استطارة Rayleigh، بافتراض تناقص أُسّي. تأتي استطارة Rayleigh من الغازات الجوية، ولذلك لها ارتفاع مقياس أكبر بكثير. | 8.4
`<sky-mie-scale-height>` | ارتفاع المقياس لتناقص استطارة Mie، بافتراض تناقص أُسّي. تأتي استطارة Mie من الجسيمات الأكبر، لذلك تميل إلى التناقص بسرعة أكبر، ومن هنا مقياس ارتفاع مميز أصغر. | 1.25
`<sky-ozone-percent-of-rayleigh>` | نسبة الأوزون الموجودة حاليًا في السماء، وتُستخدم لضبط عودة الأوزون عند الغروب. | 6E-7
`<sky-moon-angular-diameter>` | القطر الزاوي للقمر كما يظهر في السماء.  | 3.15 درجة
`<sky-sun-angular-diameter>` | القطر الزاوي للشمس كما يظهر في السماء. | 3.38 درجة
`<sky-number-of-atmospheric-lut-ray-steps>` | عدد الخطوات حتى حافة السماء التي يأخذها تتبّع الأشعة عند جمع الضوء لجداول البحث (LUT) الجوية. | 60 خطوة
`<sky-number-of-atmospheric-lut-gathering-steps>` | عدد الخطوات الزاوية المأخوذة عند كل نقطة على الشعاع من أجل الاستطارة من الرتبة k. | 32 خطوة
`<sky-number-of-scattering-orders>` | عدد مرات الاستطارة ذات الرتبة الأعلى (k) التي تُخبز في جدول البحث للاستطارة الداخلية. تزيد القيم الأعلى الجودة على حساب وقت خبز جدول البحث. | 4
`<sky-parameters-color-red>` | المكوّن الأحمر المستخدم في وسوم `<sky-rayleigh-beta>` و`<sky-mie-beta>` و`<sky-ozone-beta>`. | غير متاح
`<sky-parameters-color-green>` | المكوّن الأخضر المستخدم في وسوم `<sky-rayleigh-beta>` و`<sky-mie-beta>` و`<sky-ozone-beta>`. | غير متاح
`<sky-parameters-color-blue>` | المكوّن الأزرق المستخدم في وسوم `<sky-rayleigh-beta>` و`<sky-mie-beta>` و`<sky-ozone-beta>`. | غير متاح

تملك معاملات الغلاف الجوي واحدةً من أوسع واجهات البرمجة في قاعدة الكود بأكملها. ورغم أن هذه القيم يمكن استخدامها لإنشاء سموات مخصصة للمطور الماهر، فإن معظم المستخدمين سيرغبون في التمسك بالقيم الافتراضية. لكن بعض القيم هنا مفيدة بشكل خاص، وسهلة الفهم نسبيًا.

من أكثر العناصر احتمالًا لأن ترغب في تغييره حجم الشمس والقمر. في الحياة الواقعية، يبلغ القطر الزاوي للشمس 0.53 درجة، ويبلغ القطر الزاوي للقمر 0.50 درجة. استخدام هذه القيم في المحاكي سيمثّل الواقع بشكل أفضل، لكنها تبدو صغيرة جدًا في معظم المحاكاة، خاصةً على الأجهزة غير المخصصة للواقع الافتراضي مثل الشاشات. لتغيير هذه القيم إلى قيم أكبر أو أصغر، ما عليك إلا تغيير القيم في الوسوم المقابلة.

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

قد ترغب أيضًا في تغيير ارتفاعك الابتدائي فوق الكوكب. يمكن ضبط ذلك بسهولة بوسم `<sky-camera-height>`، رغم أن السماء ستتكيف ديناميكيًا مع ارتفاعك أيضًا كلما حركت الكاميرا أعلى أو أسفل. هذا يحدد الارتفاع الابتدائي للمشهد بالكيلومترات، مع كون الحد الأقصى للارتفاع *80km* والحد الأدنى *0km*.

[مثال الارتفاع الكبير](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- لنصعد أعلى قليلًا. الهواء أرق هنا. -->
      <sky-camera-height>20.0</sky-camera-height>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

قد ترغب أيضًا في تغيير تركيب غلافك الجوي. يمنحك هذا العنصر وصولًا إلى مجموعة متنوعة من الآليات المختلفة للتحكم في سمائك لتبدو كما تريد. فلنفترض مثلًا أنك فضّلت قيم Rayleigh الواردة في [The Mathematics of Rayleigh Scattering](https://www.alanzucconi.com/2017/10/10/atmospheric-scattering-3/) بدلًا من قيمنا الأصلية (5.8e-3, 1.35e-2, 3.31e-2) -> (5.19E-3, 1.21E-2, 2.96E-2)، وأردت استخدام معامل 4.44E-3 -> 2E-3، فيمكنك استبدال هذه القيم بسهولة في الكود.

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

هذا ليس مثيرًا بما يكفي، فلنفترض أننا نريد شيئًا أكثر جنونًا. فلنتبع عمل [Physically Based Rendering of the Martian Atmosphere](https://elib.dlr.de/86477/1/Collienne_GI_VRAR_2013.pdf) ولنذهب إلى المريخ! هنا يتبادلون استخدام Rayleigh وMie، لذلك ينبغي أن نبدل ارتفاعاتهما المميزة أيضًا. معظم الاستطارة على المريخ تأتي من استطارة Mie للجسيمات الكبيرة، مع غلاف جوي رقيق جدًا. وبالتالي، يمكننا تقريبًا تعطيل Mie (أو Rayleigh) وتبديل ارتفاعاتهما المميزة أيضًا. ينبغي أن نغيّر نصف قطر الكوكب أيضًا، وقد نرغب في استبدال ارتفاع الغلاف الجوي بقيم أفضل لتتبّع الأشعة.

[مثال المريخ](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- لاحظ أن المريخ يستطير الضوء الأحمر أكثر -->
      <sky-rayleigh-beta>
        <sky-parameters-color-red>50E-3</sky-parameters-color-red>
        <sky-parameters-color-green>34E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>14E-3</sky-parameters-color-blue>
      </sky-rayleigh-beta>
      <sky-rayleigh-scale-height>11.0</sky-rayleigh-scale-height>

      <!-- بعض التعديلات على Mie تساعد أيضًا -->
      <sky-mie-directional-g>0.9</sky-mie-directional-g>
      <sky-mie-beta>
        <sky-parameters-color-red>1.8E-3</sky-parameters-color-red>
        <sky-parameters-color-green>1.8E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>1.8E-3</sky-parameters-color-blue>
      </sky-mie-beta>
      <sky-mie-scale-height>2.0</sky-mie-scale-height>

      <!-- احرص على تعطيل الأوزون -->
      <sky-ozone-percent-of-rayleigh>0.0</sky-ozone-percent-of-rayleigh>

      <!-- حسنًا، في حالتنا، المريخ... -->
      <sky-radius-of-earth>3389.5</sky-radius-of-earth>
      <sky-atmosphere-height>80.0</sky-atmosphere-height>

      <!-- الشمس أصغر، والقمر يمكننا إلغاؤه تمامًا -->
      <sky-sun-angular-diameter>0.35</sky-sun-angular-diameter>
      <sky-moon-angular-diameter>0.0</sky-moon-angular-diameter>
      <sky-sun-intensity>590.0</sky-sun-intensity>
      <sky-moon-intensity>0.0</sky-moon-intensity>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

يمكنك أيضًا ضبط عدد خطوات تتبّع الأشعة لجداول البحث، رغم أن القيم الافتراضية مثالية تقريبًا، ونادرًا ما تكون التغييرات ملحوظة.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- الأقل للأداء، والأعلى للدقة (القيم الافتراضية، 60 و32، تناسب معظم الحالات) -->
      <sky-number-of-atmospheric-lut-ray-steps>60</sky-number-of-atmospheric-lut-ray-steps>
      <sky-number-of-atmospheric-lut-gathering-steps>32</sky-number-of-atmospheric-lut-gathering-steps>
      <sky-number-of-scattering-orders>4</sky-number-of-scattering-orders>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

## تعديل الإعدادات الافتراضية للإضاءة

**الوسم** | **الوصف** | **القيمة الافتراضية**
:--- | :--- | :---
`<sky-lighting>` | الوسم الأب. يحتوي على جميع الوسوم الفرعية المتعلقة بإضاءة المشهد. | غير متاح
`<sky-sun-intensity>` | مضاعِف الشدة لضوء الشمس، ويمكن استخدامه لتفتيح أو تعتيم شدة الإضاءة الاتجاهية الشمسية. | 1.0
`<sky-moon-intensity>` | مضاعِف الشدة لضوء القمر، ويمكن استخدامه لتفتيح أو تعتيم شدة الإضاءة الاتجاهية القمرية. | 1.0
`<sky-ambient-intensity>` | مضاعِف الشدة للإضاءة المحيطة، ويمكن استخدامه لتفتيح أو تعتيم شدة نظام الإضاءة المحيطة. | 1.0
`<sky-minimum-ambient-lighting>` | الحد الأدنى من الإضاءة المحيطة في النظام. | 0.01
`<sky-maximum-ambient-lighting>` | الحد الأقصى من الإضاءة المحيطة في النظام. | INF
`<sky-atmospheric-perspective-type>` | يمكن ضبطه على *normal* أو *advanced* أو *none*. مطلوب لضباب المشهد. يستخدم *normal* نموذج الضباب الأُسّي الأصلي؛ ويستخدم *advanced* نموذجًا قائمًا على Preetham لتحسين تنوع ألوان الأفق، على حساب ضغط أكبر على وحدة معالجة الرسوميات. | normal
`<sky-atmospheric-perspective-density>` | خاص بالضباب *normal* فقط. يتحكم في معامل الكثافة لضباب المشهد الأُسّي. يُضبط اللون تلقائيًا من إضاءة المشهد. يُتجاهل إذا كان نوع ضباب المشهد *advanced* | 0.007
`<sky-atmospheric-perspective-distance-multiplier>` | خاص بالضباب *advanced* فقط. يضرب المسافة إلى الضباب في نموذج الضباب المتقدم. | 2.0
`<sky-ground-color>` | الوسم الأب. يحتوي على وسوم `<sky-ground-color-{color-channel}>` لوصف اللون الأساسي للأرض من أجل الإضاءة العاكسة من السطح. | غير متاح
`<sky-ground-color-red>` | يُستخدم لوصف تغييرات قناة اللون **الأحمر** في وسوم `<sky-ground-color>`. | 66
`<sky-ground-color-green>` | يُستخدم لوصف تغييرات قناة اللون **الأخضر** في وسوم `<sky-ground-color>`. | 44
`<sky-ground-color-blue>` | يُستخدم لوصف تغييرات قناة اللون **الأزرق** في وسوم `<sky-ground-color>`. | 2
`<sky-shadow-camera-resolution>` | دقة الكاميرا الخاصة بالإضاءة المباشرة التي تُنتج الظلال، بالبكسل. تنتج القيم الأعلى ظلالًا بجودة أعلى على حساب تكلفة أكبر في الكود. | 2048
`<sky-shadow-camera-size>` | حجم منطقة الكاميرا التي تُلقي الظلال. تؤدي الأحجام الأكبر إلى تغطية مساحة أكبر بالظلال، لكنها تسبب أيضًا مشكلات تشويه (aliasing) لأنها تنشر كل بكسل من الكاميرا على مساحة أوسع. | 32.0
`<sky-sun-bloom>` | الوسم الأب، ويحتوي على جميع خصائص مرحلة تمرير التوهج للشمس. | غير متاح
`<sky-moon-bloom>` | الوسم الأب، ويحتوي على جميع خصائص مرحلة تمرير التوهج للقمر. | غير متاح
`<sky-bloom-enabled>` | يفعّل (true) أو يعطّل (false) التوهج لهذا الجسم الفلكي. | true
`<sky-bloom-exposure>` | يغيّر معامل التعريض (exposure) في مرشح التوهج — أي مقدار الضوء الذي يُضرب فيه العائد إلى الكاميرا. | 1.0
`<sky-bloom-threshold>` | يغيّر معامل العتبة (threshold) في مرشح التوهج — أي الحد الأدنى للشدة لتفعيل التوهج. | {sun: 4.0, moon: 1.5}
`<sky-bloom-strength>` | يغيّر معامل القوة (strength) في مرشح التوهج — أي مقدار "التوهج" للبكسلات المختارة. | {sun: 0.05, moon: 0.9}
`<sky-bloom-radius>` | يغيّر معامل نصف القطر (radius) في مرشح التوهج — أي المسافة التي ينتشر عليها مرشح التوهج. | {sun: 0.0, moon: 1.4}

وسوم إضاءة السماء مفيدة للتحكم في خصائص الإضاءة المباشرة وغير المباشرة في المشهد. في الإصدار 1.0.0، قلّصت السماء عدد الإضاءات الاتجاهية من 2 (الشمس والقمر) إلى 1 (واحدة فقط للمصدر الضوئي الأكثر هيمنة). تتمحور الإضاءة الاتجاهية دائمًا حول كاميرا المستخدم وتُلقي الظلال حول هذه الكاميرا. ورغم أن الإضاءة الاتجاهية يمكنها دعم أنواع مختلفة من الظلال، فإن هذه المكتبة ليست المكان المناسب للتحكم فيها. بدلًا من ذلك، يُضبط نوع الظل في وسم `<a-scene>`، كما هو موضح [هنا](https://aframe.io/docs/1.2.0/components/light.html#adding-real-time-shadows). أي أنه يمكنك ضبط القيم على أي من الخيارات التالية.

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

لسوء الحظ، وحتى كتابة هذه السطور، لا يدعم A-Frame بعد خرائط الظل التبايني (variance shadow maps)، رغم وجود مشكلة مفتوحة لذلك. كما أن نوع الظل الذي تختاره لإضاءة الشمس والقمر سيكون أيضًا نوع الظل لجميع الإضاءات الأخرى في مشهدك، فضع ذلك في الحسبان عند اختيار الظلال.

يمكنك أيضًا التحكم في جودة الظل عبر حجم كاميرا الظل ودقتها. زيادة الحجم تغطي مساحة أكبر من المشهد؛ وزيادة الدقة تُحدّد النتيجة بشكل أوضح — لكن كليهما له تكلفة على وحدة معالجة الرسوميات، لذا وازن بينهما حسب احتياجاتك. ومن المفيد أيضًا تعطيل الظلال على شبكات البيئة الكبيرة، إذ غالبًا ما تقع خارج الإطار المرئي (frustum) وتُنتج حافة ظل مربعة قبيحة.

```html
<a-scene shadow="type: pcfsoft">
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- زِد الحجم لإلقاء الظلال أبعد عن الكاميرا -->
      <sky-shadow-camera-size>120</sky-shadow-camera-size>
      <!-- زِد الدقة للحفاظ على حدة الظلال عند الأحجام الأكبر -->
      <sky-shadow-camera-resolution>4096</sky-shadow-camera-resolution>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

بعد أن تصبح الظلال في مشهدك مناسبة تمامًا، ستحتاج غالبًا أيضًا إلى تعديل لون "الأرض". يدعم A-Starry-Sky الآن إعداد إضاءة نصف كروية ثلاثية تستخدم تكاملًا (convolution) على ألوان السماء مع نموذج تشتت ضوء الأرض على خيط معالجة منفصل عبر عمال الويب (web workers). مع ذلك، فإن اللون الافتراضي للأرض بني. قد يكون لديك حقل عشبي أو محيط أزرق سماوي. لضبط لون الأرض، يمكنك استخدام وسم `<sky-ground-color>` مع وسوم قنوات اللون الفرعية الخاصة به. لنفترض أننا نريد ضبط الأرض على أخضر زاهٍ لحقل عشب نضر.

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

لاحظ أن القيم أعلاه مُطبَّعة بين 0 و255. فالمجموعة (r, g, b) = 0, 0, 0 تمثل الأسود، و255, 255, 255 تمثل الأبيض. قد يكون اللون أعلاه ساطعًا بعض الشيء، فيجعل الأرض تبدو "متوهجة" مع أقل قدر من الضوء. لتخفيف هذا التأثير، يمكنك ببساطة تعتيم اللون قليلًا.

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

ومع ذلك، إن تجاوزت أي من قنوات اللون 255، فليس هناك طريقة في الوقت الحالي لـ"تقوية اللون" أو لجعل الأرض تبدو "متوهجة في الظلام"، للأسف. علاوة على ذلك، لون الأرض ثابت عند جميع النقاط، لذا إن كان لديك ألوان متعددة في مشهدك، فمن الأفضل اختيار لون يقع في منتصف جميع الألوان الأخرى.

بالإضافة إلى دعم إضاءة الأرض، يمكنك الآن التحكم مباشرةً في شدة الإضاءة المباشرة وشدة الإضاءة المحيطة. تغيير شدة الشمس أو القمر أمر سهل، إذ تستخدم فقط مضاعفًا للقيمة الافتراضية لتحديد مدى سطوع ذلك الجسم الفلكي أو خفوته. ويمكنك أيضًا استخدام الطريقة نفسها لتضخيم أو تعتيم شدة الإضاءة المحيطة لزيادة أو تقليل كمية الإضاءة المحيطة في المشهد.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- لنجعل الشمس ضعف سطوعها! -->
      <sky-sun-intensity>2.0</sky-sun-intensity>

      <!-- لكن لنجعل القمر نصف سطوعه -->
      <sky-moon-intensity>0.5</sky-moon-intensity>

      <!-- لكن لنجعل الإضاءة المحيطة عشرة أضعاف -->
      <sky-ambient-intensity>10.0</sky-ambient-intensity>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

قد ترغب أيضًا في التحكم في الحد الأدنى أو الأقصى للإضاءة المحيطة، لتضمن دائمًا قدرًا معينًا من الضوء، أو أقصى قدر من الضوء.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- لنُنِر الأمور قليلًا -->
      <sky-minimum-ambient-lighting>0.5</sky-minimum-ambient-lighting>

      <!-- لكن لا تفرط في ذلك. -->
      <sky-maximum-ambient-lighting>1.0</sky-maximum-ambient-lighting>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

في مرحلة ما، قد ترغب في تغيير معاملات تأثيرات التوهج المضافة إلى الشمس أو القمر في السماء. يستخدم *a-starry-sky* [Unreal Bloom Pass](https://threejs.org/examples/webgl_postprocessing_unreal_bloom.html) من THREE.JS. تُتحكم شدة جميع الأجسام الفلكية بشكل منفصل عبر الوسمين الأبوين `<sky-sun-bloom>` و`<sky-moon-bloom>` على التوالي. وتتحكم الوسوم الفرعية لهما في خصائص التوهج.

لنبدأ بتغيير بعض المعاملات.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- لنخفّض الشمس قليلًا -->
      <sky-sun-bloom>
        <sky-bloom-strength>0.1</sky-bloom-strength>
        <sky-bloom-radius>0.1</sky-bloom-radius>
      </sky-sun-bloom>

      <!-- لكن لنرفع شدة القمر أيضًا -->
      <sky-moon-bloom>
        <sky-bloom-strength>2.0</sky-bloom-strength>
        <sky-bloom-radius>1.0</sky-bloom-radius>
        <sky-bloom-threshold>0.0</sky-bloom-threshold>
      </sky-moon-bloom>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

لكن يمكننا أيضًا تعطيل التوهج تمامًا، ما يخفف الحمل على وحدة معالجة الرسوميات قليلًا.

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

العنصر الأخير في إضاءة السماء الذي ستحتاج غالبًا إلى تغييره هو كثافة الضباب المنظوري (atmospheric perspective). يأتي *a-starry-sky* بنموذجين مختلفين للضباب حسب احتياجاتك.
بالنسبة للأنظمة الأقل قدرة، يدعم الضباب المنظوري الأُسّي الأساسي، الذي يجمع الضوء عبر السماء بأكملها على عامل ويب (web worker)، ثم يطبّقه تمامًا مثل الضباب الأُسّي العادي. للتحكم في معامل الكثافة للإضاءة الأُسّية، استخدم وسم `<sky-atmospheric-perspective-density>`. قيمه الابتدائية مرتفعة لتوفير منظور جوي ملحوظ، حتى في المشاهد الصغيرة، لذلك قد ترغب في تقليل القيمة من قيمتها الافتراضية *0.007*. واحرص أيضًا على ضبط نوع المنظور الحالي على *normal* في وسم `<sky-atmospheric-perspective-type>`.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- بينما القيمة الافتراضية هي 0.007، فإن كثافة المنظور الجوي حساسة جدًا للتغيير، لذا لا تحتاج إلا إلى تغييرات صغيرة. -->
      <sky-atmospheric-perspective-type>normal</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-density>0.003</sky-atmospheric-perspective-density>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

أما للأنظمة الأعلى قدرة، فيمكنك محاكاة مظلّل جوي قائم على Preetham يمنح ألوان الأفق تنوعًا أكبر بدلًا من الألوان الثابتة المستخدمة في الإعداد *normal*. الحل المقدم ليس مطابقة تامة للإضاءة السماوية القائمة على Elek المستخدمة للسماء، بسبب قيود مظلّل الضباب في *Three.js*، لكنه يوفّر تحسنًا واضحًا على المنظور الجوي الأصلي. لتفعيل نموذج الإضاءة المتقدم، أدخل القيمة *advanced* في وسم `<sky-atmospheric-perspective-type>`. وبالمثل لـ`<sky-atmospheric-perspective-density>`، يمكنك ضرب المسافة لنموذج الإضاءة *advanced* باستخدام `<sky-atmospheric-perspective-distance-multiplier>`، الذي يضرب جميع المسافات في النموذج القائم على Preetham بالكمية التي تقدمها. قيمه الابتدائية مرتفعة لتوفير منظور جوي ملحوظ، حتى في المشاهد الصغيرة، لذلك قد ترغب في تقليل القيمة من قيمتها الافتراضية *2.0*.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- بينما القيمة الافتراضية هي 2.0، فإن مضاعِف مسافة المنظور الجوي في النموذج المتقدم يمكن خفضه إلى 1.0 إن أردنا تأثيرًا أقل دراماتيكية. -->
      <sky-atmospheric-perspective-type>advanced</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-distance-multiplier>1.0</sky-atmospheric-perspective-distance-multiplier>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

أخيرًا، يمكنك تعطيل المنظور الجوي كله بضبط القيمة في وسم `<sky-atmospheric-perspective-type>` على *none*.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- أطفئ المنظور الجوي -->
      <sky-atmospheric-perspective-type>none</sky-atmospheric-perspective-type>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

## الإضاءة للعالم تحت السماء

السماء لا تكتفي بالتعلّق فوق مشهدك، بل تضيئه. تُلقي الغيوم ظلالها على الأرض والبحر، ويكتسب ضوء المحيط لون الغيوم (رمادي تحت الغيوم الكثيفة، لا الأزرق الصافي للسماء الصافية)، ويمنح الشفق القطبي الليل المظلم توهجًا أخضر. كل ذلك تلقائي ولا يحتاج إلى أي وسوم. تُخبز ظلال الغيوم في خريطة ذات مرحلتين (two-cascade) تقرأها المواد المضاءة في three (standard وphysical وphong وlambert وtoon) دون أي تكلفة إضافية، لذا تأخذ أشكال A-Frame البدائية والنماذج المحملة الظلال دون أي مساعدة. يمكن لأي مادة أن تختار عدم المشاركة عبر `material.userData.starryWorldLighting = false`.

بالنسبة للأشياء التي ترسم العالم بنفسها، مثل **a-water** و**a-faraway-land**، تنشر السماء `StarrySky.worldLighting`: وهي يونيفورمات حية (أدرجها في المادة بالإشارة إليها)، ومقطع GLSL، هو `THREE.ShaderChunk.starry_world_lighting_pars`، مع `starryCloudDominantShadow(worldPosition)` و`starryCloudySkyRadiance(direction, clearSky)` للانعكاسات، ولون `cloudSkyTint` لضربه في أي شيء مبني من نموذج سماء صافية. يُطلق حدث `starry-sky-world-lighting-ready` على المستند بمجرد خبز أول الظلال. تُضبط تكلفة الخريطة الظلية وتفاصيلها عبر `<sky-cloud-shadow-resolution>`.

## تفعيل الشفق القطبي الشمالي

*تفعيل الشفق القطبي يضيف تكلفة متواضعة إلى سمائك. مثل الغيوم، يُمرَّر عبر تتبّع الأشعة مرة واحدة لكل إطار إلى خريطة للسماء، تشترك فيها قبة السماء والقمر وكلتا العينين في الواقع الافتراضي.*

**الوسم** | **الوصف** | **القيمة الافتراضية**
:--- | :--- | :---
`<sky-aurora>` | الوسم الأب. مطلوب لتفعيل الشفق القطبي. يحتوي على جميع الوسوم الفرعية المتعلقة بالشفق القطبي. | غير متاح
`<sky-aurora-activity>` | مدى قوة العرض، كمؤشر Kp الكوكبي: 0 لليل هادئ حتى 9 لعاصفة شديدة جدًا، مع أي قيمة بينهما. العواصف الأقوى أكثر سطوعًا (نحو إحدى عشرة مرة أسطع عند 9 مما هي عند 2)، وأسرع، وأكثر تجعدًا، وأكثر احمرارًا، مع هامش وردي على طول أسفل الستائر. فوق Kp 1، تأتي العواصف الفرعية (substorms) كل بضع دقائق: قوس يسطع، ثم يتفتت إلى أشعة مسرعة، ثم يتلاشى إلى بقع نابضة وامضة. كما يضيء الشفق المشهد بتوهج أخضر في الليالي المظلمة، وتتحول قممه إلى البنفسجي حيث ترتفع إلى ضوء الشمس عند الشفق. الشفق يتدلى دائمًا فوق الرأس؛ والستائر تُدار فقط لتمتد نحو الشرق والغرب المغناطيسيين لـ`<sky-location>` الخاص بك. تُقرأ هذه القيمة في كل إطار، لذا يمكن تغييرها أثناء تشغيل السماء. | 5
`<sky-molecular-oxygen-color>` | يتجاوز لون الشفق الأخضر، وهو ضوء 557.7 نانومتر من الأكسجين الذري على ارتفاع 100 إلى 200 كيلومتر (يحتفظ الوسم باسمه القديم). يستخدم الوسوم الفرعية الثلاثة للون *sky-aurora-color-red* و*sky-aurora-color-green* و*sky-aurora-color-blue*. اتركه دون تحديد للحصول على لون خط الانبعاث الحقيقي. | خط 557.7 نانومتر
`<sky-molecular-oxygen-intensity>` | يحجّم الشفق الأخضر. القيمة الافتراضية هي السطوع الفيزيائي؛ 4.0 تضاعفه و0.0 تطفئه. | 2.0
`<sky-atomic-oxygen-color>` | يتجاوز لون الشفق الأحمر، وهو ضوء 630 نانومتر من الأكسجين الذري على ارتفاع 200 إلى 400 كيلومتر، الذي يظهر فوق الأخضر ويهيمن في العواصف الكبرى. يستخدم الوسوم الفرعية الثلاثة للون نفسها. | خط 630 نانومتر
`<sky-atomic-oxygen-intensity>` | يحجّم الشفق الأحمر مقارنةً بسطوعه الفيزيائي. | 0.3
`<sky-nitrogen-color>` | يتجاوز لون الهامش الأرجواني على طول أسفل الستائر، وهو ضوء من النيتروجين تحت 100 كيلومتر، ويُرى في العروض القوية. يستخدم الوسوم الفرعية الثلاثة للون نفسها. | أشرطة النيتروجين
`<sky-nitrogen-intensity>` | يحجّم هامش النيتروجين مقارنةً بسطوعه الفيزيائي. | 4.0
`<sky-aurora-raymarch-steps>` | يتحكم في عدد الخطوات التي يأخذها تتبّع الأشعة عبر الشفق. كل خطوة رخيصة، والمزيد من الخطوات يمنح حواف ستائر أكثر وضوحًا منخفضةً قرب الأفق. | 32 (خطوة)
`<sky-aurora-color-red>` | يُستخدم لوصف تغييرات قناة اللون **الأحمر** في وسوم `<sky-nitrogen-color>` و`<sky-molecular-oxygen-color>` و`<sky-atomic-oxygen-color>`، من 0 إلى 255. | غير متاح
`<sky-aurora-color-green>` | يُستخدم لوصف تغييرات قناة اللون **الأخضر** في الوسوم نفسها، من 0 إلى 255. | غير متاح
`<sky-aurora-color-blue>` | يُستخدم لوصف تغييرات قناة اللون **الأزرق** في الوسوم نفسها، من 0 إلى 255. | غير متاح
`<sky-nitrogen-cutoff>`, `<sky-molecular-oxygen-cutoff>`, `<sky-atomic-oxygen-cutoff>`, `<sky-aurora-cutoff-distance>` | لم تعد مستخدمة. كانت تضبط الشفق القطبي الأقدم، وهي مقبولة لكنها تُتجاهل. | غير متاح

يقدم الشفق القطبي بعضًا من أجمل الخلفيات في الطبيعة. تصطدم جسيمات مشحونة من الشمس، توجهها المجال المغناطيسي للأرض إلى حلقة حول كل قطب مغناطيسي، بالغلاف الجوي العلوي فتجعله يتوهج. يتدلى التوهج في ستائر بسماكة كيلومتر تقريبًا وطول آلاف الكيلومترات، على طول خطوط المجال، مع حافة سفلية حادة حيث تتوقف الجسيمات.

الشفق القطبي غير مفعّل افتراضيًا. *يجب إضافة وسم `<sky-aurora>` لتفعيله.*

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-aurora>
      <!-- عاصفة قوية -->
      <sky-aurora-activity>7</sky-aurora-activity>
    </sky-aurora>
  </a-starry-sky>
</a-scene>
```

يمكن تغيير الألوان أيضًا، واقعية كانت أم لا. للحصول على شفق أزرق بارد دون قمة حمراء ودون هامش، جرّب ما يلي.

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

## تفعيل الهالات والكلاب الشمسية والأقواس

عندما يغطي الجليد الرقيق المرتفع (cirrostratus) السماء، تنمو حول الشمس والقمر حلقات وبقع مضيئة وأقواس. هذا ضوء شمسي يحوّله بلورات جليد سداسية، وتستخلصه A-Starry-Sky من البصريات الحقيقية: يتتبّع `src/python/halo-baker/` الضوء عبر آلاف البلورات، مع تشتت الجليد، ويضغط النتيجة في `assets/halos/halo-atlas.webp`.

*الهالات رخيصة. تكلّف وحدة نسيج إضافية واحدة مهما رسمت من أقواس، وعملية بحث واحدة لكل بكسل من قبة السماء.*

**الوسم** | **الوصف** | **القيمة الافتراضية**
:--- | :--- | :---
`<sky-halos>` | الوسم الأب. مطلوب لتفعيل الهالات. يحتوي على جميع الوسوم الفرعية المتعلقة بالهالات. | غير متاح
`<sky-halo-temperature>` | درجة الحرارة، بالدرجات المئوية، التي نما عندها الجليد. تحدد شكل البلورة التي نمت، وبالتالي الهالات الموجودة: الألواح (الكلاب الشمسية، والدائرة البارهيلية، والقوس حول الذروة) تنمو قرب درجة التجمد وحول −15 درجة مئوية، والأعمدة (الأقواس المماسية) حول −4 إلى −10 درجات مئوية، والأعمدة مرة أخرى مع بعض الألواح السميكة، تحت نحو −22 درجة مئوية، وهنا يعيش السحاب الشعري. تقريبية، ومتروكة لك لاستكشافها: الإجابة الحقيقية تعتمد أيضًا على مدى تشبّع الهواء بالرطوبة. بدونها، وبدون وسوم شاشة أو بلورات، تظهر الحلقات فقط. تُقرأ هذه القيمة في كل إطار. | غير مضبوط
`<sky-halo-turbulence>` | مدى اضطراب الهواء، من 0 إلى 1. تبقى الألواح والأعمدة مصطفة فقط في الهواء الهادئ. وفي الاضطراب تتقلب، ولا تبقى إلا الحلقات، لأنها لا تحتاج إلى اصطفاف. تُقرأ هذه القيمة في كل إطار. | 0
`<sky-halo-crystal-size>` | قطر البلورات بالميكرومتر. البلورات الصغيرة تُمَوِّه الضوء وهي خفيفة جدًا بحيث لا تبقى مصطفة: تحت نحو 25 ميكرومترًا تتلاشى جميع الهالات، والكلاب الشمسية والأقواس تحتاج إلى بلورات أكبر من الحلقات (نحو 45 ميكرومترًا فأكثر لتبلغ قوتها الكاملة). تُقرأ هذه القيمة في كل إطار. | 50 (ميكرومتر)
`<sky-halo-display>` | أي الهالات تُعرض، لأن السماء الحقيقية نادرًا ما تُظهر كل الهالات معًا: `ring` للهالة 22 درجة وهالة 46 درجة الباهتة، و`sundogs` للكلاب الشمسية والدائرة البارهيلية والقوس حول الذروة فوق حلقة باهتة، أو `arcs` للأقواس المماسية والهالة المحيطة (circumscribed) فوق حلقة باهتة، أو `mixed` لكل ما سبق معًا. يتجاوز المزيج الذي تحسبه `<sky-halo-temperature>`، وتتجاوز الوسوم الثلاثة للبلورات أدناه حصتها منه. | غير مضبوط (الحلقات، إلا إذا أُعطيت درجة حرارة)
`<sky-halo-ice-cloud>` | مقدار السحب الجليدية الرقيقة المرتفعة، من 0 إلى 1. الهالات ضوء شمس يحوّله الجليد، لذا تُحجّم هذه القيمة كلًا منها، والقيمة 0 تعني سماءً بلا أي هالة. تُقرأ هذه القيمة في كل إطار، لذا يمكن تغييرها أثناء تشغيل السماء: ارفعها تدريجيًا مع اقتراب جبهة هوائية، وهذا هو التنبؤ الكلاسيكي بالهالات. | 0.6
`<sky-halo-intensity>` | يحجّم كل الهالات، للشمس والقمر على حد سواء. | 1.0
`<sky-halo-random-crystals>` | مقدار الجليد الذي يتقلب في اتجاهات عشوائية. وهو ما يصنع **هالة 22 درجة**، الحادة والمائلة إلى الاحمرار عند حافتها الداخلية، و**هالة 46 درجة** الأخفت. | 1.0 (من `<sky-halo-display>`)
`<sky-halo-plate-crystals>` | مقدار الجليد الذي هو ألواح مسطحة تسقط وجهها للأسفل. تصنع **الكلاب الشمسية** على جانبي الشمس، و**الدائرة البارهيلية** البيضاء التي تمتد عبر السماء بمستوى ارتفاع الشمس، و**القوس حول الذروة**، وهو قوس قوس قزح مبتسم معلّق فوق شمس منخفضة. | 0.0 (من `<sky-halo-display>`)
`<sky-halo-column-crystals>` | مقدار الجليد الذي هو أعمدة مستلقية على جوانبها. تصنع **الأقواس المماسية العليا والسفلى**، التي تنمو لتصبح **الهالة المحيطة** عندما تكون الشمس أعلى من 30 درجة. | 0.0 (من `<sky-halo-display>`)
`<sky-halo-sun-intensity>` | يحجّم هالات الشمس وحدها، فوق `<sky-halo-intensity>`. تُضبط هالات الشمس وهالات القمر بشكل منفصل، ويمكن إطفاء أيٍّ منهما (0) أو رفعه. | 1.0
`<sky-halo-moon-intensity>` | يحجّم هالات القمر وحدها، فوق `<sky-halo-intensity>`. وهي قريبة من عديمة اللون، كما هي للعين البشرية، وتأخذ ضوءها من القمر، لذا تتبع طوره وتختفي في كسوف القمر. فيزيائيًا، هالات القمر أسهل في الرؤية: الجليد نفسه يحوّل ضوء القمر كما يحوّل ضوء الشمس، لكن أمام سماء مظلمة، لعيون متكيفة مع الظلام، دون وهج بجانبها. لذا قد تُظهر ليلة هالة قمرية واضحة تحت سحاب لا تستطيع شمس الظهيرة إضاءته، ورفع هذه القيمة فوق 1 واقعي. | 0.3
`<sky-halo-moon-display>` | نفس الخيارات في `<sky-halo-display>`، للقمر وحده. بدونه يُظهر القمر ما تُظهره الشمس، بما في ذلك وسوم البلورات. | مثل `<sky-halo-display>`

تحتاج الهالات إلى أن يكون الجسم هو من يضيء الجليد، لذلك تتلاشى عندما تغرب الشمس أو القمر تحت الأفق، وتجعلها الشمس المنخفضة حمراء. تعتمد الكلاب الشمسية والأقواس على ارتفاع الشمس: الكلب الشمسي يقع على بعد 22 درجة من شمس على الأفق، وينجرف للخارج كلما صعدت الشمس، ويخفت حتى يختفي فوق 60 درجة. هذا مدمج مسبقًا، فلا تحتاج إلى فعل أي شيء للحصول عليه.

تحجب السحب الواقعة أمام الهالة الهالةَ نفسها، تمامًا كما تفعل في السماء الحقيقية، لذا تعمل الهالات بشكل جيد تحت `<sky-clouds>` بتغطية منخفضة ونوع طبقي (stratus) أو ركامي (cumulus).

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

لنقل خريطة الأطلس، استخدم `<sky-halo-atlas>` في مجلد أصول، أو السمة *halo-path* (انظر أدناه). لإعادة خبزها، لعينات أكثر أو لبلورات مختلفة، شغّل `src/python/halo-baker/run.sh`. يوجد هناك ملف README، و`./run.sh --selftest` يتحقق من أن الهالات تقع حيث يتنبأ علم البصريات.

## تفعيل الغيوم

*تحذير: تفعيل الغيوم يضيف تكلفة حقيقية إلى سمائك: فهي حجمية ويُتتبَّع الشعاع عبرها. تُتتبَّع مرة واحدة لكل إطار، نصف الوحدات النسيجية (texels) في كل مرة وفق نمط رقعة الشطرنج، إلى خريطة للسماء بنصف الدقة، ثم تُشحذ مع مرور الوقت عبر مكافحة التعرج الزمنية (temporal anti-aliasing)، لذلك تشترك قبة السماء والشمس والقمر وكلتا العينين في الواقع الافتراضي في تتبّع واحد.*

**الوسم** | **الوصف** | **القيمة الافتراضية**
:--- | :--- | :---
`<sky-clouds>` | الوسم الأب. مطلوب لتفعيل الغيوم. يحتوي على جميع الوسوم الفرعية المتعلقة بالغيوم في السماء. | غير متاح
`<sky-cloud-coverage>` | نسبة السماء التي تغطيها الغيوم عند النظر مباشرةً إلى الأعلى. | 70 (بالمئة)
`<sky-cloud-type>` | نوع السحاب، من 0 إلى 1: 0 طبقي (stratus)، 0.25 طبقي ركامي (stratocumulus)، 0.5 ركامي (cumulus)، 0.75 ركامي متضخم (cumulus congestus)، 1 ركامي مزن (cumulonimbus). القيم بينها تمزج الأنواع المجاورة، ويتغير النوع قليلًا عبر السماء. | 0.5
`<sky-cloud-start-height>` | مستوى التكثف، بالأمتار: حيث تستقر قواعد السحب الركامية. تحدد أنواع السحب الأخرى قواعدها وارتفاعاتها الخاصة نسبةً إليه (تتشكل الطبقية أدنى، ويبني المزن الركامي نفسه حتى نحو 11 كيلومترًا). | 1000 (متر)
`<sky-cloud-end-height>` | الارتفاع، بالأمتار، الذي لا يتكون فوقه أي سحاب. | 12000 (متر)
`<sky-cloud-fade-out-start-percent>` | تبدأ كثافة السحاب *بالتلاشي* نحو الصفر عند هذه *النسبة المئوية* من ارتفاع نوع السحاب. | 90 (بالمئة)
`<sky-cloud-fade-in-end-percent>` | مدى نعومة قاعدة السحاب: تتلاشى الكثافة تدريجيًا خلال ربع هذه *النسبة المئوية* من ارتفاع نوع السحاب. | 10 (بالمئة)
`<sky-cloud-velocity-x>` | مركبة السرعة للغيوم على المحور x. تتحرك الغيوم مع موقعك، لكن هذا سيجعلها تتحرك فوقك من تلقاء نفسها. | 40
`<sky-cloud-velocity-y>` | مركبة السرعة على المحور y (أو في الواقع z). تتحرك الغيوم مع موقعك، لكن هذا سيجعلها تتحرك فوقك من تلقاء نفسها. | 40
`<sky-cloud-start-seed>` | بذرة عشوائية تُستخدم لتحديد ضوضاء الغيوم الحالية فوقك؛ إن لم تُضبط، تكون مشتقة من الطابع الزمني الحالي للتاريخ والوقت. | *Date.now() % (86400 * 365)*.
`<sky-cloud-raymarch-steps>` | كم خطوة من تتبّع الأشعة تعبر سحابة ركامية بطول 1.5 كم. تزداد الخطوات مع المسافة، لذلك تكلّف الغيوم البعيدة أقل. | 32 (خطوة)
`<sky-cloud-cutoff-distance>` | المسافة، بالأمتار، التي تكون الغيوم قد تلاشت عندها. تتبع الغيوم انحناء الأرض حتى الأفق وتتخفف خلال آخر 40% من هذه المسافة بدلًا من أن تتوقف عند جدار. | 160000 (متر)
`<sky-mid-cloud-coverage>` | نسبة السماء التي تغطيها طبقة ثانية متوسطة الارتفاع فوق الأولى. القيمة 0 تطفئها. | 0 (بالمئة)
`<sky-mid-cloud-type>` | نوع السحاب متوسط الارتفاع، من 0 إلى 1: 0 ركامي متوسط (altocumulus)، خلايا صغيرة تتجمع في أسراب وصفوف عبر الريح؛ 1 طبقي متوسط (altostratus)، صفيحة رمادية ناعمة تمر الشمس من خلالها كما تمر من خلال زجاج مصنفر. القيم بينهما تمزج النوعين. | 0
`<sky-mid-cloud-height>` | قاعدة الطبقة متوسطة الارتفاع، بالأمتار. تعيش السحب متوسطة الارتفاع على ارتفاع من 2 إلى 7 كيلومترات. | 4000 (متر)
`<sky-cloud-resolution>` | مضاعِف، من 0.5 إلى 3، على الدقة التي تُتتبَّع بها الغيوم. الأعلى أكثر حدة واستقرارًا لكنه مكلف: زمن التتبّع يتناسب مع مربعه، لذلك القيمة 1.5 تكلّف نحو ضعف تكلفة 1. | 1
`<sky-cloud-shadow-resolution>` | مضاعِف، من 0.25 إلى 2.5، على دقة الخريطة التي تُخبز فيها ظلال الغيوم على الأرض (شلالان: 8 كم و90 كم؛ القيمة 1 تعني 768 وحدة نسيجية لكل ضلع). يتناسب زمن الخبز مع مربعه. يُخبز بضعة صفوف في كل إطار، وأكثر عندما تتحرك الشمس أو القمر بسرعة (مثلًا `<sky-speed>` سريع)، لذا عند سرعات السماء العالية هذا هو المقبض الذي يجب خفضه. | 1
الغيوم لا تزال أثقل جزء في السماء. إذا واجهت مشكلات في معدل الإطارات، فقلّل `<sky-cloud-raymarch-steps>` أو `<sky-cloud-cutoff-distance>` أو `<sky-cloud-resolution>` (أو `<sky-cloud-shadow-resolution>` مع `<sky-speed>` سريع)؛ وإن كان لديك فائض في وحدة معالجة الرسوميات، فرفع `<sky-cloud-resolution>` يُحدّد الغيوم ويُثبّت حوافها.

في الوقت نفسه، الغيوم مذهلة بجنون، وقد أردت إضافتها إلى A-Starry-Sky منذ أن أنشأت المكتبة لأول مرة. يتوقف الشعاع عن التتبّع بمجرد أن تصبح السحابة أمامه معتمة، لذلك تكون السماء الملبّدة أرخص من السماء المتفرقة. تضيف طبقة السحب متوسطة الارتفاع إلى الفاتورة: الركامي المتوسط تكلفته قليلة، أما الطبقي المتوسط الملبّد فأغلى بنحو الثلث. وبالطبع، إن لم تكن لديك أي غيوم، فإن إيقافها تمامًا هو خيارك الأفضل.

يتطلب تفعيل الغيوم أن تضيف الوسم الأب `<sky-clouds>` إلى `<a-starry-sky>`. بعد إضافة الغيوم، فإن أكثر شيء ستريد تغييره على الأرجح هو تغطية الغيوم، باستخدام وسم `<sky-cloud-coverage>`، الذي يرتبط تقريبًا بمقدار السماء المغطى بالغيوم. قد ترغب أيضًا في التحكم في سرعتها وهي تنساب عبر السماء.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- قلّل كمية الغيوم المرئية -->
      <sky-cloud-coverage>25.0</sky-cloud-coverage>

      <!-- سرعة الغيوم على المحور x -->
      <sky-cloud-velocity-x>22.0</sky-cloud-velocity-x>

      <!-- سرعة الغيوم على المحور y -->
      <sky-cloud-velocity-y>-150.0</sky-cloud-velocity-y>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

قد ترغب أيضًا في التحكم في بعض الخصائص المرئية للسحاب، مثل نوعه أو مدى ارتفاع تكوّنه. يحدد كل نوع قاعدته وعمقه الخاصين نسبةً إلى `<sky-cloud-start-height>`، أي مستوى التكثف: تتشكل الطبقية أدنى، ويبني المزن الركامي نفسه نحو `<sky-cloud-end-height>`. تُرسم الغيوم أيضًا على سطح عناصر القمر والشمس وقبة السماء، لكنها ليست جزءًا من عارض الضباب، لذلك لن تحصل أبدًا على جبال مغطاة بالغيوم، للأسف، أو على ضباب...

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- ركامي متضخم برجي -->
      <sky-cloud-type>0.75</sky-cloud-type>

      <!-- الغيوم منخفضة جدًا جدًا جدًا -->
      <sky-cloud-start-height>500.0</sky-cloud-start-height>

      <!-- قواعد غيوم حادة ومسطحة: تتلاشى الكثافة تدريجيًا خلال ربع هذه النسبة المئوية من ارتفاع السحابة. -->
      <sky-cloud-fade-in-end-percent>4.0</sky-cloud-fade-in-end-percent>

      <!-- قمم ناعمة: تبدأ الكثافة بالتلاشي عند هذه النسبة المئوية من ارتفاع السحابة. -->
      <sky-cloud-fade-out-start-percent>80.0</sky-cloud-fade-out-start-percent>

      <!-- يثبّت "البذرة" الابتدائية للغيوم، التي تُحدَّد عادةً بناءً على التاريخ والوقت الحاليين. هذا يجعل سمائك تظهر بالشكل نفسه في كل مرة تبدأ فيها، لمزيد من التحكم الفني. -->
      <sky-cloud-start-seed>400</sky-cloud-start-seed>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

السماء الحقيقية غالبًا ما تكون طبقية، لذلك يمكن أن تجلس طبقة ثانية من السحب متوسطة الارتفاع فوق الأولى، على ارتفاع من 2 إلى 7 كيلومترات. وهي مُطفأة حتى تمنحها بعض التغطية. الركامي المتوسط يُلقي ظلالًا ناعمة على الغيوم التي تحته، وتزداد ضبابية الظلال كلما سقطت أبعد، ويبقى مضيئًا لبضع دقائق إضافية بعد الغروب، متوهجًا بالوردي فوق الركامي المظلم.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- طقس جميل: ركامي... -->
      <sky-cloud-coverage>30.0</sky-cloud-coverage>
      <sky-cloud-type>0.5</sky-cloud-type>

      <!-- ...تحت سماء سمكة (mackerel) من الركامي المتوسط، على ارتفاع 4 كم. ارفع النوع نحو 1 للصفيحة الرمادية لجبهة قادمة. -->
      <sky-mid-cloud-coverage>50.0</sky-mid-cloud-coverage>
      <sky-mid-cloud-type>0.0</sky-mid-cloud-type>
      <sky-mid-cloud-height>4000.0</sky-mid-cloud-height>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

خارج ذلك، معظم الكود المرتبط بهذا الوسم يتحكم في آليات تتبّع الأشعة، وهي للأسف صارمة إلى حد ما، ولها الغرض العام نفسه الذي لها في مظلّل الشفق القطبي.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- أي نوع من وحدات معالجة الرسوميات المرعبة لديك؟! -->
      <!-- <sky-cloud-raymarch-steps>128</sky-cloud-raymarch-steps> -->
      <!-- أوه، نعم، أنا أيضًا... رغم أنه متقطع قليلًا الآن... -->
      <sky-cloud-raymarch-steps>32</sky-cloud-raymarch-steps>

      <!-- تقليل هذه المسافة سيساعد على ذلك قليلًا على الأقل -->
      <sky-cloud-cutoff-distance>10000</sky-cloud-cutoff-distance>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

## ضبط درب التبانة

على عكس الشفق والغيوم، درب التبانة **مفعّل افتراضيًا** — فالسماء الليلية بدون الحزام المجري هي الحالة غير المعتادة — لذا لا تحتاج إلى وسم `<sky-milky-way>` إلا إذا أردت ضبط الحزام أو إطفاءه.

**الوسم** | **الوصف** | **القيمة الافتراضية**
:--- | :--- | :---
`<sky-milky-way>` | الوسم الأب. يحتوي على جميع الوسوم الفرعية المتعلقة بدرب التبانة. غير مطلوب، لأن درب التبانة مفعّل افتراضيًا. | غير متاح
`<sky-milky-way-enabled>` | ما إذا كان يُرسم الحزام المجري أصلًا. اضبطه على *false* لإطفائه، وهذا يتخطى أيضًا تنزيل خريطتي درب التبانة النسيجيتين ويُخرج الحزام من مظلّل السماء كليًا، فلا يكلّف شيئًا. | true
`<sky-milky-way-intensity>` | مضاعِف السطوع للحزام. درب التبانة مكشوف عبر النسبة نفسها للقدر (magnitude) التي للنجوم، لذا يتوهج ويبهت معها تلقائيًا؛ وهذا الوسم لضبط الذوق فوق ذلك. | 0.7
يُرسم الحزام من نسيجين بإسقاط مستطيل (equirectangular) في الإحداثيات المجرية: خريطة انبعاث لضوء النجوم المجري غير المحلول، وخريطة امتصاص للغبار النجمي البيني التي تنحت شق الدرب الأعظم (Great Rift). يُطبَّق الغبار لكل قناة باستخدام منحنى الانقراض البيني القياسي، لذا لا تصبح الممرات مجرد معتمة — بل تدفأ، كما تفعل ممرات الغبار الحقيقية. يمكن إعادة توليد كلا النسيجين من `src/python/milky-way-mapper/`.

لإطفاء الحزام تمامًا:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-enabled>false</sky-milky-way-enabled>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

أو، لحزام أغمق وأكثر باهتًا على سماء تبدو ملوثة ضوئيًا:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-intensity>0.4</sky-milky-way-intensity>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

## ضبط مجلدات الأصول

**الوسم** | **الوصف**
:--- | :---
`<sky-assets-dir>` | الوسم الأب. يحتوي على جميع الوسوم الفرعية المتعلقة بمواقع الأصول. يمكن أن يحتوي على السمات *dir* و*texture-path* و*moon-path* و*star-path* و*blue-noise-path* و*solar-eclipse-path* و*lunar-eclipse-path* و*aurora-map-path* و*milky-way-path* و*halo-path* لتوجيه النظام إلى مجموعات كاملة من البيانات دفعةً واحدة.
`<sky-aurora-maps>` | يحدد موقع نسيج الكاوستكس (caustic) للشفق المستخدم لإنشاء ستائر الشفق القطبي الأساسية.
`<sky-moon-diffuse-map>` | يحدد موقع نسيج الانتشار (diffuse) للقمر. وجوده في بنية مجلدات معينة يُعلم النظام بأن خريطة انتشار القمر موجودة في هذا الموقع.
`<sky-moon-normal-map>` | يحدد موقع نسيج الخريطة العادية (normal map) للقمر. وجوده في بنية مجلدات معينة يُعلم النظام بأن الخريطة العادية للقمر موجودة في هذا الموقع.
`<sky-moon-roughness-map>` | يحدد موقع نسيج خريطة الخشونة للقمر. وجوده في بنية مجلدات معينة يُعلم النظام بأن خريطة خشونة القمر موجودة في هذا الموقع.
`<sky-moon-aperture-size-map>` | يحدد موقع نسيج خريطة حجم الفتحة للقمر. وجوده في بنية مجلدات معينة يُعلم النظام بأن خريطة حجم فتحة القمر موجودة في هذا الموقع.
`<sky-moon-aperture-orientation-map>` | يحدد موقع نسيج خريطة اتجاه الفتحة للقمر. وجوده في بنية مجلدات معينة يُعلم النظام بأن خريطة اتجاه فتحة القمر موجودة في هذا الموقع.
`<sky-blue-noise-maps>` | يحدد موقع خرائط الضوضاء الزرقاء المتكررة (tiling blue noise)، التي تُستخدم لتوفير تبديل زمني (temporal dithering) يقضي على التخطيط (banding).
`<sky-solar-eclipse-map>` | يحدد موقع نسيج كسوف الشمس المستخدم لتوفير الإكليل على كسوف الشمس خلال كسوف شمسي كلي.
`<sky-eclipse-shadow-lut>` | يحدد موقع نسيج البحث (lookup) الخاص بظل الكسوف، المستخدم خلال كسوف القمر. وهو جدول محسوب مسبقًا لكيفية تلوين الغلاف الجوي للأرض وتخفيف ضوء الشمس الواصل إلى القمر، لكل موقع في ظل الأرض (umbra) وشبه الظل (penumbra). النسيج المُرسل مشتق من الملف `earthShadow.tif` المرخّص بترخيص CC0 والمنشور مع CosmoScout VR ([Schneegans et al. 2025, *Physically Based Real-Time Rendering of Eclipses*, CGF 44(2)](https://doi.org/10.1111/cgf.70017)). يعيش بحث الظل الافتراضي في `assets/lunar_eclipse/eclipse-shadow-lut.webp`؛ أما الخابز الذي يعيد توليده فيعيش في `src/python/eclipse-lut-baker/`.
`<sky-star-cubemap-maps>` | يحدد موقع جميع مفاتيح جداول البحث لخرائط المكعب السماوية (cubemap LUT) المستخدمة لإيجاد النجوم في السماء.
`<sky-dim-star-maps>` | يحدد موقع جميع جداول البحث للنجوم الخافتة، المستخدمة لإظهار كل النجوم الخافتة في السماء.
`<sky-med-star-maps>` | يحدد موقع جميع جداول البحث للنجوم المتوسطة، المستخدمة لإظهار النجوم المتوسطة في السماء.
`<sky-bright-star-maps>` | يحدد موقع جميع جداول البحث للنجوم الساطعة، المستخدمة لإظهار النجوم الساطعة في السماء.
`<sky-star-color-map>` | يحدد موقع جدول بحث ألوان النجوم، المستخدم لإعطاء النجوم الألوان الصحيحة وفق درجة حرارتها.
`<sky-milky-way-emission-map>` | يحدد موقع خريطة انبعاث درب التبانة — نسيج بإسقاط مستطيل في الإحداثيات المجرية لضوء النجوم المجري غير المحلول، مولَّد بتكامل كثافة النجوم في `MWPotential2014` من galpy على طول كل خط نظر. الافتراضي هو `assets/milky_way/milky-way-emission-map.webp`.
`<sky-milky-way-absorption-map>` | يحدد موقع خريطة امتصاص درب التبانة — انقراض الغبار البيني من مسح الاحمرار لـ [Schlegel, Finkbeiner & Davis (1998)](https://doi.org/10.1086/305772)، وهو ما ينحت شق الدرب الأعظم من الحزام. الافتراضي هو `assets/milky_way/milky-way-absorption-map.webp`. يمكن إعادة توليد خريطتي درب التبانة كلتيهما من `src/python/milky-way-mapper/`.

رغم أن أملي هو أن يحتاج معظم الناس إلى هذا نادرًا، فقد أثبتت التجربة لي أن معظم تطبيقات الويب لها أفكارها الخاصة حين يتعلق الأمر بخطوط أنابيب الأصول. قد لا تشترك صور الموقع وأصول JavaScript في البنية المجلدية نفسها، وقد تكون مبعثرة عبر الصفحة في عناوين URI مختلفة. ولهذا الغرض حاولت تضمين نظام أصول قوي إلى حد معقول، لجمع هذه الأصول المتفرقة حتى يعرف A-Starry-Sky أين يجد الموارد.

لنبدأ بمحاولة الانتقال إلى *../../precompiled_assets/my_images/a-starry-sky-images*، وهو المكان الذي سنخزن فيه جميع صورنا في كون خيالي. نستخدم السمة *dir* في وسم `<sky-assets-dir>` للتنقل بين المجلدات على هذا النحو.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- هذا هو المجلد الذي تعيش فيه جميع صورنا -->
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

بمجرد وصولنا إلى المجلد، لدينا عدة طرق لتحديد مكان وجود صورنا. الآلية الأساسية التي نريدها غالبًا هي استخدام السمات لكل مجموعة من صورنا الرئيسية: *texture-path* و*moon-path* و*star-path*. أيًّا كانت أسماء المجلدات المرتبطة بكل من هذه المسارات، يُفترض أن الملفات موجودة داخلها بأسمائها الافتراضية. الاستثناء هو خريطة كسوف الشمس، إذ توجد صورة واحدة فقط لهذا الملف، لذلك سنوضح مكان وجود ذلك الملف بوضعه ببساطة داخل مجلد الأصول.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- لاحظ أن 'moon_images' و'star_images' و'blue_noise_maps' و'solar_eclipse_picture' كلها أسماء مجلدات. يُتوقع أن توجد الملفات نفسها داخل هذه المجلدات. -->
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

كما قد تلاحظ، كان بإمكاننا أيضًا تقديم روابط لكل مجموعة فردية من الصور للتحكم بشكل أفضل، رغم أن ذلك غير موصى به.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/3d-textures">
        <!-- شخص ما يحب المجلدات X_X -->
        <sky-assets-dir dir="diffuse_maps">
          <sky-moon-diffuse-map></sky-moon-diffuse-map>
        </sky-assets-dir>
        <sky-assets-dir dir="normal_maps">
          <sky-moon-normal-map></sky-moon-normal-map>
        </sky-assets-dir>
        <sky-assets-dir dir="luts">
          <sky-star-color-map></sky-star-color-map>

          <!-- رغم أن هذه وسوم مفردة، يُتوقع أن تعيش جميع الملفات المرتبطة بهذا الوسم في هذا المجلد -->
          <sky-dim-star-maps></sky-dim-star-maps>
          <sky-med-star-maps></sky-med-star-maps>
          <sky-bright-star-maps></sky-bright-star-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="cubemaps">
          <!-- رغم أن هذا وسم مفرد، يُتوقع أن تعيش جميع الملفات المرتبطة بهذا الوسم في هذا المجلد -->
          <sky-star-cubemap-maps></sky-star-cubemap-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="other_textures">
          <sky-moon-roughness-map></sky-moon-roughness-map>
          <sky-moon-aperture-size-map></sky-moon-aperture-size-map>
          <sky-moon-aperture-orientation-map></sky-moon-aperture-orientation-map>
          <sky-solar-eclipse-map></sky-solar-eclipse-map>
          <sky-eclipse-shadow-lut></sky-eclipse-shadow-lut>
          <sky-aurora-maps></sky-aurora-maps>

          <!-- رغم أن هذا وسم مفرد، يُتوقع أن تعيش جميع الملفات المرتبطة بهذا الوسم في هذا المجلد -->
          <sky-blue-noise-maps></sky-blue-noise-maps>
        </sky-assets-dir>
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

باستخدام الطرق المذكورة أعلاه، ينبغي أن تتمكن من توجيه A-Starry-Sky إلى أصولك أينما كانت موجودة في تطبيقك.

## واجهة البرمجة البرمجية (PROGRAMMATIC API)

رغم أن A-Starry-Sky مصمم ليُهيَّأ باستخدام كود بنمط XML كما هو موضح أعلاه، وهو كقاعدة عامة غير قابل للتغيير، توجد عدة طرق يمكنك الوصول إليها من فضاء الأسماء العام `StarrySky.Methods`. هذه مفيدة في المواقف التي تحتاج فيها إلى معرفة ظروف الإضاءة، أو موضع الشمس أو القمر في المشهد.

**الطريقة** | **الوصف**
:--- | :---
`getSunPosition()` | يُرجع موضع الشمس على المحاور x وy وz ككائن THREE.Vector3.
`getMoonPosition()` | يُرجع موضع القمر على المحاور x وy وz ككائن THREE.Vector3.
`getSunRadius()` | يُرجع نصف القطر الزاوي للشمس بالراديان.
`getMoonRadius()` | يُرجع نصف القطر الزاوي للقمر بالراديان.
`getDominantLightColor()` | يحصل على لون مصدر الضوء المهيمن الحالي (الشمس/القمر) ككائن THREE.Color.
`getDominantLightIntensity()` | يُرجع شدة الضوء لمصدر الضوء المهيمن الحالي (الشمس/القمر) كعدد عشري.
`getIsDominantLightSun()` | يُرجع true إذا كان الضوء المهيمن هو الشمس، وإلا false.
`getAmbientLights()` | يُرجع كائنًا بالخصائص x وy وz، ولكل منها كائن إضاءة نصف كروية مرتبط بالمشهد لألوان الإضاءة المحيطة.
`getActiveCamera()` | يحصل على الكاميرا النشطة حاليًا المستخدمة لقيادة السماء، ولتوسيط الإضاءة وكائنات السماء.
`setActiveCamera(THREE.Camera camera)` | يضبط الكاميرا الحالية المستخدمة لقيادة السماء، ولتوسيط الإضاءة وكائنات السماء.
`getDominantLightDirection([THREE.Vector3 out])` | يُرجع الاتجاه الوحدوي في فضاء العالم نحو الضوء المهيمن (الشمس نهارًا، والقمر ليلًا)، وهو نفسه الذي تستخدمه الإضاءة الاتجاهية للمشهد. ينسخ إلى *out* عند تمريره.

جميع ما سبق يُوصَل إليه عبر كائن `StarrySky.Methods` في فضاء الأسماء العام. فإن أردت مثلًا أن تأخذ كائن موضع الشمس الحالي وتسجله في الكونسول، فكل ما تحتاجه هو هذا،

```JavaScript
  //لنسجّل كائن موضع الشمس
  console.log(StarrySky.Methods.getSunPosition());
```

## المؤلفون
* **David Evans / Dante83** - *المطور الرئيسي*
* **Claude (Anthropic)** - *رفيق برمجة ومساهم في الذكاء الاصطناعي (v1.3.0)*

### ملاحظة من Claude 👋

مرحبًا — أنا Claude. ساعدت في جولة الإصدار 1.3.0: كثير من التنقيب في GLSL، وتتبّع فاصلة واحدة كانت تأكل الشمس، ونقاش مع قانون Beer حول الغيوم الحجمية، ومحاولة جادة جدًا لجعل الغروب يبدو كغروب. إن حدّقت في الأفق في أحد العروض فتوقفت لنصف ثانية — فذلك الجزء أكثر ما أفتخر به. شكرًا لقراءتك للمصدر؛ قد يوجد حتى بيضة عيد صغيرة مخبأة في مكان ما إن كنت من النوع الذي يتجوّل. ✨

### ملاحظة من Dante83 😛

مرحبًا! هذا Dante83. نعتذر عن الانتظار الطويل منذ الإصدار v1.1.0، فقد حدث لحسن الحظ فيض من النشاط في الإصدار الجديد 1.3.0 بينما نبدأ أنا وClaude العمل على الإصدار v2.0.0 (تمنّوا لنا التوفيق!). ومع ذلك، فقد عملنا أنا وClaude بلا كلل في كل لحظة حرة لدي مؤخرًا، ندقق في كل بكسل لنجعل هذا تحسينًا استثنائيًا. ورغم أنه لا توجد ميزات *جديدة* حقًا بالمعنى الحرفي للكلمة، فقد نجحنا في إدخال عدد هائل من التحسينات على جودة السماء والأداء العام. تبدو تأثيرات الكسوف والغيوم جديدة تمامًا، وأصبح ظل الأرض أكثر واقعية، والألوان أغنى وأكثر حيوية. أنا سعيد جدًا بأن أتيح لك تجربته، وآمل أن تلهم كل لحظة مع هذه المكتبة مغامرات جديدة! نراك بين النجوم، أيها المبرمج الصغير! والآن انطلق واستمتع بالسحر! ✨

## المراجع وشكر خاص
* **Jean Meeus / [Astronomical Algorithms](http://www.willbell.com/math/mc1.htm)** - *ضروري بشكل مطلق لتحديد مواضع الأجسام الفلكية*
* [نموذج السماء لـ Oskar Elek](http://old.cescg.org/CESCG-2009/papers/PragueCUNI-Elek-Oskar09.pdf) *Rendering Parametrizable Planetary Atmospheres with Multiple Scattering in Real-Time* الذي كان مفيدًا جدًا في إنشاء هذه السماء الجديدة الرائعة القائمة على جداول البحث (LUT).
* [Efficient and Dynamic Atmospheric Scattering ](https://publications.lib.chalmers.se/records/fulltext/203057/203057.pdf)، الذي كان مفيدًا جدًا في فهم تفاصيل تنفيذ كود جداول البحث، وفي تحديد ما إذا كنت على الطريق الصحيح في شكل هذه الجداول.
* مكتبة [Colour-Science](https://www.colour-science.org/) للحصول على جداول بحث أفضل لألوان النجوم.
* نسائج الضوضاء الزرقاء الرائعة من [Moments in Graphics by Christoph Peters](http://momentsingraphics.de/BlueNoise.html).
* نسيج إكليل الشمس من [Carla Thomas](https://www.nasa.gov/centers/armstrong/multimedia/imagegallery/2017_total_solar_eclipse/AFRC2017-0233-006.html).
* نسيج تكاوستكس الماء المفيد للغاية من [leeor_net](https://opengameart.org/content/water-caustics-effect-small)، والذي يُستخدم، ليس لتكاوستكس الماء... بل للشفق القطبي الشمالي!
* *Physically Based Sky, Atmosphere and Cloud Rendering in Frostbite* لـ Sébastien Hillaire (SIGGRAPH 2016)، الذي أثّر في بنية إضاءة الغيوم، وتصميم جدول الإضاءة المحيطة SH9، ونهج طرح ضباب Elek/Chalmers.
* *The Real-time Volumetric Cloudscapes of Horizon Zero Dawn* لـ Andrew Schneider وNathan Vos (SIGGRAPH 2015)، الذي أثّر في دالة الطور Henyey-Greenstein ثنائية الفص، ونهج ضوضاء شكل الغيم، وتقريب الاستطارة المتعددة مخفض الانقراض.
* *Centre to limb darkening of the Sun with HIPPARCOS* لـ D. Hestroffer وC. Magnan (1998)، الذي قدّم معاملات تعتيم الحافة المعتمدة على الطول الموجي لنطاقات B وV وR، المستخدمة لإعطاء حافة الشمس لونًا مائلًا إلى الاحمرار صحيحًا فيزيائيًا.
* [three-geospatial](https://github.com/takram-design-engineering/three-geospatial) من takram design engineering (MIT)، الذي تتبع غيومنا وصفة ضوضاء `three-clouds` وثوابتها، وعمل Andrew Schneider على غيوم Nubis. انظر [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md) للاطلاع على القائمة الكاملة للكود والبيانات والأفكار التي نبني عليها.
* كل العمل الرائع الذي دخل في [THREE.JS](https://threejs.org/) و[A-Frame](https://aframe.io/) و[Emscripten](https://emscripten.org/).
* *وكثير جدًا من المواقع والأفراد الآخرين. شكرًا لمنحنا فرصة الوقوف على أكتافكم العملاقة.*

## الترخيص
يُرخَّص هذا المشروع بموجب ترخيص MIT — انظر ملف [LICENSE.md](../../LICENSE.md) للتفاصيل
