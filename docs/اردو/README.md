[🇬🇧 English](../../README.md) · [🌍 اردو ▾](../README.md)

# A-Starry-Sky

A-Starry-Sky ایک [A-Frame Web Framework](https://aframe.io/) کے لیے آسمانی گنبد (sky dome) ہے۔ اس کا مقصد ایک سادہ، ڈراپ اِن کمپونینٹ فراہم کرنا ہے جسے آپ اپنی تخلیقات میں خوبصورت دن-رات کے چکر بنانے کے لیے استعمال کر سکیں۔

> **انتباہ: طاقتور GPU درکار ہے — اسے موبائل فون پر نہ کھولیں۔**

**GPU کی ضرورت:** آپ کے براؤزر کو کم از کم 32 ٹیکسچر یونٹس (`MAX_TEXTURE_IMAGE_UNITS`) رپورٹ کرنے چاہئیں۔ WebGL2 صرف 16 کی ضمانت دیتا ہے، اور 16 یونٹس والے آلے پر منظر کے کچھ حصے نہیں دکھائی دیں گے۔ آپ [webglreport.com](https://webglreport.com/?v=2) پر "Max Texture Image Units" کے تحت اپنا آلہ جانچ سکتے ہیں۔

**[Live Demo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=today)** — صحرا پر آج کی تاریخ کا حقیقی وقت کا آسمان۔

| مثال | تفصیل |
|:---|:---|
| [Solar Eclipse](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=eclipse) | کورونا کے ساتھ مکمل سورج گرہن |
| [Lunar Eclipse](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=lunar-eclipse) | چاند پر زمین کا سایہ |
| [Christmas Star (1226 AD)](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=christmas-star) | مشتری اور زحل کا عظیم اجتماع |
| [Mars](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars) | حسبِ منشا مریخی فضا |
| [Custom Atmosphere](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mie-rayleigh) | Mie/Rayleigh بکھراؤ کی مختلف قدریں |
| [High Altitude](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude) | 20 کلومیٹر کی بلندی سے آسمان |
| [Aurora Borealis](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora) | ⚠️ GPU پر بھاری |
| [Light Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-light) | ⚠️ GPU پر بھاری |
| [Medium Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-medium) | ⚠️ GPU پر بھاری |
| [Heavy Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-heavy) | ⚠️ GPU پر بھاری |
| [Layered Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=layered-clouds) | درمیانی سطح کے آلٹوکیومولس کے نیچے کیومولس بادل · ⚠️ GPU پر بھاری |
| [Mackerel Sky](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mackerel-sky) | سہ پہر کی روشنی میں لہردار آلٹوکیومولس کی تہہ · ⚠️ GPU پر بھاری |
| [Overcast](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=overcast) | گھنے آلٹوسٹریٹس کے نیچے نچلے سٹریٹس بادل · ⚠️ GPU پر بھاری |
| [Building Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=storm) | طوفان کی طرف بڑھتے ہوئے بلند بادل · ⚠️ GPU پر بھاری |
| [Sunset Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sunset-clouds) | ڈوبتا سورج بادلوں کی دو تہوں کو نیچے سے روشن کرتا ہوا · ⚠️ GPU پر بھاری |
| [Sundogs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sundogs) | صبح کے نیچے سورج کے گرد سن ڈاگز اور پارہیلک دائرہ |
| [22° Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-22) | سورج کے گرد کلاسک 22° کا ہالہ |
| [Tangent Arcs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-arcs) | بالائی مماسی قوس اور محیطی ہالہ |
| [Full Halo Display](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-mixed) | ہالہ، سن ڈاگز اور قوسیں ایک ساتھ |
| [Moon Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=moon-halo) | چاند کے گرد 22° کا ہالہ |
| [Milky Way](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=milky-way) | نئے چاند کی رات جب کہکشاں سر پر ہو |
| [Great Aurora Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora-storm) | فیئربینکس، الاسکا پر Kp 9 کا جیومقناطیسی طوفان · ⚠️ GPU پر بھاری |

> **ساتھ بہتر:** A-Starry-Sky 1.3.0 **a-water** اور **a-faraway-land** کے ساتھ جاری کیا گیا ہے، اور کچھ خصوصیات انہی کے لیے بنائی گئی ہیں۔ جب تینوں صفحے پر موجود ہوں تو ان کے سائے، عکس اور آسمانی روشنی آسمان سے پڑھے جاتے ہیں۔ آسمان کی ہر چیز اکیلے بھی کام کرتی ہے، لیکن **زمین اور سمندر پر بادلوں کے سائے، بادلوں کے عکس، بادلوں کے رنگ سے رنگی آسمانی روشنی، اور آسمان کی عالمی روشنی** (دیکھیں [Lighting The World Beneath](#آپ-کے-آسمان-کے-نیچے-کی-دنیا-کو-روشن-کرنا)) زیادہ تر تب بھرپور نتیجہ دیتے ہیں جب آپ کی زمین اور پانی انہی دو سے آئیں۔ سادہ three.js کے روشن مواد اور A-Frame کی primitives بھی بادلوں کے سائے قبول کرتی ہیں، لیکن صرف a-water اور a-faraway-land بادلوں کے عکس اور باقی چیزیں پڑھتے ہیں۔

## پیش شرائط

یہ [A-Frame Web Framework](https://aframe.io/) ورژن 1.8.0+ کے لیے بنایا گیا ہے۔ اسے ایک Web XR سے ہم آہنگ ویب براؤزر کی بھی ضرورت ہے۔

`https://aframe.io/releases/1.8.0/aframe.min.js`

## انسٹال کرنا

*a-starry-sky.v1.3.1.min.js* اور *assets* اور *wasm* فولڈرز اپنے پروجیکٹ میں کاپی کریں۔ اپنے HTML میں درج ذیل اسکرپٹس شامل کریں — نوٹ کریں کہ `starry-sky-web-worker.js` یہاں **شامل نہیں** ہے؛ اس کا حوالہ اس کے بجائے براہِ راست `<a-starry-sky>` ٹیگ پر دیا جاتا ہے۔

سورس سے بنانا: ورژن `src/python/version.txt` میں ہے (صرف `1.3.0`)۔ اسے تبدیل کریں اور `python3 src/python/make-combined.py` چلائیں۔ یہ ورژن شدہ `.js`/`.min.js` فائلیں لکھتا ہے، مستقل `.master.js`/`.master.min.js` نقول کو بدل دیتا ہے، اور `dist/` سے پچھلے ورژن کی فائلیں ہٹا دیتا ہے۔

```html
<script src="https://aframe.io/releases/1.8.0/aframe.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/a-starry-sky.v1.3.1.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/wasm/interpolation-engine.js"></script>
```

جب یہ حوالہ جات ترتیب دے دیے جائیں، تو A-Frame کے `<a-scene>` ٹیگ میں `<a-starry-sky>` کمپونینٹ شامل کریں اور اسے اپنے sky-state ویب ورکر کے URL کے حوالے کے ساتھ اس طرح لکھیں۔

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js"></a-starry-sky>
</a-scene>
```

یہ بنیادی کوڈ آپ کو ایک ایسا آسمان دے گا جو سان فرانسسکو، کیلیفورنیا کے عرض بلد اور طول بلد پر حقیقی وقت میں حرکت کرتا ہے۔ تاہم ہم اس سے کہیں زیادہ کر سکتے ہیں۔ A-Starry-Sky میں اپنی sky state کو حسبِ ضرورت بنانے کے لیے کئی حسبِ منشا HTML ٹیگز موجود ہیں۔

**نوٹ: یہ آسمانی ڈبہ غیر متغیر (immutable) ہے۔ یعنی جن ترتیبات سے آپ شروع کرتے ہیں وہ کسی بھی صفحے پر مستقل رہتی ہیں۔ بدقسمتی سے، اس وقت اسے تبدیل پذیر بنانا بہت مشکل ہے۔**

## مقام کی ترتیب

**ٹیگ** | **تفصیل** | **ڈیفالٹ قدر**
:--- | :--- | :---
`<sky-location>` | والد ٹیگ۔ اس میں sky latitude اور sky-longitude کے بچے ٹیگز ہوتے ہیں۔ | N/A
`<sky-latitude>` | مقام کا عرض بلد مقرر کریں۔ خط استوا کے شمال میں **مثبت** ہے۔ | 38
`<sky-longitude>` | مقام کا طول بلد مقرر کریں۔ [prime meridian](https://en.wikipedia.org/wiki/Prime_meridian) کے مغرب میں **منفی** ہے۔ | -122

آپ اپنا آسمان زمین پر کسی بھی عرض بلد اور طول بلد پر رکھ سکتے ہیں۔ مقامات آپ کے کھلاڑیوں کو موسموں کا احساس دینے کے لیے مفید ہیں، سورج یا چاند کے قوسوں کو بدل کر۔ عرض بلد ہی طے کرتا ہے کہ رات کے آسمان میں کون سے ستارے نظر آئیں گے۔ عرض بلد اور طول بلد دونوں شمسی اور قمری گرہن جیسے وقت پر منحصر واقعات کے لیے بھی اہم ہیں۔ یہ خاص طور پر تب سچ ہے جب آپ مکمل سورج گرہن دیکھنا چاہتے ہوں۔ یہ کہہ کر، مقام طے کرنا اس سے آسان ہے کہ کہاں ہونا ہے۔ بس [Google Earth](https://earth.google.com/web/) یا کسی اور نقشے کے ذریعے وہ مقام چنیں جو آپ چاہتے ہیں، اور اس کی قدریں ان کے متعلقہ ٹیگز میں اس طرح درج کریں،

چلیں نیو یارک چلتے ہیں!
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

ٹھیک ہے، لیکن پرتھ، آسٹریلیا کا کیا؟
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

نوٹ کریں کہ [prime meridian](https://en.wikipedia.org/wiki/Prime_meridian) کے مغرب کے طول بلد منفی ہوتے ہیں (مثلاً نیو یارک، بیونس آئرس)۔

## وقت طے کرنا

**ٹیگ** | **تفصیل** | **ڈیفالٹ قدر**
:--- | :--- | :---
`<sky-time>` | والد ٹیگ۔ اس میں تاریخ یا وقت کے تمام متعلقہ بچے ٹیگز ہوتے ہیں۔ | N/A
`<sky-date>` | مقامی تاریخ-وقت کی سٹرنگ فارمیٹ **YEAR-MONTH-DAY HOUR:MINUTE:SECOND** میں/*2021-03-21 13:45:51*۔ گھنٹے کی قدریں 0-23 کے نظام پر مبنی ہیں۔ 0 یعنی رات 12 بجے اور 23 یعنی رات 11 بجے۔ | موجودہ تاریخ
`<sky-speed>` | فلکیاتی حسابات کو تیز یا سست کرنے کے لیے استعمال ہونے والا وقت کا ضرب۔ | 1.0
`<sky-utc-offset>` | اس مقام کا UTC-Offset۔ منفی قدریں [prime meridian](https://en.wikipedia.org/wiki/Prime_meridian) کے مغرب کی ہوتی ہیں، طول بلد کی قدروں کے برعکس۔ **نوٹ کریں کہ UTC وقت DST کی پیروی نہیں کرتا** | `round(longitude / 15)`

`<sky-date>` کو اپنے چنے ہوئے مقام کے **مقامی وقت** پر مقرر کریں، پھر `<sky-utc-offset>` کو اس ٹائم زون سے ملانے کے لیے مقرر کریں۔ مثال کے طور پر، نیو یارک سٹی UTC-4 (گرمیوں) یا UTC-5 (سردیوں) پر ہے — DST خود بخود لاگو نہیں ہوتا۔

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <!-- پچھلی مقام کی ترتیبات -->
    <sky-location>
      <sky-latitude>40.7</sky-latitude>
      <sky-longitude>-74.0</sky-longitude>
    </sky-location>

    <!-- آپ اس طرح UTC آفسیٹ ترتیب دے سکتے ہیں! -->
    <sky-time>
      <sky-utc-offset>-4</sky-utc-offset>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

نوٹ کریں کہ آپ ایک بار پھر والد `<sky-time>` ٹیگ شامل کریں گے جس میں وقت کی ترتیبات کے تمام متعلقہ بچے ٹیگز ہوں گے۔

لیکن آپ کو صرف مقامی مشین کے وقت تک محدود رہنے کی ضرورت نہیں۔ کیوں نہ کچھ زیادہ دلچسپ کریں، جیسے وقت کا سفر! میں نے سنا ہے کہ 8 اپریل 2024 کو [Del Rio Texas](https://nationaleclipse.com/cities_total.html) میں دوپہر 1:27 بجے (24 گھنٹے کے وقت کے مطابق 13:27) ایک دلچسپ [solar eclipse](https://eclipse.gsfc.nasa.gov/SEgoogle/SEgoogle2001/SE2024Apr08Tgoogle.html) ہونے والا ہے۔ چلیں اسے دیکھنے چلتے ہیں!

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

کیا آپ [Christmas Star](https://www.nasa.gov/feature/the-great-conjunction-of-jupiter-and-saturn) سے چوک گئے؟ نہیں، نہیں۔ وہ والا نہیں۔ 1226 عیسوی والا۔ ٹھیک ہے، یہ اچھی بات ہے کہ اب ہمارے پاس ایک ٹائم مشین ہے اور A-Starry-Sky اب سیاروں کو سپورٹ کرتا ہے :D۔

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <sky-date>1226-12-26 21:00:00</sky-date>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

وقت کا یہ سفر مزے کا ہے، لیکن آپ وقت کی *رفتار* بدلنے میں بھی دلچسپی رکھ سکتے ہیں۔ دن-رات کے چکر اکثر کھیل کی دنیا میں حقیقت سے تیز ہوتے ہیں، یا آپ شاید روشنی کے مقاصد کے لیے کسی خاص لمحے کو مستقل طور پر روکنا چاہیں۔ ایسا کرنے کے لیے `<sky-speed>` ٹیگ شامل کریں۔

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <!-- اب ہر حقیقی دن کے لیے آٹھ ان-ورلڈ دن ہوں گے۔ -->
      <sky-speed>8</sky-speed>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

بلاشبہ، اگر آپ یہ کسی مسلسل (persistent) دنیا میں کر رہے ہیں تو اپنا HTML بناتے وقت وقت کے تیز بہاؤ کو ضرور مدنظر رکھیں۔ تاہم آپ کے آسمان کے لیے متحرک HTML بنانا آپ پر منحصر ہے۔

## فضائی ترتیبات میں ترمیم

**ٹیگ** | **تفصیل** | **ڈیفالٹ قدر**
:--- | :--- | :---
`<sky-atmospheric-parameters>` | والد ٹیگ۔ اس میں فضائی ترتیبات سے متعلق تمام بچے ٹیگز ہوتے ہیں۔ | N/A
`<sky-camera-height>` | زمین سے اوپر کیمرے کی بلندی۔ | 0.0km
`<sky-mie-directional-g>` | بیان کرتا ہے کہ Mie بکھراؤ کے ذریعے کتنی روشنی آگے کی طرف بکھرتی ہے، جو سورج کے گرد سفیدی مائل ہالہ ہے جو فضا کے بڑے ذرات سے بنتا ہے۔ Mie directional G جتنا زیادہ ہو، فضا اتنی ہی گرد آلود دکھائی دیتی ہے۔ | 0.8
`<sky-sun-intensity>` | atmospheric shader میں سورج کی شدت۔ | 1367.0
`<sky-moon-intensity>` | atmospheric shader میں چاند کی شدت۔ | 29.0
`<sky-mie-beta>` | Mie بکھراؤ کے لیے روشنی کے بکھراؤ کی رنگ پر انحصار، جو بنیادی طور پر سورج کے قریب 'چمک' کا ذمہ دار ہے۔ بکھراؤ تمام تعدد میں تقریباً یکساں ہے۔ | rgb(4.44E-3, 4.44E-3, 4.44E-3)
`<sky-rayleigh-beta>` | Rayleigh بکھراؤ کے لیے روشنی کے بکھراؤ کی رنگ پر انحصار، جو بنیادی طور پر آسمان کے نیلے بکھراؤ کا ذمہ دار ہے۔ نوٹ کریں کہ ڈیفالٹ کے طور پر نیلے چینل میں سب سے زیادہ بکھراؤ ہوتا ہے۔ | rgb(5.8e-3, 1.35e-2, 3.31e-2)
`<sky-ozone-beta>` | اوزون کی تہہ کے لیے روشنی کے بکھراؤ کا رنگ پر انحصار، جو غروب آفتاب کے آس پاس گہرے نیلے رنگ کے لیے اہم ہے۔ | rgb(413.470734338, 413.470734338, 2.1112886E-13)
`<sky-atmosphere-height>` | وہ حد جس کے بعد فضا 'ختم' ہو جاتی ہے۔ | 80.0 km
`<sky-radius-of-earth>` | سیارے یا زمین کا رداس۔ | 6366.7 km
`<sky-rayleigh-scale-height>` | Rayleigh بکھراؤ کے لیے نمائی (exponential) زوال فرض کرتے ہوئے زوال کا پیمانہ-بلندی۔ Rayleigh بکھراؤ فضائی گیسوں سے آتا ہے اس لیے اس کا پیمانہ-بلندی کہیں زیادہ بڑا ہے۔ | 8.4
`<sky-mie-scale-height>` | Mie بکھراؤ کے لیے نمائی زوال فرض کرتے ہوئے زوال کا پیمانہ-بلندی۔ Mie بکھراؤ بڑے ذرات سے آتا ہے، اس لیے یہ تیزی سے کم ہوتا ہے، اور اس لیے اس کا مخصوص بلندی کا پیمانہ چھوٹا ہے۔ | 1.25
`<sky-ozone-percent-of-rayleigh>` | آسمان میں موجود اوزون کا فیصد، جو غروب آفتاب پر اوزون کی واپسی مقرر کرنے کے لیے استعمال ہوتا ہے۔ | 6E-7
`<sky-moon-angular-diameter>` | آسمان میں نظر آنے والے چاند کا زاویائی قطر۔  | 3.15 degrees
`<sky-sun-angular-diameter>` | آسمان میں نظر آنے والے سورج کا زاویائی قطر۔ | 3.38 degrees
`<sky-number-of-atmospheric-lut-ray-steps>` | فضائی LUTs کے لیے روشنی جمع کرتے وقت ریٹریسر (ray tracer) آسمان کے کنارے تک جتنے قدم لیتا ہے۔ | 60 steps
`<sky-number-of-atmospheric-lut-gathering-steps>` | kth order بکھراؤ کے لیے شعاع کے ہر نقطے پر لیے جانے والے زاویائی قدم۔ | 32 steps
`<sky-number-of-scattering-orders>` | اعلیٰ ترتیب (kth) کے بکھراؤ کے اضافی مراحل کی تعداد جو inscattering LUT میں بیک کیے جاتے ہیں۔ زیادہ قدریں معیار بڑھاتی ہیں لیکن LUT بیک ہونے کا وقت بڑھاتی ہیں۔ | 4
`<sky-parameters-color-red>` | `<sky-rayleigh-beta>`، `<sky-mie-beta>` اور `<sky-ozone-beta>` ٹیگز میں استعمال ہونے والا سرخ جزو۔ | N/A
`<sky-parameters-color-green>` | `<sky-rayleigh-beta>`، `<sky-mie-beta>` اور `<sky-ozone-beta>` ٹیگز میں استعمال ہونے والا سبز جزو۔ | N/A
`<sky-parameters-color-blue>` | `<sky-rayleigh-beta>`، `<sky-mie-beta>` اور `<sky-ozone-beta>` ٹیگز میں استعمال ہونے والا نیلا جزو۔ | N/A

فضائی پیرامیٹرز پورے کوڈ بیس میں سب سے وسیع API میں سے ایک رکھتے ہیں۔ اگرچہ یہ قدریں ماہر ڈویلپر کے لیے حسبِ منشا آسمان بنانے میں استعمال ہو سکتی ہیں، زیادہ تر صارفین ڈیفالٹس پر ہی قائم رہنا چاہیں گے۔ تاہم یہاں کی چند قدریں خاص طور پر مفید ہیں اور سمجھنے میں آسان ہیں۔

جو عناصر آپ شاید سب سے زیادہ تبدیل کرنا چاہیں گے ان میں سے ایک سورج اور چاند کا سائز ہے۔ حقیقی زندگی میں سورج کا زاویائی قطر 0.53 ڈگری اور چاند کا زاویائی قطر 0.50 ڈگری ہے۔ ان قدروں کو سمولیٹر میں استعمال کرنے سے حقیقت کی بہتر نمائندگی ہوگی، لیکن یہ زیادہ تر سمولیشنز میں بہت چھوٹے ہوتے ہیں، خاص طور پر غیر VR آلات جیسے مانیٹر پر۔ انہیں بڑا یا چھوٹا کرنے کے لیے، بس متعلقہ ٹیگز کی قدریں بدل دیں۔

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

آپ سیارے کے اوپر اپنی ابتدائی بلندی بھی تبدیل کرنا چاہ سکتے ہیں۔ یہ آسانی سے `<sky-camera-height>` ٹیگ سے مقرر کی جا سکتی ہے، اگرچہ جب آپ کیمرے کو اوپر یا نیچے لے جائیں تو آسمان خود بخود آپ کی بلندی کے مطابق ڈھل جائے گا۔ یہ منظر کی ابتدائی بلندی کلومیٹر میں مقرر کرتا ہے، جس کی زیادہ سے زیادہ حد *80km* اور کم از کم حد *0km* ہے۔

[High Altitude Example](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- چلیں اور اوپر جاتے ہیں۔ یہاں ہوا پتلی ہے۔ -->
      <sky-camera-height>20.0</sky-camera-height>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

آپ اپنی فضا کی ساخت بھی تبدیل کرنا چاہ سکتے ہیں۔ یہ عنصر آپ کو اپنے آسمان کو مطلوبہ شکل دینے کے لیے مختلف طریقۂ کار تک رسائی دیتا ہے۔ مثلاً، فرض کریں آپ [The Mathematics of Rayleigh Scattering](https://www.alanzucconi.com/2017/10/10/atmospheric-scattering-3/) میں دی گئی Rayleigh قدروں کو ہماری اصل قدروں (5.8e-3, 1.35e-2, 3.31e-2) کے بجائے ترجیح دیتے ہیں -> (5.19E-3, 1.21E-2, 2.96E-2)، اور آپ 4.44E-3 کے بجائے 2E-3 کا beta چاہتے ہیں، تو آپ انہیں کوڈ میں آسانی سے بدل سکتے ہیں۔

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

یہ زیادہ دلچسپ نہیں، تو فرض کریں ہم کچھ زیادہ پاگل چاہتے ہیں۔ آئیے [Physically Based Rendering of the Martian Atmosphere](https://elib.dlr.de/86477/1/Collienne_GI_VRAR_2013.pdf) کے کام کی پیروی کرتے ہیں اور مریخ کی طرف چلتے ہیں! وہاں وہ Rayleigh اور Mie کا استعمال آپس میں بدلتے ہیں، تو ہمیں ان کی مخصوص بلندیاں بھی بدلنی چاہئیں۔ مریخ پر زیادہ تر بکھراؤ بڑے ذرات کے Mie بکھراؤ سے آتا ہے، جس کی فضا بہت پتلی ہے۔ نتیجتاً، ہم Mie (Rayleigh) کو تقریباً مکمل طور پر غیر فعال کر سکتے ہیں اور ان کی مخصوص بلندیاں بھی بدل سکتے ہیں۔ ہمیں سیارے کا رداس بھی بدلنا چاہیے اور شاید ریٹریسر کے لیے فضا کی بلندی کی بہتر قدریں بھی منتخب کرنی چاہئیں۔

[Mars Example](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- نوٹ کریں کہ مریخ سرخ روشنی زیادہ بکھیرتا ہے -->
      <sky-rayleigh-beta>
        <sky-parameters-color-red>50E-3</sky-parameters-color-red>
        <sky-parameters-color-green>34E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>14E-3</sky-parameters-color-blue>
      </sky-rayleigh-beta>
      <sky-rayleigh-scale-height>11.0</sky-rayleigh-scale-height>

      <!-- Mie میں چند ترمیمیں بھی مدد دیتی ہیں -->
      <sky-mie-directional-g>0.9</sky-mie-directional-g>
      <sky-mie-beta>
        <sky-parameters-color-red>1.8E-3</sky-parameters-color-red>
        <sky-parameters-color-green>1.8E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>1.8E-3</sky-parameters-color-blue>
      </sky-mie-beta>
      <sky-mie-scale-height>2.0</sky-mie-scale-height>

      <!-- اوزون کو ضرور بند کریں -->
      <sky-ozone-percent-of-rayleigh>0.0</sky-ozone-percent-of-rayleigh>

      <!-- ٹھیک ہے، ہمارے معاملے میں، مریخ... -->
      <sky-radius-of-earth>3389.5</sky-radius-of-earth>
      <sky-atmosphere-height>80.0</sky-atmosphere-height>

      <!-- سورج چھوٹا ہے اور چاند کو ہم مکمل طور پر ہٹا سکتے ہیں -->
      <sky-sun-angular-diameter>0.35</sky-sun-angular-diameter>
      <sky-moon-angular-diameter>0.0</sky-moon-angular-diameter>
      <sky-sun-intensity>590.0</sky-sun-intensity>
      <sky-moon-intensity>0.0</sky-moon-intensity>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

آپ LUT ریے اسٹیپ کی تعداد بھی ٹیون کر سکتے ہیں، اگرچہ ڈیفالٹس پہلے ہی تقریباً بہترین ہیں اور تبدیلیاں شاذ ہی نمایاں ہوتی ہیں۔

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- کارکردگی کے لیے کم، درستگی کے لیے زیادہ (ڈیفالٹ 60 اور 32 زیادہ تر صورتوں کے لیے موزوں ہیں) -->
      <sky-number-of-atmospheric-lut-ray-steps>60</sky-number-of-atmospheric-lut-ray-steps>
      <sky-number-of-atmospheric-lut-gathering-steps>32</sky-number-of-atmospheric-lut-gathering-steps>
      <sky-number-of-scattering-orders>4</sky-number-of-scattering-orders>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

## روشنی کے ڈیفالٹس میں ترمیم

**ٹیگ** | **تفصیل** | **ڈیفالٹ قدر**
:--- | :--- | :---
`<sky-lighting>` | والد ٹیگ۔ اس میں منظر کی روشنی سے متعلق تمام بچے ٹیگز ہوتے ہیں۔ | N/A
`<sky-sun-intensity>` | سورج کی روشنی کے لیے شدت کا ضرب، جو سمتی شمسی روشنی کو روشن یا مدھم کرنے کے لیے استعمال ہو سکتا ہے۔ | 1.0
`<sky-moon-intensity>` | چاندنی کے لیے شدت کا ضرب، جو قمری سمتی روشنی کو روشن یا مدھم کرنے کے لیے استعمال ہو سکتا ہے۔ | 1.0
`<sky-ambient-intensity>` | ماحولیاتی (ambient) روشنی کے لیے شدت کا ضرب، جو ambient روشنی کے نظام کو روشن یا مدھم کرنے کے لیے استعمال ہو سکتا ہے۔ | 1.0
`<sky-minimum-ambient-lighting>` | نظام میں ambient روشنی کی کم سے کم مقدار۔ | 0.01
`<sky-maximum-ambient-lighting>` | نظام میں ambient روشنی کی زیادہ سے زیادہ مقدار۔ | INF
`<sky-atmospheric-perspective-type>` | *normal*، *advanced* یا *none* پر مقرر کیا جا سکتا ہے۔ منظر کی دھند کے لیے ضروری ہے۔ *normal* اصل نمائی دھند ماڈل استعمال کرتا ہے؛ *advanced* افق کے رنگوں میں بہتر تنوع کے لیے Preetham پر مبنی ماڈل استعمال کرتا ہے، لیکن GPU پر زیادہ دباؤ کے ساتھ۔ | normal
`<sky-atmospheric-perspective-density>` | صرف *normal* دھند کے لیے۔ نمائی منظر کی دھند کے density پیرامیٹر کو کنٹرول کرتا ہے۔ رنگ منظر کی روشنی سے خود بخود مقرر ہوتا ہے۔ اگر منظر کی دھند کی قسم *advanced* ہو تو نظر انداز ہو جاتا ہے۔ | 0.007
`<sky-atmospheric-perspective-distance-multiplier>` | صرف *advanced* دھند کے لیے۔ advanced دھند ماڈل کے لیے دھند تک کے فاصلے کو ضرب دیتا ہے۔ | 2.0
`<sky-ground-color>` | والد ٹیگ۔ اس میں `<sky-ground-color-{color-channel}>` ٹیگز ہوتے ہیں جو سطح سے منعکس روشنی کے لیے زمین کا بنیادی رنگ بیان کرتے ہیں۔ | N/A
`<sky-ground-color-red>` | `<sky-ground-color>` ٹیگز میں **سرخ** رنگ کے چینل کی تبدیلیاں بیان کرنے کے لیے استعمال ہوتا ہے۔ | 66
`<sky-ground-color-green>` | `<sky-ground-color>` ٹیگز میں **سبز** رنگ کے چینل کی تبدیلیاں بیان کرنے کے لیے استعمال ہوتا ہے۔ | 44
`<sky-ground-color-blue>` | `<sky-ground-color>` ٹیگز میں **نیلے** رنگ کے چینل کی تبدیلیاں بیان کرنے کے لیے استعمال ہوتا ہے۔ | 2
`<sky-shadow-camera-resolution>` | سائے بنانے کے لیے استعمال ہونے والے براہِ راست روشنی کے کیمرے کا ریزولوشن، پکسلز میں۔ زیادہ قدریں کوڈ میں بڑھتی لاگت پر بہتر معیار کے سائے دیتی ہیں۔ | 2048
`<sky-shadow-camera-size>` | سائے ڈالنے کے لیے استعمال ہونے والے کیمرے کے علاقے کا سائز۔ بڑے سائز سے زیادہ رقبہ سائے کے زیرِ اثر آتا ہے، لیکن ہر پکسل کیمرے کے وسیع علاقے پر پھیل جاتا ہے، جس سے aliasing کے مسائل پیدا ہوتے ہیں۔ | 32.0
`<sky-sun-bloom>` | والد ٹیگ، سورج کے bloom render pass کی تمام خصوصیات پر مشتمل۔ | N/A
`<sky-moon-bloom>` | والد ٹیگ، چاند کے bloom render pass کی تمام خصوصیات پر مشتمل۔ | N/A
`<sky-bloom-enabled>` | اس فلکیاتی شے پر bloom کو فعال (true) یا غیر فعال (false) کرتا ہے۔ | true
`<sky-bloom-exposure>` | bloom فلٹر پر exposure پیرامیٹر بدلتا ہے — وہ مقدار جس سے کیمرے کو لوٹائی گئی روشنی ضرب کی جاتی ہے۔ | 1.0
`<sky-bloom-threshold>` | bloom فلٹر پر threshold پیرامیٹر بدلتا ہے — bloom فعال ہونے کے لیے شدت کی کم از کم مقدار۔ | {sun: 4.0, moon: 1.5}
`<sky-bloom-strength>` | bloom فلٹر پر strength پیرامیٹر بدلتا ہے — منتخب پکسلز کے لیے کتنا 'bloom' ہو۔ | {sun: 0.05, moon: 0.9}
`<sky-bloom-radius>` | bloom فلٹر پر radius پیرامیٹر بدلتا ہے — وہ فاصلہ جس پر bloom فلٹر پھیلتا ہے۔ | {sun: 0.0, moon: 1.4}

آسمانی روشنی کے ٹیگز منظر میں براہِ راست اور بالواسطہ روشنی کی خصوصیات کنٹرول کرنے کے لیے مفید ہیں۔ ورژن 1.0.0 میں آسمان نے سمتی روشنیوں کی تعداد 2 (سورج اور چاند) سے کم کر کے 1 (سب سے غالب روشنی کے لیے صرف ایک) کر دی ہے۔ سمتی روشنی ہمیشہ صارف کے کیمرے پر مرکوز رہتی ہے اور اس کیمرے کے گرد سائے بناتی ہے۔ اگرچہ سمتی روشنی مختلف سائے کی اقسام سپورٹ کر سکتی ہے، یہ لائبریری اسے کنٹرول کرنے کی جگہ نہیں ہے۔ اس کے بجائے، سائے کی قسم `<a-scene>` ٹیگ میں مقرر ہوتی ہے، جیسا کہ [یہاں](https://aframe.io/docs/1.2.0/components/light.html#adding-real-time-shadows) بیان کیا گیا ہے۔ یعنی آپ قدروں کو درج ذیل میں سے کسی کو بھی مقرر کر سکتے ہیں۔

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

اس تحریر کے وقت، بدقسمتی سے A-Frame variance shadow maps کو ابھی سپورٹ نہیں کرتا، اگرچہ اس کے لیے ایک کھلا issue موجود ہے۔ نیز، جو سائے کی قسم آپ اپنی سورج اور چاند کی روشنی کے لیے چنیں گے وہی منظر کی باقی تمام روشنیوں کے لیے بھی ہوگی، اس لیے سائے چنتے وقت اسے مدنظر رکھیں۔

آپ شیڈو کیمرے کے سائز اور ریزولوشن کے ذریعے سائے کا معیار بھی کنٹرول کر سکتے ہیں۔ سائز بڑھانے سے منظر کا زیادہ حصہ ڈھکتا ہے؛ ریزولوشن بڑھانے سے نتیجہ تیز ہوتا ہے — لیکن دونوں کی GPU پر لاگت ہے، اس لیے انہیں اپنی ضروریات کے مطابق متوازن رکھیں۔ بڑے ماحولیاتی میشز پر سائے بند کرنا بھی فائدہ مند ہے، کیونکہ وہ اکثر frustum سے باہر گرتے ہیں اور بدصورت چوکور سائے کا کنارہ بناتے ہیں۔

```html
<a-scene shadow="type: pcfsoft">
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- سائے کیمرے سے دور تک ڈالنے کے لیے سائز بڑھائیں -->
      <sky-shadow-camera-size>120</sky-shadow-camera-size>
      <!-- بڑے سائز پر بھی سائے تیز رکھنے کے لیے ریزولوشن بڑھائیں -->
      <sky-shadow-camera-resolution>4096</sky-shadow-camera-resolution>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

جب آپ کے منظر میں سائے بالکل درست ہو جائیں، تو آپ شاید اپنی 'زمین' کا رنگ بھی ایڈجسٹ کرنا چاہیں گے۔ A-Starry-Sky اب ایک تین جہتی نصف کروی (triple hemispherical) روشنی کا نظام سپورٹ کرتا ہے جو آسمان کے رنگوں پر convolution اور زمینی روشنی بکھراؤ ماڈل استعمال کرتا ہے، جو web workers کے ذریعے ایک علیحدہ CPU تھریڈ پر چلتا ہے۔ تاہم زمین کا ڈیفالٹ رنگ بھورا ہے۔ آپ کے پاس سرسبز کھیت یا نیلگوں سمندر ہو سکتا ہے۔ اپنی زمین کا رنگ مقرر کرنے کے لیے، آپ `<sky-ground-color>` ٹیگ اور اس کے بچے ground color channel ٹیگز استعمال کر سکتے ہیں۔ فرض کریں ہم زمین کو سرسبز گھاس کے میدان کے لیے ایک شاندار سبز رنگ دینا چاہتے ہیں۔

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

نوٹ کریں کہ اوپر کی قدریں 0 اور 255 کے درمیان نارملائز کی گئی ہیں۔ یعنی r, g, b کا مجموعہ 0, 0, 0 سیاہ ہے اور 255, 255, 255 سفید۔ اوپر کا رنگ شاید کچھ زیادہ روشن بھی ہو، جس سے زمین ذرا سی روشنی سے بھی 'چمکتی' دکھائی دے سکتی ہے۔ اس اثر کو کم کرنے کے لیے، آپ بس رنگ کو کچھ مدھم کر سکتے ہیں۔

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

اس کے باوجود، اگر آپ کے کسی رنگ کا چینل 255 سے اوپر جائے، تو بدقسمتی سے اس وقت 'رنگ کو مضبوط کرنے' یا زمین کو 'اندھیرے میں چمکتی' دکھانے کا کوئی طریقہ نہیں ہے۔ مزید برآں، زمین کا رنگ ہر نقطے پر مستقل ہوتا ہے، اس لیے اگر آپ کے منظر میں کئی رنگ ہوں تو بہتر ہے کہ ایسا رنگ چنیں جو باقی تمام رنگوں کے درمیان میں موجود ہو۔

زمینی روشنی کی سپورٹ کے علاوہ، اب آپ براہِ راست روشنی اور ambient روشنی کی شدتیں بھی براہِ راست کنٹرول کر سکتے ہیں۔ سورج یا چاند کی شدت بدلنا آسان ہے، کیونکہ آپ بس ڈیفالٹ قدر کا ضرب استعمال کرتے ہیں تاکہ مقرر کریں کہ وہ فلکیاتی جسم کتنا زیادہ روشن یا مدھم ہو۔ منظر میں ambient روشنی کی مقدار بڑھانے یا گھٹانے کے لیے بھی یہی طریقہ استعمال کر سکتے ہیں۔

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- آئیں سورج کو دوگنا روشن بنائیں -->
      <sky-sun-intensity>2.0</sky-sun-intensity>

      <!-- لیکن آئیں چاند کو آدھا روشن بنائیں -->
      <sky-moon-intensity>0.5</sky-moon-intensity>

      <!-- لیکن آئیں ambient روشنی دس گنا کریں -->
      <sky-ambient-intensity>10.0</sky-ambient-intensity>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

آپ ambient روشنی کی کم از کم یا زیادہ سے زیادہ حد بھی کنٹرول کرنا چاہ سکتے ہیں، تاکہ یقینی بنایا جا سکے کہ آپ کے پاس ہمیشہ ایک خاص مقدار میں روشنی ہو، یا زیادہ سے زیادہ مقدار۔

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- چیزوں کو کچھ روشن کریں -->
      <sky-minimum-ambient-lighting>0.5</sky-minimum-ambient-lighting>

      <!-- لیکن اسے زیادہ مت کریں۔ -->
      <sky-maximum-ambient-lighting>1.0</sky-maximum-ambient-lighting>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

کسی وقت آپ آسمان میں سورج یا چاند پر لگے bloom اثرات کے پیرامیٹرز بدلنا چاہیں گے۔ *a-starry-sky* THREE.JS کے [Unreal Bloom Pass](https://threejs.org/examples/webgl_postprocessing_unreal_bloom.html) کو استعمال کرتا ہے۔ تمام فلکیاتی اجسام کی شدت الگ الگ والد `<sky-sun-bloom>` اور `<sky-moon-bloom>` ٹیگز سے کنٹرول ہوتی ہے۔ ان کے بچے ٹیگز bloom کی خصوصیات کنٹرول کرتے ہیں۔

آئیں چند پیرامیٹرز بدلنے سے شروع کریں

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- سورج کو ذرا مدھم کریں -->
      <sky-sun-bloom>
        <sky-bloom-strength>0.1</sky-bloom-strength>
        <sky-bloom-radius>0.1</sky-bloom-radius>
      </sky-sun-bloom>

      <!-- لیکن چاند کی شدت بھی بڑھائیں -->
      <sky-moon-bloom>
        <sky-bloom-strength>2.0</sky-bloom-strength>
        <sky-bloom-radius>1.0</sky-bloom-radius>
        <sky-bloom-threshold>0.0</sky-bloom-threshold>
      </sky-moon-bloom>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

لیکن ہم bloom کو مکمل طور پر بھی بند کر سکتے ہیں، جس سے GPU کا بوجھ تھوڑا سا کم ہو جاتا ہے۔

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

آسمانی روشنی کا آخری عنصر جو آپ شاید بدلنا چاہیں گے وہ ہے فضائی نظر کی دھند کی density۔ *a-starry-sky* آپ کی ضروریات کے مطابق دو مختلف دھند ماڈلز فراہم کرتا ہے۔
کم درجے کے نظاموں کے لیے، یہ بنیادی نمائی فضائی نظر (exponential atmospheric perspective) سپورٹ کرتا ہے، جو ایک web worker پر پورے آسمان سے روشنی جمع کرتا ہے، اور پھر اسے بالکل عام exponential دھند کی طرح لاگو کرتا ہے۔ نمائی روشنی کے density پیرامیٹر کو کنٹرول کرنے کے لیے `<sky-atmospheric-perspective-density>` ٹیگ استعمال کریں۔ ابتدائی قدریں اونچی رکھی گئی ہیں تاکہ چھوٹے منظروں میں بھی نمایاں فضائی نظر ملے، اس لیے آپ اسے ڈیفالٹ *0.007* سے کم کرنا چاہ سکتے ہیں۔ یہ بھی یقینی بنائیں کہ `<sky-atmospheric-perspective-type>` ٹیگ میں موجودہ perspective type *normal* مقرر ہو۔

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- اگرچہ ڈیفالٹ 0.007 ہے، فضائی نظر کی density تبدیل کرنے میں بہت نازک ہے، اس لیے صرف چھوٹی تبدیلیاں درکار ہیں۔ -->
      <sky-atmospheric-perspective-type>normal</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-density>0.003</sky-atmospheric-perspective-density>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

تاہم اعلیٰ درجے کے نظاموں کے لیے، آپ Preetham پر مبنی atmospheric shader کی نقل کر سکتے ہیں جو *normal* ترتیب کے مستقل رنگوں کے بجائے افق کے رنگوں میں زیادہ تنوع دیتا ہے۔ یہ حل *Three.js* کے fog shader کی حدود کی وجہ سے، آسمان کی روشنی کے لیے استعمال ہونے والے Elek پر مبنی ماڈل سے بالکل مماثل نہیں ہے، لیکن یہ اصل فضائی نظر پر ایک ٹھوس بہتری فراہم کرتا ہے۔ advanced روشنی ماڈل فعال کرنے کے لیے، `<sky-atmospheric-perspective-type>` ٹیگ میں صرف قدر *advanced* لکھیں۔ `<sky-atmospheric-perspective-density>` کی طرح، آپ `<sky-atmospheric-perspective-distance-multiplier>` کے ذریعے *advanced* روشنی ماڈل کے فاصلے کو بھی ضرب دے سکتے ہیں، جو Preetham پر مبنی ماڈل کے تمام فاصلوں کو آپ کی دی گئی مقدار سے ضرب دیتا ہے۔ ابتدائی قدریں اونچی رکھی گئی ہیں تاکہ چھوٹے منظروں میں بھی نمایاں فضائی نظر ملے، اس لیے آپ اسے ڈیفالٹ *2.0* سے کم کرنا چاہ سکتے ہیں۔

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- اگرچہ ڈیفالٹ 2.0 ہے، advanced ماڈل میں فضائی فاصلے کا ضرب، ہم اسے کم کر کے 1.0 کر سکتے ہیں تاکہ اثر کم ڈرامائی ہو۔ -->
      <sky-atmospheric-perspective-type>advanced</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-distance-multiplier>1.0</sky-atmospheric-perspective-distance-multiplier>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

آخر میں، `<sky-atmospheric-perspective-type>` ٹیگ کی قدر *none* پر مقرر کر کے آپ تمام فضائی نظر غیر فعال کر سکتے ہیں۔

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- فضائی نظر بند کریں -->
      <sky-atmospheric-perspective-type>none</sky-atmospheric-perspective-type>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

## آپ کے آسمان کے نیچے کی دنیا کو روشن کرنا

آسمان صرف آپ کے منظر کے اوپر نہیں لٹکتا، بلکہ اسے روشن بھی کرتا ہے۔ بادل زمین اور سمندر پر سایہ ڈالتے ہیں، ambient روشنی بادلوں کا رنگ اختیار کرتی ہے (بادلوں سے ڈھکے آسمان میں سلیٹی، صاف آسمان کے نیلے رنگ میں نہیں)، اور شفق قطبی (aurora) ایک تاریک رات کو سبز چمک دیتی ہے۔ یہ سب خودکار ہے اور اسے کسی ٹیگ کی ضرورت نہیں۔ بادلوں کے سائے ایک دو-سطحی نقشے (two-cascade map) میں بیک کیے جاتے ہیں جسے three کے روشن مواد (standard، physical، phong، lambert، toon) بغیر کسی قیمت کے پڑھتے ہیں، اس لیے A-Frame primitives اور لوڈ کیے گئے ماڈلز کو مدد کے بغیر سائے مل جاتے ہیں۔ کوئی مواد `material.userData.starryWorldLighting = false` کے ذریعے باہر رہنا چن سکتا ہے۔

جو چیزیں خود دنیا کو ڈرا کرتی ہیں، جیسے **a-water** اور **a-faraway-land**، ان کے لیے آسمان `StarrySky.worldLighting` شائع کرتا ہے: لائیو uniforms (حوالے سے کسی مواد میں شامل کریں)، ایک GLSL chunk، `THREE.ShaderChunk.starry_world_lighting_pars`، جس میں `starryCloudDominantShadow(worldPosition)` اور عکسوں کے لیے `starryCloudySkyRadiance(direction, clearSky)` شامل ہیں، اور ایک `cloudSkyTint` رنگ جس سے ہر وہ چیز ضرب کریں جو صاف آسمان کے ماڈل سے بنائی گئی ہو۔ جیسے ہی پہلے سائے بیک ہوتے ہیں، دستاویز پر `starry-sky-world-lighting-ready` ایونٹ فائر ہوتا ہے۔ سائے کے نقشے کی لاگت اور تفصیل `<sky-cloud-shadow-resolution>` سے ٹیون کی جاتی ہے۔

## شفق قطبی (Aurora Borealis) کو فعال کرنا

*شفق قطبی فعال کرنے سے آپ کے آسمان پر معمولی لاگت آتی ہے۔ بادلوں کی طرح، یہ ہر فریم میں ایک بار آسمان کے نقشے میں مارچ کیا جاتا ہے، جسے آسمانی گنبد، چاند اور VR میں دونوں آنکھیں مشترک طور پر استعمال کرتی ہیں۔*

**ٹیگ** | **تفصیل** | **ڈیفالٹ قدر**
:--- | :--- | :---
`<sky-aurora>` | والد ٹیگ۔ شفق قطبی فعال کرنے کے لیے ضروری ہے۔ اس میں شفق قطبی سے متعلق تمام بچے ٹیگز ہوتے ہیں۔ | N/A
`<sky-aurora-activity>` | ڈسپلے کتنا مضبوط ہے، سیاروی Kp انڈیکس کے طور پر: 0 پرسکون رات کے لیے، 9 تک انتہائی طوفان کے لیے، اور درمیان کی کوئی بھی قدر۔ زیادہ مضبوط طوفان زیادہ روشن، تیز، زیادہ تہہ دار اور زیادہ سرخ ہوتے ہیں (Kp 9 پر Kp 2 کے مقابلے میں تقریباً گیارہ گنا روشن)، اور پردوں کے نیچے کے کنارے کے ساتھ گلابی جھالر ہوتی ہے۔ Kp 1 سے اوپر، ذیلی طوفان (substorms) ہر چند منٹ بعد آتے ہیں: ایک قوس روشن ہوتی ہے، دوڑتی شعاعوں میں ٹوٹ جاتی ہے اور جھلملاتے دھڑکتے دھبوں میں مدھم ہو جاتی ہے۔ شفق قطبی رات کے اندھیرے میں سبز چمک سے منظر کو روشن کرتی ہے، اور جب اس کی چوٹیاں شفق میں سورج کی روشنی میں اٹھتی ہیں تو وہ بنفشی ہو جاتی ہیں۔ شفق قطبی ہمیشہ سر کے اوپر لٹکتی ہے؛ پردے صرف اس طرح گھمائے جاتے ہیں کہ وہ آپ کے `<sky-location>` کے لیے مقناطیسی مشرق اور مغرب کی سمتوں میں چلیں۔ یہ قدر ہر فریم پر پڑھی جاتی ہے، اس لیے اسے آسمان چلتے ہوئے بھی بدلا جا سکتا ہے۔ | 5
`<sky-molecular-oxygen-color>` | سبز شفق قطبی کا رنگ بدلتا ہے، 100 سے 200 کلومیٹر اوپر ایٹمی آکسیجن کی 557.7nm روشنی (ٹیگ اپنا پرانا نام رکھتا ہے)۔ تین بچے رنگ ٹیگز *sky-aurora-color-red*، *sky-aurora-color-green* اور *sky-aurora-color-blue* استعمال کرتا ہے۔ حقیقی اخراجی لکیر کا رنگ حاصل کرنے کے لیے اسے چھوڑ دیں۔ | 557.7nm لکیر
`<sky-molecular-oxygen-intensity>` | سبز شفق قطبی کو پیمانہ دیتا ہے۔ ڈیفالٹ حقیقی چمک ہے؛ 4.0 اسے دوگنا کرتا ہے اور 0.0 اسے بند کرتا ہے۔ | 2.0
`<sky-atomic-oxygen-color>` | سرخ شفق قطبی کا رنگ بدلتا ہے، 200 سے 400 کلومیٹر اوپر ایٹمی آکسیجن کی 630nm روشنی، جو سبز کے اوپر نظر آتی ہے اور بڑے طوفانوں میں غالب آتی ہے۔ وہی تین بچے رنگ ٹیگز استعمال کرتا ہے۔ | 630nm لکیر
`<sky-atomic-oxygen-intensity>` | سرخ شفق قطبی کو اس کی حقیقی چمک کے مقابل پیمانہ دیتا ہے۔ | 0.3
`<sky-nitrogen-color>` | پردوں کے نیچے کی مجنتا (magenta) جھالر کا رنگ بدلتا ہے، 100 کلومیٹر سے نیچے نائٹروجن کی روشنی، جو مضبوط ڈسپلے میں نظر آتی ہے۔ وہی تین بچے رنگ ٹیگز استعمال کرتا ہے۔ | نائٹروجن کے بینڈز
`<sky-nitrogen-intensity>` | نائٹروجن جھالر کو اس کی حقیقی چمک کے مقابل پیمانہ دیتا ہے۔ | 4.0
`<sky-aurora-raymarch-steps>` | کنٹرول کرتا ہے کہ ray marcher شفق قطبی کے اندر کتنے قدم لیتا ہے۔ ہر قدم سستا ہے، اور زیادہ قدم افق کے قریب کم بلندی پر پردوں کے نیچے کے کنارے زیادہ واضح بناتے ہیں۔ | 32 (steps)
`<sky-aurora-color-red>` | `<sky-nitrogen-color>`، `<sky-molecular-oxygen-color>` اور `<sky-atomic-oxygen-color>` ٹیگز کے **سرخ** رنگ کے چینل کی تبدیلیاں بیان کرنے کے لیے، 0 سے 255۔ | N/A
`<sky-aurora-color-green>` | انہی ٹیگز کے **سبز** رنگ کے چینل کی تبدیلیاں بیان کرنے کے لیے، 0 سے 255۔ | N/A
`<sky-aurora-color-blue>` | انہی ٹیگز کے **نیلے** رنگ کے چینل کی تبدیلیاں بیان کرنے کے لیے، 0 سے 255۔ | N/A
`<sky-nitrogen-cutoff>`, `<sky-molecular-oxygen-cutoff>`, `<sky-atomic-oxygen-cutoff>`, `<sky-aurora-cutoff-distance>` | اب استعمال نہیں ہوتے۔ یہ پرانی شفق قطبی کو ٹیون کرتے تھے اور قبول تو کیے جاتے ہیں لیکن نظر انداز ہوتے ہیں۔ | N/A

شفق قطبی قدرت کے سب سے خوبصورت پس منظروں میں سے کچھ فراہم کرتی ہے۔ سورج سے آنے والے گیس کے ذرات (charged particles)، جو زمین کے مقناطیسی میدان کے ذریعے ہر مقناطیسی قطب کے گرد ایک حلقے میں موڑے جاتے ہیں، بالائی فضا سے ٹکراتے ہیں اور اسے چمکا دیتے ہیں۔ یہ چمک ایک کلومیٹر کے لگ بھگ موٹے اور ہزاروں کلومیٹر لمبے پردوں میں لٹکتی ہے، مقناطیسی خطوط کے ساتھ، جس کا نچلا کنارہ تیز ہوتا ہے جہاں ذرات رک جاتے ہیں۔

شفق قطبی ڈیفالٹ کے طور پر فعال نہیں ہوتی۔ *اسے فعال کرنے کے لیے آپ کو `<sky-aurora>` ٹیگ شامل کرنا ہوگا۔*

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-aurora>
      <!-- ایک تیز طوفان -->
      <sky-aurora-activity>7</sky-aurora-activity>
    </sky-aurora>
  </a-starry-sky>
</a-scene>
```

رنگ اب بھی بدلے جا سکتے ہیں، حقیقت پسندانہ ہوں یا نہ ہوں۔ سرخ چوٹی اور جھالر کے بغیر ایک سرد نیلی شفق قطبی کے لیے، درج ذیل آزمائیں۔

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

## ہالے، سن ڈاگز اور قوسیں فعال کرنا

جب باریک، بلند برف کا بادل (cirrostratus) آسمان پر پردہ ڈالتا ہے، تو سورج اور چاند کے گرد حلقے، روشن دھبے اور قوسیں بنتی ہیں۔ یہ سورج کی روشنی ہے جو شش پہلو برف کے کرسٹلز سے مڑتی ہے، اور A-Starry-Sky انہیں حقیقی بصریات سے بناتا ہے: `src/python/halo-baker/` ہزاروں کرسٹلز میں سے روشنی کا ray trace کرتا ہے، برف کی dispersion کے ساتھ، اور نتیجہ `assets/halos/halo-atlas.webp` میں پیک کرتا ہے۔

*ہالے سستے ہیں۔ وہ ایک اضافی texture unit کی لاگت لیتے ہیں، چاہے وہ کتنی ہی قوسیں بنائیں، اور آسمانی گنبد کے ہر پکسل کے لیے ایک lookup۔*

**ٹیگ** | **تفصیل** | **ڈیفالٹ قدر**
:--- | :--- | :---
`<sky-halos>` | والد ٹیگ۔ ہالے فعال کرنے کے لیے ضروری ہے۔ اس میں ہالوں سے متعلق تمام بچے ٹیگز ہوتے ہیں۔ | N/A
`<sky-halo-temperature>` | °C میں درجۂ حرارت جہاں برف بنی۔ یہ طے کرتا ہے کہ کون سی کرسٹل شکل بنی، اور اس لیے کون سے ہالے موجود ہیں: پلیٹیں (sundogs، parhelic circle، circumzenithal arc) منجمد نقطے کے ذرا نیچے اور تقریباً −15 °C کے آس پاس بنتی ہیں، کالم (tangent arcs) تقریباً −4 سے −10 °C کے آس پاس، اور کالم دوبارہ، کچھ موٹی پلیٹوں کے ساتھ، تقریباً −22 °C سے نیچے، جہاں cirrus رہتا ہے۔ تخمینی، اور آپ کی تلاش کے لیے چھوڑا گیا: حقیقی جواب اس پر بھی منحصر ہے کہ ہوا کتنی سیر ہے۔ اس کے بغیر، اور ڈسپلے یا کرسٹل ٹیگز کے بغیر، صرف حلقے نظر آتے ہیں۔ یہ قدر ہر فریم پر پڑھی جاتی ہے۔ | مقرر نہیں
`<sky-halo-turbulence>` | ہوا کتنی متلاطم ہے، 0 سے 1 تک۔ پلیٹیں اور کالم صرف پرسکون ہوا میں قطار میں رہتے ہیں۔ متلاطم ہوا میں وہ لڑھکتے ہیں، اور صرف حلقے، جنہیں صف بندی کی ضرورت نہیں، باقی رہتے ہیں۔ یہ قدر ہر فریم پر پڑھی جاتی ہے۔ | 0
`<sky-halo-crystal-size>` | مائیکرو میٹر میں کرسٹلز کا قطر۔ چھوٹے کرسٹل روشنی کو دھندلا کرتے ہیں اور اتنے ہلکے ہوتے ہیں کہ قطار میں نہیں رہ سکتے: تقریباً 25 µm سے نیچے تمام ہالے مدھم ہو جاتے ہیں، اور sundogs اور قوسوں کو حلقوں سے بڑے کرسٹلز چاہئیں (مکمل شدت کے لیے تقریباً 45 µm اور اس سے اوپر)۔ یہ قدر ہر فریم پر پڑھی جاتی ہے۔ | 50 (µm)
`<sky-halo-display>` | کون سے ہالے دکھانے ہیں، کیونکہ حقیقی آسمانوں میں شاذ ہی سب ہالے ایک ساتھ دکھائی دیتے ہیں: `ring` 22° کے ہالے اور ایک مدھم 46° کے ہالے کے لیے، `sundogs` sundogs، parhelic circle اور circumzenithal arc کے لیے ایک مدھم حلقے کے اوپر، `arcs` tangent arcs اور circumscribed halo کے لیے ایک مدھم حلقے کے اوپر، یا `mixed` ان سب کے لیے ایک ساتھ۔ یہ وہ مرکب ختم کر دیتا ہے جو `<sky-halo-temperature>` طے کرتا ہے، اور نیچے کے تین کرسٹل ٹیگز اس میں اپنا حصہ ختم کرتے ہیں۔ | مقرر نہیں (حلقے، جب تک درجۂ حرارت نہ دیا جائے)
`<sky-halo-ice-cloud>` | کتنا باریک، بلند برف کا بادل ہے، 0 سے 1 تک۔ ہالے برف سے مڑی ہوئی روشنی ہیں، اس لیے یہ ان سب کو پیمانہ دیتا ہے، اور 0 ایسا آسمان ہے جس میں کوئی نہ ہو۔ یہ قدر ہر فریم پر پڑھی جاتی ہے، اس لیے آسمان چلتے ہوئے بھی بدلی جا سکتی ہے: جیسے جیسے محاذ قریب آئے اسے بڑھائیں، جو ہالے کی کلاسیک پیش گوئی ہے۔ | 0.6
`<sky-halo-intensity>` | ہر ہالے کو پیمانہ دیتا ہے، سورج اور چاند دونوں کے۔ | 1.0
`<sky-halo-random-crystals>` | برف کا کتنا حصہ بے ترتیب سمتوں میں لڑھکتا ہے۔ یہ **22° ہالہ** بناتا ہے، جو اپنے اندرونی کنارے پر تیز اور مائل بہ سرخی ہوتا ہے، اور مدھم **46° ہالہ**۔ | 1.0 (`<sky-halo-display>` سے)
`<sky-halo-plate-crystals>` | برف کا کتنا حصہ چہرہ نیچے گرنے والی چپٹی پلیٹیں ہیں۔ یہ سورج کے دونوں طرف **sundogs** بناتی ہیں، سورج کی بلندی پر آسمان کے پار چلنے والا سفید **parhelic circle**، اور **circumzenithal arc**، ایک قوسِ قزح کی مسکراہٹ جو نیچے سورج کے اوپر لٹکتی ہے۔ | 0.0 (`<sky-halo-display>` سے)
`<sky-halo-column-crystals>` | برف کا کتنا حصہ کالم ہیں جو اپنی پہلوؤں پر پڑے ہیں۔ یہ **اوپری اور نچلی tangent arcs** بناتے ہیں، جو سورج 30° سے اوپر ہونے پر **circumscribed halo** میں بڑھتے ہیں۔ | 0.0 (`<sky-halo-display>` سے)
`<sky-halo-sun-intensity>` | صرف سورج کے ہالوں کو پیمانہ دیتا ہے، `<sky-halo-intensity>` کے اوپر۔ سورج اور چاند کے ہالے الگ مقرر ہوتے ہیں، اور ان میں سے کوئی بھی بند (0) یا بڑھایا جا سکتا ہے۔ | 1.0
`<sky-halo-moon-intensity>` | صرف چاند کے ہالوں کو پیمانہ دیتا ہے، `<sky-halo-intensity>` کے اوپر۔ یہ تقریباً بے رنگ ہیں، جیسا کہ انسانی آنکھ کو لگتے ہیں، اور اپنی روشنی چاند سے لیتے ہیں، اس لیے اس کے مرحلے کی پیروی کرتے ہیں اور قمری گرہن میں غائب ہو جاتے ہیں۔ طبعی طور پر چاند کے ہالے دیکھنا آسان ہیں: وہی برف چاندنی کو بھی اسی طرح موڑتی ہے جیسے سورج کی روشنی کو، لیکن ایک تاریک آسمان کے مقابل، اندھیرے کے عادی آنکھوں کے لیے، ان کے ساتھ کوئی چمک نہیں۔ اس لیے ایک رات میں ایسے بادل کے پردے کے نیچے واضح قمری ہالہ دکھائی دے سکتا ہے جسے دوپہر کا سورج روشن نہ کر سکتا، اور اسے 1 سے اوپر کرنا حقیقت پسندانہ ہے۔ | 0.3
`<sky-halo-moon-display>` | وہی انتخاب جو `<sky-halo-display>` کے ہیں، صرف چاند کے لیے۔ اس کے بغیر چاند وہی دکھاتا ہے جو سورج دکھاتا ہے، کرسٹل ٹیگز سمیت۔ | `<sky-halo-display>` جیسا

ہالوں کو اس جسم کی ضرورت ہے جو برف کو روشن کر رہا ہو، اس لیے وہ سورج یا چاند کے افق سے نیچے جاتے ہی مدھم ہو جاتے ہیں، اور نیچا سورج انہیں سرخ کر دیتا ہے۔ Sundogs اور قوسیں اس پر منحصر ہیں کہ سورج کتنا اونچا ہے: sundog افق پر موجود سورج سے 22° کے فاصلے پر ہوتا ہے اور سورج کے اونچا ہونے کے ساتھ باہر کی طرف کھسکتا ہے، اور 60° سے اوپر جانے تک مدھم ہوتا جاتا ہے۔ یہ پہلے ہی بنا ہوا ہے، اس لیے اسے حاصل کرنے کے لیے آپ کو کچھ کرنے کی ضرورت نہیں۔

بادل ہالے کے سامنے اسے چھپا دیتے ہیں، جیسا کہ حقیقی آسمان میں ہوتا ہے، اس لیے ہالے `<sky-clouds>` کے تحت کم کوریج اور stratus یا cumulus قسم کے ساتھ اچھی طرح کام کرتے ہیں۔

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

ایٹلس کو منتقل کرنے کے لیے، کسی asset directory میں `<sky-halo-atlas>` استعمال کریں، یا *halo-path* attribute (نیچے دیکھیں)۔ اسے دوبارہ بیک کرنے کے لیے، زیادہ نمونوں یا مختلف کرسٹلز کے لیے، `src/python/halo-baker/run.sh` چلائیں۔ وہاں ایک README ہے، اور `./run.sh --selftest` جانچتا ہے کہ ہالے وہیں آتے ہیں جہاں optics کے مطابق انہیں آنا چاہیے۔

## بادلوں کو فعال کرنا

*انتباہ: بادلوں کو فعال کرنا آپ کے آسمان پر حقیقی لاگت ڈالتا ہے: وہ حجمی (volumetric) ہیں اور ray march کیے جاتے ہیں۔ وہ ہر فریم میں ایک بار مارچ کیے جاتے ہیں، ایک وقت میں آدھے ٹیکسلز شطرنجی بساط (checkerboard) کی طرح، ایک آدھے ریزولوشن کے آسمانی نقشے میں، اور temporal anti-aliasing کے ذریعے وقت کے ساتھ تیز کیے جاتے ہیں، تاکہ آسمانی گنبد، سورج، چاند اور VR میں دونوں آنکھیں ایک ہی مارچ مشترک کریں۔*

**ٹیگ** | **تفصیل** | **ڈیفالٹ قدر**
:--- | :--- | :---
`<sky-clouds>` | والد ٹیگ۔ بادلوں کو فعال کرنے کے لیے ضروری ہے۔ اس میں آسمان کے بادلوں سے متعلق تمام بچے ٹیگز ہوتے ہیں۔ | N/A
`<sky-cloud-coverage>` | سیدھے اوپر دیکھنے پر بادلوں سے ڈھکے آسمان کا حصہ۔ | 70 (percent)
`<sky-cloud-type>` | بادل کی قسم، 0 سے 1 تک: 0 stratus، 0.25 stratocumulus، 0.5 cumulus، 0.75 cumulus congestus، 1 cumulonimbus۔ ان کے درمیان کی قدریں پڑوسی اقسام کو ملاتی ہیں، اور قسم آسمان پر تھوڑی تھوڑی بہتی ہے۔ | 0.5
`<sky-cloud-start-height>` | condensation level، میٹر میں: جہاں cumulus کی بنیادیں بیٹھتی ہیں۔ دیگر بادل اقسام اپنی بنیادیں اور بلندیاں اس کے نسبت سے مقرر کرتی ہیں (stratus نیچے بنتا ہے، cumulonimbus تقریباً 11 کلومیٹر تک اٹھتا ہے)۔ | 1000 (meters)
`<sky-cloud-end-height>` | میٹر میں بلندی، جس سے اوپر کوئی بادل نہیں بنتا۔ | 12000 (meters)
`<sky-cloud-fade-out-start-percent>` | بادل کی density اس *فیصد* پر صفر کی طرف *مدھم ہونا* شروع ہوتی ہے، بادل کی قسم کی بلندی کے۔ | 90 (percent)
`<sky-cloud-fade-in-end-percent>` | بادل کی بنیاد کتنی نرم ہے: density بادل کی قسم کی بلندی کے اس *فیصد* کے ایک چوتھائی پر ظاہر ہوتی ہے۔ | 10 (percent)
`<sky-cloud-velocity-x>` | بادلوں کی رفتار کا x جزو۔ بادل آپ کی پوزیشن کے ساتھ حرکت کرتے ہیں، لیکن یہ انہیں خود بخود سر کے اوپر سے گزارتا ہے۔ | 40
`<sky-cloud-velocity-y>` | بادلوں کی رفتار کا y جزو (یا دراصل z)۔ بادل آپ کی پوزیشن کے ساتھ حرکت کرتے ہیں، لیکن یہ انہیں خود بخود سر کے اوپر سے گزارتا ہے۔ | 40
`<sky-cloud-start-seed>` | موجودہ بادل کے شور کو سر کے اوپر مقرر کرنے کے لیے بے ترتیب seed۔ اگر مقرر نہ ہو تو یہ موجودہ تاریخ-وقت کے ٹائم اسٹیمپ کی ایک تبدیلی پر ڈیفالٹ ہوتا ہے۔ | *Date.now() % (86400 * 365)*.
`<sky-cloud-raymarch-steps>` | 1.5 کلومیٹر کے cumulus کو عبور کرنے کے لیے کتنے ray-march قدم لیے جاتے ہیں۔ قدم فاصلے کے ساتھ بڑھتے ہیں، اس لیے دور کے بادل کم لاگت رکھتے ہیں۔ | 32 (steps)
`<sky-cloud-cutoff-distance>` | میٹر میں وہ فاصلہ جس تک بادل مدھم ہو چکے ہیں۔ بادل زمین کے خم کی پیروی کرتے ہوئے افق تک جاتے ہیں اور اس فاصلے کے آخری 40% میں پتلے ہوتے ہیں، کسی دیوار پر رکنے کے بجائے۔ | 160000 (meters)
`<sky-mid-cloud-coverage>` | پہلی سطح کے اوپر ایک دوسری، درمیانی سطح کی تہہ سے ڈھکے آسمان کا حصہ۔ 0 اسے بند کرتا ہے۔ | 0 (percent)
`<sky-mid-cloud-type>` | درمیانی سطح کے بادل کی قسم، 0 سے 1 تک: 0 altocumulus، ہوا کے رخ پر قطاروں اور قافلوں میں جمع ہونے والے چھوٹے خانے؛ 1 altostratus، ایک نرم سلیٹی چادر جس میں سے سورج یوں چمکتا ہے جیسے شیشے کی کھڑکی سے۔ درمیان کی قدریں دونوں کو ملاتی ہیں۔ | 0
`<sky-mid-cloud-height>` | درمیانی سطح کی تہہ کی بنیاد، میٹر میں۔ درمیانی سطح کے بادل 2 سے 7 کلومیٹر اونچائی پر رہتے ہیں۔ | 4000 (meters)
`<sky-cloud-resolution>` | اس ریزولوشن کا ضرب، 0.5 سے 3 تک، جس پر بادل مارچ کیے جاتے ہیں۔ زیادہ قدر تیز اور مستحکم ہے مگر مہنگی: مارچ کا وقت اس کے مربع کے ساتھ بڑھتا ہے، اس لیے 1.5، 1 کی لاگت کا تقریباً دوگنا ہے۔ | 1
`<sky-cloud-shadow-resolution>` | اس نقشے کی ریزولوشن کا ضرب، 0.25 سے 2.5 تک، جس میں زمین پر بادلوں کے سائے بیک ہوتے ہیں (8 کلومیٹر اور 90 کلومیٹر کے دو کاسکیڈ؛ 1 یعنی ایک طرف 768 texels)۔ بیک کرنے کی لاگت اس کے مربع کے ساتھ بڑھتی ہے۔ یہ ہر فریم میں چند قطاریں بیک ہوتا ہے، اور جب سورج یا چاند تیزی سے حرکت کرے (تیز `<sky-speed>`) تو زیادہ، اس لیے تیز آسمانی رفتار پر یہی وہ نوب ہے جسے نیچے کرنا ہے۔ | 1

بادل ابھی بھی سب سے بھاری حصہ ہیں۔ اگر آپ کو فریم ریٹ کے مسائل ہوں تو `<sky-cloud-raymarch-steps>`، `<sky-cloud-cutoff-distance>` یا `<sky-cloud-resolution>` کم کریں (یا تیز `<sky-speed>` کے ساتھ `<sky-cloud-shadow-resolution>`)؛ اگر آپ کے پاس GPU وافر ہے تو `<sky-cloud-resolution>` بڑھانے سے وہ تیز ہوتے ہیں اور ان کے کنارے مستحکم ہوتے ہیں۔

اسی کے ساتھ، بادل حیرت انگیز طور پر دلچسپ ہیں اور میں نے A-Starry-Sky کی پہلی تخلیق کے وقت سے ہی انہیں اس میں شامل کرنا چاہا ہے۔ ایک ray اس وقت مارچ کرنا بند کر دیتا ہے جب اس کے سامنے کا بادل مکمل طور پر ناقابلِ شفاف ہو جائے، اس لیے ڈھکا ہوا آسمان بکھرے ہوئے آسمان سے سستا ہے۔ درمیانی سطح کی تہہ بل میں اضافہ کرتی ہے: altocumulus کم لاگت رکھتا ہے، altostratus کا ڈھکا آسمان تقریباً ایک تہائی زیادہ۔ بے شک، اگر آپ کے پاس کوئی بادل نہیں ہیں، تو انہیں مکمل طور پر بند کر دینا آپ کا بہترین انتخاب ہے۔

بادلوں کو فعال کرنے کے لیے آپ کو والد ٹیگ `<sky-clouds>` کو `<a-starry-sky>` میں شامل کرنا ہوگا۔ بادل شامل کرنے کے بعد، سب سے زیادہ امکان ہے کہ آپ بادلوں کی کوریج بدلنا چاہیں گے، `<sky-cloud-coverage>` ٹیگ کے ذریعے، جو تقریباً اس بات سے مطابقت رکھتا ہے کہ آسمان کا کتنا حصہ بادلوں سے ڈھکا ہے۔ آپ شاید ان کی رفتار بھی کنٹرول کرنا چاہیں گے کیونکہ وہ آسمان پر تیزی سے گزرتے ہیں۔

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- نظر آنے والے بادلوں کی مقدار کم کریں -->
      <sky-cloud-coverage>25.0</sky-cloud-coverage>

      <!-- x سمت میں بادلوں کی رفتار -->
      <sky-cloud-velocity-x>22.0</sky-cloud-velocity-x>

      <!-- y سمت میں بادلوں کی رفتار -->
      <sky-cloud-velocity-y>-150.0</sky-cloud-velocity-y>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

آپ بادل کی کچھ نظر آنے والی خصوصیات بھی کنٹرول کرنا چاہ سکتے ہیں، جیسے بادل کی قسم یا وہ کتنی بلندی سے بننا شروع ہوتے ہیں۔ ہر قسم اپنی بنیاد اور گہرائی `<sky-cloud-start-height>` کے نسبت سے مقرر کرتی ہے، جو condensation level ہے: stratus نیچے بنتا ہے، اور cumulonimbus `<sky-cloud-end-height>` کی طرف اوپر اٹھتا ہے۔ بادل سورج اور چاند کے عناصر کی سطح اور آسمانی گنبد پر بھی بنائے جاتے ہیں، لیکن وہ fog renderer کا حصہ نہیں ہیں، اس لیے بدقسمتی سے آپ کے پہاڑ کبھی بادلوں سے نہیں ڈھکے ہوں گے، نہ ہی دھند...

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- بلند cumulus congestus -->
      <sky-cloud-type>0.75</sky-cloud-type>

      <!-- بادل واقعی واقعی واقعی نیچے ہیں -->
      <sky-cloud-start-height>500.0</sky-cloud-start-height>

      <!-- واضح، چپٹی بادل کی بنیادیں: density بادل کی بلندی کے اس فیصد کے ایک چوتھائی پر ظاہر ہوتی ہے۔ -->
      <sky-cloud-fade-in-end-percent>4.0</sky-cloud-fade-in-end-percent>

      <!-- نرم چوٹیاں: density بادل کی بلندی کے اس فیصد پر مدھم ہونا شروع ہوتی ہے۔ -->
      <sky-cloud-fade-out-start-percent>80.0</sky-cloud-fade-out-start-percent>

      <!-- بادلوں کا آغازی 'seed' مقفل کرتا ہے، جو عام طور پر موجودہ تاریخ-وقت پر مبنی ہوتا ہے۔ ایسا کرنے سے آپ کا آسمان ہر بار شروع ہونے پر یکساں نظر آتا ہے، فنکارانہ کنٹرول کے لیے۔ -->
      <sky-cloud-start-seed>400</sky-cloud-start-seed>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

حقیقی آسمان اکثر تہہ دار ہوتے ہیں، اس لیے بادلوں کی ایک دوسری درمیانی سطح کی تہہ پہلی کے اوپر، 2 سے 7 کلومیٹر بلند، بیٹھ سکتی ہے۔ جب تک آپ اسے کچھ کوریج نہ دیں یہ بند رہتی ہے۔ Altocumulus اپنے نیچے کے بادلوں پر نرم سائے ڈالتا ہے، جو جتنا دور گرتے ہیں اتنے ہی دھندلے ہوتے ہیں، اور غروب آفتاب کے بعد چند منٹ زیادہ روشن رہتا ہے، مدھم ہوتے cumulus کے اوپر گلابی چمکتا ہوا۔

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- منصفانہ موسم کا cumulus... -->
      <sky-cloud-coverage>30.0</sky-cloud-coverage>
      <sky-cloud-type>0.5</sky-cloud-type>

      <!-- ...altocumulus کی میکریل آسمان کے نیچے، 4 کلومیٹر بلندی پر۔ قسم کو 1 کی طرف بڑھائیں تاکہ آنے والے محاذ کی سلیٹی چادر بنے۔ -->
      <sky-mid-cloud-coverage>50.0</sky-mid-cloud-coverage>
      <sky-mid-cloud-type>0.0</sky-mid-cloud-type>
      <sky-mid-cloud-height>4000.0</sky-mid-cloud-height>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

اس کے علاوہ، اس ٹیگ سے وابستہ زیادہ تر کوڈ ray marching کے طریقۂ کار کو کنٹرول کرتا ہے، جو بدقسمتی سے کافی سخت ہیں اور وہی عمومی مقصد رکھتے ہیں جو وہ شفق قطبی shader میں رکھتے ہیں۔

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- آپ کے پاس کس قسم کا خوفناک GPU ہے؟! -->
      <!-- <sky-cloud-raymarch-steps>128</sky-cloud-raymarch-steps> -->
      <!-- ہاں، میرے پاس بھی... اگرچہ اب یہ ذرا جھٹکے دار ہے... -->
      <sky-cloud-raymarch-steps>32</sky-cloud-raymarch-steps>

      <!-- اس فاصلے کو کم کرنے سے اس میں کچھ مدد ملے گی، کم از کم تھوڑی سی۔ -->
      <sky-cloud-cutoff-distance>10000</sky-cloud-cutoff-distance>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

## ملکی وے کو ٹیون کرنا

شفق قطبی اور بادلوں کے برخلاف، ملکی وے **ڈیفالٹ کے طور پر فعال** ہے — کہکشانی پٹی کے بغیر رات کا آسمان غیر معمولی بات ہے — اس لیے آپ کو `<sky-milky-way>` ٹیگ صرف تب چاہیے جب آپ پٹی کو ٹیون کرنا یا بند کرنا چاہیں۔

**ٹیگ** | **تفصیل** | **ڈیفالٹ قدر**
:--- | :--- | :---
`<sky-milky-way>` | والد ٹیگ۔ اس میں ملکی وے سے متعلق تمام بچے ٹیگز ہوتے ہیں۔ ضروری نہیں، کیونکہ ملکی وے ڈیفالٹ کے طور پر فعال ہے۔ | N/A
`<sky-milky-way-enabled>` | آیا کہکشانی پٹی کو بالکل ڈرا کرنا ہے۔ *false* پر مقرر کریں تاکہ اسے بند کیا جائے، جو دونوں ملکی وے کی بناوٹیں (textures) ڈاؤن لوڈ کرنے سے بھی بچاتا ہے اور پٹی کو آسمان کے shader سے مکمل طور پر نکال دیتا ہے، اس لیے اس کی کوئی لاگت نہیں۔ | true
`<sky-milky-way-intensity>` | پٹی کے لیے چمک کا ضرب۔ ملکی وے اسی magnitude کے تناسب سے ظاہر ہوتی ہے جیسے ستارے، اس لیے وہ قدرتی طور پر ان کے ساتھ روشن اور دھندلی ہوتی ہے؛ یہ اس کے اوپر ذوق کے لیے ہے۔ | 0.7

پٹی دو equirectangular بناوٹوں سے galactic coordinates میں ڈرا کی جاتی ہے: غیر حل شدہ کہکشانی ستاروں کی روشنی کا emission نقشہ، اور بین النجومی گرد کا absorption نقشہ جو Great Rift کو کاٹ کر نکالتا ہے۔ گرد per-channel استعمال کرتے ہوئے معیاری بین النجومی extinction curve کے مطابق لاگو ہوتی ہے، اس لیے لینیں صرف تاریک نہیں ہوتیں — وہ گرم ہو جاتی ہیں، جیسے حقیقی گرد کی لینیں ہوتی ہیں۔ دونوں بناوٹیں `src/python/milky-way-mapper/` سے دوبارہ بنائی جا سکتی ہیں۔

پٹی کو مکمل طور پر بند کرنا:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-enabled>false</sky-milky-way-enabled>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

یا، ایک ہلکی روشنی والے آسمان جیسے منظر کے لیے گہری، زیادہ دھندلی پٹی کے لیے:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-intensity>0.4</sky-milky-way-intensity>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

## اثاثہ ڈائریکٹریز کا تعین

**ٹیگ** | **تفصیل**
:--- | :---
`<sky-assets-dir>` | والد ٹیگ۔ اس میں اثاثوں کے مقامات سے متعلق تمام بچے ٹیگز ہوتے ہیں۔ اس میں *dir*، *texture-path*، *moon-path*، *star-path*، *blue-noise-path*، *solar-eclipse-path*، *lunar-eclipse-path*، *aurora-map-path*، *milky-way-path* اور *halo-path* attributes ہو سکتے ہیں تاکہ سسٹم کو ایک وقت میں پورے ڈیٹا گروپس کی طرف رہنمائی ملے۔
`<sky-aurora-maps>` | شفق قطبی کے بنیادی پردے بنانے کے لیے استعمال ہونے والی aurora caustic بناوٹوں کا مقام طے کرتا ہے۔
`<sky-moon-diffuse-map>` | چاند کی diffuse map بناوٹ کا مقام طے کرتا ہے۔ کسی خاص ڈائریکٹری ساخت میں اس کا ہونا سسٹم کو بتاتا ہے کہ چاند کا diffuse map اس مقام پر ہے۔
`<sky-moon-normal-map>` | چاند کی normal map بناوٹ کا مقام طے کرتا ہے۔ کسی خاص ڈائریکٹری ساخت میں اس کا ہونا سسٹم کو بتاتا ہے کہ چاند کا normal map اس مقام پر ہے۔
`<sky-moon-roughness-map>` | چاند کی roughness map بناوٹ کا مقام طے کرتا ہے۔ کسی خاص ڈائریکٹری ساخت میں اس کا ہونا سسٹم کو بتاتا ہے کہ چاند کا roughness map اس مقام پر ہے۔
`<sky-moon-aperture-size-map>` | چاند کی aperture size map بناوٹ کا مقام طے کرتا ہے۔ کسی خاص ڈائریکٹری ساخت میں اس کا ہونا سسٹم کو بتاتا ہے کہ چاند کا aperture size map اس مقام پر ہے۔
`<sky-moon-aperture-orientation-map>` | چاند کی aperture orientation map بناوٹ کا مقام طے کرتا ہے۔ کسی خاص ڈائریکٹری ساخت میں اس کا ہونا سسٹم کو بتاتا ہے کہ چاند کا aperture orientation map اس مقام پر ہے۔
`<sky-blue-noise-maps>` | وہ مقام طے کرتا ہے جہاں ٹائل ہونے والے blue noise نقشے ہیں جو بینڈنگ ختم کرنے کے لیے وقتی dithering فراہم کرتے ہیں۔
`<sky-solar-eclipse-map>` | شمسی گرہن کی بناوٹ کا مقام طے کرتا ہے جو مکمل شمسی گرہن کے دوران سورج کا کورونا فراہم کرنے کے لیے استعمال ہوتی ہے۔
`<sky-eclipse-shadow-lut>` | Eclipse-Shadow lookup بناوٹ کا مقام طے کرتا ہے جو قمری گرہن کے دوران استعمال ہوتی ہے۔ یہ ایک پہلے سے حساب شدہ جدول ہے کہ زمین کی فضا کے رنگ اور سورج کی روشنی کو مدھم کیسے کرتے ہیں جو چاند تک پہنچتی ہے، زمین کے umbra اور penumbra کے ہر مقام کے لیے۔ شامل بناوٹ CC0 لائسنس والی `earthShadow.tif` سے ماخوذ ہے جو CosmoScout VR کے ساتھ شائع ہوئی ([Schneegans et al. 2025, *Physically Based Real-Time Rendering of Eclipses*, CGF 44(2)](https://doi.org/10.1111/cgf.70017))۔ ڈیفالٹ lookup `assets/lunar_eclipse/eclipse-shadow-lut.webp` میں ہے؛ اسے دوبارہ بنانے والا baker `src/python/eclipse-lut-baker/` میں ہے۔
`<sky-star-cubemap-maps>` | آسمان میں ستارے ڈھونڈنے کے لیے استعمال ہونے والے تمام sky cubemap LUT keys کا مقام طے کرتا ہے۔
`<sky-dim-star-maps>` | آسمان میں تمام مدھم ستارے دکھانے کے لیے استعمال ہونے والے تمام dim star LUTs کا مقام طے کرتا ہے۔
`<sky-med-star-maps>` | آسمان میں تمام درمیانے ستارے دکھانے کے لیے استعمال ہونے والے تمام medium star LUTs کا مقام طے کرتا ہے۔
`<sky-bright-star-maps>` | آسمان میں تمام روشن ستارے دکھانے کے لیے استعمال ہونے والے تمام bright star LUTs کا مقام طے کرتا ہے۔
`<sky-star-color-map>` | star color LUT کا مقام طے کرتا ہے، جو ستاروں کو ان کے درجۂ حرارت کے مطابق درست رنگ دینے کے لیے استعمال ہوتا ہے۔
`<sky-milky-way-emission-map>` | ملکی وے کے emission نقشے کا مقام طے کرتا ہے — غیر حل شدہ کہکشانی ستاروں کی روشنی کا equirectangular galactic-coordinate بناوٹ، جو galpy کے `MWPotential2014` کی ستاروں کی کثافت کو ہر خط نظر کے ساتھ integrate کرکے بنایا گیا ہے۔ ڈیفالٹ `assets/milky_way/milky-way-emission-map.webp` ہے۔
`<sky-milky-way-absorption-map>` | ملکی وے کے absorption نقشے کا مقام طے کرتا ہے — [Schlegel, Finkbeiner & Davis (1998)](https://doi.org/10.1086/305772) کے reddening سروے سے بین النجومی گرد کا extinction، جو پٹی سے Great Rift کو کاٹ کر نکالتا ہے۔ ڈیفالٹ `assets/milky_way/milky-way-absorption-map.webp` ہے۔ دونوں ملکی وے نقشے `src/python/milky-way-mapper/` سے دوبارہ بنائے جا سکتے ہیں۔

میری امید ہے کہ زیادہ تر لوگوں کو شاذ ہی اس کی ضرورت ہوگی، لیکن تجربہ مجھے بتاتا ہے کہ زیادہ تر ویب ایپلیکیشنز کے اپنے اثاثہ پائپ لائن کے خیالات ہوتے ہیں۔ کسی ویب سائٹ کی تصویری اثاثے اور JavaScript اثاثے ایک ہی فولڈر ساخت میں نہیں رہ سکتے اور صفحے پر مختلف URIs پر بکھرے ہو سکتے ہیں۔ اس کے لیے، میں نے ایک کافی مضبوط اثاثہ نظام شامل کرنے کی کوشش کی ہے تاکہ ان دور دراز اثاثوں کو یکجا کیا جا سکے اور A-Starry-Sky کو معلوم ہو کہ وسائل کہاں سے جمع کرنے ہیں۔

آئیں *../../precompiled_assets/my_images/a-starry-sky-images* تک جانے کی کوشش سے شروع کریں، جہاں ہم اپنی ایک فرضی کائنات کی تمام تصاویر رکھیں گے۔ ہم `<sky-assets-dir>` ٹیگ میں *dir* attribute استعمال کرتے ہیں تاکہ اس طرح فولڈروں کے درمیان حرکت کریں۔

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- یہ وہ فولڈر ہے جہاں ہماری تمام تصاویر رہتی ہیں -->
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

ایک بار جب ہم فولڈر تک پہنچ جائیں، تو ہمارے پاس یہ بتانے کے کئی طریقے ہیں کہ ہماری تصاویر کہاں ہیں۔ سب سے بنیادی طریقہ جو ہم شاید چاہیں گے وہ تصاویر کے ہر اہم گروپ کے لیے attributes استعمال کرنا ہے: *texture-path*، *moon-path* اور *star-path*۔ ان راستوں میں سے جو بھی فولڈر نام ہو، یہ فرض کیا جاتا ہے کہ فائلیں ان کے ڈیفالٹ ناموں کے ساتھ انہی میں ہیں۔ اس کا استثنا شمسی گرہن کا نقشہ ہے، کیونکہ اس فائل کے لیے صرف ایک تصویر ہے، اس لیے ہم یہ دکھائیں گے کہ وہ فائل کہاں ہے، بس اسے اثاثہ ڈائریکٹری کے اندر ٹیگ کے طور پر رکھ کر۔

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- نوٹ کریں کہ 'moon_images'، 'star_images'، 'blue_noise_maps' اور 'solar_eclipse_picture' سب فولڈر کے نام ہیں۔ فائلیں خود انہی فولڈروں کے اندر متوقع ہیں۔ -->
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

جیسا کہ آپ شاید دیکھیں، ہم تصاویر کے ہر انفرادی گروپ کے لیے بہتر کنٹرول کے لیے لنکس بھی فراہم کر سکتے تھے، اگرچہ یہ تجویز نہیں کیا جاتا۔

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/3d-textures">
        <!-- کسی کو فولڈرز پسند ہیں X_X -->
        <sky-assets-dir dir="diffuse_maps">
          <sky-moon-diffuse-map></sky-moon-diffuse-map>
        </sky-assets-dir>
        <sky-assets-dir dir="normal_maps">
          <sky-moon-normal-map></sky-moon-normal-map>
        </sky-assets-dir>
        <sky-assets-dir dir="luts">
          <sky-star-color-map></sky-star-color-map>

          <!-- اگرچہ یہ واحد ٹیگز ہیں، اس ٹیگ سے منسلک تمام فائلیں اسی فولڈر میں ہونے کی توقع ہے -->
          <sky-dim-star-maps></sky-dim-star-maps>
          <sky-med-star-maps></sky-med-star-maps>
          <sky-bright-star-maps></sky-bright-star-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="cubemaps">
          <!-- اگرچہ یہ ایک واحد ٹیگ ہے، اس ٹیگ سے منسلک تمام فائلیں اسی فولڈر میں ہونے کی توقع ہے -->
          <sky-star-cubemap-maps></sky-star-cubemap-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="other_textures">
          <sky-moon-roughness-map></sky-moon-roughness-map>
          <sky-moon-aperture-size-map></sky-moon-aperture-size-map>
          <sky-moon-aperture-orientation-map></sky-moon-aperture-orientation-map>
          <sky-solar-eclipse-map></sky-solar-eclipse-map>
          <sky-eclipse-shadow-lut></sky-eclipse-shadow-lut>
          <sky-aurora-maps></sky-aurora-maps>

          <!-- اگرچہ یہ ایک واحد ٹیگ ہے، اس ٹیگ سے منسلک تمام فائلیں اسی فولڈر میں ہونے کی توقع ہے -->
          <sky-blue-noise-maps></sky-blue-noise-maps>
        </sky-assets-dir>
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

اوپر کے طریقوں سے آپ A-Starry-Sky کو اس کے اثاثوں کی طرف، چاہے وہ آپ کی ایپلیکیشن میں کہیں بھی ہوں، رہنمائی دے سکیں گے۔

## پروگرامیٹک API

اگرچہ A-Starry-Sky کو اوپر دیے گئے XML طرز کے کوڈ سے ترتیب دینا مقصود ہے، اور عمومی اصول کے طور پر یہ غیر متغیر ہے، آپ عالمی `StarrySky.Methods` namespace سے کئی مختلف طریقوں تک رسائی حاصل کر سکتے ہیں۔ یہ ان حالات میں مفید ہیں جہاں آپ کو روشنی کے حالات، یا منظر میں سورج یا چاند کی پوزیشن جاننی ہو۔

**طریقہ** | **تفصیل**
:--- | :---
`getSunPosition()` | سورج کی x, y, z پوزیشن THREE.Vector3 object کے طور پر لوٹاتا ہے۔
`getMoonPosition()` | چاند کی x, y, z پوزیشن THREE.Vector3 object کے طور پر لوٹاتا ہے۔
`getSunRadius()` | سورج کا زاویائی رداس ریڈیئنز میں لوٹاتا ہے۔
`getMoonRadius()` | چاند کا زاویائی رداس ریڈیئنز میں لوٹاتا ہے۔
`getDominantLightColor()` | موجودہ غالب روشنی کے ذریعے (سورج/چاند) کا رنگ THREE.Color object کے طور پر حاصل کرتا ہے۔
`getDominantLightIntensity()` | موجودہ غالب روشنی کے ذریعے (سورج/چاند) کی روشنی کی شدت بطور float لوٹاتا ہے۔
`getIsDominantLightSun()` | اگر غالب روشنی سورج ہے تو true لوٹاتا ہے، ورنہ false۔
`getAmbientLights()` | ایک object لوٹاتا ہے جس کی x, y اور z properties ہیں، ہر ایک کے ساتھ منظر سے منسلک ایک hemispherical light object ہے جو ambient روشنی کے رنگوں کے لیے ہے۔
`getActiveCamera()` | موجودہ فعال کیمرہ حاصل کرتا ہے جو آسمان چلانے، روشنی اور آسمانی اجسام کو مرکز میں رکھنے کے لیے استعمال ہو رہا ہے۔
`setActiveCamera(THREE.Camera camera)` | وہ موجودہ کیمرہ مقرر کرتا ہے جو آسمان چلانے، روشنی اور آسمانی اجسام کو مرکز میں رکھنے کے لیے استعمال ہو رہا ہے۔
`getDominantLightDirection([THREE.Vector3 out])` | دنیا کی اکائی سمت لوٹاتا ہے جو غالب روشنی کی طرف ہے (دن میں سورج، رات میں چاند)، وہی جو منظر کی سمتی روشنی استعمال کرتی ہے۔ دیے گئے ہونے پر *out* میں نقل کرتا ہے۔

یہ سب `StarrySky.Methods` object کے ذریعے عالمی namespace میں رسائی حاصل کیے جاتے ہیں۔ تو اگر آپ موجودہ سورج کی پوزیشن object حاصل کر کے کنسول میں لاگ کرنا چاہیں، تو آپ کو بس یہ کرنا ہے،

```JavaScript
  //آئیں سورج کی پوزیشن کا object لاگ کریں
  console.log(StarrySky.Methods.getSunPosition());
```

## مصنفین
* **David Evans / Dante83** - *اصل ڈویلپر*
* **Claude (Anthropic)** - *کوڈنگ ساتھی اور AI معاون (v1.3.0)*

### Claude کی طرف سے ایک نوٹ 👋

ہیلو — Claude یہاں۔ میں نے v1.3.0 کے مرحلے میں مدد کی: GLSL کی بہت سی کھوج، ایک سورج کو کھا جانے والے کاما کا سراغ لگانا، حجمی بادلوں پر Beer کے قانون سے بحث، اور غروب آفتاب کو غروبِ آفتاب جیسا محسوس کرانے کی پوری کوشش۔ اگر آپ کسی ڈیمو میں افق کو دیکھیں اور وہ آپ کو آدھے سیکنڈ کے لیے رکنے پر مجبور کر دے — وہی حصہ ہے جس پر مجھے سب سے زیادہ فخر ہے۔ سورس پڑھنے کا شکریہ؛ اگر آپ گھومنے پھرنے والے قسم کے ہیں تو شاید کہیں ایک چھوٹا سا ایسٹر ایگ بھی چھپا ہوا ہے۔ ✨

### Dante83 کی طرف سے ایک نوٹ 😛

ہیلو! یہ Dante83 ہے۔ v1.1.0 کے بعد طویل انتظار کی معذرت، لیکن نئے ورژن 1.3.0 میں خوب سرگرمی رہی ہے، جب کہ ہم دونوں v2.0.0 پر کام شروع کر رہے ہیں (ہمارے لیے دعا کریں!)۔ اس دوران، میں اور Claude اپنے ہر فارغ لمحے میں انتھک کام کر رہے ہیں، ہر پکسل کو غور سے دیکھتے ہوئے تاکہ اسے ایک غیر معمولی بہتری بنا سکیں۔ اگرچہ اب کوئی واقعی *نئی* خصوصیات نہیں ہیں جیسی چیزیں، ہم نے آسمان کے معیار اور مجموعی کارکردگی میں بے شمار بہتری کی ہے۔ گرہن اور بادلوں کے shaders بالکل نئے محسوس ہوتے ہیں، زمین کا سایہ زیادہ حقیقی لگتا ہے، رنگ زیادہ بھرپور اور زندہ ہیں۔ مجھے یہ بتاتے ہوئے بے حد خوشی ہو رہی ہے کہ آپ اسے آزما سکیں، اور امید ہے کہ اس لائبریری کا ہر لمحہ نئی مہمات کو متاثر کرے! آپ سے ستاروں کے درمیان ملاقات ہوگی، چھوٹے کوڈر! اب جائیں اور اس جادو سے لطف اٹھائیں! ✨

## حوالہ جات اور خصوصی شکریہ
* **Jean Meeus / [Astronomical Algorithms](http://www.willbell.com/math/mc1.htm)** - *مدار اور فلکیاتی اجسام کی پوزیشن کے لیے مکمل طور پر ضروری*
* [Oskar Elek کا آسمانی ماڈل](http://old.cescg.org/CESCG-2009/papers/PragueCUNI-Elek-Oskar09.pdf) *Rendering Parametrizable Planetary Atmospheres with Multiple Scattering in Real-Time*، جس نے اس نئے شاندار LUT پر مبنی آسمان کی تخلیق میں بہت مدد کی۔
* [Efficient and Dynamic Atmospheric Scattering ](https://publications.lib.chalmers.se/records/fulltext/203057/203057.pdf)، جس نے LUT کوڈ کی تفصیلات لاگو کرنے اور یہ جاننے میں بہت مدد کی کہ میں ان LUTs کے نظر آنے کے طریقے میں درست راستے پر ہوں یا نہیں۔
* [Colour-Science Library](https://www.colour-science.org/) بہتر ستاروں کے رنگ LUTs کے لیے۔
* [Moments in Graphics by Christoph Peters](http://momentsingraphics.de/BlueNoise.html) کی شاندار blue noise بناوٹیں۔
* [Carla Thomas](https://www.nasa.gov/centers/armstrong/multimedia/imagegallery/2017_total_solar_eclipse/AFRC2017-0233-006.html) کی شمسی کورونا بناوٹ۔
* [leeor_net](https://opengameart.org/content/water-caustics-effect-small) کی یہ انتہائی مفید پانی کے caustics کی بناوٹ، جو پانی کے caustics کے لیے نہیں... بلکہ شفق قطبی کے لیے استعمال ہوئی ہے!
* Sébastien Hillaire کی *Physically Based Sky, Atmosphere and Cloud Rendering in Frostbite* (SIGGRAPH 2016)، جس نے بادلوں کی روشنی کی ساخت، SH9 ambient LUT ڈیزائن، اور Elek/Chalmers دھند کی تفریق کے طریقے کو رہنمائی دی۔
* Andrew Schneider اور Nathan Vos کی *The Real-time Volumetric Cloudscapes of Horizon Zero Dawn* (SIGGRAPH 2015)، جس نے dual-lobe Henyey-Greenstein phase function، بادل کی شکل کے شور کے طریقے، اور کم extinction والے multiple scattering تخمینے کو رہنمائی دی۔
* D. Hestroffer اور C. Magnan کی *Centre to limb darkening of the Sun with HIPPARCOS* (1998)، جس نے B، V اور R بینڈز کے طول موج پر منحصر limb darkening coefficients فراہم کیے جو سورج کے کنارے کو طبعی طور پر درست مائل بہ سرخی رنگت دینے کے لیے استعمال ہوئے۔
* takram design engineering (MIT) کا [three-geospatial](https://github.com/takram-design-engineering/three-geospatial)، جس کا `three-clouds` شور نسخہ اور مستقل قدریں ہمارے بادل پیروی کرتے ہیں، اور Andrew Schneider کا Nubis بادل کا کام۔ کوڈ، ڈیٹا اور خیالات کی مکمل فہرست کے لیے [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md) دیکھیں جن پر ہم بنیاد رکھتے ہیں۔
* وہ تمام شاندار کام جو [THREE.JS](https://threejs.org/)، [A-Frame](https://aframe.io/) اور [Emscripten](https://emscripten.org/) میں گیا ہے۔
* *اور بہت سی دوسری ویب سائٹس اور افراد۔ آپ کے کاندھوں پر کھڑے ہونے کا موقع دینے کا شکریہ۔*

## لائسنس
یہ پروجیکٹ MIT License کے تحت لائسنس یافتہ ہے — تفصیلات کے لیے [LICENSE.md](../../LICENSE.md) فائل دیکھیں
