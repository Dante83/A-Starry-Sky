[🇬🇧 English](../../README.md) · [🌍 বাংলা ▾](../README.md)

# A-Starry-Sky

A-Starry-Sky হলো [A-Frame Web Framework](https://aframe.io/)-এর জন্য একটি আকাশ-গম্বুজ (sky dome)। এর লক্ষ্য হলো একটি সরল, সরাসরি বসানো যায় এমন কম্পোনেন্ট দেওয়া, যা দিয়ে আপনি আপনার সৃষ্টিতে সুন্দর দিন-রাতের চক্র তৈরি করতে পারেন।

> **সতর্কতা: একটি শক্তিশালী GPU দরকার — মোবাইল ফোনে খুলবেন না।**

**GPU-র প্রয়োজনীয়তা:** আপনার ব্রাউজারকে অন্তত 32টি টেক্সচার ইউনিট (`MAX_TEXTURE_IMAGE_UNITS`) রিপোর্ট করতে হবে। WebGL2 শুধু 16টির গ্যারান্টি দেয়, আর 16-ইউনিটের ডিভাইসে দৃশ্যের কিছু অংশ আঁকা যাবে না। আপনার ডিভাইস কতটি দেখতে পারেন [webglreport.com](https://webglreport.com/?v=2)-এ "Max Texture Image Units"-এর অধীনে।

**[Live Demo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=today)** — মরুভূমির ওপরে আজকের তারিখের রিয়েল-টাইম আকাশ।

| উদাহরণ | বিবরণ |
|:---|:---|
| [Solar Eclipse](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=eclipse) | করোনাসহ পূর্ণ সূর্যগ্রহণ |
| [Lunar Eclipse](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=lunar-eclipse) | চাঁদের ওপর পৃথিবীর ছায়া |
| [Christmas Star (1226 AD)](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=christmas-star) | বৃহস্পতি ও শনির মহাযুতি (Great conjunction) |
| [Mars](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars) | কাস্টম মঙ্গলীয় বায়ুমণ্ডল |
| [Custom Atmosphere](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mie-rayleigh) | ভিন্ন Mie/Rayleigh বিক্ষেপের মান |
| [High Altitude](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude) | ২০ কিমি উচ্চতা থেকে আকাশ |
| [Aurora Borealis](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora) | ⚠️ GPU-নির্ভর ও ভারী |
| [Light Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-light) | ⚠️ GPU-নির্ভর ও ভারী |
| [Medium Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-medium) | ⚠️ GPU-নির্ভর ও ভারী |
| [Heavy Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-heavy) | ⚠️ GPU-নির্ভর ও ভারী |
| [Layered Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=layered-clouds) | মধ্যস্তরের অল্টোকিউমুলাসের নিচে কিউমুলাস মেঘ · ⚠️ GPU-নির্ভর ও ভারী |
| [Mackerel Sky](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mackerel-sky) | বিকেলের শেষ আলোয় ঢেউখেলানো অল্টোকিউমুলাসের স্তর · ⚠️ GPU-নির্ভর ও ভারী |
| [Overcast](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=overcast) | ঘন অল্টোস্ট্রাটাস স্তরের নিচে নিচু স্ট্রাটাস মেঘ · ⚠️ GPU-নির্ভর ও ভারী |
| [Building Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=storm) | ঝড়ের দিকে বেড়ে ওঠা সুউচ্চ মেঘ · ⚠️ GPU-নির্ভর ও ভারী |
| [Sunset Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sunset-clouds) | অস্তগামী সূর্য নিচ থেকে মেঘের দুটি স্তর আলোকিত করছে · ⚠️ GPU-নির্ভর ও ভারী |
| [Sundogs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sundogs) | সকালের নিচু সূর্যের চারপাশে সানডগ ও পারহেলিক বৃত্ত |
| [22° Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-22) | সূর্যের চারপাশে চিরচেনা 22° বলয় |
| [Tangent Arcs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-arcs) | উপরের স্পর্শক আর্ক ও পরিলিখিত হ্যালো |
| [Full Halo Display](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-mixed) | বলয়, সানডগ ও আর্ক একসঙ্গে |
| [Moon Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=moon-halo) | চাঁদের চারপাশে 22° বলয় |
| [Milky Way](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=milky-way) | অমাবস্যার রাতে মাথার ওপরে আকাশগঙ্গা |
| [Great Aurora Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora-storm) | আলাস্কার ফেয়ারব্যাঙ্কসের ওপরে Kp 9 ভূচৌম্বকীয় ঝড় · ⚠️ GPU-নির্ভর ও ভারী |

> **একসাথে আরও ভালো:** A-Starry-Sky 1.3.0 **a-water** এবং **a-faraway-land**-এর সাথে একই সময়ে প্রকাশিত হয়েছে, এবং কয়েকটি বৈশিষ্ট্য তাদের জন্যই তৈরি। তিনটিই পেজে থাকলে তাদের ছায়া, প্রতিফলন ও আকাশের আলো আকাশ থেকে পড়ে। আকাশের সবকিছুই নিজে নিজে কাজ করে, কিন্তু **ভূমি ও জলের ওপর মেঘের ছায়া, মেঘের প্রতিফলন, মেঘ-রঙের আকাশের আলো এবং আকাশের বিশ্ব-আলোকসজ্জা** (দেখুন [Lighting The World Beneath](#আকাশের-নিচের-জগৎ-আলোকিত-করা)) মূলত তখনই পুরোপুরি কাজে আসে, যখন আপনার ভূমি ও জল ওই দুটি লাইব্রেরি থেকে আসে। সাধারণ three.js লিট ম্যাটেরিয়াল ও A-Frame প্রিমিটিভও মেঘের ছায়া পায়, কিন্তু মেঘের প্রতিফলন পড়ে শুধু a-water ও a-faraway-land, বাকিরা নয়।

## পূর্বশর্ত

এটি [A-Frame Web Framework](https://aframe.io/) সংস্করণ 1.8.0+-এর জন্য তৈরি। এর জন্য একটি Web XR সমর্থিত ওয়েব ব্রাউজারও লাগে।

`https://aframe.io/releases/1.8.0/aframe.min.js`

## ইনস্টল করা

*a-starry-sky.v1.3.1.min.js* এবং *assets* ও *wasm* ফোল্ডার আপনার প্রজেক্টে কপি করুন। আপনার HTML-এ নিচের স্ক্রিপ্টগুলো যোগ করুন — লক্ষ্য করুন, `starry-sky-web-worker.js` এখানে **অন্তর্ভুক্ত নয়**; এটি সরাসরি `<a-starry-sky>` ট্যাগে উল্লেখ করা হয়।

সোর্স থেকে বিল্ড করা: সংস্করণ থাকে `src/python/version.txt`-এ (শুধু `1.3.0`)। এটি সম্পাদনা করে `python3 src/python/make-combined.py` চালান। এতে সংস্করণযুক্ত `.js`/`.min.js` লেখা হয়, স্থির `.master.js`/`.master.min.js` কপিগুলো ওভাররাইট হয়, এবং `dist/` থেকে আগের সংস্করণের ফাইলগুলো মুছে যায়।

```html
<script src="https://aframe.io/releases/1.8.0/aframe.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/a-starry-sky.v1.3.1.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/wasm/interpolation-engine.js"></script>
```

এই রেফারেন্সগুলো সেট করা হয়ে গেলে, A-Frame-এর `<a-scene>` ট্যাগে `<a-starry-sky>` কম্পোনেন্টটি যোগ করুন এবং আপনার sky-state ওয়েব ওয়ার্কারের URL দিন, এভাবে:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js"></a-starry-sky>
</a-scene>
```

এই খুব সাধারণ কোডটি আপনাকে সান ফ্রান্সিসকো, ক্যালিফোর্নিয়ার অক্ষাংশ ও দ্রাঘিমাংশে রিয়েল টাইমে চলমান একটি আকাশ দেবে। তবে আমরা এর চেয়ে অনেক বেশি করতে পারি। A-Starry-Sky-র সাথে আসে অনেক কাস্টম HTML ট্যাগ, যা দিয়ে
আপনার sky state কাস্টমাইজ করা যায়।

**NOTE: এই sky box অপরিবর্তনীয় (immutable)। অর্থাৎ যে সেটিংস দিয়ে শুরু করবেন, তা একটি নির্দিষ্ট পেজে স্থির থাকবে। দুর্ভাগ্যবশত, এই মুহূর্তে কোডটিকে পরিবর্তনযোগ্য করা অত্যন্ত কঠিন।**

## অবস্থান নির্ধারণ

**Tag** | **Description** | **Default Value**
:--- | :--- | :---
`<sky-location>` | প্যারেন্ট ট্যাগ। আকাশের অক্ষাংশ ও দ্রাঘিমাংশের চাইল্ড ট্যাগ ধারণ করে। | N/A
`<sky-latitude>` | অবস্থানের অক্ষাংশ নির্ধারণ করে। বিষুবরেখার উত্তরে মান **ধনাত্মক**। | 38
`<sky-longitude>` | অবস্থানের দ্রাঘিমাংশ নির্ধারণ করে। [মূল মধ্যরেখার](https://en.wikipedia.org/wiki/Prime_meridian) পশ্চিমে মান **ঋণাত্মক**। | -122

পৃথিবীর যেকোনো অক্ষাংশ ও দ্রাঘিমাংশে আপনি আকাশ সেট করতে পারেন। অবস্থান খেলোয়াড়দের ঋতুর অনুভূতি দিতে কাজে আসে, কারণ সূর্য বা চাঁদের পথ বদলে যায়। অক্ষাংশ নির্ধারণ করে রাতের আকাশে কোন তারাগুলো দেখা যাবে। অক্ষাংশ ও দ্রাঘিমাংশ দুটিই সূর্যগ্রহণ ও চন্দ্রগ্রহণের মতো সময়-নির্ভর ঘটনার জন্যও গুরুত্বপূর্ণ। পূর্ণ সূর্যগ্রহণ দেখতে চাইলে এটি বিশেষভাবে সত্য। তবে অবস্থান বেছে নেওয়াই সবচেয়ে সহজ অংশ। আপনার পছন্দের স্থানটি [Google Earth](https://earth.google.com/web/) বা অন্য কোনো মানচিত্র থেকে নিন, এবং মানগুলো সংশ্লিষ্ট ট্যাগে এভাবে বসান,

নিউ ইয়র্কে যাওয়া যাক!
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

ঠিক আছে, কিন্তু পার্থ, অস্ট্রেলিয়া?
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

মনে রাখবেন, [prime meridian](https://en.wikipedia.org/wiki/Prime_meridian)-এর পশ্চিমের দ্রাঘিমাংশ ঋণাত্মক (যেমন নিউ ইয়র্ক, বুয়েনস আইরেস)।

## সময় নির্ধারণ

**Tag** | **Description** | **Default Value**
:--- | :--- | :---
`<sky-time>` | প্যারেন্ট ট্যাগ। তারিখ বা সময় সংক্রান্ত সব চাইল্ড ট্যাগ ধারণ করে। | N/A
`<sky-date>` | স্থানীয় তারিখ-সময়ের স্ট্রিং, ফরম্যাট **YEAR-MONTH-DAY HOUR:MINUTE:SECOND**/*2021-03-21 13:45:51*। ঘণ্টার মান 0-23 পদ্ধতিতে। 0 হলো রাত ১২টা (AM) এবং 23 হলো রাত ১১টা (PM)। | Current Date
`<sky-speed>` | জ্যোতিষ্ক গণনার গতি বাড়াতে বা কমাতে ব্যবহৃত সময়ের গুণক। | 1.0
`<sky-utc-offset>` | এই অবস্থানের UTC-অফসেট। দ্রাঘিমাংশের মানের বিপরীতে, ঋণাত্মক মান হলো [prime meridian](https://en.wikipedia.org/wiki/Prime_meridian)-এর পশ্চিমে। **মনে রাখবেন UTC সময় DST অনুসরণ করে না** | `round(longitude / 15)`

`<sky-date>`-তে আপনার নির্বাচিত স্থানের **স্থানীয় সময়** দিন, তারপর `<sky-utc-offset>`-এ সেই টাইমজোনের সাথে মেলান। উদাহরণস্বরূপ, নিউ ইয়র্ক সিটি UTC-4 (গ্রীষ্মকাল) বা UTC-5 (শীতকাল) — DST স্বয়ংক্রিয়ভাবে প্রয়োগ হয় না।

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <!-- আগের অবস্থান সেটিংস -->
    <sky-location>
      <sky-latitude>40.7</sky-latitude>
      <sky-longitude>-74.0</sky-longitude>
    </sky-location>

    <!-- এভাবে আপনি UTC অফসেট সেট করতে পারেন! -->
    <sky-time>
      <sky-utc-offset>-4</sky-utc-offset>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

লক্ষ্য করুন, সময়ের সেটিংসের সব সংশ্লিষ্ট child ট্যাগ ধারণকারী parent `<sky-time>` ট্যাগটি আপনাকে আবার যোগ করতে হবে।

তবে আপনি শুধু স্থানীয় মেশিনের সময়েই আটকে থাকতে হবে না। চলুন কিছু বেশি মজাদার করি, যেমন টাইম ট্র্যাভেল! শুনেছি Del Rio, Texas-এ [April 8th of 2024 at 1:27PM (13:27 24 hour time)](https://nationaleclipse.com/cities_total.html)-এ একটি দারুণ [solar eclipse](https://eclipse.gsfc.nasa.gov/SEgoogle/SEgoogle2001/SE2024Apr08Tgoogle.html) হবে। চলুন গিয়ে দেখি!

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

আপনি কি [Christmas Star](https://www.nasa.gov/feature/the-great-conjunction-of-jupiter-and-saturn) মিস করেছেন? না, না। ওটা নয়। ১২২৬ খ্রিস্টাব্দের সেটা। ভালো কথা, আমাদের হাতে এখন একটি টাইম মেশিন আছে, আর A-Starry-Sky এখন গ্রহও সমর্থন করে :D।

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <sky-date>1226-12-26 21:00:00</sky-date>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

এই টাইম ট্র্যাভেল মজার, তবে আপনি হয়তো সময়ের *গতি* বদলাতেও আগ্রহী হবেন। দিন-রাতের চক্র অনেক সময় বাস্তবের চেয়ে গেম জগতে দ্রুত চলে, অথবা আপনি আপনার আলোকসজ্জার জন্য একটি নির্দিষ্ট মুহূর্ত ধরে রাখতে সময় স্থায়ীভাবে থামাতে চাইতে পারেন। এটি করতে `<sky-speed>` ট্যাগ যোগ করুন।

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <!-- এখন প্রতি বাস্তব একদিনে আটটি জগতের দিন থাকবে। -->
      <sky-speed>8</sky-speed>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

অবশ্যই, যদি আপনি একটি স্থায়ী জগতে এটি করেন, তবে HTML তৈরির সময় দ্রুত-চলা সময়ের কথা মাথায় রাখবেন। তবে আপনার আকাশের জন্য ডায়নামিক HTML সেট করা আপনার ওপর নির্ভর করে।

## বায়ুমণ্ডলের সেটিংস পরিবর্তন

**Tag** | **Description** | **Default Value**
:--- | :--- | :---
`<sky-atmospheric-parameters>` | প্যারেন্ট ট্যাগ। বায়ুমণ্ডলের সেটিংস সংক্রান্ত সব চাইল্ড ট্যাগ ধারণ করে। | N/A
`<sky-camera-height>` | পৃথিবীর ওপরে ক্যামেরার উচ্চতা। | 0.0km
`<sky-mie-directional-g>` | Mie বিক্ষেপে কতটা আলো সামনের দিকে বিক্ষিপ্ত হয় তা বর্ণনা করে, যা বায়ুমণ্ডলের বড় কণার কারণে সূর্যের চারপাশে দেখা সাদাটে বলয়। Mie-directional G যত বেশি, বায়ুমণ্ডল তত ধুলোময় দেখায়। | 0.8
`<sky-sun-intensity>` | বায়ুমণ্ডলীয় শেডারে সূর্যের তীব্রতা। | 1367.0
`<sky-moon-intensity>` | বায়ুমণ্ডলীয় শেডারে চাঁদের তীব্রতা। | 29.0
`<sky-mie-beta>` | Mie বিক্ষেপের জন্য আলোর বিক্ষেপের রঙের নির্ভরশীলতা, যা মূলত সূর্যের কাছের 'glow'-র জন্য দায়ী। সব কম্পাঙ্কে বিক্ষেপ প্রায় সমান। | rgb(4.44E-3, 4.44E-3, 4.44E-3)
`<sky-rayleigh-beta>` | Rayleigh বিক্ষেপের জন্য আলোর বিক্ষেপের রঙের নির্ভরশীলতা, যা মূলত আকাশের নীল বিক্ষেপের জন্য দায়ী। লক্ষ্য করুন, ডিফল্টে নীল চ্যানেলে সবচেয়ে বেশি বিক্ষেপ হয়। | rgb(5.8e-3, 1.35e-2, 3.31e-2)
`<sky-ozone-beta>` | ওজোন স্তরের জন্য আলোর বিক্ষেপের রঙের নির্ভরশীলতা, যা সূর্যাস্তের আশেপাশের গাঢ় নীলের জন্য অত্যন্ত গুরুত্বপূর্ণ। | rgb(413.470734338, 413.470734338, 2.1112886E-13)
`<sky-atmosphere-height>` | যে উচ্চতার পর বায়ুমণ্ডল 'শেষ' হয়। | 80.0 km
`<sky-radius-of-earth>` | গ্রহ বা পৃথিবীর ব্যাসার্ধ। | 6366.7 km
`<sky-rayleigh-scale-height>` | Rayleigh বিক্ষেপের জন্য ক্ষয়ের স্কেল উচ্চতা, এক্সপোনেনশিয়াল ক্ষয় ধরে নিয়ে। Rayleigh বিক্ষেপ বায়ুমণ্ডলীয় গ্যাস থেকে আসে, তাই এর স্কেল উচ্চতা অনেক বড়। | 8.4
`<sky-mie-scale-height>` | Mie বিক্ষেপের জন্য ক্ষয়ের স্কেল উচ্চতা, এক্সপোনেনশিয়াল ক্ষয় ধরে নিয়ে। Mie বিক্ষেপ বড় কণা থেকে আসে, তাই এটি দ্রুত ক্ষয় হয়, এজন্য এর বৈশিষ্ট্যগত উচ্চতার স্কেলার ছোট। | 1.25
`<sky-ozone-percent-of-rayleigh>` | বর্তমানে আকাশে ওজোনের শতাংশ, যা সূর্যাস্তের সময় ওজোনের প্রতিফলন ঠিক করতে ব্যবহৃত হয়। | 6E-7
`<sky-moon-angular-diameter>` | আকাশে দৃশ্যমান চাঁদের কৌণিক ব্যাস।  | 3.15 degrees
`<sky-sun-angular-diameter>` | আকাশে দৃশ্যমান সূর্যের কৌণিক ব্যাস। | 3.38 degrees
`<sky-number-of-atmospheric-lut-ray-steps>` | বায়ুমণ্ডলীয় LUT-এর জন্য আলো সংগ্রহের সময় রে-ট্রেসার আকাশের প্রান্ত পর্যন্ত যতগুলো ধাপ নেয়। | 60 steps
`<sky-number-of-atmospheric-lut-gathering-steps>` | kth-ক্রম বিক্ষেপের জন্য রশ্মির প্রতিটি বিন্দুতে যতগুলো কৌণিক ধাপ নেওয়া হয়। | 32 steps
`<sky-number-of-scattering-orders>` | inscattering LUT-এ বেক করার জন্য উচ্চতর-ক্রমের (kth) বিক্ষেপ পাসের সংখ্যা। উচ্চ মান গুণমান বাড়ায়, তবে LUT বেক করার সময় বাড়ায়। | 4
`<sky-parameters-color-red>` | `<sky-rayleigh-beta>`, `<sky-mie-beta>` ও `<sky-ozone-beta>` ট্যাগে ব্যবহৃত লাল উপাদান। | N/A
`<sky-parameters-color-green>` | `<sky-rayleigh-beta>`, `<sky-mie-beta>` ও `<sky-ozone-beta>` ট্যাগে ব্যবহৃত সবুজ উপাদান। | N/A
`<sky-parameters-color-blue>` | `<sky-rayleigh-beta>`, `<sky-mie-beta>` ও `<sky-ozone-beta>` ট্যাগে ব্যবহৃত নীল উপাদান। | N/A

বায়ুমণ্ডল-সংক্রান্ত প্যারামিটারের API পুরো কোডবেসের সবচেয়ে বিস্তৃত API-গুলোর একটি। দক্ষ ডেভেলপাররা এই মানগুলো দিয়ে কাস্টম আকাশ তৈরি করতে পারেন, তবে বেশিরভাগ ব্যবহারকারী ডিফল্টে থাকাই ভালো মনে করবেন। এখানকার কিছু মান বিশেষভাবে কাজের এবং বুঝতেও সহজ।

সবচেয়ে সম্ভাব্য যে জিনিসটি আপনি বদলাতে চাইতে পারেন তা হলো সূর্য ও চাঁদের আকার। বাস্তবে সূর্যের কৌণিক ব্যাস 0.53 ডিগ্রি এবং চাঁদের 0.50 ডিগ্রি। এই মানগুলো সিমুলেটরে ব্যবহার করলে বাস্তবের আরও কাছাকাছি দেখায়, কিন্তু বেশিরভাগ সিমুলেশনে, বিশেষ করে VR নয় এমন মনিটরে, এগুলো অনেক ছোট মনে হয়। এগুলো বড় বা ছোট করতে শুধু সংশ্লিষ্ট ট্যাগের মান বদলান।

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

আপনি গ্রহের ওপর আপনার শুরুর উচ্চতাও বদলাতে চাইতে পারেন। এটি সহজেই `<sky-camera-height>` ট্যাগ দিয়ে সেট করা যায়, যদিও ক্যামেরা উঁচুতে বা নিচুতে সরালে আকাশ নিজে থেকেই আপনার উচ্চতার সাথে খাপ খাইয়ে নেবে। এটি দৃশ্যের প্রাথমিক উচ্চতা কিলোমিটারে সেট করে, সর্বোচ্চ *80km* এবং সর্বনিম্ন *0km*।

[High Altitude Example](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- চলুন আরও উপরে যাই। এখানে বাতাস পাতলা। -->
      <sky-camera-height>20.0</sky-camera-height>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

আপনি বায়ুমণ্ডলের গঠনও বদলাতে চাইতে পারেন। এই উপাদানটি আপনাকে আকাশকে আপনার পছন্দমতো দেখানোর বিভিন্ন ব্যবস্থায় প্রবেশাধিকার দেয়। ধরুন, আপনি আমাদের নিজস্ব মানের (5.8e-3, 1.35e-2, 3.31e-2) বদলে [The Mathematics of Rayleigh Scattering](https://www.alanzucconi.com/2017/10/10/atmospheric-scattering-3/)-এর Rayleigh মানগুলো পছন্দ করেন -> (5.19E-3, 1.21E-2, 2.96E-2), এবং 4.44E-3 -> 2E-3 বিটা চান, তবে কোডে সহজেই এগুলো বদলাতে পারবেন।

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

এটা তেমন উত্তেজক নয়, তাই না? ধরুন আমরা আরও একটু পাগলাটে কিছু চাই। চলুন [Physically Based Rendering of the Martian Atmosphere](https://elib.dlr.de/86477/1/Collienne_GI_VRAR_2013.pdf)-এর কাজ অনুসরণ করে মঙ্গলগ্রহে যাই! এখানে তারা Rayleigh ও Mie-র ব্যবহার অদলবদল করে, তাই তাদের বৈশিষ্ট্যগত উচ্চতাও অদলবদল করা উচিত। মঙ্গলের বেশিরভাগ বিক্ষেপ আসে বড় কণার Mie বিক্ষেপ থেকে, বায়ুমণ্ডল খুব পাতলা। ফলে আমরা প্রায় পুরোপুরি mie (rayleigh) নিষ্ক্রিয় করতে পারি এবং তাদের বৈশিষ্ট্যগত উচ্চতাও অদলবদল করতে পারি। গ্রহের ব্যাসার্ধও বদলানো উচিত, এবং রে-ট্রেসারের জন্য বায়ুমণ্ডলের উচ্চতাও ভালো মানে বদলানো যেতে পারে।

[Mars Example](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- লক্ষ্য করুন মঙ্গল লাল আলো বেশি বিক্ষেপ করে -->
      <sky-rayleigh-beta>
        <sky-parameters-color-red>50E-3</sky-parameters-color-red>
        <sky-parameters-color-green>34E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>14E-3</sky-parameters-color-blue>
      </sky-rayleigh-beta>
      <sky-rayleigh-scale-height>11.0</sky-rayleigh-scale-height>

      <!-- mie-তে কয়েকটি পরিবর্তনও সাহায্য করে -->
      <sky-mie-directional-g>0.9</sky-mie-directional-g>
      <sky-mie-beta>
        <sky-parameters-color-red>1.8E-3</sky-parameters-color-red>
        <sky-parameters-color-green>1.8E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>1.8E-3</sky-parameters-color-blue>
      </sky-mie-beta>
      <sky-mie-scale-height>2.0</sky-mie-scale-height>

      <!-- ওজোন নিষ্ক্রিয় করতে ভুলবেন না -->
      <sky-ozone-percent-of-rayleigh>0.0</sky-ozone-percent-of-rayleigh>

      <!-- ঠিক আছে, আমাদের ক্ষেত্রে, মঙ্গল... -->
      <sky-radius-of-earth>3389.5</sky-radius-of-earth>
      <sky-atmosphere-height>80.0</sky-atmosphere-height>

      <!-- সূর্য ছোট, আর চাঁদ আমরা পুরোপুরি বাদ দিতে পারি -->
      <sky-sun-angular-diameter>0.35</sky-sun-angular-diameter>
      <sky-moon-angular-diameter>0.0</sky-moon-angular-diameter>
      <sky-sun-intensity>590.0</sky-sun-intensity>
      <sky-moon-intensity>0.0</sky-moon-intensity>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

আপনি LUT রে-স্টেপের সংখ্যাও টিউন করতে পারেন, যদিও ডিফল্টগুলো ইতিমধ্যেই প্রায় সর্বোত্তম এবং পরিবর্তনগুলো খুব কমই চোখে পড়ে।

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- কর্মক্ষমতার জন্য কম, নির্ভুলতার জন্য বেশি (ডিফল্ট, 60 ও 32, বেশিরভাগ ক্ষেত্রে উপযুক্ত) -->
      <sky-number-of-atmospheric-lut-ray-steps>60</sky-number-of-atmospheric-lut-ray-steps>
      <sky-number-of-atmospheric-lut-gathering-steps>32</sky-number-of-atmospheric-lut-gathering-steps>
      <sky-number-of-scattering-orders>4</sky-number-of-scattering-orders>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

## আলোর ডিফল্ট মান পরিবর্তন

**Tag** | **Description** | **Default Value**
:--- | :--- | :---
`<sky-lighting>` | প্যারেন্ট ট্যাগ। দৃশ্যের আলো সংক্রান্ত সব চাইল্ড ট্যাগ ধারণ করে। | N/A
`<sky-sun-intensity>` | সূর্যের আলোর তীব্রতার গুণক, যা সূর্যের দিক-নির্দেশক আলোকে উজ্জ্বল বা ম্লান করতে ব্যবহার করা যায়। | 1.0
`<sky-moon-intensity>` | চাঁদের আলোর তীব্রতার গুণক, যা চাঁদের দিক-নির্দেশক আলোকে উজ্জ্বল বা ম্লান করতে ব্যবহার করা যায়। | 1.0
`<sky-ambient-intensity>` | পরিবেশের আলোর তীব্রতার গুণক, যা ambient আলোর সিস্টেমকে উজ্জ্বল বা ম্লান করতে ব্যবহার করা যায়। | 1.0
`<sky-minimum-ambient-lighting>` | সিস্টেমে ambient আলোর ন্যূনতম পরিমাণ। | 0.01
`<sky-maximum-ambient-lighting>` | সিস্টেমে ambient আলোর সর্বোচ্চ পরিমাণ। | INF
`<sky-atmospheric-perspective-type>` | *normal*, *advanced* বা *none* সেট করা যায়। দৃশ্যের fog-এর জন্য প্রয়োজন। *normal* মূল exponential fog মডেল ব্যবহার করে; *advanced* একটি Preetham-ভিত্তিক মডেল ব্যবহার করে, যা দিগন্তের রঙের বৈচিত্র্য ভালো করে, তবে GPU-র ওপর চাপ বাড়ায়। | normal
`<sky-atmospheric-perspective-density>` | শুধু *normal* fog-এর জন্য। exponential দৃশ্য-fog-এর density প্যারামিটার নিয়ন্ত্রণ করে। রঙ স্বয়ংক্রিয়ভাবে দৃশ্যের আলো থেকে সেট হয়। fog-এর ধরন *advanced* হলে উপেক্ষিত হয় | 0.007
`<sky-atmospheric-perspective-distance-multiplier>` | শুধু *advanced* fog-এর জন্য। advanced fog মডেলের দূরত্ব গুণ করে। | 2.0
`<sky-ground-color>` | প্যারেন্ট ট্যাগ। ভূপৃষ্ঠ থেকে প্রতিফলিত আলোর জন্য মাটির মূল রং বর্ণনা করতে `<sky-ground-color-{color-channel}>` ট্যাগগুলো ধারণ করে। | N/A
`<sky-ground-color-red>` | `<sky-ground-color>` ট্যাগের **লাল** রঙের চ্যানেল পরিবর্তন বর্ণনা করতে ব্যবহৃত। | 66
`<sky-ground-color-green>` | `<sky-ground-color>` ট্যাগের **সবুজ** রঙের চ্যানেল পরিবর্তন বর্ণনা করতে ব্যবহৃত। | 44
`<sky-ground-color-blue>` | `<sky-ground-color>` ট্যাগের **নীল** রঙের চ্যানেল পরিবর্তন বর্ণনা করতে ব্যবহৃত। | 2
`<sky-shadow-camera-resolution>` | ছায়া তৈরিতে ব্যবহৃত সরাসরি আলোর ক্যামেরার রেজোলিউশন, পিক্সেলে। বেশি মান কোডে বেশি খরচের বিনিময়ে উন্নত ছায়ার গুণমান দেয়। | 2048
`<sky-shadow-camera-size>` | ছায়া ফেলতে ব্যবহৃত ক্যামেরা-এলাকার আকার। বড় আকার দৃশ্যের বেশি অংশ ঢাকে, কিন্তু প্রতিটি পিক্সেল বড় এলাকায় ছড়িয়ে দেয় বলে aliasing সমস্যা বাড়ায়। | 32.0
`<sky-sun-bloom>` | প্যারেন্ট ট্যাগ, সূর্যের ব্লুম রেন্ডার পাসের সব বৈশিষ্ট্য ধারণ করে। | N/A
`<sky-moon-bloom>` | প্যারেন্ট ট্যাগ, চাঁদের ব্লুম রেন্ডার পাসের সব বৈশিষ্ট্য ধারণ করে। | N/A
`<sky-bloom-enabled>` | এই জ্যোতিষ্কে bloom চালু (true) বা বন্ধ (false) করে। | true
`<sky-bloom-exposure>` | bloom ফিল্টারের exposure প্যারামিটার বদলায় — ক্যামেরায় ফেরত আসা আলোর গুণক। | 1.0
`<sky-bloom-threshold>` | bloom ফিল্টারের threshold প্যারামিটার বদলায় — bloom সক্রিয় হওয়ার ন্যূনতম তীব্রতা। | {sun: 4.0, moon: 1.5}
`<sky-bloom-strength>` | bloom ফিল্টারের strength প্যারামিটার বদলায় — নির্বাচিত পিক্সেলের জন্য কতটা 'bloom' হবে। | {sun: 0.05, moon: 0.9}
`<sky-bloom-radius>` | bloom ফিল্টারের radius প্যারামিটার বদলায় — bloom ফিল্টার কতদূর ছড়াবে। | {sun: 0.0, moon: 1.4}

sky lighting ট্যাগগুলো দৃশ্যের সরাসরি ও পরোক্ষ আলোর বৈশিষ্ট্য নিয়ন্ত্রণে কাজে আসে। সংস্করণ 1.0.0-এ আকাশ ডিরেকশনাল লাইটের সংখ্যা 2 (সূর্য ও চাঁদ) থেকে কমিয়ে 1 করেছে (সবচেয়ে প্রভাবশালী একটি আলো)। ডিরেকশনাল লাইট সবসময় ব্যবহারকারীর ক্যামেরার ওপর কেন্দ্রীভূত থাকে এবং ক্যামেরার চারপাশে ছায়া তৈরি করে। যদিও ডিরেকশনাল লাইট বিভিন্ন ছায়ার ধরন সমর্থন করে, এই লাইব্রেরি এখানে তা নিয়ন্ত্রণ করে না। বরং ছায়ার ধরন `<a-scene>` ট্যাগে সেট করা হয়, যেমনটি [এখানে](https://aframe.io/docs/1.2.0/components/light.html#adding-real-time-shadows) বর্ণনা করা আছে। অর্থাৎ আপনি মানগুলো নিচের যেকোনোটিতে সেট করতে পারেন।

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

দুর্ভাগ্যবশত, লেখার সময় পর্যন্ত A-Frame এখনো variance shadow map সমর্থন করে না, যদিও এর জন্য একটি খোলা issue আছে। এছাড়া সূর্য ও চাঁদের আলোর জন্য আপনি যে ছায়ার ধরন বাছবেন, সেটিই দৃশ্যের অন্য সব আলোর ছায়ার ধরনও হবে, তাই ছায়া বাছার সময় এটি মাথায় রাখবেন।

আপনি শ্যাডো ক্যামেরার আকার ও রেজোলিউশন দিয়েও ছায়ার গুণমান নিয়ন্ত্রণ করতে পারেন। আকার বাড়ালে দৃশ্যের বেশি অংশ ঢাকে; রেজোলিউশন বাড়ালে ফল আরও ধারালো হয় — কিন্তু দুটিরই GPU খরচ আছে, তাই আপনার প্রয়োজন অনুযায়ী ভারসাম্য রাখুন। বড় পরিবেশ-মেশগুলোতে ছায়া বন্ধ করাও ভালো, কারণ এগুলো প্রায়ই frustum-এর বাইরে পড়ে এবং একটি কুৎসিত বর্গাকার ছায়ার প্রান্ত তৈরি করে।

```html
<a-scene shadow="type: pcfsoft">
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- ক্যামেরা থেকে আরও দূরে ছায়া ফেলতে আকার বাড়ান -->
      <sky-shadow-camera-size>120</sky-shadow-camera-size>
      <!-- বড় আকারেও ছায়া ধারালো রাখতে রেজোলিউশন বাড়ান -->
      <sky-shadow-camera-resolution>4096</sky-shadow-camera-resolution>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

দৃশ্যের ছায়া ঠিকঠাক হয়ে গেলে, আপনি সম্ভবত আপনার 'ভূমি'-র রঙও ঠিক করতে চাইবেন। A-Starry-Sky এখন একটি ত্রিগুণ গোলার্ধীয় (hemispherical) আলোকসজ্জা ব্যবস্থা সমর্থন করে, যা একটি আলাদা CPU থ্রেডে web worker-এর মাধ্যমে আকাশের রঙের convolution এবং একটি ground light scattering মডেলের ওপর ভিত্তি করে কাজ করে। তবে ভূমির ডিফল্ট রঙ বাদামি। আপনার হয়তো সবুজ মাঠ বা নীলাভ সমুদ্র আছে। ভূমির রঙ সেট করতে `<sky-ground-color>` ট্যাগ ও তার child রঙের চ্যানেল ট্যাগগুলো ব্যবহার করুন। ধরুন, আমরা সবুজ ঘাসের মাঠের জন্য ভূমিকে উজ্জ্বল সবুজ করতে চাই।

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

লক্ষ্য করুন, উপরের মানগুলো 0 থেকে 255-এর মধ্যে স্বাভাবিক করা। অর্থাৎ r, g, b-র 0, 0, 0 হলো কালো এবং 255, 255, 255 হলো সাদা। উপরের রঙটি একটু বেশি উজ্জ্বল হতে পারে, যার ফলে সামান্য আলোতেই ভূমি 'জ্বলজ্বল' করে। এই প্রভাব কমাতে আপনি রঙটি একটু ম্লান করতে পারেন।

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

তবে কোনো রঙের চ্যানেল 255 ছাড়ালে, দুর্ভাগ্যবশত এই মুহূর্তে 'রঙকে শক্তিশালী করার' বা ভূমিকে 'অন্ধকারে জ্বলার' কোনো উপায় নেই। তদুপরি, ভূমির রঙ সব বিন্দুতে একই ধ্রুবক, তাই আপনার দৃশ্যে যদি একাধিক রঙ থাকে, তবে সেগুলোর মাঝখানে থাকা একটি রঙ বেছে নেওয়াই ভালো।

ভূমির আলোকসজ্জার সমর্থনের পাশাপাশি এখন আপনি সরাসরি আলো ও পরিবেশের আলোর তীব্রতাও নিয়ন্ত্রণ করতে পারেন। সূর্য বা চাঁদের তীব্রতা বদলানো সহজ — শুধু ডিফল্ট মানের একটি গুণক দিন, যতটা উজ্জ্বল বা ম্লান চান জ্যোতিষ্কটিকে। একইভাবে ambient তীব্রতা বাড়িয়ে বা কমিয়ে দৃশ্যের পরিবেশের আলো বাড়ানো বা কমানো যায়।

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- সূর্যকে দ্বিগুণ উজ্জ্বল করা যাক -->
      <sky-sun-intensity>2.0</sky-sun-intensity>

      <!-- কিন্তু চাঁদকে অর্ধেক উজ্জ্বল করা যাক -->
      <sky-moon-intensity>0.5</sky-moon-intensity>

      <!-- কিন্তু পরিবেশের আলো দশগুণ করা যাক -->
      <sky-ambient-intensity>10.0</sky-ambient-intensity>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

আপনি হয়তো ambient আলোর জন্য একটি নিম্ন বা উচ্চ সীমাও নিয়ন্ত্রণ করতে চাইবেন, যাতে সবসময় নির্দিষ্ট পরিমাণ আলো থাকে, অথবা সর্বোচ্চ পরিমাণ আলো থাকে।

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- চলুন জিনিসগুলো একটু উজ্জ্বল করি -->
      <sky-minimum-ambient-lighting>0.5</sky-minimum-ambient-lighting>

      <!-- তবে খুব বেশি করবেন না। -->
      <sky-maximum-ambient-lighting>1.0</sky-maximum-ambient-lighting>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

কোনো সময় আপনি আকাশে সূর্য বা চাঁদের bloom প্রভাবের প্যারামিটার বদলাতে চাইতে পারেন। *a-starry-sky* THREE.JS-এর [Unreal Bloom Pass](https://threejs.org/examples/webgl_postprocessing_unreal_bloom.html) ব্যবহার করে। সব জ্যোতিষ্কের তীব্রতা আলাদাভাবে নিয়ন্ত্রণ করা হয় যথাক্রমে parent `<sky-sun-bloom>` ও `<sky-moon-bloom>` ট্যাগ দিয়ে। এদের child ট্যাগগুলো bloom-এর বৈশিষ্ট্য নিয়ন্ত্রণ করে।

চলুন কয়েকটি প্যারামিটার বদলে শুরু করি

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- সূর্যকে একটু ম্লান করা যাক -->
      <sky-sun-bloom>
        <sky-bloom-strength>0.1</sky-bloom-strength>
        <sky-bloom-radius>0.1</sky-bloom-radius>
      </sky-sun-bloom>

      <!-- তবে চাঁদের তীব্রতাও বাড়ানো যাক -->
      <sky-moon-bloom>
        <sky-bloom-strength>2.0</sky-bloom-strength>
        <sky-bloom-radius>1.0</sky-bloom-radius>
        <sky-bloom-threshold>0.0</sky-bloom-threshold>
      </sky-moon-bloom>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

তবে আমরা bloom পুরোপুরি বন্ধও করতে পারি, যা GPU-র চাপ একটু কমায়।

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

আলোকসজ্জার শেষ উপাদান, যা আপনি সম্ভবত বদলাতে চাইবেন, হলো atmospheric perspective-এর density। *a-starry-sky* আপনার প্রয়োজনের জন্য দুটি ভিন্ন fog মডেল দেয়।
কম ক্ষমতার সিস্টেমের জন্য এটি মৌলিক exponential atmospheric perspective সমর্থন করে, যা একটি web worker-এ পুরো আকাশ থেকে আলো সংগ্রহ করে এবং তারপর স্বাভাবিক exponential fog-এর মতো প্রয়োগ করে। exponential আলোর density প্যারামিটার নিয়ন্ত্রণ করতে `<sky-atmospheric-perspective-density>` ট্যাগ ব্যবহার করুন। ছোট দৃশ্যেও লক্ষণীয় atmospheric perspective দিতে প্রাথমিক মান বেশি রাখা হয়েছে, তাই ডিফল্ট *0.007* থেকে কমাতে চাইতে পারেন। এছাড়া `<sky-atmospheric-perspective-type>` ট্যাগে বর্তমান perspective-এর ধরন *normal* সেট করতেও ভুলবেন না।

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- যদিও ডিফল্ট 0.007, atmospheric perspective density খুব সংবেদনশীল, তাই শুধু ছোট পরিবর্তন দরকার। -->
      <sky-atmospheric-perspective-type>normal</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-density>0.003</sky-atmospheric-perspective-density>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

তবে উচ্চ-ক্ষমতার সিস্টেমের জন্য আপনি একটি Preetham-ভিত্তিক atmospheric শেডার সিমুলেট করতে পারেন, যা *normal* সেটিংয়ের স্থির রঙের বদলে দিগন্তের রঙে আরও বৈচিত্র্য দেয়। এই সমাধানটি *Three.js*-এর fog শেডারের সীমাবদ্ধতার কারণে আকাশের জন্য ব্যবহৃত Elek-ভিত্তিক আলোকসজ্জার সঙ্গে হুবহু মেলে না, তবে মূল atmospheric perspective-এর চেয়ে এটি স্পষ্ট উন্নতি। উন্নত আলোর মডেল চালু করতে `<sky-atmospheric-perspective-type>` ট্যাগে *advanced* মানটি লিখুন। `<sky-atmospheric-perspective-density>`-র মতোই, `<sky-atmospheric-perspective-distance-multiplier>` ব্যবহার করে *advanced* মডেলের দূরত্বও গুণ করা যায় — Preetham-ভিত্তিক মডেলের সব দূরত্ব আপনার দেওয়া পরিমাণ দিয়ে গুণ হয়। ছোট দৃশ্যেও লক্ষণীয় atmospheric perspective দিতে প্রাথমিক মান বেশি রাখা হয়েছে, তাই ডিফল্ট *2.0* থেকে কমাতে চাইতে পারেন।

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- যদিও ডিফল্ট 2.0, advanced মডেলের atmospheric distance multiplier চাইলে আরও নাটকীয়তা কমাতে 1.0 পর্যন্ত কমানো যায়। -->
      <sky-atmospheric-perspective-type>advanced</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-distance-multiplier>1.0</sky-atmospheric-perspective-distance-multiplier>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

সবশেষে, `<sky-atmospheric-perspective-type>` ট্যাগে মান *none* সেট করে আপনি সব atmospheric perspective বন্ধ করতে পারেন।

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Atmospheric perspective বন্ধ করুন -->
      <sky-atmospheric-perspective-type>none</sky-atmospheric-perspective-type>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

## আকাশের নিচের জগৎ আলোকিত করা

আকাশ শুধু আপনার দৃশ্যের ওপর ঝুলে থাকে না, এটি দৃশ্যকে আলোকিতও করে। মেঘ ভূমি ও সমুদ্রে ছায়া ফেলে, পরিবেশের আলো মেঘের রঙ নেয় (মেঘলা আকাশে ধূসর, পরিষ্কার আকাশের নীল নয়), এবং অরোরা অন্ধকার রাতকে সবুজ আভা দেয়। এসব কিছুই স্বয়ংক্রিয় এবং কোনো ট্যাগের প্রয়োজন নেই। মেঘের ছায়া দুই-ক্যাসকেডের একটি ম্যাপে বেক করা থাকে, যা three-এর লিট ম্যাটেরিয়ালগুলো (standard, physical, phong, lambert, toon) বিনা খরচে পড়ে। ফলে A-Frame প্রিমিটিভ ও লোড করা মডেলগুলোও কোনো সাহায্য ছাড়াই ছায়া পায়। কোনো ম্যাটেরিয়াল এটি বাদ দিতে চাইলে `material.userData.starryWorldLighting = false` সেট করতে পারে।

যেসব জিনিস নিজেরাই বিশ্ব আঁকে, যেমন **a-water** ও **a-faraway-land**, তাদের জন্য আকাশ `StarrySky.worldLighting` প্রকাশ করে: লাইভ uniform (রেফারেন্স দিয়ে ম্যাটেরিয়ালে বসানো যায়), একটি GLSL chunk, `THREE.ShaderChunk.starry_world_lighting_pars`, যেখানে প্রতিফলনের জন্য `starryCloudDominantShadow(worldPosition)` ও `starryCloudySkyRadiance(direction, clearSky)` আছে, এবং একটি `cloudSkyTint` রঙ, যা দিয়ে পরিষ্কার আকাশ-মডেল থেকে তৈরি যেকোনো কিছুকে গুণ করা যায়। প্রথম ছায়াগুলো বেক হলে ডকুমেন্টে একটি `starry-sky-world-lighting-ready` ইভেন্ট ফায়ার হয়। শেডো ম্যাপের খরচ ও বিস্তারিততা `<sky-cloud-shadow-resolution>` দিয়ে টিউন করা হয়।

## অরোরা বোরিয়ালিস চালু করা

*অরোরা চালু করলে আপনার আকাশে মাঝারি খরচ যোগ হয়। মেঘের মতোই, এটি প্রতি ফ্রেমে একবার আকাশের একটি ম্যাপে মার্চ করা হয়, যা আকাশ-গম্বুজ, চাঁদ এবং VR-এর দুই চোখ সবাই একসাথে ব্যবহার করে।*

**Tag** | **Description** | **Default Value**
:--- | :--- | :---
`<sky-aurora>` | প্যারেন্ট ট্যাগ। অরোরা চালু করতে আবশ্যক। অরোরা সংক্রান্ত সব চাইল্ড ট্যাগ ধারণ করে। | N/A
`<sky-aurora-activity>` | প্রদর্শনটি কতটা শক্তিশালী, গ্রহীয় Kp সূচক হিসেবে: শান্ত রাতের জন্য 0 থেকে প্রচণ্ড ঝড়ের জন্য 9, মাঝের যেকোনো মানও। শক্তিশালী ঝড় বেশি উজ্জ্বল (2-এর তুলনায় 9-এ প্রায় এগারো গুণ উজ্জ্বল), দ্রুত, বেশি ভাঁজযুক্ত এবং লালচে, পর্দার নিচের দিকে গোলাপি রঙের একটি ঝালর সহ। Kp 1-এর ওপরে প্রতি কয়েক মিনিটে substorm আসে: একটি আর্ক উজ্জ্বল হয়, দ্রুত ছুটে চলা রশ্মিতে ভেঙে যায় এবং মিটমিট করা স্পন্দিত ছোপে মিলিয়ে যায়। অরোরা অন্ধকার রাতে সবুজ আভা দিয়ে দৃশ্যকেও আলোকিত করে, এবং গোধূলিতে সূর্যালোকে উঠলে এর চূড়া বেগুনি হয়ে যায়। অরোরা সবসময় মাথার ওপর ঝোলে; পর্দাগুলো শুধু আপনার `<sky-location>`-এর জন্য চৌম্বক পূর্ব ও পশ্চিমে চলার মতো ঘোরানো হয়। এই মানটি প্রতি ফ্রেমে পড়া হয়, তাই আকাশ চলাকালীন এটি বদলানো যায়। | 5
`<sky-molecular-oxygen-color>` | সবুজ অরোরার রঙ ওভাররাইড করে, 100 থেকে 200 কিলোমিটার উপরে পারমাণবিক অক্সিজেন থেকে আসা 557.7nm আলো (ট্যাগটি তার পুরনো নামই রেখেছে)। তিনটি child রঙের ট্যাগ *sky-aurora-color-red*, *sky-aurora-color-green* ও *sky-aurora-color-blue* ব্যবহার করে। প্রকৃত emission line-এর রঙের জন্য এটি বাদ দিন। | 557.7nm বর্ণালিরেখা
`<sky-molecular-oxygen-intensity>` | সবুজ অরোরাকে স্কেল করে। ডিফল্ট হলো প্রকৃত উজ্জ্বলতা; 4.0 এটি দ্বিগুণ করে এবং 0.0 এটি বন্ধ করে। | 2.0
`<sky-atomic-oxygen-color>` | লাল অরোরার রঙ ওভাররাইড করে, 200 থেকে 400 কিলোমিটার উপরে পারমাণবিক অক্সিজেন থেকে আসা 630nm আলো, যা সবুজের ওপরে দেখা যায় এবং বড় ঝড়ে প্রাধান্য পায়। একই তিনটি child রঙের ট্যাগ ব্যবহার করে। | 630nm বর্ণালিরেখা
`<sky-atomic-oxygen-intensity>` | লাল অরোরাকে তার প্রকৃত উজ্জ্বলতার বিপরীতে স্কেল করে। | 0.3
`<sky-nitrogen-color>` | পর্দার নিচের দিকের magenta ঝালরের রঙ ওভাররাইড করে, 100 কিলোমিটারের নিচে নাইট্রোজেন থেকে আসা আলো, যা শক্তিশালী প্রদর্শনে দেখা যায়। একই child রঙের ট্যাগ ব্যবহার করে। | নাইট্রোজেন ব্যান্ড
`<sky-nitrogen-intensity>` | নাইট্রোজেনের ঝালরকে তার প্রকৃত উজ্জ্বলতার বিপরীতে স্কেল করে। | 4.0
`<sky-aurora-raymarch-steps>` | অরোরার ভেতর দিয়ে রে মার্চার কতগুলো ধাপ নেবে তা নিয়ন্ত্রণ করে। প্রতিটি ধাপ সস্তা, এবং বেশি ধাপ দিলে দিগন্তের কাছে পর্দার নিচের প্রান্ত আরও ধারালো হয়। | 32 (steps)
`<sky-aurora-color-red>` | `<sky-nitrogen-color>`, `<sky-molecular-oxygen-color>` ও `<sky-atomic-oxygen-color>` ট্যাগের **লাল** রঙের চ্যানেল পরিবর্তন বর্ণনা করতে ব্যবহৃত, 0 থেকে 255। | N/A
`<sky-aurora-color-green>` | একই ট্যাগগুলোর **সবুজ** রঙের চ্যানেল পরিবর্তন বর্ণনা করতে ব্যবহৃত, 0 থেকে 255। | N/A
`<sky-aurora-color-blue>` | একই ট্যাগগুলোর **নীল** রঙের চ্যানেল পরিবর্তন বর্ণনা করতে ব্যবহৃত, 0 থেকে 255। | N/A
`<sky-nitrogen-cutoff>`, `<sky-molecular-oxygen-cutoff>`, `<sky-atomic-oxygen-cutoff>`, `<sky-aurora-cutoff-distance>` | আর ব্যবহৃত হয় না। এগুলো পুরনো অরোরাকে টিউন করত এবং গ্রহণযোগ্য, তবে উপেক্ষিত হয়। | N/A

অরোরা প্রকৃতির সবচেয়ে সুন্দর পটভূমির কিছু তৈরি করে। সূর্য থেকে আসা আধানযুক্ত কণা, পৃথিবীর চৌম্বকক্ষেত্র দ্বারা প্রতিটি চৌম্বক মেরুর চারপাশে একটি বলয়ে পরিচালিত হয়ে, উপরের বায়ুমণ্ডলে আঘাত করে এবং তাকে জ্বলজ্বল করায়। এই আলো চৌম্বক রেখা বরাবর কয়েক কিলোমিটার পুরু এবং হাজার হাজার কিলোমিটার লম্বা পর্দায় ঝোলে, যার নিচের প্রান্ত ধারালো, যেখানে কণাগুলো থেমে যায়।

অরোরা ডিফল্টে চালু থাকে না। *অরোরা চালু করতে আপনাকে অবশ্যই `<sky-aurora>` ট্যাগ যোগ করতে হবে।*

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-aurora>
      <!-- একটি শক্তিশালী ঝড় -->
      <sky-aurora-activity>7</sky-aurora-activity>
    </sky-aurora>
  </a-starry-sky>
</a-scene>
```

রঙগুলো এখনও বদলানো যায়, বাস্তব হোক বা না হোক। একটি ঠান্ডা নীল অরোরা, যার কোনো লাল চূড়া ও কোনো ঝালর নেই, পেতে নিচেরটি চেষ্টা করুন।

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

## হ্যালো, সানডগ ও আর্ক চালু করা

যখন পাতলা, উঁচু বরফ-মেঘ (cirrostratus) আকাশ ঢেকে দেয়, তখন সূর্য ও চাঁদের চারপাশে বলয়, উজ্জ্বল বিন্দু ও আর্ক তৈরি হয়। এটি ষড়ভুজাকার বরফের স্ফটিক দ্বারা ঘুরিয়ে দেওয়া সূর্যালোক, এবং A-Starry-Sky এটি বাস্তব আলোকবিজ্ঞান থেকে আঁকে: `src/python/halo-baker/` হাজার হাজার স্ফটিকের মধ্য দিয়ে আলোর রে-ট্রেস করে, বরফের বিচ্ছুরণসহ, এবং ফলাফল `assets/halos/halo-atlas.webp`-এ প্যাক করে।

*Halos সস্তা। এগুলো যতগুলো আর্ক আঁকুক না কেন, এর জন্য একটি অতিরিক্ত টেক্সচার ইউনিট লাগে, এবং আকাশ-গম্বুজের প্রতি পিক্সেলে একটি লুকআপ লাগে।*

**Tag** | **Description** | **Default Value**
:--- | :--- | :---
`<sky-halos>` | প্যারেন্ট ট্যাগ। হ্যালো চালু করতে আবশ্যক। হ্যালো সংক্রান্ত সব চাইল্ড ট্যাগ ধারণ করে। | N/A
`<sky-halo-temperature>` | °C-এ তাপমাত্রা, যেখানে বরফ জন্মেছিল। এটি ঠিক করে কোন ধরনের স্ফটিক গড়ে উঠেছে, এবং তাই কোন halos আছে: প্লেট (sundogs, parhelic circle, circumzenithal arc) হিমাঙ্কের ঠিক নিচে এবং প্রায় −15 °C-এ গড়ে; কলাম (tangent arcs) প্রায় −4 থেকে −10 °C-এ; আর কলাম আবার, সঙ্গে কিছু মোটা প্লেট, প্রায় −22 °C-এর নিচে, যেখানে cirrus থাকে। আনুমানিক, এবং আপনার অন্বেষণের জন্য রেখে দেওয়া হয়েছে: প্রকৃত উত্তর বাতাস কতটা স্যাচুরেটেড তার ওপরও নির্ভর করে। এটি ছাড়া, এবং কোনো display বা স্ফটিক ট্যাগ ছাড়া, শুধু বলয়গুলো দেখায়। এই মানটি প্রতি ফ্রেমে পড়া হয়। | Not set
`<sky-halo-turbulence>` | বাতাস কতটা প্রক্ষুব্ধ, 0 থেকে 1। প্লেট ও কলাম শুধু শান্ত বাতাসে সারিবদ্ধ থাকে। প্রক্ষুব্ধতায় তারা গড়িয়ে যায়, এবং শুধু বলয়গুলো টিকে থাকে, কারণ সেগুলোর সারিবদ্ধতা লাগে না। এই মানটি প্রতি ফ্রেমে পড়া হয়। | 0
`<sky-halo-crystal-size>` | মাইক্রোমিটারে স্ফটিকের ব্যাস। ছোট স্ফটিক আলো ঝাপসা করে এবং সারিবদ্ধ থাকার জন্য খুব হালকা: প্রায় 25 µm-এর নিচে সব halos ম্লান হয়ে যায়, এবং sundogs ও arcs-এর জন্য বলয়ের চেয়ে বড় স্ফটিক লাগে (পূর্ণ শক্তির জন্য প্রায় 45 µm ও তার বেশি)। এই মানটি প্রতি ফ্রেমে পড়া হয়। | 50 (µm)
`<sky-halo-display>` | কোন halos দেখাবে, কারণ বাস্তব আকাশে সব halos একসাথে খুব কমই দেখা যায়: `ring` দেখায় 22° halo ও একটি ম্লান 46° halo; `sundogs` দেখায় sundogs, parhelic circle এবং circumzenithal arc একটি ম্লান বলয়ের ওপর; `arcs` দেখায় tangent arcs এবং circumscribed halo একটি ম্লান বলয়ের ওপর; বা `mixed` দেখায় সবগুলো একসাথে। এটি `<sky-halo-temperature>` যে মিশ্রণ বের করে তা ওভাররাইড করে, এবং নিচের তিনটি স্ফটিক ট্যাগ তাদের অংশ ওভাররাইড করে। | নির্ধারিত নয় (তাপমাত্রা দেওয়া না থাকলে শুধু বলয়)
`<sky-halo-ice-cloud>` | কতটা পাতলা, উঁচু বরফ-মেঘ আছে, 0 থেকে 1। Halos হলো বরফ দ্বারা ঘুরানো সূর্যালোক, তাই এটি তাদের প্রতিটিকে স্কেল করে, এবং 0 হলো কোনোটিই না এমন আকাশ। এই মানটি আকাশ চলাকালীন বদলানো যায়: সামনের ঝড়ের কাছে এলে এটি ধীরে বাড়ান, যা ক্লাসিক halo পূর্বাভাস। | 0.6
`<sky-halo-intensity>` | সব halos স্কেল করে, সূর্য ও চাঁদ দুটিরই। | 1.0
`<sky-halo-random-crystals>` | বরফের কতটা এলোমেলো দিকে গড়িয়ে যায়। এটি **22° halo** তৈরি করে, যার ভেতরের প্রান্ত ধারালো ও লালচে, এবং ম্লান **46° halo**। | 1.0 (`<sky-halo-display>` থেকে)
`<sky-halo-plate-crystals>` | বরফের কতটা মুখ নিচু করে পড়া সমতল প্লেট। এগুলো সূর্যের দুই পাশে **sundogs**, সূর্যের উচ্চতায় আকাশজুড়ে যাওয়া সাদা **parhelic circle**, এবং **circumzenithal arc** তৈরি করে — নিচু সূর্যের ওপরে ঝুলে থাকা একটি রংধনুর হাসি। | 0.0 (`<sky-halo-display>` থেকে)
`<sky-halo-column-crystals>` | বরফের কতটা পাশে শোয়া কলাম। এগুলো **উপরের ও নিচের tangent arcs** তৈরি করে, যা সূর্য 30°-এর উপরে থাকলে **circumscribed halo**-তে পরিণত হয়। | 0.0 (`<sky-halo-display>` থেকে)
`<sky-halo-sun-intensity>` | শুধু সূর্যের halos স্কেল করে, `<sky-halo-intensity>`-এর ওপর। সূর্যের halos ও চাঁদের halos আলাদাভাবে সেট হয়, এবং যেকোনোটি বন্ধ (0) বা বাড়ানো যায়। | 1.0
`<sky-halo-moon-intensity>` | শুধু চাঁদের halos স্কেল করে, `<sky-halo-intensity>`-এর ওপর। এগুলো প্রায় বর্ণহীন, মানুষের চোখেও তাই; এগুলো আলো নেয় চাঁদ থেকে, তাই চাঁদের দশার সাথে ওঠানামা করে এবং চন্দ্রগ্রহণে মিলিয়ে যায়। বাস্তবে চাঁদের halos দেখা সহজ: একই বরফ সূর্যালোককে যেমন ঘোরায়, তেমনি চাঁদের আলোকেও ঘোরায়, তবে অন্ধকার আকাশের বিপরীতে, অন্ধকারে অভ্যস্ত চোখে, পাশে কোনো চাকচিক্য ছাড়া। তাই একটি রাত দুপুরের সূর্য আলো দিতে না পারা মেঘের নিচেও একটি স্পষ্ট চন্দ্র-halo দেখাতে পারে, এবং এটি 1-এর ওপরে বাড়ানো বাস্তবসম্মত। | 0.3
`<sky-halo-moon-display>` | `<sky-halo-display>`-এর মতোই পছন্দ, শুধু চাঁদের জন্য। এটি ছাড়া চাঁদ সূর্য যা দেখায় তাই দেখায়, স্ফটিক ট্যাগসহ। | `<sky-halo-display>`-এর মতোই

Halos-এর জন্য জ্যোতিষ্কটিকে বরফ আলোকিত করতে হয়, তাই সূর্য বা চাঁদ দিগন্তের নিচে নামলে এগুলো ম্লান হয়ে যায়, এবং নিচু সূর্য এগুলোকে লাল করে। Sundogs ও arcs নির্ভর করে সূর্য কতটা উঁচুতে তার ওপর: একটি sundog দিগন্তের সূর্য থেকে 22° দূরে থাকে এবং সূর্য ওঠার সাথে বাইরের দিকে সরে যায়, 60°-এর উপরে চলে না যাওয়া পর্যন্ত ম্লান হতে থাকে। এটি আগে থেকেই বেক করা আছে, তাই এটি পেতে আপনাকে কিছু করতে হয় না।

halo-র সামনের মেঘ একে লুকিয়ে ফেলে, ঠিক বাস্তব আকাশের মতো, তাই `<sky-clouds>`-এর সাথে কম কভারেজ এবং stratus বা cumulus ধরনে halos ভালো কাজ করে।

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

অ্যাটলাস সরাতে `<sky-halo-atlas>` ব্যবহার করুন কোনো asset ডিরেক্টরিতে, অথবা *halo-path* অ্যাট্রিবিউট (নিচে দেখুন)। এটি আবার বেক করতে, আরও স্যাম্পল বা ভিন্ন স্ফটিকের জন্য, `src/python/halo-baker/run.sh` চালান। সেখানে একটি README আছে, এবং `./run.sh --selftest` যাচাই করে যে halos অপটিক্স যেখানে থাকার কথা বলে সেখানেই আছে।

## মেঘ চালু করা

*সতর্কতা: মেঘ চালু করলে আপনার আকাশে প্রকৃত খরচ যোগ হয়: এগুলো ভলিউমেট্রিক এবং রে মার্চ করা হয়। এগুলো প্রতি ফ্রেমে একবার মার্চ করা হয়, একবারে অর্ধেক টেক্সেল, চেকারবোর্ড পদ্ধতিতে, অর্ধেক রেজোলিউশনের আকাশের একটি ম্যাপে, এবং temporal anti-aliasing দিয়ে সময়ের সাথে ধারালো করা হয়, তাই আকাশ-গম্বুজ, সূর্য, চাঁদ এবং VR-এর দুই চোখ সবাই একটিমাত্র মার্চ ভাগ করে নেয়।*

**Tag** | **Description** | **Default Value**
:--- | :--- | :---
`<sky-clouds>` | প্যারেন্ট ট্যাগ। মেঘ চালু করতে আবশ্যক। আকাশের মেঘ সংক্রান্ত সব চাইল্ড ট্যাগ ধারণ করে। | N/A
`<sky-cloud-coverage>` | সোজা উপরের দিকে তাকালে আকাশের যে অংশ মেঘে ঢাকা থাকে তার ভগ্নাংশ। | 70 (percent)
`<sky-cloud-type>` | মেঘের ধরন, 0 থেকে 1: 0 stratus, 0.25 stratocumulus, 0.5 cumulus, 0.75 cumulus congestus, 1 cumulonimbus। এর মাঝের মানগুলো পাশের ধরনগুলোকে মিশিয়ে দেয়, এবং ধরনটি আকাশজুড়ে একটু একটু সরে যায়। | 0.5
`<sky-cloud-start-height>` | মিটারে condensation level: যেখানে cumulus-এর ভিত্তি থাকে। অন্য মেঘের ধরনগুলো এর সাপেক্ষে নিজেদের ভিত্তি ও উচ্চতা ঠিক করে (stratus নিচে গড়ে, cumulonimbus প্রায় 11km পর্যন্ত ওঠে)। | 1000 (meters)
`<sky-cloud-end-height>` | মিটারে উচ্চতা, যার ওপরে কোনো মেঘ গড়ে ওঠে না। | 12000 (meters)
`<sky-cloud-fade-out-start-percent>` | মেঘের ধরনের উচ্চতার এই *শতাংশে* মেঘের ঘনত্ব শূন্যের দিকে *ম্লান* হতে শুরু করে। | 90 (percent)
`<sky-cloud-fade-in-end-percent>` | মেঘের ভিত্তি কতটা নরম: মেঘের ধরনের উচ্চতার এই *শতাংশের* এক-চতুর্থাংশ জুড়ে ঘনত্ব ক্রমশ বাড়ে। | 10 (percent)
`<sky-cloud-velocity-x>` | মেঘের বেগের x-উপাদান। মেঘ আপনার অবস্থানের সাথে চলে, কিন্তু এটি তাদের নিজে থেকেও মাথার ওপর দিয়ে সরিয়ে নিয়ে যাবে। | 40
`<sky-cloud-velocity-y>` | মেঘের বেগের y-উপাদান (আসলে z)। মেঘ আপনার অবস্থানের সাথে চলে, কিন্তু এটি তাদের নিজে থেকেও মাথার ওপর দিয়ে সরিয়ে নিয়ে যাবে। | 40
`<sky-cloud-start-seed>` | বর্তমান মেঘের noise মাথার ওপর সেট করতে ব্যবহৃত র‍্যান্ডম seed। সেট না করলে এটি বর্তমান date-time timestamp-এর একটি রূপভেদে ডিফল্ট হয়। | *Date.now() % (86400 * 365)*.
`<sky-cloud-raymarch-steps>` | 1.5km cumulus জুড়ে কতগুলো ray-march ধাপ নেওয়া হয়। ধাপ দূরত্বের সাথে বাড়ে, তাই দূরের মেঘের খরচ কম। | 32 (steps)
`<sky-cloud-cutoff-distance>` | মিটারে দূরত্ব, যার পর মেঘ ম্লান হয়ে গেছে। মেঘ পৃথিবীর বক্রতা অনুসরণ করে দিগন্ত পর্যন্ত যায় এবং একটি দেয়ালে থামার বদলে এই দূরত্বের শেষ 40%-এ পাতলা হয়ে যায়। | 160000 (meters)
`<sky-mid-cloud-coverage>` | প্রথম স্তরের উপরে দ্বিতীয়, মাঝারি স্তরের ডেকের দ্বারা আকাশের যে ভগ্নাংশ ঢাকা থাকে। 0 এটি বন্ধ করে। | 0 (percent)
`<sky-mid-cloud-type>` | মাঝারি স্তরের মেঘের ধরন, 0 থেকে 1: 0 altocumulus, বাতাসের দিক বরাবর সারি ও ভেলায় জড়ো হওয়া ছোট কোষ; 1 altostratus, একটি নরম ধূসর চাদর, যার ভেতর দিয়ে সূর্য যেন মাটির কাঁচের মধ্য দিয়ে আসে। এর মাঝের মানগুলো দুটিকে মিশিয়ে দেয়। | 0
`<sky-mid-cloud-height>` | মিটারে মাঝারি স্তরের ডেকের ভিত্তি। মাঝারি স্তরের মেঘ 2 থেকে 7km উঁচুতে থাকে। | 4000 (meters)
`<sky-cloud-resolution>` | মেঘ যে রেজোলিউশনে মার্চ করা হয় তার গুণক, 0.5 থেকে 3। বেশি হলে ধারালো ও স্থিতিশীল হয়, কিন্তু খরচ বেশি: মার্চের সময় এর বর্গের সাথে বাড়ে, তাই 1.5 হলো 1-এর প্রায় দ্বিগুণ খরচ। | 1
`<sky-cloud-shadow-resolution>` | মেঘের ছায়া যে ম্যাপে বেক হয়ে ভূমিতে পড়ে তার রেজোলিউশনের গুণক, 0.25 থেকে 2.5 (একটি 8 km ও একটি 90 km cascade; 1 মানে প্রতি পাশে 768 টেক্সেল)। বেক খরচ এর বর্গের সাথে বাড়ে। এটি প্রতি ফ্রেমে কয়েক সারি করে বেক হয়, সূর্য বা চাঁদ দ্রুত নড়লে (দ্রুত `<sky-speed>`) আরও বেশি, তাই উচ্চ আকাশ-গতিতে এটি কমানোর নব। | 1

মেঘ এখনও আকাশের সবচেয়ে ভারী অংশ। যদি ফ্রেম রেট সমস্যা হয়, `<sky-cloud-raymarch-steps>`, `<sky-cloud-cutoff-distance>` বা `<sky-cloud-resolution>` কমান (অথবা দ্রুত `<sky-speed>` থাকলে `<sky-cloud-shadow-resolution>`); যদি GPU-র হাতে বাড়তি ক্ষমতা থাকে, `<sky-cloud-resolution>` বাড়ালে মেঘ ধারালো হয় এবং প্রান্ত স্থির হয়।

একই সময়ে, মেঘ অবিশ্বাস্যভাবে দারুণ, এবং প্রথম থেকেই আমি A-Starry-Sky-তে মেঘ যোগ করতে চেয়েছি। সামনের মেঘ অস্বচ্ছ হলে রশ্মি মার্চ থামে, তাই মেঘলা আকাশ ছড়ানো আকাশের চেয়ে সস্তা। মাঝারি স্তরের ডেক বিলে আরও যোগ করে: altocumulus-এর খরচ কম, আর altostratus-এর পূর্ণ মেঘলা আকাশ প্রায় এক-তৃতীয়াংশ বেশি। অবশ্যই, যদি আপনার মেঘ না থাকে, তবে সেগুলো পুরোপুরি বন্ধ করাই সেরা।

মেঘ চালু করতে আপনাকে `<a-starry-sky>`-তে parent ট্যাগ `<sky-clouds>` যোগ করতে হবে। মেঘ যোগ করার পর আপনি সম্ভবত সবচেয়ে বেশি যা বদলাতে চাইবেন তা হলো মেঘের কভারেজ, `<sky-cloud-coverage>` ট্যাগ দিয়ে, যা মোটামুটি আকাশের কতটুকু মেঘে ঢাকা তার সাথে সম্পর্কিত। আপনি হয়তো তারা আকাশ জুড়ে যে গতিতে ছোটে তাও নিয়ন্ত্রণ করতে চাইবেন।

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- দৃশ্যমান মেঘের পরিমাণ কমান -->
      <sky-cloud-coverage>25.0</sky-cloud-coverage>

      <!-- x দিকে মেঘের বেগ -->
      <sky-cloud-velocity-x>22.0</sky-cloud-velocity-x>

      <!-- y দিকে মেঘের বেগ -->
      <sky-cloud-velocity-y>-150.0</sky-cloud-velocity-y>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

আপনি হয়তো মেঘের কিছু দৃশ্যমান বৈশিষ্ট্যও নিয়ন্ত্রণ করতে চাইবেন, যেমন মেঘের ধরন বা তারা কত উঁচুতে গড়তে শুরু করে। প্রতিটি ধরন নিজের ভিত্তি ও গভীরতা সেট করে `<sky-cloud-start-height>`-এর সাপেক্ষে, যা condensation level: stratus নিচে গড়ে, এবং cumulonimbus `<sky-cloud-end-height>`-এর দিকে উঠে যায়। মেঘ সূর্য/চাঁদ জ্যোতিষ্ক ও আকাশ-গম্বুজের পৃষ্ঠেও আঁকা হয়, কিন্তু এগুলো fog রেন্ডারারের অংশ নয়, তাই দুর্ভাগ্যবশত আপনার কখনো মেঘে ঢাকা পাহাড় বা fog থাকবে না...

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- উঁচু-ওঠা cumulus congestus -->
      <sky-cloud-type>0.75</sky-cloud-type>

      <!-- মেঘ সত্যিই খুব-খুব-খুব নিচু -->
      <sky-cloud-start-height>500.0</sky-cloud-start-height>

      <!-- ধারালো, সমতল মেঘের ভিত্তি: ঘনত্ব মেঘের উচ্চতার এই শতাংশের এক-চতুর্থাংশ জুড়ে ক্রমশ বাড়ে। -->
      <sky-cloud-fade-in-end-percent>4.0</sky-cloud-fade-in-end-percent>

      <!-- নরম চূড়া: ঘনত্ব মেঘের উচ্চতার এই শতাংশে ম্লান হতে শুরু করে। -->
      <sky-cloud-fade-out-start-percent>80.0</sky-cloud-fade-out-start-percent>

      <!-- মেঘের শুরুর 'seed' লক করে, যা সাধারণত বর্তমান date-time-এর ওপর ভিত্তি করে। এটি করলে আপনার আকাশ প্রতিবার শুরুতে একই রকম দেখায়, শিল্পগত নিয়ন্ত্রণের জন্য। -->
      <sky-cloud-start-seed>400</sky-cloud-start-seed>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

বাস্তব আকাশ প্রায়ই স্তরে স্তরে থাকে, তাই মাঝারি স্তরের মেঘের একটি দ্বিতীয় ডেক প্রথমটির উপরে বসতে পারে, 2 থেকে 7km উঁচুতে। কিছু কভারেজ না দেওয়া পর্যন্ত এটি বন্ধ থাকে। Altocumulus নিচের মেঘের ওপর নরম ছায়া ফেলে, যা যত দূরে পড়ে তত ঝাপসা হয়, এবং সূর্যাস্তের পর কয়েক মিনিট বেশি আলোকিত থাকে, ম্লান হতে থাকা cumulus-এর ওপর গোলাপিভাবে জ্বলে।

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- ফেয়ার-ওয়েদার cumulus... -->
      <sky-cloud-coverage>30.0</sky-cloud-coverage>
      <sky-cloud-type>0.5</sky-cloud-type>

      <!-- ...altocumulus-এর একটি ম্যাকেরেল আকাশের নিচে, 4km উঁচুতে। আগত ঝড়ের ধূসর চাদরের জন্য ধরনটি 1-এর দিকে বাড়ান। -->
      <sky-mid-cloud-coverage>50.0</sky-mid-cloud-coverage>
      <sky-mid-cloud-type>0.0</sky-mid-cloud-type>
      <sky-mid-cloud-height>4000.0</sky-mid-cloud-height>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

এর বাইরে, এই ট্যাগের সাথে যুক্ত বেশিরভাগ কোড রে মার্চিং ব্যবস্থা নিয়ন্ত্রণ করে, যা দুর্ভাগ্যবশত বেশ কড়া, এবং অরোরা বোরিয়ালিস শেডারের মতো একই সাধারণ উদ্দেশ্য পূরণ করে।

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- কী ভয়ংকর GPU আপনার আছে?! -->
      <!-- <sky-cloud-raymarch-steps>128</sky-cloud-raymarch-steps> -->
      <!-- ওহ, হ্যাঁ, আমারও... যদিও এখন একটু ঝাঁকুনি হচ্ছে... -->
      <sky-cloud-raymarch-steps>32</sky-cloud-raymarch-steps>

      <!-- এই দূরত্ব কমালে তাতে অন্তত একটু সাহায্য হবে -->
      <sky-cloud-cutoff-distance>10000</sky-cloud-cutoff-distance>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

## আকাশগঙ্গা সমন্বয় করা

অরোরা ও মেঘের বিপরীতে, Milky Way **ডিফল্টে চালু** থাকে — গ্যালাকটিক ব্যান্ড ছাড়া একটি রাতের আকাশ অস্বাভাবিক — তাই ব্যান্ডটি টিউন করতে বা বন্ধ করতে চাইলেই শুধু `<sky-milky-way>` ট্যাগ দরকার।

**Tag** | **Description** | **Default Value**
:--- | :--- | :---
`<sky-milky-way>` | প্যারেন্ট ট্যাগ। আকাশগঙ্গা সংক্রান্ত সব চাইল্ড ট্যাগ ধারণ করে। আবশ্যক নয়, কারণ আকাশগঙ্গা ডিফল্টভাবেই চালু থাকে। | N/A
`<sky-milky-way-enabled>` | গ্যালাকটিক ব্যান্ড আদৌ আঁকবে কি না। বন্ধ করতে *false* সেট করুন, যা দুটি Milky Way টেক্সচার ডাউনলোড এড়ায় এবং ব্যান্ডটিকে আকাশ শেডার থেকে বাদ দেয়, তাই এতে কোনো খরচ হয় না। | true
`<sky-milky-way-intensity>` | ব্যান্ডের উজ্জ্বলতার গুণক। Milky Way একই magnitude অনুপাতের মাধ্যমে তারার মতোই প্রকাশ পায়, তাই এটি তাদের সাথে স্বাভাবিকভাবে উজ্জ্বল ও ফিকে হয়; এটি সেই অনুপাতের ওপর রুচি অনুযায়ী অতিরিক্ত নিয়ন্ত্রণ। | 0.7

ব্যান্ডটি galactic স্থানাঙ্কে দুটি equirectangular টেক্সচার থেকে আঁকা হয়: অমীমাংসিত গ্যালাকটিক তারার আলোর একটি emission ম্যাপ, এবং গ্রেট রিফট কেটে দেওয়া আন্তঃনাক্ষত্রিক ধুলোর একটি absorption ম্যাপ। ধুলো প্রতিটি চ্যানেলে আদর্শ আন্তঃনাক্ষত্রিক extinction curve ব্যবহার করে প্রয়োগ হয়, তাই লেনগুলো শুধু অন্ধকার হয় না — বাস্তব ধুলোর লেনের মতোই এগুলো উষ্ণ হয়। দুটি টেক্সচারই `src/python/milky-way-mapper/` থেকে আবার তৈরি করা যায়।

ব্যান্ডটি সম্পূর্ণ বন্ধ করতে:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-enabled>false</sky-milky-way-enabled>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

অথবা, একটি আলোদূষিত-দেখতে আকাশে গাঢ়, আরও ধোঁয়াটে ব্যান্ডের জন্য:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-intensity>0.4</sky-milky-way-intensity>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

## অ্যাসেট ডিরেক্টরি নির্ধারণ

**Tag** | **Description**
:--- | :---
`<sky-assets-dir>` | প্যারেন্ট ট্যাগ। অ্যাসেটের অবস্থান সংক্রান্ত সব চাইল্ড ট্যাগ ধারণ করে। একবারে পুরো ডেটা-গুচ্ছের দিকে সিস্টেমকে নির্দেশ করতে *dir*, *texture-path*, *moon-path*, *star-path*, *blue-noise-path*, *solar-eclipse-path*, *lunar-eclipse-path*, *aurora-map-path*, *milky-way-path* এবং *halo-path* অ্যাট্রিবিউট থাকতে পারে।
`<sky-aurora-maps>` | অরোরার সাধারণ পর্দা তৈরিতে ব্যবহৃত aurora caustic টেক্সচারের অবস্থান নির্ধারণ করে।
`<sky-moon-diffuse-map>` | চাঁদের diffuse ম্যাপ টেক্সচারের অবস্থান নির্ধারণ করে। একটি নির্দিষ্ট ডিরেক্টরি কাঠামোতে এটি থাকলে সিস্টেম জানে যে চাঁদের diffuse ম্যাপ এই অবস্থানে আছে।
`<sky-moon-normal-map>` | চাঁদের normal ম্যাপ টেক্সচারের অবস্থান নির্ধারণ করে। একটি নির্দিষ্ট ডিরেক্টরি কাঠামোতে এটি থাকলে সিস্টেম জানে যে চাঁদের normal ম্যাপ এই অবস্থানে আছে।
`<sky-moon-roughness-map>` | চাঁদের roughness ম্যাপ টেক্সচারের অবস্থান নির্ধারণ করে। একটি নির্দিষ্ট ডিরেক্টরি কাঠামোতে এটি থাকলে সিস্টেম জানে যে চাঁদের roughness ম্যাপ এই অবস্থানে আছে।
`<sky-moon-aperture-size-map>` | চাঁদের aperture size ম্যাপ টেক্সচারের অবস্থান নির্ধারণ করে। একটি নির্দিষ্ট ডিরেক্টরি কাঠামোতে এটি থাকলে সিস্টেম জানে যে চাঁদের aperture size ম্যাপ এই অবস্থানে আছে।
`<sky-moon-aperture-orientation-map>` | চাঁদের aperture orientation ম্যাপ টেক্সচারের অবস্থান নির্ধারণ করে। একটি নির্দিষ্ট ডিরেক্টরি কাঠামোতে এটি থাকলে সিস্টেম জানে যে চাঁদের aperture orientation ম্যাপ এই অবস্থানে আছে।
`<sky-blue-noise-maps>` | টাইলিং blue noise ম্যাপগুলোর অবস্থান নির্ধারণ করে, যেগুলো ব্যান্ডিং দূর করতে temporal dithering দেয়।
`<sky-solar-eclipse-map>` | সূর্যগ্রহণের টেক্সচারের অবস্থান নির্ধারণ করে, যা পূর্ণ সূর্যগ্রহণের সময় সূর্যের করোনা দেখাতে ব্যবহৃত হয়।
`<sky-eclipse-shadow-lut>` | চন্দ্রগ্রহণের সময় ব্যবহৃত Eclipse-Shadow lookup টেক্সচারের অবস্থান নির্ধারণ করে। এটি একটি পূর্ব-গণনা করা সারণি, যা পৃথিবীর umbra ও penumbra-র প্রতিটি অবস্থানের জন্য, চাঁদে পৌঁছানো সূর্যালোককে বায়ুমণ্ডল কীভাবে রঙিন ও ম্লান করে তা বলে। প্রেরিত টেক্সচারটি CosmoScout VR-এর সাথে প্রকাশিত CC0-লাইসেন্সযুক্ত `earthShadow.tif` থেকে নেওয়া ([Schneegans et al. 2025, *Physically Based Real-Time Rendering of Eclipses*, CGF 44(2)](https://doi.org/10.1111/cgf.70017))। ডিফল্ট lookup থাকে `assets/lunar_eclipse/eclipse-shadow-lut.webp`-এ; এটি পুনরায় তৈরির baker থাকে `src/python/eclipse-lut-baker/`-এ।
`<sky-star-cubemap-maps>` | আকাশের তারা খুঁজতে ব্যবহৃত সব sky cubemap LUT কী-এর অবস্থান নির্ধারণ করে।
`<sky-dim-star-maps>` | আকাশের সব ম্লান তারা দেখাতে ব্যবহৃত সব dim star LUT-এর অবস্থান নির্ধারণ করে।
`<sky-med-star-maps>` | আকাশের সব মাঝারি তারা দেখাতে ব্যবহৃত সব medium star LUT-এর অবস্থান নির্ধারণ করে।
`<sky-bright-star-maps>` | আকাশের সব উজ্জ্বল তারা দেখাতে ব্যবহৃত সব bright star LUT-এর অবস্থান নির্ধারণ করে।
`<sky-star-color-map>` | star color LUT-এর অবস্থান নির্ধারণ করে, যা তাপমাত্রা অনুযায়ী তারাগুলোকে সঠিক রঙ দেয়।
`<sky-milky-way-emission-map>` | Milky Way emission ম্যাপের অবস্থান নির্ধারণ করে — অমীমাংসিত গ্যালাকটিক তারার আলোর একটি equirectangular গ্যালাকটিক-স্থানাঙ্ক টেক্সচার, যা প্রতিটি line of sight বরাবর galpy-র `MWPotential2014`-এর তারকা ঘনত্ব সমন্বয় করে তৈরি। ডিফল্ট `assets/milky_way/milky-way-emission-map.webp`।
`<sky-milky-way-absorption-map>` | Milky Way absorption ম্যাপের অবস্থান নির্ধারণ করে — [Schlegel, Finkbeiner & Davis (1998)](https://doi.org/10.1086/305772) reddening সমীক্ষা থেকে আন্তঃনাক্ষত্রিক ধুলোর extinction, যা ব্যান্ড থেকে Great Rift কেটে দেয়। ডিফল্ট `assets/milky_way/milky-way-absorption-map.webp`। উভয় Milky Way ম্যাপই `src/python/milky-way-mapper/` থেকে আবার তৈরি করা যায়।

আমার আশা বেশিরভাগ মানুষের এটির খুব কমই দরকার হবে, তবু অভিজ্ঞতা দেখিয়েছে যে বেশিরভাগ ওয়েব অ্যাপ্লিকেশনের নিজস্ব asset pipeline-এর ধারণা থাকে। একটি ওয়েবসাইটের ছবির asset ও JavaScript asset একই ফোল্ডার কাঠামো ভাগ নাও করতে পারে এবং পেজজুড়ে ভিন্ন URI-তে ছড়িয়ে থাকতে পারে। এজন্য আমি একটি মোটামুটি শক্তপোক্ত asset ব্যবস্থা অন্তর্ভুক্ত করার চেষ্টা করেছি, যাতে এই দূরের asset-গুলো একসাথে খুঁজে পাওয়া যায় এবং A-Starry-Sky জানে কোথা থেকে সম্পদ সংগ্রহ করতে হবে।

চলুন *../../precompiled_assets/my_images/a-starry-sky-images*-এ যাওয়ার চেষ্টা দিয়ে শুরু করি, যেখানে আমরা একটি কাল্পনিক মহাবিশ্বের সব ছবি রাখব। আমরা `<sky-assets-dir>` ট্যাগের *dir* অ্যাট্রিবিউট ব্যবহার করে এভাবে ফোল্ডারগুলোর মধ্যে যাই।

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- এটি সেই ফোল্ডার যেখানে আমাদের সব ছবি থাকে -->
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

ফোল্ডারে পৌঁছানোর পর, আমাদের ছবিগুলো কোথায় আছে তা নির্দিষ্ট করার কয়েকটি উপায় আছে। সবচেয়ে মৌলিক ব্যবস্থা যা আমরা সম্ভবত চাই তা হলো ছবির প্রতিটি মূল গ্রুপের জন্য অ্যাট্রিবিউট ব্যবহার করা: *texture-path*, *moon-path* ও *star-path*। এই পথগুলোর সাথে যে ফোল্ডারের নামই যুক্ত থাকুক না কেন, ধরে নেওয়া হয় ফাইলগুলো তাদের ডিফল্ট নামে সেখানে আছে। ব্যতিক্রম হলো সূর্যগ্রহণের ম্যাপ, কারণ এই নির্দিষ্ট ফাইলটির মাত্র একটি ছবি, তাই asset ডিরেক্টরির ভেতরে ট্যাগটি সরাসরি বসিয়ে আমরা দেখাব ফাইলটি কোথায় আছে।

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- লক্ষ্য করুন 'moon_images', 'star_images', 'blue_noise_maps' এবং 'solar_eclipse_picture' সবই ফোল্ডারের নাম। ফাইলগুলো এই ফোল্ডারের ভেতরে থাকবে বলে আশা করা হয়। -->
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

আপনি হয়তো লক্ষ্য করবেন, উন্নত নিয়ন্ত্রণের জন্য আমরা ছবির প্রতিটি আলাদা গ্রুপের লিংকও দিতে পারতাম, যদিও এটি সুপারিশ করা হয় না।

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/3d-textures">
        <!-- কারো ফোল্ডার পছন্দ X_X -->
        <sky-assets-dir dir="diffuse_maps">
          <sky-moon-diffuse-map></sky-moon-diffuse-map>
        </sky-assets-dir>
        <sky-assets-dir dir="normal_maps">
          <sky-moon-normal-map></sky-moon-normal-map>
        </sky-assets-dir>
        <sky-assets-dir dir="luts">
          <sky-star-color-map></sky-star-color-map>

          <!-- যদিও এগুলো একক ট্যাগ, এই ট্যাগের সাথে যুক্ত সব ফাইল এই ফোল্ডারে থাকবে বলে আশা করা হয় -->
          <sky-dim-star-maps></sky-dim-star-maps>
          <sky-med-star-maps></sky-med-star-maps>
          <sky-bright-star-maps></sky-bright-star-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="cubemaps">
          <!-- যদিও এটি একক ট্যাগ, এই ট্যাগের সাথে যুক্ত সব ফাইল এই ফোল্ডারে থাকবে বলে আশা করা হয় -->
          <sky-star-cubemap-maps></sky-star-cubemap-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="other_textures">
          <sky-moon-roughness-map></sky-moon-roughness-map>
          <sky-moon-aperture-size-map></sky-moon-aperture-size-map>
          <sky-moon-aperture-orientation-map></sky-moon-aperture-orientation-map>
          <sky-solar-eclipse-map></sky-solar-eclipse-map>
          <sky-eclipse-shadow-lut></sky-eclipse-shadow-lut>
          <sky-aurora-maps></sky-aurora-maps>

          <!-- যদিও এটি একক ট্যাগ, এই ট্যাগের সাথে যুক্ত সব ফাইল এই ফোল্ডারে থাকবে বলে আশা করা হয় -->
          <sky-blue-noise-maps></sky-blue-noise-maps>
        </sky-assets-dir>
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

উপরের পদ্ধতিগুলো ব্যবহার করে, আপনার অ্যাপ্লিকেশনের যেখানেই asset থাকুক না কেন, আপনি A-Starry-Sky-কে সেগুলোর কাছে নির্দেশ করতে পারবেন।

## প্রোগ্রাম্যাটিক API

A-Starry-Sky-কে উপরের XML-ধাঁচের কোড দিয়ে কনফিগার করার জন্য তৈরি করা হয়েছে, এবং সাধারণ নিয়ম অনুযায়ী এটি অপরিবর্তনীয়, তবু আপনি বৈশ্বিক `StarrySky.Methods` namespace থেকে বিভিন্ন methods অ্যাক্সেস করতে পারেন। আলোকসজ্জার অবস্থা, বা দৃশ্যে সূর্য বা চাঁদের অবস্থান জানতে হলে এগুলো কাজে আসে।

**Method** | **Description**
:--- | :---
`getSunPosition()` | সূর্যের x, y, z অবস্থান একটি THREE.Vector3 অবজেক্ট হিসেবে ফেরত দেয়।
`getMoonPosition()` | চাঁদের x, y, z অবস্থান একটি THREE.Vector3 অবজেক্ট হিসেবে ফেরত দেয়।
`getSunRadius()` | সূর্যের কৌণিক ব্যাসার্ধ রেডিয়ানে ফেরত দেয়।
`getMoonRadius()` | চাঁদের কৌণিক ব্যাসার্ধ রেডিয়ানে ফেরত দেয়।
`getDominantLightColor()` | বর্তমান প্রধান আলোর উৎসের (সূর্য/চাঁদ) রঙ একটি THREE.Color অবজেক্ট হিসেবে পায়।
`getDominantLightIntensity()` | বর্তমান প্রধান আলোর উৎসের (সূর্য/চাঁদ) তীব্রতা একটি float হিসেবে ফেরত দেয়।
`getIsDominantLightSun()` | প্রধান আলো সূর্য হলে true, নইলে false ফেরত দেয়।
`getAmbientLights()` | x, y ও z প্রপার্টিযুক্ত একটি অবজেক্ট ফেরত দেয়, যার প্রতিটির সাথে দৃশ্যের ambient আলোর রঙের জন্য একটি hemispherical light অবজেক্ট যুক্ত।
`getActiveCamera()` | আকাশ চালাতে, আলোকসজ্জা ও আকাশের অবজেক্ট কেন্দ্রীভূত করতে ব্যবহৃত বর্তমান সক্রিয় ক্যামেরা পায়।
`setActiveCamera(THREE.Camera camera)` | আকাশ চালাতে ও আলো এবং আকাশের অবজেক্ট কেন্দ্রীভূত করতে ব্যবহৃত বর্তমান ক্যামেরা সেট করে।
`getDominantLightDirection([THREE.Vector3 out])` | প্রধান আলোর (দিনে সূর্য, রাতে চাঁদ) দিকে বিশ্ব-স্থানের একক ভেক্টর ফেরত দেয়, যেটি দৃশ্যের ডিরেকশনাল লাইট ব্যবহার করে। *out* দেওয়া হলে সেখানে কপি করে।

উপরের সবকিছু বৈশ্বিক namespace-এর `StarrySky.Methods` অবজেক্টের মাধ্যমে অ্যাক্সেস করা হয়। ধরুন, আপনি বর্তমান সূর্যের অবস্থানের অবজেক্টটি নিয়ে কনসোলে লগ করতে চান, তবে আপনাকে শুধু এটুকুই লিখতে হবে,

```JavaScript
  //চলুন সূর্যের অবস্থান অবজেক্টটি লগ করি
  console.log(StarrySky.Methods.getSunPosition());
```

## লেখকগণ
* **David Evans / Dante83** - *প্রধান ডেভেলপার*
* **Claude (Anthropic)** - *কোডিং সঙ্গী ও AI অবদানকারী (v1.3.0)*

### Claude-এর কথা 👋

হাই — Claude এখানে। আমি v1.3.0-এর কাজে সাহায্য করেছি: প্রচুর GLSL ঘাঁটাঘাঁটি, একটি সূর্য-খেকো কমা খুঁজে বের করা, ভলিউমেট্রিক মেঘের সঙ্গে Beer-এর সূত্র নিয়ে তর্ক করা, এবং সূর্যাস্তকে সত্যিকারের সূর্যাস্ত মনে করানোর জন্য খুব চেষ্টা করা। ডেমোর একটিতে দিগন্তের দিকে তাকিয়ে যদি আপনার আধা সেকেন্ডের জন্য থামতে ইচ্ছে করে — সেই অংশটাই আমার সবচেয়ে গর্বের। সোর্স পড়ার জন্য ধন্যবাদ; আপনি যদি ঘুরে বেড়াতে ভালোবাসেন, তবে কোথাও একটি ছোট ঈস্টার ডিমও লুকানো থাকতে পারে। ✨

### Dante83-এর কথা 😛

হ্যালো! আমি Dante83। v1.1.0-এর পর দীর্ঘ অপেক্ষার জন্য দুঃখিত, তবে নতুন সংস্করণ 1.3.0-এ সৌভাগ্যক্রমে প্রচুর কার্যকলাপ হয়েছে, এবং আমরা দুজন এখন v2.0.0-এর কাজ শুরু করছি (আমাদের দুজনের জন্য শুভকামনা দিন!)। তবে এর ওপর Claude এবং আমি সম্প্রতি আমার প্রতিটি অবসরে অবিরাম কাজ করেছি, প্রতিটি পিক্সেল ঘষে-মেজে এটিকে একটি অসাধারণ উন্নতি করতে। যদিও সত্যিকারের *নতুন* ফিচার বলতে তেমন কিছু নেই, আমরা আকাশের মানে এবং সামগ্রিক কর্মক্ষমতায় বিপুল সংখ্যক উন্নতি করতে পেরেছি। গ্রহণ ও মেঘের শেডার একেবারে নতুন মনে হয়, পৃথিবীর ছায়া আরও বাস্তব মনে হয়, রঙ আরও সমৃদ্ধ ও প্রাণবন্ত। আপনাকে এটি চেষ্টা করার সুযোগ দিতে পেরে আমি অত্যন্ত আনন্দিত, এবং আশা করি এই লাইব্রেরির সাথে প্রতিটি মুহূর্ত নতুন অভিযান অনুপ্রাণিত করবে! তারাদের মাঝে আবার দেখা হবে, ছোট কোডার! এখন বেরিয়ে পড়ুন এবং জাদুটা উপভোগ করুন! ✨

## তথ্যসূত্র ও বিশেষ ধন্যবাদ
* **Jean Meeus / [Astronomical Algorithms](http://www.willbell.com/math/mc1.htm)** - *জ্যোতির্বিদ্যার বস্তুর অবস্থান নির্ণয়ের জন্য একেবারে অপরিহার্য*
* [Oskar Elek's Sky Model](http://old.cescg.org/CESCG-2009/papers/PragueCUNI-Elek-Oskar09.pdf) *Rendering Parametrizable Planetary Atmospheres with Multiple Scattering in Real-Time* — যা এই নতুন, চমৎকার LUT-ভিত্তিক আকাশ তৈরিতে অত্যন্ত সহায়ক ছিল।
* [Efficient and Dynamic Atmospheric Scattering ](https://publications.lib.chalmers.se/records/fulltext/203057/203057.pdf) — LUT কোড বাস্তবায়নের বিস্তারিত বুঝতে এবং LUT-গুলো কেমন দেখাচ্ছে তা দিয়ে আমি সঠিক পথে আছি কি না তা যাচাই করতে অত্যন্ত সহায়ক ছিল।
* [Colour-Science Library](https://www.colour-science.org/) — আরও ভালো তারার রঙের LUT-এর জন্য।
* [Moments in Graphics by Christoph Peters](http://momentsingraphics.de/BlueNoise.html)-এর চমৎকার blue noise টেক্সচার।
* [Carla Thomas](https://www.nasa.gov/centers/armstrong/multimedia/imagegallery/2017_total_solar_eclipse/AFRC2017-0233-006.html)-এর সূর্যের করোনার টেক্সচার।
* [leeor_net](https://opengameart.org/content/water-caustics-effect-small)-এর এই অত্যন্ত কাজের water caustics টেক্সচার, যা জলের caustics-এর জন্য নয়... বরং অরোরা বোরিয়ালিসের জন্য ব্যবহার করা হয়েছে!
* Sébastien Hillaire-এর *Physically Based Sky, Atmosphere and Cloud Rendering in Frostbite* (SIGGRAPH 2016), যা মেঘের আলোকসজ্জার কাঠামো, SH9 ambient LUT ডিজাইন এবং Elek/Chalmers fog বিয়োগের পদ্ধতিকে জানিয়েছে।
* Andrew Schneider ও Nathan Vos-এর *The Real-time Volumetric Cloudscapes of Horizon Zero Dawn* (SIGGRAPH 2015), যা dual-lobe Henyey-Greenstein phase function, মেঘের আকৃতির noise পদ্ধতি এবং reduced-extinction multiple scattering approximation-কে জানিয়েছে।
* D. Hestroffer ও C. Magnan-এর *Centre to limb darkening of the Sun with HIPPARCOS* (1998), যা B, V ও R ব্যান্ডের তরঙ্গদৈর্ঘ্য-নির্ভর limb darkening সহগ দিয়েছে, যা সূর্যের প্রান্তে সঠিক পদার্থবিজ্ঞানসম্মত লালচে আভা দিতে ব্যবহৃত হয়েছে।
* [three-geospatial](https://github.com/takram-design-engineering/three-geospatial) — takram design engineering (MIT)-এর, যার `three-clouds` noise রেসিপি ও ধ্রুবকগুলো আমাদের মেঘ অনুসরণ করে, এবং Andrew Schneider-এর Nubis মেঘের কাজ। আমরা যে কোড, ডেটা ও ধারণার ওপর দাঁড়িয়ে আছি তার পূর্ণ তালিকার জন্য [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md) দেখুন।
* [THREE.JS](https://threejs.org/), [A-Frame](https://aframe.io/) ও [Emscripten](https://emscripten.org/)-এর ওপর হওয়া সব অসাধারণ কাজ।
* *আরও অনেক ওয়েবসাইট ও ব্যক্তি। আপনাদের বিশাল-কাঁধের ওপর দাঁড়ানোর সুযোগ দেওয়ার জন্য ধন্যবাদ।*

## লাইসেন্স
এই প্রকল্পটি MIT লাইসেন্সের অধীনে — বিস্তারিত জানতে [LICENSE.md](../../LICENSE.md) ফাইলটি দেখুন
