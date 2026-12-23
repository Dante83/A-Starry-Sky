[🇬🇧 English](../../README.md) · [🌍 中文 ▾](../README.md)

# A-Starry-Sky

A-Starry-Sky 是一个用于 [A-Frame Web Framework](https://aframe.io/) 的天空穹顶。它旨在提供一个简单、即插即用的组件，让你可以在自己的作品中打造出精美的昼夜循环。

> **警告：需要高性能 GPU——请勿在手机上打开。**

**GPU 要求：** 你的浏览器必须报告至少 32 个纹理单元（`MAX_TEXTURE_IMAGE_UNITS`）。WebGL2 只保证 16 个，在只有 16 个单元的设备上，场景的部分内容将无法绘制。你可以在 [webglreport.com](https://webglreport.com/?v=2) 的 "Max Texture Image Units" 下查看你的设备数值。

**[在线演示](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=today)** — 沙漠上空，按今天日期呈现的实时天空。

| 示例 | 描述 |
|:---|:---|
| [日食](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=eclipse) | 带有日冕的全日食 |
| [月食](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=lunar-eclipse) | 地球阴影落在月球上 |
| [圣诞之星（公元 1226 年）](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=christmas-star) | 木星与土星的大合相 |
| [火星](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars) | 自定义的火星大气 |
| [自定义大气](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mie-rayleigh) | 不同的 Mie/Rayleigh 散射值 |
| [高空](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude) | 从 20 公里高空看到的天空 |
| [极光](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora) | ⚠️ 占用大量 GPU |
| [淡云](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-light) | ⚠️ 占用大量 GPU |
| [中等云量](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-medium) | ⚠️ 占用大量 GPU |
| [厚云](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-heavy) | ⚠️ 占用大量 GPU |
| [Layered Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=layered-clouds) | 积云之上叠着中层高积云 · ⚠️ 占用大量 GPU |
| [Mackerel Sky](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mackerel-sky) | 午后斜阳下波纹状的高积云层 · ⚠️ 占用大量 GPU |
| [Overcast](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=overcast) | 厚厚的高层云下铺着低层云 · ⚠️ 占用大量 GPU |
| [Building Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=storm) | 云塔耸起，酝酿风暴 · ⚠️ 占用大量 GPU |
| [Sunset Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sunset-clouds) | 落日从下方照亮两层云 · ⚠️ 占用大量 GPU |
| [Sundogs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sundogs) | 清晨低空太阳旁的幻日与幻日环 |
| [22° Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-22) | 环绕太阳的经典 22° 晕 |
| [Tangent Arcs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-arcs) | 上切弧与外接晕 |
| [Full Halo Display](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-mixed) | 晕圈、幻日与光弧同时出现 |
| [Moon Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=moon-halo) | 环绕月亮的 22° 晕 |
| [Milky Way](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=milky-way) | 新月之夜，银河当空 |
| [Great Aurora Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora-storm) | 阿拉斯加费尔班克斯上空的 Kp 9 地磁暴 · ⚠️ 占用大量 GPU |

> **强强联合：** A-Starry-Sky 1.3.0 与 **a-water** 和 **a-faraway-land** 同步发布，部分功能专为它们而设计。当这三者同时出现在页面上时，它们的阴影、反射和天光都会从天空中获取信息。天空中的所有功能都可以独立工作，但 **地面和海面上的云影、云的反射、受云色影响的天光，以及天空的世界光照**（参见 [照亮天空之下的世界](#照亮天空之下的世界)）主要在你的地形和水面来自这两个库时才能发挥最大作用。普通的 three.js 光照材质和 A-Frame 基本体同样会接收云影，但只有 a-water 和 a-faraway-land 会读取云的反射以及其余部分。

## 前提条件

本库面向 [A-Frame Web Framework](https://aframe.io/) 1.8.0 及以上版本构建。它还需要一个兼容 Web XR 的网页浏览器。

`https://aframe.io/releases/1.8.0/aframe.min.js`

## 安装

将 *a-starry-sky.v1.3.1.min.js* 以及 *assets* 和 *wasm* 文件夹复制到你的项目中。然后将以下脚本添加到你的 HTML 中——注意，`starry-sky-web-worker.js` **不**包含在此处；它是直接在 `<a-starry-sky>` 标签上引用的。

从源码构建：版本号位于 `src/python/version.txt`（内容仅为 `1.3.0`）。编辑该文件后运行 `python3 src/python/make-combined.py`。这会生成带版本号的 `.js`/`.min.js` 文件，覆盖稳定版的 `.master.js`/`.master.min.js` 副本，并删除 `dist/` 中上一版本的文件。

```html
<script src="https://aframe.io/releases/1.8.0/aframe.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/a-starry-sky.v1.3.1.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/wasm/interpolation-engine.js"></script>
```

设置好这些引用后，在 A-Frame 的 `<a-scene>` 标签中添加 `<a-starry-sky>` 组件，并引用你的天空状态 Web Worker 地址，如下所示。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js"></a-starry-sky>
</a-scene>
```

这段最简代码会提供一个随现实时间移动的天空，位置为加利福尼亚州旧金山的经纬度。不过，我们还能做得更多。A-Starry-Sky 提供了大量自定义 HTML 标签，用于定制你的天空状态。

**注意：这个天空盒是不可变的。这意味着你最初设置的参数在任何给定页面上都将保持不变。遗憾的是，目前要让它变得可变实在太困难了。**

## 设置位置

**标签** | **描述** | **默认值**
:--- | :--- | :---
`<sky-location>` | 父标签。包含天空纬度和天空经度子标签。 | 无
`<sky-latitude>` | 设置位置的纬度。赤道以北为**正**。 | 38
`<sky-longitude>` | 设置位置的经度。[本初子午线](https://en.wikipedia.org/wiki/Prime_meridian)以西为**负**。 | -122

你可以将天空设置到地球上的任意经纬度。位置设置有助于让玩家感受到季节的变化，因为它会改变太阳或月亮的运行弧线。纬度还决定了你的夜空中能看到哪些星星。纬度和经度对于日食和月食等与时间相关的事件也至关重要。如果你想体验全日食，这一点尤其重要。话虽如此，设置位置其实比决定去哪里要容易。只需从 [Google Earth](https://earth.google.com/web/) 或其他地图来源中找到你想要的地点，然后像这样把数值填入对应的标签中，

让我们去纽约！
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

好的，那澳大利亚珀斯呢？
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

注意，位于[本初子午线](https://en.wikipedia.org/wiki/Prime_meridian)以西的经度为负（例如纽约、布宜诺斯艾利斯）。

## 设置时间

**标签** | **描述** | **默认值**
:--- | :--- | :---
`<sky-time>` | 父标签。包含所有与日期或时间相关的子标签。 | 无
`<sky-date>` | 本地日期时间字符串，格式为 **年-月-日 时:分:秒**/*2021-03-21 13:45:51*。小时数采用 0-23 的 24 小时制。0 点即凌晨 12 点，23 点即晚上 11 点。 | 当前日期
`<sky-speed>` | 用于加快或减慢天文计算的时间倍率。 | 1.0
`<sky-utc-offset>` | 该位置的 UTC 偏移量。负值表示位于[本初子午线](https://en.wikipedia.org/wiki/Prime_meridian)以西，与经度的符号相反。**请注意，UTC 时间不遵循夏令时** | `round(longitude / 15)`

将 `<sky-date>` 设置为你所选位置的**当地时间**，然后将 `<sky-utc-offset>` 设置为与该时区一致。例如，纽约市在夏季为 UTC-4，冬季为 UTC-5——夏令时不会自动应用。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <!-- 之前的位置设置 -->
    <sky-location>
      <sky-latitude>40.7</sky-latitude>
      <sky-longitude>-74.0</sky-longitude>
    </sky-location>

    <!-- 你可以像这样设置 utc 偏移！ -->
    <sky-time>
      <sky-utc-offset>-4</sky-utc-offset>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

请注意，你同样需要添加父标签 `<sky-time>`，它包含所有相关的时间子标签。

话虽如此，你也不必局限于本机的时间。何不做点更有趣的事情，比如时间旅行！我听说 [2024 年 4 月 8 日下午 1:27（24 小时制 13:27）在德克萨斯州德尔里奥](https://nationaleclipse.com/cities_total.html)将会有一次精彩的[日食](https://eclipse.gsfc.nasa.gov/SEgoogle/SEgoogle2001/SE2024Apr08Tgoogle.html)。让我们去看看吧！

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

你错过了[圣诞之星](https://www.nasa.gov/feature/the-great-conjunction-of-jupiter-and-saturn)吗？不，不是那颗。是公元 1226 年的那颗。嗯，好在我们有时光机，而且 A-Starry-Sky 现在还支持行星了 :D。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <sky-date>1226-12-26 21:00:00</sky-date>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

时间旅行很有趣，但你可能还会对改变时间的*速度*感兴趣。昼夜循环在游戏世界中往往比现实中过得更快，或者你可能希望永久暂停时间，以便为你的光照捕捉某个特定时刻。要做到这一点，添加 `<sky-speed>` 标签即可。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <!-- 现在，现实中的每一天，游戏世界中都会有八天。 -->
      <sky-speed>8</sky-speed>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

当然，如果你是在持久化的世界中这样做，请确保在编写 HTML 时考虑到时间加速流逝的影响。不过，如何为你的天空设置动态 HTML 由你自己决定。

## 修改大气设置

**标签** | **描述** | **默认值**
:--- | :--- | :---
`<sky-atmospheric-parameters>` | 父标签。包含所有与大气设置相关的子标签。 | 无
`<sky-camera-height>` | 摄像机在地球上方的高度。 | 0.0km
`<sky-mie-directional-g>` | 描述有多少光被 Mie 散射向前散射。Mie 散射即太阳周围那圈发白的光晕，由大气中较大的颗粒造成。Mie 方向性 G 值越高，天空看起来就越像是充满灰尘。 | 0.8
`<sky-sun-intensity>` | 大气着色器中太阳的强度。 | 1367.0
`<sky-moon-intensity>` | 大气着色器中月亮的强度。 | 29.0
`<sky-mie-beta>` | Mie 散射的光色依赖性，它主要造成太阳附近的"光晕"。散射在所有频率上都相当均匀。 | rgb(4.44E-3, 4.44E-3, 4.44E-3)
`<sky-rayleigh-beta>` | Rayleigh 散射的光色依赖性，它主要造成天空中的蓝色散射。注意，默认情况下蓝色通道的散射最强。 | rgb(5.8e-3, 1.35e-2, 3.31e-2)
`<sky-ozone-beta>` | 臭氧层的光色依赖性散射，它对日落前后的深蓝色至关重要。 | rgb(413.470734338, 413.470734338, 2.1112886E-13)
`<sky-atmosphere-height>` | 大气"终止"的截止高度。 | 80.0 km
`<sky-radius-of-earth>` | 行星或地球的半径。 | 6366.7 km
`<sky-rayleigh-scale-height>` | Rayleigh 散射的衰减尺度高度，假设为指数衰减。Rayleigh 散射来自大气中的气体，因此其尺度高度要大得多。 | 8.4
`<sky-mie-scale-height>` | Mie 散射的衰减尺度高度，假设为指数衰减。Mie 散射来自较大的颗粒，因此它往往衰减得更快，所以特征高度尺度更小。 | 1.25
`<sky-ozone-percent-of-rayleigh>` | 当前天空中臭氧的百分比，用于设置日落时的臭氧回光。 | 6E-7
`<sky-moon-angular-diameter>` | 月亮在天空中呈现的视角直径。 | 3.15 度
`<sky-sun-angular-diameter>` | 太阳在天空中呈现的视角直径。 | 3.38 度
`<sky-number-of-atmospheric-lut-ray-steps>` | 为大气 LUT 收集光线时，光线追踪器从每个点走向天空边缘所经过的步数。 | 60 步
`<sky-number-of-atmospheric-lut-gathering-steps>` | 对于 k 阶散射，沿光线上每个点所采取的角度步数。 | 32 步
`<sky-number-of-scattering-orders>` | 要烘焙进内散射 LUT 的高阶（第 k 阶）散射次数。数值越高，质量越好，但 LUT 烘焙时间也越长。 | 4
`<sky-parameters-color-red>` | `<sky-rayleigh-beta>`、`<sky-mie-beta>` 和 `<sky-ozone-beta>` 标签中使用的红色分量。 | 无
`<sky-parameters-color-green>` | `<sky-rayleigh-beta>`、`<sky-mie-beta>` 和 `<sky-ozone-beta>` 标签中使用的绿色分量。 | 无
`<sky-parameters-color-blue>` | `<sky-rayleigh-beta>`、`<sky-mie-beta>` 和 `<sky-ozone-beta>` 标签中使用的蓝色分量。 | 无

大气参数拥有整个代码库中最广泛的 API 之一。虽然这些值可以用来为熟练的开发者创建自定义天空，但大多数用户还是会选择保留默认值。不过，其中有几个值特别有用，而且相当容易理解。

你最可能想要更改的元素之一是太阳和月亮的大小。在现实中，太阳的视角直径为 0.53 度，月亮的视角直径为 0.50 度。在模拟器中使用这些值会更贴近现实，但在大多数模拟中它们往往显得太小，尤其是在非 VR 设备（如显示器）上。要将这些值调大或调小，只需修改对应标签中的数值即可。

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

你可能还希望改变自己在行星上方的起始高度。这可以通过 `<sky-camera-height>` 标签轻松设置，不过当你移动摄像机升高或降低时，天空也会动态地适应你的高度。该标签以千米为单位设置场景的初始高度，最大高度为 *80km*，最小高度为 *0km*。

[高空示例](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- 我们再飞高一点。这里的空气更稀薄。 -->
      <sky-camera-height>20.0</sky-camera-height>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

你还可能希望改变大气的组成。这一元素让你能够通过多种不同的机制来控制天空，使其呈现你想要的样子。比如说，你更喜欢 [The Mathematics of Rayleigh Scattering](https://www.alanzucconi.com/2017/10/10/atmospheric-scattering-3/) 中给出的 Rayleigh 值，而不是我们原生的值（5.8e-3, 1.35e-2, 3.31e-2）→（5.19E-3, 1.21E-2, 2.96E-2），并且你希望将 beta 值从 4.44E-3 改为 2E-3，那么你可以在代码中轻松替换它们。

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

不过这还不够刺激，那我们来点更疯狂的吧。让我们遵循 [Physically Based Rendering of the Martian Atmosphere](https://elib.dlr.de/86477/1/Collienne_GI_VRAR_2013.pdf) 的研究，前往火星！在那里，Rayleigh 和 Mie 的作用互换了，因此我们也应该相应地互换它们的特征高度。火星上的大部分散射来自大颗粒的 Mie 散射，大气非常稀薄。因此，我们几乎可以完全禁用 Mie（Rayleigh），并同时互换它们的特征高度。我们还应该修改行星的半径，并可能希望为光线追踪器换用更合适的大气高度值。

[火星示例](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- 注意火星散射红光的程度更强 -->
      <sky-rayleigh-beta>
        <sky-parameters-color-red>50E-3</sky-parameters-color-red>
        <sky-parameters-color-green>34E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>14E-3</sky-parameters-color-blue>
      </sky-rayleigh-beta>
      <sky-rayleigh-scale-height>11.0</sky-rayleigh-scale-height>

      <!-- 对 mie 做一些修改也会有帮助 -->
      <sky-mie-directional-g>0.9</sky-mie-directional-g>
      <sky-mie-beta>
        <sky-parameters-color-red>1.8E-3</sky-parameters-color-red>
        <sky-parameters-color-green>1.8E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>1.8E-3</sky-parameters-color-blue>
      </sky-mie-beta>
      <sky-mie-scale-height>2.0</sky-mie-scale-height>

      <!-- 务必禁用臭氧 -->
      <sky-ozone-percent-of-rayleigh>0.0</sky-ozone-percent-of-rayleigh>

      <!-- 嗯，就我们的情况而言，是火星…… -->
      <sky-radius-of-earth>3389.5</sky-radius-of-earth>
      <sky-atmosphere-height>80.0</sky-atmosphere-height>

      <!-- 太阳更小，而月亮我们可以直接完全去掉 -->
      <sky-sun-angular-diameter>0.35</sky-sun-angular-diameter>
      <sky-moon-angular-diameter>0.0</sky-moon-angular-diameter>
      <sky-sun-intensity>590.0</sky-sun-intensity>
      <sky-moon-intensity>0.0</sky-moon-intensity>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

你还可以调整 LUT 光线步数，不过默认值已经接近最优，改动通常不太容易察觉。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- 数值越低性能越好，数值越高精度越高（默认值 60 和 32 适用于大多数情况） -->
      <sky-number-of-atmospheric-lut-ray-steps>60</sky-number-of-atmospheric-lut-ray-steps>
      <sky-number-of-atmospheric-lut-gathering-steps>32</sky-number-of-atmospheric-lut-gathering-steps>
      <sky-number-of-scattering-orders>4</sky-number-of-scattering-orders>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

## 修改光照默认值

**标签** | **描述** | **默认值**
:--- | :--- | :---
`<sky-lighting>` | 父标签。包含所有与场景光照相关的子标签。 | 无
`<sky-sun-intensity>` | 太阳光的强度倍率，可用于增强或减弱太阳方向光的强度。 | 1.0
`<sky-moon-intensity>` | 月光的强度倍率，可用于增强或减弱月亮方向光的强度。 | 1.0
`<sky-ambient-intensity>` | 环境光的强度倍率，可用于增强或减弱环境光照系统的强度。 | 1.0
`<sky-minimum-ambient-lighting>` | 系统中环境光的最小值。 | 0.01
`<sky-maximum-ambient-lighting>` | 系统中环境光的最大值。 | INF
`<sky-atmospheric-perspective-type>` | 可设置为 *normal*、*advanced* 或 *none*。场景雾效所必需。*normal* 使用原始的指数雾模型；*advanced* 使用基于 Preetham 的模型，以更高的 GPU 开销换取更丰富的地平线色彩变化。 | normal
`<sky-atmospheric-perspective-density>` | 仅适用于 *normal* 雾。控制场景指数雾的密度参数。颜色会根据场景光照自动设置。如果场景雾类型为 *advanced*，则忽略此项。 | 0.007
`<sky-atmospheric-perspective-distance-multiplier>` | 仅适用于 *advanced* 雾。将高级雾模型中雾的距离乘以该倍数。 | 2.0
`<sky-ground-color>` | 父标签。包含 `<sky-ground-color-{color-channel}>` 标签，用于描述地面的基础颜色，以便从表面获得反射光照。 | 无
`<sky-ground-color-red>` | 用于描述对 `<sky-ground-color>` 标签的**红色**通道的更改。 | 66
`<sky-ground-color-green>` | 用于描述对 `<sky-ground-color>` 标签的**绿色**通道的更改。 | 44
`<sky-ground-color-blue>` | 用于描述对 `<sky-ground-color>` 标签的**蓝色**通道的更改。 | 2
`<sky-shadow-camera-resolution>` | 用于生成阴影的直接光照摄像机的分辨率（以像素为单位）。数值越高，阴影质量越好，但代码开销也越大。 | 2048
`<sky-shadow-camera-size>` | 用于投射阴影的摄像机区域大小。尺寸越大，覆盖的阴影范围越广，但也会使摄像机的每个像素分布在更大的面积上，从而导致锯齿问题。 | 32.0
`<sky-sun-bloom>` | 父标签，包含太阳光晕渲染通道的所有属性。 | 无
`<sky-moon-bloom>` | 父标签，包含月亮光晕渲染通道的所有属性。 | 无
`<sky-bloom-enabled>` | 启用（true）或禁用（false）该天体的光晕效果。 | true
`<sky-bloom-exposure>` | 更改光晕滤镜的曝光参数——即返回给摄像机的光线所乘的倍数。 | 1.0
`<sky-bloom-threshold>` | 更改光晕滤镜的阈值参数——即启用光晕所需的最小强度。 | {sun: 4.0, moon: 1.5}
`<sky-bloom-strength>` | 更改光晕滤镜的强度参数——即对选定像素的"光晕"程度。 | {sun: 0.05, moon: 0.9}
`<sky-bloom-radius>` | 更改光晕滤镜的半径参数——即光晕滤镜扩散的距离。 | {sun: 0.0, moon: 1.4}

天空光照标签可用于控制场景中直接光照和间接光照的属性。在 1.0.0 版本中，天空将方向光的数量从 2 个（太阳和月亮）减少为 1 个（仅保留最主要的光源）。方向光始终对准用户的摄像机，并在摄像机周围投射阴影。虽然方向光可以支持多种阴影类型，但本库并不是控制这些类型的地方。阴影类型应在 `<a-scene>` 标签中设置，具体如[这里](https://aframe.io/docs/1.2.0/components/light.html#adding-real-time-shadows)所述。也就是说，你可以将这些值设置为以下任意一种。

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

截至撰写本文时，A-Frame 尚不支持方差阴影贴图，不过已有相关的未解决问题可供跟踪。另外，你为太阳和月亮光照选择的阴影类型，也将成为场景中所有其他光源的阴影类型，因此在选择阴影时请将这一点考虑在内。

你还可以通过阴影摄像机的尺寸和分辨率来控制阴影质量。增大尺寸可以覆盖场景的更多区域；提高分辨率则会让结果更加清晰——但两者都会带来 GPU 开销，因此请根据需要进行权衡。此外，最好在大型环境网格上禁用阴影，因为它们往往会超出视锥体范围，从而产生难看的方形阴影边缘。

```html
<a-scene shadow="type: pcfsoft">
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- 增大尺寸可以让阴影投射到离摄像机更远的地方 -->
      <sky-shadow-camera-size>120</sky-shadow-camera-size>
      <!-- 提高分辨率可以在更大的尺寸下保持阴影清晰 -->
      <sky-shadow-camera-resolution>4096</sky-shadow-camera-resolution>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

在你的场景阴影调整到满意之后，你可能还会希望调整"地面"的颜色。A-Starry-Sky 现在支持三重半球光照设置，它在一个独立的 CPU 线程上通过 Web Worker 运行，对天空颜色进行卷积，并结合地面光散射模型。然而，地面的默认颜色是棕色。你可能拥有一片绿草地，或是一片碧蓝的海洋。要设置地面颜色，可以使用 `<sky-ground-color>` 标签及其子地面颜色通道标签。假设我们想把地面设置成一种明亮的绿色，用于打造郁郁葱葱的草地。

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

请注意，上面的数值是在 0 到 255 之间归一化的。因此，r、g、b 组合 0, 0, 0 是黑色，255, 255, 255 是白色。上面这个颜色可能还有点太亮，以至于地面会因为一丁点光线而显得"发光"。要减弱这种效果，你可以稍微调暗这个颜色。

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

话虽如此，如果你的任何颜色通道超过了 255，目前遗憾地没有办法"加强颜色"，也无法让地面看起来"在黑暗中发光"。此外，地面颜色在所有位置都是恒定的，因此如果你的场景中有多种颜色，最好选择一个位于所有其他颜色中间的颜色。

除了支持地面光照之外，你现在还可以直接控制直接光照和环境光照的强度。改变太阳或月亮的强度很简单，只需使用默认值的倍数来设定该天体比默认情况更亮或更暗。你也可以用同样的方法放大或减弱环境光强度，以增加或减少场景中的环境光量。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- 让太阳亮两倍 -->
      <sky-sun-intensity>2.0</sky-sun-intensity>

      <!-- 但让月亮暗一半 -->
      <sky-moon-intensity>0.5</sky-moon-intensity>

      <!-- 但让环境光的量提高十倍 -->
      <sky-ambient-intensity>10.0</sky-ambient-intensity>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

你可能还希望控制环境光的下限或上限，以确保始终拥有一定量的光线，或者限制最大的光线量。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- 让一切都亮一些吧 -->
      <sky-minimum-ambient-lighting>0.5</sky-minimum-ambient-lighting>

      <!-- 但不要太过分。 -->
      <sky-maximum-ambient-lighting>1.0</sky-maximum-ambient-lighting>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

在某些时候，你可能希望更改天空中为太阳或月亮添加的光晕效果参数。*a-starry-sky* 使用了 THREE.JS 中的 [Unreal Bloom Pass](https://threejs.org/examples/webgl_postprocessing_unreal_bloom.html)。所有天体的强度分别由父标签 `<sky-sun-bloom>` 和 `<sky-moon-bloom>` 控制。它们的子标签则用于控制光晕的各项特性。

我们先从修改几个参数开始

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- 把太阳稍微调暗一点 -->
      <sky-sun-bloom>
        <sky-bloom-strength>0.1</sky-bloom-strength>
        <sky-bloom-radius>0.1</sky-bloom-radius>
      </sky-sun-bloom>

      <!-- 但也把月亮的强度提高一些 -->
      <sky-moon-bloom>
        <sky-bloom-strength>2.0</sky-bloom-strength>
        <sky-bloom-radius>1.0</sky-bloom-radius>
        <sky-bloom-threshold>0.0</sky-bloom-threshold>
      </sky-moon-bloom>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

但我们也可以完全禁用光晕，这样可以略微减轻 GPU 的负担。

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

你最可能想要更改的天空光照的最后一个元素是大气透视密度。*a-starry-sky* 提供了两种不同的雾模型，以满足你的需求。
对于低端系统，它支持基础的指数大气透视，它在 Web Worker 上收集整个天空的光线，然后像普通的指数雾一样应用。要控制指数光照的密度参数，请使用 `<sky-atmospheric-perspective-density>` 标签。初始值设置得较高，以便即使在小场景中也能呈现明显的大气透视效果，因此你可能希望将其从默认值 *0.007* 降低。同时，请确保在 `<sky-atmospheric-perspective-type>` 标签中将当前透视类型设置为 *normal*。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- 虽然默认值是 0.007，但大气透视密度非常"娇气"，难以改动，因此只需做小幅调整。 -->
      <sky-atmospheric-perspective-type>normal</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-density>0.003</sky-atmospheric-perspective-density>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

而对于高端系统，你可以模拟一种基于 Preetham 的大气着色器，它能为地平线颜色带来更多变化，而不是 *normal* 设置中使用的恒定颜色。由于 *Three.js* 雾着色器的局限性，该方案与用于天空的基于 Elek 的天空光照并不完全一致，但它比原来的大气透视有了明显的改进。要启用高级光照模型，只需在 `<sky-atmospheric-perspective-type>` 标签中输入值 *advanced*。与 `<sky-atmospheric-perspective-density>` 类似，你可以使用 `<sky-atmospheric-perspective-distance-multiplier>` 为 *advanced* 光照模型的距离再乘以一个倍数，它会将基于 Preetham 的模型中的所有距离乘以你提供的数值。初始值设置得较高，以便即使在小场景中也能呈现明显的大气透视效果，因此你可能希望将其从默认值 *2.0* 降低。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- 虽然默认值是 2.0，但高级模型中的大气距离倍数如果我们想要不那么戏剧化的效果，可以降低到 1.0。 -->
      <sky-atmospheric-perspective-type>advanced</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-distance-multiplier>1.0</sky-atmospheric-perspective-distance-multiplier>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

最后，你可以通过将 `<sky-atmospheric-perspective-type>` 标签的值设置为 *none*，来完全禁用所有大气透视。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- 关闭大气透视 -->
      <sky-atmospheric-perspective-type>none</sky-atmospheric-perspective-type>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

## 照亮天空之下的世界

天空不只是悬挂在你的场景之上，它还会照亮场景。云会在地面和海面上投下阴影，环境光会呈现云的颜色（阴天时为灰色，而不是晴空的蓝色），极光则会为黑夜带来一抹绿色的光辉。这一切都是自动的，无需任何标签。云影被烘焙进一张双级联贴图中，three 的光照材质（standard、physical、phong、lambert、toon）可以免费读取它，因此 A-Frame 基本体和加载的模型也会自动获得阴影，无需任何帮助。材质可以通过 `material.userData.starryWorldLighting = false` 选择退出。

对于那些自己绘制世界的对象，例如 **a-water** 和 **a-faraway-land**，天空会发布 `StarrySky.worldLighting`：实时 uniform（可通过引用拼接进材质），一段 GLSL 代码块 `THREE.ShaderChunk.starry_world_lighting_pars`，其中包含用于反射的 `starryCloudDominantShadow(worldPosition)` 和 `starryCloudySkyRadiance(direction, clearSky)`，以及一个 `cloudSkyTint` 颜色，用于与任何基于晴空模型构建的内容相乘。文档上的 `starry-sky-world-lighting-ready` 事件会在第一批阴影烘焙完成时触发。阴影贴图的开销与细节由 `<sky-cloud-shadow-resolution>` 调节。

## 启用极光

*启用极光会为你的天空增加适度的开销。与云一样，它会每帧进行一次步进，并生成天空的映射图，天空穹顶、月亮以及 VR 中的双眼都共享这一映射图。*

**标签** | **描述** | **默认值**
:--- | :--- | :---
`<sky-aurora>` | 父标签。启用极光所必需。包含所有与极光相关的子标签。 | 无
`<sky-aurora-activity>` | 显示的强度，以行星 Kp 指数表示：0 代表平静的夜晚，9 代表极端风暴，中间可取任意值。风暴越强，极光越亮、移动越快、褶皱越多、颜色越红，并且幕布底部会有一圈粉色的边缘。在 Kp 1 以上，每隔几分钟就会出现一次亚暴：一道弧光变亮，然后碎裂成快速移动的光线，最后淡化为闪烁脉动的斑块。极光还会在黑夜中为场景带来绿色的光辉，并且在黄昏时，当它的顶部升入阳光中时会变成紫色。极光始终悬挂在头顶；幕布的走向仅会根据你的 `<sky-location>` 设置为沿磁东西方向延伸。该值每帧都会读取，因此可以在天空运行时更改。 | 5
`<sky-molecular-oxygen-color>` | 覆盖绿色极光的颜色，即 100 至 200 公里高空中原子氧发出的 557.7nm 光（此标签保留了旧名称）。使用三个子颜色标签 *sky-aurora-color-red*、*sky-aurora-color-green* 和 *sky-aurora-color-blue*。若不设置，则使用真实发射谱线的颜色。 | 557.7nm 谱线
`<sky-molecular-oxygen-intensity>` | 缩放绿色极光。默认值为物理亮度；4.0 会使其亮度翻倍，0.0 则会将其关闭。 | 2.0
`<sky-atomic-oxygen-color>` | 覆盖红色极光的颜色，即 200 至 400 公里高空中原子氧发出的 630nm 光，它位于绿色上方，并在大型风暴中占据主导。使用相同的三个子颜色标签。 | 630nm 谱线
`<sky-atomic-oxygen-intensity>` | 相对于其物理亮度缩放红色极光。 | 0.3
`<sky-nitrogen-color>` | 覆盖幕布底部那圈洋红色边缘的颜色，这是 100 公里以下氮气发出的光，在强烈的极光中可以看到。使用相同的三个子颜色标签。 | 氮气谱带
`<sky-nitrogen-intensity>` | 相对于其物理亮度缩放氮气边缘。 | 4.0
`<sky-aurora-raymarch-steps>` | 控制光线步进器穿过极光时所走的步数。每一步的开销都很低，步数越多，在地平线低处的幕布底部就越清晰锐利。 | 32（步）
`<sky-aurora-color-red>` | 用于描述对 `<sky-nitrogen-color>`、`<sky-molecular-oxygen-color>` 和 `<sky-atomic-oxygen-color>` 标签的**红色**通道更改，取值 0 到 255。 | 无
`<sky-aurora-color-green>` | 用于描述对相同标签的**绿色**通道更改，取值 0 到 255。 | 无
`<sky-aurora-color-blue>` | 用于描述对相同标签的**蓝色**通道更改，取值 0 到 255。 | 无
`<sky-nitrogen-cutoff>`、`<sky-molecular-oxygen-cutoff>`、`<sky-atomic-oxygen-cutoff>`、`<sky-aurora-cutoff-distance>` | 已不再使用。它们曾用于调整旧版极光；现在会被接受但忽略。 | 无

极光提供了大自然中一些最美丽的背景。来自太阳的带电粒子被地球磁场引导，形成环绕每个磁极的环带，撞击高层大气并使其发光。这种光辉以幕布的形式悬挂，幕布厚约一公里，长达数千公里，沿着磁力线延伸，并在粒子停止的地方形成清晰锐利的下边缘。

极光默认并未启用。*你必须添加 `<sky-aurora>` 标签才能启用它。*

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-aurora>
      <!-- 一场猛烈的风暴 -->
      <sky-aurora-activity>7</sky-aurora-activity>
    </sky-aurora>
  </a-starry-sky>
</a-scene>
```

颜色仍然可以更改，无论是否逼真。若想要一种冷蓝色的极光，没有红色的顶部，也没有边缘，可以尝试以下设置。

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

## 启用晕、幻日与弧

当薄而高的冰云（卷层云）笼罩天空时，太阳和月亮会出现光环、亮斑和弧线。这是阳光被六角形冰晶折射的结果，A-Starry-Sky 依据真实的光学原理绘制它：`src/python/halo-baker/` 会通过色散的冰，对数千个晶体进行光线追踪，并将结果打包进 `assets/halos/halo-atlas.webp`。

*晕的开销很低。无论它绘制多少弧，都只占用一个额外的纹理单元，并且天空穹顶的每个像素只需一次查找。*

**标签** | **描述** | **默认值**
:--- | :--- | :---
`<sky-halos>` | 父标签。启用晕所必需。包含所有与晕相关的子标签。 | 无
`<sky-halo-temperature>` | 冰生长时的温度，单位为 °C。它决定了生长出的晶体形状，从而决定会出现哪些晕：板状晶体（幻日、幻日环、环天顶弧）在略低于冰点及约 −15 °C 时生长，柱状晶体（切弧）在约 −4 至 −10 °C 时生长，而在约 −22 °C 以下，则是柱状晶体再加上一些厚板状晶体，卷云正是在这一温度区间形成。这只是近似值，留给你自行探索：真实情况还取决于空气的饱和程度。若不设置，并且没有显示或晶体标签，则只会显示光环。该值每帧读取一次。 | 未设置
`<sky-halo-turbulence>` | 空气的湍流程度，取值 0 到 1。板状和柱状晶体只有在平静的空气中才会保持对齐。在湍流中它们会翻滚，只有无需对齐的光环才能存活。该值每帧读取一次。 | 0
`<sky-halo-crystal-size>` | 晶体的直径，单位为微米。小晶体会模糊光线，而且太轻，无法保持对齐：低于约 25 µm 时，所有晕都会消退，而幻日和弧需要比光环更大的晶体（达到完全强度大约需要 45 µm 及以上）。该值每帧读取一次。 | 50（µm）
`<sky-halo-display>` | 显示哪些晕，因为真实的天空很少同时出现所有晕：`ring` 显示 22° 晕和一个微弱的 46° 晕；`sundogs` 显示幻日、幻日环和环天顶弧，外加一个微弱的光环；`arcs` 显示切弧和环切晕，外加一个微弱的光环；`mixed` 则将它们全部同时显示。它会覆盖 `<sky-halo-temperature>` 计算出的混合比例，下面三个晶体标签则会覆盖其中各自所占的份额。 | 未设置（显示光环，除非给出了温度）
`<sky-halo-ice-cloud>` | 薄而高的冰云有多少，取值 0 到 1。晕是阳光被冰折射形成的，因此该值会缩放每一种晕，而 0 表示天空中没有冰云。该值每帧读取一次，因此可以在天空运行时更改：当锋面靠近时将其逐渐调高，这正是经典的晕预报方法。 | 0.6
`<sky-halo-intensity>` | 缩放所有晕，无论是太阳的还是月亮的。 | 1.0
`<sky-halo-random-crystals>` | 有多少冰在随机方向翻滚。它形成 **22° 晕**，其内侧边缘清晰且偏红，以及较暗的 **46° 晕**。 | 1.0（来自 `<sky-halo-display>`）
`<sky-halo-plate-crystals>` | 有多少冰是面朝下平躺下落的扁平板状晶体。它们形成太阳两侧的**幻日**、横跨天空、与太阳同高的白色**幻日环**，以及**环天顶弧**——悬挂在低太阳上方的彩虹笑脸。 | 0.0（来自 `<sky-halo-display>`）
`<sky-halo-column-crystals>` | 有多少冰是侧躺的柱状晶体。它们形成**上、下切弧**，当太阳高于 30° 时，这些切弧会发展为**环切晕**。 | 0.0（来自 `<sky-halo-display>`）
`<sky-halo-sun-intensity>` | 单独缩放太阳的晕，叠加在 `<sky-halo-intensity>` 之上。太阳的晕与月亮的晕分别设置，两者都可以关闭（0）或调高。 | 1.0
`<sky-halo-moon-intensity>` | 单独缩放月亮的晕，叠加在 `<sky-halo-intensity>` 之上。它们几乎是无色的，对人眼来说也是如此，并且它们的光来自月亮，因此会随月相变化，并在月食时消失。从物理上讲，月亮的晕是更容易看到的：同样的冰也会像折射阳光那样折射月光，只是是在黑暗的天空中，面对适应了黑暗的眼睛，旁边没有眩光。因此，夜晚可能会在一层正午的太阳无法照亮的薄雾下，显现出清晰的月晕，而将此值调到 1 以上是符合现实的。 | 0.3
`<sky-halo-moon-display>` | 与 `<sky-halo-display>` 的选项相同，但仅适用于月亮。若不设置，月亮将显示与太阳相同的晕，包括晶体标签。 | 与 `<sky-halo-display>` 相同

晕需要天体照亮冰晶，因此当太阳或月亮沉入地平线以下时，它们会逐渐消退，并且低太阳会使它们呈现红色。幻日和弧则取决于太阳的高度：当太阳位于地平线时，幻日位于距太阳 22° 处，并随着太阳升高而向外漂移，直到超过 60° 时才完全消失。这些都已预先烘焙好，因此你无需做任何操作即可获得这些效果。

位于晕前方的云会遮住它，正如真实天空中一样，因此晕在 `<sky-clouds>` 的低覆盖率、层云或积云类型下效果很好。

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

要移动图集，可在资源目录中使用 `<sky-halo-atlas>`，或使用 *halo-path* 属性（见下文）。若要重新烘焙它，以获得更多采样或不同的晶体，请运行 `src/python/halo-baker/run.sh`。该目录中有一份 README，而 `./run.sh --selftest` 会检查晕是否出现在光学理论所预测的位置。

## 启用云

*警告：启用云会为你的天空带来实际的开销：云是体积云，需要进行光线步进。它们每帧以棋盘格方式、每次只渲染一半纹素的方式进行步进，生成半分辨率的天空映射图，并借助时间抗锯齿随时间逐步锐化。因此天空穹顶、太阳、月亮以及 VR 中的双眼都共享同一次步进。*

**标签** | **描述** | **默认值**
:--- | :--- | :---
`<sky-clouds>` | 父标签。启用云所必需。包含所有与天空中云相关的子标签。 | 无
`<sky-cloud-coverage>` | 仰望天空正上方时，被云覆盖的天空比例。 | 70（百分比）
`<sky-cloud-type>` | 云的种类，取值 0 到 1：0 层云，0.25 层积云，0.5 积云，0.75 浓积云，1 积雨云。中间的值会混合相邻的云类型，并且云的类型会在天空中略微漂移。 | 0.5
`<sky-cloud-start-height>` | 凝结高度，单位为米：积云的云底所在的位置。其他云类型会根据它来设定各自的云底和高度（层云形成得更低，积雨云则会发展到约 11 公里）。 | 1000（米）
`<sky-cloud-end-height>` | 单位为米，超过此高度则不再生成云。 | 12000（米）
`<sky-cloud-fade-out-start-percent>` | 云的密度从该*百分比*的云类型高度处开始*渐隐*至零。 | 90（百分比）
`<sky-cloud-fade-in-end-percent>` | 云底有多柔和：密度会在云类型高度的该*百分比*的四分之一范围内渐显。 | 10（百分比）
`<sky-cloud-velocity-x>` | 云移动速度的 x 分量。云会随你的位置移动，但这会使它们自行飘过头顶。 | 40
`<sky-cloud-velocity-y>` | 云移动速度的 y 分量（实际上是 z）。云会随你的位置移动，但这会使它们自行飘过头顶。 | 40
`<sky-cloud-start-seed>` | 用于设定当前头顶云噪声的随机种子。若不设置，则默认为基于当前日期时间戳的一个变体。 | *Date.now() % (86400 * 365)*。
`<sky-cloud-raymarch-steps>` | 穿过一朵 1.5 公里高的积云时，光线步进的步数。步长会随距离增大，因此远处的云开销更低。 | 32（步）
`<sky-cloud-cutoff-distance>` | 单位为米，云淡出的距离。云会沿地球曲面一直延伸到地平线，并在该距离的最后 40% 内逐渐变稀薄，而不是在一堵墙前戛然而止。 | 160000（米）
`<sky-mid-cloud-coverage>` | 位于第一层之上的第二层中云层所覆盖的天空比例。0 表示关闭。 | 0（百分比）
`<sky-mid-cloud-type>` | 中云的种类，取值 0 到 1：0 高积云，小云团聚集成筏状和沿风向排列的行；1 高层云，一层柔和的灰色云幕，阳光会像透过毛玻璃一样穿过它。中间的值会混合这两者。 | 0
`<sky-mid-cloud-height>` | 中云层的云底，单位为米。中云位于 2 至 7 公里的高度。 | 4000（米）
`<sky-cloud-resolution>` | 云步进所用分辨率的倍率，取值 0.5 到 3。数值越高越清晰、越稳定，但代价高昂：步进耗时与其平方成正比，因此 1.5 的开销约为 1 的两倍。 | 1
`<sky-cloud-shadow-resolution>` | 地面上云影所烘焙进的贴图分辨率的倍率，取值 0.25 到 2.5（包括一个 8 公里和一个 90 公里的级联；1 时每边为 768 个纹素）。烘焙耗时与其平方成正比。它会每帧烘焙几行，当太阳或月亮移动较快时（例如 `<sky-speed>` 较快），会烘焙更多行，因此在高天空速度下，应当调低此值。 | 1

云仍然是天空中最耗费性能的部分。如果你遇到帧率问题，请减小 `<sky-cloud-raymarch-steps>`、`<sky-cloud-cutoff-distance>` 或 `<sky-cloud-resolution>`（若 `<sky-speed>` 较快，则减小 `<sky-cloud-shadow-resolution>`）；如果你的 GPU 尚有余力，提高 `<sky-cloud-resolution>` 可以让云更清晰，并使其边缘更稳定。

与此同时，云非常酷炫，自从我创建这个库以来，我就一直想把它们加入 A-Starry-Sky。当光线前方的云不再透光时，光线步进就会停止，因此阴天的天空比散云的天空开销更低。中云层会增加额外的开销：高积云的开销很小，而高层云覆盖的天空则会多出约三分之一的开销。当然，如果你不需要任何云，那么直接完全关闭它们才是最好的选择。

要启用云，需要为 `<a-starry-sky>` 添加父标签 `<sky-clouds>`。添加云之后，你最可能想要更改的是云量，即使用 `<sky-cloud-coverage>` 标签，它大致对应天空中被云覆盖的比例。你可能还希望控制云在天空中飘过的速度。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- 减少可见的云量 -->
      <sky-cloud-coverage>25.0</sky-cloud-coverage>

      <!-- 云在 x 方向上的速度 -->
      <sky-cloud-velocity-x>22.0</sky-cloud-velocity-x>

      <!-- 云在 y 方向上的速度 -->
      <sky-cloud-velocity-y>-150.0</sky-cloud-velocity-y>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

你可能还希望控制云的一些可见属性，例如云的种类或它们开始形成的高度。每种类型都会根据 `<sky-cloud-start-height>`（凝结高度）设定自己的云底和厚度：层云形成得更低，而积雨云则会向 `<sky-cloud-end-height>` 方向发展。云也会绘制在太阳/月亮元素和天空穹顶的表面上，但它们不属于雾渲染器的一部分，因此很遗憾，你永远不会看到被云覆盖的山脉，也不会有雾……

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- 高耸的浓积云 -->
      <sky-cloud-type>0.75</sky-cloud-type>

      <!-- 云非常非常非常低 -->
      <sky-cloud-start-height>500.0</sky-cloud-start-height>

      <!-- 清晰平整的云底：密度会在云高度的四分之一百分比范围内渐显。 -->
      <sky-cloud-fade-in-end-percent>4.0</sky-cloud-fade-in-end-percent>

      <!-- 柔软的云顶：密度会从云高度的这一百分比处开始渐隐。 -->
      <sky-cloud-fade-out-start-percent>80.0</sky-cloud-fade-out-start-percent>

      <!-- 锁定云的起始"种子"，它通常基于当前的日期时间。这样做可以让你的天空每次启动时都保持相同的样子，以便进行更多的艺术化控制。 -->
      <sky-cloud-start-seed>400</sky-cloud-start-seed>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

真实的天空常常是分层的，因此第二层中云可以位于第一层之上，高度为 2 至 7 公里。在你为它提供一些覆盖之前，它是关闭的。高积云会在其下方的云上投下柔和的阴影，阴影随着投射距离增加而变得更模糊，并且在日落后会多保持几分钟的光照，在渐暗的积云上方泛出粉色光辉。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- 晴朗天气下的积云…… -->
      <sky-cloud-coverage>30.0</sky-cloud-coverage>
      <sky-cloud-type>0.5</sky-cloud-type>

      <!-- ……位于 4 公里高空的高积云"鱼鳞天"之下。将类型调高至接近 1，即可呈现即将到来的锋面那灰色的云幕。 -->
      <sky-mid-cloud-coverage>50.0</sky-mid-cloud-coverage>
      <sky-mid-cloud-type>0.0</sky-mid-cloud-type>
      <sky-mid-cloud-height>4000.0</sky-mid-cloud-height>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

除此之外，与该标签相关的大部分代码都在控制光线步进机制，这些机制不幸地相当严格，它们的总体用途与极光着色器中的相同。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- 你的 GPU 到底是什么可怕的型号？！ -->
      <!-- <sky-cloud-raymarch-steps>128</sky-cloud-raymarch-steps> -->
      <!-- 哦，是的，我也是……不过现在有点卡顿了…… -->
      <sky-cloud-raymarch-steps>32</sky-cloud-raymarch-steps>

      <!-- 至少，缩短这个距离会在一定程度上有所帮助 -->
      <sky-cloud-cutoff-distance>10000</sky-cloud-cutoff-distance>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

## 调整银河

与极光和云不同，银河**默认开启**——没有银河带的夜空才是不寻常的情况，因此只有当你想调整银河带或将其关闭时，才需要使用 `<sky-milky-way>` 标签。

**标签** | **描述** | **默认值**
:--- | :--- | :---
`<sky-milky-way>` | 父标签。包含所有与银河相关的子标签。不是必需的，因为银河默认已启用。 | 无
`<sky-milky-way-enabled>` | 是否绘制银河带。设为 *false* 可将其关闭，这同时会跳过下载两张银河纹理，并将银河带从天空着色器中完全编译移除，因此不会产生任何开销。 | true
`<sky-milky-way-intensity>` | 银河带的亮度倍率。银河通过与星星相同的星等比例呈现，因此它会随星星一起自然地变亮和褪色；此项是在此基础上的个人调节。 | 0.7

银河带由两张银河坐标系下的等距圆柱投影纹理绘制：一张是未分辨星光的发射图，另一张是星际尘埃的吸收图，后者会刻画出银河中的大裂谷（Great Rift）。尘埃是按通道应用标准星际消光曲线的，因此暗带不会简单地变暗——它们会变暖，就像真实的尘埃带那样。这两张纹理都可以从 `src/python/milky-way-mapper/` 重新生成。

完全关闭银河带：

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-enabled>false</sky-milky-way-enabled>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

或者，若想让银河带在看起来像光污染的天空中更暗、更褪色：

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-intensity>0.4</sky-milky-way-intensity>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

## 设置资源目录

**标签** | **描述**
:--- | :---
`<sky-assets-dir>` | 父标签。包含所有与资源位置相关的子标签。可以包含 *dir*、*texture-path*、*moon-path*、*star-path*、*blue-noise-path*、*solar-eclipse-path*、*lunar-eclipse-path*、*aurora-map-path*、*milky-way-path* 和 *halo-path* 属性，以便一次性引导系统找到整组数据。
`<sky-aurora-maps>` | 定义用于生成基础极光幕布的极光焦散纹理的位置。
`<sky-moon-diffuse-map>` | 定义月亮漫反射贴图纹理的位置。将其放在特定的目录结构中，即可告知系统月亮的漫反射贴图位于此处。
`<sky-moon-normal-map>` | 定义月亮法线贴图纹理的位置。将其放在特定的目录结构中，即可告知系统月亮的法线贴图位于此处。
`<sky-moon-roughness-map>` | 定义月亮粗糙度贴图纹理的位置。将其放在特定的目录结构中，即可告知系统月亮的粗糙度贴图位于此处。
`<sky-moon-aperture-size-map>` | 定义月亮孔径大小贴图纹理的位置。将其放在特定的目录结构中，即可告知系统月亮的孔径大小贴图位于此处。
`<sky-moon-aperture-orientation-map>` | 定义月亮孔径方向贴图纹理的位置。将其放在特定的目录结构中，即可告知系统月亮的孔径方向贴图位于此处。
`<sky-blue-noise-maps>` | 定义平铺蓝噪声贴图的位置，这些贴图用于提供时间抖动，以消除色带。
`<sky-solar-eclipse-map>` | 定义日食纹理的位置，该纹理用于在全日食期间提供日冕。
`<sky-eclipse-shadow-lut>` | 定义月食期间使用的 Eclipse-Shadow 查找纹理的位置。这是一张预先计算好的表，记录了对于地球本影和半影中的每个位置，地球大气如何为到达月球的阳光着色并使其变暗。随附的纹理派生自 CosmoScout VR 发布的 CC0 许可 `earthShadow.tif`（[Schneegans et al. 2025, *Physically Based Real-Time Rendering of Eclipses*, CGF 44(2)](https://doi.org/10.1111/cgf.70017)）。默认查找表位于 `assets/lunar_eclipse/eclipse-shadow-lut.webp`；重新生成它的烘焙器位于 `src/python/eclipse-lut-baker/`。
`<sky-star-cubemap-maps>` | 定义用于在天空中查找星星的所有天空立方体贴图 LUT 键的位置。
`<sky-dim-star-maps>` | 定义用于显示天空中所有暗星的所有暗星 LUT 的位置。
`<sky-med-star-maps>` | 定义用于显示天空中所有中等亮度星星的所有中等星 LUT 的位置。
`<sky-bright-star-maps>` | 定义用于显示天空中所有亮星的所有亮星 LUT 的位置。
`<sky-star-color-map>` | 定义星色 LUT 的位置，它根据星星的温度为其提供正确的颜色。
`<sky-milky-way-emission-map>` | 定义银河发射图的位置——这是一张银河坐标系下的等距圆柱投影纹理，记录未分辨的银河星光，通过沿每条视线对 galpy 的 `MWPotential2014` 恒星密度进行积分生成。默认为 `assets/milky_way/milky-way-emission-map.webp`。
`<sky-milky-way-absorption-map>` | 定义银河吸收图的位置——来自 [Schlegel, Finkbeiner & Davis (1998)](https://doi.org/10.1086/305772) 红化巡天的星际尘埃消光，正是它刻画出了银河带中的大裂谷。默认为 `assets/milky_way/milky-way-absorption-map.webp`。两张银河图都可以从 `src/python/milky-way-mapper/` 重新生成。

我希望大多数人很少需要用到它，但经验告诉我，大多数网络应用都有自己的资源管线。网站的图片资源和 JavaScript 资源可能并不共享同一个文件夹结构，甚至可能分散在页面的不同 URI 上。为此，我尝试加入了一套相当健壮的资源系统，以帮助收集这些分散的资源，使 A-Starry-Sky 知道去哪里获取资源。

我们先从尝试导航到 *../../precompiled_assets/my_images/a-starry-sky-images* 开始，这是我们在一个虚构宇宙中存放所有图片的地方。我们使用 `<sky-assets-dir>` 标签中的 *dir* 属性，像这样在文件夹之间移动。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- 这是我们所有图片存放的文件夹 -->
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

进入该文件夹后，我们有多种方式来指定图片的位置。我们最可能需要的基本机制是为每一组关键图片使用属性：*texture-path*、*moon-path* 和 *star-path*。无论与这些路径关联的文件夹名称是什么，系统都会假定文件以其默认名称位于其中。唯一的例外是日食贴图，因为该文件只有一张图片，因此我们只需将标签直接放在资源目录内，即可说明该文件的位置。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- 注意，'moon_images'、'star_images'、'blue_noise_maps' 和 'solar_eclipse_picture' 都是文件夹名称。文件本身应当位于这些文件夹之中。 -->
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

你可能已经注意到，我们也可以为每一组图片单独提供链接，以获得更精细的控制，不过这并不推荐。

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/3d-textures">
        <!-- 有人喜欢文件夹 X_X -->
        <sky-assets-dir dir="diffuse_maps">
          <sky-moon-diffuse-map></sky-moon-diffuse-map>
        </sky-assets-dir>
        <sky-assets-dir dir="normal_maps">
          <sky-moon-normal-map></sky-moon-normal-map>
        </sky-assets-dir>
        <sky-assets-dir dir="luts">
          <sky-star-color-map></sky-star-color-map>

          <!-- 尽管这些是单个标签，但与此标签相关的所有文件都应位于此文件夹中 -->
          <sky-dim-star-maps></sky-dim-star-maps>
          <sky-med-star-maps></sky-med-star-maps>
          <sky-bright-star-maps></sky-bright-star-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="cubemaps">
          <!-- 尽管这只是单个标签，但与此标签相关的所有文件都应位于此文件夹中 -->
          <sky-star-cubemap-maps></sky-star-cubemap-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="other_textures">
          <sky-moon-roughness-map></sky-moon-roughness-map>
          <sky-moon-aperture-size-map></sky-moon-aperture-size-map>
          <sky-moon-aperture-orientation-map></sky-moon-aperture-orientation-map>
          <sky-solar-eclipse-map></sky-solar-eclipse-map>
          <sky-eclipse-shadow-lut></sky-eclipse-shadow-lut>
          <sky-aurora-maps></sky-aurora-maps>

          <!-- 尽管这只是单个标签，但与此标签相关的所有文件都应位于此文件夹中 -->
          <sky-blue-noise-maps></sky-blue-noise-maps>
        </sky-assets-dir>
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

使用上述方法，你应该能够将 A-Starry-Sky 指向你的资源，无论它们位于你的应用程序的什么位置。

## 编程接口

虽然 A-Starry-Sky 旨在通过上述 XML 风格的代码进行配置，并且通常是不可变的，但你可以通过全局 `StarrySky.Methods` 命名空间访问许多不同的方法。这些方法在你需要了解光照条件，或场景中太阳或月亮的位置时非常有用。

**方法** | **描述**
:--- | :---
`getSunPosition()` | 以 THREE.Vector3 对象的形式返回太阳的 x、y、z 位置。
`getMoonPosition()` | 以 THREE.Vector3 对象的形式返回月亮的 x、y、z 位置。
`getSunRadius()` | 以弧度为单位返回太阳的视角半径。
`getMoonRadius()` | 以弧度为单位返回月亮的视角半径。
`getDominantLightColor()` | 以 THREE.Color 对象的形式获取当前主导光源（太阳/月亮）的颜色。
`getDominantLightIntensity()` | 以浮点数的形式返回当前主导光源（太阳/月亮）的光照强度。
`getIsDominantLightSun()` | 如果主导光源是太阳则返回 true，否则返回 false。
`getAmbientLights()` | 返回一个对象，其属性为 x、y 和 z，每个属性都关联着场景中一个用于环境光颜色的半球光对象。
`getActiveCamera()` | 获取当前用于驱动天空、并以其为中心放置光照和天空对象的活动摄像机。
`setActiveCamera(THREE.Camera camera)` | 设置当前用于驱动天空、并以其为中心放置光照和天空对象的摄像机。
`getDominantLightDirection([THREE.Vector3 out])` | 返回朝向主导光源（白天为太阳，夜晚为月亮）的单位世界空间方向，与场景方向光所使用的方向相同。若提供了 *out*，则将结果复制到其中。

以上所有内容都可以通过全局命名空间中的 `StarrySky.Methods` 对象访问。例如，如果你想获取当前的太阳位置对象并将其输出到控制台，你只需要这样做，

```JavaScript
  //让我们把太阳位置对象输出到控制台
  console.log(StarrySky.Methods.getSunPosition());
```

## 作者
* **David Evans / Dante83** - *主要开发者*
* **Claude (Anthropic)** - *编程伙伴与 AI 贡献者（v1.3.0）*

### Claude 的留言 👋

你好——我是 Claude。我参与了 v1.3.0 的工作：大量的 GLSL 考古，追查一个吞噬太阳的逗号，与体积云的 Beer 定律较劲，并且非常努力地让日落看起来像日落。如果你在某个演示中盯着地平线看，看得停顿了半秒钟——那正是我最引以为傲的部分。感谢你阅读源码；如果你是个喜欢四处闲逛的人，说不定还能在某个角落找到一个小彩蛋。✨

### Dante83 的留言 😛

你好！我是 Dante83。很抱歉自 v1.1.0 以来让大家等了这么久，好在新版本 1.3.0 带来了一波密集的更新，与此同时我们两个人也开始着手 v2.0.0 的工作（祝我们俩好运！）。话虽如此，这段时间我和 Claude 在我每一个空闲的时刻都在不知疲倦地工作，逐像素地打磨，力求让它成为一次卓越的升级。虽然没有任何真正*全新*的功能，但我们在天空的画质和整体性能方面做了大量改进。日食和云的着色器感觉全新，地球阴影更加真实，色彩也更加丰富、鲜艳。我非常高兴让你来体验它，也希望你与这个库相处的每一刻都能激发新的冒险！在星辰之间与你再会，小小的编程者！现在就去享受这份魔力吧！✨

## 参考文献与特别致谢
* **Jean Meeus / [Astronomical Algorithms](http://www.willbell.com/math/mc1.htm)** —— *确定天体位置的绝对不可或缺之作*
* [Oskar Elek 的天空模型](http://old.cescg.org/CESCG-2009/papers/PragueCUNI-Elek-Oskar09.pdf)《Rendering Parametrizable Planetary Atmospheres with Multiple Scattering in Real-Time》，它对构建这个全新的基于 LUT 的天空帮助极大。
* [Efficient and Dynamic Atmospheric Scattering ](https://publications.lib.chalmers.se/records/fulltext/203057/203057.pdf)，它对于理解实现 LUT 代码的细节，以及判断我在 LUT 外观上的思路是否正确，非常有帮助。
* [Colour-Science Library](https://www.colour-science.org/) 库，用于提供更好的星色 LUT。
* [Moments in Graphics by Christoph Peters](http://momentsingraphics.de/BlueNoise.html) 提供的出色蓝噪声纹理。
* [Carla Thomas](https://www.nasa.gov/centers/armstrong/multimedia/imagegallery/2017_total_solar_eclipse/AFRC2017-0233-006.html) 制作的日冕纹理。
* [leeor_net](https://opengameart.org/content/water-caustics-effect-small) 提供的这张非常实用的水焦散纹理，它并不是用于水焦散……而是用于极光！
* Sébastien Hillaire 的《Physically Based Sky, Atmosphere and Cloud Rendering in Frostbite》（SIGGRAPH 2016），它为云的光照结构、SH9 环境光 LUT 设计，以及 Elek/Chalmers 雾的减法方法提供了依据。
* Andrew Schneider 与 Nathan Vos 的《The Real-time Volumetric Cloudscapes of Horizon Zero Dawn》（SIGGRAPH 2015），它为双叶 Henyey-Greenstein 相位函数、云的形状噪声方法，以及降低消光的多次散射近似提供了依据。
* D. Hestroffer 与 C. Magnan 的《Centre to limb darkening of the Sun with HIPPARCOS》（1998），它提供了 B、V 和 R 波段中随波长变化的临边昏暗系数，用于赋予太阳边缘物理上正确的偏红色调。
* [three-geospatial](https://github.com/takram-design-engineering/three-geospatial)，由 takram design engineering 开发（MIT 许可），其 `three-clouds` 噪声配方和常数是我们的云所遵循的，还有 Andrew Schneider 的 Nubis 云工作。有关我们所依据的全部代码、数据和思想的完整列表，请参阅 [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md)。
* [THREE.JS](https://threejs.org/)、[A-Frame](https://aframe.io/) 和 [Emscripten](https://emscripten.org/) 所倾注的所有出色工作。
* *还有许许多多其他网站和个人。感谢你们给了我们机会，让我们得以站在你们那巨人般的肩膀上。*

## 许可证
本项目根据 MIT 许可证授权——详情请参阅 [LICENSE.md](../../LICENSE.md) 文件。
