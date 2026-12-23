[🇬🇧 English](../../README.md) · [🌍 日本語 ▾](../README.md)

# A-Starry-Sky

A-Starry-Sky は [A-Frame Web Framework](https://aframe.io/) 用のスカイドームです。作品に美しい昼夜サイクルを作れる、シンプルで差し込むだけで使えるコンポーネントを目指しています。

> **警告: 高性能な GPU が必要です — モバイルフォンでは開かないでください。**

**GPU 要件:** ブラウザが少なくとも 32 のテクスチャユニット (`MAX_TEXTURE_IMAGE_UNITS`) を報告する必要があります。WebGL2 が保証するのは 16 のみで、16 ユニットのデバイスではシーンの一部が描画されません。[webglreport.com](https://webglreport.com/?v=2) の "Max Texture Image Units" で確認できます。

**[ライブデモ](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=today)** — 砂漠の上に広がる、今日の日付のリアルタイムの空。

| 例 | 説明 |
|:---|:---|
| [Solar Eclipse](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=eclipse) | コロナを伴う皆既日食 |
| [Lunar Eclipse](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=lunar-eclipse) | 月に落ちる地球の影 |
| [Christmas Star (1226 AD)](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=christmas-star) | 木星と土星の大会合 |
| [Mars](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars) | カスタムの火星大気 |
| [Custom Atmosphere](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mie-rayleigh) | 異なるミー散乱/レイリー散乱の値 |
| [High Altitude](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude) | 高度 20km からの空 |
| [Aurora Borealis](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora) | ⚠️ GPU 負荷が高い |
| [Light Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-light) | ⚠️ GPU 負荷が高い |
| [Medium Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-medium) | ⚠️ GPU 負荷が高い |
| [Heavy Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-heavy) | ⚠️ GPU 負荷が高い |
| [Layered Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=layered-clouds) | 中層の高積雲の下に浮かぶ積雲 · ⚠️ GPU 負荷が高い |
| [Mackerel Sky](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mackerel-sky) | 午後遅くの光を浴びる波状の高積雲 · ⚠️ GPU 負荷が高い |
| [Overcast](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=overcast) | 厚い高層雲の下に垂れこめる低い層雲 · ⚠️ GPU 負荷が高い |
| [Building Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=storm) | 嵐へと発達していく雄大な雲 · ⚠️ GPU 負荷が高い |
| [Sunset Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sunset-clouds) | 沈む太陽が二層の雲を下から照らす · ⚠️ GPU 負荷が高い |
| [Sundogs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sundogs) | 低い朝日のまわりの幻日と幻日環 |
| [22° Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-22) | 太陽を囲む定番の22°ハロ |
| [Tangent Arcs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-arcs) | 上部タンジェントアークと外接ハロ |
| [Full Halo Display](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-mixed) | ハロ、幻日、アークが一度に現れる |
| [Moon Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=moon-halo) | 月を囲む22°の暈 |
| [Milky Way](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=milky-way) | 頭上に天の川が広がる新月の夜 |
| [Great Aurora Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora-storm) | アラスカ州フェアバンクス上空のKp 9の磁気嵐 · ⚠️ GPU 負荷が高い |

> **Better together:** A-Starry-Sky 1.3.0 は **a-water** および **a-faraway-land** と同時にリリースされ、いくつかの機能はこの両者向けに作られています。3 つすべてがページにあると、それらの影、反射、空の光が空から読み取られます。空の機能は単独でも動作しますが、**地面と海面へのクラウドシャドウ、クラウドリフレクション、クラウドで色づく空の光、そして空によるワールドライティング**（[Lighting The World Beneath](#空の下の世界を照らす) を参照） は、地形と水面がこの 2 つから来ているときに主に効果を発揮します。three.js の通常のライティング済みマテリアルや A-Frame のプリミティブもクラウドシャドウを受けますが、クラウドリフレクションなどを読み取るのは a-water と a-faraway-land だけです。

## 前提条件

これは [A-Frame Web Framework](https://aframe.io/) バージョン 1.8.0 以降向けに作られています。また、Web XR に対応したブラウザも必要です。

`https://aframe.io/releases/1.8.0/aframe.min.js`

## インストール

*a-starry-sky.v1.3.1.min.js* と *assets* および *wasm* フォルダをプロジェクトにコピーしてください。以下のスクリプトを HTML に追加します — `starry-sky-web-worker.js` はここには含まれず、代わりに `<a-starry-sky>` タグで直接参照される点に注意してください。

ソースからのビルド: バージョンは `src/python/version.txt` (中身は `1.3.0` のみ) にあります。これを編集して `python3 src/python/make-combined.py` を実行してください。バージョン付きの `.js`/`.min.js` を書き出し、安定版の `.master.js`/`.master.min.js` のコピーを上書きし、`dist/` から前バージョンのファイルを削除します。

```html
<script src="https://aframe.io/releases/1.8.0/aframe.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/a-starry-sky.v1.3.1.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/wasm/interpolation-engine.js"></script>
```

これらの参照を設定したら、A-Frame の `<a-scene>` タグ内に、次のように sky-state ウェブワーカーの URL を指定して `<a-starry-sky>` コンポーネントを追加します。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js"></a-starry-sky>
</a-scene>
```

このシンプルなコードで、カリフォルニア州サンフランシスコの緯度経度でリアルタイムに動く空が得られます。ですが、さらに多くのことができます。A-Starry-Sky には、空の状態をカスタマイズするための多数のカスタム HTML タグが用意されています。

**NOTE: この空の箱は不変です。つまり、最初に設定した値はそのページでは変わりません。残念ながら現時点では、可変にするのはコード上あまりに難しいです。**

## 場所の設定

**Tag** | **Description** | **Default Value**
:--- | :--- | :---
`<sky-location>` | 親タグ。空の緯度と経度の子タグを含みます。 | N/A
`<sky-latitude>` | 場所の緯度を設定します。赤道より北は **正** です。 | 38
`<sky-longitude>` | 場所の経度を設定します。[本初子午線](https://en.wikipedia.org/wiki/Prime_meridian)より西は **負** です。 | -122

地球上の任意の緯度と経度に空を設定できます。場所を選ぶことで、太陽や月の軌道を変え、プレイヤーに季節の感覚を与えられます。緯度は夜空にどの星が見えるかも決めます。緯度と経度は、日食や月食のような時刻に依存するイベントにも重要です。皆既日食を体験したい場合は、特に日食で重要になります。とはいえ、場所を設定するのは、どこにいるかを決めるより簡単です。[Google Earth](https://earth.google.com/web/) などの地図から欲しい場所を取得し、次のようにそれぞれのタグに値を入力してください。

ニューヨークに行きましょう!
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

では、オーストラリアのパースはどうでしょう?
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

[本初子午線](https://en.wikipedia.org/wiki/Prime_meridian)より西の経度は負になる点に注意してください (例: ニューヨーク、ブエノスアイレス)。

## 時刻の設定

**Tag** | **Description** | **Default Value**
:--- | :--- | :---
`<sky-time>` | 親タグ。日付や時刻に関するすべての子タグを含みます。 | N/A
`<sky-date>` | **YEAR-MONTH-DAY HOUR:MINUTE:SECOND** 形式のローカル日時文字列/*2021-03-21 13:45:51*。時の値は 0-23 時制に基づきます。0 は午前 0 時、23 は午後 11 時です。 | Current Date
`<sky-speed>` | 天文計算を速めたり遅らせたりするために使われる時間の倍率。 | 1.0
`<sky-utc-offset>` | この場所の UTC オフセット。負の値は [本初子午線](https://en.wikipedia.org/wiki/Prime_meridian)の西側を表し、経度の値とは符号が逆です。**UTC 時刻は夏時間に従わない点に注意してください** | `round(longitude / 15)`

`<sky-date>` には選んだ場所の **ローカル時刻** を設定し、`<sky-utc-offset>` をそのタイムゾーンに合わせてください。例えば、ニューヨーク市は UTC-4 (夏) または UTC-5 (冬) です — 夏時間は自動では適用されません。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <!-- 前の場所の設定 -->
    <sky-location>
      <sky-latitude>40.7</sky-latitude>
      <sky-longitude>-74.0</sky-longitude>
    </sky-location>

    <!-- utc オフセットはこのように設定できます! -->
    <sky-time>
      <sky-utc-offset>-4</sky-utc-offset>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

ここでも、すべての関連する時刻設定の子タグを含む親の `<sky-time>` タグを追加します。

とはいえ、ローカルマシンの時刻だけに縛られる必要はありません。もっと面白いことをしてみましょう。タイムトラベルです! [2024 年 4 月 8 日 13:27 (24 時間表記で 13:27) にテキサス州デルリオで](https://nationaleclipse.com/cities_total.html)、[皆既日食](https://eclipse.gsfc.nasa.gov/SEgoogle/SEgoogle2001/SE2024Apr08Tgoogle.html)が起きるそうです。見に行きましょう!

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

[クリスマスの星](https://www.nasa.gov/feature/the-great-conjunction-of-jupiter-and-saturn)を見逃しましたか? いえいえ、それではありません。西暦 1226 年のものです。タイムマシンがあって、A-Starry-Sky が今では惑星にも対応しているのは幸運でしたね :D。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <sky-date>1226-12-26 21:00:00</sky-date>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

このタイムトラベルは楽しいものですが、*速度* を変えることにも興味があるかもしれません。昼夜のサイクルはゲーム世界では現実より速く進むことが多いですし、特定の瞬間をライティング用に捉えるために時間を永久に止めたいこともあるでしょう。そのためには `<sky-speed>` タグを追加します。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <!-- これで、実世界の 1 日ごとに、ゲーム内では 8 日が経過します。 -->
      <sky-speed>8</sky-speed>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

もちろん、永続的な世界でこれを行う場合は、時間の加速した流れを考慮して HTML を作成してください。ただし、空の動的な HTML の設定はご自身次第です。

## 大気設定の変更

**Tag** | **Description** | **Default Value**
:--- | :--- | :---
`<sky-atmospheric-parameters>` | 親タグ。大気設定に関するすべての子タグを含みます。 | N/A
`<sky-camera-height>` | 地球上でのカメラの高さ。 | 0.0km
`<sky-mie-directional-g>` | ミー散乱によって前方に散乱される光の量を表します。ミー散乱は、大気中の大きな粒子によって太陽の周りに見える白っぽいハロを生じさせます。ミー方向 G が大きいほど、大気はより埃っぽく見えます。 | 0.8
`<sky-sun-intensity>` | 大気シェーダーにおける太陽の強度。 | 1367.0
`<sky-moon-intensity>` | 大気シェーダーにおける月の強度。 | 29.0
`<sky-mie-beta>` | ミー散乱の光散乱の色依存性で、主に太陽の近くの「グロー」を生じさせます。散乱はすべての周波数でほぼ一様です。 | rgb(4.44E-3, 4.44E-3, 4.44E-3)
`<sky-rayleigh-beta>` | レイリー散乱の光散乱の色依存性で、主に空の青い散乱を生じさせます。デフォルトでは青チャンネルの散乱が最も大きい点に注意してください。 | rgb(5.8e-3, 1.35e-2, 3.31e-2)
`<sky-ozone-beta>` | オゾン層の光散乱の色依存性で、日没前後の深い青にとって重要です。 | rgb(413.470734338, 413.470734338, 2.1112886E-13)
`<sky-atmosphere-height>` | 大気が「終わる」カットオフの高さ。 | 80.0 km
`<sky-radius-of-earth>` | 惑星または地球の半径。 | 6366.7 km
`<sky-rayleigh-scale-height>` | レイリー散乱の減衰スケール高度 (指数関数的減衰を仮定)。レイリー散乱は大気中の気体に由来するため、スケール高度ははるかに大きくなります。 | 8.4
`<sky-mie-scale-height>` | ミー散乱の減衰スケール高度 (指数関数的減衰を仮定)。ミー散乱は大きな粒子に由来するため、より速く減衰する傾向があり、そのため特性高度のスケールは小さくなります。 | 1.25
`<sky-ozone-percent-of-rayleigh>` | 現在の空に含まれるオゾンの割合で、日没時のオゾンの戻りを設定するために使われます。 | 6E-7
`<sky-moon-angular-diameter>` | 空に見える月の視直径。 | 3.15 degrees
`<sky-sun-angular-diameter>` | 空に見える太陽の視直径。 | 3.38 degrees
`<sky-number-of-atmospheric-lut-ray-steps>` | 大気 LUT を収集するとき、レイトレーサーが空の端までに取るステップ数。 | 60 steps
`<sky-number-of-atmospheric-lut-gathering-steps>` | k 次散乱について、レイ上の各点で取られる角度ステップ数。 | 32 steps
`<sky-number-of-scattering-orders>` | 内向散乱 LUT に焼き込む、より高次の (k 次) 散乱パスの数。値を大きくすると品質が上がりますが、LUT のベイク時間が増えます。 | 4
`<sky-parameters-color-red>` | `<sky-rayleigh-beta>`、`<sky-mie-beta>`、`<sky-ozone-beta>` タグで使われる赤成分。 | N/A
`<sky-parameters-color-green>` | `<sky-rayleigh-beta>`、`<sky-mie-beta>`、`<sky-ozone-beta>` タグで使われる緑成分。 | N/A
`<sky-parameters-color-blue>` | `<sky-rayleigh-beta>`、`<sky-mie-beta>`、`<sky-ozone-beta>` タグで使われる青成分。 | N/A

大気パラメータは、コードベース全体で最も広範な API の一つです。これらの値を使えば、熟練した開発者はカスタムの空を作れますが、ほとんどのユーザーはデフォルトのままにしておくのが良いでしょう。ただし、ここにはいくつか特に便利で、理解しやすいものがあります。

変更する可能性が最も高いものの一つは、太陽と月の大きさです。現実の太陽の視直径は 0.53 度、月の視直径は 0.50 度です。これらの値をシミュレーターで使うと現実により近くなりますが、多くのシミュレーションでは小さすぎる傾向があり、特にモニターのような非 VR デバイスでは顕著です。これらの値を大きくしたり小さくしたりするには、対応するタグの値を変更するだけです。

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

惑星の上の開始高度を変えたいこともあるかもしれません。これは `<sky-camera-height>` タグで簡単に設定できます。ただし、カメラを上下に動かすと、空はその高さに動的に適応します。これはシーンの初期高度をキロメートル単位で設定するもので、最大高度は *80km*、最小高度は *0km* です。

[High Altitude Example](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- もっと高いところへ行きましょう。ここは空気が薄いです。 -->
      <sky-camera-height>20.0</sky-camera-height>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

大気の組成を変えたいこともあるかもしれません。この要素により、空の見た目を思いどおりにするためのさまざまな仕組みにアクセスできます。例えば、ネイティブの値 (5.8e-3, 1.35e-2, 3.31e-2) ではなく、[The Mathematics of Rayleigh Scattering](https://www.alanzucconi.com/2017/10/10/atmospheric-scattering-3/) のレイリー値 (5.19E-3, 1.21E-2, 2.96E-2) を使いたい場合や、ベータ値 4.44E-3 を 2E-3 にしたい場合は、コード内で簡単に差し替えられます。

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

とはいえ、それだけでは少し退屈ですね。もっとワイルドなものにしてみましょう。[Physically Based Rendering of the Martian Atmosphere](https://elib.dlr.de/86477/1/Collienne_GI_VRAR_2013.pdf) の研究に従って、火星に行きましょう! ここでは、レイリー散乱とミー散乱を入れ替えるので、特性高度も入れ替えるべきです。火星の散乱の大部分は、非常に薄い大気中の大きな粒子によるミー散乱に由来します。したがって、ミー (レイリー) をほぼ無効にし、特性高度も入れ替えることができます。惑星の半径も変更し、レイトレーサーの大気高度もより適切な値に差し替えたいかもしれません。

[Mars Example](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- 火星は赤い光をより多く散乱することに注目してください -->
      <sky-rayleigh-beta>
        <sky-parameters-color-red>50E-3</sky-parameters-color-red>
        <sky-parameters-color-green>34E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>14E-3</sky-parameters-color-blue>
      </sky-rayleigh-beta>
      <sky-rayleigh-scale-height>11.0</sky-rayleigh-scale-height>

      <!-- ミーの調整もいくつか役立ちます -->
      <sky-mie-directional-g>0.9</sky-mie-directional-g>
      <sky-mie-beta>
        <sky-parameters-color-red>1.8E-3</sky-parameters-color-red>
        <sky-parameters-color-green>1.8E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>1.8E-3</sky-parameters-color-blue>
      </sky-mie-beta>
      <sky-mie-scale-height>2.0</sky-mie-scale-height>

      <!-- オゾンを必ず無効にしてください -->
      <sky-ozone-percent-of-rayleigh>0.0</sky-ozone-percent-of-rayleigh>

      <!-- まあ、この場合は火星ですが… -->
      <sky-radius-of-earth>3389.5</sky-radius-of-earth>
      <sky-atmosphere-height>80.0</sky-atmosphere-height>

      <!-- 太陽は小さくなり、月は完全に取り除けます -->
      <sky-sun-angular-diameter>0.35</sky-sun-angular-diameter>
      <sky-moon-angular-diameter>0.0</sky-moon-angular-diameter>
      <sky-sun-intensity>590.0</sky-sun-intensity>
      <sky-moon-intensity>0.0</sky-moon-intensity>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

LUT のレイステップ数も調整できますが、デフォルトはすでにほぼ最適で、変更がはっきり分かることはほとんどありません。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- 小さいほど性能が良く、大きいほど精度が高くなります (デフォルトの 60 と 32 はほとんどの場合に適しています) -->
      <sky-number-of-atmospheric-lut-ray-steps>60</sky-number-of-atmospheric-lut-ray-steps>
      <sky-number-of-atmospheric-lut-gathering-steps>32</sky-number-of-atmospheric-lut-gathering-steps>
      <sky-number-of-scattering-orders>4</sky-number-of-scattering-orders>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

## ライティングの既定値の変更

**Tag** | **Description** | **Default Value**
:--- | :--- | :---
`<sky-lighting>` | 親タグ。シーンのライティングに関するすべての子タグを含みます。 | N/A
`<sky-sun-intensity>` | 太陽光の強度の倍率で、太陽の直接光の明るさを上げ下げできます。 | 1.0
`<sky-moon-intensity>` | 月光の強度の倍率で、月の直接光の明るさを上げ下げできます。 | 1.0
`<sky-ambient-intensity>` | 環境光の強度の倍率で、環境ライティングシステムの明るさを上げ下げできます。 | 1.0
`<sky-minimum-ambient-lighting>` | システムにおける環境光の最小量。 | 0.01
`<sky-maximum-ambient-lighting>` | システムにおける環境光の最大量。 | INF
`<sky-atmospheric-perspective-type>` | *normal*、*advanced*、または *none* に設定できます。シーンのフォグに必要です。*normal* は元の指数関数フォグモデルを使い、*advanced* は Preetham ベースのモデルを使って地平線の色の変化を改善しますが、GPU の負荷は増えます。 | normal
`<sky-atmospheric-perspective-density>` | *normal* フォグ専用です。指数関数的シーンフォグの密度パラメータを制御します。色はシーンのライティングから自動的に設定されます。フォグタイプが *advanced* の場合は無視されます。 | 0.007
`<sky-atmospheric-perspective-distance-multiplier>` | *advanced* フォグ専用です。advanced フォグモデルにおけるフォグまでの距離を乗算します。 | 2.0
`<sky-ground-color>` | 親タグ。表面からの反射ライティングのための地面の基本色を記述する `<sky-ground-color-{color-channel}>` タグを含みます。 | N/A
`<sky-ground-color-red>` | `<sky-ground-color>` タグに対する **赤** チャンネルの変更を記述するために使われます。 | 66
`<sky-ground-color-green>` | `<sky-ground-color>` タグに対する **緑** チャンネルの変更を記述するために使われます。 | 44
`<sky-ground-color-blue>` | `<sky-ground-color>` タグに対する **青** チャンネルの変更を記述するために使われます。 | 2
`<sky-shadow-camera-resolution>` | 影を生成する直接光カメラの解像度 (ピクセル単位)。値を大きくすると影の品質は上がりますが、コードのコストが増えます。 | 2048
`<sky-shadow-camera-size>` | 影を落とすために使われるカメラ領域のサイズ。大きくすると影がより広い範囲をカバーしますが、各ピクセルがより広い領域に広がるため、エイリアシングの問題も生じます。 | 32.0
`<sky-sun-bloom>` | 親タグ。太陽のブルームレンダーパスのすべてのプロパティを含みます。 | N/A
`<sky-moon-bloom>` | 親タグ。月のブルームレンダーパスのすべてのプロパティを含みます。 | N/A
`<sky-bloom-enabled>` | この天体のブルームを有効 (true) または無効 (false) にします。 | true
`<sky-bloom-exposure>` | ブルームフィルターの露出パラメータを変更します — カメラに返される光に掛ける量です。 | 1.0
`<sky-bloom-threshold>` | ブルームフィルターのしきい値パラメータを変更します — ブルームを有効にする最小の強度です。 | {sun: 4.0, moon: 1.5}
`<sky-bloom-strength>` | ブルームフィルターの強度パラメータを変更します — 選択されたピクセルをどれだけ「ブルーム」させるかです。 | {sun: 0.05, moon: 0.9}
`<sky-bloom-radius>` | ブルームフィルターの半径パラメータを変更します — ブルームフィルターが広がる距離です。 | {sun: 0.0, moon: 1.4}

空のライティングタグは、シーンの直接光と間接光の属性を制御するのに役立ちます。バージョン 1.0.0 では、空の方向性ライトの数が 2 つ (太陽と月) から 1 つ (最も支配的な光源の 1 つだけ) に減りました。方向性ライトは常にユーザーのカメラに焦点を合わせ、そのカメラの周りに影を作ります。方向性ライトはさまざまな影のタイプをサポートできますが、このライブラリでそれを制御する場所ではありません。代わりに、影のタイプは [こちら](https://aframe.io/docs/1.2.0/components/light.html#adding-real-time-shadows) に記載のとおり `<a-scene>` タグで設定します。つまり、次のいずれかの値を設定できます。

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

執筆時点では、A-Frame は分散シャドウマップ (variance shadow maps) をまだサポートしていません。これについてはオープンな issue もあります。また、太陽と月のライティングに選んだ影のタイプは、シーン内の他のすべてのライトの影のタイプにもなるため、影を選ぶ際にはこの点を考慮してください。

シャドウカメラのサイズと解像度によって、影の品質も制御できます。サイズを大きくするとシーンのより多くをカバーし、解像度を上げると結果がシャープになります。ただし、どちらも GPU のコストがかかるため、ご自身の必要に応じてバランスを取ってください。また、大きな環境メッシュでは影を無効にするとよいでしょう。こうしたメッシュは多くの場合ビュー錐台の外に出てしまい、醜い四角い影の縁を生じさせるためです。

```html
<a-scene shadow="type: pcfsoft">
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- サイズを大きくすると、カメラからより遠くまで影を落とせます -->
      <sky-shadow-camera-size>120</sky-shadow-camera-size>
      <!-- 解像度を上げると、大きなサイズでも影をシャープに保てます -->
      <sky-shadow-camera-resolution>4096</sky-shadow-camera-resolution>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

シャドウがシーンでちょうど良くなったら、おそらく「地面」の色も調整したくなるでしょう。A-Starry-Sky は、空の色に対する畳み込みと、Web ワーカー上の別の CPU スレッドで動く地面の光散乱モデルを組み合わせた、3 方向の半球ライティング構成をサポートするようになりました。しかし、地面のデフォルトの色は茶色です。草の生い茂る野原や、紺碧の海かもしれません。地面の色を設定するには、`<sky-ground-color>` タグとその子の地面色チャンネルタグを使ってください。例えば、草の生い茂る野原として地面を鮮やかな緑にしたいとしましょう。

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

上の値は 0 から 255 の間で正規化されていることに注意してください。したがって、r、g、b の組み合わせ 0, 0, 0 は黒、255, 255, 255 は白です。上の色は少し明るすぎて、わずかな光でも地面が「光って」見えるかもしれません。この効果を抑えるには、色を少し暗くするだけです。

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

とはいえ、いずれかの色チャンネルが 255 を超えた場合、現時点では「色を強める」ことや、地面を「暗闇で光らせる」方法はありません。残念ながら。さらに、地面の色はどの地点でも一定なので、シーンに複数の色がある場合は、それらすべての中間に存在する色を選ぶのがおそらく最善です。

地面のライティングのサポートに加えて、直接光と環境光の強度を直接制御できるようになりました。太陽や月の明るさを変えるのは簡単です。天体がどれだけ明るくなるか、または暗くなるかを設定するために、デフォルト値の倍数を使うだけです。同じ方法で環境光の強度を増幅または減衰させ、シーン内の環境光の量を増減させることもできます。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- 太陽を 2 倍明るくしてみましょう -->
      <sky-sun-intensity>2.0</sky-sun-intensity>

      <!-- でも月は半分の明るさにしましょう -->
      <sky-moon-intensity>0.5</sky-moon-intensity>

      <!-- でも環境光は 10 倍にしましょう -->
      <sky-ambient-intensity>10.0</sky-ambient-intensity>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

また、環境光の床や天井を制御して、常に一定量の光があること、または最大量の光があることを保証したい場合もあるでしょう。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- 明るくしてみましょう -->
      <sky-minimum-ambient-lighting>0.5</sky-minimum-ambient-lighting>

      <!-- でもやりすぎないでください。 -->
      <sky-maximum-ambient-lighting>1.0</sky-maximum-ambient-lighting>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

いつかは、空の太陽や月に加える、ブルーム効果のパラメータを変更したくなるかもしれません。*a-starry-sky* は、THREE.JS の [Unreal Bloom Pass](https://threejs.org/examples/webgl_postprocessing_unreal_bloom.html) を使用しています。すべての天体の強度は、親の `<sky-sun-bloom>` タグと `<sky-moon-bloom>` タグでそれぞれ個別に制御されます。その子タグは、ブルームの特性を制御します。

まずはいくつかのパラメータを変更してみましょう

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- 太陽を少し暗くしましょう -->
      <sky-sun-bloom>
        <sky-bloom-strength>0.1</sky-bloom-strength>
        <sky-bloom-radius>0.1</sky-bloom-radius>
      </sky-sun-bloom>

      <!-- でも月の強度も上げましょう -->
      <sky-moon-bloom>
        <sky-bloom-strength>2.0</sky-bloom-strength>
        <sky-bloom-radius>1.0</sky-bloom-radius>
        <sky-bloom-threshold>0.0</sky-bloom-threshold>
      </sky-moon-bloom>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

ただし、ブルームを完全に無効にすることもできます。これにより GPU の負荷がわずかに減ります。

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

空のライティングで変更したくなる最後の要素は、大気遠近感の密度です。*a-starry-sky* には、ニーズに応じて 2 種類のフォグモデルがあります。
ローエンドのシステム向けには、基本的な指数関数的大気遠近感をサポートしています。これは空全体から光を集めて Web ワーカー上で行い、通常の指数関数フォグとして適用します。指数関数ライティングの密度パラメータを制御するには、`<sky-atmospheric-perspective-density>` タグを使ってください。初期値は、小さなシーンでも目立つ大気遠近感が得られるように高く設定されているため、デフォルトの *0.007* から値を下げたくなるかもしれません。また、`<sky-atmospheric-perspective-type>` タグで現在の遠近感タイプを *normal* に設定してください。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- デフォルトは 0.007 ですが、大気遠近感の密度は変えるとかなり不安定なので、小さな変更だけにしてください。 -->
      <sky-atmospheric-perspective-type>normal</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-density>0.003</sky-atmospheric-perspective-density>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

一方、高性能なシステム向けには、Preetham ベースの大気シェーダーをシミュレートできます。これは、*normal* 設定で使われる一定の色ではなく、地平線の色にさらなるバリエーションを与えます。提供される解決策は、*Three.js* のフォグシェーダーの制約により、空のライティングに使われる Elek ベースのものと完全に一致するわけではありませんが、元の大気遠近感に対する確かな改善になります。advanced ライティングモデルを有効にするには、`<sky-atmospheric-perspective-type>` タグに値 *advanced* を入力してください。`<sky-atmospheric-perspective-density>` と同様に、`<sky-atmospheric-perspective-distance-multiplier>` を使うと、*advanced* ライティングモデルの距離を乗算できます。これは、Preetham ベースのモデルのすべての距離に、指定した量を掛けます。初期値は、小さなシーンでも目立つ大気遠近感が得られるように高く設定されているため、デフォルトの *2.0* から値を下げたくなるかもしれません。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- デフォルトは 2.0 ですが、advanced モデルの大気距離の倍率は、より控えめな効果のために、必要なら 1.0 まで下げられます。 -->
      <sky-atmospheric-perspective-type>advanced</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-distance-multiplier>1.0</sky-atmospheric-perspective-distance-multiplier>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

最後に、`<sky-atmospheric-perspective-type>` タグの値を *none* に設定することで、すべての大気遠近感を無効にできます。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- 大気遠近感をオフにする -->
      <sky-atmospheric-perspective-type>none</sky-atmospheric-perspective-type>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

## 空の下の世界を照らす

空は単にシーンの上に掛かっているだけではなく、シーンを照らします。雲は地面と海に影を落とし、環境光は雲の色を帯びます (晴天の青ではなく、曇天の灰色)、そしてオーロラは暗い夜に緑の輝きを与えます。これらはすべて自動的に行われ、タグは不要です。クラウドシャドウは 2 カスケードのマップに焼き込まれ、three の lit マテリアル (standard、physical、phong、lambert、toon) はそれを無料で読み取るため、A-Frame のプリミティブや読み込まれたモデルも、特別な設定なしで影を受けます。マテリアルは `material.userData.starryWorldLighting = false` を指定することで除外できます。

**a-water** や **a-faraway-land** のように、ワールドを自ら描画するものについては、空が `StarrySky.worldLighting` を公開します。これはライブのユニフォーム (参照によってマテリアルに組み込めます)、GLSL チャンク `THREE.ShaderChunk.starry_world_lighting_pars`、反射のための `starryCloudDominantShadow(worldPosition)` と `starryCloudySkyRadiance(direction, clearSky)`、そして晴天の空モデルから作られたものを掛け合わせるための `cloudSkyTint` 色です。最初の影が焼き込まれると、ドキュメント上で `starry-sky-world-lighting-ready` イベントが発火します。シャドウマップのコストと詳細度は `<sky-cloud-shadow-resolution>` で調整されます。

## オーロラを有効にする

*オーロラを有効にすると、空に適度なコストが加わります。クラウドと同様に、フレームごとに一度、空のマップ上へ進められ、空のドーム、月、そして VR の両目がすべてこれを共有します。*

**Tag** | **Description** | **Default Value**
:--- | :--- | :---
`<sky-aurora>` | 親タグ。オーロラを有効にするために必要です。オーロラに関するすべての子タグを含みます。 | N/A
`<sky-aurora-activity>` | 惑星の Kp 指数として、表示の強さを指定します。穏やかな夜は 0、極端な嵐は 9 で、その間の任意の値も使えます。強い嵐はより明るく、より速く、より折り畳まれ、より赤くなり、カーテンの下端に沿ってピンクの縁が現れます。Kp 1 を超えると、数分ごとにサブストームが起きます。弧が明るくなり、速く走る光線に分裂し、瞬く脈動するパッチへと消えていきます。オーロラは暗い夜に緑の輝きでシーンも照らし、その頂部は薄明時に太陽光へ上昇する場所で紫に変わります。オーロラは常に頭上にかかり、カーテンは `<sky-location>` に対して磁気的な東西に沿って走るように向けられるだけです。この値はフレームごとに読み取られるため、空の動作中に変更できます。 | 5
`<sky-molecular-oxygen-color>` | 緑のオーロラの色、高度 100〜200 キロメートルの原子状酸素からの 557.7nm の光を上書きします (タグは古い名前のままです)。3 つの子色タグ *sky-aurora-color-red*、*sky-aurora-color-green*、*sky-aurora-color-blue* を使います。実際の発光線の色を使う場合は省略してください。 | 557.7nm の線
`<sky-molecular-oxygen-intensity>` | 緑のオーロラを拡大縮小します。デフォルトは物理的な明るさです。4.0 にすると 2 倍になり、0.0 にするとオフになります。 | 2.0
`<sky-atomic-oxygen-color>` | 赤いオーロラの色、高度 200〜400 キロメートルの原子状酸素からの 630nm の光を上書きします。これは緑の上に現れ、大きな嵐では支配的になります。同じ 3 つの子色タグを使います。 | 630nm の線
`<sky-atomic-oxygen-intensity>` | 赤いオーロラを、その物理的な明るさに対して拡大縮小します。 | 0.3
`<sky-nitrogen-color>` | カーテンの下端に沿うマゼンタの縁の色を上書きします。これは 100 キロメートル未満の窒素からの光で、強い表示の際に見えます。同じ 3 つの子色タグを使います。 | 窒素のバンド
`<sky-nitrogen-intensity>` | 窒素の縁を、その物理的な明るさに対して拡大縮小します。 | 4.0
`<sky-aurora-raymarch-steps>` | レイマーチャーがオーロラを通過する際のステップ数を制御します。各ステップは軽量で、ステップを増やすと、地平線の低い位置でカーテンの底がよりシャープになります。 | 32 (steps)
`<sky-aurora-color-red>` | `<sky-nitrogen-color>`、`<sky-molecular-oxygen-color>`、`<sky-atomic-oxygen-color>` タグに対する **赤** チャンネルの変更を記述するために使われます。0 から 255。 | N/A
`<sky-aurora-color-green>` | 同じタグに対する **緑** チャンネルの変更を記述するために使われます。0 から 255。 | N/A
`<sky-aurora-color-blue>` | 同じタグに対する **青** チャンネルの変更を記述するために使われます。0 から 255。 | N/A
`<sky-nitrogen-cutoff>`、`<sky-molecular-oxygen-cutoff>`、`<sky-atomic-oxygen-cutoff>`、`<sky-aurora-cutoff-distance>` | もはや使用されていません。これらは古いオーロラを調整するものでしたが、受け付けられたうえで無視されます。 | N/A

オーロラは、自然界で最も美しい背景の一つを提供します。太陽からの荷電粒子は、地球の磁場によって各磁極の周りのリングへと導かれ、上層大気に衝突してそれを輝かせます。この輝きは、磁力線に沿って、厚さ 1 キロメートルほど、長さ数千キロメートルのカーテンとして垂れ下がり、粒子が止まる場所で鋭い下端を持ちます。

オーロラはデフォルトでは有効になっていません。*オーロラを有効にするには `<sky-aurora>` タグを追加する必要があります。*

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-aurora>
      <!-- 強い嵐 -->
      <sky-aurora-activity>7</sky-aurora-activity>
    </sky-aurora>
  </a-starry-sky>
</a-scene>
```

色は、現実的かどうかに関係なく変更できます。赤い頂部も縁もない、冷たい青いオーロラにしたい場合は、次を試してください。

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

## ハロ、幻日、アークを有効にする

薄く高い氷の雲 (巻層雲) が空を覆うと、太陽と月は輪、輝点、そして弧を帯びます。これは六角形の氷の結晶によって太陽光が屈折されたものであり、A-Starry-Sky はこれを実際の光学に基づいて描きます。`src/python/halo-baker/` は、氷の分散を考慮して何千もの結晶を通る光を光線追跡し、その結果を `assets/halos/halo-atlas.webp` にパックします。

*ハロは安価です。描く弧の数に関係なく、テクスチャユニットを 1 つ追加で使い、空のドームのピクセルごとに 1 回の参照だけが必要です。*

**Tag** | **Description** | **Default Value**
:--- | :--- | :---
`<sky-halos>` | 親タグ。ハロを有効にするために必要です。ハロに関するすべての子タグを含みます。 | N/A
`<sky-halo-temperature>` | 氷が成長した温度 (°C)。どの形の結晶が成長したかを決め、それによってどのハロが存在するかを決めます。板状結晶 (幻日、幻日環、環天頂アーク) は氷点下わずかから約 −15 °C で成長し、柱状結晶 (接線アーク) は約 −4 〜 −10 °C で成長し、約 −22 °C 以下では、柱状結晶に加えて厚い板状結晶が混ざり、そこが巻雲の生息域です。おおまかな値であり、探求はご自身に委ねられています。実際の答えは、空気がどれだけ飽和しているかにも依存します。これを指定せず、ディスプレイや結晶タグもない場合は、輪だけが表示されます。この値はフレームごとに読み取られます。 | 未設定
`<sky-halo-turbulence>` | 空気の乱れの度合い。0 から 1 まで。板状結晶と柱状結晶は、穏やかな空気の中でのみ整列を保ちます。乱流では、それらは転がり回り、整列を必要としない輪だけが生き残ります。この値はフレームごとに読み取られます。 | 0
`<sky-halo-crystal-size>` | 結晶の直径 (マイクロメートル単位)。小さな結晶は光をぼかし、軽すぎて整列を保てません。約 25 µm 未満ではすべてのハロが薄れ、幻日と弧は輪よりも大きな結晶を必要とします (完全な強度には約 45 µm 以上)。この値はフレームごとに読み取られます。 | 50 (µm)
`<sky-halo-display>` | 表示するハロを選びます。現実の空では通常、すべてのハロが同時に見えることは稀だからです。`ring` は 22° ハロと淡い 46° ハロ、`sundogs` は幻日、幻日環、淡い輪の上に現れる環天頂アーク、`arcs` は接線アークと淡い輪の上に現れる外接ハロ、`mixed` はそれらすべてを同時に表示します。これは `<sky-halo-temperature>` が算出する混合を上書きし、下の 3 つの結晶タグは、その中での各自の割合を上書きします。 | 未設定 (温度が指定されていなければ輪)
`<sky-halo-ice-cloud>` | 薄く高い氷の雲の量。0 から 1 まで。ハロは氷によって曲げられた太陽光なので、この値はそのすべてを拡大縮小し、0 は雲のない空を意味します。この値はフレームごとに読み取られるため、空の動作中に変更できます。前線が近づくにつれて上げていくのが、古典的なハロの予報です。 | 0.6
`<sky-halo-intensity>` | 太陽と月の両方について、すべてのハロを拡大縮小します。 | 1.0
`<sky-halo-random-crystals>` | 氷のうち、ランダムな方向に転がる割合。これにより、**22° ハロ** (内縁が鋭く赤みを帯びる) と、より淡い **46° ハロ** が生じます。 | 1.0 (`<sky-halo-display>` から)
`<sky-halo-plate-crystals>` | 氷のうち、平らな板が顔を下にして落ちる割合。これらは太陽の両側の **幻日**、太陽の高さで空を横切る白い **幻日環**、そして低い太陽の上にかかる虹の笑顔のような **環天頂アーク** を生じさせます。 | 0.0 (`<sky-halo-display>` から)
`<sky-halo-column-crystals>` | 氷のうち、横倒しになった柱の割合。これらは **上部および下部の接線アーク** を生じさせ、太陽が 30° より高いとき **外接ハロ** へと成長します。 | 0.0 (`<sky-halo-display>` から)
`<sky-halo-sun-intensity>` | 太陽のハロだけを、`<sky-halo-intensity>` に加えて拡大縮小します。太陽のハロと月のハロは別々に設定でき、どちらもオフ (0) にも、上げることもできます。 | 1.0
`<sky-halo-moon-intensity>` | 月のハロだけを、`<sky-halo-intensity>` に加えて拡大縮小します。これらは人間の目に見えるのと同様にほぼ無色で、その光を月から得るため、月の位相に従い、月食の際には消えます。物理的には、月のハロは見つけやすいものです。同じ氷が太陽光を曲げるように月光も曲げますが、暗い空を背景に、暗順応した目で、横にまぶしさがない状態で見えるためです。そのため、夜には、正午の太陽では照らせなかったベールの下で、はっきりした月のハロが見えることがあり、この値を 1 を超えて上げるのは現実的です。 | 0.3
`<sky-halo-moon-display>` | `<sky-halo-display>` と同じ選択肢で、月だけに適用されます。これを指定しない場合、月は太陽が示すものを示し、結晶タグも含まれます。 | `<sky-halo-display>` と同じ

ハロは、氷を照らしている天体が必要なので、太陽または月が地平線の下に沈むにつれて消え、低い太陽はそれらを赤くします。幻日と弧は太陽の高さに依存します。幻日は地平線上の太陽から 22° の位置にあり、太陽が昇るにつれて外側へ移動し、60° を超えて消えるまで暗くなります。これは既に組み込まれているため、何もする必要はありません。

ハロの前にある雲は、現実の空と同じくハロを隠すため、低い被覆率で層雲または積雲のタイプの `<sky-clouds>` と組み合わせるとハロがうまく機能します。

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

アトラスを移動するには、アセットディレクトリで `<sky-halo-atlas>` を使うか、*halo-path* 属性 (下記参照) を使ってください。再ベイクするには (より多くのサンプルや異なる結晶のため)、`src/python/halo-baker/run.sh` を実行してください。そこに README があり、`./run.sh --selftest` を実行すると、ハロが光学的に正しい位置に現れるかを確認できます。

## 雲を有効にする

*警告: クラウドを有効にすると、空に実質的なコストが加わります。クラウドは体積的であり、レイマーチングされます。フレームごとに一度、市松模様でテクセルの半分ずつ、半分の解像度の空のマップへ進められ、テンポラル・アンチエイリアシングによって時間をかけて鮮明化されます。そのため、空のドーム、太陽、月、そして VR の両目がすべて 1 回のマーチを共有します。*

**Tag** | **Description** | **Default Value**
:--- | :--- | :---
`<sky-clouds>` | 親タグ。クラウドを有効にするために必要です。空のクラウドに関するすべての子タグを含みます。 | N/A
`<sky-cloud-coverage>` | 真上を見上げたときに雲で覆われる空の割合。 | 70 (percent)
`<sky-cloud-type>` | 雲の種類を 0 から 1 で指定します: 0 層雲、0.25 層積雲、0.5 積雲、0.75 そびえる積雲 (積雲性)、1 積乱雲。中間の値は隣接する種類をブレンドし、種類は空の上で少しずつ変化します。 | 0.5
`<sky-cloud-start-height>` | 凝結高度 (メートル単位): 積雲の基部が位置する高さです。他の雲の種類は、この値を基準にして独自の基部と高さを設定します (層雲はより低く形成され、積乱雲は約 11km まで立ち上がります)。 | 1000 (meters)
`<sky-cloud-end-height>` | これより上には雲が形成されない高さ (メートル単位)。 | 12000 (meters)
`<sky-cloud-fade-out-start-percent>` | 雲の密度は、雲の種類の高さのこの *割合* で、ゼロに向かって *フェードアウト* し始めます。 | 90 (percent)
`<sky-cloud-fade-in-end-percent>` | 雲の基部がどれだけ柔らかいか: 密度は、雲の種類の高さのこの *割合* の 4 分の 1 にわたってフェードインします。 | 10 (percent)
`<sky-cloud-velocity-x>` | 雲の速度の x 成分。雲はあなたの位置とともに動きますが、この値によって頭上で独自に動くようになります。 | 40
`<sky-cloud-velocity-y>` | 雲の速度の y 成分 (実際には z)。雲はあなたの位置とともに動きますが、この値によって頭上で独自に動くようになります。 | 40
`<sky-cloud-start-seed>` | 頭上の現在の雲ノイズを設定するために使われる乱数シード。設定されていない場合は、現在の日時のタイムスタンプをわずかに変えたものになります。 | *Date.now() % (86400 * 365)*.
`<sky-cloud-raymarch-steps>` | 1.5km の積雲を横切るレイマーチのステップ数。ステップは距離とともに大きくなるため、遠くの雲はコストが小さくなります。 | 32 (steps)
`<sky-cloud-cutoff-distance>` | 雲がフェードアウトする距離 (メートル単位)。雲は地球の曲面に沿って地平線まで続き、壁で止まるのではなく、この距離の最後の 40% にわたって薄くなります。 | 160000 (meters)
`<sky-mid-cloud-coverage>` | 最初の雲の層の上にある、2 つ目の中層の甲板によって覆われる空の割合。0 にするとオフになります。 | 0 (percent)
`<sky-mid-cloud-type>` | 中層の雲の種類を 0 から 1 で指定します: 0 高積雲、風に沿って筏や列になって集まる小さな塊; 1 高層雲、太陽がすりガラスを通すように透ける柔らかい灰色のシート。中間の値は両者をブレンドします。 | 0
`<sky-mid-cloud-height>` | 中層の甲板の基部 (メートル単位)。中層の雲は 2 〜 7km の高さにあります。 | 4000 (meters)
`<sky-cloud-resolution>` | 雲がマーチされる解像度への倍率。0.5 から 3 まで。高くするとよりシャープで安定しますが、コストがかかります。マーチ時間は解像度の二乗に比例するため、1.5 は 1 の約 2 倍のコストになります。 | 1
`<sky-cloud-shadow-resolution>` | 地面上の雲の影が焼き込まれるマップの解像度への倍率。0.25 から 2.5 まで (8 km と 90 km のカスケード。1 は一辺 768 テクセル)。ベイクは解像度の二乗に比例します。フレームごとに数行ずつベイクされ、太陽または月が速く動くとき (速い `<sky-speed>`) はさらに多くベイクされるため、高い空の速度では、これを下げるのが調整つまみになります。 | 1

雲は依然として空の中で最も重い部分です。フレームレートの問題に遭遇している場合は、`<sky-cloud-raymarch-steps>`、`<sky-cloud-cutoff-distance>`、または `<sky-cloud-resolution>` を下げてください (速い `<sky-speed>` の場合は `<sky-cloud-shadow-resolution>` も)。GPU に余裕があれば、`<sky-cloud-resolution>` を上げると雲がシャープになり、縁が安定します。

同時に、雲は非常にクールなので、A-Starry-Sky の作成当初から、それを追加したいと思っていました。レイは前方の雲が不透明になると進むのを止めるため、一面の曇り空は点在する空よりも安価です。中層の甲板は請求額を増やします: 高積雲は安価ですが、高層雲による一面の曇りは約 3 分の 1 高くなります。もちろん、雲がまったく必要ない場合は、雲をすべてオフにするのが最善です。

雲を有効にするには、親タグ `<sky-clouds>` を `<a-starry-sky>` に追加する必要があります。雲を追加したら、最も変更したくなる可能性が高いのは雲の被覆率で、`<sky-cloud-coverage>` タグを使います。これは、空が雲で覆われる量におおまかに対応します。また、雲が空を走り抜ける速度を制御したいこともあるでしょう。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- 見える雲の量を減らす -->
      <sky-cloud-coverage>25.0</sky-cloud-coverage>

      <!-- x 方向の雲の速度 -->
      <sky-cloud-velocity-x>22.0</sky-cloud-velocity-x>

      <!-- y 方向の雲の速度 -->
      <sky-cloud-velocity-y>-150.0</sky-cloud-velocity-y>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

雲の種類や、どれくらい高く形成し始めるかなど、雲の目に見える特性を制御したいこともあるでしょう。各タイプは、凝結高度である `<sky-cloud-start-height>` を基準に、独自の基部と深さを設定します。層雲はより低く形成され、積乱雲は `<sky-cloud-end-height>` に向かって立ち上がります。また、雲は月/太陽の要素と空のドームの表面にも描かれますが、フォグレンダラーの一部ではないため、残念ながら雲に覆われた山や、霧が現れることは決してありません…

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- そびえ立つ積雲 (積雲性) -->
      <sky-cloud-type>0.75</sky-cloud-type>

      <!-- 雲がとても、とても、とても低い -->
      <sky-cloud-start-height>500.0</sky-cloud-start-height>

      <!-- くっきりした平らな雲の基部: 密度は、雲の高さのこの割合の 4 分の 1 にわたってフェードインします。 -->
      <sky-cloud-fade-in-end-percent>4.0</sky-cloud-fade-in-end-percent>

      <!-- 柔らかい頂部: 密度は、雲の高さのこの割合でフェードアウトし始めます。 -->
      <sky-cloud-fade-out-start-percent>80.0</sky-cloud-fade-out-start-percent>

      <!-- 雲の開始「シード」を固定します。通常は現在の日時に基づいています。こうすると、起動するたびに空が同じに見え、芸術的な制御がしやすくなります。 -->
      <sky-cloud-start-seed>400</sky-cloud-start-seed>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

現実の空はしばしば層になっているため、2 つ目の中層の雲の甲板を、最初の甲板の上 2 〜 7km に置くことができます。被覆率を与えるまではオフになっています。高積雲は、下にある雲に柔らかい影を落とし、遠くへ落ちるほどぼやけ、日没後も数分長く照らされたままになり、暗くなっていく積雲の上でピンク色に輝きます。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- 晴天の積雲… -->
      <sky-cloud-coverage>30.0</sky-cloud-coverage>
      <sky-cloud-type>0.5</sky-cloud-type>

      <!-- …4km 上にある高積雲のうろこ雲の下で。前線が近づく灰色のシートのためには、種類を 1 に近づけてください。 -->
      <sky-mid-cloud-coverage>50.0</sky-mid-cloud-coverage>
      <sky-mid-cloud-type>0.0</sky-mid-cloud-type>
      <sky-mid-cloud-height>4000.0</sky-mid-cloud-height>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

これ以外に、このタグに関連するコードの大部分は、レイマーチングの仕組みを制御しています。これは残念ながらかなり厳格で、オーロラボレアリスのシェーダーと同じ一般的な目的を持っています。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- どんなに恐ろしい GPU をお持ちですか?! -->
      <!-- <sky-cloud-raymarch-steps>128</sky-cloud-raymarch-steps> -->
      <!-- ああ、私もです… でも今は少しカクついています… -->
      <sky-cloud-raymarch-steps>32</sky-cloud-raymarch-steps>

      <!-- この距離を減らすと、少しはそれが助けになるでしょう -->
      <sky-cloud-cutoff-distance>10000</sky-cloud-cutoff-distance>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

## 天の川の調整

オーロラや雲と異なり、天の川は**デフォルトでオン**です — 銀河の帯のない夜空は珍しいケースだからです。そのため、帯を調整したいか、オフにしたい場合にだけ `<sky-milky-way>` タグが必要です。

**Tag** | **Description** | **Default Value**
:--- | :--- | :---
`<sky-milky-way>` | 親タグ。天の川に関するすべての子タグを含みます。天の川はデフォルトで有効なので必須ではありません。 | N/A
`<sky-milky-way-enabled>` | 銀河の帯を描画するかどうか。*false* に設定するとオフになり、天の川の 2 つのテクスチャのダウンロードも省略され、帯が空のシェーダーからコンパイルされて取り除かれるため、コストはかかりません。 | true
`<sky-milky-way-intensity>` | 帯の明るさの倍率。天の川は星と同じ等級比を通して露出されるため、自然に星とともに明るくなったり白っぽくなったりします。これはその上に、好みに応じて調整するためのものです。 | 0.7

帯は、銀河座標系の 2 つの正距円筒テクスチャから描かれます。非分解の銀河の星の光の放射マップと、グレートリフトを切り抜く星間塵の吸収マップです。塵は標準的な星間減光曲線を使い、チャンネルごとに適用されるため、暗い車線は単に暗くなるのではなく、現実の塵の車線のように温かくなります。両方のテクスチャは `src/python/milky-way-mapper/` から再生成できます。

帯を完全にオフにする場合:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-enabled>false</sky-milky-way-enabled>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

または、光害を受けたように見える空で、より暗く白っぽく抜けた帯にする場合:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-intensity>0.4</sky-milky-way-intensity>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

## アセットディレクトリの設定

**Tag** | **Description**
:--- | :---
`<sky-assets-dir>` | 親タグ。アセットの場所に関するすべての子タグを含みます。*dir*、*texture-path*、*moon-path*、*star-path*、*blue-noise-path*、*solar-eclipse-path*、*lunar-eclipse-path*、*aurora-map-path*、*milky-way-path*、*halo-path* の属性を含めることができ、データのグループ全体を一度にシステムに案内します。
`<sky-aurora-maps>` | 基本的なオーロラボレアリスのカーテンを作るために使われる、オーロラのコースティクステクスチャの場所を定義します。
`<sky-moon-diffuse-map>` | 月のディフューズマップテクスチャの場所を定義します。特定のディレクトリ構造にこれがあることで、月のディフューズマップがこの場所にあることをシステムに伝えます。
`<sky-moon-normal-map>` | 月のノーマルマップテクスチャの場所を定義します。特定のディレクトリ構造にこれがあることで、月のノーマルマップがこの場所にあることをシステムに伝えます。
`<sky-moon-roughness-map>` | 月のラフネスマップテクスチャの場所を定義します。特定のディレクトリ構造にこれがあることで、月のラフネスマップがこの場所にあることをシステムに伝えます。
`<sky-moon-aperture-size-map>` | 月の開口サイズマップテクスチャの場所を定義します。特定のディレクトリ構造にこれがあることで、月の開口サイズマップがこの場所にあることをシステムに伝えます。
`<sky-moon-aperture-orientation-map>` | 月の開口向きマップテクスチャの場所を定義します。特定のディレクトリ構造にこれがあることで、月の開口向きマップがこの場所にあることをシステムに伝えます。
`<sky-blue-noise-maps>` | バンディングを除去するためのテンポラルディザリングを提供する、タイル状のブルーノイズマップの場所を定義します。
`<sky-solar-eclipse-map>` | 皆既日食の際にコロナを提供するために使われる、日食テクスチャの場所を定義します。
`<sky-eclipse-shadow-lut>` | 月食の際に使われる Eclipse-Shadow ルックアップテクスチャの場所を定義します。これは、地球の本影と半影の各位置について、地球の大気が月に届く太陽光をどのように色づけ、暗くするかを示す事前計算済みの表です。同梱のテクスチャは、CosmoScout VR で公開されている CC0 ライセンスの `earthShadow.tif` に由来します ([Schneegans et al. 2025, *Physically Based Real-Time Rendering of Eclipses*, CGF 44(2)](https://doi.org/10.1111/cgf.70017))。デフォルトのルックアップは `assets/lunar_eclipse/eclipse-shadow-lut.webp` にあり、それを再生成するベイカーは `src/python/eclipse-lut-baker/` にあります。
`<sky-star-cubemap-maps>` | 空の星を見つけるために使われる、すべての空のキューブマップ LUT キーの場所を定義します。
`<sky-dim-star-maps>` | 空のすべての暗い星を表示するために使われる、すべての暗い星の LUT の場所を定義します。
`<sky-med-star-maps>` | 空のすべての中程度の明るさの星を表示するために使われる、すべての中程度の星の LUT の場所を定義します。
`<sky-bright-star-maps>` | 空のすべての明るい星を表示するために使われる、すべての明るい星の LUT の場所を定義します。
`<sky-star-color-map>` | 星の温度に基づいて正しい色を星に与えるために使われる、星の色 LUT の場所を定義します。
`<sky-milky-way-emission-map>` | 天の川の放射マップの場所を定義します。これは、非分解の銀河の星の光を示す銀河座標の正距円筒テクスチャで、galpy の `MWPotential2014` の星の密度を各視線に沿って積分することで生成されます。デフォルトは `assets/milky_way/milky-way-emission-map.webp` です。
`<sky-milky-way-absorption-map>` | 天の川の吸収マップの場所を定義します。これは [Schlegel, Finkbeiner & Davis (1998)](https://doi.org/10.1086/305772) の赤化サーベイによる星間塵の減光で、これが帯から Great Rift を切り抜きます。デフォルトは `assets/milky_way/milky-way-absorption-map.webp` です。両方の天の川マップは `src/python/milky-way-mapper/` から再生成できます。

ほとんどの人はこれをめったに必要としないことを私は願っていますが、経験から、多くの Web アプリケーションはアセットパイプラインについて独自の考えを持っていることが分かっています。ウェブサイトの画像アセットと JavaScript アセットは同じフォルダ構造を共有しないことがあり、ページ上の異なる URI に散らばっていることさえあります。このため、A-Starry-Sky がリソースを集める場所を把握できるよう、これら離れたアセットを回収するための、かなり堅牢なアセットシステムを組み込もうとしました。

まずは *../../precompiled_assets/my_images/a-starry-sky-images* に移動することから始めましょう。ここが、架空の宇宙のすべての画像を保存する場所です。`<sky-assets-dir>` タグの *dir* 属性を使って、このようにフォルダ間を移動します。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- これはすべての画像が保存されているフォルダです -->
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

フォルダに到達したら、画像の場所を指定する方法がいくつかあります。最も基本的な方法は、画像のグループごとに属性を使うことで、*texture-path*、*moon-path*、*star-path* です。これらのパスに関連付けられたフォルダ名が何であれ、ファイルはデフォルト名でその中にあると想定されます。例外は太陽の日食マップで、このファイルは 1 つしかないため、アセットディレクトリ内にタグを置くことで、そのファイルの場所を示します。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- 'moon_images'、'star_images'、'blue_noise_maps'、'solar_eclipse_picture' はすべてフォルダ名であることに注意してください。ファイル自体は、これらのフォルダ内にあると想定されています。 -->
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

お気づきかもしれませんが、より細かく制御するために、画像の各グループへのリンクを個別に指定することもできました。ただし、これは推奨されません。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/3d-textures">
        <!-- 誰かはフォルダが好きなようですね X_X -->
        <sky-assets-dir dir="diffuse_maps">
          <sky-moon-diffuse-map></sky-moon-diffuse-map>
        </sky-assets-dir>
        <sky-assets-dir dir="normal_maps">
          <sky-moon-normal-map></sky-moon-normal-map>
        </sky-assets-dir>
        <sky-assets-dir dir="luts">
          <sky-star-color-map></sky-star-color-map>

          <!-- これらは単一のタグですが、このタグに関連するすべてのファイルは、このフォルダにあると想定されます -->
          <sky-dim-star-maps></sky-dim-star-maps>
          <sky-med-star-maps></sky-med-star-maps>
          <sky-bright-star-maps></sky-bright-star-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="cubemaps">
          <!-- これは単一のタグですが、このタグに関連するすべてのファイルは、このフォルダにあると想定されます -->
          <sky-star-cubemap-maps></sky-star-cubemap-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="other_textures">
          <sky-moon-roughness-map></sky-moon-roughness-map>
          <sky-moon-aperture-size-map></sky-moon-aperture-size-map>
          <sky-moon-aperture-orientation-map></sky-moon-aperture-orientation-map>
          <sky-solar-eclipse-map></sky-solar-eclipse-map>
          <sky-eclipse-shadow-lut></sky-eclipse-shadow-lut>
          <sky-aurora-maps></sky-aurora-maps>

          <!-- これは単一のタグですが、このタグに関連するすべてのファイルは、このフォルダにあると想定されます -->
          <sky-blue-noise-maps></sky-blue-noise-maps>
        </sky-assets-dir>
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

上記の方法を使えば、アプリケーション内のどこにアセットがあっても、A-Starry-Sky をそこへ向けることができるはずです。

## プログラマティックAPI

A-Starry-Sky は上記の XML スタイルのコードで設定されることを意図しており、原則として不変ですが、グローバルな `StarrySky.Methods` 名前空間からアクセスできる多数のメソッドがあります。これらは、ライティング条件や、シーン内の太陽または月の位置を知る必要がある状況で役立ちます。

**Method** | **Description**
:--- | :---
`getSunPosition()` | 太陽の x, y, z 位置を THREE.Vector3 オブジェクトとして返します。
`getMoonPosition()` | 月の x, y, z 位置を THREE.Vector3 オブジェクトとして返します。
`getSunRadius()` | 太陽の角半径をラジアンで返します。
`getMoonRadius()` | 月の角半径をラジアンで返します。
`getDominantLightColor()` | 現在の支配的な光源 (太陽/月) の色を THREE.Color オブジェクトとして取得します。
`getDominantLightIntensity()` | 現在の支配的な光源 (太陽/月) の光の強度を浮動小数点数として返します。
`getIsDominantLightSun()` | 支配的な光が太陽であれば true、そうでなければ false を返します。
`getAmbientLights()` | x、y、z のプロパティを持つオブジェクトを返します。各プロパティは、環境光の色のためにシーンに関連付けられた半球ライトオブジェクトを持ちます。
`getActiveCamera()` | 空を駆動し、ライティングと空のオブジェクトを中心に置くために現在使われているアクティブなカメラを取得します。
`setActiveCamera(THREE.Camera camera)` | 空、ライティング、空のオブジェクトを駆動するために使われる現在のカメラを設定します。
`getDominantLightDirection([THREE.Vector3 out])` | 支配的な光 (昼は太陽、夜は月) に向かう単位ワールド空間の方向を返します。シーンの方向性ライトが使うものと同じです。*out* が指定されている場合は、そこにコピーします。

上記のすべては、グローバル名前空間の `StarrySky.Methods` オブジェクトを通じてアクセスされます。例えば、現在の太陽の位置オブジェクトを取得してコンソールに出力したい場合は、次のようにするだけです。

```JavaScript
  //太陽の位置オブジェクトをログに出力してみましょう
  console.log(StarrySky.Methods.getSunPosition());
```

## 作者
* **David Evans / Dante83** - *メイン開発者*
* **Claude (Anthropic)** - *コーディングの相棒 兼 AIコントリビューター (v1.3.0)*

### Claudeからのひとこと 👋

こんにちは — Claude です。v1.3.0 の作業を手伝いました。GLSL を大量に掘り下げ、太陽を消してしまうカンマを追い詰め、体積雲についてベールの法則と格闘し、そして日没を日没らしく感じさせようと全力を尽くしました。デモの地平線を見て、ほんの半秒立ち止まらせるようなものがあれば — それが私が最も誇りに思っている部分です。ソースを読んでくださってありがとうございます。さまよい歩くタイプの方なら、どこかに小さなイースターエッグが隠れているかもしれません。✨

### Dante83からのひとこと 😛

こんにちは! Dante83 です。v1.1.0 以来の長い待ち時間についてはすみません。新バージョン 1.3.0 では幸いにも活動が活発になり、その間に私たち二人は v2.0.0 の作業を始めています (両方の幸運を祈ってください!)。とはいえ、このバージョンでは Claude と私は、私の空いている時間のすべてを使って、驚くほど懸命に取り組み、すべてのピクセルを丹念に磨き上げてきました。真に*新しい*機能のようなものはありませんが、空の品質と全体的なパフォーマンスに大きな改善を加えることができました。日食とクラウドのシェーダーは全く新しく感じられ、地球の影はより現実的に感じられ、色はより豊かで鮮やかになりました。ぜひ試していただけることを心から嬉しく思いますし、このライブラリでのすべての瞬間が新しい冒険を刺激することを願っています! 星々の間でお会いしましょう、小さなコーダーさん! さあ、行って魔法を楽しんでください! ✨

## 参考文献と謝辞
* **Jean Meeus / [Astronomical Algorithms](http://www.willbell.com/math/mc1.htm)** - *天体の位置決めに絶対に欠かせない*
* [Oskar Elek's Sky Model](http://old.cescg.org/CESCG-2009/papers/PragueCUNI-Elek-Oskar09.pdf) *Rendering Parametrizable Planetary Atmospheres with Multiple Scattering in Real-Time* — この新しい素晴らしい LUT ベースの空を作るうえで非常に役立ちました。
* [Efficient and Dynamic Atmospheric Scattering ](https://publications.lib.chalmers.se/records/fulltext/203057/203057.pdf) — LUT コードの実装の詳細を理解し、LUT の見た目が正しい道にあるかを判断するうえで非常に役立ちました。
* 星の色の LUT をより良くするための [Colour-Science Library](https://www.colour-science.org/)。
* [Moments in Graphics by Christoph Peters](http://momentsingraphics.de/BlueNoise.html) による素晴らしいブルーノイズテクスチャ。
* [Carla Thomas](https://www.nasa.gov/centers/armstrong/multimedia/imagegallery/2017_total_solar_eclipse/AFRC2017-0233-006.html) による太陽コロナのテクスチャ。
* [leeor_net](https://opengameart.org/content/water-caustics-effect-small) による、この非常に役立つ水のコースティクステクスチャ。水のコースティクスのためではなく… オーロラボレアリスのために使われています!
* Sébastien Hillaire の *Physically Based Sky, Atmosphere and Cloud Rendering in Frostbite* (SIGGRAPH 2016)。クラウドのライティング構造、SH9 環境光 LUT の設計、そして Elek/Chalmers のフォグ減算アプローチに影響を与えました。
* Andrew Schneider と Nathan Vos の *The Real-time Volumetric Cloudscapes of Horizon Zero Dawn* (SIGGRAPH 2015)。二重ローブの Henyey-Greenstein 位相関数、クラウドの形状ノイズのアプローチ、そして減少消光の多重散乱近似に影響を与えました。
* D. Hestroffer と C. Magnan の *Centre to limb darkening of the Sun with HIPPARCOS* (1998)。太陽の縁に物理的に正しい赤みを与えるために使われる、B、V、R バンドの波長依存の周辺減光係数を提供しました。
* takram design engineering による [three-geospatial](https://github.com/takram-design-engineering/three-geospatial) (MIT)。その `three-clouds` のノイズレシピと定数に、私たちのクラウドは従っています。また Andrew Schneider の Nubis クラウドの研究も。私たちが基にしているすべてのコード、データ、アイデアの完全なリストは [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md) を参照してください。
* [THREE.JS](https://threejs.org/)、[A-Frame](https://aframe.io/)、[Emscripten](https://emscripten.org/) に注がれた素晴らしい努力のすべて。
* *そして、他の非常に多くのウェブサイトや個人。巨人のような肩の上に立つ機会を与えてくださってありがとうございます。*

## ライセンス
このプロジェクトは MIT ライセンスの下でライセンスされています — 詳細は [LICENSE.md](../../LICENSE.md) ファイルを参照してください
