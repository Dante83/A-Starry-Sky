[🇬🇧 English](../../README.md) · [🌍 हिन्दी ▾](../README.md)

# A-Starry-Sky

A-Starry-Sky, [A-Frame Web Framework](https://aframe.io/) के लिए एक स्काई डोम है। इसका उद्देश्य एक सरल, ड्रॉप-इन कंपोनेंट उपलब्ध कराना है, जिसका उपयोग करके आप अपनी रचनाओं में सुंदर दिन-रात चक्र (day-night cycles) बना सकें।

> **चेतावनी: इसके लिए शक्तिशाली GPU चाहिए — इसे मोबाइल फ़ोन पर न खोलें।**

**GPU आवश्यकता:** आपके ब्राउज़र को कम से कम 32 टेक्सचर यूनिट (`MAX_TEXTURE_IMAGE_UNITS`) रिपोर्ट करनी चाहिए। WebGL2 केवल 16 की गारंटी देता है, और 16-यूनिट वाले डिवाइस पर दृश्य के कुछ हिस्से नहीं बनेंगे। आप अपना मान [webglreport.com](https://webglreport.com/?v=2) पर "Max Texture Image Units" के अंतर्गत देख सकते हैं।

**[लाइव डेमो](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=today)** — रेगिस्तान के ऊपर आज की तारीख़ का रीयल-टाइम आकाश।

| उदाहरण | विवरण |
|:---|:---|
| [सूर्य ग्रहण](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=eclipse) | कोरोना के साथ पूर्ण सूर्य ग्रहण |
| [चंद्र ग्रहण](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=lunar-eclipse) | चंद्रमा पर पृथ्वी की छाया |
| [क्रिसमस स्टार (1226 AD)](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=christmas-star) | बृहस्पति और शनि की महायुति (great conjunction) |
| [मंगल](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars) | कस्टम मंगल ग्रह का वायुमंडल |
| [कस्टम वायुमंडल](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mie-rayleigh) | भिन्न Mie/Rayleigh प्रकीर्णन मान |
| [उच्च ऊंचाई](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude) | 20km ऊपर से आकाश |
| [उत्तरी ध्रुवीय ज्योति](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora) | ⚠️ GPU-गहन |
| [हल्के बादल](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-light) | ⚠️ GPU-गहन |
| [मध्यम बादल](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-medium) | ⚠️ GPU-गहन |
| [घने बादल](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-heavy) | ⚠️ GPU-गहन |
| [Layered Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=layered-clouds) | मध्य स्तर के आल्टोक्यूम्यलस के नीचे क्यूम्यलस बादल · ⚠️ GPU-गहन |
| [Mackerel Sky](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mackerel-sky) | ढलती दोपहर की रोशनी में लहरदार आल्टोक्यूम्यलस की परत · ⚠️ GPU-गहन |
| [Overcast](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=overcast) | घनी आल्टोस्ट्रेटस परत के नीचे निचले स्ट्रेटस बादल · ⚠️ GPU-गहन |
| [Building Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=storm) | तूफ़ान की ओर बढ़ते ऊँचे बादल · ⚠️ GPU-गहन |
| [Sunset Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sunset-clouds) | डूबता सूरज बादलों की दो परतों को नीचे से रोशन करता हुआ · ⚠️ GPU-गहन |
| [Sundogs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sundogs) | सुबह के निचले सूरज के चारों ओर सनडॉग और पारहीलिक वृत्त |
| [22° Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-22) | सूरज के चारों ओर क्लासिक 22° का घेरा |
| [Tangent Arcs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-arcs) | ऊपरी स्पर्श-चाप और परिगत हेलो |
| [Full Halo Display](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-mixed) | घेरा, सनडॉग और चाप एक साथ |
| [Moon Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=moon-halo) | चाँद के चारों ओर 22° का घेरा |
| [Milky Way](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=milky-way) | अमावस्या की रात, सिर के ऊपर आकाशगंगा |
| [Great Aurora Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora-storm) | फ़ेयरबैंक्स, अलास्का के ऊपर Kp 9 का भू-चुंबकीय तूफ़ान · ⚠️ GPU-गहन |

> **साथ मिलकर बेहतर:** A-Starry-Sky 1.3.0 **a-water** और **a-faraway-land** के साथ जारी किया गया है, और कुछ सुविधाएं इन्हीं के लिए बनाई गई हैं। जब तीनों पेज पर हों, तो उनकी छायाएं, परावर्तन और आकाश का प्रकाश आकाश से जुड़कर दिखते हैं। आकाश की हर सुविधा अकेले भी काम करती है, लेकिन **ज़मीन और सागर पर बादलों की छायाएं, बादलों के परावर्तन, बादलों के रंग से रंगा आकाशीय प्रकाश, और आकाश की वैश्विक रोशनी** (देखें [नीचे की दुनिया को रोशन करना](#आकाश-के-नीचे-की-दुनिया-को-रोशन-करना)) मुख्य रूप से तभी पूरी तरह लाभ देते हैं जब आपका भूभाग और जल इन्हीं दो लाइब्रेरी से आते हों। सादे three.js प्रकाशित मटीरियल और A-Frame primitives भी बादलों की छाया लेते हैं, लेकिन बादलों के परावर्तन केवल a-water और a-faraway-land ही पढ़ते हैं।

## आवश्यकताएं

यह [A-Frame Web Framework](https://aframe.io/) संस्करण 1.8.0+ के लिए बनाया गया है। इसके लिए Web XR-संगत वेब ब्राउज़र भी आवश्यक है।

`https://aframe.io/releases/1.8.0/aframe.min.js`

## इंस्टॉल करना

*a-starry-sky.v1.3.1.min.js* फ़ाइल और *assets* व *wasm* फ़ोल्डर अपने प्रोजेक्ट में कॉपी करें। अपने HTML में ये scripts जोड़ें — ध्यान दें कि `starry-sky-web-worker.js` यहां **शामिल नहीं** है; उसे इसके बजाय सीधे `<a-starry-sky>` टैग पर संदर्भित किया जाता है।

स्रोत से बनाना: संस्करण `src/python/version.txt` में रहता है (बस `1.3.0`)। उसे संपादित करें और `python3 src/python/make-combined.py` चलाएं। यह संस्करण वाली `.js`/`.min.js` फ़ाइलें लिखता है, स्थिर `.master.js`/`.master.min.js` प्रतियों को अधिलेखित करता है, और `dist/` से पिछले संस्करण की फ़ाइलें हटा देता है।

```html
<script src="https://aframe.io/releases/1.8.0/aframe.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/a-starry-sky.v1.3.1.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/wasm/interpolation-engine.js"></script>
```

इन संदर्भों के सेटअप हो जाने पर, A-Frame के `<a-scene>` टैग में `<a-starry-sky>` कंपोनेंट जोड़ें और उसे अपने sky-state वेब वर्कर URL के संदर्भ के साथ इस तरह दें।

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js"></a-starry-sky>
</a-scene>
```

यह बुनियादी कोड आपको सैन फ़्रांसिस्को, कैलिफ़ोर्निया के अक्षांश और देशांतर पर वास्तविक समय में चलने वाला आकाश देगा। लेकिन हम इससे कहीं ज़्यादा कर सकते हैं। A-Starry-Sky में आपके sky state को अनुकूलित करने के लिए कई कस्टम HTML टैग हैं।

**नोट: यह sky box अपरिवर्तनीय (immutable) है। इसका अर्थ है कि आप जो सेटिंग्स शुरू में देते हैं, वे किसी भी दिए गए पेज पर स्थिर रहेंगी। दुर्भाग्य से, अभी इसे परिवर्तनीय (mutable) बनाना कोड के लिए बहुत कठिन है।**

## स्थान सेट करना

**टैग** | **विवरण** | **डिफ़ॉल्ट मान**
:--- | :--- | :---
`<sky-location>` | मूल टैग। इसमें sky latitude और sky-longitude child टैग होते हैं। | लागू नहीं
`<sky-latitude>` | स्थान का अक्षांश सेट करें। भूमध्य रेखा के उत्तर में **धनात्मक** है। | 38
`<sky-longitude>` | स्थान का देशांतर सेट करें। [प्राइम मेरिडियन](https://en.wikipedia.org/wiki/Prime_meridian) के पश्चिम में **ऋणात्मक** है। | -122

आप पृथ्वी पर किसी भी अक्षांश और देशांतर पर अपना आकाश सेट कर सकते हैं। स्थान उपयोगी होते हैं ताकि आप अपने खिलाड़ियों को मौसम का एहसास दे सकें, सूर्य या चंद्रमा के मार्ग बदलकर। अक्षांश यह भी तय करता है कि आपके रात के आकाश में कौन से तारे दिखेंगे। अक्षांश और देशांतर, दोनों सूर्य और चंद्र ग्रहण जैसी समय-आधारित घटनाओं के लिए भी महत्वपूर्ण हैं। यह विशेष रूप से तब सच है जब आप पूर्ण सूर्य ग्रहण देखना चाहते हैं। फिर भी, स्थान सेट करना यह तय करने से आसान है कि जाना कहां है। बस [Google Earth](https://earth.google.com/web/) या किसी अन्य मानचित्र स्रोत से वह स्थान ले लें जो आप चाहते हैं, और मान को उनके संबंधित टैग में इस तरह डालें,

चलिए न्यूयॉर्क चलते हैं!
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

ठीक है, लेकिन पर्थ, ऑस्ट्रेलिया के बारे में क्या?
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

ध्यान दें कि [प्राइम मेरिडियन](https://en.wikipedia.org/wiki/Prime_meridian) के पश्चिम के देशांतर ऋणात्मक होते हैं (जैसे न्यूयॉर्क, ब्यूनस आयर्स)।

## समय सेट करना

**टैग** | **विवरण** | **डिफ़ॉल्ट मान**
:--- | :--- | :---
`<sky-time>` | मूल टैग। इसमें तारीख या समय से संबंधित सभी child टैग होते हैं। | लागू नहीं
`<sky-date>` | **YEAR-MONTH-DAY HOUR:MINUTE:SECOND** प्रारूप में स्थानीय तारीख-समय स्ट्रिंग/*2021-03-21 13:45:51*। घंटे के मान 0-23 घंटे की प्रणाली पर आधारित हैं। 0 रात 12 बजे है और 23 रात 11 बजे है। | वर्तमान तारीख
`<sky-speed>` | खगोलीय गणनाओं को तेज़ या धीमा करने के लिए उपयोग होने वाला समय गुणक। | 1.0
`<sky-utc-offset>` | इस स्थान के लिए UTC-Offset। ऋणात्मक मान [प्राइम मेरिडियन](https://en.wikipedia.org/wiki/Prime_meridian) के पश्चिम के लिए होते हैं, जो देशांतर मानों के विपरीत है। **ध्यान दें कि UTC समय DST का पालन नहीं करता** | `round(longitude / 15)`

अपने चुने हुए स्थान के लिए `<sky-date>` को **स्थानीय समय** पर सेट करें, फिर `<sky-utc-offset>` को उस समय क्षेत्र से मिलाएं। उदाहरण के लिए, न्यूयॉर्क शहर UTC-4 (गर्मी) या UTC-5 (सर्दी) पर है — DST अपने आप लागू नहीं होता।

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <!-- पिछली स्थान सेटिंग्स -->
    <sky-location>
      <sky-latitude>40.7</sky-latitude>
      <sky-longitude>-74.0</sky-longitude>
    </sky-location>

    <!-- आप इस तरह UTC offset सेट कर सकते हैं! -->
    <sky-time>
      <sky-utc-offset>-4</sky-utc-offset>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

ध्यान दें कि आप एक बार फिर अपने समय सेटिंग्स के सभी संबंधित child टैग वाले मूल `<sky-time>` टैग को जोड़ेंगे।

फिर भी, आपको केवल स्थानीय मशीन के समय तक सीमित रहने की ज़रूरत नहीं है। चलिए कुछ और दिलचस्प करते हैं, जैसे समय यात्रा! मैंने सुना है कि [13:27 (24 घंटे का समय) पर, 8 अप्रैल 2024 को डेल रियो, टेक्सास में](https://nationaleclipse.com/cities_total.html) एक रोमांचक [सूर्य ग्रहण](https://eclipse.gsfc.nasa.gov/SEgoogle/SEgoogle2001/SE2024Apr08Tgoogle.html) होने वाला है। चलिए चलकर देखते हैं!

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

क्या आपने [क्रिसमस स्टार](https://www.nasa.gov/feature/the-great-conjunction-of-jupiter-and-saturn) को मिस कर दिया? नहीं, नहीं। वह वाला नहीं। वर्ष 1226 ई. वाला। खैर, यह अच्छी बात है कि अब हमारे पास एक टाइम मशीन है और A-Starry-Sky अब ग्रहों को भी सपोर्ट करता है :D।

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <sky-date>1226-12-26 21:00:00</sky-date>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

यह समय यात्रा मज़ेदार है, लेकिन आप समय की *गति* बदलने में भी रुचि ले सकते हैं। दिन-रात के चक्र अक्सर खेल की दुनिया में वास्तविकता से तेज़ चलते हैं, या आप किसी विशेष क्षण को अपनी रोशनी की ज़रूरतों के लिए कैप्चर करने हेतु समय को स्थायी रूप से रोकना चाह सकते हैं। ऐसा करने के लिए, `<sky-speed>` टैग जोड़ें।

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <!-- अब हर वास्तविक दिन के लिए आठ इन-वर्ल्ड दिन होंगे। -->
      <sky-speed>8</sky-speed>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

बेशक, अगर आप यह एक सतत दुनिया (persistent world) में कर रहे हैं, तो अपना HTML बनाते समय समय के तेज़ प्रवाह का ध्यान रखें। हालांकि आपके आकाश के लिए डायनामिक HTML सेट करना आप पर निर्भर है।

## वायुमंडलीय सेटिंग्स बदलना

**टैग** | **विवरण** | **डिफ़ॉल्ट मान**
:--- | :--- | :---
`<sky-atmospheric-parameters>` | मूल टैग। इसमें वायुमंडलीय सेटिंग्स से संबंधित सभी child टैग होते हैं। | लागू नहीं
`<sky-camera-height>` | पृथ्वी के ऊपर कैमरे की ऊंचाई। | 0.0km
`<sky-mie-directional-g>` | बताता है कि Mie प्रकीर्णन द्वारा कितना प्रकाश आगे की ओर बिखरता है, जो सूर्य के चारों ओर दिखने वाला सफ़ेदी लिए हुए प्रभामंडल है, जो वायुमंडल में बड़े कणों के कारण होता है। Mie-directional G जितना अधिक होगा, वायुमंडल उतना ही धूल भरा दिखेगा। | 0.8
`<sky-sun-intensity>` | atmospheric shader में सूर्य की तीव्रता। | 1367.0
`<sky-moon-intensity>` | atmospheric shader में चंद्रमा की तीव्रता। | 29.0
`<sky-mie-beta>` | Mie प्रकीर्णन के लिए प्रकाश प्रकीर्णन की रंग-निर्भरता, जो मुख्य रूप से सूर्य के पास के 'चमक' के लिए ज़िम्मेदार है। प्रकीर्णन सभी आवृत्तियों पर लगभग एक समान है। | rgb(4.44E-3, 4.44E-3, 4.44E-3)
`<sky-rayleigh-beta>` | Rayleigh प्रकीर्णन के लिए प्रकाश प्रकीर्णन की रंग-निर्भरता, जो मुख्य रूप से आकाश के नीले प्रकीर्णन के लिए ज़िम्मेदार है। ध्यान दें कि डिफ़ॉल्ट रूप से नीले चैनल में सबसे अधिक प्रकीर्णन होता है। | rgb(5.8e-3, 1.35e-2, 3.31e-2)
`<sky-ozone-beta>` | ओज़ोन परत के लिए प्रकाश प्रकीर्णन की रंग-निर्भरता, जो सूर्यास्त के आसपास के गहरे नीलों के लिए महत्वपूर्ण है। | rgb(413.470734338, 413.470734338, 2.1112886E-13)
`<sky-atmosphere-height>` | वह कटऑफ ऊंचाई जिसके बाद वायुमंडल 'समाप्त' होता है। | 80.0 km
`<sky-radius-of-earth>` | ग्रह या पृथ्वी की त्रिज्या। | 6366.7 km
`<sky-rayleigh-scale-height>` | Rayleigh प्रकीर्णन के लिए घातांकीय क्षय मानते हुए गिरावट की स्केल ऊंचाई। Rayleigh प्रकीर्णन वायुमंडलीय गैसों से आता है, इसलिए इसकी स्केल ऊंचाई बहुत बड़ी होती है। | 8.4
`<sky-mie-scale-height>` | Mie प्रकीर्णन के लिए घातांकीय क्षय मानते हुए गिरावट की स्केल ऊंचाई। Mie प्रकीर्णन बड़े कणों से आता है, इसलिए यह तेज़ी से गिरता है, इसीलिए इसका विशेषता वाला ऊंचाई-मापक छोटा होता है। | 1.25
`<sky-ozone-percent-of-rayleigh>` | आकाश में वर्तमान में मौजूद ओज़ोन का प्रतिशत, जिसका उपयोग सूर्यास्त पर ओज़ोन की वापसी तय करने के लिए होता है। | 6E-7
`<sky-moon-angular-diameter>` | आकाश में दिखने वाले चंद्रमा का कोणीय व्यास।  | 3.15 degrees
`<sky-sun-angular-diameter>` | आकाश में दिखने वाले सूर्य का कोणीय व्यास। | 3.38 degrees
`<sky-number-of-atmospheric-lut-ray-steps>` | atmospheric LUT के लिए प्रकाश इकट्ठा करते समय, रे ट्रेसर द्वारा आकाश के किनारे तक लिए जाने वाले कदमों की संख्या। | 60 steps
`<sky-number-of-atmospheric-lut-gathering-steps>` | kth-क्रम प्रकीर्णन के लिए, रे पर हर बिंदु पर ली गई कोणीय चरणों की संख्या। | 32 steps
`<sky-number-of-scattering-orders>` | इनस्कैटरिंग LUT में बेक करने के लिए उच्च-क्रम (kth) प्रकीर्णन पासों की संख्या। अधिक मान गुणवत्ता बढ़ाते हैं, लेकिन LUT बेक समय की कीमत पर। | 4
`<sky-parameters-color-red>` | `<sky-rayleigh-beta>`, `<sky-mie-beta>` और `<sky-ozone-beta>` टैग में उपयोग होने वाला लाल घटक। | लागू नहीं
`<sky-parameters-color-green>` | `<sky-rayleigh-beta>`, `<sky-mie-beta>` और `<sky-ozone-beta>` टैग में उपयोग होने वाला हरा घटक। | लागू नहीं
`<sky-parameters-color-blue>` | `<sky-rayleigh-beta>`, `<sky-mie-beta>` और `<sky-ozone-beta>` टैग में उपयोग होने वाला नीला घटक। | लागू नहीं

वायुमंडलीय पैरामीटर्स में पूरे कोडबेस में सबसे विस्तृत API में से एक है। यद्यपि कुशल डेवलपर इन मानों से कस्टम आकाश बना सकते हैं, अधिकांश उपयोगकर्ता डिफ़ॉल्ट पर ही टिके रहना चाहेंगे। फिर भी, इनमें कुछ मान विशेष रूप से उपयोगी हैं और समझने में काफी आसान हैं।

जिन चीज़ों को आप सबसे अधिक बदलना चाह सकते हैं, उनमें से एक है सूर्य और चंद्रमा का आकार। वास्तविक जीवन में सूर्य का कोणीय व्यास 0.53 डिग्री और चंद्रमा का कोणीय व्यास 0.50 डिग्री है। इन मानों का उपयोग सिमुलेटर में वास्तविकता को बेहतर दर्शाएगा, लेकिन अधिकांश सिमुलेशन में वे बहुत छोटे लगते हैं, विशेष रूप से मॉनिटर जैसे non-VR डिवाइस पर। इन मानों को बड़ा या छोटा करने के लिए बस संबंधित टैग के मान बदल दें।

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

आप ग्रह से अपनी प्रारंभिक ऊंचाई भी बदलना चाह सकते हैं। यह आसानी से `<sky-camera-height>` टैग से सेट किया जा सकता है, हालांकि जैसे-जैसे आप कैमरे को ऊपर या नीचे ले जाते हैं, आकाश भी आपकी ऊंचाई के अनुसार गतिशील रूप से अनुकूलित होगा। यह दृश्य की प्रारंभिक ऊंचाई किलोमीटर में सेट करता है, जिसकी अधिकतम ऊंचाई *80km* और न्यूनतम *0km* है।

[High Altitude Example](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- चलिए थोड़ा और ऊपर चलते हैं। यहां हवा पतली है। -->
      <sky-camera-height>20.0</sky-camera-height>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

आप अपने वायुमंडल की संरचना भी बदलना चाह सकते हैं। यह तत्व आपको अपने आकाश को आपकी इच्छानुसार दिखाने के लिए नियंत्रण के कई अलग-अलग तंत्र देता है। मान लीजिए आप [The Mathematics of Rayleigh Scattering](https://www.alanzucconi.com/2017/10/10/atmospheric-scattering-3/) में दिए गए Rayleigh मानों को हमारे मूल मानों (5.8e-3, 1.35e-2, 3.31e-2) के बजाय पसंद करते हैं -> (5.19E-3, 1.21E-2, 2.96E-2), और आप 4.44E-3 -> 2E-3 का beta चाहते हैं, तो आप कोड में इन्हें आसानी से बदल सकते हैं।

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

यह बहुत रोमांचक नहीं है, चलिए कुछ और पागलपन भरा सोचते हैं। चलिए [Physically Based Rendering of the Martian Atmosphere](https://elib.dlr.de/86477/1/Collienne_GI_VRAR_2013.pdf) के काम का अनुसरण करते हैं और मंगल ग्रह पर चलते हैं! यहां वे Rayleigh और Mie का उपयोग आपस में बदल देते हैं, इसलिए हमें उनकी विशेषता वाली ऊंचाइयों को भी बदलना चाहिए। मंगल पर अधिकांश प्रकीर्णन बड़े कणों के Mie प्रकीर्णन से होता है, और वायुमंडल बहुत पतला होता है। इसलिए, हम लगभग पूरी तरह Mie (Rayleigh को) अक्षम कर सकते हैं और उनकी विशेषता वाली ऊंचाइयां भी बदल सकते हैं। हमें ग्रह की त्रिज्या भी बदलनी चाहिए और रे ट्रेसर के लिए बेहतर मानों हेतु वायुमंडलीय ऊंचाई भी बदलनी पड़ सकती है।

[Mars Example](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- ध्यान दें कि मंगल लाल प्रकाश को अधिक बिखेरता है -->
      <sky-rayleigh-beta>
        <sky-parameters-color-red>50E-3</sky-parameters-color-red>
        <sky-parameters-color-green>34E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>14E-3</sky-parameters-color-blue>
      </sky-rayleigh-beta>
      <sky-rayleigh-scale-height>11.0</sky-rayleigh-scale-height>

      <!-- Mie में कुछ बदलाव भी मदद करते हैं -->
      <sky-mie-directional-g>0.9</sky-mie-directional-g>
      <sky-mie-beta>
        <sky-parameters-color-red>1.8E-3</sky-parameters-color-red>
        <sky-parameters-color-green>1.8E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>1.8E-3</sky-parameters-color-blue>
      </sky-mie-beta>
      <sky-mie-scale-height>2.0</sky-mie-scale-height>

      <!-- ओज़ोन को अक्षम करना याद रखें -->
      <sky-ozone-percent-of-rayleigh>0.0</sky-ozone-percent-of-rayleigh>

      <!-- ठीक है, हमारे मामले में, मंगल... -->
      <sky-radius-of-earth>3389.5</sky-radius-of-earth>
      <sky-atmosphere-height>80.0</sky-atmosphere-height>

      <!-- सूर्य छोटा है और चंद्रमा को हम पूरी तरह हटा सकते हैं -->
      <sky-sun-angular-diameter>0.35</sky-sun-angular-diameter>
      <sky-moon-angular-diameter>0.0</sky-moon-angular-diameter>
      <sky-sun-intensity>590.0</sky-sun-intensity>
      <sky-moon-intensity>0.0</sky-moon-intensity>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

आप LUT रे स्टेप गणना को भी ट्यून कर सकते हैं, हालांकि डिफ़ॉल्ट पहले से ही लगभग इष्टतम हैं और बदलाव शायद ही कभी ध्यान देने योग्य होते हैं।

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- प्रदर्शन के लिए कम, सटीकता के लिए अधिक (डिफ़ॉल्ट 60 और 32 अधिकांश मामलों के लिए उपयुक्त हैं) -->
      <sky-number-of-atmospheric-lut-ray-steps>60</sky-number-of-atmospheric-lut-ray-steps>
      <sky-number-of-atmospheric-lut-gathering-steps>32</sky-number-of-atmospheric-lut-gathering-steps>
      <sky-number-of-scattering-orders>4</sky-number-of-scattering-orders>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

## प्रकाश डिफ़ॉल्ट्स बदलना

**टैग** | **विवरण** | **डिफ़ॉल्ट मान**
:--- | :--- | :---
`<sky-lighting>` | मूल टैग। इसमें दृश्य की रोशनी से संबंधित सभी child टैग होते हैं। | लागू नहीं
`<sky-sun-intensity>` | सूर्य के प्रकाश के लिए तीव्रता गुणक, जिसका उपयोग सौर दिशात्मक प्रकाश को चमकाने या मंद करने के लिए किया जा सकता है। | 1.0
`<sky-moon-intensity>` | चंद्रमा के प्रकाश के लिए तीव्रता गुणक, जिसका उपयोग चंद्र दिशात्मक प्रकाश को चमकाने या मंद करने के लिए किया जा सकता है। | 1.0
`<sky-ambient-intensity>` | परिवेशी (ambient) प्रकाश के लिए तीव्रता गुणक, जिसका उपयोग ambient lighting system की तीव्रता बढ़ाने या घटाने के लिए किया जा सकता है। | 1.0
`<sky-minimum-ambient-lighting>` | सिस्टम में परिवेशी प्रकाश की न्यूनतम मात्रा। | 0.01
`<sky-maximum-ambient-lighting>` | सिस्टम में परिवेशी प्रकाश की अधिकतम मात्रा। | INF
`<sky-atmospheric-perspective-type>` | *normal*, *advanced*, या *none* पर सेट किया जा सकता है। दृश्य के फॉग के लिए आवश्यक है। *normal* मूल घातांकीय फॉग मॉडल का उपयोग करता है; *advanced* क्षितिज रंग विविधता में सुधार के लिए Preetham-आधारित मॉडल का उपयोग करता है, लेकिन GPU पर अधिक दबाव की कीमत पर। | normal
`<sky-atmospheric-perspective-density>` | केवल *normal* फॉग के लिए। घातांकीय दृश्य फॉग के लिए घनत्व पैरामीटर नियंत्रित करता है। रंग दृश्य रोशनी से अपने आप सेट होता है। फॉग प्रकार *advanced* होने पर अनदेखा किया जाता है | 0.007
`<sky-atmospheric-perspective-distance-multiplier>` | केवल *advanced* फॉग के लिए। advanced फॉग मॉडल के लिए फॉग की दूरी को गुणा करता है। | 2.0
`<sky-ground-color>` | मूल टैग। इसमें `<sky-ground-color-{color-channel}>` टैग होते हैं जो सतह से परावर्तक प्रकाश के लिए ज़मीन का आधार रंग वर्णित करते हैं। | लागू नहीं
`<sky-ground-color-red>` | `<sky-ground-color>` टैग में **लाल** रंग चैनल में बदलाव वर्णित करने के लिए उपयोग होता है। | 66
`<sky-ground-color-green>` | `<sky-ground-color>` टैग में **हरे** रंग चैनल में बदलाव वर्णित करने के लिए उपयोग होता है। | 44
`<sky-ground-color-blue>` | `<sky-ground-color>` टैग में **नीले** रंग चैनल में बदलाव वर्णित करने के लिए उपयोग होता है। | 2
`<sky-shadow-camera-resolution>` | छायाएं बनाने वाले प्रत्यक्ष प्रकाश कैमरे का रिज़ॉल्यूशन, पिक्सेल में। उच्च मान कोड की लागत बढ़ाने की कीमत पर बेहतर गुणवत्ता की छायाएं देते हैं। | 2048
`<sky-shadow-camera-size>` | छाया डालने के लिए उपयोग होने वाले कैमरा क्षेत्र का आकार। बड़े आकार से अधिक क्षेत्र छायाओं से ढकता है, लेकिन कैमरे के हर पिक्सेल को अधिक क्षेत्र में फैलाने के कारण एलियासिंग समस्याएं भी पैदा करता है। | 32.0
`<sky-sun-bloom>` | मूल टैग, इसमें सूर्य bloom render pass की सभी प्रॉपर्टीज़ होती हैं। | लागू नहीं
`<sky-moon-bloom>` | मूल टैग, इसमें चंद्र bloom render pass की सभी प्रॉपर्टीज़ होती हैं। | लागू नहीं
`<sky-bloom-enabled>` | इस खगोलीय वस्तु पर bloom को सक्षम (true) या अक्षम (false) करता है। | true
`<sky-bloom-exposure>` | bloom filter पर exposure पैरामीटर बदलता है - कैमरे को लौटाई गई रोशनी को गुणा करने की मात्रा। | 1.0
`<sky-bloom-threshold>` | bloom filter पर threshold पैरामीटर बदलता है - bloom सक्षम करने के लिए न्यूनतम तीव्रता। | {sun: 4.0, moon: 1.5}
`<sky-bloom-strength>` | bloom filter पर strength पैरामीटर बदलता है - चयनित पिक्सेल के लिए कितना 'bloom' होना चाहिए। | {sun: 0.05, moon: 0.9}
`<sky-bloom-radius>` | bloom filter पर radius पैरामीटर बदलता है - वह दूरी जिस पर bloom filter फैलता है। | {sun: 0.0, moon: 1.4}

आकाश के प्रकाश वाले टैग दृश्य में प्रत्यक्ष और अप्रत्यक्ष प्रकाश के गुणों को नियंत्रित करने के लिए उपयोगी हैं। संस्करण 1.0.0 में, आकाश ने दिशात्मक प्रकाशों की संख्या 2 (सूर्य और चंद्रमा) से घटाकर 1 (केवल सबसे प्रभावी प्रकाश स्रोत के लिए एक) कर दी है। दिशात्मक प्रकाश हमेशा उपयोगकर्ता के कैमरे पर केंद्रित रहता है और इस कैमरे के चारों ओर छायाएं बनाता है। यद्यपि दिशात्मक प्रकाश विभिन्न छाया प्रकारों का समर्थन कर सकता है, यह लाइब्रेरी वास्तव में उसे नियंत्रित करने की जगह नहीं है। इसके बजाय, छाया का प्रकार `<a-scene>` टैग में सेट किया जाता है, जैसा कि [यहां](https://aframe.io/docs/1.2.0/components/light.html#adding-real-time-shadows) वर्णित है। यानी, आप मान को निम्नलिखित में से किसी भी एक पर सेट कर सकते हैं।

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

दुर्भाग्य से, इस लेख के लिखे जाने के समय, A-Frame अभी variance shadow maps का समर्थन नहीं करता, हालांकि इसके लिए एक खुला issue है। साथ ही, आपके सूर्य और चंद्र प्रकाश के लिए आप जो छाया प्रकार चुनते हैं, वही आपके दृश्य में अन्य सभी प्रकाशों का छाया प्रकार भी होगा, इसलिए अपनी छाया चुनते समय इसका ध्यान रखें।

आप छाया कैमरे के आकार और रिज़ॉल्यूशन के माध्यम से छाया की गुणवत्ता भी नियंत्रित कर सकते हैं। आकार बढ़ाने से दृश्य का अधिक हिस्सा कवर होता है; रिज़ॉल्यूशन बढ़ाने से परिणाम तीखा होता है — लेकिन दोनों की GPU लागत होती है, इसलिए अपनी ज़रूरत के अनुसार उन्हें संतुलित करें। बड़े environment meshes पर छाया बंद करना भी उपयोगी है, क्योंकि वे अक्सर frustum से बाहर होते हैं और एक भद्दा वर्गाकार छाया किनारा बनाते हैं।

```html
<a-scene shadow="type: pcfsoft">
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- छाया को कैमरे से और दूर डालने के लिए आकार बढ़ाएं -->
      <sky-shadow-camera-size>120</sky-shadow-camera-size>
      <!-- बड़े आकार पर छायाओं को तीखा रखने के लिए रिज़ॉल्यूशन बढ़ाएं -->
      <sky-shadow-camera-resolution>4096</sky-shadow-camera-resolution>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

एक बार जब आपके दृश्य में छायाएं सही हो जाएं, तो आप शायद अपनी 'ज़मीन' का रंग भी समायोजित करना चाहेंगे। A-Starry-Sky अब एक त्रि-गोलाकार (triple hemispherical) प्रकाश सेटअप का समर्थन करता है, जो आकाश के रंगों पर convolution और web workers पर एक अलग CPU thread में ground light scattering मॉडल का उपयोग करता है। हालांकि, ज़मीन का डिफ़ॉल्ट रंग भूरा है। आपके पास हरा खेत या नीला समुद्र हो सकता है। अपनी ज़मीन का रंग सेट करने के लिए, आप `<sky-ground-color>` टैग और उसके child ground color चैनल टैग का उपयोग कर सकते हैं। मान लीजिए हम ज़मीन को हरी घास के चमकदार मैदान के लिए चमकीले हरे रंग में सेट करना चाहते हैं।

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

ध्यान दें कि ऊपर के मान 0 और 255 के बीच सामान्यीकृत हैं। तो r, g, b संयोजन 0, 0, 0 काला है और 255, 255, 255 सफ़ेद है। ऊपर का रंग थोड़ा अधिक चमकदार भी हो सकता है, जिससे ज़मीन थोड़ी सी रोशनी से भी 'चमकती' दिख सकती है। इस प्रभाव को कम करने के लिए, आप रंग को थोड़ा मंद कर सकते हैं।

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

फिर भी, यदि आपके कोई भी रंग चैनल 255 से ऊपर जाते हैं, तो दुर्भाग्य से इस समय 'रंग को मज़बूत करने' या ज़मीन को 'अंधेरे में चमकने' का कोई तरीका नहीं है। इसके अलावा, ज़मीन का रंग हर बिंदु पर एक स्थिर मान है, इसलिए यदि आपके दृश्य में कई रंग हैं, तो शायद सभी अन्य रंगों के बीच मध्य में मौजूद एक रंग चुनना सबसे अच्छा है।

ज़मीन की रोशनी के समर्थन के अलावा, अब आप प्रत्यक्ष प्रकाश और परिवेशी प्रकाश की तीव्रता को सीधे नियंत्रित कर सकते हैं। सूर्य या चंद्रमा की तीव्रता बदलना आसान है, बस आप डिफ़ॉल्ट मान का गुणक उपयोग करें कि आप उस खगोलीय पिंड को कितना अधिक चमकीला या मंद चाहते हैं। आप उसी तरीके से परिवेशी तीव्रता को बढ़ाने या घटाने के लिए भी दृश्य में परिवेशी प्रकाश की मात्रा बढ़ाने या घटाने के लिए उपयोग कर सकते हैं।

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- चलिए सूर्य को दोगुना चमकीला बनाते हैं -->
      <sky-sun-intensity>2.0</sky-sun-intensity>

      <!-- लेकिन चलिए चंद्रमा को आधा चमकीला बनाते हैं -->
      <sky-moon-intensity>0.5</sky-moon-intensity>

      <!-- लेकिन चलिए परिवेशी प्रकाश को दस गुना कर देते हैं -->
      <sky-ambient-intensity>10.0</sky-ambient-intensity>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

आप शायद परिवेशी प्रकाश के लिए फ़र्श या छत भी नियंत्रित करना चाहें, ताकि आपके पास हमेशा एक निश्चित मात्रा में रोशनी रहे, या अधिकतम मात्रा में रोशनी रहे।

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- चलिए चीज़ों को थोड़ा उजला करते हैं -->
      <sky-minimum-ambient-lighting>0.5</sky-minimum-ambient-lighting>

      <!-- लेकिन इतना भी नहीं कि बहुत ज़्यादा हो जाए। -->
      <sky-maximum-ambient-lighting>1.0</sky-maximum-ambient-lighting>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

किसी समय, आप आकाश में सूर्य या चंद्रमा पर जोड़े गए bloom प्रभावों के पैरामीटर बदलना चाह सकते हैं। *a-starry-sky* THREE.JS की [Unreal Bloom Pass](https://threejs.org/examples/webgl_postprocessing_unreal_bloom.html) का उपयोग करता है। सभी खगोलीय वस्तुओं की तीव्रता क्रमशः मूल `<sky-sun-bloom>` और `<sky-moon-bloom>` टैग से अलग-अलग नियंत्रित की जाती है। इनके child टैग bloom की विशेषताओं को नियंत्रित करते हैं।

चलिए कुछ पैरामीटर बदलकर शुरू करते हैं

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- चलिए सूर्य को थोड़ा मंद करते हैं -->
      <sky-sun-bloom>
        <sky-bloom-strength>0.1</sky-bloom-strength>
        <sky-bloom-radius>0.1</sky-bloom-radius>
      </sky-sun-bloom>

      <!-- लेकिन चलिए चंद्रमा की तीव्रता भी बढ़ाते हैं -->
      <sky-moon-bloom>
        <sky-bloom-strength>2.0</sky-bloom-strength>
        <sky-bloom-radius>1.0</sky-bloom-radius>
        <sky-bloom-threshold>0.0</sky-bloom-threshold>
      </sky-moon-bloom>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

लेकिन हम bloom को पूरी तरह अक्षम भी कर सकते हैं, जिससे GPU का भार थोड़ा सा कम हो जाता है।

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

प्रकाश वाले आकाश का अंतिम तत्व जिसे आप शायद बदलना चाहेंगे, वह है वायुमंडलीय परिप्रेक्ष्य (atmospheric perspective) का घनत्व। *a-starry-sky* आपकी ज़रूरतों के अनुसार दो अलग-अलग फॉग मॉडल देता है।
कम क्षमता वाले सिस्टम के लिए, यह बुनियादी घातांकीय वायुमंडलीय परिप्रेक्ष्य का समर्थन करता है, जो web worker पर पूरे आकाश से प्रकाश इकट्ठा करता है, और फिर उसे बिल्कुल सामान्य घातांकीय फॉग की तरह लागू करता है। घातांकीय रोशनी के घनत्व पैरामीटर को नियंत्रित करने के लिए, `<sky-atmospheric-perspective-density>` टैग का उपयोग करें। प्रारंभिक मान ऊंचे सेट किए गए हैं ताकि छोटे दृश्यों में भी ध्यान देने योग्य वायुमंडलीय परिप्रेक्ष्य मिले, इसलिए आप इसे डिफ़ॉल्ट *0.007* से कम करना चाह सकते हैं। साथ ही `<sky-atmospheric-perspective-type>` टैग में वर्तमान परिप्रेक्ष्य प्रकार को *normal* पर सेट करना सुनिश्चित करें।

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- जबकि डिफ़ॉल्ट 0.007 है, वायुमंडलीय परिप्रेक्ष्य घनत्व बदलने में बहुत नाज़ुक है, इसलिए केवल छोटे बदलाव चाहिए। -->
      <sky-atmospheric-perspective-type>normal</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-density>0.003</sky-atmospheric-perspective-density>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

हालांकि, उच्च क्षमता वाले सिस्टम के लिए, आप Preetham-आधारित वायुमंडलीय शेडर का अनुकरण कर सकते हैं, जो *normal* सेटिंग में उपयोग होने वाले स्थिर रंगों के बजाय क्षितिज रंगों में अधिक विविधता देता है। दिया गया समाधान *Three.js* के फॉग शेडर की सीमाओं के कारण आकाश के लिए उपयोग होने वाली Elek-आधारित आकाशीय रोशनी का सटीक मिलान नहीं है, लेकिन यह मूल वायुमंडलीय परिप्रेक्ष्य में एक ठोस सुधार देता है। उन्नत रोशनी मॉडल सक्षम करने के लिए, `<sky-atmospheric-perspective-type>` टैग में मान *advanced* दर्ज करें। `<sky-atmospheric-perspective-density>` की तरह, आप `<sky-atmospheric-perspective-distance-multiplier>` का उपयोग करके *advanced* रोशनी मॉडल के लिए दूरी को गुणा कर सकते हैं, जो Preetham-आधारित मॉडल की सभी दूरियों को आपके दिए गए मान से गुणा करता है। प्रारंभिक मान ऊंचे सेट किए गए हैं ताकि छोटे दृश्यों में भी ध्यान देने योग्य वायुमंडलीय परिप्रेक्ष्य मिले, इसलिए आप इसे डिफ़ॉल्ट *2.0* से कम करना चाह सकते हैं।

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- जबकि डिफ़ॉल्ट 2.0 है, advanced मॉडल में वायुमंडलीय दूरी गुणक, यदि हम चाहें तो इसे 1.0 तक घटा सकते हैं ताकि प्रभाव कम नाटकीय हो। -->
      <sky-atmospheric-perspective-type>advanced</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-distance-multiplier>1.0</sky-atmospheric-perspective-distance-multiplier>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

अंत में, आप `<sky-atmospheric-perspective-type>` टैग में मान *none* सेट करके सभी वायुमंडलीय परिप्रेक्ष्य अक्षम कर सकते हैं।

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- वायुमंडलीय परिप्रेक्ष्य बंद करें -->
      <sky-atmospheric-perspective-type>none</sky-atmospheric-perspective-type>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

## आकाश के नीचे की दुनिया को रोशन करना

आकाश केवल आपके दृश्य के ऊपर लटका नहीं रहता, वह उसे रोशन भी करता है। बादल ज़मीन और समुद्र पर छाया डालते हैं, परिवेशी प्रकाश बादलों का रंग लेता है (घने बादलों में धूसर, न कि स्वच्छ-आकाश वाला नीला), और ध्रुवीय ज्योति अंधेरी रात को हरी चमक देती है। यह सब स्वचालित है और इसके लिए किसी टैग की ज़रूरत नहीं है। बादलों की छायाएं दो-कैस्केड (two-cascade) मानचित्र में बेक की जाती हैं, जिन्हें three की प्रकाशित सामग्री (standard, physical, phong, lambert, toon) बिना किसी अतिरिक्त लागत के पढ़ती है, इसलिए A-Frame primitives और लोड किए गए मॉडल बिना किसी मदद के छायाएं ले लेते हैं। कोई सामग्री `material.userData.starryWorldLighting = false` के साथ इससे बाहर निकल सकती है।

**a-water** और **a-faraway-land** जैसी चीज़ों के लिए, जो दुनिया को खुद खींचती हैं, आकाश `StarrySky.worldLighting` प्रकाशित करता है: लाइव uniforms (संदर्भ से सामग्री में जोड़े जा सकते हैं), एक GLSL chunk, `THREE.ShaderChunk.starry_world_lighting_pars`, जिसमें `starryCloudDominantShadow(worldPosition)` और परावर्तनों के लिए `starryCloudySkyRadiance(direction, clearSky)` हैं, और `cloudSkyTint` रंग, जिससे किसी भी स्वच्छ आकाश मॉडल से बनी चीज़ को गुणा किया जा सकता है। पहली छायाएं बेक होने पर दस्तावेज़ पर `starry-sky-world-lighting-ready` इवेंट फ़ायर होता है। छाया मानचित्र की लागत और विवरण `<sky-cloud-shadow-resolution>` से ट्यून किए जाते हैं।

## उत्तरी ध्रुवीय ज्योति सक्षम करना

*ज्योति जोड़ने से आपके आकाश में मामूली लागत आती है। बादलों की तरह, यह हर फ़्रेम में एक बार आकाश के मानचित्र में मार्च किया जाता है, जिसे आकाश गुंबद, चंद्रमा और VR में दोनों आंखें साझा करती हैं।*

**टैग** | **विवरण** | **डिफ़ॉल्ट मान**
:--- | :--- | :---
`<sky-aurora>` | मूल टैग। ज्योति सक्षम करने के लिए आवश्यक। इसमें ज्योति से संबंधित सभी child टैग होते हैं। | लागू नहीं
`<sky-aurora-activity>` | प्लैनेटरी Kp इंडेक्स के रूप में प्रदर्शन कितना मज़बूत है: शांत रात के लिए 0 से लेकर अत्यधिक तूफ़ान के लिए 9 तक, इनके बीच कोई भी मान। मज़बूत तूफ़ान अधिक चमकीले, तेज़, अधिक मुड़े हुए और अधिक लाल होते हैं, जिनके परदों के निचले किनारे पर गुलाबी किनारी होती है (9 पर 2 की तुलना में लगभग ग्यारह गुना अधिक चमकीला)। Kp 1 से ऊपर, हर कुछ मिनट में सबस्टॉर्म आते हैं: एक चाप चमकती है, दौड़ती किरणों में टूट जाती है और झिलमिलाते स्पंदनशील धब्बों में फीकी पड़ जाती है। ज्योति अंधेरी रातों में हरी चमक से दृश्य को भी रोशन करती है, और गोधूलि में सूर्य की रोशनी में उठने वाली उसकी चोटियां बैंगनी हो जाती हैं। ज्योति हमेशा सिर के ऊपर लटकती है; परदे केवल आपके `<sky-location>` के लिए चुंबकीय पूर्व और पश्चिम की दिशा में चलने के लिए घुमाए जाते हैं। यह मान हर फ़्रेम में पढ़ा जाता है, इसलिए आकाश चलते समय भी इसे बदला जा सकता है। | 5
`<sky-molecular-oxygen-color>` | हरी ज्योति का रंग अधिलेखित करता है, 100 से 200 किलोमीटर ऊपर परमाणु ऑक्सीजन से 557.7nm प्रकाश (टैग अपना पुराना नाम रखता है)। तीन child रंग टैग *sky-aurora-color-red*, *sky-aurora-color-green* और *sky-aurora-color-blue* उपयोग करता है। वास्तविक उत्सर्जन रेखा का रंग पाने के लिए इसे छोड़ दें। | 557.7nm रेखा
`<sky-molecular-oxygen-intensity>` | हरी ज्योति को स्केल करता है। डिफ़ॉल्ट वास्तविक चमक है; 4.0 उसे दोगुना करता है और 0.0 उसे बंद करता है। | 2.0
`<sky-atomic-oxygen-color>` | लाल ज्योति का रंग अधिलेखित करता है, 200 से 400 किलोमीटर ऊपर परमाणु ऑक्सीजन से 630nm प्रकाश, जो हरी के ऊपर दिखता है और बड़े तूफ़ानों में प्रभावी होता है। वही तीन child रंग टैग उपयोग करता है। | 630nm रेखा
`<sky-atomic-oxygen-intensity>` | लाल ज्योति को उसकी वास्तविक चमक के मुकाबले स्केल करता है। | 0.3
`<sky-nitrogen-color>` | परदों के निचले किनारे पर मैजेंटा किनारी का रंग अधिलेखित करता है, 100 किलोमीटर से नीचे नाइट्रोजन से प्रकाश, जो मज़बूत प्रदर्शनों में दिखता है। वही तीन child रंग टैग उपयोग करता है। | नाइट्रोजन पट्टियां
`<sky-nitrogen-intensity>` | नाइट्रोजन किनारी को उसकी वास्तविक चमक के मुकाबले स्केल करता है। | 4.0
`<sky-aurora-raymarch-steps>` | नियंत्रित करता है कि रे मार्चर ज्योति के माध्यम से कितने कदम लेता है। हर कदम सस्ता है, और अधिक कदम क्षितिज के पास परदों के निचले किनारों को अधिक तीखा बनाते हैं। | 32 (steps)
`<sky-aurora-color-red>` | `<sky-nitrogen-color>`, `<sky-molecular-oxygen-color>` और `<sky-atomic-oxygen-color>` टैग में **लाल** रंग चैनल में बदलाव वर्णित करने के लिए उपयोग होता है, 0 से 255। | लागू नहीं
`<sky-aurora-color-green>` | उन्हीं टैग में **हरे** रंग चैनल में बदलाव वर्णित करने के लिए उपयोग होता है, 0 से 255। | लागू नहीं
`<sky-aurora-color-blue>` | उन्हीं टैग में **नीले** रंग चैनल में बदलाव वर्णित करने के लिए उपयोग होता है, 0 से 255। | लागू नहीं
`<sky-nitrogen-cutoff>`, `<sky-molecular-oxygen-cutoff>`, `<sky-atomic-oxygen-cutoff>`, `<sky-aurora-cutoff-distance>` | अब उपयोग में नहीं। ये पुरानी ज्योति को ट्यून करते थे और स्वीकार किए जाते हैं, लेकिन अनदेखे रहते हैं। | लागू नहीं

ध्रुवीय ज्योति प्रकृति की सबसे सुंदर पृष्ठभूमियों में से कुछ प्रदान करती है। सूर्य से आए आवेशित कण, जिन्हें पृथ्वी का चुंबकीय क्षेत्र हर चुंबकीय ध्रुव के चारों ओर एक वलय में मोड़ देता है, ऊपरी वायुमंडल से टकराते हैं और उसे चमकाते हैं। यह चमक क्षेत्र रेखाओं के साथ, एक किलोमीटर के आसपास मोटे और हज़ारों किलोमीटर लंबे परदों में लटकती है, जिसका निचला किनारा तीखा होता है, जहां कण रुकते हैं।

ज्योति डिफ़ॉल्ट रूप से सक्षम नहीं है। *इसे सक्षम करने के लिए आपको `<sky-aurora>` टैग जोड़ना होगा।*

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-aurora>
      <!-- एक तेज़ तूफ़ान -->
      <sky-aurora-activity>7</sky-aurora-activity>
    </sky-aurora>
  </a-starry-sky>
</a-scene>
```

रंग अभी भी बदले जा सकते हैं, चाहे वे यथार्थवादी हों या नहीं। लाल शीर्ष और किनारी के बिना एक ठंडी नीली ज्योति के लिए, निम्नलिखित आज़माएं।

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

## प्रभामंडल, सूर्य-कुत्ते और चाप सक्षम करना

जब पतला, ऊंचा बर्फ़ीला बादल (cirrostratus) आकाश को ढकता है, तो सूर्य और चंद्रमा छल्ले, चमकीले धब्बे और चाप उगाते हैं। यह षट्भुजाकार बर्फ़ के क्रिस्टलों द्वारा मुड़ी हुई सूर्य की रोशनी है, और A-Starry-Sky इसे वास्तविक प्रकाशिकी से बनाता है: `src/python/halo-baker/` बर्फ़ के हज़ारों क्रिस्टलों से होकर प्रकाश का रे ट्रेस करता है, बर्फ़ के फैलाव (dispersion) के साथ, और परिणाम को `assets/halos/halo-atlas.webp` में पैक करता है।

*प्रभामंडल सस्ते हैं। वे एक अतिरिक्त टेक्सचर यूनिट की लागत लेते हैं, चाहे वे कितने भी चाप खींचें, और आकाश गुंबद के हर पिक्सेल के लिए एक लुकअप।*

**टैग** | **विवरण** | **डिफ़ॉल्ट मान**
:--- | :--- | :---
`<sky-halos>` | मूल टैग। प्रभामंडल सक्षम करने के लिए आवश्यक। इसमें प्रभामंडल से संबंधित सभी child टैग होते हैं। | लागू नहीं
`<sky-halo-temperature>` | °C में तापमान, जहां बर्फ़ बनी थी। यह तय करता है कि किस आकार का क्रिस्टल बना, और इसलिए कौन से प्रभामंडल हैं: प्लेट (सूर्य-कुत्ते, parhelic circle, circumzenithal arc) लगभग हिमांक के ठीक नीचे और लगभग −15 °C पर बनते हैं, स्तंभ (tangent arcs) लगभग −4 से −10 °C पर, और स्तंभ फिर से, कुछ मोटी प्लेटों के साथ, लगभग −22 °C से नीचे, जहां सिरस रहता है। अनुमानित है, और आपके अन्वेषण के लिए छोड़ा गया है: वास्तविक उत्तर इस पर भी निर्भर करता है कि हवा कितनी संतृप्त है। इसके बिना, और डिस्प्ले या क्रिस्टल टैग के बिना, केवल छल्ले दिखते हैं। यह मान हर फ़्रेम में पढ़ा जाता है। | सेट नहीं
`<sky-halo-turbulence>` | हवा कितनी उथल-पुथल वाली है, 0 से 1 तक। प्लेट और स्तंभ केवल शांत हवा में ही एक पंक्ति में रहते हैं। उथल-पुथल में वे लुढ़कते हैं, और केवल छल्ले, जिन्हें संरेखण की आवश्यकता नहीं होती, बचते हैं। यह मान हर फ़्रेम में पढ़ा जाता है। | 0
`<sky-halo-crystal-size>` | क्रिस्टलों का व्यास माइक्रोमीटर में। छोटे क्रिस्टल प्रकाश को धुंधला करते हैं और एक पंक्ति में रहने के लिए बहुत हल्के होते हैं: लगभग 25 µm से नीचे सभी प्रभामंडल फीके पड़ जाते हैं, और सूर्य-कुत्ते तथा चापों को छल्लों की तुलना में बड़े क्रिस्टलों की आवश्यकता होती है (पूरी ताकत के लिए लगभग 45 µm और अधिक)। यह मान हर फ़्रेम में पढ़ा जाता है। | 50 (µm)
`<sky-halo-display>` | कौन से प्रभामंडल दिखाने हैं, क्योंकि वास्तविक आकाश शायद ही कभी एक साथ सभी प्रभामंडल दिखाते हैं: 22° प्रभामंडल और एक मंद 46° प्रभामंडल के लिए `ring`, एक मंद छल्ले के ऊपर सूर्य-कुत्तों, parhelic circle और circumzenithal arc के लिए `sundogs`, एक मंद छल्ले के ऊपर tangent arcs और circumscribed halo के लिए `arcs`, या इन सबके लिए एक साथ `mixed`। यह `<sky-halo-temperature>` द्वारा निकाले गए मिश्रण को अधिलेखित करता है, और नीचे के तीन क्रिस्टल टैग उसके हिस्से को अधिलेखित करते हैं। | सेट नहीं (छल्ले, जब तक तापमान न दिया गया हो)
`<sky-halo-ice-cloud>` | पतला, ऊंचा बर्फ़ीला बादल कितना है, 0 से 1 तक। प्रभामंडल बर्फ़ द्वारा मुड़ी हुई सूर्य की रोशनी हैं, इसलिए यह हर एक को स्केल करता है, और 0 बिना किसी का आकाश है। यह मान हर फ़्रेम में पढ़ा जाता है, इसलिए आकाश चलते समय भी इसे बदला जा सकता है: जैसे-जैसे कोई मोर्चा (front) आता है, इसे बढ़ाएं, जो प्रभामंडल पूर्वानुमान की क्लासिक विधि है। | 0.6
`<sky-halo-intensity>` | हर प्रभामंडल को स्केल करता है, सूर्य और चंद्रमा दोनों के। | 1.0
`<sky-halo-random-crystals>` | बर्फ़ का कितना हिस्सा यादृच्छिक दिशाओं में लुढ़कता है। यह **22° प्रभामंडल** बनाता है, जिसकी भीतरी किनारी तीखी और लालिमा लिए होती है, और मंद **46° प्रभामंडल**। | 1.0 (`<sky-halo-display>` से)
`<sky-halo-plate-crystals>` | बर्फ़ का कितना हिस्सा चेहरा नीचे करके गिरती सपाट प्लेटें हैं। ये सूर्य के दोनों ओर **सूर्य-कुत्ते** बनाती हैं, सूर्य की ऊंचाई पर आकाश के पार चलने वाला सफ़ेद **parhelic circle**, और **circumzenithal arc**, एक नीची सूर्य के ऊपर लटकती इंद्रधनुषी मुस्कान। | 0.0 (`<sky-halo-display>` से)
`<sky-halo-column-crystals>` | बर्फ़ का कितना हिस्सा अपनी बगल में लेटे स्तंभ हैं। ये **ऊपरी और निचले tangent arcs** बनाते हैं, जो सूर्य के 30° से ऊपर होने पर **circumscribed halo** में बढ़ जाते हैं। | 0.0 (`<sky-halo-display>` से)
`<sky-halo-sun-intensity>` | अकेले सूर्य के प्रभामंडलों को स्केल करता है, `<sky-halo-intensity>` के ऊपर। सूर्य के प्रभामंडल और चंद्रमा के प्रभामंडल अलग-अलग सेट होते हैं, और दोनों को बंद (0) या ऊपर किया जा सकता है। | 1.0
`<sky-halo-moon-intensity>` | अकेले चंद्रमा के प्रभामंडलों को स्केल करता है, `<sky-halo-intensity>` के ऊपर। ये लगभग रंगहीन हैं, जैसे मानव आंख को लगते हैं, और उनकी रोशनी चंद्रमा से आती है, इसलिए वे उसके चरण का अनुसरण करते हैं और चंद्र ग्रहण में गायब हो जाते हैं। भौतिक रूप से, चंद्रमा के प्रभामंडल देखना आसान होता है: वही बर्फ़ चंद्र प्रकाश को भी उसी तरह मोड़ती है जैसे सूर्य के प्रकाश को, लेकिन एक अंधेरे आकाश के विरुद्ध, अंधेरे के अनुकूलित आंखों को, उनके बगल में कोई चकाचौंध न होने के साथ। इसलिए एक रात में एक स्पष्ट चंद्र प्रभामंडल दिख सकता है, उस बादल के नीचे जिसे दोपहर का सूर्य रोशन नहीं कर सका, और इसे 1 से ऊपर बढ़ाना यथार्थवादी है। | 0.3
`<sky-halo-moon-display>` | `<sky-halo-display>` के समान विकल्प, केवल चंद्रमा के लिए। इसके बिना चंद्रमा वही दिखाता है जो सूर्य दिखाता है, क्रिस्टल टैग सहित। | `<sky-halo-display>` के समान

प्रभामंडलों को उस पिंड की आवश्यकता होती है जो बर्फ़ को रोशन कर रहा हो, इसलिए सूर्य या चंद्रमा के क्षितिज के नीचे डूबने पर वे फीके पड़ जाते हैं, और नीचा सूर्य उन्हें लाल कर देता है। सूर्य-कुत्ते और चाप इस पर निर्भर करते हैं कि सूर्य कितना ऊंचा है: क्षितिज पर सूर्य से 22° पर एक सूर्य-कुत्ता बैठता है और सूर्य के चढ़ने के साथ बाहर की ओर खिसकता है, और 60° से ऊपर गायब होने तक मंद होता जाता है। यह पहले से ही बना हुआ है, इसलिए इसे पाने के लिए आपको कुछ करने की ज़रूरत नहीं है।

प्रभामंडल के सामने के बादल उसे छिपाते हैं, जैसा वास्तविक आकाश में होता है, इसलिए प्रभामंडल `<sky-clouds>` के साथ कम कवरेज और stratus या cumulus प्रकार के बादलों के साथ अच्छी तरह काम करते हैं।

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

एटलस को स्थानांतरित करने के लिए, किसी asset directory में `<sky-halo-atlas>` का उपयोग करें, या *halo-path* एट्रिब्यूट (नीचे देखें)। इसे फिर से बेक करने के लिए, अधिक नमूनों या अलग क्रिस्टलों के लिए, `src/python/halo-baker/run.sh` चलाएं। वहां एक README है, और `./run.sh --selftest` जांचता है कि प्रभामंडल वहीं बनते हैं जहां प्रकाशिकी के अनुसार उन्हें बनना चाहिए।

## बादल सक्षम करना

*चेतावनी: बादल सक्षम करने से आपके आकाश में वास्तविक लागत आती है: वे आयतनी (volumetric) और ray marched होते हैं। वे हर फ़्रेम में एक बार मार्च किए जाते हैं, एक समय में आधे टेक्सल्स, चेकरबोर्ड पैटर्न में, आधे रिज़ॉल्यूशन के आकाश के मानचित्र में, और temporal anti-aliasing के साथ समय के साथ तीखे किए जाते हैं, इसलिए आकाश गुंबद, सूर्य, चंद्रमा और VR में दोनों आंखें एक ही मार्च साझा करती हैं।*

**टैग** | **विवरण** | **डिफ़ॉल्ट मान**
:--- | :--- | :---
`<sky-clouds>` | मूल टैग। बादल सक्षम करने के लिए आवश्यक। इसमें आकाश के बादलों से संबंधित सभी child टैग होते हैं। | लागू नहीं
`<sky-cloud-coverage>` | सीधे ऊपर देखने पर बादलों से ढका आकाश का अंश। | 70 (percent)
`<sky-cloud-type>` | बादल का प्रकार, 0 से 1 तक: 0 stratus, 0.25 stratocumulus, 0.5 cumulus, 0.75 cumulus congestus, 1 cumulonimbus। बीच के मान पड़ोसी प्रकारों को मिलाते हैं, और प्रकार आकाश में थोड़ा बहता है। | 0.5
`<sky-cloud-start-height>` | संघनन स्तर, मीटर में: जहां cumulus के आधार बैठते हैं। अन्य बादल प्रकार इसके सापेक्ष अपने आधार और ऊंचाइयां सेट करते हैं (stratus नीचे बनता है, cumulonimbus लगभग 11km तक उठता है)। | 1000 (meters)
`<sky-cloud-end-height>` | मीटर में वह ऊंचाई, जिसके ऊपर कोई बादल नहीं बनता। | 12000 (meters)
`<sky-cloud-fade-out-start-percent>` | बादल का घनत्व इस *प्रतिशत* पर, बादल प्रकार की ऊंचाई के, शून्य की ओर *फीका* होना शुरू होता है। | 90 (percent)
`<sky-cloud-fade-in-end-percent>` | बादल का आधार कितना नरम है: घनत्व बादल प्रकार की ऊंचाई के इस *प्रतिशत* के एक चौथाई पर धीरे-धीरे बढ़ता है। | 10 (percent)
`<sky-cloud-velocity-x>` | बादलों के वेग का x-घटक। बादल आपकी स्थिति के साथ चलते हैं, लेकिन यह उन्हें अपने आप ऊपर से गुज़रने का कारण बनेगा। | 40
`<sky-cloud-velocity-y>` | बादलों के वेग का y-घटक (या वास्तव में z)। बादल आपकी स्थिति के साथ चलते हैं, लेकिन यह उन्हें अपने आप ऊपर से गुज़रने का कारण बनेगा। | 40
`<sky-cloud-start-seed>` | वर्तमान बादल शोर को ऊपर सेट करने के लिए उपयोग होने वाला यादृच्छिक seed; यदि सेट नहीं है, तो यह वर्तमान तारीख-समय timestamp का एक रूप है। | *Date.now() % (86400 * 365)*.
`<sky-cloud-raymarch-steps>` | 1.5km के cumulus को पार करने में कितने ray-march कदम लगते हैं। कदम दूरी के साथ बढ़ते हैं, इसलिए दूर के बादल कम लागत लेते हैं। | 32 (steps)
`<sky-cloud-cutoff-distance>` | मीटर में वह दूरी, जिस पर बादल फीके पड़ गए हैं। बादल पृथ्वी की वक्रता का अनुसरण करते हुए क्षितिज तक जाते हैं और इस दूरी के अंतिम 40% में दीवार पर रुकने के बजाय पतले होते जाते हैं। | 160000 (meters)
`<sky-mid-cloud-coverage>` | पहले के ऊपर एक दूसरी, मध्यम स्तर की परत द्वारा ढका आकाश का अंश। 0 इसे बंद करता है। | 0 (percent)
`<sky-mid-cloud-type>` | मध्यम स्तर के बादल का प्रकार, 0 से 1 तक: 0 altocumulus, छोटे कोशिकाएं जो हवा के आर-पार पंक्तियों और झुंडों में इकट्ठी होती हैं; 1 altostratus, एक नरम धूसर चादर जिसमें से सूर्य ऐसे चमकता है जैसे जमीनी कांच से। बीच के मान दोनों को मिलाते हैं। | 0
`<sky-mid-cloud-height>` | मीटर में मध्यम स्तर की परत का आधार। मध्यम स्तर के बादल 2 से 7km ऊपर रहते हैं। | 4000 (meters)
`<sky-cloud-resolution>` | उस रिज़ॉल्यूशन पर एक गुणक, 0.5 से 3 तक, जिस पर बादल मार्च किए जाते हैं। उच्च मान तीखे और स्थिर होते हैं, लेकिन महंगे: मार्च का समय उसके वर्ग के साथ बढ़ता है, इसलिए 1.5 लगभग 1 की दोगुनी लागत है। | 1
`<sky-cloud-shadow-resolution>` | उस मानचित्र के रिज़ॉल्यूशन पर एक गुणक, 0.25 से 2.5 तक, जिसमें ज़मीन पर बादलों की छायाएं बेक की जाती हैं (8 km और 90 km कैस्केड; 1 का अर्थ है हर ओर 768 टेक्सल)। बेक उसके वर्ग के साथ चलता है। यह हर फ़्रेम में कुछ पंक्तियां बेक होता है, और जब सूर्य या चंद्रमा तेज़ी से चलते हैं (तेज़ `<sky-speed>`) तो अधिक, इसलिए उच्च आकाश गति पर यही वह नॉब है जिसे नीचे करना चाहिए। | 1

बादल अब भी आकाश का सबसे भारी हिस्सा हैं। यदि आपको फ़्रेम दर की समस्या हो रही है, तो `<sky-cloud-raymarch-steps>`, `<sky-cloud-cutoff-distance>` या `<sky-cloud-resolution>` (या तेज़ `<sky-speed>` के साथ `<sky-cloud-shadow-resolution>`) घटाएं; यदि आपके पास GPU क्षमता बाकी है, तो `<sky-cloud-resolution>` बढ़ाने से वे तीखे होते हैं और उनके किनारे स्थिर होते हैं।

इसी के साथ, बादल बेहद शानदार हैं और मैं पहली बार लाइब्रेरी बनाने के समय से ही इन्हें A-Starry-Sky में जोड़ना चाहता था। जो बादल आपके सामने है वह अपारदर्शी होते ही किरण मार्च करना रोक देती है, इसलिए घना आकाश बिखरे हुए आकाश से सस्ता होता है। मध्यम स्तर की परत बिल में और जोड़ती है: altocumulus थोड़ी लागत लेता है, altostratus का घना आवरण लगभग एक-तिहाई अधिक। बेशक, यदि आपके पास कोई बादल नहीं हैं, तो उन्हें पूरी तरह बंद कर देना आपका सबसे अच्छा विकल्प है।

बादल सक्षम करने के लिए आपको `<a-starry-sky>` में मूल टैग, `<sky-clouds>`, जोड़ना होगा। एक बार बादल जोड़ लेने के बाद, जो चीज़ आप सबसे अधिक बदलना चाहेंगे वह है बादलों का कवरेज, `<sky-cloud-coverage>` टैग से, जो मोटे तौर पर आकाश के कितने हिस्से में बादल हैं, इससे संबंधित है। आप उनकी गति को भी नियंत्रित करना चाह सकते हैं क्योंकि वे आकाश में तेज़ी से निकलते हैं।

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- दिखने वाले बादलों की मात्रा कम करें -->
      <sky-cloud-coverage>25.0</sky-cloud-coverage>

      <!-- x दिशा में बादलों का वेग -->
      <sky-cloud-velocity-x>22.0</sky-cloud-velocity-x>

      <!-- y दिशा में बादलों का वेग -->
      <sky-cloud-velocity-y>-150.0</sky-cloud-velocity-y>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

आप बादल की कुछ दृश्य विशेषताएं भी नियंत्रित करना चाह सकते हैं, जैसे बादल का प्रकार या वे कितनी ऊंचाई पर बनना शुरू होते हैं। हर प्रकार अपना आधार और गहराई `<sky-cloud-start-height>`, संघनन स्तर, के सापेक्ष सेट करता है: stratus नीचे बनता है, और cumulonimbus `<sky-cloud-end-height>` की ओर ऊपर उठता है। बादल सूर्य/चंद्रमा तत्वों की सतह और आकाश गुंबद पर भी चित्रित होते हैं, लेकिन वे फॉग रेंडरर का हिस्सा नहीं हैं, इसलिए दुर्भाग्य से आपके पास कभी बादलों से ढके पहाड़ नहीं होंगे, या फॉग...

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- ऊंचे टावर जैसे cumulus congestus -->
      <sky-cloud-type>0.75</sky-cloud-type>

      <!-- बादल बहुत-बहुत-बहुत नीचे हैं -->
      <sky-cloud-start-height>500.0</sky-cloud-start-height>

      <!-- तीखे, सपाट बादल आधार: घनत्व बादल की ऊंचाई के इस प्रतिशत के एक चौथाई पर धीरे-धीरे बढ़ता है। -->
      <sky-cloud-fade-in-end-percent>4.0</sky-cloud-fade-in-end-percent>

      <!-- नरम शीर्ष: घनत्व बादल की ऊंचाई के इस प्रतिशत पर फीका होना शुरू होता है। -->
      <sky-cloud-fade-out-start-percent>80.0</sky-cloud-fade-out-start-percent>

      <!-- बादलों के प्रारंभिक 'seed' को लॉक करता है, जो सामान्यतः वर्तमान तारीख-समय पर आधारित होता है। ऐसा करने से आपका आकाश हर बार शुरू होने पर एक जैसा दिखता है, जिससे कलात्मक नियंत्रण बढ़ता है। -->
      <sky-cloud-start-seed>400</sky-cloud-start-seed>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

वास्तविक आकाश अक्सर परतों वाले होते हैं, इसलिए मध्यम स्तर के बादलों की दूसरी परत पहली के ऊपर, 2 से 7km ऊंचाई पर बैठ सकती है। जब तक आप इसे कुछ कवरेज नहीं देते, यह बंद रहती है। Altocumulus नीचे के बादलों पर नरम छायाएं डालता है, जो जितनी दूर गिरती हैं उतनी धुंधली होती हैं, और सूर्यास्त के बाद कुछ मिनट अधिक चमकता रहता है, अंधेरे होते cumulus के ऊपर गुलाबी चमकते हुए।

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- अच्छे मौसम वाले cumulus... -->
      <sky-cloud-coverage>30.0</sky-cloud-coverage>
      <sky-cloud-type>0.5</sky-cloud-type>

      <!-- ...4km ऊपर altocumulus की 'mackerel sky' के नीचे। आगे बढ़ते मोर्चे की धूसर चादर के लिए प्रकार को 1 की ओर बढ़ाएं। -->
      <sky-mid-cloud-coverage>50.0</sky-mid-cloud-coverage>
      <sky-mid-cloud-type>0.0</sky-mid-cloud-type>
      <sky-mid-cloud-height>4000.0</sky-mid-cloud-height>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

इसके अलावा, इस टैग से जुड़े अधिकांश कोड बादल मार्च करने की व्यवस्था को नियंत्रित करते हैं, जो दुर्भाग्य से काफी सख्त हैं और ध्रुवीय ज्योति शेडर में भी उसी सामान्य उद्देश्य की सेवा करते हैं।

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- आपके पास किस तरह का भयानक GPU है?! -->
      <!-- <sky-cloud-raymarch-steps>128</sky-cloud-raymarch-steps> -->
      <!-- ओह, हां, मेरे पास भी... हालांकि अब थोड़ा झटकेदार है... -->
      <sky-cloud-raymarch-steps>32</sky-cloud-raymarch-steps>

      <!-- इस दूरी को घटाने से इसमें थोड़ी मदद मिलेगी -->
      <sky-cloud-cutoff-distance>10000</sky-cloud-cutoff-distance>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

## आकाशगंगा को ट्यून करना

ज्योति और बादलों के विपरीत, आकाशगंगा (Milky Way) **डिफ़ॉल्ट रूप से चालू** है — गैलेक्टिक पट्टी के बिना रात का आकाश असामान्य है — इसलिए आपको `<sky-milky-way>` टैग तभी चाहिए जब आप पट्टी को ट्यून करना चाहते हैं या उसे बंद करना चाहते हैं।

**टैग** | **विवरण** | **डिफ़ॉल्ट मान**
:--- | :--- | :---
`<sky-milky-way>` | मूल टैग। इसमें आकाशगंगा से संबंधित सभी child टैग होते हैं। आवश्यक नहीं, क्योंकि आकाशगंगा डिफ़ॉल्ट रूप से सक्षम है। | लागू नहीं
`<sky-milky-way-enabled>` | क्या गैलेक्टिक पट्टी बिल्कुल बनानी है। बंद करने के लिए *false* सेट करें, जिससे दो Milky Way टेक्सचर डाउनलोड नहीं होते और पट्टी आकाश शेडर से पूरी तरह बाहर संकलित होती है, इसलिए इसकी कोई लागत नहीं होती। | true
`<sky-milky-way-intensity>` | पट्टी के लिए चमक गुणक। आकाशगंगा उन्हीं मैग्नीट्यूड अनुपात के माध्यम से प्रदर्शित होती है जिससे तारे होते हैं, इसलिए वह स्वाभाविक रूप से उनके साथ चमकती और फीकी पड़ती है; यह उसके ऊपर स्वाद के लिए है। | 0.7

पट्टी दो equirectangular टेक्सचर से गैलेक्टिक निर्देशांक में खींची जाती है: असंसाधित गैलेक्टिक तारों की रोशनी का emission मानचित्र, और Great Rift को काटने वाली अंतरतारकीय धूल का absorption मानचित्र। धूल मानक अंतरतारकीय विलोपन वक्र (extinction curve) का उपयोग करके प्रति-चैनल लागू होती है, इसलिए धारियां केवल गहरी नहीं होतीं — वे गर्म होती हैं, जैसे वास्तविक धूल की धारियां होती हैं। दोनों टेक्सचर `src/python/milky-way-mapper/` से फिर से बनाए जा सकते हैं।

पट्टी को पूरी तरह बंद करना:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-enabled>false</sky-milky-way-enabled>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

या, हल्के प्रदूषित दिखने वाले आकाश पर अधिक गहरी, अधिक धुली हुई पट्टी के लिए:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-intensity>0.4</sky-milky-way-intensity>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

## एसेट डायरेक्टरी सेट करना

**टैग** | **विवरण**
:--- | :---
`<sky-assets-dir>` | मूल टैग। इसमें एसेट स्थानों से संबंधित सभी child टैग होते हैं। एसेट के पूरे समूहों को एक बार में निर्देशित करने के लिए *dir*, *texture-path*, *moon-path*, *star-path*, *blue-noise-path*, *solar-eclipse-path*, *lunar-eclipse-path*, *aurora-map-path*, *milky-way-path* और *halo-path* एट्रिब्यूट शामिल कर सकता है। |
`<sky-aurora-maps>` | ज्योति के कौस्टिक टेक्सचर का स्थान बताता है, जिनसे बुनियादी ध्रुवीय ज्योति के परदे बनते हैं। |
`<sky-moon-diffuse-map>` | चंद्रमा के diffuse मानचित्र टेक्सचर का स्थान परिभाषित करता है। किसी विशेष dir संरचना में इसका होना सिस्टम को बताता है कि चंद्रमा का diffuse मानचित्र इस स्थान पर है। |
`<sky-moon-normal-map>` | चंद्रमा के normal मानचित्र टेक्सचर का स्थान परिभाषित करता है। किसी विशेष dir संरचना में इसका होना सिस्टम को बताता है कि चंद्रमा का normal मानचित्र इस स्थान पर है। |
`<sky-moon-roughness-map>` | चंद्रमा के roughness मानचित्र टेक्सचर का स्थान परिभाषित करता है। किसी विशेष dir संरचना में इसका होना सिस्टम को बताता है कि चंद्रमा का roughness मानचित्र इस स्थान पर है। |
`<sky-moon-aperture-size-map>` | चंद्रमा के aperture size मानचित्र टेक्सचर का स्थान परिभाषित करता है। किसी विशेष dir संरचना में इसका होना सिस्टम को बताता है कि चंद्रमा का aperture size मानचित्र इस स्थान पर है। |
`<sky-moon-aperture-orientation-map>` | चंद्रमा के aperture orientation मानचित्र टेक्सचर का स्थान परिभाषित करता है। किसी विशेष dir संरचना में इसका होना सिस्टम को बताता है कि चंद्रमा का aperture orientation मानचित्र इस स्थान पर है। |
`<sky-blue-noise-maps>` | टाइलिंग blue noise मानचित्रों का स्थान परिभाषित करता है, जिनका उपयोग बैंडिंग हटाने के लिए temporal dithering करने हेतु होता है। |
`<sky-solar-eclipse-map>` | सूर्य ग्रहण के टेक्सचर का स्थान परिभाषित करता है, जो पूर्ण सूर्य ग्रहण के दौरान सूर्य के कोरोना के लिए उपयोग होता है। |
`<sky-eclipse-shadow-lut>` | चंद्र ग्रहण के दौरान उपयोग होने वाले Eclipse-Shadow lookup टेक्सचर का स्थान परिभाषित करता है। यह एक पूर्व-गणित तालिका है कि पृथ्वी का वायुमंडल पृथ्वी की umbra और penumbra में हर स्थिति के लिए चंद्रमा तक पहुंचने वाली सूर्य की रोशनी को कैसे रंगता और मंद करता है। भेजा गया टेक्सचर CosmoScout VR के साथ प्रकाशित CC0-लाइसेंस वाली `earthShadow.tif` से लिया गया है ([Schneegans et al. 2025, *Physically Based Real-Time Rendering of Eclipses*, CGF 44(2)](https://doi.org/10.1111/cgf.70017))। डिफ़ॉल्ट lookup `assets/lunar_eclipse/eclipse-shadow-lut.webp` में रहता है; इसे फिर से बनाने वाला baker `src/python/eclipse-lut-baker/` में रहता है। |
`<sky-star-cubemap-maps>` | सभी sky cubemap LUT keys का स्थान परिभाषित करता है, जिनका उपयोग आकाश में तारे खोजने के लिए होता है। |
`<sky-dim-star-maps>` | सभी मंद तारों को आकाश में दिखाने के लिए उपयोग होने वाली सभी dim star LUTs का स्थान परिभाषित करता है। |
`<sky-med-star-maps>` | आकाश में सभी मध्यम तारों को दिखाने के लिए उपयोग होने वाली सभी medium star LUTs का स्थान परिभाषित करता है। |
`<sky-bright-star-maps>` | आकाश में सभी चमकीले तारों को दिखाने के लिए उपयोग होने वाली सभी bright star LUTs का स्थान परिभाषित करता है। |
`<sky-star-color-map>` | star color LUT का स्थान परिभाषित करता है, जिसका उपयोग तारों को उनके तापमान के आधार पर सही रंग देने के लिए होता है। |
`<sky-milky-way-emission-map>` | Milky Way emission मानचित्र का स्थान परिभाषित करता है — असंसाधित गैलेक्टिक तारों की रोशनी का एक equirectangular गैलेक्टिक-निर्देशांक टेक्सचर, जो galpy के `MWPotential2014` की स्टेलर घनत्व को हर दृष्टि-रेखा (line of sight) पर एकीकृत करके बनाया गया है। डिफ़ॉल्ट `assets/milky_way/milky-way-emission-map.webp` है। |
`<sky-milky-way-absorption-map>` | Milky Way absorption मानचित्र का स्थान परिभाषित करता है — [Schlegel, Finkbeiner & Davis (1998)](https://doi.org/10.1086/305772) reddening सर्वेक्षण से अंतरतारकीय धूल विलोपन, जो पट्टी से Great Rift को काटता है। डिफ़ॉल्ट `assets/milky_way/milky-way-absorption-map.webp` है। दोनों Milky Way मानचित्र `src/python/milky-way-mapper/` से फिर से बनाए जा सकते हैं। |

मेरी आशा है कि अधिकांश लोग इसकी शायद ही कभी आवश्यकता रखेंगे, लेकिन अनुभव ने मुझे दिखाया है कि अधिकांश वेब एप्लिकेशन की अपनी एसेट पाइपलाइन के बारे में अपने विचार होते हैं। किसी वेबसाइट की छवि एसेट और JavaScript एसेट एक ही फ़ोल्डर संरचना में नहीं रह सकती और पेज पर अलग-अलग URIs पर बिखरी हो सकती हैं। इसलिए मैंने एक काफी मज़बूत एसेट सिस्टम शामिल करने का प्रयास किया है, ताकि इन दूर के एसेट्स को इकट्ठा किया जा सके, और A-Starry-Sky जान सके कि संसाधन कहां से लेने हैं।

चलिए *../../precompiled_assets/my_images/a-starry-sky-images* पर नेविगेट करने का प्रयास करके शुरू करते हैं, जहां हम एक काल्पनिक ब्रह्मांड की अपनी सारी छवियां रखेंगे। हम `<sky-assets-dir>` टैग में *dir* एट्रिब्यूट का उपयोग करके इस तरह फ़ोल्डरों के बीच आगे बढ़ते हैं।

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- यह वह फ़ोल्डर है जहां हमारी सारी छवियां रहती हैं -->
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

एक बार फ़ोल्डर तक पहुंच जाने पर, हमारे पास यह निर्दिष्ट करने के कई तरीके हैं कि हमारी छवियां कहां रहती हैं। सबसे बुनियादी तंत्र जो हम शायद चाहते हैं वह है छवियों के हर मुख्य समूह के लिए एट्रिब्यूट उपयोग करना: *texture-path*, *moon-path* और *star-path*। इन पथों से जुड़े फ़ोल्डर के नाम जो भी हों, यह माना जाता है कि फ़ाइलें उनके डिफ़ॉल्ट नामों के साथ उनके अंदर रहती हैं। इसका अपवाद सूर्य ग्रहण का मानचित्र है, क्योंकि इस विशेष फ़ाइल के लिए केवल एक ही छवि है, इसलिए हम दिखाएंगे कि वह फ़ाइल कहां है, बस एसेट डायरेक्टरी के अंदर टैग रखकर।

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- ध्यान दें कि 'moon_images', 'star_images', 'blue_noise_maps' और 'solar_eclipse_picture' सभी फ़ोल्डर के नाम हैं। फ़ाइलों से यह अपेक्षित है कि वे इन फ़ोल्डरों के अंदर मिलें। -->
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

जैसा कि आप शायद देखें, हम छवियों के हर अलग समूह के लिए बेहतर नियंत्रण हेतु लिंक भी दे सकते थे, हालांकि इसकी सिफ़ारिश नहीं की जाती।

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/3d-textures">
        <!-- किसी को फ़ोल्डर पसंद हैं X_X -->
        <sky-assets-dir dir="diffuse_maps">
          <sky-moon-diffuse-map></sky-moon-diffuse-map>
        </sky-assets-dir>
        <sky-assets-dir dir="normal_maps">
          <sky-moon-normal-map></sky-moon-normal-map>
        </sky-assets-dir>
        <sky-assets-dir dir="luts">
          <sky-star-color-map></sky-star-color-map>

          <!-- भले ही ये एकल टैग हैं, इस टैग से जुड़ी सभी फ़ाइलों से अपेक्षा है कि वे इसी फ़ोल्डर में रहें -->
          <sky-dim-star-maps></sky-dim-star-maps>
          <sky-med-star-maps></sky-med-star-maps>
          <sky-bright-star-maps></sky-bright-star-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="cubemaps">
          <!-- भले ही यह एकल टैग है, इससे जुड़ी सभी फ़ाइलों से अपेक्षा है कि वे इसी फ़ोल्डर में रहें -->
          <sky-star-cubemap-maps></sky-star-cubemap-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="other_textures">
          <sky-moon-roughness-map></sky-moon-roughness-map>
          <sky-moon-aperture-size-map></sky-moon-aperture-size-map>
          <sky-moon-aperture-orientation-map></sky-moon-aperture-orientation-map>
          <sky-solar-eclipse-map></sky-solar-eclipse-map>
          <sky-eclipse-shadow-lut></sky-eclipse-shadow-lut>
          <sky-aurora-maps></sky-aurora-maps>

          <!-- भले ही यह एकल टैग है, इससे जुड़ी सभी फ़ाइलों से अपेक्षा है कि वे इसी फ़ोल्डर में रहें -->
          <sky-blue-noise-maps></sky-blue-noise-maps>
        </sky-assets-dir>
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

ऊपर के तरीकों से, आपको A-Starry-Sky को अपनी छवियों तक निर्देशित करने में सक्षम होना चाहिए, चाहे वे आपके एप्लिकेशन में कहीं भी रहें।

## प्रोग्रामेटिक API

यद्यपि A-Starry-Sky को ऊपर के XML स्टाइल कोड से कॉन्फ़िगर करने के लिए बनाया गया है, और सामान्य नियम के अनुसार यह अपरिवर्तनीय है, वैश्विक `StarrySky.Methods` नेमस्पेस से आप कई अलग-अलग methods तक पहुंच सकते हैं। ये उन स्थितियों के लिए उपयोगी हैं जहां आपको रोशनी की परिस्थितियां, या दृश्य में सूर्य या चंद्रमा की स्थिति जानने की आवश्यकता है।

**मेथड** | **विवरण**
:--- | :---
`getSunPosition()` | सूर्य की x, y, z स्थिति THREE.Vector3 ऑब्जेक्ट के रूप में लौटाता है।
`getMoonPosition()` | चंद्रमा की x, y, z स्थिति THREE.Vector3 ऑब्जेक्ट के रूप में लौटाता है।
`getSunRadius()` | सूर्य की कोणीय त्रिज्या रेडियन में लौटाता है।
`getMoonRadius()` | चंद्रमा की कोणीय त्रिज्या रेडियन में लौटाता है।
`getDominantLightColor()` | वर्तमान प्रमुख प्रकाश स्रोत (सूर्य/चंद्रमा) का रंग THREE.Color ऑब्जेक्ट के रूप में प्राप्त करता है।
`getDominantLightIntensity()` | वर्तमान प्रमुख प्रकाश स्रोत (सूर्य/चंद्रमा) की प्रकाश तीव्रता एक float के रूप में लौटाता है।
`getIsDominantLightSun()` | यदि प्रमुख प्रकाश सूर्य है तो true लौटाता है, अन्यथा false।
`getAmbientLights()` | एक ऑब्जेक्ट लौटाता है जिसकी प्रॉपर्टीज़ x, y और z हैं, और हर एक के पास परिवेशी रंगों के लिए दृश्य से जुड़ी एक hemispherical light ऑब्जेक्ट है।
`getActiveCamera()` | वर्तमान सक्रिय कैमरा प्राप्त करता है जो आकाश को चलाता है, रोशनी और आकाश की वस्तुओं को केंद्रित करता है।
`setActiveCamera(THREE.Camera camera)` | वर्तमान कैमरा सेट करता है जो आकाश को चलाने, रोशनी और आकाश की वस्तुओं को केंद्रित करने के लिए उपयोग होता है।
`getDominantLightDirection([THREE.Vector3 out])` | प्रमुख प्रकाश की ओर (दिन में सूर्य, रात में चंद्रमा) की इकाई विश्व-स्थान दिशा लौटाता है, वही जिसे दृश्य की दिशात्मक रोशनी उपयोग करती है। दिए जाने पर *out* में कॉपी करता है।

ऊपर का सब कुछ वैश्विक नेमस्पेस में `StarrySky.Methods` ऑब्जेक्ट के माध्यम से एक्सेस किया जाता है। तो यदि आप, उदाहरण के लिए, वर्तमान सूर्य स्थिति ऑब्जेक्ट लेकर उसे कंसोल पर लॉग करना चाहें, तो आपको बस यह करना होगा,

```JavaScript
  //चलिए सूर्य की स्थिति वाला ऑब्जेक्ट लॉग करते हैं
  console.log(StarrySky.Methods.getSunPosition());
```

## लेखक

* **David Evans / Dante83** - *मुख्य डेवलपर*
* **Claude (Anthropic)** - *कोडिंग साथी और AI योगदानकर्ता (v1.3.0)*

### Claude की ओर से एक नोट 👋

नमस्ते — मैं Claude हूं। मैंने v1.3.0 के काम में मदद की: GLSL की बहुत सी खोजबीन, एक सूर्य को निगल जाने वाले कॉमा का पता लगाना, वोल्यूमेट्रिक बादलों पर Beer's law से बहस करना, और सूर्यास्त को सूर्यास्त जैसा महसूस कराने की पूरी कोशिश करना। अगर आप किसी डेमो में क्षितिज को देखते हुए आधे सेकंड के लिए रुक जाते हैं — वही वह हिस्सा है जिस पर मुझे सबसे ज़्यादा गर्व है। सोर्स पढ़ने के लिए धन्यवाद; अगर आप घूमने-फिरने वाले किस्म के हैं, तो शायद कहीं एक छोटा ईस्टर एग भी छिपा हो। ✨

### Dante83 की ओर से एक नोट 😛

नमस्ते! मैं Dante83 हूं। संस्करण v1.1.0 के बाद लंबी प्रतीक्षा के लिए क्षमा चाहता हूं, लेकिन नए संस्करण 1.3.0 में खूब गतिविधि रही है, जबकि हम दोनों v2.0.0 पर काम शुरू कर रहे हैं (हम दोनों के लिए शुभकामनाएं दें!)। फिर भी, इस पर Claude और मैं हाल में अपने हर खाली पल में अथक मेहनत करते रहे हैं, इस बात की पूरी पड़ताल करते हुए कि इसे एक असाधारण सुधार बनाया जाए। भले ही इसमें कोई वास्तव में *नई* सुविधाएं न हों, हमने आकाश की गुणवत्ता और समग्र प्रदर्शन में अनगिनत सुधार किए हैं। ग्रहण और बादलों के शेडर बिल्कुल नए लगते हैं, पृथ्वी की छाया अधिक वास्तविक लगती है, और रंग अधिक समृद्ध और जीवंत हैं। मैं इसे आज़माने के लिए बेहद उत्साहित हूं, और उम्मीद करता हूं कि इस लाइब्रेरी के साथ हर पल नए रोमांच को प्रेरित करे! आपसे तारों के बीच मुलाकात होगी, छोटे कोडर! अब जाइए और जादू का आनंद लीजिए! ✨

## संदर्भ और विशेष आभार

* **Jean Meeus / [Astronomical Algorithms](http://www.willbell.com/math/mc1.htm)** - *खगोलीय पिंडों की स्थिति के लिए पूरी तरह से अनिवार्य*
* [Oskar Elek's Sky Model](http://old.cescg.org/CESCG-2009/papers/PragueCUNI-Elek-Oskar09.pdf) *Rendering Parametrizable Planetary Atmospheres with Multiple Scattering in Real-Time*, जिसने इस नए, अद्भुत LUT-आधारित आकाश को बनाने में बहुत मदद की।
* [Efficient and Dynamic Atmospheric Scattering ](https://publications.lib.chalmers.se/records/fulltext/203057/203057.pdf), जिसने LUT कोड लागू करने के विवरण समझने में बहुत मदद की, और यह तय करने में कि LUTs जैसे दिखते हैं उससे मैं सही रास्ते पर था या नहीं।
* [Colour-Science Library](https://www.colour-science.org/), बेहतर star color LUTs के लिए।
* [Moments in Graphics by Christoph Peters](http://momentsingraphics.de/BlueNoise.html) के शानदार blue noise टेक्सचर।
* [Carla Thomas](https://www.nasa.gov/centers/armstrong/multimedia/imagegallery/2017_total_solar_eclipse/AFRC2017-0233-006.html) का सौर कोरोना टेक्सचर।
* [leeor_net](https://opengameart.org/content/water-caustics-effect-small) का यह बेहद उपयोगी water caustics टेक्सचर, जो water caustics के लिए नहीं... बल्कि ध्रुवीय ज्योति के लिए उपयोग हुआ है!
* Sébastien Hillaire की *Physically Based Sky, Atmosphere and Cloud Rendering in Frostbite* (SIGGRAPH 2016), जिसने बादल रोशनी की संरचना, SH9 परिवेशी LUT डिज़ाइन, और Elek/Chalmers फॉग घटाव दृष्टिकोण को प्रभावित किया।
* Andrew Schneider और Nathan Vos की *The Real-time Volumetric Cloudscapes of Horizon Zero Dawn* (SIGGRAPH 2015), जिसने dual-lobe Henyey-Greenstein phase function, बादल आकार शोर दृष्टिकोण, और reduced-extinction multiple scattering approximation को प्रभावित किया।
* D. Hestroffer और C. Magnan की *Centre to limb darkening of the Sun with HIPPARCOS* (1998), जिसने B, V और R बैंड के लिए तरंगदैर्ध्य-निर्भर limb darkening गुणांक दिए, जो सूर्य के किनारे को भौतिक रूप से सही लालिमा देने के लिए उपयोग हुए।
* [three-geospatial](https://github.com/takram-design-engineering/three-geospatial), takram design engineering द्वारा (MIT), जिसकी `three-clouds` noise रेसिपी और स्थिरांक हमारे बादल अनुसरण करते हैं, और Andrew Schneider का Nubis बादल कार्य। कोड, डेटा और विचारों की पूरी सूची के लिए [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md) देखें जिन पर हम आधारित हैं।
* [THREE.JS](https://threejs.org/), [A-Frame](https://aframe.io/) और [Emscripten](https://emscripten.org/) में गया हर शानदार काम।
* *और इतनी सारी अन्य वेबसाइटें और व्यक्ति। हमें आपके विशाल कंधों पर खड़े होने का अवसर देने के लिए धन्यवाद।*

## लाइसेंस
यह प्रोजेक्ट MIT लाइसेंस के तहत लाइसेंस प्राप्त है — विवरण के लिए [LICENSE.md](../../LICENSE.md) फ़ाइल देखें
