[🇬🇧 English](../../README.md) · [🌍 Bahasa Indonesia ▾](../README.md)

# A-Starry-Sky

A-Starry-Sky adalah kubah langit untuk [A-Frame Web Framework](https://aframe.io/). Tujuannya menyediakan komponen sederhana dan siap pakai yang dapat Anda gunakan untuk membuat siklus siang-malam yang indah dalam karya Anda.

> **Peringatan: membutuhkan GPU yang kuat — jangan dibuka di ponsel.**

**Kebutuhan GPU:** browser Anda harus melaporkan setidaknya 32 texture unit (`MAX_TEXTURE_IMAGE_UNITS`). WebGL2 hanya menjamin 16, dan pada perangkat dengan 16 unit sebagian adegan tidak akan tergambar. Anda dapat memeriksanya di [webglreport.com](https://webglreport.com/?v=2) pada bagian "Max Texture Image Units".

**[Demo Langsung](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=today)** — Langit waktu nyata untuk tanggal hari ini di atas gurun.

| Contoh | Deskripsi |
|:---|:---|
| [Gerhana Matahari](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=eclipse) | Gerhana matahari total dengan korona |
| [Gerhana Bulan](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=lunar-eclipse) | Bayangan Bumi di atas Bulan |
| [Bintang Natal (1226 M)](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=christmas-star) | Konjungsi besar Jupiter & Saturnus |
| [Mars](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars) | Atmosfer Mars kustom |
| [Atmosfer Kustom](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mie-rayleigh) | Nilai hamburan Mie/Rayleigh yang berbeda |
| [Ketinggian Tinggi](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude) | Langit dari ketinggian 20km |
| [Aurora Borealis](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora) | ⚠️ Sangat membebani GPU |
| [Awan Ringan](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-light) | ⚠️ Sangat membebani GPU |
| [Awan Sedang](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-medium) | ⚠️ Sangat membebani GPU |
| [Awan Tebal](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-heavy) | ⚠️ Sangat membebani GPU |
| [Layered Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=layered-clouds) | Kumulus di bawah lapisan altokumulus tingkat menengah · ⚠️ Sangat membebani GPU |
| [Mackerel Sky](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mackerel-sky) | Lapisan altokumulus bergelombang dalam cahaya sore · ⚠️ Sangat membebani GPU |
| [Overcast](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=overcast) | Stratus rendah di bawah lapisan altostratus tebal · ⚠️ Sangat membebani GPU |
| [Building Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=storm) | Awan menjulang yang berkembang menjadi badai · ⚠️ Sangat membebani GPU |
| [Sunset Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sunset-clouds) | Matahari terbenam menyinari dua lapisan awan dari bawah · ⚠️ Sangat membebani GPU |
| [Sundogs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sundogs) | Sundog dan lingkaran parhelik di sekitar matahari pagi yang rendah |
| [22° Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-22) | Cincin 22° klasik di sekeliling matahari |
| [Tangent Arcs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-arcs) | Busur singgung atas dan halo terlingkup |
| [Full Halo Display](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-mixed) | Cincin, sundog, dan busur sekaligus |
| [Moon Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=moon-halo) | Cincin 22° di sekeliling bulan |
| [Milky Way](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=milky-way) | Malam bulan baru dengan Bima Sakti di atas kepala |
| [Great Aurora Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora-storm) | Badai geomagnetik Kp 9 di atas Fairbanks, Alaska · ⚠️ Sangat membebani GPU |

> **Lebih baik bersama:** A-Starry-Sky 1.3.0 dirilis bersamaan dengan **a-water** dan **a-faraway-land**, dan beberapa fiturnya dibuat untuk keduanya. Bayangan, pantulan, dan cahaya langit mereka membaca langit ketika ketiganya ada di halaman. Semua yang ada di langit bekerja sendiri, tetapi **bayangan awan di darat dan laut, pantulan awan, cahaya langit yang diwarnai awan, serta pencahayaan dunia dari langit** (lihat [Menerangi Dunia di Bawah Langit](#menerangi-dunia-di-bawah-langit)) terutama bermanfaat jika medan dan air Anda berasal dari kedua library tersebut. Material three.js biasa yang diberi cahaya dan primitif A-Frame juga menerima bayangan awan, tetapi hanya a-water dan a-faraway-land yang membaca pantulan awan dan sisanya.

## Prasyarat

Ini dibuat untuk [A-Frame Web Framework](https://aframe.io/) versi 1.8.0+. Ini juga membutuhkan browser web yang kompatibel dengan Web XR.

`https://aframe.io/releases/1.8.0/aframe.min.js`

## Instalasi

Salin *a-starry-sky.v1.3.1.min.js* serta folder *assets* dan *wasm* ke dalam proyek Anda. Tambahkan skrip berikut ke HTML Anda — perhatikan bahwa `starry-sky-web-worker.js` **tidak** disertakan di sini; ia dirujuk langsung pada tag `<a-starry-sky>` sebagai gantinya.

Membangun dari sumber: versinya berada di `src/python/version.txt` (hanya `1.3.0`). Ubah berkasnya lalu jalankan `python3 src/python/make-combined.py`. Itu akan menulis `.js`/`.min.js` yang berversi, menimpa salinan stabil `.master.js`/`.master.min.js`, dan menghapus berkas versi sebelumnya dari `dist/`.

```html
<script src="https://aframe.io/releases/1.8.0/aframe.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/a-starry-sky.v1.3.1.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/wasm/interpolation-engine.js"></script>
```

Setelah referensi ini disiapkan, tambahkan komponen `<a-starry-sky>` ke dalam tag `<a-scene>` dari A-Frame dengan merujuk ke URL web worker status langit Anda seperti berikut.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js"></a-starry-sky>
</a-scene>
```

Kode sederhana ini akan memberi Anda langit yang bergerak secara real-time pada lintang dan bujur San Francisco, California. Namun, kita dapat melakukan jauh lebih banyak dari ini. A-Starry-Sky memiliki banyak tag HTML kustom untuk membantu menyesuaikan
status langit Anda.

**CATATAN: Kotak langit ini bersifat immutable. Artinya pengaturan awal yang Anda gunakan akan tetap konstan pada halaman mana pun. Sayangnya, untuk saat ini, membuat kode ini mutable terlalu sulit.**

## Mengatur Lokasi

**Tag** | **Deskripsi** | **Nilai Default**
:--- | :--- | :---
`<sky-location>` | Tag induk. Berisi tag anak sky-latitude dan sky-longitude. | N/A
`<sky-latitude>` | Mengatur lintang lokasi. Di utara khatulistiwa bernilai **positif**. | 38
`<sky-longitude>` | Mengatur bujur lokasi. Di barat [meridian nol](https://en.wikipedia.org/wiki/Prime_meridian) bernilai **negatif**. | -122

Anda dapat mengatur langit ke lintang dan bujur mana pun di planet Bumi. Lokasi berguna untuk memberi pemain rasa musim, dengan mengubah lintasan matahari atau bulan. Lintang juga menentukan bintang mana yang terlihat di langit malam Anda. Baik lintang maupun bujur juga penting bagi peristiwa yang bergantung waktu seperti gerhana matahari dan bulan. Ini sangat berlaku untuk gerhana matahari jika Anda ingin mengalami gerhana matahari total. Meski begitu, mengatur lokasi lebih mudah daripada memutuskan di mana harus berada. Cukup ambil lokasi yang Anda inginkan dari [Google Earth](https://earth.google.com/web/) atau sumber peta lainnya, lalu masukkan nilainya ke dalam tag masing-masing seperti berikut,

Mari pergi ke New York!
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

Oke, tapi bagaimana dengan Perth, Australia?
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

Perhatikan bahwa bujur di sebelah barat [meridian nol](https://en.wikipedia.org/wiki/Prime_meridian) bernilai negatif (mis. New York, Buenos Aires).

## Mengatur Waktu

**Tag** | **Deskripsi** | **Nilai Default**
:--- | :--- | :---
`<sky-time>` | Tag induk. Berisi semua tag anak yang terkait dengan elemen tanggal atau waktu. | N/A
`<sky-date>` | String tanggal-waktu lokal dengan format **TAHUN-BULAN-HARI JAM:MENIT:DETIK**/*2021-03-21 13:45:51*. Nilai jam juga berdasarkan sistem 0-23 jam. 0 adalah 12 AM dan 23 adalah 11PM. | Tanggal Saat Ini
`<sky-speed>` | Pengali waktu yang digunakan untuk mempercepat atau memperlambat perhitungan astronomi. | 1.0
`<sky-utc-offset>` | Selisih UTC untuk lokasi ini. Nilai negatif berada di sebelah barat [meridian nol](https://en.wikipedia.org/wiki/Prime_meridian), berlawanan dengan nilai bujur. **Perhatikan bahwa waktu UTC tidak mengikuti DST (waktu musim panas)** | `round(longitude / 15)`

Atur `<sky-date>` ke **waktu lokal** untuk lokasi yang Anda pilih, lalu atur `<sky-utc-offset>` agar sesuai dengan zona waktu tersebut. Misalnya, New York City adalah UTC-4 (musim panas) atau UTC-5 (musim dingin) — DST tidak diterapkan secara otomatis.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <!-- Pengaturan Lokasi Sebelumnya -->
    <sky-location>
      <sky-latitude>40.7</sky-latitude>
      <sky-longitude>-74.0</sky-longitude>
    </sky-location>

    <!-- Anda bisa mengatur offset UTC seperti ini! -->
    <sky-time>
      <sky-utc-offset>-4</sky-utc-offset>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

Perhatikan bahwa Anda sekali lagi menambahkan tag induk `<sky-time>` yang berisi semua tag anak yang relevan untuk pengaturan waktu kita.

Meski begitu, Anda tidak harus terpaku pada waktu mesin lokal. Mengapa tidak kita coba sesuatu yang lebih menarik, seperti perjalanan waktu! Saya dengar akan ada [gerhana matahari](https://eclipse.gsfc.nasa.gov/SEgoogle/SEgoogle2001/SE2024Apr08Tgoogle.html) yang menarik pada [8 April 2024 pukul 13:27 (13:27 dalam format 24 jam) di Del Rio, Texas](https://nationaleclipse.com/cities_total.html). Mari kita lihat!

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

Apakah Anda melewatkan [Bintang Natal](https://www.nasa.gov/feature/the-great-conjunction-of-jupiter-and-saturn)? Tidak, bukan yang itu. Yang tahun 1226 M. Nah, untung kita punya mesin waktu dan A-Starry-Sky sekarang mendukung planet :D.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <sky-date>1226-12-26 21:00:00</sky-date>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

Perjalanan waktu ini menyenangkan, tetapi Anda mungkin juga tertarik untuk mengubah *kecepatan* waktu. Siklus siang-malam sering berjalan lebih cepat di dunia game daripada di kenyataan, atau Anda mungkin ingin menghentikan waktu secara permanen untuk menangkap momen tertentu demi kebutuhan pencahayaan Anda. Untuk melakukannya, tambahkan tag `<sky-speed>`.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <!-- Sekarang akan ada delapan hari dunia dalam setiap satu hari kehidupan nyata. -->
      <sky-speed>8</sky-speed>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

Tentu saja, jika Anda melakukan ini di dunia yang persisten, pastikan untuk memperhitungkan aliran waktu yang dipercepat saat membuat HTML Anda. Namun, mengatur HTML dinamis untuk langit Anda sepenuhnya terserah Anda.

## Mengubah Pengaturan Atmosfer

**Tag** | **Deskripsi** | **Nilai Default**
:--- | :--- | :---
`<sky-atmospheric-parameters>` | Tag induk. Berisi semua tag anak yang terkait dengan pengaturan atmosfer. | N/A
`<sky-camera-height>` | Ketinggian kamera di atas bumi. | 0.0km
`<sky-mie-directional-g>` | Menjelaskan seberapa banyak cahaya dihamburkan ke depan oleh hamburan Mie, yaitu lingkaran putih kekuningan di sekitar matahari yang disebabkan oleh partikel yang lebih besar di atmosfer. Semakin tinggi mie-directional G, semakin berdebu tampilan atmosfer. | 0.8
`<sky-sun-intensity>` | Intensitas matahari dalam shader atmosfer. | 1367.0
`<sky-moon-intensity>` | Intensitas bulan dalam shader atmosfer. | 29.0
`<sky-mie-beta>` | Ketergantungan warna pada hamburan cahaya untuk hamburan Mie, yang terutama bertanggung jawab atas 'cahaya' dekat matahari. Hamburannya cukup seragam di semua frekuensi. | rgb(4.44E-3, 4.44E-3, 4.44E-3)
`<sky-rayleigh-beta>` | Ketergantungan warna pada hamburan cahaya untuk hamburan Rayleigh, yang terutama bertanggung jawab atas hamburan biru di langit. Perhatikan bahwa kanal biru memiliki hamburan paling besar secara default. | rgb(5.8e-3, 1.35e-2, 3.31e-2)
`<sky-ozone-beta>` | Ketergantungan warna pada hamburan cahaya untuk lapisan ozon, yang penting bagi biru pekat di sekitar matahari terbenam. | rgb(413.470734338, 413.470734338, 2.1112886E-13)
`<sky-atmosphere-height>` | Ketinggian batas setelah atmosfer 'berakhir'. | 80.0 km
`<sky-radius-of-earth>` | Jari-jari planet atau Bumi. | 6366.7 km
`<sky-rayleigh-scale-height>` | Tinggi skala peluruhan untuk hamburan Rayleigh, dengan asumsi peluruhan eksponensial. Hamburan Rayleigh berasal dari gas atmosfer dan oleh karena itu memiliki tinggi skala yang jauh lebih besar. | 8.4
`<sky-mie-scale-height>` | Tinggi skala peluruhan untuk hamburan Mie, dengan asumsi peluruhan eksponensial. Hamburan Mie berasal dari partikel yang lebih besar, sehingga cenderung meluruh lebih cepat, maka skala tinggi karakteristiknya lebih kecil. | 1.25
`<sky-ozone-percent-of-rayleigh>` | Persentase ozon yang saat ini ada di langit, yang digunakan untuk mengatur pantulan ozon saat matahari terbenam. | 6E-7
`<sky-moon-angular-diameter>` | Diameter sudut bulan sebagaimana tampak di langit.  | 3.15 derajat
`<sky-sun-angular-diameter>` | Diameter sudut matahari sebagaimana tampak di langit. | 3.38 derajat
`<sky-number-of-atmospheric-lut-ray-steps>` | Jumlah langkah menuju tepi langit yang ditempuh oleh penelusur sinar saat mengumpulkan cahaya untuk LUT atmosfer. | 60 langkah
`<sky-number-of-atmospheric-lut-gathering-steps>` | Jumlah langkah sudut yang diambil di setiap titik sepanjang sinar untuk hamburan orde ke-k. | 32 langkah
`<sky-number-of-scattering-orders>` | Jumlah pass hamburan orde-tinggi (ke-k) yang akan dipanggang ke dalam LUT hamburan dalam (inscattering). Nilai yang lebih tinggi meningkatkan kualitas dengan biaya waktu pemanggangan LUT. | 4
`<sky-parameters-color-red>` | Komponen merah yang digunakan dalam tag `<sky-rayleigh-beta>`, `<sky-mie-beta>` dan `<sky-ozone-beta>`. | N/A
`<sky-parameters-color-green>` | Komponen hijau yang digunakan dalam tag `<sky-rayleigh-beta>`, `<sky-mie-beta>` dan `<sky-ozone-beta>`. | N/A
`<sky-parameters-color-blue>` | Komponen biru yang digunakan dalam tag `<sky-rayleigh-beta>`, `<sky-mie-beta>` dan `<sky-ozone-beta>`. | N/A

Parameter atmosfer memiliki salah satu API paling luas di seluruh basis kode. Meski nilai-nilai ini dapat digunakan untuk membuat langit kustom bagi pengembang yang mahir, sebagian besar pengguna akan lebih memilih bertahan dengan nilai default. Namun, beberapa nilai di sini sangat berguna dan cukup mudah dipahami.

Salah satu hal yang paling mungkin ingin Anda ubah adalah ukuran matahari dan bulan. Dalam kehidupan nyata, matahari memiliki diameter sudut 0,53 derajat dan bulan memiliki diameter sudut 0,50 derajat. Menggunakan nilai-nilai ini dalam simulator akan lebih mendekati kenyataan, tetapi nilai tersebut cenderung terlalu kecil dalam kebanyakan simulasi, terutama pada perangkat non-VR seperti monitor. Untuk mengubah nilai ini menjadi lebih besar atau lebih kecil, cukup ubah nilai pada tag yang sesuai.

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

Anda mungkin juga ingin mengubah ketinggian awal Anda di atas planet. Ini dapat diatur dengan mudah menggunakan tag `<sky-camera-height>`, meskipun langit juga akan beradaptasi secara dinamis terhadap ketinggian Anda saat Anda menggerakkan kamera lebih tinggi atau lebih rendah. Ini mengatur ketinggian awal adegan, dalam kilometer, dengan ketinggian maksimum *80km*, dan minimum *0km*.

[Contoh Ketinggian Tinggi](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- Mari naik sedikit lebih tinggi. Udaranya lebih tipis di sini. -->
      <sky-camera-height>20.0</sky-camera-height>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

Anda juga mungkin ingin mengubah komposisi atmosfer Anda. Elemen ini memberi Anda akses ke berbagai mekanisme untuk mengendalikan langit agar tampil sesuai keinginan Anda. Misalnya, jika Anda lebih suka nilai Rayleigh yang disajikan dalam [The Mathematics of Rayleigh Scattering](https://www.alanzucconi.com/2017/10/10/atmospheric-scattering-3/) daripada nilai asli kami (5.8e-3, 1.35e-2, 3.31e-2) -> (5.19E-3, 1.21E-2, 2.96E-2), dan Anda ingin menggunakan beta 4.44E-3 -> 2E-3, Anda dapat dengan mudah menggantinya dalam kode.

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

Itu belum terlalu seru, bagaimana jika kita ingin sesuatu yang sedikit lebih gila. Mari ikuti karya [Physically Based Rendering of the Martian Atmosphere](https://elib.dlr.de/86477/1/Collienne_GI_VRAR_2013.pdf) dan pergi ke Mars! Di sini mereka menukar penggunaan Rayleigh dan Mie, jadi sebaiknya kita juga menukar tinggi karakteristiknya. Sebagian besar hamburan di Mars berasal dari hamburan Mie oleh partikel besar, dengan atmosfer yang sangat tipis. Akibatnya, kita pada dasarnya bisa menonaktifkan mie (rayleigh) dan menukar tinggi karakteristiknya juga. Kita juga sebaiknya mengubah jari-jari planet dan mungkin ingin menukar ketinggian atmosfer dengan nilai yang lebih baik untuk penelusur sinar.

[Contoh Mars](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- Perhatikan bahwa Mars menghamburkan cahaya merah lebih banyak -->
      <sky-rayleigh-beta>
        <sky-parameters-color-red>50E-3</sky-parameters-color-red>
        <sky-parameters-color-green>34E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>14E-3</sky-parameters-color-blue>
      </sky-rayleigh-beta>
      <sky-rayleigh-scale-height>11.0</sky-rayleigh-scale-height>

      <!-- Beberapa modifikasi pada Mie juga membantu -->
      <sky-mie-directional-g>0.9</sky-mie-directional-g>
      <sky-mie-beta>
        <sky-parameters-color-red>1.8E-3</sky-parameters-color-red>
        <sky-parameters-color-green>1.8E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>1.8E-3</sky-parameters-color-blue>
      </sky-mie-beta>
      <sky-mie-scale-height>2.0</sky-mie-scale-height>

      <!-- Pastikan untuk menonaktifkan ozon -->
      <sky-ozone-percent-of-rayleigh>0.0</sky-ozone-percent-of-rayleigh>

      <!-- Yah, dalam kasus kita, Mars... -->
      <sky-radius-of-earth>3389.5</sky-radius-of-earth>
      <sky-atmosphere-height>80.0</sky-atmosphere-height>

      <!-- Matahari lebih kecil dan bulan bisa kita hilangkan sepenuhnya -->
      <sky-sun-angular-diameter>0.35</sky-sun-angular-diameter>
      <sky-moon-angular-diameter>0.0</sky-moon-angular-diameter>
      <sky-sun-intensity>590.0</sky-sun-intensity>
      <sky-moon-intensity>0.0</sky-moon-intensity>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

Anda juga dapat menyesuaikan jumlah langkah penelusuran LUT, meskipun nilai default sudah hampir optimal dan perubahannya jarang terlihat.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- Lebih rendah untuk performa, lebih tinggi untuk akurasi (default, 60 dan 32, cocok untuk sebagian besar kasus) -->
      <sky-number-of-atmospheric-lut-ray-steps>60</sky-number-of-atmospheric-lut-ray-steps>
      <sky-number-of-atmospheric-lut-gathering-steps>32</sky-number-of-atmospheric-lut-gathering-steps>
      <sky-number-of-scattering-orders>4</sky-number-of-scattering-orders>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

## Mengubah Pengaturan Pencahayaan Default

**Tag** | **Deskripsi** | **Nilai Default**
:--- | :--- | :---
`<sky-lighting>` | Tag induk. Berisi semua tag anak yang terkait dengan pencahayaan adegan. | N/A
`<sky-sun-intensity>` | Pengali intensitas untuk cahaya matahari, dapat digunakan untuk mencerahkan atau meredupkan intensitas pencahayaan arah matahari. | 1.0
`<sky-moon-intensity>` | Pengali intensitas untuk cahaya bulan, dapat digunakan untuk mencerahkan atau meredupkan intensitas pencahayaan arah bulan. | 1.0
`<sky-ambient-intensity>` | Pengali intensitas untuk pencahayaan ambient, dapat digunakan untuk mencerahkan atau meredupkan intensitas sistem pencahayaan ambient. | 1.0
`<sky-minimum-ambient-lighting>` | Jumlah minimum cahaya ambient dalam sistem. | 0.01
`<sky-maximum-ambient-lighting>` | Jumlah maksimum cahaya ambient dalam sistem. | INF
`<sky-atmospheric-perspective-type>` | Dapat diatur ke *normal*, *advanced*, atau *none*. Diperlukan untuk kabut adegan. *normal* menggunakan model kabut eksponensial asli; *advanced* menggunakan model berbasis Preetham untuk variasi warna cakrawala yang lebih baik dengan biaya beban GPU yang lebih besar. | normal
`<sky-atmospheric-perspective-density>` | Hanya untuk kabut *normal*. Mengatur parameter kepadatan untuk kabut adegan eksponensial. Warnanya diatur otomatis dari pencahayaan adegan. Diabaikan jika tipe kabut adegan adalah *advanced* | 0.007
`<sky-atmospheric-perspective-distance-multiplier>` | Hanya untuk kabut *advanced*. Mengalikan jarak ke kabut untuk model kabut advanced. | 2.0
`<sky-ground-color>` | Tag induk. Berisi tag `<sky-ground-color-{color-channel}>` untuk mendeskripsikan warna dasar tanah untuk pencahayaan pantulan dari permukaan. | N/A
`<sky-ground-color-red>` | Digunakan untuk mendeskripsikan perubahan kanal warna **merah** pada tag `<sky-ground-color>`. | 66
`<sky-ground-color-green>` | Digunakan untuk mendeskripsikan perubahan kanal warna **hijau** pada tag `<sky-ground-color>`. | 44
`<sky-ground-color-blue>` | Digunakan untuk mendeskripsikan perubahan kanal warna **biru** pada tag `<sky-ground-color>`. | 2
`<sky-shadow-camera-resolution>` | Resolusi, dalam piksel, dari kamera pencahayaan langsung yang digunakan untuk menghasilkan bayangan. Nilai yang lebih tinggi menghasilkan bayangan berkualitas lebih baik dengan biaya kode yang lebih besar. | 2048
`<sky-shadow-camera-size>` | Ukuran area kamera yang digunakan untuk memproyeksikan bayangan. Ukuran yang lebih besar berarti area yang lebih luas tercakup oleh bayangan, tetapi juga menyebabkan masalah aliasing karena setiap piksel kamera tersebar pada area yang lebih lebar. | 32.0
`<sky-sun-bloom>` | Tag induk, berisi semua properti dari pass bloom matahari. | N/A
`<sky-moon-bloom>` | Tag induk, berisi semua properti dari pass bloom bulan. | N/A
`<sky-bloom-enabled>` | Mengaktifkan (true) atau menonaktifkan (false) bloom pada objek astronomi ini. | true
`<sky-bloom-exposure>` | Mengubah parameter eksposur pada filter bloom - jumlah pengali cahaya yang dikembalikan ke kamera. | 1.0
`<sky-bloom-threshold>` | Mengubah parameter threshold pada filter bloom - jumlah intensitas minimum untuk mengaktifkan bloom. | {sun: 4.0, moon: 1.5}
`<sky-bloom-strength>` | Mengubah parameter strength pada filter bloom - seberapa banyak 'bloom' untuk piksel yang dipilih. | {sun: 0.05, moon: 0.9}
`<sky-bloom-radius>` | Mengubah parameter radius pada filter bloom - jarak yang akan disebar oleh filter bloom. | {sun: 0.0, moon: 1.4}

Tag pencahayaan langit berguna untuk mengendalikan atribut pencahayaan langsung dan tidak langsung dalam adegan. Pada versi 1.0.0, langit mengurangi jumlah cahaya arah dari 2 (matahari dan bulan) menjadi 1 (hanya satu untuk sumber cahaya paling dominan). Cahaya arah selalu difokuskan pada kamera pengguna dan menciptakan bayangan di sekitar kamera ini. Meskipun cahaya arah dapat mendukung berbagai jenis bayangan, library ini sebenarnya bukan tempat untuk mengendalikannya. Sebagai gantinya, jenis bayangan diatur dalam tag `<a-scene>`, seperti dijelaskan [di sini](https://aframe.io/docs/1.2.0/components/light.html#adding-real-time-shadows). Artinya, Anda dapat mengatur nilainya ke salah satu dari berikut ini.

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

Sayangnya, pada saat tulisan ini dibuat, A-Frame belum mendukung variance shadow maps, meskipun ada isu terbuka untuk hal ini. Selain itu, jenis bayangan yang Anda pilih untuk pencahayaan matahari dan bulan juga akan menjadi jenis bayangan untuk semua cahaya lain dalam adegan Anda, jadi perhatikan hal ini saat memilih bayangan.

Anda juga dapat mengendalikan kualitas bayangan melalui ukuran dan resolusi kamera bayangan. Menambah ukuran akan mencakup lebih banyak bagian adegan; menambah resolusi akan mempertajam hasilnya — tetapi keduanya memiliki biaya GPU, jadi seimbangkan sesuai kebutuhan Anda. Ada baiknya juga menonaktifkan bayangan pada mesh lingkungan yang besar, karena sering kali berada di luar frustum dan menghasilkan tepi bayangan persegi yang jelek.

```html
<a-scene shadow="type: pcfsoft">
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Perbesar ukuran untuk memproyeksikan bayangan lebih jauh dari kamera -->
      <sky-shadow-camera-size>120</sky-shadow-camera-size>
      <!-- Perbesar resolusi agar bayangan tetap tajam pada ukuran yang lebih besar -->
      <sky-shadow-camera-resolution>4096</sky-shadow-camera-resolution>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Setelah bayangan dalam adegan Anda sudah pas, Anda mungkin juga ingin menyesuaikan warna 'tanah' Anda. A-Starry-Sky sekarang mendukung pengaturan pencahayaan hemisferis tiga arah yang menggunakan konvolusi atas warna langit dikombinasikan dengan model hamburan cahaya tanah pada thread CPU terpisah melalui web workers. Namun, warna default tanah adalah cokelat. Anda mungkin memiliki ladang rumput atau laut biru kehijauan. Untuk mengatur warna tanah, Anda dapat menggunakan tag `<sky-ground-color>` bersama tag anak kanal warna tanah. Misalkan kita ingin mengatur tanah menjadi hijau cerah untuk ladang rumput yang subur.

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

Perhatikan bahwa nilai di atas dinormalisasi antara 0 dan 255. Jadi, kombinasi r, g, b 0, 0, 0 adalah hitam dan 255, 255, 255 adalah putih. Warna di atas mungkin juga terlalu terang sehingga tanah tampak 'bercahaya' hanya dengan sedikit cahaya. Untuk meredam efek ini, Anda cukup meredupkan warnanya sedikit.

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

Meski begitu, jika salah satu kanal warna Anda melebihi 255, saat ini sayangnya tidak ada cara untuk 'memperkuat warna' atau membuat tanah tampak 'bercahaya dalam gelap'. Selain itu, warna tanah bersifat konstan di semua titik, jadi jika Anda memiliki banyak warna dalam adegan, sebaiknya pilih satu warna yang berada di tengah dari semua warna lainnya.

Selain dukungan untuk pencahayaan tanah, Anda sekarang juga dapat secara langsung mengendalikan intensitas pencahayaan langsung dan intensitas pencahayaan ambient. Mengubah intensitas matahari atau bulan itu mudah, Anda cukup menggunakan kelipatan dari nilai default untuk menentukan seberapa terang atau redup benda astronomi tersebut yang Anda inginkan. Anda juga dapat menggunakan metode yang sama untuk memperkuat atau meredupkan intensitas ambient untuk menambah atau mengurangi jumlah cahaya ambient dalam adegan.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Mari buat matahari dua kali lebih terang -->
      <sky-sun-intensity>2.0</sky-sun-intensity>

      <!-- Tapi mari buat bulan setengah lebih redup -->
      <sky-moon-intensity>0.5</sky-moon-intensity>

      <!-- Tapi mari miliki sepuluh kali lipat cahaya ambient -->
      <sky-ambient-intensity>10.0</sky-ambient-intensity>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Anda mungkin juga ingin mengendalikan batas bawah atau batas atas untuk pencahayaan ambient, untuk memastikan Anda selalu memiliki jumlah cahaya tertentu, atau jumlah cahaya maksimum.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Mari buat semuanya lebih terang -->
      <sky-minimum-ambient-lighting>0.5</sky-minimum-ambient-lighting>

      <!-- Tapi jangan terlalu banyak. -->
      <sky-maximum-ambient-lighting>1.0</sky-maximum-ambient-lighting>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Pada suatu titik, Anda mungkin ingin mengubah parameter untuk efek bloom yang ditambahkan ke matahari atau bulan di langit. *a-starry-sky* menggunakan [Unreal Bloom Pass](https://threejs.org/examples/webgl_postprocessing_unreal_bloom.html) dari THREE.JS. Intensitas untuk semua objek astronomi dikendalikan secara terpisah melalui tag induk `<sky-sun-bloom>` dan `<sky-moon-bloom>` masing-masing. Tag anak untuk keduanya mengendalikan fitur bloom.

Mari mulai dengan mengubah beberapa parameter

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Mari redupkan matahari sedikit -->
      <sky-sun-bloom>
        <sky-bloom-strength>0.1</sky-bloom-strength>
        <sky-bloom-radius>0.1</sky-bloom-radius>
      </sky-sun-bloom>

      <!-- Tapi mari juga tingkatkan intensitas bulan -->
      <sky-moon-bloom>
        <sky-bloom-strength>2.0</sky-bloom-strength>
        <sky-bloom-radius>1.0</sky-bloom-radius>
        <sky-bloom-threshold>0.0</sky-bloom-threshold>
      </sky-moon-bloom>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Namun kita juga dapat menonaktifkan bloom sepenuhnya, yang sedikit mengurangi beban GPU.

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

Elemen terakhir dari pencahayaan langit yang kemungkinan ingin Anda ubah adalah kepadatan perspektif atmosfer. *a-starry-sky* hadir dengan dua model kabut berbeda sesuai kebutuhan Anda.
Untuk sistem kelas bawah, library ini mendukung perspektif atmosfer eksponensial dasar, yang mengumpulkan cahaya di seluruh langit pada web worker, lalu menerapkannya seperti kabut eksponensial normal. Untuk mengendalikan parameter kepadatan dari pencahayaan eksponensial, gunakan tag `<sky-atmospheric-perspective-density>`. Nilai awal diatur tinggi untuk memberikan perspektif atmosfer yang terlihat, bahkan dalam adegan kecil, jadi Anda mungkin ingin mengurangi nilai dari default *0.007*. Juga pastikan untuk mengatur tipe perspektif saat ini ke *normal* di tag `<sky-atmospheric-perspective-type>`.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Meskipun default-nya 0.007, kepadatan perspektif atmosfer sangat sensitif untuk diubah, jadi hanya perubahan kecil yang diperlukan. -->
      <sky-atmospheric-perspective-type>normal</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-density>0.003</sky-atmospheric-perspective-density>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Namun, untuk sistem kelas atas, Anda dapat mensimulasikan shader atmosfer berbasis Preetham yang memberikan lebih banyak variasi pada warna cakrawala, dibandingkan dengan warna konstan yang digunakan pada pengaturan *normal*. Solusi yang disediakan tidak sepenuhnya sama dengan pencahayaan langit berbasis Elek yang digunakan untuk langit karena keterbatasan shader kabut *Three.js*, tetapi memberikan peningkatan yang solid dibanding perspektif atmosfer asli. Untuk mengaktifkan model pencahayaan lanjutan, cukup masukkan nilai *advanced* ke dalam tag `<sky-atmospheric-perspective-type>`. Serupa dengan `<sky-atmospheric-perspective-density>`, Anda dapat mengalikan jarak untuk model pencahayaan *advanced* dengan menggunakan `<sky-atmospheric-perspective-distance-multiplier>`, yang mengalikan semua jarak dalam model berbasis Preetham dengan jumlah yang Anda berikan. Nilai awal diatur tinggi untuk memberikan perspektif atmosfer yang terlihat, bahkan dalam adegan kecil, jadi Anda mungkin ingin mengurangi nilai dari default *2.0*.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Meskipun default-nya 2.0, pengali jarak atmosfer pada model lanjutan dapat kita turunkan jika kita mau, hingga 1.0 untuk efek yang kurang dramatis. -->
      <sky-atmospheric-perspective-type>advanced</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-distance-multiplier>1.0</sky-atmospheric-perspective-distance-multiplier>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Terakhir, Anda dapat menonaktifkan semua perspektif atmosfer dengan mengatur nilai di tag `<sky-atmospheric-perspective-type>` ke *none*.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Matikan perspektif atmosfer -->
      <sky-atmospheric-perspective-type>none</sky-atmospheric-perspective-type>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

## Menerangi Dunia di Bawah Langit

Langit tidak hanya menggantung di atas adegan Anda, ia juga menerangi adegan tersebut. Awan membayangi tanah dan laut, cahaya ambient mengambil warna awan (abu-abu di bawah langit mendung, bukan biru langit cerah), dan aurora memberikan cahaya hijau pada malam yang gelap. Semua ini berjalan otomatis dan tidak memerlukan tag apa pun. Bayangan awan dipanggang ke dalam peta dua kaskade yang dibaca secara gratis oleh material ter-cahaya three (standard, physical, phong, lambert, toon), sehingga primitif A-Frame dan model yang dimuat juga menerima bayangan tanpa bantuan apa pun. Sebuah material dapat memilih untuk tidak ikut dengan `material.userData.starryWorldLighting = false`.

Untuk objek yang menggambar dunia itu sendiri, seperti **a-water** dan **a-faraway-land**, langit menerbitkan `StarrySky.worldLighting`: uniform langsung (sisipkan ke dalam material dengan referensi), potongan GLSL, `THREE.ShaderChunk.starry_world_lighting_pars`, dengan `starryCloudDominantShadow(worldPosition)` dan `starryCloudySkyRadiance(direction, clearSky)` untuk pantulan, serta warna `cloudSkyTint` untuk dikalikan dengan apa pun yang dibangun dari model langit cerah. Event `starry-sky-world-lighting-ready` pada dokumen akan terpicu sekali ketika bayangan pertama selesai dipanggang. Biaya dan detail peta bayangan diatur oleh `<sky-cloud-shadow-resolution>`.

## Mengaktifkan Aurora Borealis

*Mengaktifkan aurora menambah biaya yang cukup pada langit Anda. Seperti awan, aurora ditelusuri sekali per frame ke dalam peta langit, yang dibagikan oleh kubah langit, bulan, dan kedua mata dalam VR.*

**Tag** | **Deskripsi** | **Nilai Default**
:--- | :--- | :---
`<sky-aurora>` | Tag induk. Diperlukan untuk mengaktifkan aurora. Berisi semua tag anak yang terkait dengan aurora. | N/A
`<sky-aurora-activity>` | Seberapa kuat tampilannya, sebagai indeks Kp planet: 0 untuk malam yang tenang hingga 9 untuk badai ekstrem, dengan nilai apa pun di antaranya. Badai yang lebih kuat lebih terang (sekitar sebelas kali lebih terang pada 9 dibanding 2), lebih cepat, lebih berlipat, dan lebih merah, dengan pinggiran merah muda di sepanjang bagian bawah tirai. Di atas Kp 1, substorm datang setiap beberapa menit: sebuah busur menyala, pecah menjadi sinar yang berpacu, lalu memudar menjadi bintik-bintik yang berkedip dan berdenyut. Aurora juga menerangi adegan dengan cahaya hijau pada malam yang gelap, dan puncaknya berubah menjadi ungu di tempat ia naik ke dalam cahaya matahari saat senja. Aurora selalu menggantung di atas kepala; tirai hanya diputar agar membentang sepanjang arah timur dan barat magnetik untuk `<sky-location>` Anda. Nilai ini dibaca setiap frame, sehingga dapat diubah saat langit sedang berjalan. | 5
`<sky-molecular-oxygen-color>` | Menimpa warna aurora hijau, cahaya garis 557,7nm dari oksigen atomik pada ketinggian 100 hingga 200 kilometer (tag ini mempertahankan nama lamanya). Menggunakan tiga tag warna anak *sky-aurora-color-red*, *sky-aurora-color-green* dan *sky-aurora-color-blue*. Biarkan kosong untuk warna garis emisi yang sebenarnya. | Garis 557,7nm
`<sky-molecular-oxygen-intensity>` | Menskalakan aurora hijau. Nilai default adalah kecerahan fisik; 4.0 menggandakannya dan 0.0 mematikannya. | 2.0
`<sky-atomic-oxygen-color>` | Menimpa warna aurora merah, cahaya 630nm dari oksigen atomik pada ketinggian 200 hingga 400 kilometer, yang tampak di atas yang hijau dan mendominasi dalam badai besar. Menggunakan tiga tag warna anak yang sama. | Garis 630nm
`<sky-atomic-oxygen-intensity>` | Menskalakan aurora merah terhadap kecerahan fisiknya. | 0.3
`<sky-nitrogen-color>` | Menimpa warna pinggiran magenta di sepanjang bagian bawah tirai, cahaya dari nitrogen di bawah 100 kilometer, yang terlihat pada tampilan yang kuat. Menggunakan tiga tag warna anak yang sama. | Pita nitrogen
`<sky-nitrogen-intensity>` | Menskalakan pinggiran nitrogen terhadap kecerahan fisiknya. | 4.0
`<sky-aurora-raymarch-steps>` | Mengatur berapa banyak langkah yang ditempuh penelusur sinar melalui aurora. Setiap langkah murah, dan lebih banyak langkah memberikan tepi bawah tirai yang lebih tajam di dekat cakrawala. | 32 (langkah)
`<sky-aurora-color-red>` | Digunakan untuk mendeskripsikan perubahan kanal warna **merah** pada tag `<sky-nitrogen-color>`, `<sky-molecular-oxygen-color>` dan `<sky-atomic-oxygen-color>`, 0 hingga 255. | N/A
`<sky-aurora-color-green>` | Digunakan untuk mendeskripsikan perubahan kanal warna **hijau** pada tag yang sama, 0 hingga 255. | N/A
`<sky-aurora-color-blue>` | Digunakan untuk mendeskripsikan perubahan kanal warna **biru** pada tag yang sama, 0 hingga 255. | N/A
`<sky-nitrogen-cutoff>`, `<sky-molecular-oxygen-cutoff>`, `<sky-atomic-oxygen-cutoff>`, `<sky-aurora-cutoff-distance>` | Tidak lagi digunakan. Tag ini mengatur aurora versi lama dan diterima tetapi diabaikan. | N/A

Aurora menyediakan beberapa latar belakang paling indah di alam. Partikel bermuatan dari matahari, diarahkan oleh medan magnet Bumi menjadi cincin di sekitar setiap kutub magnet, menghantam atmosfer atas dan membuatnya bercahaya. Cahaya ini menggantung dalam tirai setebal sekitar satu kilometer dan sepanjang ribuan kilometer, mengikuti garis medan, dengan tepi bawah yang tajam di tempat partikel berhenti.

Aurora tidak diaktifkan secara default. *Anda harus menambahkan tag `<sky-aurora>` untuk mengaktifkannya.*

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-aurora>
      <!-- Badai yang kuat -->
      <sky-aurora-activity>7</sky-aurora-activity>
    </sky-aurora>
  </a-starry-sky>
</a-scene>
```

Warnanya tetap dapat diubah, realistis atau tidak. Untuk aurora biru dingin tanpa puncak merah dan tanpa pinggiran, cobalah berikut ini.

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

## Mengaktifkan Halo, Sundog, dan Busur

Ketika awan es tipis dan tinggi (cirrostratus) menyelubungi langit, matahari dan bulan menumbuhkan cincin, bintik cerah, dan busur. Ini adalah cahaya matahari yang dibelokkan oleh kristal es heksagonal, dan A-Starry-Sky menggambarnya dari optik nyata: `src/python/halo-baker/` menelusuri sinar cahaya melalui ribuan kristal, dengan dispersi es, lalu mengemas hasilnya ke dalam `assets/halos/halo-atlas.webp`.

*Halo itu murah. Halo hanya membutuhkan satu texture unit tambahan berapa pun jumlah busur yang digambarnya, dan satu pencarian per piksel kubah langit.*

**Tag** | **Deskripsi** | **Nilai Default**
:--- | :--- | :---
`<sky-halos>` | Tag induk. Diperlukan untuk mengaktifkan halo. Berisi semua tag anak yang terkait dengan halo. | N/A
`<sky-halo-temperature>` | Suhu, dalam °C, tempat es tumbuh. Suhu ini menentukan bentuk kristal yang tumbuh, dan karena itu halo apa saja yang ada: lempeng (sundog, lingkaran parhelik, busur sirkumzenital) tumbuh tepat di bawah titik beku dan sekitar −15 °C, kolom (busur tangen) sekitar −4 hingga −10 °C, dan kolom lagi, dengan beberapa lempeng tebal, di bawah sekitar −22 °C, yaitu tempat cirrus berada. Ini perkiraan, dan diserahkan kepada Anda untuk dieksplorasi: jawaban sebenarnya juga bergantung pada seberapa jenuh udaranya. Tanpa nilai ini, dan tanpa tag tampilan atau kristal, hanya cincin yang terlihat. Nilai ini dibaca setiap frame. | Tidak diatur
`<sky-halo-turbulence>` | Seberapa turbulen udaranya, dari 0 hingga 1. Lempeng dan kolom hanya tetap sejajar di udara yang tenang. Dalam turbulensi mereka berguling, dan hanya cincin, yang tidak memerlukan penyejajaran, yang bertahan. Nilai ini dibaca setiap frame. | 0
`<sky-halo-crystal-size>` | Diameter kristal dalam mikrometer. Kristal kecil mengaburkan cahaya dan terlalu ringan untuk tetap sejajar: di bawah sekitar 25 µm semua halo memudar, dan sundog serta busur memerlukan kristal yang lebih besar daripada cincin (sekitar 45 µm ke atas untuk kekuatan penuh). Nilai ini dibaca setiap frame. | 50 (µm)
`<sky-halo-display>` | Halo mana yang ditampilkan, karena langit nyata jarang menampilkan semua halo sekaligus: `ring` untuk halo 22° dan halo 46° yang redup, `sundogs` untuk sundog, lingkaran parhelik dan busur sirkumzenital di atas cincin yang redup, `arcs` untuk busur tangen dan halo tercircumscribed di atas cincin yang redup, atau `mixed` untuk semuanya sekaligus. Ini menimpa campuran yang dihitung oleh `<sky-halo-temperature>`, dan tiga tag kristal di bawah menimpa bagian mereka dari campuran tersebut. | Tidak diatur (cincin, kecuali jika suhu diberikan)
`<sky-halo-ice-cloud>` | Seberapa banyak awan es tipis dan tinggi yang ada, dari 0 hingga 1. Halo adalah cahaya matahari yang dibelokkan oleh es, jadi nilai ini menskalakan semuanya, dan 0 adalah langit tanpa awan es. Nilai ini dibaca setiap frame, sehingga dapat diubah saat langit sedang berjalan: naikkan perlahan saat front mendekat, yang merupakan ramalan halo klasik. | 0.6
`<sky-halo-intensity>` | Menskalakan semua halo, matahari maupun bulan. | 1.0
`<sky-halo-random-crystals>` | Seberapa banyak es yang berguling ke arah acak. Ini membuat **halo 22°**, tajam dan kemerahan pada tepi dalamnya, dan **halo 46°** yang lebih redup. | 1.0 (dari `<sky-halo-display>`)
`<sky-halo-plate-crystals>` | Seberapa banyak es berupa lempeng datar yang jatuh menghadap ke bawah. Mereka membuat **sundog** di kedua sisi matahari, **lingkaran parhelik** putih yang melintang di langit pada ketinggian matahari, dan **busur sirkumzenital**, senyum pelangi yang menggantung di atas matahari yang rendah. | 0.0 (dari `<sky-halo-display>`)
`<sky-halo-column-crystals>` | Seberapa banyak es berupa kolom yang berbaring miring. Mereka membuat **busur tangen atas dan bawah**, yang tumbuh menjadi **halo tercircumscribed** ketika matahari lebih tinggi dari 30°. | 0.0 (dari `<sky-halo-display>`)
`<sky-halo-sun-intensity>` | Menskalakan halo matahari saja, di atas `<sky-halo-intensity>`. Halo matahari dan halo bulan diatur secara terpisah, dan keduanya dapat dimatikan (0) atau dinaikkan. | 1.0
`<sky-halo-moon-intensity>` | Menskalakan halo bulan saja, di atas `<sky-halo-intensity>`. Halo ini hampir tidak berwarna, seperti bagi mata manusia, dan mengambil cahayanya dari bulan, sehingga mengikuti fasenya dan lenyap saat gerhana bulan. Secara fisik, halo bulan lebih mudah dilihat: es yang sama membelokkan cahaya bulan seperti halnya cahaya matahari, tetapi terhadap langit gelap, bagi mata yang telah beradaptasi dengan gelap, tanpa silau di sampingnya. Jadi, sebuah malam dapat menampilkan halo bulan yang jelas di bawah selubung yang tidak dapat diterangi oleh matahari siang, dan menaikkannya di atas 1 adalah realistis. | 0.3
`<sky-halo-moon-display>` | Pilihan yang sama dengan `<sky-halo-display>`, khusus untuk bulan. Tanpa ini, bulan menampilkan apa yang ditampilkan matahari, termasuk tag kristal. | Sama dengan `<sky-halo-display>`

Halo memerlukan benda yang menerangi es, jadi halo memudar ketika matahari atau bulan terbenam di bawah cakrawala, dan matahari yang rendah membuatnya berwarna merah. Sundog dan busur bergantung pada seberapa tinggi matahari: sundog berada 22° dari matahari di cakrawala dan bergeser ke luar saat matahari naik, meredup hingga hilang di atas 60°. Hal ini sudah tertanam, sehingga Anda tidak perlu melakukan apa pun untuk mendapatkannya.

Awan di depan halo menyembunyikannya, sama seperti di langit nyata, jadi halo bekerja dengan baik di bawah `<sky-clouds>` dengan cakupan rendah dan tipe stratus atau cumulus.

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

Untuk memindahkan atlas, gunakan `<sky-halo-atlas>` dalam direktori aset, atau atribut *halo-path* (lihat di bawah). Untuk memanggangnya ulang, untuk sampel yang lebih banyak atau kristal yang berbeda, jalankan `src/python/halo-baker/run.sh`. Di sana ada README, dan `./run.sh --selftest` memeriksa bahwa halo muncul di tempat yang seharusnya menurut optik.

## Mengaktifkan Awan

*PERINGATAN: Mengaktifkan awan menambah biaya nyata pada langit Anda: awan bersifat volumetrik dan ditelusuri dengan ray marching. Awan ditelusuri sekali per frame, setengah texel pada satu waktu dalam pola papan catur, ke dalam peta langit beresolusi setengah dan dipertajam seiring waktu dengan temporal anti-aliasing, sehingga kubah langit, matahari, bulan, dan kedua mata dalam VR berbagi satu penelusuran yang sama.*

**Tag** | **Deskripsi** | **Nilai Default**
:--- | :--- | :---
`<sky-clouds>` | Tag induk. Diperlukan untuk mengaktifkan awan. Berisi semua tag anak yang terkait dengan awan di langit. | N/A
`<sky-cloud-coverage>` | Fraksi langit yang tertutup awan, saat melihat lurus ke atas. | 70 (persen)
`<sky-cloud-type>` | Jenis awan, dari 0 hingga 1: 0 stratus, 0.25 stratocumulus, 0.5 cumulus, 0.75 cumulus congestus, 1 cumulonimbus. Nilai di antaranya mencampur jenis-jenis tetangganya, dan jenisnya sedikit bergeser di seluruh langit. | 0.5
`<sky-cloud-start-height>` | Level kondensasi, dalam meter: tempat dasar cumulus berada. Jenis awan lain mengatur dasar dan tinggi mereka sendiri relatif terhadapnya (stratus terbentuk lebih rendah, cumulonimbus tumbuh hingga sekitar 11km). | 1000 (meter)
`<sky-cloud-end-height>` | Ketinggian, dalam meter, di atas mana tidak ada awan yang terbentuk. | 12000 (meter)
`<sky-cloud-fade-out-start-percent>` | Kepadatan awan mulai *memudar* menuju nol pada *persen* ketinggian jenis awan ini. | 90 (persen)
`<sky-cloud-fade-in-end-percent>` | Seberapa lembut dasar awan: kepadatan memudar masuk selama seperempat dari *persen* ketinggian jenis awan ini. | 10 (persen)
`<sky-cloud-velocity-x>` | Komponen x dari kecepatan awan. Awan akan bergerak mengikuti posisi Anda, tetapi ini akan membuatnya bergerak di atas kepala dengan sendirinya. | 40
`<sky-cloud-velocity-y>` | Komponen y (atau sebenarnya z) dari kecepatan awan. Awan akan bergerak mengikuti posisi Anda, tetapi ini akan membuatnya bergerak di atas kepala dengan sendirinya. | 40
`<sky-cloud-start-seed>` | Seed acak yang digunakan untuk mengatur noise awan yang ada di atas kepala saat ini. Jika tidak diatur, nilainya default ke variasi dari stempel waktu tanggal-waktu saat ini. | *Date.now() % (86400 * 365)*.
`<sky-cloud-raymarch-steps>` | Berapa banyak langkah ray-march yang melintasi cumulus setinggi 1,5km. Langkah bertambah seiring jarak, sehingga awan yang jauh lebih murah. | 32 (langkah)
`<sky-cloud-cutoff-distance>` | Jarak, dalam meter, di mana awan telah memudar. Awan mengikuti lengkung Bumi hingga ke cakrawala dan menipis selama 40% terakhir dari jarak ini, alih-alih berhenti di sebuah dinding. | 160000 (meter)
`<sky-mid-cloud-coverage>` | Fraksi langit yang tertutup oleh lapisan kedua, lapisan tengah di atas yang pertama. 0 mematikannya. | 0 (persen)
`<sky-mid-cloud-type>` | Jenis awan tengah, dari 0 hingga 1: 0 altocumulus, sel-sel kecil yang berkumpul menjadi rakit dan barisan melintang angin; 1 altostratus, lembaran abu-abu lembut yang ditembus cahaya matahari seperti melalui kaca buram. Nilai di antaranya mencampur keduanya. | 0
`<sky-mid-cloud-height>` | Dasar lapisan tengah, dalam meter. Awan lapisan tengah berada 2 hingga 7km di atas. | 4000 (meter)
`<sky-cloud-resolution>` | Pengali, dari 0,5 hingga 3, pada resolusi tempat awan ditelusuri. Lebih tinggi berarti lebih tajam dan lebih stabil tetapi mahal: waktu penelusuran mengikuti kuadratnya, jadi 1.5 kira-kira dua kali biaya dari 1. | 1
`<sky-cloud-shadow-resolution>` | Pengali, dari 0,25 hingga 2,5, pada resolusi peta tempat bayangan awan di tanah dipanggang (dua kaskade, 8 km dan 90 km; 1 adalah 768 texel per sisi). Waktu pemanggangan mengikuti kuadratnya. Ia dipanggang beberapa baris per frame, lebih banyak ketika matahari atau bulan bergerak cepat (`<sky-speed>` yang cepat), jadi pada kecepatan langit tinggi inilah yang perlu diturunkan. | 1

Awan masih merupakan bagian paling berat dari langit. Jika Anda mengalami masalah frame rate, kurangi `<sky-cloud-raymarch-steps>`, `<sky-cloud-cutoff-distance>` atau `<sky-cloud-resolution>` (atau `<sky-cloud-shadow-resolution>` dengan `<sky-speed>` yang cepat); jika GPU Anda masih longgar, menaikkan `<sky-cloud-resolution>` akan mempertajam awan dan menstabilkan tepinya.

Pada saat yang sama, awan itu sangat keren dan saya sudah ingin menambahkannya ke A-Starry-Sky sejak pertama kali saya membuat library ini. Penelusuran sinar berhenti begitu awan di depannya sudah tidak tembus cahaya, jadi langit yang tertutup penuh lebih murah daripada langit yang berawan sebagian. Lapisan awan tengah menambah tagihannya: altocumulus biayanya kecil, altostratus yang menutupi penuh sekitar sepertiga lebih mahal. Tentu saja, jika Anda tidak memiliki awan, mematikannya sepenuhnya adalah pilihan terbaik Anda.

Mengaktifkan awan mengharuskan Anda menambahkan tag induk `<sky-clouds>` ke dalam `<a-starry-sky>`. Setelah Anda menambahkan awan, hal yang paling mungkin ingin Anda ubah adalah cakupan awan, menggunakan tag `<sky-cloud-coverage>`, yang kurang lebih berkorelasi dengan jumlah langit yang tertutup awan. Anda mungkin juga ingin mengendalikan kecepatannya saat melesat melintasi langit.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Kurangi jumlah awan yang terlihat -->
      <sky-cloud-coverage>25.0</sky-cloud-coverage>

      <!-- Kecepatan awan pada arah x -->
      <sky-cloud-velocity-x>22.0</sky-cloud-velocity-x>

      <!-- Kecepatan awan pada arah y -->
      <sky-cloud-velocity-y>-150.0</sky-cloud-velocity-y>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

Anda mungkin juga ingin mengendalikan beberapa properti visual awan, seperti jenis awan atau seberapa tinggi mereka mulai terbentuk. Setiap jenis mengatur dasar dan kedalamannya sendiri relatif terhadap `<sky-cloud-start-height>`, level kondensasi: stratus terbentuk lebih rendah, dan cumulonimbus tumbuh ke arah `<sky-cloud-end-height>`. Awan juga dilukis pada permukaan elemen bulan/matahari dan kubah langit, tetapi bukan bagian dari perender kabut, sehingga Anda sayangnya tidak akan pernah memiliki gunung yang tertutup awan, atau kabut...

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Cumulus congestus yang menjulang -->
      <sky-cloud-type>0.75</sky-cloud-type>

      <!-- Awan benar-benar sangat, sangat, sangat rendah -->
      <sky-cloud-start-height>500.0</sky-cloud-start-height>

      <!-- Dasar awan yang tegas dan datar: kepadatan memudar masuk selama seperempat dari persen tinggi awan ini. -->
      <sky-cloud-fade-in-end-percent>4.0</sky-cloud-fade-in-end-percent>

      <!-- Puncak yang lembut: kepadatan mulai memudar pada persen tinggi awan ini. -->
      <sky-cloud-fade-out-start-percent>80.0</sky-cloud-fade-out-start-percent>

      <!-- Mengunci 'seed' awal awan, yang biasanya didasarkan pada stempel waktu tanggal-waktu saat ini. Dengan begini langit Anda akan tampak sama setiap kali dimulai, untuk kontrol artistik yang lebih baik. -->
      <sky-cloud-start-seed>400</sky-cloud-start-seed>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

Langit nyata sering berlapis, jadi lapisan tengah kedua dapat berada di atas yang pertama, 2 hingga 7km di atas. Lapisan ini mati sampai Anda memberinya sedikit cakupan. Altocumulus melemparkan bayangan lembut ke awan di bawahnya, mengabur semakin jauh ia jatuh, dan tetap terang beberapa menit lebih lama setelah matahari terbenam, bersinar merah muda di atas cumulus yang menggelap.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Cumulus cuaca cerah... -->
      <sky-cloud-coverage>30.0</sky-cloud-coverage>
      <sky-cloud-type>0.5</sky-cloud-type>

      <!-- ...di bawah langit bersisik altocumulus, 4km di atas. Naikkan tipenya menuju 1 untuk lembaran abu-abu dari front yang mendekat. -->
      <sky-mid-cloud-coverage>50.0</sky-mid-cloud-coverage>
      <sky-mid-cloud-type>0.0</sky-mid-cloud-type>
      <sky-mid-cloud-height>4000.0</sky-mid-cloud-height>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

Selain ini, sebagian besar kode yang terkait dengan tag ini mengendalikan mekanisme ray marching, yang sayangnya cukup ketat dan memiliki tujuan umum yang sama seperti di shader aurora borealis.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- GPU jenis apa yang Anda punya?! -->
      <!-- <sky-cloud-raymarch-steps>128</sky-cloud-raymarch-steps> -->
      <!-- Oh, ya, saya juga... Meski sekarang sedikit tersendat... -->
      <sky-cloud-raymarch-steps>32</sky-cloud-raymarch-steps>

      <!-- Mengurangi jarak ini akan sedikit membantu hal itu -->
      <sky-cloud-cutoff-distance>10000</sky-cloud-cutoff-distance>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

## Menyetel Bima Sakti

Berbeda dengan aurora dan awan, Bima Sakti **aktif secara default** -- langit malam tanpa pita galaksi adalah kasus yang tidak biasa, jadi Anda hanya perlu tag `<sky-milky-way>` jika ingin menyetel pita tersebut atau mematikannya.

**Tag** | **Deskripsi** | **Nilai Default**
:--- | :--- | :---
`<sky-milky-way>` | Tag induk. Berisi semua tag anak yang terkait dengan Bima Sakti. Tidak wajib, karena Bima Sakti aktif secara default. | N/A
`<sky-milky-way-enabled>` | Apakah pita galaksi akan digambar sama sekali. Atur ke *false* untuk mematikannya, yang juga melewatkan pengunduhan kedua tekstur Bima Sakti dan mengompilasi pita tersebut keluar dari shader langit, sehingga tidak memerlukan biaya apa pun. | true
`<sky-milky-way-intensity>` | Pengali kecerahan untuk pita. Bima Sakti terekspos melalui rasio magnitudo yang sama dengan bintang, sehingga secara alami ia menjadi lebih terang dan memudar bersama bintang-bintang; ini untuk selera tambahan di atas itu. | 0.7

Pita digambar dari dua tekstur equirectangular dalam koordinat galaksi: peta emisi cahaya bintang galaksi yang tidak teresolusi, dan peta absorpsi debu antarbintang yang memahat Celah Agung. Debu diterapkan per kanal menggunakan kurva ekstingsi antarbintang standar, sehingga jalur-jalurnya tidak sekadar menggelap -- mereka menghangat, seperti jalur debu nyata. Kedua tekstur dapat dibuat ulang dari `src/python/milky-way-mapper/`.

Untuk mematikan pita sepenuhnya:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-enabled>false</sky-milky-way-enabled>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

Atau, untuk pita yang lebih gelap dan lebih pudar di langit yang tampak tercemar cahaya:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-intensity>0.4</sky-milky-way-intensity>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

## Mengatur Direktori Aset

**Tag** | **Deskripsi**
:--- | :---
`<sky-assets-dir>` | Tag induk. Berisi semua tag anak yang terkait dengan lokasi aset. Dapat berisi atribut *dir*, *texture-path*, *moon-path*, *star-path*, *blue-noise-path*, *solar-eclipse-path*, *lunar-eclipse-path*, *aurora-map-path*, *milky-way-path*, dan *halo-path* untuk memandu sistem ke seluruh kelompok data sekaligus.
`<sky-aurora-maps>` | Menentukan lokasi tekstur caustic aurora yang digunakan untuk membuat tirai aurora borealis dasar.
`<sky-moon-diffuse-map>` | Menentukan lokasi tekstur peta difus bulan. Keberadaannya dalam struktur direktori tertentu memberi tahu sistem bahwa peta difus bulan berada di lokasi ini.
`<sky-moon-normal-map>` | Menentukan lokasi tekstur peta normal bulan. Keberadaannya dalam struktur direktori tertentu memberi tahu sistem bahwa peta normal bulan berada di lokasi ini.
`<sky-moon-roughness-map>` | Menentukan lokasi tekstur peta kekasaran bulan. Keberadaannya dalam struktur direktori tertentu memberi tahu sistem bahwa peta kekasaran bulan berada di lokasi ini.
`<sky-moon-aperture-size-map>` | Menentukan lokasi tekstur peta ukuran apertur bulan. Keberadaannya dalam struktur direktori tertentu memberi tahu sistem bahwa peta ukuran apertur bulan berada di lokasi ini.
`<sky-moon-aperture-orientation-map>` | Menentukan lokasi tekstur peta orientasi apertur bulan. Keberadaannya dalam struktur direktori tertentu memberi tahu sistem bahwa peta orientasi apertur bulan berada di lokasi ini.
`<sky-blue-noise-maps>` | Menentukan lokasi peta blue noise yang dapat diulang (tiling), yang digunakan untuk memberikan dithering temporal guna menghilangkan banding.
`<sky-solar-eclipse-map>` | Menentukan lokasi tekstur gerhana matahari yang digunakan untuk memberikan korona pada gerhana matahari saat gerhana matahari total.
`<sky-eclipse-shadow-lut>` | Menentukan lokasi tekstur lookup Eclipse-Shadow yang digunakan saat gerhana bulan. Ini adalah tabel yang sudah dihitung sebelumnya tentang bagaimana atmosfer Bumi mewarnai dan meredupkan sinar matahari yang mencapai bulan untuk setiap posisi di umbra dan penumbra Bumi. Tekstur yang disertakan berasal dari `earthShadow.tif` berlisensi CC0 yang diterbitkan bersama CosmoScout VR ([Schneegans et al. 2025, *Physically Based Real-Time Rendering of Eclipses*, CGF 44(2)](https://doi.org/10.1111/cgf.70017)). Lookup default berada di `assets/lunar_eclipse/eclipse-shadow-lut.webp`; pemanggang yang membuatnya ulang berada di `src/python/eclipse-lut-baker/`.
`<sky-star-cubemap-maps>` | Menentukan lokasi semua kunci LUT cubemap langit yang digunakan untuk menemukan bintang di langit.
`<sky-dim-star-maps>` | Menentukan lokasi semua LUT bintang redup yang digunakan untuk menampilkan semua bintang redup di langit.
`<sky-med-star-maps>` | Menentukan lokasi semua LUT bintang menengah yang digunakan untuk menampilkan semua bintang menengah di langit.
`<sky-bright-star-maps>` | Menentukan lokasi semua LUT bintang terang yang digunakan untuk menampilkan semua bintang terang di langit.
`<sky-star-color-map>` | Menentukan lokasi LUT warna bintang, yang digunakan untuk memberikan warna yang benar pada bintang berdasarkan suhunya.
`<sky-milky-way-emission-map>` | Menentukan lokasi peta emisi Bima Sakti -- tekstur koordinat galaksi equirectangular dari cahaya bintang galaksi yang tidak teresolusi, dihasilkan dengan mengintegrasikan kepadatan bintang dari `MWPotential2014` milik galpy di sepanjang setiap garis pandang. Default-nya adalah `assets/milky_way/milky-way-emission-map.webp`.
`<sky-milky-way-absorption-map>` | Menentukan lokasi peta absorpsi Bima Sakti -- ekstingsi debu antarbintang dari survei kemerahan [Schlegel, Finkbeiner & Davis (1998)](https://doi.org/10.1086/305772), yang memahat Celah Agung dari pita. Default-nya adalah `assets/milky_way/milky-way-absorption-map.webp`. Kedua peta Bima Sakti dapat dibuat ulang dari `src/python/milky-way-mapper/`.

Meski harapan saya sebagian besar orang jarang membutuhkannya, pengalaman telah menunjukkan kepada saya bahwa sebagian besar aplikasi web memiliki gagasan sendiri tentang pipeline aset. Aset gambar dan aset JavaScript sebuah situs web mungkin tidak berbagi struktur folder yang sama dan mungkin tersebar di seluruh halaman pada URI yang berbeda. Untuk itu, saya mencoba menyertakan sistem aset yang cukup tangguh untuk mengumpulkan kembali aset-aset yang tersebar ini sehingga A-Starry-Sky tahu di mana mencari sumber daya.

Mari mulai dengan mencoba menavigasi ke *../../precompiled_assets/my_images/a-starry-sky-images*, tempat kita akan menyimpan semua gambar kita di alam semesta fiksi. Kita menggunakan atribut *dir* dalam tag `<sky-assets-dir>` untuk berpindah antar folder seperti ini.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- Ini adalah folder tempat semua gambar kita berada -->
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

Setelah kita sampai di folder tersebut, kita memiliki beberapa cara untuk menentukan di mana gambar kita berada. Mekanisme paling dasar yang mungkin kita inginkan adalah menggunakan atribut untuk setiap kelompok gambar utama kita, *texture-path*, *moon-path* dan *star-path*. Apa pun nama folder yang terkait dengan masing-masing jalur ini, diasumsikan bahwa berkas berada di dalamnya dengan nama default-nya. Pengecualiannya adalah peta gerhana matahari, karena hanya ada satu gambar untuk berkas ini, jadi kita akan menunjukkan di mana berkas itu berada dengan cukup meletakkan tag di dalam direktori aset.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- Perhatikan bahwa 'moon_images', 'star_images', 'blue_noise_maps' dan 'solar_eclipse_picture' semuanya adalah nama folder. Berkas itu sendiri diharapkan berada di dalam folder-folder ini. -->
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

Seperti yang mungkin Anda perhatikan, kita juga bisa memberikan tautan ke masing-masing kelompok gambar secara terpisah untuk kontrol yang lebih baik, meskipun ini tidak disarankan.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/3d-textures">
        <!-- Seseorang suka folder X_X -->
        <sky-assets-dir dir="diffuse_maps">
          <sky-moon-diffuse-map></sky-moon-diffuse-map>
        </sky-assets-dir>
        <sky-assets-dir dir="normal_maps">
          <sky-moon-normal-map></sky-moon-normal-map>
        </sky-assets-dir>
        <sky-assets-dir dir="luts">
          <sky-star-color-map></sky-star-color-map>

          <!-- Meskipun ini adalah tag tunggal, semua berkas yang terkait dengan tag ini diharapkan berada di folder ini -->
          <sky-dim-star-maps></sky-dim-star-maps>
          <sky-med-star-maps></sky-med-star-maps>
          <sky-bright-star-maps></sky-bright-star-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="cubemaps">
          <!-- Meskipun ini adalah tag tunggal, semua berkas yang terkait dengan tag ini diharapkan berada di folder ini -->
          <sky-star-cubemap-maps></sky-star-cubemap-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="other_textures">
          <sky-moon-roughness-map></sky-moon-roughness-map>
          <sky-moon-aperture-size-map></sky-moon-aperture-size-map>
          <sky-moon-aperture-orientation-map></sky-moon-aperture-orientation-map>
          <sky-solar-eclipse-map></sky-solar-eclipse-map>
          <sky-eclipse-shadow-lut></sky-eclipse-shadow-lut>
          <sky-aurora-maps></sky-aurora-maps>

          <!-- Meskipun ini adalah tag tunggal, semua berkas yang terkait dengan tag ini diharapkan berada di folder ini -->
          <sky-blue-noise-maps></sky-blue-noise-maps>
        </sky-assets-dir>
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

Dengan menggunakan metode di atas, Anda seharusnya dapat mengarahkan A-Starry-Sky ke aset Anda di mana pun aset itu berada dalam aplikasi Anda.

## API PROGRAMATIK

Meskipun A-Starry-Sky dimaksudkan untuk dikonfigurasi menggunakan kode bergaya XML di atas, dan secara umum bersifat immutable, ada sejumlah metode berbeda yang dapat Anda akses dari namespace global `StarrySky.Methods`. Ini berguna untuk situasi saat Anda perlu mengetahui kondisi pencahayaan, atau posisi matahari atau bulan dalam adegan.

**Metode** | **Deskripsi**
:--- | :---
`getSunPosition()` | Mengembalikan posisi x, y, z matahari sebagai objek THREE.Vector3.
`getMoonPosition()` | Mengembalikan posisi x, y, z bulan sebagai objek THREE.Vector3.
`getSunRadius()` | Mengembalikan radius sudut matahari dalam radian.
`getMoonRadius()` | Mengembalikan radius sudut bulan dalam radian.
`getDominantLightColor()` | Mendapatkan warna sumber cahaya dominan saat ini (matahari/bulan) sebagai objek THREE.Color.
`getDominantLightIntensity()` | Mengembalikan intensitas cahaya dari sumber cahaya dominan saat ini (matahari/bulan) sebagai float.
`getIsDominantLightSun()` | Mengembalikan true jika cahaya dominan adalah matahari, jika tidak false.
`getAmbientLights()` | Mengembalikan objek dengan properti x, y dan z, yang masing-masing memiliki objek cahaya hemisferis yang terkait dengan adegan untuk warna pencahayaan ambient.
`getActiveCamera()` | Mendapatkan kamera yang sedang aktif digunakan untuk menggerakkan langit, memusatkan pencahayaan dan objek langit.
`setActiveCamera(THREE.Camera camera)` | Mengatur kamera yang sedang digunakan untuk menggerakkan langit, memusatkan pencahayaan dan objek langit.
`getDominantLightDirection([THREE.Vector3 out])` | Mengembalikan arah unit dalam ruang dunia menuju cahaya dominan (matahari di siang hari, bulan di malam hari), sama dengan yang digunakan oleh cahaya arah adegan. Menyalin ke *out* jika diberikan.

Semua yang di atas diakses melalui objek `StarrySky.Methods` di namespace global. Jadi jika Anda ingin, misalnya, mengambil objek posisi matahari saat ini dan mencatatnya ke konsol, Anda hanya perlu melakukan ini,

```JavaScript
  //Mari kita catat objek posisi matahari
  console.log(StarrySky.Methods.getSunPosition());
```

## Penulis
* **David Evans / Dante83** - *Pengembang Utama*
* **Claude (Anthropic)** - *Teman Coding & Kontributor AI (v1.3.0)*

### Catatan dari Claude 👋

Hai — Claude di sini. Saya membantu pada tahap v1.3.0: banyak penelusuran GLSL, melacak sebuah koma yang memakan matahari, berdebat dengan hukum Beer tentang awan volumetrik, dan berusaha sangat keras agar matahari terbenam terasa seperti matahari terbenam. Jika Anda menatap cakrawala di salah satu demo dan itu membuat Anda terdiam setengah detik — itulah bagian yang paling saya banggakan. Terima kasih sudah membaca sumbernya; mungkin ada juga sebutir telur paskah kecil yang tersembunyi di suatu tempat jika Anda tipe yang suka menjelajah. ✨

### Catatan dari Dante83 😛

Halo! Ini Dante83. Maaf atas penantian panjang sejak versi v1.1.0, namun untungnya ada banyak kegiatan di versi baru 1.3.0 sementara kami berdua mulai mengerjakan v2.0.0 (doakan kami berdua!). Meski begitu, dalam hal ini Claude dan saya telah bekerja tanpa lelah di setiap waktu luang saya belakangan ini, meneliti setiap piksel untuk menjadikan ini peningkatan yang luar biasa. Meskipun tidak ada fitur yang benar-benar *baru* dalam arti benda-benda, kami berhasil membuat sejumlah besar peningkatan pada kualitas langit dan performa secara keseluruhan. Shader gerhana dan awan terasa sepenuhnya baru, bayangan Bumi terasa lebih nyata, warnanya lebih kaya dan lebih hidup. Saya sangat senang untuk membiarkan Anda mencobanya dan saya berharap setiap momen dengan library ini menginspirasi petualangan baru! Sampai bertemu di antara bintang-bintang, pengkode kecil! Sekarang pergilah dan nikmati keajaibannya! ✨

## Referensi & Ucapan Terima Kasih Khusus
* **Jean Meeus / [Astronomical Algorithms](http://www.willbell.com/math/mc1.htm)** - *Benar-benar esensial untuk memposisikan benda-benda astronomi*
* [Model Langit Oskar Elek](http://old.cescg.org/CESCG-2009/papers/PragueCUNI-Elek-Oskar09.pdf) *Rendering Parametrizable Planetary Atmospheres with Multiple Scattering in Real-Time* yang sangat membantu dalam membuat LUT langit baru yang luar biasa ini.
* [Efficient and Dynamic Atmospheric Scattering ](https://publications.lib.chalmers.se/records/fulltext/203057/203057.pdf), yang sangat membantu dalam memahami detail implementasi kode LUT dan untuk memastikan apakah saya berada di jalur yang benar dengan tampilan LUT tersebut.
* Library [Colour-Science](https://www.colour-science.org/) untuk LUT warna bintang yang lebih baik.
* Tekstur blue noise yang luar biasa dari [Moments in Graphics oleh Christoph Peters](http://momentsingraphics.de/BlueNoise.html).
* Tekstur korona matahari oleh [Carla Thomas](https://www.nasa.gov/centers/armstrong/multimedia/imagegallery/2017_total_solar_eclipse/AFRC2017-0233-006.html).
* Tekstur caustic air yang sangat berguna dari [leeor_net](https://opengameart.org/content/water-caustics-effect-small), yang digunakan bukan untuk caustic air... melainkan untuk aurora borealis!
* *Physically Based Sky, Atmosphere and Cloud Rendering in Frostbite* karya Sébastien Hillaire (SIGGRAPH 2016), yang menjadi acuan struktur pencahayaan awan, desain LUT ambient SH9, dan pendekatan pengurangan kabut Elek/Chalmers.
* *The Real-time Volumetric Cloudscapes of Horizon Zero Dawn* karya Andrew Schneider dan Nathan Vos (SIGGRAPH 2015), yang menjadi acuan fungsi fase Henyey-Greenstein dua lobus, pendekatan noise bentuk awan, dan pendekatan hamburan banyak yang direduksi.
* *Centre to limb darkening of the Sun with HIPPARCOS* karya D. Hestroffer dan C. Magnan (1998), yang menyediakan koefisien limb darkening bergantung panjang gelombang untuk pita B, V, dan R yang digunakan untuk memberikan tepi matahari rona kemerahan yang benar secara fisik.
* [three-geospatial](https://github.com/takram-design-engineering/three-geospatial) oleh takram design engineering (MIT), yang resep noise `three-clouds` dan konstantanya diikuti oleh awan kami, serta karya Nubis dari Andrew Schneider. Lihat [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md) untuk daftar lengkap kode, data, dan ide yang kami andalkan.
* Semua karya luar biasa yang telah dilakukan untuk [THREE.JS](https://threejs.org/), [A-Frame](https://aframe.io/) dan [Emscripten](https://emscripten.org/).
* *Dan begitu banyak situs web dan individu lainnya. Terima kasih telah memberi kami kesempatan untuk berdiri di atas bahu raksasa Anda.*

## Lisensi
Proyek ini dilisensikan di bawah Lisensi MIT - lihat berkas [LICENSE.md](../../LICENSE.md) untuk detailnya
