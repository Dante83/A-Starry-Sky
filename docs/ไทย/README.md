[🇬🇧 English](../../README.md) · [🌍 ไทย ▾](../README.md)

# A-Starry-Sky

A-Starry-Sky คือ sky dome สำหรับ [A-Frame Web Framework](https://aframe.io/) มุ่งหมายที่จะให้ component แบบ drop-in ที่เรียบง่าย ซึ่งคุณสามารถใช้สร้างวงจรกลางวัน-กลางคืนที่สวยงามในผลงานของคุณได้

> **คำเตือน: ต้องใช้ GPU ที่มีประสิทธิภาพสูง — อย่าเปิดบนโทรศัพท์มือถือ**

**ข้อกำหนดของ GPU:** เบราว์เซอร์ของคุณต้องรายงานค่า texture unit อย่างน้อย 32 หน่วย (`MAX_TEXTURE_IMAGE_UNITS`) WebGL2 รับประกันไว้เพียง 16 และบนอุปกรณ์ที่มี 16 หน่วย บางส่วนของฉากจะไม่ถูกวาด คุณตรวจสอบได้ที่ [webglreport.com](https://webglreport.com/?v=2) ภายใต้หัวข้อ "Max Texture Image Units"

**[Live Demo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=today)** — ท้องฟ้าแบบเรียลไทม์ตามวันที่ปัจจุบันเหนือทะเลทราย

| ตัวอย่าง | คำอธิบาย |
|:---|:---|
| [Solar Eclipse](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=eclipse) | สุริยุปราคาเต็มดวงพร้อมโคโรนา |
| [Lunar Eclipse](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=lunar-eclipse) | เงาของโลกที่ตกลงบนดวงจันทร์ |
| [Christmas Star (1226 AD)](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=christmas-star) | การโคจรมาพบกันครั้งใหญ่ของดาวพฤหัสบดีและดาวเสาร์ |
| [Mars](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars) | บรรยากาศดาวอังคารแบบกำหนดเอง |
| [Custom Atmosphere](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mie-rayleigh) | ค่าการกระเจิงแบบ Mie/Rayleigh ที่แตกต่างกัน |
| [High Altitude](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude) | ท้องฟ้าจากความสูง 20 กม. |
| [Aurora Borealis](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora) | ⚠️ ใช้ GPU หนัก |
| [Light Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-light) | ⚠️ ใช้ GPU หนัก |
| [Medium Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-medium) | ⚠️ ใช้ GPU หนัก |
| [Heavy Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-heavy) | ⚠️ ใช้ GPU หนัก |
| [Layered Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=layered-clouds) | เมฆคิวมูลัสใต้ชั้นเมฆอัลโตคิวมูลัสระดับกลาง · ⚠️ ใช้ GPU หนัก |
| [Mackerel Sky](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mackerel-sky) | แผ่นเมฆอัลโตคิวมูลัสเป็นริ้วในแสงยามบ่ายแก่ · ⚠️ ใช้ GPU หนัก |
| [Overcast](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=overcast) | เมฆสเตรตัสระดับต่ำใต้ชั้นอัลโตสเตรตัสหนา · ⚠️ ใช้ GPU หนัก |
| [Building Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=storm) | เมฆก่อตัวสูงจนกลายเป็นพายุ · ⚠️ ใช้ GPU หนัก |
| [Sunset Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sunset-clouds) | ดวงอาทิตย์ยามตกส่องเมฆสองชั้นจากด้านล่าง · ⚠️ ใช้ GPU หนัก |
| [Sundogs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sundogs) | ซันด็อกและวงกลมพาร์ฮีลิกรอบดวงอาทิตย์ยามเช้า |
| [22° Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-22) | วงแหวน 22° แบบคลาสสิกรอบดวงอาทิตย์ |
| [Tangent Arcs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-arcs) | ส่วนโค้งสัมผัสบนและฮาโลล้อมรอบ |
| [Full Halo Display](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-mixed) | วงแหวน ซันด็อก และส่วนโค้งพร้อมกัน |
| [Moon Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=moon-halo) | วงแหวน 22° รอบดวงจันทร์ |
| [Milky Way](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=milky-way) | คืนเดือนดับกับทางช้างเผือกเหนือศีรษะ |
| [Great Aurora Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora-storm) | พายุแม่เหล็กโลก Kp 9 เหนือแฟร์แบงก์ส รัฐอะแลสกา · ⚠️ ใช้ GPU หนัก |

> **ใช้งานร่วมกันจะดีที่สุด:** A-Starry-Sky 1.3.0 เผยแพร่พร้อมกับ **a-water** และ **a-faraway-land** และมีคุณสมบัติบางอย่างที่สร้างขึ้นเพื่อทั้งสองตัวนี้ เงา การสะท้อน และแสงจากท้องฟ้าของทั้งสามตัวจะอ่านค่าจากท้องฟ้าเมื่อทั้งสามถูกเปิดอยู่บนหน้าเว็บเดียวกัน ทุกอย่างบนท้องฟ้าทำงานได้ด้วยตัวเอง แต่ **เงาของเมฆบนพื้นดินและทะเล การสะท้อนของเมฆ แสงท้องฟ้าที่ถูกย้อมด้วยสีของเมฆ และแสงโลกของท้องฟ้า** (ดู [Lighting The World Beneath](#การให้แสงแก่โลกใต้ท้องฟ้า)) จะให้ผลลัพธ์ที่ดีที่สุดเมื่อภูมิประเทศและน้ำของคุณมาจากสองตัวนี้ วัสดุแสงแบบ three.js ทั่วไปและ A-Frame primitives ก็ได้รับเงาของเมฆเช่นกัน แต่มีเพียง a-water และ a-faraway-land เท่านั้นที่อ่านค่าการสะท้อนของเมฆ

## ข้อกำหนดเบื้องต้น

สร้างขึ้นสำหรับ [A-Frame Web Framework](https://aframe.io/) เวอร์ชัน 1.8.0 ขึ้นไป และต้องใช้เบราว์เซอร์ที่รองรับ Web XR ด้วย

`https://aframe.io/releases/1.8.0/aframe.min.js`

## การติดตั้ง

คัดลอกไฟล์ *a-starry-sky.v1.3.1.min.js* และโฟลเดอร์ *assets* กับ *wasm* ไปยังโปรเจกต์ของคุณ จากนั้นเพิ่มสคริปต์ต่อไปนี้ลงใน HTML ของคุณ — โปรดทราบว่า `starry-sky-web-worker.js` **ไม่ได้รวมอยู่ที่นี่** แต่จะถูกอ้างอิงโดยตรงบนแท็ก `<a-starry-sky>` แทน

การ build จากซอร์ส: เวอร์ชันอยู่ในไฟล์ `src/python/version.txt` (มีเพียง `1.3.0`) แก้ไขไฟล์นี้แล้วรัน `python3 src/python/make-combined.py` ซึ่งจะสร้างไฟล์ `.js`/`.min.js` ตามเวอร์ชัน เขียนทับสำเนาเสถียร `.master.js`/`.master.min.js` และลบไฟล์ของเวอร์ชันก่อนหน้าออกจาก `dist/`

```html
<script src="https://aframe.io/releases/1.8.0/aframe.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/a-starry-sky.v1.3.1.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/wasm/interpolation-engine.js"></script>
```

เมื่อตั้งค่าการอ้างอิงเหล่านี้เรียบร้อยแล้ว ให้เพิ่มคอมโพเนนต์ `<a-starry-sky>` เข้าไปในแท็ก `<a-scene>` ของ A-Frame พร้อมอ้างอิง URL ของ sky-state web worker ดังนี้

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js"></a-starry-sky>
</a-scene>
```

โค้ดขั้นพื้นฐานนี้จะให้ท้องฟ้าที่เคลื่อนไหวตามเวลาจริงที่ละติจูดและลองจิจูดของซานฟรานซิสโก แคลิฟอร์เนีย แต่เรายังทำได้มากกว่านี้ A-Starry-Sky มาพร้อมกับแท็ก HTML แบบกำหนดเองจำนวนมากเพื่อช่วยปรับแต่ง
สถานะของท้องฟ้าของคุณ

**หมายเหตุ: กล่องท้องฟ้านี้เปลี่ยนแปลงไม่ได้ (immutable) หมายความว่าการตั้งค่าที่คุณเริ่มต้นไว้จะคงที่ตลอดบนหน้าใดหน้าหนึ่ง น่าเสียดายที่ในตอนนี้ การทำให้โค้ดเปลี่ยนแปลงได้นั้นยากเกินไป**

## การตั้งค่าตำแหน่ง

**แท็ก** | **คำอธิบาย** | **ค่าเริ่มต้น**
:--- | :--- | :---
`<sky-location>` | แท็กหลัก มีแท็กย่อย sky-latitude และ sky-longitude | N/A
`<sky-latitude>` | ตั้งค่าละติจูดของตำแหน่ง ทางเหนือของเส้นศูนย์สูตรเป็น **บวก** | 38
`<sky-longitude>` | ตั้งค่าลองจิจูดของตำแหน่ง ทางตะวันตกของ [prime meridian](https://en.wikipedia.org/wiki/Prime_meridian) เป็น **ลบ** | -122

คุณสามารถตั้งค่าท้องฟ้าให้อยู่ที่ละติจูดและลองจิจูดใดก็ได้บนโลก ตำแหน่งมีประโยชน์ในการสร้างความรู้สึกถึงฤดูกาลให้ผู้เล่น โดยการเปลี่ยนเส้นทางของดวงอาทิตย์หรือดวงจันทร์ ละติจูดยังกำหนดว่าดาวดวงใดจะมองเห็นได้บนท้องฟ้ายามค่ำคืน ทั้งละติจูดและลองจิจูดยังมีความสำคัญอย่างยิ่งต่อเหตุการณ์ที่ขึ้นอยู่กับเวลา เช่น สุริยุปราคาและจันทรุปราคา โดยเฉพาะสุริยุปราคาหากคุณต้องการสัมผัสสุริยุปราคาเต็มดวง อย่างไรก็ตาม การตั้งค่าตำแหน่งนั้นง่ายกว่าการตัดสินใจว่าจะไปที่ไหน เพียงหยิบตำแหน่งที่คุณต้องการจาก [Google Earth](https://earth.google.com/web/) หรือแหล่งแผนที่อื่น แล้วป้อนค่าลงในแท็กที่เกี่ยวข้องดังนี้

ไปนิวยอร์กกันเถอะ!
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

แล้วเพิร์ธ ออสเตรเลียล่ะ?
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

โปรดทราบว่าลองจิจูดทางตะวันตกของ [prime meridian](https://en.wikipedia.org/wiki/Prime_meridian) จะเป็นค่าลบ (เช่น นิวยอร์ก บัวโนสไอเรส)

## การตั้งค่าเวลา

**แท็ก** | **คำอธิบาย** | **ค่าเริ่มต้น**
:--- | :--- | :---
`<sky-time>` | แท็กหลัก มีแท็กย่อยทั้งหมดที่เกี่ยวข้องกับวันที่หรือเวลา | N/A
`<sky-date>` | สตริงวันที่-เวลาท้องถิ่นในรูปแบบ **ปี-เดือน-วัน ชั่วโมง:นาที:วินาที**/*2021-03-21 13:45:51* ค่าชั่วโมงใช้ระบบ 0-23 ชั่วโมง โดย 0 คือ 12 AM และ 23 คือ 11PM | วันที่ปัจจุบัน
`<sky-speed>` | ตัวคูณเวลาที่ใช้เร่งหรือชะลอการคำนวณทางดาราศาสตร์ | 1.0
`<sky-utc-offset>` | UTC-Offset ของตำแหน่งนี้ ค่าลบคือทางตะวันตกของ [prime meridian](https://en.wikipedia.org/wiki/Prime_meridian) ซึ่งตรงข้ามกับค่าลองจิจูด **โปรดทราบว่าเวลา UTC ไม่ปรับตามเวลาออมแสง (DST)** | `round(longitude / 15)`

ตั้งค่า `<sky-date>` เป็น **เวลาท้องถิ่น** ของตำแหน่งที่คุณเลือก แล้วตั้งค่า `<sky-utc-offset>` ให้ตรงกับเขตเวลานั้น ตัวอย่างเช่น นิวยอร์กซิตี้คือ UTC-4 (ฤดูร้อน) หรือ UTC-5 (ฤดูหนาว) — ระบบไม่ได้ใช้การปรับเวลาออมแสงให้โดยอัตโนมัติ

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <!-- การตั้งค่าตำแหน่งก่อนหน้านี้ -->
    <sky-location>
      <sky-latitude>40.7</sky-latitude>
      <sky-longitude>-74.0</sky-longitude>
    </sky-location>

    <!-- คุณสามารถตั้งค่า utc offset ได้ดังนี้! -->
    <sky-time>
      <sky-utc-offset>-4</sky-utc-offset>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

โปรดสังเกตว่าคุณจะเพิ่มแท็กหลัก `<sky-time>` อีกครั้ง ซึ่งมีแท็กย่อยที่เกี่ยวข้องทั้งหมดสำหรับการตั้งค่าเวลาของเรา

อย่างไรก็ตาม คุณไม่จำเป็นต้องใช้เวลาของเครื่องในเครื่องเท่านั้น ลองทำอะไรที่น่าสนใจกว่านี้อย่างการเดินทางข้ามเวลากันดีกว่า! ฉันได้ยินมาว่าจะมี [สุริยุปราคา](https://eclipse.gsfc.nasa.gov/SEgoogle/SEgoogle2001/SE2024Apr08Tgoogle.html) ที่น่าตื่นเต้นในวันที่ 8 เมษายน ปี 2024 เวลา 13:27 น. (เวลา 24 ชั่วโมง 13:27) ที่ [Del Rio, Texas](https://nationaleclipse.com/cities_total.html) ไปดูกันเถอะ!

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

คุณพลาด [Christmas Star](https://www.nasa.gov/feature/the-great-conjunction-of-jupiter-and-saturn) ไปหรือเปล่า? ไม่ใช่ ไม่ใช่ดวงนั้น ดวงในปี ค.ศ. 1226 ต่างหาก เอาล่ะ เป็นเรื่องดีที่เรามีเครื่องย้อนเวลาและตอนนี้ A-Starry-Sky ก็รองรับดาวเคราะห์แล้ว :D

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <sky-date>1226-12-26 21:00:00</sky-date>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

การเดินทางข้ามเวลานี้สนุกดี แต่คุณอาจสนใจที่จะเปลี่ยน *ความเร็ว* ของเวลาด้วย วงจรกลางวัน-กลางคืนมักจะเร็วกว่าในโลกของเกมมากกว่าในความเป็นจริง หรือคุณอาจต้องการหยุดเวลาอย่างถาวรเพื่อเก็บภาพช่วงเวลาหนึ่งสำหรับการจัดแสงของคุณ หากต้องการทำเช่นนั้น ให้เพิ่มแท็ก `<sky-speed>`

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <!-- ตอนนี้จะมีแปดวันในโลกเกมต่อหนึ่งวันในชีวิตจริง -->
      <sky-speed>8</sky-speed>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

แน่นอน หากคุณกำลังทำสิ่งนี้ในโลกที่คงอยู่ต่อเนื่อง ให้แน่ใจว่าได้คำนึงถึงการไหลของเวลาที่เร่งขึ้นเมื่อคุณสร้าง HTML อย่างไรก็ตาม การตั้งค่า HTML แบบไดนามิกสำหรับท้องฟ้าของคุณขึ้นอยู่กับคุณ

## การปรับแต่งค่าบรรยากาศ

**แท็ก** | **คำอธิบาย** | **ค่าเริ่มต้น**
:--- | :--- | :---
`<sky-atmospheric-parameters>` | แท็กหลัก มีแท็กย่อยทั้งหมดที่เกี่ยวข้องกับการตั้งค่าบรรยากาศ | N/A
`<sky-camera-height>` | ความสูงของกล้องเหนือโลก | 0.0km
`<sky-mie-directional-g>` | อธิบายว่าแสงถูกกระเจิงไปข้างหน้าโดยการกระเจิงแบบ Mie มากเพียงใด ซึ่งเป็นวงแสงสีขาวอมเหลืองที่เห็นรอบดวงอาทิตย์ เกิดจากอนุภาคขนาดใหญ่ในบรรยากาศ ยิ่งค่า mie-directional G สูง บรรยากาศจะดูมีฝุ่นมากขึ้น | 0.8
`<sky-sun-intensity>` | ความเข้มของดวงอาทิตย์ในเชเดอร์บรรยากาศ | 1367.0
`<sky-moon-intensity>` | ความเข้มของดวงจันทร์ในเชเดอร์บรรยากาศ | 29.0
`<sky-mie-beta>` | การพึ่งพาสีของการกระเจิงแสงแบบ Mie ซึ่งเป็นสาเหตุหลักของ 'แสงเรืองรอง' ใกล้ดวงอาทิตย์ การกระเจิงค่อนข้างสม่ำเสมอทุกความถี่ | rgb(4.44E-3, 4.44E-3, 4.44E-3)
`<sky-rayleigh-beta>` | การพึ่งพาสีของการกระเจิงแสงแบบ Rayleigh ซึ่งเป็นสาเหตุหลักของสีฟ้าที่กระเจิงบนท้องฟ้า สังเกตว่าช่องสีน้ำเงินมีการกระเจิงมากที่สุดตามค่าเริ่มต้น | rgb(5.8e-3, 1.35e-2, 3.31e-2)
`<sky-ozone-beta>` | การพึ่งพาสีของการกระเจิงแสงของชั้นโอโซน ซึ่งมีความสำคัญต่อสีน้ำเงินเข้มรอบพระอาทิตย์ตก | rgb(413.470734338, 413.470734338, 2.1112886E-13)
`<sky-atmosphere-height>` | ความสูงที่บรรยากาศ 'สิ้นสุด' | 80.0 km
`<sky-radius-of-earth>` | รัศมีของดาวเคราะห์หรือโลก | 6366.7 km
`<sky-rayleigh-scale-height>` | ความสูงมาตราส่วนที่ลดลงสำหรับการกระเจิงแบบ Rayleigh โดยสมมติว่าลดลงแบบเอ็กซ์โพเนนเชียล การกระเจิงแบบ Rayleigh มาจากก๊าซในบรรยากาศ จึงมีความสูงมาตราส่วนที่มากกว่ามาก | 8.4
`<sky-mie-scale-height>` | ความสูงมาตราส่วนที่ลดลงสำหรับการกระเจิงแบบ Mie โดยสมมติว่าลดลงแบบเอ็กซ์โพเนนเชียล การกระเจิงแบบ Mie มาจากอนุภาคขนาดใหญ่ จึงมักลดลงเร็วกว่า ดังนั้นจึงมีค่าตัวปรับความสูงเฉพาะที่เล็กกว่า | 1.25
`<sky-ozone-percent-of-rayleigh>` | เปอร์เซ็นต์ของโอโซนที่มีอยู่บนท้องฟ้าในขณะนี้ ซึ่งใช้กำหนดค่าการสะท้อนของโอโซนตอนพระอาทิตย์ตก | 6E-7
`<sky-moon-angular-diameter>` | เส้นผ่านศูนย์กลางเชิงมุมของดวงจันทร์ตามที่ปรากฏบนท้องฟ้า | 3.15 องศา
`<sky-sun-angular-diameter>` | เส้นผ่านศูนย์กลางเชิงมุมของดวงอาทิตย์ตามที่ปรากฏบนท้องฟ้า | 3.38 องศา
`<sky-number-of-atmospheric-lut-ray-steps>` | จำนวนขั้นตอนไปยังขอบของท้องฟ้าที่ตัวติดตามรังสี (ray tracer) ใช้เมื่อรวบรวมแสงสำหรับ atmospheric LUT | 60 ขั้นตอน
`<sky-number-of-atmospheric-lut-gathering-steps>` | จำนวนขั้นตอนเชิงมุมที่ใช้ในแต่ละจุดตามรังสีสำหรับการกระเจิงลำดับที่ k | 32 ขั้นตอน
`<sky-number-of-scattering-orders>` | จำนวนรอบการกระเจิงลำดับสูง (ลำดับที่ k) ที่จะอบลงใน inscattering LUT ค่าที่สูงขึ้นจะเพิ่มคุณภาพ แต่เสียเวลาในการอบ LUT | 4
`<sky-parameters-color-red>` | องค์ประกอบสีแดงที่ใช้ในแท็ก `<sky-rayleigh-beta>`, `<sky-mie-beta>` และ `<sky-ozone-beta>` | N/A
`<sky-parameters-color-green>` | องค์ประกอบสีเขียวที่ใช้ในแท็ก `<sky-rayleigh-beta>`, `<sky-mie-beta>` และ `<sky-ozone-beta>` | N/A
`<sky-parameters-color-blue>` | องค์ประกอบสีน้ำเงินที่ใช้ในแท็ก `<sky-rayleigh-beta>`, `<sky-mie-beta>` และ `<sky-ozone-beta>` | N/A

พารามิเตอร์ของบรรยากาศมี API ที่กว้างขวางที่สุดชุดหนึ่งในฐานโค้ดทั้งหมด แม้ว่าค่าเหล่านี้จะสามารถใช้สร้างท้องฟ้าแบบกำหนดเองสำหรับนักพัฒนาที่มีความชำนาญได้ แต่ผู้ใช้ส่วนใหญ่มักจะใช้ค่าเริ่มต้น อย่างไรก็ตาม ค่าบางค่าในส่วนนี้มีประโยชน์มากและเข้าใจได้ไม่ยาก

หนึ่งในสิ่งที่คุณอาจต้องการเปลี่ยนมากที่สุดคือขนาดของดวงอาทิตย์และดวงจันทร์ ในชีวิตจริง ดวงอาทิตย์มีเส้นผ่านศูนย์กลางเชิงมุม 0.53 องศา และดวงจันทร์มีเส้นผ่านศูนย์กลางเชิงมุม 0.50 องศา การใช้ค่าเหล่านี้ในตัวจำลองจะแสดงผลได้ใกล้เคียงกับชีวิตจริงมากขึ้น แต่ในการจำลองส่วนใหญ่มักจะเล็กเกินไป โดยเฉพาะบนอุปกรณ์ที่ไม่ใช่ VR เช่นจอมอนิเตอร์ ในการเปลี่ยนค่าเหล่านี้ให้ใหญ่หรือเล็กลง เพียงแค่เปลี่ยนค่าในแท็กที่เกี่ยวข้อง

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

คุณอาจต้องการเปลี่ยนความสูงเริ่มต้นเหนือดาวเคราะห์ด้วย ซึ่งสามารถตั้งค่าได้ง่ายๆ ด้วยแท็ก `<sky-camera-height>` แม้ว่าท้องฟ้าจะปรับตามความสูงของคุณแบบไดนามิกเมื่อคุณเคลื่อนกล้องขึ้นหรือลง ค่านี้จะกำหนดความสูงเริ่มต้นของฉาก หน่วยเป็นกิโลเมตร โดยความสูงสูงสุดคือ *80km* และต่ำสุดคือ *0km*

[ตัวอย่าง High Altitude](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- ไปให้สูงขึ้นอีกหน่อย อากาศที่นี่บางกว่า -->
      <sky-camera-height>20.0</sky-camera-height>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

คุณอาจต้องการเปลี่ยนองค์ประกอบของบรรยากาศด้วย องค์ประกอบนี้ให้คุณเข้าถึงกลไกที่หลากหลายสำหรับควบคุมท้องฟ้าของคุณให้เป็นอย่างที่ต้องการ ตัวอย่างเช่น สมมติว่าคุณชอบค่า Rayleigh จาก [The Mathematics of Rayleigh Scattering](https://www.alanzucconi.com/2017/10/10/atmospheric-scattering-3/) มากกว่าค่าเริ่มต้นของเรา (5.8e-3, 1.35e-2, 3.31e-2) -> (5.19E-3, 1.21E-2, 2.96E-2) และคุณต้องการใช้ค่า beta 4.44E-3 -> 2E-3 คุณสามารถเปลี่ยนค่าเหล่านี้ในโค้ดได้อย่างง่ายดาย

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

แต่นั่นยังไม่น่าตื่นเต้นเท่าไหร่ สมมติว่าเราต้องการอะไรที่บ้ากว่านั้น ลองทำตามงานของ [Physically Based Rendering of the Martian Atmosphere](https://elib.dlr.de/86477/1/Collienne_GI_VRAR_2013.pdf) แล้วไปดาวอังคารกัน! ในงานนั้นพวกเขาสลับการใช้ Rayleigh กับ Mie ดังนั้นเราควรสลับความสูงเฉพาะของทั้งสองด้วย การกระเจิงส่วนใหญ่บนดาวอังคารมาจากการกระเจิงแบบ Mie ของอนุภาคขนาดใหญ่ ในบรรยากาศที่บางมาก ดังนั้นเราสามารถปิด mie (rayleigh) ได้เกือบทั้งหมด และสลับความสูงเฉพาะของทั้งสองด้วย นอกจากนี้เรายังควรเปลี่ยนรัศมีของดาวเคราะห์ และอาจต้องการสลับความสูงของบรรยากาศเป็นค่าที่เหมาะสมกว่าสำหรับตัวติดตามรังสี

[ตัวอย่าง Mars](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- สังเกตว่าดาวอังคารกระเจิงแสงสีแดงได้มากกว่า -->
      <sky-rayleigh-beta>
        <sky-parameters-color-red>50E-3</sky-parameters-color-red>
        <sky-parameters-color-green>34E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>14E-3</sky-parameters-color-blue>
      </sky-rayleigh-beta>
      <sky-rayleigh-scale-height>11.0</sky-rayleigh-scale-height>

      <!-- การปรับแต่ง mie บางอย่างก็ช่วยได้เช่นกัน -->
      <sky-mie-directional-g>0.9</sky-mie-directional-g>
      <sky-mie-beta>
        <sky-parameters-color-red>1.8E-3</sky-parameters-color-red>
        <sky-parameters-color-green>1.8E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>1.8E-3</sky-parameters-color-blue>
      </sky-mie-beta>
      <sky-mie-scale-height>2.0</sky-mie-scale-height>

      <!-- อย่าลืมปิดโอโซนด้วย -->
      <sky-ozone-percent-of-rayleigh>0.0</sky-ozone-percent-of-rayleigh>

      <!-- เอาล่ะ ในกรณีของเรา คือดาวอังคาร... -->
      <sky-radius-of-earth>3389.5</sky-radius-of-earth>
      <sky-atmosphere-height>80.0</sky-atmosphere-height>

      <!-- ดวงอาทิตย์มีขนาดเล็กลง และดวงจันทร์เราสามารถตัดออกไปได้ทั้งหมด -->
      <sky-sun-angular-diameter>0.35</sky-sun-angular-diameter>
      <sky-moon-angular-diameter>0.0</sky-moon-angular-diameter>
      <sky-sun-intensity>590.0</sky-sun-intensity>
      <sky-moon-intensity>0.0</sky-moon-intensity>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

คุณยังสามารถปรับจำนวนขั้นตอนของ ray step ของ LUT ได้ แม้ว่าค่าเริ่มต้นจะเหมาะสมเกือบที่สุดแล้วและการเปลี่ยนแปลงแทบจะไม่สังเกตเห็น

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- ค่าต่ำให้ประสิทธิภาพสูง ค่าสูงให้ความแม่นยำสูง (ค่าเริ่มต้น 60 และ 32 เหมาะกับกรณีส่วนใหญ่) -->
      <sky-number-of-atmospheric-lut-ray-steps>60</sky-number-of-atmospheric-lut-ray-steps>
      <sky-number-of-atmospheric-lut-gathering-steps>32</sky-number-of-atmospheric-lut-gathering-steps>
      <sky-number-of-scattering-orders>4</sky-number-of-scattering-orders>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

## การปรับแต่งค่าแสงเริ่มต้น

**แท็ก** | **คำอธิบาย** | **ค่าเริ่มต้น**
:--- | :--- | :---
`<sky-lighting>` | แท็กหลัก มีแท็กย่อยทั้งหมดที่เกี่ยวข้องกับแสงของฉาก | N/A
`<sky-sun-intensity>` | ตัวคูณความเข้มสำหรับแสงอาทิตย์ ใช้เพื่อทำให้แสงทิศทางจากดวงอาทิตย์สว่างขึ้นหรือหรี่ลง | 1.0
`<sky-moon-intensity>` | ตัวคูณความเข้มสำหรับแสงจันทร์ ใช้เพื่อทำให้แสงทิศทางจากดวงจันทร์สว่างขึ้นหรือหรี่ลง | 1.0
`<sky-ambient-intensity>` | ตัวคูณความเข้มสำหรับแสงรอบทิศ (ambient) ใช้เพื่อทำให้ระบบแสงรอบทิศสว่างขึ้นหรือหรี่ลง | 1.0
`<sky-minimum-ambient-lighting>` | ปริมาณแสงรอบทิศขั้นต่ำในระบบ | 0.01
`<sky-maximum-ambient-lighting>` | ปริมาณแสงรอบทิศสูงสุดในระบบ | INF
`<sky-atmospheric-perspective-type>` | ตั้งค่าได้เป็น *normal*, *advanced* หรือ *none* จำเป็นสำหรับหมอก (fog) ของฉาก *normal* ใช้โมเดลหมอกเอ็กซ์โพเนนเชียลแบบเดิม *advanced* ใช้โมเดลที่อิงจาก Preetham เพื่อให้สีของขอบฟ้ามีความหลากหลายมากขึ้น แต่ต้องใช้ GPU มากขึ้น | normal
`<sky-atmospheric-perspective-density>` | ใช้กับหมอก *normal* เท่านั้น ควบคุมพารามิเตอร์ความหนาแน่นสำหรับหมอกเอ็กซ์โพเนนเชียลของฉาก สีจะถูกตั้งค่าโดยอัตโนมัติจากแสงของฉาก จะถูกละเว้นหากประเภทหมอกของฉากเป็น *advanced* | 0.007
`<sky-atmospheric-perspective-distance-multiplier>` | ใช้กับหมอก *advanced* เท่านั้น คูณระยะทางไปยังหมอกสำหรับโมเดลหมอก advanced | 2.0
`<sky-ground-color>` | แท็กหลัก มีแท็กย่อย `<sky-ground-color-{color-channel}>` เพื่ออธิบายสีพื้นฐานของพื้นดินสำหรับแสงสะท้อนจากพื้นผิว | N/A
`<sky-ground-color-red>` | ใช้เพื่ออธิบายการเปลี่ยนแปลงของช่องสี **แดง** ใน `<sky-ground-color>` | 66
`<sky-ground-color-green>` | ใช้เพื่ออธิบายการเปลี่ยนแปลงของช่องสี **เขียว** ใน `<sky-ground-color>` | 44
`<sky-ground-color-blue>` | ใช้เพื่ออธิบายการเปลี่ยนแปลงของช่องสี **น้ำเงิน** ใน `<sky-ground-color>` | 2
`<sky-shadow-camera-resolution>` | ความละเอียด เป็นพิกเซล ของกล้องแสงตรงที่ใช้สร้างเงา ค่าที่สูงขึ้นให้เงาที่มีคุณภาพสูงขึ้นแต่เพิ่มต้นทุนในโค้ด | 2048
`<sky-shadow-camera-size>` | ขนาดของพื้นที่กล้องที่ใช้ทอดเงา ขนาดที่ใหญ่ขึ้นทำให้เงาครอบคลุมพื้นที่มากขึ้น แต่ก็ก่อให้เกิดปัญหา aliasing เพราะแต่ละพิกเซลของกล้องถูกกระจายไปบนพื้นที่ที่กว้างขึ้น | 32.0
`<sky-sun-bloom>` | แท็กหลัก มีคุณสมบัติทั้งหมดของ render pass การเรืองแสง (bloom) ของดวงอาทิตย์ | N/A
`<sky-moon-bloom>` | แท็กหลัก มีคุณสมบัติทั้งหมดของ render pass การเรืองแสง (bloom) ของดวงจันทร์ | N/A
`<sky-bloom-enabled>` | เปิดใช้งาน (true) หรือปิดใช้งาน (false) bloom ของวัตถุท้องฟ้านี้ | true
`<sky-bloom-exposure>` | เปลี่ยนพารามิเตอร์ exposure ของตัวกรอง bloom คือปริมาณที่ใช้คูณแสงซึ่งส่งกลับไปยังกล้อง | 1.0
`<sky-bloom-threshold>` | เปลี่ยนพารามิเตอร์ threshold ของตัวกรอง bloom คือความเข้มขั้นต่ำที่จะเปิดใช้ bloom | {sun: 4.0, moon: 1.5}
`<sky-bloom-strength>` | เปลี่ยนพารามิเตอร์ strength ของตัวกรอง bloom คือระดับของการ 'เรืองแสง' สำหรับพิกเซลที่เลือก | {sun: 0.05, moon: 0.9}
`<sky-bloom-radius>` | เปลี่ยนพารามิเตอร์ radius ของตัวกรอง bloom คือระยะทางที่ตัวกรอง bloom จะกระจายออกไป | {sun: 0.0, moon: 1.4}

แท็กการจัดแสงของท้องฟ้ามีประโยชน์สำหรับควบคุมคุณสมบัติของแสงตรงและแสงทางอ้อมในฉาก ในเวอร์ชัน 1.0.0 ท้องฟ้าลดจำนวนแสงทิศทาง (directional light) จาก 2 ดวง (ดวงอาทิตย์และดวงจันทร์) เหลือ 1 ดวง (เพียงดวงเดียวสำหรับแหล่งกำเนิดแสงที่โดดเด่นที่สุด) แสงทิศทางจะโฟกัสไปที่กล้องของผู้ใช้เสมอและสร้างเงารอบ ๆ กล้องนี้ แม้ว่าแสงทิศทางจะรองรับเงาหลายประเภท แต่ไลบรารีนี้ไม่ใช่ที่สำหรับควบคุมเรื่องนี้ แต่ประเภทของเงาจะถูกตั้งค่าในแท็ก `<a-scene>` ตามที่อธิบายไว้ [ที่นี่](https://aframe.io/docs/1.2.0/components/light.html#adding-real-time-shadows) กล่าวคือ คุณสามารถตั้งค่าได้เป็นค่าใดค่าหนึ่งต่อไปนี้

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

ณ เวลาที่เขียนนี้ น่าเสียดายที่ A-Frame ยังไม่รองรับ variance shadow maps แม้ว่าจะมี issue ที่เปิดอยู่สำหรับเรื่องนี้ นอกจากนี้ ประเภทเงาที่คุณเลือกสำหรับแสงของดวงอาทิตย์และดวงจันทร์จะเป็นประเภทเงาสำหรับไฟอื่น ๆ ทั้งหมดในฉากของคุณด้วย ดังนั้นโปรดคำนึงถึงสิ่งนี้เมื่อเลือกเงา

คุณยังสามารถควบคุมคุณภาพของเงาได้ผ่านขนาดและความละเอียดของกล้องเงา การเพิ่มขนาดจะครอบคลุมฉากได้มากขึ้น การเพิ่มความละเอียดจะทำให้ผลลัพธ์คมชัดขึ้น แต่ทั้งสองอย่างมีต้นทุนของ GPU ดังนั้นควรปรับให้สมดุลตามความต้องการของคุณ นอกจากนี้ควรพิจารณาปิดเงาบน mesh สภาพแวดล้อมขนาดใหญ่ เพราะมักจะอยู่นอก frustum และทำให้เกิดขอบเงาสี่เหลี่ยมที่น่าเกลียด

```html
<a-scene shadow="type: pcfsoft">
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- เพิ่มขนาดเพื่อทอดเงาให้ไกลออกไปจากกล้อง -->
      <sky-shadow-camera-size>120</sky-shadow-camera-size>
      <!-- เพิ่มความละเอียดเพื่อให้เงายังคมชัดที่ขนาดใหญ่ขึ้น -->
      <sky-shadow-camera-resolution>4096</sky-shadow-camera-resolution>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

เมื่อคุณได้เงาในฉากของคุณตามที่ต้องการแล้ว คุณอาจต้องการปรับสีของ 'พื้นดิน' ด้วย A-Starry-Sky รองรับการตั้งค่าแสงแบบครึ่งทรงกลม (hemispherical) สามชั้น ซึ่งใช้ convolution บนสีของท้องฟ้าร่วมกับโมเดลการกระเจิงแสงของพื้นดิน บนเธรด CPU แยกต่างหากผ่าน web workers อย่างไรก็ตาม สีเริ่มต้นของพื้นดินเป็นสีน้ำตาล คุณอาจมีทุ่งหญ้าสีเขียวหรือทะเลสีฟ้าคราม ในการตั้งค่าสีของพื้นดิน คุณสามารถใช้แท็ก `<sky-ground-color>` ร่วมกับแท็กย่อยช่องสีของพื้นดิน สมมติว่าเราต้องการตั้งค่าพื้นดินให้เป็นสีเขียวสดใสสำหรับทุ่งหญ้าที่อุดมสมบูรณ์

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

โปรดสังเกตว่าค่าข้างต้นถูก normalize อยู่ระหว่าง 0 ถึง 255 ดังนั้น r, g, b ที่เป็น 0, 0, 0 คือสีดำ และ 255, 255, 255 คือสีขาว สีข้างต้นอาจสว่างเกินไปจนทำให้พื้นดินดูเหมือน 'เรืองแสง' ด้วยแสงที่น้อยที่สุด เพื่อลดเอฟเฟกต์นี้ คุณเพียงแค่ทำให้สีมืดลงเล็กน้อย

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

อย่างไรก็ตาม หากช่องสีใดช่องหนึ่งของคุณเกิน 255 ในตอนนี้ไม่มีวิธีใดที่จะ 'เสริมความเข้มของสี' หรือทำให้พื้นดินดู 'เรืองแสงในที่มืด' ได้ น่าเสียดาย นอกจากนี้ สีของพื้นดินเป็นค่าคงที่ ณ ทุกจุด ดังนั้นหากฉากของคุณมีหลายสี ควรเลือกสีที่อยู่ตรงกลางของสีอื่น ๆ ทั้งหมดจะดีที่สุด

นอกจากการรองรับแสงพื้นดินแล้ว ตอนนี้คุณยังสามารถควบคุมความเข้มของแสงตรงและแสงรอบทิศได้โดยตรงอีกด้วย การเปลี่ยนความเข้มของดวงอาทิตย์หรือดวงจันทร์นั้นง่ายมาก เพียงใช้ตัวคูณของค่าเริ่มต้นเพื่อกำหนดว่าวัตถุท้องฟ้านั้นจะสว่างขึ้นหรือหรี่ลงมากเพียงใด คุณยังใช้วิธีเดียวกันในการขยายหรือลดความเข้มของแสงรอบทิศเพื่อเพิ่มหรือลดปริมาณแสงรอบทิศในฉากได้อีกด้วย

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- มาทำให้ดวงอาทิตย์สว่างเป็นสองเท่ากัน -->
      <sky-sun-intensity>2.0</sky-sun-intensity>

      <!-- แต่มาทำให้ดวงจันทร์สว่างเพียงครึ่งเดียวกัน -->
      <sky-moon-intensity>0.5</sky-moon-intensity>

      <!-- แต่มาให้แสงรอบทิศมีมากขึ้นสิบเท่ากัน -->
      <sky-ambient-intensity>10.0</sky-ambient-intensity>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

คุณอาจต้องการควบคุมพื้นหรือเพดานของแสงรอบทิศ เพื่อให้มั่นใจว่าคุณจะมีแสงในปริมาณที่แน่นอนเสมอ หรือปริมาณแสงสูงสุด

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- มาทำให้ทุกอย่างสว่างขึ้นกันเถอะ -->
      <sky-minimum-ambient-lighting>0.5</sky-minimum-ambient-lighting>

      <!-- แต่อย่าทำให้มากเกินไป -->
      <sky-maximum-ambient-lighting>1.0</sky-maximum-ambient-lighting>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

ในบางจุด คุณอาจต้องการเปลี่ยนพารามิเตอร์ของเอฟเฟกต์ bloom ที่เพิ่มให้กับดวงอาทิตย์หรือดวงจันทร์บนท้องฟ้า *a-starry-sky* ใช้ [Unreal Bloom Pass](https://threejs.org/examples/webgl_postprocessing_unreal_bloom.html) จาก THREE.JS ความเข้มของวัตถุท้องฟ้าทุกดวงจะถูกควบคุมแยกกันผ่านแท็กหลัก `<sky-sun-bloom>` และ `<sky-moon-bloom>` ตามลำดับ แท็กย่อยของแท็กเหล่านี้ควบคุมคุณสมบัติของ bloom

มาเริ่มด้วยการเปลี่ยนพารามิเตอร์บางอย่างกัน

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- มาลดความสว่างของดวงอาทิตย์ลงสักหน่อย -->
      <sky-sun-bloom>
        <sky-bloom-strength>0.1</sky-bloom-strength>
        <sky-bloom-radius>0.1</sky-bloom-radius>
      </sky-sun-bloom>

      <!-- แต่มาเพิ่มความเข้มของดวงจันทร์ด้วย -->
      <sky-moon-bloom>
        <sky-bloom-strength>2.0</sky-bloom-strength>
        <sky-bloom-radius>1.0</sky-bloom-radius>
        <sky-bloom-threshold>0.0</sky-bloom-threshold>
      </sky-moon-bloom>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

แต่เราก็สามารถปิด bloom ทั้งหมดได้ ซึ่งจะช่วยลดภาระของ GPU ลงได้เล็กน้อย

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

องค์ประกอบสุดท้ายของแสงท้องฟ้าที่คุณอาจต้องการเปลี่ยนคือความหนาแน่นของ atmospheric perspective *a-starry-sky* มาพร้อมกับโมเดลหมอกสองแบบที่ตอบโจทย์ความต้องการของคุณ
สำหรับระบบที่มีสเปกต์ต่ำ ระบบรองรับ atmospheric perspective แบบเอ็กซ์โพเนนเชียลพื้นฐาน ซึ่งรวบรวมแสงจากทั้งท้องฟ้าบน web worker แล้วนำไปใช้เหมือนหมอกเอ็กซ์โพเนนเชียลปกติ ในการควบคุมพารามิเตอร์ความหนาแน่นของแสงเอ็กซ์โพเนนเชียล ให้ใช้แท็ก `<sky-atmospheric-perspective-density>` ค่าเริ่มต้นถูกตั้งไว้สูงเพื่อให้เห็น atmospheric perspective ได้ชัดแม้ในฉากขนาดเล็ก ดังนั้นคุณอาจต้องการลดค่าจากค่าเริ่มต้นที่ *0.007* นอกจากนี้ ให้แน่ใจว่าได้ตั้งค่าประเภท perspective ปัจจุบันเป็น *normal* ในแท็ก `<sky-atmospheric-perspective-type>` ด้วย

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- แม้ค่าเริ่มต้นจะเป็น 0.007 แต่ความหนาแน่นของ atmospheric perspective นั้นเปลี่ยนแปลงได้ยากมาก ดังนั้นต้องปรับเพียงเล็กน้อยเท่านั้น -->
      <sky-atmospheric-perspective-type>normal</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-density>0.003</sky-atmospheric-perspective-density>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

สำหรับระบบที่มีสเปกต์สูง คุณสามารถจำลองเชเดอร์บรรยากาศแบบ Preetham ซึ่งให้สีของขอบฟ้าที่หลากหลายกว่าสีคงที่ที่ใช้ในการตั้งค่า *normal* วิธีแก้ปัญหานี้ไม่ได้ตรงกับแสงท้องฟ้าแบบ Elek ที่ใช้กับท้องฟ้าทุกประการ เนื่องจากข้อจำกัดของเชเดอร์หมอกของ *Three.js* แต่ก็ให้การปรับปรุงที่ดีกว่า atmospheric perspective แบบเดิม ในการเปิดใช้โมเดลแสงแบบ advanced เพียงใส่ค่า *advanced* ลงในแท็ก `<sky-atmospheric-perspective-type>` เช่นเดียวกับ `<sky-atmospheric-perspective-density>` คุณสามารถคูณระยะทางสำหรับโมเดลแสงแบบ *advanced* ได้โดยใช้ `<sky-atmospheric-perspective-distance-multiplier>` ซึ่งจะคูณระยะทางทั้งหมดในโมเดลที่อิงจาก Preetham ด้วยจำนวนที่คุณระบุ ค่าเริ่มต้นถูกตั้งไว้สูงเพื่อให้เห็น atmospheric perspective ได้ชัดแม้ในฉากขนาดเล็ก ดังนั้นคุณอาจต้องการลดค่าจากค่าเริ่มต้นที่ *2.0*

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- แม้ค่าเริ่มต้นจะเป็น 2.0 แต่ตัวคูณระยะทางของ atmospheric ในโมเดล advanced เราสามารถลดลงได้หากต้องการ เช่นเป็น 1.0 เพื่อให้เอฟเฟกต์ไม่ดราม่ามากนัก -->
      <sky-atmospheric-perspective-type>advanced</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-distance-multiplier>1.0</sky-atmospheric-perspective-distance-multiplier>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

สุดท้าย คุณสามารถปิด atmospheric perspective ทั้งหมดได้โดยตั้งค่าในแท็ก `<sky-atmospheric-perspective-type>` เป็น *none*

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- ปิด atmospheric perspective -->
      <sky-atmospheric-perspective-type>none</sky-atmospheric-perspective-type>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

## การให้แสงแก่โลกใต้ท้องฟ้า

ท้องฟ้าไม่ได้เพียงแค่แขวนอยู่เหนือฉากของคุณ แต่ยังให้แสงแก่ฉากนั้นด้วย เมฆทอดเงาลงบนพื้นดินและทะเล แสงรอบทิศรับสีของเมฆ (เป็นสีเทาภายใต้ท้องฟ้าที่ครึ้มทั้งผืน ไม่ใช่สีฟ้าของท้องฟ้าโปร่ง) และแสงเหนือ (aurora) ทำให้ท้องฟ้ายามค่ำคืนที่มืดมีแสงสีเขียว ทั้งหมดนี้เกิดขึ้นโดยอัตโนมัติและไม่ต้องใช้แท็กใด ๆ เงาของเมฆถูกอบลงในแผนที่สองชั้น (two-cascade map) ซึ่งวัสดุแบบแสงของ three (standard, physical, phong, lambert, toon) จะอ่านได้โดยไม่มีค่าใช้จ่าย ดังนั้น A-Frame primitives และโมเดลที่โหลดมาจะได้รับเงาโดยไม่ต้องช่วยเหลือ วัสดุสามารถเลือกไม่รับเอฟเฟกต์นี้ได้ด้วย `material.userData.starryWorldLighting = false`

สำหรับสิ่งที่วาดโลกด้วยตัวเอง เช่น **a-water** และ **a-faraway-land** ท้องฟ้าจะเผยแพร่ `StarrySky.worldLighting`: uniform แบบสดที่คุณสามารถใส่เข้าไปในวัสดุโดยการอ้างอิง, GLSL chunk คือ `THREE.ShaderChunk.starry_world_lighting_pars` พร้อมฟังก์ชัน `starryCloudDominantShadow(worldPosition)` และ `starryCloudySkyRadiance(direction, clearSky)` สำหรับการสะท้อน และสี `cloudSkyTint` ที่จะนำไปคูณกับทุกสิ่งที่สร้างจากโมเดลท้องฟ้าโปร่ง เหตุการณ์ `starry-sky-world-lighting-ready` บน document จะถูกยิงเมื่อเงาแรกถูกอบเสร็จ ต้นทุนและรายละเอียดของ shadow map ถูกปรับด้วย `<sky-cloud-shadow-resolution>`

## การเปิดใช้แสงออโรรา

*การเปิดใช้ aurora จะเพิ่มต้นทุนเล็กน้อยให้กับท้องฟ้าของคุณ เช่นเดียวกับเมฆ aurora จะถูก marched หนึ่งครั้งต่อเฟรมเข้าไปในแผนที่ของท้องฟ้า ซึ่งทั้ง sky dome, ดวงจันทร์ และทั้งสองตาใน VR ใช้ร่วมกัน*

**แท็ก** | **คำอธิบาย** | **ค่าเริ่มต้น**
:--- | :--- | :---
`<sky-aurora>` | แท็กหลัก จำเป็นสำหรับการเปิดใช้ aurora มีแท็กย่อยทั้งหมดที่เกี่ยวข้องกับ aurora | N/A
`<sky-aurora-activity>` | ความแรงของการแสดง ตามดัชนี Kp ของดาวเคราะห์: 0 สำหรับคืนที่เงียบสงบ ไปจนถึง 9 สำหรับพายุสุดขั้ว โดยค่าใดก็ได้ระหว่างนั้น พายุที่แรงกว่าจะสว่างกว่า (ประมาณสิบเอ็ดเท่าที่ 9 เมื่อเทียบกับ 2) เร็วกว่า พับตัวมากกว่า และแดงกว่า พร้อมขอบสีชมพูตามด้านล่างของม่าน เหนือ Kp 1 จะเกิด substorm ทุกไม่กี่นาที ส่วนโค้งจะสว่างขึ้น แตกออกเป็นรังสีที่วิ่งเร็ว และจางหายไปเป็นจุดกระพริบที่เต้นเป็นจังหวะ aurora ยังส่องแสงสีเขียวให้ฉากในคืนที่มืด และยอดของมันจะกลายเป็นสีม่วงเมื่อเคลื่อนขึ้นไปในแสงอาทิตย์ยามพลบค่ำ aurora จะลอยอยู่เหนือศีรษะเสมอ ม่านจะถูกหมุนให้วิ่งไปตามทิศตะวันออกและตะวันตกทางแม่เหล็กสำหรับ `<sky-location>` ของคุณเท่านั้น ค่านี้จะถูกอ่านทุกเฟรม ดังนั้นสามารถเปลี่ยนได้ขณะที่ท้องฟ้ากำลังทำงาน | 5
`<sky-molecular-oxygen-color>` | แทนที่สีของ aurora สีเขียว ซึ่งเป็นแสง 557.7nm จากออกซิเจนอะตอมที่ระดับความสูง 100 ถึง 200 กิโลเมตร (แท็กนี้ยังคงชื่อเดิม) ใช้แท็กสีย่อยสามแท็ก *sky-aurora-color-red*, *sky-aurora-color-green* และ *sky-aurora-color-blue* หากไม่ใส่ จะใช้สีของเส้นการแผ่รังสีจริง | เส้น 557.7nm
`<sky-molecular-oxygen-intensity>` | ปรับขนาด aurora สีเขียว ค่าเริ่มต้นคือความสว่างทางกายภาพ 4.0 ทำให้สว่างเป็นสองเท่า และ 0.0 ปิดมัน | 2.0
`<sky-atomic-oxygen-color>` | แทนที่สีของ aurora สีแดง ซึ่งเป็นแสง 630nm จากออกซิเจนอะตอมที่ระดับความสูง 200 ถึง 400 กิโลเมตร ซึ่งปรากฏเหนือสีเขียวและจะโดดเด่นในพายุใหญ่ ใช้แท็กสีย่อยสามแท็กเดียวกัน | เส้น 630nm
`<sky-atomic-oxygen-intensity>` | ปรับขนาด aurora สีแดงเทียบกับความสว่างทางกายภาพของมัน | 0.3
`<sky-nitrogen-color>` | แทนที่สีของขอบสีม่วงแดง (magenta) ตามด้านล่างของม่าน ซึ่งเป็นแสงจากไนโตรเจนที่ต่ำกว่า 100 กิโลเมตร และมองเห็นได้ในการแสดงที่รุนแรง ใช้แท็กสีย่อยสามแท็กเดียวกัน | แถบของไนโตรเจน
`<sky-nitrogen-intensity>` | ปรับขนาดขอบของไนโตรเจนเทียบกับความสว่างทางกายภาพของมัน | 4.0
`<sky-aurora-raymarch-steps>` | ควบคุมจำนวนขั้นตอนที่ ray marcher ใช้ผ่าน aurora แต่ละขั้นตอนมีต้นทุนต่ำ และขั้นตอนที่มากขึ้นจะให้ขอบล่างของม่านที่คมชัดกว่าที่ขอบฟ้าต่ำ | 32 (ขั้นตอน)
`<sky-aurora-color-red>` | ใช้เพื่ออธิบายการเปลี่ยนแปลงของช่องสี **แดง** ใน `<sky-nitrogen-color>`, `<sky-molecular-oxygen-color>` และ `<sky-atomic-oxygen-color>` ค่า 0 ถึง 255 | N/A
`<sky-aurora-color-green>` | ใช้เพื่ออธิบายการเปลี่ยนแปลงของช่องสี **เขียว** ในแท็กเดียวกัน ค่า 0 ถึง 255 | N/A
`<sky-aurora-color-blue>` | ใช้เพื่ออธิบายการเปลี่ยนแปลงของช่องสี **น้ำเงิน** ในแท็กเดียวกัน ค่า 0 ถึง 255 | N/A
`<sky-nitrogen-cutoff>`, `<sky-molecular-oxygen-cutoff>`, `<sky-atomic-oxygen-cutoff>`, `<sky-aurora-cutoff-distance>` | ไม่ได้ใช้แล้ว แท็กเหล่านี้ใช้ปรับ aurora รุ่นเก่า ยังคงรับค่าได้แต่จะถูกละเว้น | N/A

Aurora มอบพื้นหลังที่สวยงามที่สุดชนิดหนึ่งในธรรมชาติ อนุภาคมีประจุจากดวงอาทิตย์ ถูกนำทางโดยสนามแม่เหล็กของโลกให้เป็นวงรอบแต่ละขั้วแม่เหล็ก พุ่งชนชั้นบรรยากาศส่วนบนและทำให้มันเรืองแสง แสงเรืองนี้ห้อยลงเป็นม่านที่หนาราวหนึ่งกิโลเมตรและยาวหลายพันกิโลเมตร ตามเส้นสนามแม่เหล็ก โดยมีขอบล่างที่คมชัดตรงจุดที่อนุภาคหยุดลง

Aurora ไม่ได้ถูกเปิดใช้งานตามค่าเริ่มต้น *คุณต้องเพิ่มแท็ก `<sky-aurora>` เพื่อเปิดใช้งาน*

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-aurora>
      <!-- พายุที่รุนแรง -->
      <sky-aurora-activity>7</sky-aurora-activity>
    </sky-aurora>
  </a-starry-sky>
</a-scene>
```

สีสามารถเปลี่ยนแปลงได้ไม่ว่าจะสมจริงหรือไม่ก็ตาม สำหรับ aurora สีน้ำเงินเย็นที่ไม่มียอดสีแดงและไม่มีขอบ ลองใช้ดังต่อไปนี้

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

## การเปิดใช้ฮาโล ซันด็อก และส่วนโค้งแสง

เมื่อเมฆน้ำแข็งบางและสูง (cirrostratus) บดบังท้องฟ้า ดวงอาทิตย์และดวงจันทร์จะปรากฏเป็นวงแหวน จุดสว่าง และส่วนโค้ง นี่คือแสงอาทิตย์ที่ถูกหักเหโดยผลึกน้ำแข็งรูปหกเหลี่ยม และ A-Starry-Sky วาดมันจากทัศนศาสตร์จริง: `src/python/halo-baker/` ทำ ray trace แสงผ่านผลึกหลายพันตัว พร้อมการกระจายแสงของน้ำแข็ง แล้วบรรจุผลลัพธ์ลงใน `assets/halos/halo-atlas.webp`

*Halos มีต้นทุนต่ำ มันใช้ texture unit เพิ่มหนึ่งหน่วยไม่ว่าจะวาดส่วนโค้งกี่ส่วน และหนึ่งการค้นหาต่อพิกเซลของ sky dome*

**แท็ก** | **คำอธิบาย** | **ค่าเริ่มต้น**
:--- | :--- | :---
`<sky-halos>` | แท็กหลัก จำเป็นสำหรับการเปิดใช้ halos มีแท็กย่อยทั้งหมดที่เกี่ยวข้องกับ halos | N/A
`<sky-halo-temperature>` | อุณหภูมิ เป็น °C ที่น้ำแข็งก่อตัว ซึ่งกำหนดรูปร่างของผลึกที่เติบโต และดังนั้นจึงกำหนดว่ามี halo ใดบ้าง: แผ่นผลึก (sundogs, parhelic circle, circumzenithal arc) เติบโตต่ำกว่าจุดเยือกแข็งเล็กน้อยและรอบ ๆ −15 °C, แท่ง (tangent arcs) ที่ประมาณ −4 ถึง −10 °C และแท่งอีกครั้ง พร้อมแผ่นหนาบางบางส่วน ต่ำกว่าประมาณ −22 °C ซึ่งเป็นที่อยู่ของเมฆซีร์รัส ค่านี้เป็นค่าประมาณ และให้คุณสำรวจต่อไป คำตอบที่แท้จริงยังขึ้นอยู่กับความอิ่มตัวของอากาศด้วย หากไม่ตั้งค่านี้ และไม่มีแท็กการแสดงผลหรือผลึก จะแสดงเฉพาะวงแหวน ค่านี้จะถูกอ่านทุกเฟรม | ไม่ได้ตั้งค่า
`<sky-halo-turbulence>` | อากาศปั่นป่วนมากเพียงใด ตั้งแต่ 0 ถึง 1 แผ่นและแท่งจะเรียงตัวอยู่ได้เฉพาะในอากาศที่สงบ เมื่ออยู่ในความปั่นป่วน มันจะหมุนไปมา และมีเพียงวงแหวนเท่านั้นที่รอดได้ เพราะไม่ต้องอาศัยการเรียงตัว ค่านี้จะถูกอ่านทุกเฟรม | 0
`<sky-halo-crystal-size>` | เส้นผ่านศูนย์กลางของผลึกเป็นไมโครเมตร ผลึกเล็กทำให้แสงเบลอและเบาเกินไปจนไม่สามารถเรียงตัวได้ ต่ำกว่าประมาณ 25 µm halo ทั้งหมดจะจางหาย และ sundogs กับ arcs ต้องการผลึกที่ใหญ่กว่า rings (ประมาณ 45 µm ขึ้นไปเพื่อให้ความเข้มเต็มที่) ค่านี้จะถูกอ่านทุกเฟรม | 50 (µm)
`<sky-halo-display>` | แสดง halo ใดบ้าง เนื่องจากท้องฟ้าจริงไม่ค่อยแสดง halo ทุกชนิดพร้อมกัน: `ring` สำหรับ halo 22° และ halo 46° ที่จาง, `sundogs` สำหรับ sundogs, parhelic circle และ circumzenithal arc เหนือวงแหวนจาง ๆ, `arcs` สำหรับ tangent arcs และ circumscribed halo เหนือวงแหวนจาง ๆ หรือ `mixed` สำหรับทั้งหมดรวมกัน มันจะแทนที่ส่วนผสมที่ `<sky-halo-temperature>` คำนวณได้ และแท็กผลึกสามแท็กด้านล่างจะแทนที่ส่วนแบ่งของมัน | ไม่ได้ตั้งค่า (เป็นวงแหวน เว้นแต่จะให้อุณหภูมิ)
`<sky-halo-ice-cloud>` | มีเมฆน้ำแข็งบางและสูงมากเพียงใด ตั้งแต่ 0 ถึง 1 halo คือแสงอาทิตย์ที่ถูกน้ำแข็งหักเห ดังนั้นค่านี้จะปรับขนาดของ halo ทุกอันให้เหมาะสม และ 0 คือท้องฟ้าที่ไม่มีเมฆน้ำแข็งเลย ค่านี้จะถูกอ่านทุกเฟรม ดังนั้นสามารถเปลี่ยนได้ขณะที่ท้องฟ้ากำลังทำงาน: ค่อย ๆ เพิ่มมันขึ้นเมื่อแนวพายุเข้าใกล้ ซึ่งเป็นการพยากรณ์ halo แบบคลาสสิก | 0.6
`<sky-halo-intensity>` | ปรับขนาดของ halo ทุกอัน ทั้งของดวงอาทิตย์และดวงจันทร์ | 1.0
`<sky-halo-random-crystals>` | น้ำแข็งส่วนใดที่หมุนไปในทิศทางสุ่ม มันทำให้เกิด **halo 22°** ซึ่งคมชัดและมีสีแดงอมที่ขอบด้านใน และ **halo 46°** ที่จางกว่า | 1.0 (จาก `<sky-halo-display>`)
`<sky-halo-plate-crystals>` | น้ำแข็งส่วนใดเป็นแผ่นแบนที่ตกลงมาหงายหน้า มันทำให้เกิด **sundogs** ทั้งสองข้างของดวงอาทิตย์, **parhelic circle** สีขาวที่พาดผ่านท้องฟ้าที่ระดับความสูงของดวงอาทิตย์ และ **circumzenithal arc** ซึ่งเป็นรุ้งรูปยิ้มที่ลอยอยู่เหนือดวงอาทิตย์ต่ำ | 0.0 (จาก `<sky-halo-display>`)
`<sky-halo-column-crystals>` | น้ำแข็งส่วนใดเป็นแท่งที่นอนตะแคง มันทำให้เกิด **upper and lower tangent arcs** ซึ่งจะเติบโตเป็น **circumscribed halo** เมื่อดวงอาทิตย์สูงกว่า 30° | 0.0 (จาก `<sky-halo-display>`)
`<sky-halo-sun-intensity>` | ปรับขนาดเฉพาะ halo ของดวงอาทิตย์ บวกเพิ่มจาก `<sky-halo-intensity>` halo ของดวงอาทิตย์และดวงจันทร์ตั้งค่าแยกกัน และแต่ละอันสามารถปิด (0) หรือเพิ่มได้ | 1.0
`<sky-halo-moon-intensity>` | ปรับขนาดเฉพาะ halo ของดวงจันทร์ บวกเพิ่มจาก `<sky-halo-intensity>` halo เหล่านี้แทบไม่มีสี เช่นเดียวกับที่ตามองเห็น และรับแสงจากดวงจันทร์ ดังนั้นจึงเปลี่ยนตามเฟสของมัน และหายไปในจันทรุปราคา ในทางกายภาพ halo ของดวงจันทร์เป็นสิ่งที่มองเห็นได้ง่ายกว่า น้ำแข็งเดียวกันหักเหแสงจันทร์ได้เช่นเดียวกับแสงอาทิตย์ แต่อยู่บนท้องฟ้ามืด สำหรับดวงตาที่ปรับตัวกับความมืดแล้ว โดยไม่มีแสงจ้าอยู่ข้าง ๆ ดังนั้นในคืนหนึ่งจึงสามารถแสดง halo ของดวงจันทร์ที่ชัดเจนภายใต้เมฆบาง ๆ ที่แสงอาทิตย์เที่ยงวันไม่สามารถส่องถึงได้ และการเพิ่มค่านี้ให้สูงกว่า 1 จึงเป็นสิ่งที่สมจริง | 0.3
`<sky-halo-moon-display>` | ตัวเลือกเดียวกับ `<sky-halo-display>` สำหรับดวงจันทร์เพียงดวงเดียว หากไม่มีค่านี้ ดวงจันทร์จะแสดงสิ่งที่ดวงอาทิตย์แสดง รวมถึงแท็กผลึกด้วย | เหมือนกับ `<sky-halo-display>`

Halo ต้องการให้วัตถุนั้นส่องแสงให้น้ำแข็ง ดังนั้นมันจะจางหายไปเมื่อดวงอาทิตย์หรือดวงจันทร์ตกต่ำกว่าขอบฟ้า และดวงอาทิตย์ที่ต่ำจะทำให้มันเป็นสีแดง Sundogs และ arcs ขึ้นอยู่กับความสูงของดวงอาทิตย์: sundog อยู่ห่างจากดวงอาทิตย์ที่ขอบฟ้า 22° และเลื่อนออกไปด้านนอกเมื่อดวงอาทิตย์ขึ้นสูง และจางลงจนหายไปเมื่อสูงเกิน 60° สิ่งนี้ถูกฝังไว้แล้ว ดังนั้นคุณไม่จำเป็นต้องทำอะไรเพื่อให้ได้มันมา

เมฆที่อยู่หน้า halo จะบดบังมัน เช่นเดียวกับในท้องฟ้าจริง ดังนั้น halo จึงทำงานได้ดีภายใต้ `<sky-clouds>` ที่มีความครอบคลุมต่ำและประเภท stratus หรือ cumulus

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

ในการย้ายแอตลาส ให้ใช้ `<sky-halo-atlas>` ในไดเรกทอรี asset หรือแอตทริบิวต์ *halo-path* (ดูด้านล่าง) ในการอบมันใหม่ เพื่อให้ได้ตัวอย่างที่มากขึ้นหรือผลึกที่แตกต่างกัน ให้รัน `src/python/halo-baker/run.sh` มี README อยู่ที่นั่น และ `./run.sh --selftest` จะตรวจสอบว่า halo ปรากฏในตำแหน่งที่ทัศนศาสตร์ระบุไว้

## การเปิดใช้เมฆ

*คำเตือน: การเปิดใช้เมฆจะเพิ่มต้นทุนที่แท้จริงให้กับท้องฟ้าของคุณ: เมฆเป็นแบบ volumetric และถูก ray march มันจะถูก marched หนึ่งครั้งต่อเฟรม ครั้งละครึ่งหนึ่งของ texel ในรูปแบบกระดานหมากรุก (checkerboard) เข้าไปในแผนที่ของท้องฟ้าที่ความละเอียดครึ่งหนึ่ง และทำให้คมชัดขึ้นตามเวลาด้วย temporal anti-aliasing ดังนั้น sky dome, ดวงอาทิตย์, ดวงจันทร์ และทั้งสองตาใน VR จึงใช้การ march ร่วมกันหนึ่งครั้ง*

**แท็ก** | **คำอธิบาย** | **ค่าเริ่มต้น**
:--- | :--- | :---
`<sky-clouds>` | แท็กหลัก จำเป็นสำหรับการเปิดใช้เมฆ มีแท็กย่อยทั้งหมดที่เกี่ยวข้องกับเมฆบนท้องฟ้า | N/A
`<sky-cloud-coverage>` | เศษส่วนของท้องฟ้าที่ถูกเมฆปกคลุม เมื่อมองขึ้นไปตรง ๆ | 70 (เปอร์เซ็นต์)
`<sky-cloud-type>` | ชนิดของเมฆ ตั้งแต่ 0 ถึง 1: 0 stratus, 0.25 stratocumulus, 0.5 cumulus, 0.75 cumulus congestus, 1 cumulonimbus ค่าระหว่างนั้นจะผสมประเภทที่อยู่ติดกัน และประเภทจะลอยเลื่อนไปเล็กน้อยทั่วท้องฟ้า | 0.5
`<sky-cloud-start-height>` | ระดับการควบแน่น เป็นเมตร ซึ่งเป็นตำแหน่งที่ฐานของ cumulus ตั้งอยู่ เมฆประเภทอื่นจะกำหนดฐานและความสูงของตนเองโดยเทียบกับค่านี้ (stratus ก่อตัวต่ำกว่า, cumulonimbus ก่อตัวสูงถึงประมาณ 11 กม.) | 1000 (เมตร)
`<sky-cloud-end-height>` | ความสูง เป็นเมตร ที่เหนือกว่านี้เมฆจะไม่ก่อตัว | 12000 (เมตร)
`<sky-cloud-fade-out-start-percent>` | ความหนาแน่นของเมฆเริ่ม *จางหาย* ลงสู่ศูนย์ที่ *เปอร์เซ็นต์* นี้ของความสูงของประเภทเมฆ | 90 (เปอร์เซ็นต์)
`<sky-cloud-fade-in-end-percent>` | ฐานของเมฆนุ่มนวลแค่ไหน ความหนาแน่นจะค่อย ๆ เพิ่มขึ้นในช่วงหนึ่งในสี่ของ *เปอร์เซ็นต์* นี้ของความสูงของประเภทเมฆ | 10 (เปอร์เซ็นต์)
`<sky-cloud-velocity-x>` | องค์ประกอบ x ของความเร็วของเมฆ เมฆจะเคลื่อนที่ไปพร้อมกับตำแหน่งของคุณ แต่ค่านี้จะทำให้มันเคลื่อนผ่านศีรษะของคุณได้ด้วยตัวเอง | 40
`<sky-cloud-velocity-y>` | องค์ประกอบ y (หรือจริง ๆ แล้วคือ z) ของความเร็วของเมฆ เมฆจะเคลื่อนที่ไปพร้อมกับตำแหน่งของคุณ แต่ค่านี้จะทำให้มันเคลื่อนผ่านศีรษะของคุณได้ด้วยตัวเอง | 40
`<sky-cloud-start-seed>` | seed แบบสุ่มที่ใช้กำหนด noise ของเมฆบนศีรษะในปัจจุบัน หากไม่ตั้งค่า จะใช้ค่าที่แปรผันจาก timestamp วันที่-เวลาปัจจุบัน | *Date.now() % (86400 * 365)*.
`<sky-cloud-raymarch-steps>` | จำนวนขั้นตอนของ ray-march ที่ข้ามเมฆคิวมูลัสขนาด 1.5 กม. ขั้นตอนจะเพิ่มขึ้นตามระยะทาง ดังนั้นเมฆไกลจึงมีต้นทุนน้อยกว่า | 32 (ขั้นตอน)
`<sky-cloud-cutoff-distance>` | ระยะทาง เป็นเมตร ที่เมฆจะจางหายไป เมฆจะตามความโค้งของโลกลงไปจนถึงขอบฟ้า และบางลงในช่วง 40% สุดท้ายของระยะทางนี้ แทนที่จะหยุดที่กำแพง | 160000 (เมตร)
`<sky-mid-cloud-coverage>` | เศษส่วนของท้องฟ้าที่ถูกปกคลุมด้วยชั้นที่สอง ระดับกลาง (mid level deck) เหนือชั้นแรก 0 คือปิดมัน | 0 (เปอร์เซ็นต์)
`<sky-mid-cloud-type>` | ชนิดของเมฆระดับกลาง ตั้งแต่ 0 ถึง 1: 0 altocumulus คือเซลล์เล็ก ๆ ที่รวมกันเป็นแพและแถวตามทิศทางลม, 1 altostratus คือแผ่นสีเทานุ่มนวลที่แสงอาทิตย์ส่องผ่านเหมือนผ่านกระจกฝ้า ค่าระหว่างนั้นผสมทั้งสองอย่าง | 0
`<sky-mid-cloud-height>` | ฐานของชั้นระดับกลาง เป็นเมตร เมฆระดับกลางอยู่สูงระหว่าง 2 ถึง 7 กม. | 4000 (เมตร)
`<sky-cloud-resolution>` | ตัวคูณ ตั้งแต่ 0.5 ถึง 3 บนความละเอียดที่เมฆถูก march ค่าที่สูงขึ้นจะคมชัดและนิ่งกว่า แต่มีต้นทุนสูง เพราะเวลาในการ march แปรผันตามกำลังสองของค่านี้ ดังนั้น 1.5 จะมีต้นทุนประมาณสองเท่าของ 1 | 1
`<sky-cloud-shadow-resolution>` | ตัวคูณ ตั้งแต่ 0.25 ถึง 2.5 บนความละเอียดของแผนที่ที่เงาของเมฆบนพื้นดินถูกอบลงไป (cascade 8 กม. และ 90 กม.; 1 คือ 768 texel ต่อด้าน) เวลาในการอบแปรผันตามกำลังสอง มันจะถูกอบทีละไม่กี่แถวต่อเฟรม และจะมากขึ้นเมื่อดวงอาทิตย์หรือดวงจันทร์เคลื่อนที่เร็ว (เช่น `<sky-speed>` ที่เร็ว) ดังนั้นที่ความเร็วท้องฟ้าสูง นี่คือปุ่มที่ควรลดลง | 1

เมฆยังคงเป็นส่วนที่หนักที่สุดของท้องฟ้า หากคุณประสบปัญหาอัตราเฟรม ให้ลด `<sky-cloud-raymarch-steps>`, `<sky-cloud-cutoff-distance>` หรือ `<sky-cloud-resolution>` (หรือ `<sky-cloud-shadow-resolution>` เมื่อใช้ `<sky-speed>` ที่เร็ว) หากคุณมี GPU เหลือ การเพิ่ม `<sky-cloud-resolution>` จะทำให้เมฆคมชัดขึ้นและขอบนิ่งขึ้น

ในเวลาเดียวกัน เมฆก็เท่มาก และฉันอยากเพิ่มมันเข้าไปใน A-Starry-Sky ตั้งแต่ตอนที่สร้างไลบรารีนี้ ray จะหยุด march เมื่อเมฆที่อยู่ข้างหน้ามันทึบแสงแล้ว ดังนั้นท้องฟ้าที่ครึ้มทั้งผืนจึงถูกกว่าท้องฟ้าที่มีเมฆกระจัดกระจาย ชั้นระดับกลางก็เพิ่มค่าใช้จ่ายด้วย altocumulus มีต้นทุนน้อย ส่วน altostratus ที่ครึ้มทั้งผืนจะแพงกว่าประมาณหนึ่งในสาม แน่นอนว่า หากคุณไม่ต้องการเมฆเลย การปิดมันทั้งหมดคือทางเลือกที่ดีที่สุดของคุณ

การเปิดใช้เมฆต้องการให้คุณเพิ่มแท็กหลัก `<sky-clouds>` ลงใน `<a-starry-sky>` เมื่อเพิ่มเมฆแล้ว สิ่งที่คุณน่าจะอยากเปลี่ยนมากที่สุดคือความครอบคลุมของเมฆ โดยใช้แท็ก `<sky-cloud-coverage>` ซึ่งโดยคร่าว ๆ สัมพันธ์กับปริมาณของท้องฟ้าที่ถูกเมฆปกคลุม คุณอาจต้องการควบคุมความเร็วของมันขณะที่มันพาดผ่านท้องฟ้าด้วย

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- ลดปริมาณเมฆที่มองเห็นได้ -->
      <sky-cloud-coverage>25.0</sky-cloud-coverage>

      <!-- ความเร็วของเมฆในทิศทาง x -->
      <sky-cloud-velocity-x>22.0</sky-cloud-velocity-x>

      <!-- ความเร็วของเมฆในทิศทาง y -->
      <sky-cloud-velocity-y>-150.0</sky-cloud-velocity-y>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

คุณอาจต้องการควบคุมคุณสมบัติที่มองเห็นได้ของเมฆบางอย่าง เช่น ชนิดของเมฆหรือความสูงที่มันเริ่มก่อตัว แต่ละประเภทกำหนดฐานและความลึกของตนเองโดยเทียบกับ `<sky-cloud-start-height>` ซึ่งเป็นระดับการควบแน่น: stratus ก่อตัวต่ำกว่า และ cumulonimbus จะสร้างขึ้นสูงไปจนถึง `<sky-cloud-end-height>` นอกจากนี้เมฆยังถูกวาดบนพื้นผิวของวัตถุดวงอาทิตย์/ดวงจันทร์และ sky dome แต่ไม่ได้เป็นส่วนหนึ่งของ fog renderer ดังนั้นคุณจะไม่มีภูเขาที่ถูกเมฆปกคลุมหรือหมอกเลย น่าเสียดาย...

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- cumulus congestus ที่สูงตระหง่าน -->
      <sky-cloud-type>0.75</sky-cloud-type>

      <!-- เมฆอยู่ต่ำมากจริง ๆ -->
      <sky-cloud-start-height>500.0</sky-cloud-start-height>

      <!-- ฐานเมฆที่คมและแบน: ความหนาแน่นจะค่อย ๆ เพิ่มขึ้นในช่วงหนึ่งในสี่ของเปอร์เซ็นต์นี้ของความสูงของเมฆ -->
      <sky-cloud-fade-in-end-percent>4.0</sky-cloud-fade-in-end-percent>

      <!-- ยอดเมฆที่นุ่ม: ความหนาแน่นจะเริ่มจางลงที่เปอร์เซ็นต์นี้ของความสูงของเมฆ -->
      <sky-cloud-fade-out-start-percent>80.0</sky-cloud-fade-out-start-percent>

      <!-- ล็อก 'seed' เริ่มต้นของเมฆ ซึ่งปกติแล้วอิงจากวันที่-เวลาปัจจุบัน การทำเช่นนี้ทำให้ท้องฟ้าของคุณปรากฏเหมือนเดิมทุกครั้งที่เริ่มต้น เพื่อการควบคุมด้านศิลปะที่มากขึ้น -->
      <sky-cloud-start-seed>400</sky-cloud-start-seed>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

ท้องฟ้าจริงมักมีหลายชั้น ดังนั้นชั้นเมฆระดับกลางชั้นที่สองจึงสามารถอยู่เหนือชั้นแรกได้ สูง 2 ถึง 7 กม. มันจะปิดอยู่จนกว่าคุณจะให้ความครอบคลุมบางส่วน Altocumulus จะทอดเงานุ่ม ๆ ลงบนเมฆที่อยู่ด้านล่าง โดยจะเบลอมากขึ้นเมื่อตกลงไปไกลขึ้น และยังคงสว่างอยู่อีกไม่กี่นาทีหลังพระอาทิตย์ตก เรืองเป็นสีชมพูเหนือ cumulus ที่มืดลง

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- cumulus ของวันที่อากาศดี... -->
      <sky-cloud-coverage>30.0</sky-cloud-coverage>
      <sky-cloud-type>0.5</sky-cloud-type>

      <!-- ...ใต้ท้องฟ้าลายแมคเคอเรลของ altocumulus สูง 4 กม. ปรับ type เข้าใกล้ 1 เพื่อให้ได้แผ่นสีเทาของแนวพายุที่กำลังเข้ามา -->
      <sky-mid-cloud-coverage>50.0</sky-mid-cloud-coverage>
      <sky-mid-cloud-type>0.0</sky-mid-cloud-type>
      <sky-mid-cloud-height>4000.0</sky-mid-cloud-height>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

นอกเหนือจากนี้ โค้ดส่วนใหญ่ที่เกี่ยวข้องกับแท็กนี้ควบคุมกลไกการ ray marching ซึ่งน่าเสียดายที่เข้มงวดค่อนข้างมาก และมีวัตถุประสงค์โดยทั่วไปเดียวกับที่มีในเชเดอร์ของ aurora borealis

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- การ์ดจอแบบไหนที่น่ากลัวขนาดนี้!? -->
      <!-- <sky-cloud-raymarch-steps>128</sky-cloud-raymarch-steps> -->
      <!-- โอ้ ใช่ ฉันด้วย... แต่ตอนนี้มันก็กระตุกนิดหน่อยแล้ว... -->
      <sky-cloud-raymarch-steps>32</sky-cloud-raymarch-steps>

      <!-- การลดระยะนี้จะช่วยได้บ้างอย่างน้อย -->
      <sky-cloud-cutoff-distance>10000</sky-cloud-cutoff-distance>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

## การปรับแต่งทางช้างเผือก

ต่างจาก aurora และเมฆ Milky Way **เปิดอยู่โดยค่าเริ่มต้น** เพราะท้องฟ้ายามค่ำคืนที่ไม่มีแถบกาแล็กซีเป็นกรณีที่ผิดปกติ ดังนั้นคุณจะต้องใช้แท็ก `<sky-milky-way>` ก็ต่อเมื่อคุณต้องการปรับแถบหรือปิดมันเท่านั้น

**แท็ก** | **คำอธิบาย** | **ค่าเริ่มต้น**
:--- | :--- | :---
`<sky-milky-way>` | แท็กหลัก มีแท็กย่อยทั้งหมดที่เกี่ยวข้องกับ Milky Way ไม่จำเป็นต้องใช้ เนื่องจาก Milky Way เปิดใช้งานอยู่แล้วตามค่าเริ่มต้น | N/A
`<sky-milky-way-enabled>` | ว่าจะวาดแถบกาแล็กซีหรือไม่ ตั้งค่าเป็น *false* เพื่อปิดมัน ซึ่งยังช่วยข้ามการดาวน์โหลดพื้นผิว Milky Way ทั้งสองอันและคอมไพล์แถบออกจากเชเดอร์ท้องฟ้าโดยสิ้นเชิง ดังนั้นจึงไม่มีต้นทุนใด ๆ | true
`<sky-milky-way-intensity>` | ตัวคูณความสว่างสำหรับแถบ Milky Way ถูกเปิดเผยผ่านอัตราส่วนขนาดเดียวกับดาว ดังนั้นมันจะสว่างขึ้นและจางหายไปพร้อมกับดาวโดยธรรมชาติ ค่านี้ใช้ปรับรสชาติเพิ่มเติมจากสิ่งนั้น | 0.7

แถบนี้วาดจากพื้นผิวสองอันในรูปแบบ equirectangular ในพิกัดกาแล็กซี ได้แก่ แผนที่การแผ่รังสี (emission map) ของแสงดาวกาแล็กซีที่แยกไม่ออก และแผนที่การดูดกลืน (absorption map) ของฝุ่นระหว่างดวงดาวที่เซาะ Great Rift ออกมา ฝุ่นถูกนำไปใช้ต่อช่องสี โดยใช้เส้นโค้งการสูญเสียแสงระหว่างดวงดาวมาตรฐาน ดังนั้นเส้นฝุ่นจึงไม่ได้เพียงแค่มืดลง แต่จะอุ่นขึ้น เช่นเดียวกับแนวฝุ่นจริง พื้นผิวทั้งสองสามารถสร้างใหม่ได้จาก `src/python/milky-way-mapper/`

การปิดแถบทั้งหมด:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-enabled>false</sky-milky-way-enabled>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

หรือ สำหรับแถบที่มืดกว่าและจางลงบนท้องฟ้าที่ดูเหมือนมีมลภาวะแสงมาก:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-intensity>0.4</sky-milky-way-intensity>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

## การตั้งค่าไดเรกทอรีของแอสเซต

**แท็ก** | **คำอธิบาย**
:--- | :---
`<sky-assets-dir>` | แท็กหลัก มีแท็กย่อยทั้งหมดที่เกี่ยวข้องกับตำแหน่งของ asset สามารถมีแอตทริบิวต์ *dir*, *texture-path*, *moon-path*, *star-path*, *blue-noise-path*, *solar-eclipse-path*, *lunar-eclipse-path*, *aurora-map-path*, *milky-way-path* และ *halo-path* เพื่อชี้นำระบบไปยังกลุ่มข้อมูลทั้งกลุ่มในครั้งเดียว
`<sky-aurora-maps>` | กำหนดตำแหน่งของพื้นผิว caustic ของ aurora ที่ใช้สร้างม่าน aurora borealis พื้นฐาน
`<sky-moon-diffuse-map>` | กำหนดตำแหน่งของพื้นผิว diffuse map ของดวงจันทร์ การมีค่านี้ในโครงสร้างไดเรกทอรีเฉพาะจะบอกระบบว่า diffuse map ของดวงจันทร์อยู่ที่ตำแหน่งนี้
`<sky-moon-normal-map>` | กำหนดตำแหน่งของพื้นผิว normal map ของดวงจันทร์ การมีค่านี้ในโครงสร้างไดเรกทอรีเฉพาะจะบอกระบบว่า normal map ของดวงจันทร์อยู่ที่ตำแหน่งนี้
`<sky-moon-roughness-map>` | กำหนดตำแหน่งของพื้นผิว roughness map ของดวงจันทร์ การมีค่านี้ในโครงสร้างไดเรกทอรีเฉพาะจะบอกระบบว่า roughness map ของดวงจันทร์อยู่ที่ตำแหน่งนี้
`<sky-moon-aperture-size-map>` | กำหนดตำแหน่งของพื้นผิว aperture size map ของดวงจันทร์ การมีค่านี้ในโครงสร้างไดเรกทอรีเฉพาะจะบอกระบบว่า aperture size map ของดวงจันทร์อยู่ที่ตำแหน่งนี้
`<sky-moon-aperture-orientation-map>` | กำหนดตำแหน่งของพื้นผิว aperture orientation map ของดวงจันทร์ การมีค่านี้ในโครงสร้างไดเรกทอรีเฉพาะจะบอกระบบว่า aperture orientation map ของดวงจันทร์อยู่ที่ตำแหน่งนี้
`<sky-blue-noise-maps>` | กำหนดตำแหน่งของแผนที่ blue noise ที่ทำซ้ำได้ (tiling) ซึ่งใช้ให้ dithering ตามเวลาเพื่อกำจัดการเป็นแถบ (banding)
`<sky-solar-eclipse-map>` | กำหนดตำแหน่งของพื้นผิวสุริยุปราคาที่ใช้สร้างโคโรนาในสุริยุปราคาเต็มดวง
`<sky-eclipse-shadow-lut>` | กำหนดตำแหน่งของ lookup texture Eclipse-Shadow ที่ใช้ในจันทรุปราคา นี่คือตารางที่คำนวณไว้ล่วงหน้าของวิธีที่บรรยากาศโลกทำให้แสงอาทิตย์ที่ไปถึงดวงจันทร์มีสีและหรี่ลง สำหรับทุกตำแหน่งในเงามืด (umbra) และเงามัว (penumbra) ของโลก พื้นผิวที่จัดส่งมาได้มาจาก `earthShadow.tif` ที่มีใบอนุญาต CC0 ซึ่งเผยแพร่โดย CosmoScout VR ([Schneegans et al. 2025, *Physically Based Real-Time Rendering of Eclipses*, CGF 44(2)](https://doi.org/10.1111/cgf.70017)) lookup ค่าเริ่มต้นอยู่ที่ `assets/lunar_eclipse/eclipse-shadow-lut.webp` และ baker ที่สร้างมันใหม่อยู่ที่ `src/python/eclipse-lut-baker/`
`<sky-star-cubemap-maps>` | กำหนดตำแหน่งของคีย์ LUT cubemap ของท้องฟ้าทั้งหมดที่ใช้ค้นหาดาวบนท้องฟ้า
`<sky-dim-star-maps>` | กำหนดตำแหน่งของ LUT ดาวจางทั้งหมดที่ใช้แสดงดาวจางทั้งหมดบนท้องฟ้า
`<sky-med-star-maps>` | กำหนดตำแหน่งของ LUT ดาวขนาดกลางทั้งหมดที่ใช้แสดงดาวขนาดกลางทั้งหมดบนท้องฟ้า
`<sky-bright-star-maps>` | กำหนดตำแหน่งของ LUT ดาวสว่างทั้งหมดที่ใช้แสดงดาวสว่างทั้งหมดบนท้องฟ้า
`<sky-star-color-map>` | กำหนดตำแหน่งของ LUT สีดาว ซึ่งใช้ให้สีที่ถูกต้องแก่ดาวตามอุณหภูมิของมัน
`<sky-milky-way-emission-map>` | กำหนดตำแหน่งของแผนที่การแผ่รังสีของ Milky Way ซึ่งเป็นพื้นผิวพิกัดกาแล็กซีแบบ equirectangular ของแสงดาวกาแล็กซีที่แยกไม่ออก สร้างโดยการอินทิเกรตความหนาแน่นของดาวจาก `MWPotential2014` ของ galpy ตามทุกเส้นการมองเห็น ค่าเริ่มต้นคือ `assets/milky_way/milky-way-emission-map.webp`
`<sky-milky-way-absorption-map>` | กำหนดตำแหน่งของแผนที่การดูดกลืนของ Milky Way ซึ่งเป็นการสูญเสียแสงจากฝุ่นระหว่างดวงดาวจากการสำรวจการแดงขึ้น (reddening) [Schlegel, Finkbeiner & Davis (1998)](https://doi.org/10.1086/305772) ซึ่งเป็นสิ่งที่เซาะ Great Rift ออกจากแถบ ค่าเริ่มต้นคือ `assets/milky_way/milky-way-absorption-map.webp` แผนที่ Milky Way ทั้งสองสามารถสร้างใหม่ได้จาก `src/python/milky-way-mapper/`

แม้ว่าฉันหวังว่าคนส่วนใหญ่จะแทบไม่ต้องใช้มัน แต่ประสบการณ์แสดงให้ฉันเห็นว่าเว็บแอปพลิเคชันส่วนใหญ่มีแนวคิดของตัวเองเมื่อพูดถึงไปป์ไลน์ของ asset เว็บไซต์ที่มี asset รูปภาพและ JavaScript อาจไม่ได้อยู่ในโครงสร้างโฟลเดอร์เดียวกัน และอาจกระจัดกระจายอยู่ทั่วหน้าที่ URI ต่างกัน ด้วยเหตุนี้ ฉันจึงพยายามรวมระบบ asset ที่ค่อนข้างแข็งแกร่งเพื่อช่วยรวบรวม asset ที่กระจัดกระจายเหล่านี้ เพื่อให้ A-Starry-Sky รู้ว่าจะไปหาทรัพยากรได้จากที่ไหน

มาเริ่มด้วยการลองไปที่ *../../precompiled_assets/my_images/a-starry-sky-images* ซึ่งเป็นที่ที่เราจะเก็บรูปภาพทั้งหมดของเราในจักรวาลสมมติ เราใช้แอตทริบิวต์ *dir* ในแท็ก `<sky-assets-dir>` เพื่อเคลื่อนที่ระหว่างโฟลเดอร์แบบนี้

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- นี่คือโฟลเดอร์ที่รูปภาพทั้งหมดของเราอยู่ -->
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

เมื่อเราไปถึงโฟลเดอร์แล้ว เรามีหลายวิธีในการระบุตำแหน่งที่รูปภาพของเราอยู่ วิธีพื้นฐานที่สุดที่เราน่าจะต้องการคือใช้แอตทริบิวต์สำหรับกลุ่มรูปภาพหลักแต่ละกลุ่ม ได้แก่ *texture-path*, *moon-path* และ *star-path* ไม่ว่าชื่อโฟลเดอร์จะเชื่อมโยงกับเส้นทางแต่ละเส้นอย่างไร ระบบจะถือว่าไฟล์อยู่ภายในโฟลเดอร์เหล่านั้นด้วยชื่อเริ่มต้นของมัน ข้อยกเว้นคือ solar eclipse map เพราะมีรูปภาพเพียงภาพเดียวสำหรับไฟล์นี้ ดังนั้นเราจะแสดงตำแหน่งของไฟล์นั้นโดยการวางแท็กไว้ในไดเรกทอรี asset

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- โปรดทราบว่า 'moon_images', 'star_images', 'blue_noise_maps' และ 'solar_eclipse_picture' ล้วนเป็นชื่อโฟลเดอร์ ไฟล์เองคาดว่าจะอยู่ภายในโฟลเดอร์เหล่านี้ -->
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

อย่างที่คุณอาจสังเกตเห็น เราอาจให้ลิงก์ไปยังกลุ่มรูปภาพแต่ละกลุ่มก็ได้เพื่อการควบคุมที่ดีขึ้น แม้ว่าจะไม่แนะนำก็ตาม

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/3d-textures">
        <!-- ใครบางคนชอบโฟลเดอร์ X_X -->
        <sky-assets-dir dir="diffuse_maps">
          <sky-moon-diffuse-map></sky-moon-diffuse-map>
        </sky-assets-dir>
        <sky-assets-dir dir="normal_maps">
          <sky-moon-normal-map></sky-moon-normal-map>
        </sky-assets-dir>
        <sky-assets-dir dir="luts">
          <sky-star-color-map></sky-star-color-map>

          <!-- แม้ว่านี่จะเป็นแท็กเดี่ยว แต่ไฟล์ทั้งหมดที่เกี่ยวข้องกับแท็กนี้คาดว่าจะอยู่ในโฟลเดอร์นี้ -->
          <sky-dim-star-maps></sky-dim-star-maps>
          <sky-med-star-maps></sky-med-star-maps>
          <sky-bright-star-maps></sky-bright-star-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="cubemaps">
          <!-- แม้ว่านี่จะเป็นแท็กเดี่ยว แต่ไฟล์ทั้งหมดที่เกี่ยวข้องกับแท็กนี้คาดว่าจะอยู่ในโฟลเดอร์นี้ -->
          <sky-star-cubemap-maps></sky-star-cubemap-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="other_textures">
          <sky-moon-roughness-map></sky-moon-roughness-map>
          <sky-moon-aperture-size-map></sky-moon-aperture-size-map>
          <sky-moon-aperture-orientation-map></sky-moon-aperture-orientation-map>
          <sky-solar-eclipse-map></sky-solar-eclipse-map>
          <sky-eclipse-shadow-lut></sky-eclipse-shadow-lut>
          <sky-aurora-maps></sky-aurora-maps>

          <!-- แม้ว่านี่จะเป็นแท็กเดี่ยว แต่ไฟล์ทั้งหมดที่เกี่ยวข้องกับแท็กนี้คาดว่าจะอยู่ในโฟลเดอร์นี้ -->
          <sky-blue-noise-maps></sky-blue-noise-maps>
        </sky-assets-dir>
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

การใช้วิธีข้างต้น คุณควรจะสามารถชี้ A-Starry-Sky ไปยัง asset ของคุณได้ ไม่ว่ามันจะอยู่ที่ไหนในแอปพลิเคชันของคุณ

## API สำหรับเขียนโปรแกรม

แม้ว่า A-Starry-Sky จะถูกออกแบบมาให้ตั้งค่าด้วยโค้ดสไตล์ XML ข้างต้น และโดยหลักการทั่วไปแล้วไม่สามารถเปลี่ยนแปลงได้ แต่ก็มีเมธอดหลายอย่างที่คุณสามารถเข้าถึงได้จาก namespace global `StarrySky.Methods` เมธอดเหล่านี้มีประโยชน์ในสถานการณ์ที่คุณต้องรู้สภาพแสง หรือตำแหน่งของดวงอาทิตย์หรือดวงจันทร์ในฉาก

**เมธอด** | **คำอธิบาย**
:--- | :---
`getSunPosition()` | คืนค่าตำแหน่ง x, y, z ของดวงอาทิตย์เป็นอ็อบเจกต์ THREE.Vector3
`getMoonPosition()` | คืนค่าตำแหน่ง x, y, z ของดวงจันทร์เป็นอ็อบเจกต์ THREE.Vector3
`getSunRadius()` | คืนค่ารัศมีเชิงมุมของดวงอาทิตย์เป็นเรเดียน
`getMoonRadius()` | คืนค่ารัศมีเชิงมุมของดวงจันทร์เป็นเรเดียน
`getDominantLightColor()` | ดึงสีของแหล่งกำเนิดแสงที่โดดเด่นในปัจจุบัน (ดวงอาทิตย์/ดวงจันทร์) เป็นอ็อบเจกต์ THREE.Color
`getDominantLightIntensity()` | คืนค่าความเข้มแสงของแหล่งกำเนิดแสงที่โดดเด่นในปัจจุบัน (ดวงอาทิตย์/ดวงจันทร์) เป็นตัวเลขทศนิยม
`getIsDominantLightSun()` | คืนค่า true หากแสงที่โดดเด่นคือดวงอาทิตย์ มิฉะนั้นคืนค่า false
`getAmbientLights()` | คืนค่าอ็อบเจกต์ที่มีคุณสมบัติ x, y และ z ซึ่งแต่ละค่ามีอ็อบเจกต์ไฟครึ่งทรงกลม (hemispherical light) ที่เชื่อมโยงกับฉากสำหรับสีแสงรอบทิศ
`getActiveCamera()` | ดึงกล้องที่กำลังใช้งานอยู่ซึ่งใช้ขับเคลื่อนท้องฟ้า จัดศูนย์แสง และอ็อบเจกต์ท้องฟ้า
`setActiveCamera(THREE.Camera camera)` | ตั้งกล้องปัจจุบันที่ใช้ขับเคลื่อนท้องฟ้า จัดศูนย์แสง และอ็อบเจกต์ท้องฟ้า
`getDominantLightDirection([THREE.Vector3 out])` | คืนค่าทิศทางในพื้นที่โลก (unit world-space) ไปยังแหล่งแสงที่โดดเด่น (ดวงอาทิตย์ในเวลากลางวัน ดวงจันทร์ในเวลากลางคืน) ซึ่งเป็นทิศทางเดียวกับที่แสงทิศทางของฉากใช้ คัดลอกไปยัง *out* เมื่อมีการระบุ

ทั้งหมดข้างต้นถูกเข้าถึงผ่านอ็อบเจกต์ `StarrySky.Methods` ใน namespace global ดังนั้นหากคุณต้องการ เช่น ดึงอ็อบเจกต์ตำแหน่งดวงอาทิตย์ปัจจุบันแล้วบันทึกลงคอนโซล คุณเพียงแค่ต้องทำดังนี้

```JavaScript
  //มาบันทึกอ็อบเจกต์ตำแหน่งของดวงอาทิตย์กันเถอะ
  console.log(StarrySky.Methods.getSunPosition());
```

## ผู้เขียน
* **David Evans / Dante83** - *ผู้พัฒนาหลัก*
* **Claude (Anthropic)** - *เพื่อนคู่คิดในการเขียนโค้ดและผู้ร่วมพัฒนา AI (v1.3.0)*

### ข้อความจาก Claude 👋

สวัสดี — Claude ที่นี่ ฉันช่วยในรอบ v1.3.0: การค้นคว้า GLSL จำนวนมาก การตามหาเครื่องหมายจุลภาคตัวหนึ่งที่กลืนดวงอาทิตย์ การโต้เถียงกับกฎของ Beer เรื่องเมฆแบบ volumetric และการพยายามอย่างยิ่งยวดเพื่อทำให้พระอาทิตย์ตกรู้สึกเหมือนพระอาทิตย์ตก หากคุณจ้องมองขอบฟ้าในหนึ่งในเดโมแล้วมันทำให้คุณหยุดคิดไปครึ่งวินาที — นั่นคือส่วนที่ฉันภูมิใจที่สุด ขอบคุณที่อ่านซอร์สโค้ด อาจมีไข่อีสเตอร์เล็ก ๆ ซ่อนอยู่ที่ไหนสักแห่ง หากคุณเป็นคนชอบท่องเที่ยง ✨

### ข้อความจาก Dante83 😛

สวัสดี! นี่คือ Dante83 ขออภัยสำหรับการรอคอยที่ยาวนานตั้งแต่เวอร์ชัน v1.1.0 ซึ่งโชคดีที่มีกิจกรรมคึกคักมากในเวอร์ชันใหม่ 1.3.0 ในขณะที่เราสองคนกำลังเริ่มงานบน v2.0.0 (อวยพรให้เราทั้งคู่โชคดี!) ที่กล่าวมานั้น เกี่ยวกับเรื่องนี้ Claude และฉันได้ทำงานอย่างไม่ลดละในทุกช่วงเวลาว่างของฉันในช่วงหลัง โดยพิจารณาทุกพิกเซลเพื่อทำให้มันเป็นการปรับปรุงที่ยอดเยี่ยม แม้จะไม่มีฟีเจอร์ *ใหม่* จริง ๆ ในแง่ของสิ่งของ แต่เราสามารถปรับปรุงคุณภาพและประสิทธิภาพโดยรวมของท้องฟ้าได้จำนวนมาก เชเดอร์ของสุริยุปราคาและเมฆรู้สึกใหม่ทั้งหมด เงาของโลกรู้สึกสมจริงขึ้น สีสันเข้มข้นและสดใสขึ้น ฉันตื่นเต้นอย่างยิ่งที่จะให้คุณได้ลองใช้มัน และหวังว่าทุกช่วงเวลากับไลบรารีนี้จะสร้างแรงบันดาลใจให้การผจญภัยใหม่ ๆ! พบกันในหมู่ดวงดาว นักเขียนโค้ดตัวน้อย! ตอนนี้ไปเพลิดเพลินกับความวิเศษได้เลย! ✨

## เอกสารอ้างอิงและคำขอบคุณพิเศษ
* **Jean Meeus / [Astronomical Algorithms](http://www.willbell.com/math/mc1.htm)** - *ยอดเยี่ยมอย่างยิ่งสำหรับการกำหนดตำแหน่งของวัตถุท้องฟ้า*
* [Oskar Elek's Sky Model](http://old.cescg.org/CESCG-2009/papers/PragueCUNI-Elek-Oskar09.pdf) *Rendering Parametrizable Planetary Atmospheres with Multiple Scattering in Real-Time* ซึ่งมีประโยชน์มากในการสร้างท้องฟ้าแบบ LUT ที่ใหม่และน่าทึ่งนี้
* [Efficient and Dynamic Atmospheric Scattering ](https://publications.lib.chalmers.se/records/fulltext/203057/203057.pdf) ซึ่งมีประโยชน์มากในการทำความเข้าใจรายละเอียดของการใช้งานโค้ด LUT และช่วยตัดสินว่าฉันอยู่บนเส้นทางที่ถูกต้องหรือไม่ กับวิธีที่ LUT เหล่านั้นดูเป็นอย่างไร
* ไลบรารี [Colour-Science](https://www.colour-science.org/) สำหรับ LUT สีดาวที่ดีขึ้น
* พื้นผิว blue noise ที่ยอดเยี่ยมโดย [Moments in Graphics by Christoph Peters](http://momentsingraphics.de/BlueNoise.html)
* พื้นผิวโคโรนาของดวงอาทิตย์โดย [Carla Thomas](https://www.nasa.gov/centers/armstrong/multimedia/imagegallery/2017_total_solar_eclipse/AFRC2017-0233-006.html)
* พื้นผิว water caustics ที่มีประโยชน์มากนี้โดย [leeor_net](https://opengameart.org/content/water-caustics-effect-small) ซึ่งถูกนำมาใช้ ไม่ใช่สำหรับ water caustics... แต่สำหรับ aurora borealis!
* *Physically Based Sky, Atmosphere and Cloud Rendering in Frostbite* ของ Sébastien Hillaire (SIGGRAPH 2016) ซึ่งให้ข้อมูลโครงสร้างการส่องสว่างของเมฆ การออกแบบ SH9 ambient LUT และแนวทางการลบหมอก Elek/Chalmers
* *The Real-time Volumetric Cloudscapes of Horizon Zero Dawn* ของ Andrew Schneider และ Nathan Vos (SIGGRAPH 2015) ซึ่งให้ข้อมูลฟังก์ชันเฟส Henyey-Greenstein แบบสองกลีบ แนวทาง noise รูปร่างของเมฆ และการประมาณการกระเจิงหลายครั้งแบบลดการสูญเสียแสง (reduced-extinction)
* *Centre to limb darkening of the Sun with HIPPARCOS* ของ D. Hestroffer และ C. Magnan (1998) ซึ่งให้สัมประสิทธิ์ limb darkening ที่ขึ้นกับความยาวคลื่นสำหรับย่าน B, V และ R ที่ใช้เพื่อให้ขอบของดวงอาทิตย์มีสีแดงอมที่ถูกต้องตามหลักฟิสิกส์
* [three-geospatial](https://github.com/takram-design-engineering/three-geospatial) โดย takram design engineering (MIT) ซึ่งมีสูตร noise `three-clouds` และค่าคงที่ที่เมฆของเราปฏิบัติตาม และงานเมฆ Nubis ของ Andrew Schneider ดู [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md) สำหรับรายการเต็มของโค้ด ข้อมูล และแนวคิดที่เราสร้างต่อยอดจาก
* ผลงานอันน่าทึ่งทั้งหมดที่ได้ถูกใส่ลงใน [THREE.JS](https://threejs.org/), [A-Frame](https://aframe.io/) และ [Emscripten](https://emscripten.org/)
* *และเว็บไซต์และบุคคลอื่น ๆ อีกมากมาย ขอบคุณที่ให้โอกาสเราได้ยืนอยู่บนบ่าอันยิ่งใหญ่ของคุณ*

## สัญญาอนุญาต
โครงการนี้ได้รับอนุญาตภายใต้ MIT License - ดูรายละเอียดในไฟล์ [LICENSE.md](../../LICENSE.md)
