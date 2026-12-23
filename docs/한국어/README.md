[🇬🇧 English](../../README.md) · [🌍 한국어 ▾](../README.md)

# A-Starry-Sky

A-Starry-Sky는 [A-Frame Web Framework](https://aframe.io/)용 하늘 돔입니다. 여러분의 작품에 아름다운 낮-밤 주기를 만들 수 있도록, 간단하게 끼워 넣어 쓸 수 있는 컴포넌트를 제공하는 것이 목표입니다.

> **경고: 고성능 GPU가 필요합니다 — 모바일 휴대폰에서는 열지 마세요.**

**GPU 요구 사항:** 브라우저가 최소 32개의 텍스처 유닛(`MAX_TEXTURE_IMAGE_UNITS`)을 보고해야 합니다. WebGL2는 16개만 보장하며, 16개 유닛 기기에서는 장면의 일부가 그려지지 않습니다. 자신의 기기는 [webglreport.com](https://webglreport.com/?v=2)에서 "Max Texture Image Units" 항목을 보고 확인할 수 있습니다.

**[라이브 데모](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=today)** — 사막 위에 펼쳐지는 오늘 날짜의 실시간 하늘.

| 예제 | 설명 |
|:---|:---|
| [일식](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=eclipse) | 코로나를 동반한 개기 일식 |
| [월식](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=lunar-eclipse) | 달 위에 드리운 지구의 그림자 |
| [크리스마스 스타 (1226 AD)](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=christmas-star) | 목성과 토성의 대접근 |
| [화성](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars) | 맞춤형 화성 대기 |
| [맞춤 대기](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mie-rayleigh) | 서로 다른 Mie/Rayleigh 산란 값 |
| [고고도](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude) | 20km 상공에서 본 하늘 |
| [오로라 보레알리스](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora) | ⚠️ GPU 부하가 큼 |
| [옅은 구름](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-light) | ⚠️ GPU 부하가 큼 |
| [중간 구름](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-medium) | ⚠️ GPU 부하가 큼 |
| [짙은 구름](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-heavy) | ⚠️ GPU 부하가 큼 |
| [Layered Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=layered-clouds) | 중층 고적운 아래의 적운 · ⚠️ GPU 부하가 큼 |
| [Mackerel Sky](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mackerel-sky) | 늦은 오후 빛 속의 물결무늬 고적운 · ⚠️ GPU 부하가 큼 |
| [Overcast](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=overcast) | 두꺼운 고층운 아래의 낮은 층운 · ⚠️ GPU 부하가 큼 |
| [Building Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=storm) | 폭풍으로 솟아오르는 구름 · ⚠️ GPU 부하가 큼 |
| [Sunset Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sunset-clouds) | 지는 해가 두 겹의 구름을 아래에서 비춤 · ⚠️ GPU 부하가 큼 |
| [Sundogs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sundogs) | 낮게 뜬 아침 해 주위의 환일과 환일환 |
| [22° Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-22) | 태양을 두른 전형적인 22° 무리 |
| [Tangent Arcs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-arcs) | 상단 접호와 외접 무리 |
| [Full Halo Display](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-mixed) | 무리, 환일, 호가 한꺼번에 |
| [Moon Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=moon-halo) | 달을 두른 22° 달무리 |
| [Milky Way](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=milky-way) | 은하수가 머리 위에 뜬 그믐밤 |
| [Great Aurora Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora-storm) | 알래스카 페어뱅크스 상공의 Kp 9 지자기 폭풍 · ⚠️ GPU 부하가 큼 |

> **함께 쓸 때 더 좋습니다:** A-Starry-Sky 1.3.0은 **a-water** 및 **a-faraway-land**와 함께 출시되었으며, 일부 기능은 이 둘을 위해 만들어졌습니다. 세 가지가 모두 페이지에 있을 때, 이들의 그림자, 반사, 그리고 하늘의 빛은 하늘 상태를 읽어 들입니다. 하늘의 모든 기능은 단독으로도 동작하지만, **지면과 바다에 드리우는 구름 그림자, 구름 반사, 구름 색이 입혀진 하늘빛, 그리고 하늘의 월드 조명**([하늘 아래 세계의 조명](#하늘-아래-세계의-조명) 참조)은 주로 지형과 물이 이 두 라이브러리에서 올 때 빛을 발합니다. 일반 three.js 조명 재질과 A-Frame 기본 도형도 구름 그림자는 받지만, 구름 반사까지 읽는 것은 a-water와 a-faraway-land뿐입니다.

## 사전 요구 사항

이 라이브러리는 [A-Frame Web Framework](https://aframe.io/) 1.8.0 이상용으로 만들어졌습니다. 또한 Web XR을 지원하는 웹 브라우저가 필요합니다.

`https://aframe.io/releases/1.8.0/aframe.min.js`

## 설치

*a-starry-sky.v1.3.1.min.js* 파일과 *assets* 및 *wasm* 폴더를 프로젝트에 복사하세요. 다음 스크립트를 HTML에 추가하세요 — `starry-sky-web-worker.js`는 여기에 **포함되지 않는다**는 점에 유의하세요. 대신 `<a-starry-sky>` 태그에서 직접 참조합니다.

소스에서 직접 빌드하는 경우: 버전은 `src/python/version.txt`에 있습니다(내용은 `1.3.0`뿐입니다). 이 파일을 수정한 뒤 `python3 src/python/make-combined.py`를 실행하세요. 그러면 버전이 붙은 `.js`/`.min.js`가 생성되고, 고정 이름의 `.master.js`/`.master.min.js` 사본을 덮어쓰며, `dist/`에서 이전 버전의 파일을 삭제합니다.

```html
<script src="https://aframe.io/releases/1.8.0/aframe.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/a-starry-sky.v1.3.1.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/wasm/interpolation-engine.js"></script>
```

이 참조들을 설정했다면, A-Frame의 `<a-scene>` 태그 안에 `<a-starry-sky>` 컴포넌트를 추가하고 다음과 같이 하늘 상태 웹 워커 URL을 지정하세요.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js"></a-starry-sky>
</a-scene>
```

이 기본 코드만으로도 캘리포니아 샌프란시스코의 위도와 경도에서 실시간으로 움직이는 하늘을 볼 수 있습니다. 하지만 이보다 훨씬 많은 것을 할 수 있습니다. A-Starry-Sky에는 하늘 상태를 맞춤 설정하기 위한 다양한 커스텀 HTML 태그가 준비되어 있습니다.

**참고: 이 하늘 상자는 변경 불가(immutable)입니다. 즉, 처음 설정한 값은 페이지에서 계속 고정됩니다. 안타깝게도 현재로서는 코드를 변경 가능하게 만드는 것이 너무 어렵습니다.**

## 위치 설정

**태그** | **설명** | **기본값**
:--- | :--- | :---
`<sky-location>` | 상위 태그. 하늘의 위도와 경도 자식 태그를 담습니다. | N/A
`<sky-latitude>` | 위치의 위도를 설정합니다. 적도 북쪽은 **양수**입니다. | 38
`<sky-longitude>` | 위치의 경도를 설정합니다. [본초 자오선](https://en.wikipedia.org/wiki/Prime_meridian)의 서쪽은 **음수**입니다. | -122

지구상의 어느 위도와 경도로도 하늘을 설정할 수 있습니다. 위치는 태양이나 달의 궤적을 바꿔 플레이어에게 계절감을 줄 때 유용합니다. 위도는 밤하늘에 어떤 별이 보일지도 결정합니다. 위도와 경도는 일식과 월식 같은 시간 의존적 현상에도 결정적입니다. 개기 일식을 체험하고 싶다면 특히 일식에서 이 점이 중요합니다. 그렇긴 해도, 위치를 정하는 것보다 설정하는 것이 더 쉽습니다. [Google Earth](https://earth.google.com/web/)나 다른 지도 서비스에서 원하는 위치를 찾아 아래처럼 각 태그에 값을 입력하기만 하면 됩니다.

뉴욕으로 가 봅시다!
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

좋아요, 그런데 호주 퍼스는요?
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

[본초 자오선](https://en.wikipedia.org/wiki/Prime_meridian)의 서쪽 경도는 음수로 표시한다는 점에 유의하세요(예: 뉴욕, 부에노스아이레스).

## 시간 설정

**태그** | **설명** | **기본값**
:--- | :--- | :---
`<sky-time>` | 상위 태그. 날짜 또는 시간과 관련된 모든 자식 태그를 담습니다. | N/A
`<sky-date>` | **YEAR-MONTH-DAY HOUR:MINUTE:SECOND** 형식의 현지 날짜-시간 문자열/*2021-03-21 13:45:51*. 시(hour) 값은 0-23 체계를 따릅니다. 0은 오전 12시이고 23은 오후 11시입니다. | 현재 날짜
`<sky-speed>` | 천문 계산을 빠르게 하거나 느리게 하는 데 쓰이는 시간 배율입니다. | 1.0
`<sky-utc-offset>` | 이 위치의 UTC 오프셋입니다. 음수 값은 [본초 자오선](https://en.wikipedia.org/wiki/Prime_meridian)의 서쪽을 뜻하며, 경도 값과는 부호가 반대입니다. **UTC 시간은 일광 절약 시간(DST)을 따르지 않습니다.** | `round(longitude / 15)`

`<sky-date>`는 선택한 위치의 **현지 시간**으로 설정하고, `<sky-utc-offset>`은 그 시간대에 맞춰 설정하세요. 예를 들어 뉴욕은 여름에 UTC-4, 겨울에 UTC-5입니다 — DST는 자동으로 적용되지 않습니다.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <!-- 이전 위치 설정 -->
    <sky-location>
      <sky-latitude>40.7</sky-latitude>
      <sky-longitude>-74.0</sky-longitude>
    </sky-location>

    <!-- 여기서 UTC 오프셋을 이렇게 설정할 수 있어요! -->
    <sky-time>
      <sky-utc-offset>-4</sky-utc-offset>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

여기서도 모든 시간 관련 자식 태그를 담는 상위 `<sky-time>` 태그를 다시 추가한다는 점에 주목하세요.

그렇다고 해서 꼭 로컬 기기의 시간에만 머물 필요는 없습니다. 조금 더 흥미로운 것, 예를 들어 시간 여행을 해 볼까요! 듣자 하니 [2024년 4월 8일 13:27(24시간제 기준 13:27), 텍사스 델리오](https://nationaleclipse.com/cities_total.html)에서 [흥미로운 일식](https://eclipse.gsfc.nasa.gov/SEgoogle/SEgoogle2001/SE2024Apr08Tgoogle.html)이 일어난다고 하네요. 가서 확인해 봅시다!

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

[크리스마스 스타](https://www.nasa.gov/feature/the-great-conjunction-of-jupiter-and-saturn)를 놓치셨나요? 아니, 아니요. 그 별 말고요. 서기 1226년의 별이요. 음, 타임머신이 있고 이제 A-Starry-Sky가 행성을 지원하니 참 다행이네요 :D.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <sky-date>1226-12-26 21:00:00</sky-date>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

이런 시간 여행도 재미있지만, *속도*를 바꾸는 것에도 관심이 있을지 모르겠습니다. 낮-밤 주기는 게임 세계에서 현실보다 빠르게 흐르는 경우가 많고, 특정 순간을 조명 목적으로 영구히 붙잡아 두고 싶을 수도 있습니다. 이를 하려면 `<sky-speed>` 태그를 추가하세요.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <!-- 이제 실제 하루마다 게임 속 하루가 여덟 개씩 지나갑니다. -->
      <sky-speed>8</sky-speed>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

물론 지속적인 세계에서 이렇게 한다면, HTML을 작성할 때 빨라진 시간의 흐름을 반드시 고려하세요. 하늘을 위한 동적 HTML을 설정하는 것은 어디까지나 여러분의 몫입니다.

## 대기 설정 변경

**태그** | **설명** | **기본값**
:--- | :--- | :---
`<sky-atmospheric-parameters>` | 상위 태그. 대기 설정과 관련된 모든 자식 태그를 담습니다. | N/A
`<sky-camera-height>` | 지구 위에서의 카메라 높이입니다. | 0.0km
`<sky-mie-directional-g>` | 대기 중의 큰 입자로 인해 태양 주변에 보이는 희끄무레한 후광인, Mie 산란에 의해 전방으로 얼마나 많은 빛이 산란되는지를 나타냅니다. Mie-directional G가 높을수록 대기가 더 먼지 낀 것처럼 보입니다. | 0.8
`<sky-sun-intensity>` | 대기 셰이더에서 태양의 세기입니다. | 1367.0
`<sky-moon-intensity>` | 대기 셰이더에서 달의 세기입니다. | 29.0
`<sky-mie-beta>` | Mie 산란에 대한 빛 산란의 색 의존성입니다. 주로 태양 근처의 '글로우'를 만듭니다. 산란은 모든 주파수에서 거의 균일합니다. | rgb(4.44E-3, 4.44E-3, 4.44E-3)
`<sky-rayleigh-beta>` | Rayleigh 산란에 대한 빛 산란의 색 의존성입니다. 주로 하늘의 푸른 산란을 만듭니다. 기본값에서는 파란색 채널의 산란이 가장 크다는 점에 유의하세요. | rgb(5.8e-3, 1.35e-2, 3.31e-2)
`<sky-ozone-beta>` | 오존층에 대한 빛 산란의 색 의존성입니다. 일몰 무렵의 짙은 파랑에 결정적입니다. | rgb(413.470734338, 413.470734338, 2.1112886E-13)
`<sky-atmosphere-height>` | 대기가 '끝나는' 차단 높이입니다. | 80.0 km
`<sky-radius-of-earth>` | 행성 또는 지구의 반지름입니다. | 6366.7 km
`<sky-rayleigh-scale-height>` | 지수적 감쇠를 가정한 Rayleigh 산란의 감쇠 스케일 높이입니다. Rayleigh 산란은 대기 가스에서 오므로 스케일 높이가 훨씬 큽니다. | 8.4
`<sky-mie-scale-height>` | 지수적 감쇠를 가정한 Mie 산란의 감쇠 스케일 높이입니다. Mie 산란은 더 큰 입자에서 오므로 더 빨리 감쇠하는 경향이 있어, 특성 높이 값이 더 작습니다. | 1.25
`<sky-ozone-percent-of-rayleigh>` | 현재 하늘에 있는 오존의 비율로, 일몰 때의 오존 반사량을 설정하는 데 쓰입니다. | 6E-7
`<sky-moon-angular-diameter>` | 하늘에 보이는 달의 각직경입니다.  | 3.15 degrees
`<sky-sun-angular-diameter>` | 하늘에 보이는 태양의 각직경입니다. | 3.38 degrees
`<sky-number-of-atmospheric-lut-ray-steps>` | 대기 LUT를 위해 빛을 모을 때, 광선 추적기가 하늘의 가장자리까지 가는 단계 수입니다. | 60 steps
`<sky-number-of-atmospheric-lut-gathering-steps>` | k차 산란을 위해 광선 위의 각 지점에서 취하는 각도 단계 수입니다. | 32 steps
`<sky-number-of-scattering-orders>` | 산란 LUT에 구워 넣을 고차(k차) 산란 패스 수입니다. 값이 높을수록 품질이 좋아지지만 LUT 굽기 시간이 늘어납니다. | 4
`<sky-parameters-color-red>` | `<sky-rayleigh-beta>`, `<sky-mie-beta>`, `<sky-ozone-beta>` 태그에서 쓰이는 빨간색 성분입니다. | N/A
`<sky-parameters-color-green>` | `<sky-rayleigh-beta>`, `<sky-mie-beta>`, `<sky-ozone-beta>` 태그에서 쓰이는 초록색 성분입니다. | N/A
`<sky-parameters-color-blue>` | `<sky-rayleigh-beta>`, `<sky-mie-beta>`, `<sky-ozone-beta>` 태그에서 쓰이는 파란색 성분입니다. | N/A

대기 파라미터는 코드 베이스 전체에서 가장 광범위한 API 중 하나입니다. 숙련된 개발자는 이 값들로 맞춤형 하늘을 만들 수 있지만, 대부분의 사용자는 기본값을 그대로 쓰는 것이 좋습니다. 그래도 이 중 몇 가지 값은 특히 유용하며 이해하기도 비교적 쉽습니다.

가장 바꾸고 싶어질 가능성이 큰 요소 중 하나는 태양과 달의 크기입니다. 실제로 태양의 각직경은 0.53도, 달의 각직경은 0.50도입니다. 이 값들을 시뮬레이터에서 쓰면 실제에 더 가깝게 표현되지만, 특히 VR이 아닌 모니터 같은 기기에서는 대부분의 시뮬레이션에서 너무 작아 보이는 경향이 있습니다. 이 값들을 더 크게 또는 작게 바꾸려면 해당 태그의 값을 바꾸기만 하면 됩니다.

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

행성 위에서의 시작 높이도 바꾸고 싶을 수 있습니다. 이는 `<sky-camera-height>` 태그로 쉽게 설정할 수 있지만, 카메라를 위아래로 움직이면 하늘은 높이에 맞춰 동적으로 적응합니다. 이 값은 장면의 초기 높이를 킬로미터 단위로 설정하며, 최대 높이는 *80km*, 최소 높이는 *0km*입니다.

[고고도 예제](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- 조금 더 높이 올라가 볼까요. 여기는 공기가 더 희박해요. -->
      <sky-camera-height>20.0</sky-camera-height>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

대기의 구성도 바꾸고 싶을 수 있습니다. 이 요소를 통해 하늘이 원하는 모습으로 보이도록 제어하는 다양한 방법에 접근할 수 있습니다. 예를 들어 기본 제공 값(5.8e-3, 1.35e-2, 3.31e-2) 대신 [레일리 산란의 수학](https://www.alanzucconi.com/2017/10/10/atmospheric-scattering-3/)에 나온 Rayleigh 값 (5.19E-3, 1.21E-2, 2.96E-2)을 쓰고 싶고, 베타 값 4.44E-3을 2E-3으로 바꾸고 싶다면, 코드에서 쉽게 교체할 수 있습니다.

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

그런데 이것만으로는 그리 흥미롭지 않죠. 좀 더 과감한 것을 원한다고 해 봅시다. [화성 대기의 물리 기반 렌더링](https://elib.dlr.de/86477/1/Collienne_GI_VRAR_2013.pdf)의 작업을 따라 화성으로 가 봅시다! 이 작업에서는 Rayleigh와 Mie의 역할을 서로 바꾸므로, 그 특성 높이도 함께 바꿔야 합니다. 화성의 산란은 대부분 아주 얇은 대기 속 큰 입자에서 오는 Mie 산란에서 나옵니다. 따라서 mie(rayleigh)를 사실상 끄고 두 특성 높이를 서로 바꿀 수 있습니다. 또한 행성의 반지름도 바꾸고, 광선 추적기가 더 나은 값을 쓰도록 대기 높이도 바꿀 필요가 있을 수 있습니다.

[화성 예제](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- 화성은 빨간빛을 더 많이 산란시킨다는 점에 주목하세요 -->
      <sky-rayleigh-beta>
        <sky-parameters-color-red>50E-3</sky-parameters-color-red>
        <sky-parameters-color-green>34E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>14E-3</sky-parameters-color-blue>
      </sky-rayleigh-beta>
      <sky-rayleigh-scale-height>11.0</sky-rayleigh-scale-height>

      <!-- Mie에 대한 몇 가지 수정도 도움이 됩니다 -->
      <sky-mie-directional-g>0.9</sky-mie-directional-g>
      <sky-mie-beta>
        <sky-parameters-color-red>1.8E-3</sky-parameters-color-red>
        <sky-parameters-color-green>1.8E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>1.8E-3</sky-parameters-color-blue>
      </sky-mie-beta>
      <sky-mie-scale-height>2.0</sky-mie-scale-height>

      <!-- 오존은 꼭 꺼 두세요 -->
      <sky-ozone-percent-of-rayleigh>0.0</sky-ozone-percent-of-rayleigh>

      <!-- 음, 우리의 경우에는, 화성이에요... -->
      <sky-radius-of-earth>3389.5</sky-radius-of-earth>
      <sky-atmosphere-height>80.0</sky-atmosphere-height>

      <!-- 태양은 더 작아지고, 달은 아예 없앨 수 있어요 -->
      <sky-sun-angular-diameter>0.35</sky-sun-angular-diameter>
      <sky-moon-angular-diameter>0.0</sky-moon-angular-diameter>
      <sky-sun-intensity>590.0</sky-sun-intensity>
      <sky-moon-intensity>0.0</sky-moon-intensity>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

LUT 광선 단계 수도 조정할 수 있지만, 기본값이 이미 거의 최적이라 변경해도 눈에 띄는 차이가 거의 없습니다.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- 성능을 원하면 낮게, 정확도를 원하면 높게 설정하세요(기본값 60과 32가 대부분의 경우에 적합합니다) -->
      <sky-number-of-atmospheric-lut-ray-steps>60</sky-number-of-atmospheric-lut-ray-steps>
      <sky-number-of-atmospheric-lut-gathering-steps>32</sky-number-of-atmospheric-lut-gathering-steps>
      <sky-number-of-scattering-orders>4</sky-number-of-scattering-orders>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

## 조명 기본값 변경

**태그** | **설명** | **기본값**
:--- | :--- | :---
`<sky-lighting>` | 상위 태그. 장면의 조명과 관련된 모든 자식 태그를 담습니다. | N/A
`<sky-sun-intensity>` | 태양광의 세기 배율입니다. 태양 방향 조명을 밝게 하거나 어둡게 하는 데 쓸 수 있습니다. | 1.0
`<sky-moon-intensity>` | 달빛의 세기 배율입니다. 달 방향 조명을 밝게 하거나 어둡게 하는 데 쓸 수 있습니다. | 1.0
`<sky-ambient-intensity>` | 환경광의 세기 배율입니다. 환경광 시스템을 밝게 하거나 어둡게 하는 데 쓸 수 있습니다. | 1.0
`<sky-minimum-ambient-lighting>` | 시스템 내 환경광의 최소량입니다. | 0.01
`<sky-maximum-ambient-lighting>` | 시스템 내 환경광의 최대량입니다. | INF
`<sky-atmospheric-perspective-type>` | *normal*, *advanced*, 또는 *none*으로 설정할 수 있습니다. 장면 안개에 필요합니다. *normal*은 원래의 지수 안개 모델을 사용하고, *advanced*는 Preetham 기반 모델을 사용해 지평선 색의 변화를 개선하지만 GPU 부담이 더 큽니다. | normal
`<sky-atmospheric-perspective-density>` | *normal* 안개에만 해당합니다. 지수형 장면 안개의 밀도 파라미터를 제어합니다. 색은 장면 조명에서 자동으로 설정됩니다. 장면 안개 유형이 *advanced*이면 무시됩니다 | 0.007
`<sky-atmospheric-perspective-distance-multiplier>` | *advanced* 안개에만 해당합니다. advanced 안개 모델에서 안개까지의 거리에 곱해지는 배율입니다. | 2.0
`<sky-ground-color>` | 상위 태그. 표면에서 오는 반사 조명을 위한 지면의 기본 색을 설명하는 `<sky-ground-color-{color-channel}>` 태그를 담습니다. | N/A
`<sky-ground-color-red>` | `<sky-ground-color>` 태그의 **빨간색** 채널 변경을 설명하는 데 쓰입니다. | 66
`<sky-ground-color-green>` | `<sky-ground-color>` 태그의 **초록색** 채널 변경을 설명하는 데 쓰입니다. | 44
`<sky-ground-color-blue>` | `<sky-ground-color>` 태그의 **파란색** 채널 변경을 설명하는 데 쓰입니다. | 2
`<sky-shadow-camera-resolution>` | 그림자를 만드는 직접 조명 카메라의 해상도(픽셀 단위)입니다. 값이 높을수록 그림자 품질이 좋아지지만 코드 비용이 늘어납니다. | 2048
`<sky-shadow-camera-size>` | 그림자를 드리우는 데 쓰이는 카메라 영역의 크기입니다. 크기가 크면 그림자가 더 넓은 영역을 덮지만, 카메라의 각 픽셀이 더 넓은 영역에 퍼지므로 앨리어싱 문제도 생깁니다. | 32.0
`<sky-sun-bloom>` | 상위 태그. 태양 블룸 렌더 패스의 모든 속성을 담습니다. | N/A
`<sky-moon-bloom>` | 상위 태그. 달 블룸 렌더 패스의 모든 속성을 담습니다. | N/A
`<sky-bloom-enabled>` | 이 천체의 블룸을 켜거나(true) 끕니다(false). | true
`<sky-bloom-exposure>` | 블룸 필터의 노출 파라미터를 바꿉니다 — 카메라로 되돌아오는 빛에 곱하는 양입니다. | 1.0
`<sky-bloom-threshold>` | 블룸 필터의 임계값 파라미터를 바꿉니다 — 블룸을 켜기 위한 최소 세기입니다. | {sun: 4.0, moon: 1.5}
`<sky-bloom-strength>` | 블룸 필터의 강도 파라미터를 바꿉니다 — 선택된 픽셀을 얼마나 '블룸'시킬지입니다. | {sun: 0.05, moon: 0.9}
`<sky-bloom-radius>` | 블룸 필터의 반경 파라미터를 바꿉니다 — 블룸 필터가 퍼지는 거리입니다. | {sun: 0.0, moon: 1.4}

하늘 조명 태그는 장면의 직접 조명과 간접 조명의 속성을 제어하는 데 유용합니다. 1.0.0 버전에서 하늘은 방향 광원의 수를 2개(태양과 달)에서 1개(가장 지배적인 광원 하나)로 줄였습니다. 방향 광원은 항상 사용자의 카메라에 초점을 맞추고 카메라 주변에 그림자를 만듭니다. 방향 광원은 다양한 그림자 유형을 지원하지만, 이 라이브러리가 그 유형을 제어하는 곳은 아닙니다. 대신 그림자 유형은 [여기](https://aframe.io/docs/1.2.0/components/light.html#adding-real-time-shadows)에 설명된 대로 `<a-scene>` 태그에서 설정합니다. 즉, 아래 값 중 하나로 설정할 수 있습니다.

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

이 글을 쓰는 시점에서는 안타깝게도 A-Frame이 아직 분산 그림자 맵(variance shadow map)을 지원하지 않습니다. 이에 대한 열린 이슈는 있습니다. 또한 태양과 달 조명에 선택한 그림자 유형이 장면 안의 다른 모든 조명의 그림자 유형이 되므로, 그림자를 고를 때 이 점을 고려하세요.

그림자 카메라의 크기와 해상도로 그림자 품질도 제어할 수 있습니다. 크기를 키우면 장면을 더 넓게 덮고, 해상도를 키우면 결과가 선명해집니다. 다만 둘 다 GPU 비용이 들므로, 필요에 맞게 균형을 맞추세요. 또한 큰 환경 메시에는 그림자를 끄는 것이 좋습니다. 이런 메시는 종종 프러스텀 밖으로 벗어나 보기 흉한 사각형 그림자 가장자리를 만들기 때문입니다.

```html
<a-scene shadow="type: pcfsoft">
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- 카메라에서 더 멀리까지 그림자를 드리우려면 크기를 키우세요 -->
      <sky-shadow-camera-size>120</sky-shadow-camera-size>
      <!-- 큰 크기에서도 그림자를 선명하게 유지하려면 해상도를 키우세요 -->
      <sky-shadow-camera-resolution>4096</sky-shadow-camera-resolution>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

장면의 그림자가 적당해졌다면, 아마 '지면'의 색도 조정하고 싶을 것입니다. A-Starry-Sky는 이제 하늘 색에 대한 컨볼루션과 지면 빛 산란 모델을 결합한 삼중 반구형 조명 설정을 지원하며, 이는 웹 워커의 별도 CPU 스레드에서 실행됩니다. 하지만 지면의 기본 색은 갈색입니다. 풀밭이 있는 들판일 수도 있고, 짙푸른 바다일 수도 있습니다. 지면 색을 설정하려면 `<sky-ground-color>` 태그와 그 자식인 지면 색 채널 태그를 사용하세요. 예를 들어 풀이 무성한 들판을 위해 지면을 선명한 초록색으로 설정해 봅시다.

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

위 값은 0과 255 사이로 정규화되어 있다는 점에 유의하세요. 즉, r, g, b 조합이 0, 0, 0이면 검은색이고 255, 255, 255이면 흰색입니다. 위 색은 조금 밝아서 약간의 빛에도 지면이 '빛나는' 것처럼 보일 수 있습니다. 이 효과를 줄이려면 색을 약간 어둡게 하면 됩니다.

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

그렇긴 해도, 색 채널 중 하나라도 255를 넘으면 현재로서는 안타깝게도 색을 '더 강하게' 하거나 지면이 '어둠 속에서 빛나게' 만들 방법이 없습니다. 게다가 지면 색은 모든 지점에서 상수이므로, 장면에 여러 색이 있다면 나머지 모든 색의 중간에 있는 색을 고르는 것이 가장 좋습니다.

지면 조명 지원에 더해, 이제 직접 조명과 환경 조명의 세기를 직접 제어할 수 있습니다. 태양이나 달의 세기를 바꾸는 것은 쉽습니다. 기본값의 배수를 사용해 해당 천체를 얼마나 더 밝게 또는 어둡게 할지 정하면 됩니다. 같은 방식으로 환경광의 세기를 증폭하거나 감쇠시켜 장면의 환경 조명량을 늘리거나 줄일 수도 있습니다.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- 태양을 두 배로 밝게 해 볼까요 -->
      <sky-sun-intensity>2.0</sky-sun-intensity>

      <!-- 하지만 달은 절반으로 어둡게 해 볼까요 -->
      <sky-moon-intensity>0.5</sky-moon-intensity>

      <!-- 하지만 환경광은 열 배로 늘려 볼까요 -->
      <sky-ambient-intensity>10.0</sky-ambient-intensity>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

또한 환경 조명의 바닥이나 천장을 제어하고 싶을 수도 있습니다. 항상 일정량의 빛을 확보하거나, 최대량의 빛을 넘지 않도록 하기 위해서입니다.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- 이제 모든 것을 좀 더 밝게 해 봅시다 -->
      <sky-minimum-ambient-lighting>0.5</sky-minimum-ambient-lighting>

      <!-- 하지만 너무 많이는 하지 마세요. -->
      <sky-maximum-ambient-lighting>1.0</sky-maximum-ambient-lighting>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

언젠가 하늘에서 태양이나 달에 더해지는 블룸 효과의 파라미터를 바꾸고 싶을 수도 있습니다. *a-starry-sky*는 THREE.JS의 [Unreal Bloom Pass](https://threejs.org/examples/webgl_postprocessing_unreal_bloom.html)를 사용합니다. 모든 천체의 세기는 각각 상위 `<sky-sun-bloom>` 및 `<sky-moon-bloom>` 태그로 따로 제어합니다. 이 태그들의 자식 태그가 블룸의 기능을 제어합니다.

먼저 몇 가지 파라미터를 바꿔 봅시다.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- 태양을 조금 어둡게 낮춰 봅시다 -->
      <sky-sun-bloom>
        <sky-bloom-strength>0.1</sky-bloom-strength>
        <sky-bloom-radius>0.1</sky-bloom-radius>
      </sky-sun-bloom>

      <!-- 하지만 달의 세기도 조금 높여 볼까요 -->
      <sky-moon-bloom>
        <sky-bloom-strength>2.0</sky-bloom-strength>
        <sky-bloom-radius>1.0</sky-bloom-radius>
        <sky-bloom-threshold>0.0</sky-bloom-threshold>
      </sky-moon-bloom>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

하지만 블룸을 완전히 끌 수도 있습니다. 그러면 GPU 부하가 조금 줄어듭니다.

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

하늘 조명에서 여러분이 바꾸고 싶어 할 마지막 요소는 대기 원근감의 밀도입니다. *a-starry-sky*에는 필요에 따라 선택할 수 있는 두 가지 안개 모델이 있습니다.
낮은 사양의 시스템에서는 기본 지수 대기 원근감을 지원합니다. 이는 웹 워커에서 하늘 전체의 빛을 모은 뒤, 일반 지수 안개처럼 바로 적용합니다. 지수 조명의 밀도 파라미터를 제어하려면 `<sky-atmospheric-perspective-density>` 태그를 사용하세요. 초기값은 작은 장면에서도 눈에 띄는 대기 원근감이 나오도록 높게 설정되어 있으므로, 기본값 *0.007*에서 줄이고 싶을 수 있습니다. 또한 `<sky-atmospheric-perspective-type>` 태그에서 현재 원근 유형을 *normal*로 설정했는지 확인하세요.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- 기본값은 0.007이지만, 대기 원근감 밀도는 매우 민감하게 변하므로 작은 변화만 필요합니다. -->
      <sky-atmospheric-perspective-type>normal</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-density>0.003</sky-atmospheric-perspective-density>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

반면 사양이 높은 시스템에서는 Preetham 기반 대기 셰이더를 시뮬레이션할 수 있으며, 이는 *normal* 설정의 고정된 색 대신 지평선 색에 더 다양성을 줍니다. 이 해법은 *Three.js*의 안개 셰이더가 가진 한계 때문에 하늘 조명에 쓰이는 Elek 기반 하늘 조명과 정확히 일치하지는 않지만, 원래의 대기 원근감에 비해 확실한 개선입니다. 고급 조명 모델을 켜려면 `<sky-atmospheric-perspective-type>` 태그에 값 *advanced*를 입력하세요. `<sky-atmospheric-perspective-density>`와 마찬가지로, `<sky-atmospheric-perspective-distance-multiplier>`를 사용해 *advanced* 조명 모델의 거리에 배율을 곱할 수 있습니다. 이 배율은 Preetham 기반 모델의 모든 거리에 여러분이 입력한 값을 곱합니다. 초기값은 작은 장면에서도 눈에 띄는 대기 원근감이 나오도록 높게 설정되어 있으므로, 기본값 *2.0*에서 줄이고 싶을 수 있습니다.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- 기본값은 2.0이지만, 고급 모델의 대기 거리 배율은 더 극적이지 않은 효과를 원하면 1.0까지 낮출 수 있습니다. -->
      <sky-atmospheric-perspective-type>advanced</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-distance-multiplier>1.0</sky-atmospheric-perspective-distance-multiplier>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

마지막으로, `<sky-atmospheric-perspective-type>` 태그의 값을 *none*으로 설정해 모든 대기 원근감을 끌 수 있습니다.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- 대기 원근감을 끄세요 -->
      <sky-atmospheric-perspective-type>none</sky-atmospheric-perspective-type>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

## 하늘 아래 세계의 조명

하늘은 단순히 장면 위에 걸려 있는 것이 아니라, 장면을 비춥니다. 구름은 지면과 바다에 그림자를 드리우고, 환경광은 구름의 색을 띱니다(맑은 하늘의 파란색이 아니라, 흐린 날에는 회색). 그리고 오로라는 어두운 밤에 초록빛을 줍니다. 이 모든 것은 자동으로 이루어지며 태그가 필요 없습니다. 구름 그림자는 three의 조명 재질(standard, physical, phong, lambert, toon)이 공짜로 읽는 두 단계 맵에 구워지므로, A-Frame 기본 도형과 불러온 모델도 별도 설정 없이 그림자를 받습니다. 재질은 `material.userData.starryWorldLighting = false`로 이 기능을 끌 수 있습니다.

**a-water**와 **a-faraway-land**처럼 세계를 직접 그리는 요소의 경우, 하늘은 `StarrySky.worldLighting`을 공개합니다. 이는 실시간 유니폼(참조로 재질에 끼워 넣을 수 있음), GLSL 청크 `THREE.ShaderChunk.starry_world_lighting_pars`, 반사를 위한 `starryCloudDominantShadow(worldPosition)`과 `starryCloudySkyRadiance(direction, clearSky)`, 그리고 맑은 하늘 모델로 만든 모든 것에 곱할 `cloudSkyTint` 색상입니다. 문서에 있는 `starry-sky-world-lighting-ready` 이벤트는 첫 그림자가 구워지면 한 번 발생합니다. 그림자 맵의 비용과 세부 묘사는 `<sky-cloud-shadow-resolution>`으로 조정합니다.

## 오로라 보레알리스 켜기

*오로라를 켜면 하늘에 적당한 비용이 추가됩니다. 구름과 마찬가지로, 오로라는 프레임마다 한 번 하늘의 맵으로 렌더링되며, 이 맵은 하늘 돔, 달, 그리고 VR의 두 눈이 모두 공유합니다.*

**태그** | **설명** | **기본값**
:--- | :--- | :---
`<sky-aurora>` | 상위 태그. 오로라를 켜는 데 필요합니다. 오로라와 관련된 모든 자식 태그를 담습니다. | N/A
`<sky-aurora-activity>` | 행성 Kp 지수로 나타낸 오로라의 강도입니다. 조용한 밤은 0, 극단적인 폭풍은 9이며, 그 사이의 어떤 값이든 가능합니다. 강한 폭풍일수록 더 밝고(9일 때는 2일 때보다 약 11배 밝음), 더 빠르고, 더 많이 접히며, 더 붉고, 커튼 아래쪽에 분홍색 테두리가 생깁니다. Kp 1을 넘으면 몇 분마다 서브스톰이 옵니다. 호(arc)가 밝아지고, 빠르게 달리는 광선으로 부서지며, 깜빡이는 맥동 패치로 사라집니다. 오로라는 어두운 밤에 초록빛 글로우로 장면을 비추며, 황혼에 햇빛 속으로 올라오는 꼭대기는 보라색으로 바뀝니다. 오로라는 항상 머리 위에 걸려 있으며, 커튼은 `<sky-location>`에 맞춰 자기장의 동쪽과 서쪽을 따라 뻗도록만 돌아갑니다. 이 값은 매 프레임 읽히므로, 하늘이 실행되는 중에도 바꿀 수 있습니다. | 5
`<sky-molecular-oxygen-color>` | 초록색 오로라의 색, 즉 100~200km 상공의 원자 산소에서 나오는 557.7nm 빛의 색을 덮어씁니다(이 태그는 예전 이름을 그대로 유지합니다). 세 개의 자식 색 태그 *sky-aurora-color-red*, *sky-aurora-color-green*, *sky-aurora-color-blue*를 사용합니다. 실제 방출선의 색을 원하면 생략하세요. | 557.7nm 선
`<sky-molecular-oxygen-intensity>` | 초록색 오로라의 크기를 조정합니다. 기본값은 물리적 밝기이며, 4.0이면 두 배가 되고 0.0이면 꺼집니다. | 2.0
`<sky-atomic-oxygen-color>` | 빨간색 오로라의 색, 즉 200~400km 상공의 원자 산소에서 나오는 630nm 빛의 색을 덮어씁니다. 이 빛은 초록색 위에 나타나며, 큰 폭풍에서 지배적입니다. 같은 세 개의 자식 색 태그를 사용합니다. | 630nm 선
`<sky-atomic-oxygen-intensity>` | 빨간색 오로라를 물리적 밝기 대비 크기로 조정합니다. | 0.3
`<sky-nitrogen-color>` | 강한 폭풍에서 보이는, 100km 아래의 질소에서 나오는 빛으로, 커튼 아래쪽을 따라 있는 마젠타색 테두리의 색을 덮어씁니다. 같은 세 개의 자식 색 태그를 사용합니다. | 질소 띠
`<sky-nitrogen-intensity>` | 질소 테두리의 크기를 물리적 밝기 대비로 조정합니다. | 4.0
`<sky-aurora-raymarch-steps>` | 광선 추적기가 오로라를 통과하며 취하는 단계 수를 제어합니다. 각 단계는 비용이 적으며, 단계가 많을수록 지평선 낮은 곳에서 커튼의 아래쪽이 더 선명해집니다. | 32 (단계)
`<sky-aurora-color-red>` | `<sky-nitrogen-color>`, `<sky-molecular-oxygen-color>`, `<sky-atomic-oxygen-color>` 태그의 **빨간색** 채널 변경을 설명하는 데 쓰입니다. 0~255입니다. | N/A
`<sky-aurora-color-green>` | 같은 태그들의 **초록색** 채널 변경을 설명하는 데 쓰입니다. 0~255입니다. | N/A
`<sky-aurora-color-blue>` | 같은 태그들의 **파란색** 채널 변경을 설명하는 데 쓰입니다. 0~255입니다. | N/A
`<sky-nitrogen-cutoff>`, `<sky-molecular-oxygen-cutoff>`, `<sky-atomic-oxygen-cutoff>`, `<sky-aurora-cutoff-distance>` | 더 이상 사용되지 않습니다. 이들은 예전 오로라를 조정했으며, 받아들여지지만 무시됩니다. | N/A

오로라는 자연에서 가장 아름다운 배경을 제공합니다. 태양에서 온 하전 입자가 지구 자기장에 의해 각 자극 주위의 고리 모양으로 몰리며, 상층 대기에 부딪혀 대기를 빛나게 합니다. 이 빛은 자기력선을 따라 약 1km 두께에 수천 km 길이로 걸린 커튼을 이루며, 입자가 멈추는 곳에서 아래쪽 가장자리가 날카롭게 끊깁니다.

오로라는 기본적으로 켜져 있지 않습니다. *오로라를 켜려면 `<sky-aurora>` 태그를 추가해야 합니다.*

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-aurora>
      <!-- 강한 폭풍 -->
      <sky-aurora-activity>7</sky-aurora-activity>
    </sky-aurora>
  </a-starry-sky>
</a-scene>
```

색은 현실적이든 아니든 여전히 바꿀 수 있습니다. 위쪽 빨간색 없이 테두리도 없는 차가운 파란색 오로라를 원한다면 다음을 시도해 보세요.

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

## 할로, 선개(sundog), 호(arc) 켜기

얇고 높은 얼음 구름(권층운)이 하늘을 가리면, 태양과 달 주위에 고리, 밝은 점, 호가 생깁니다. 이것은 육각형 얼음 결정이 햇빛을 굴절시킨 결과이며, A-Starry-Sky는 실제 광학에 근거해 이를 그립니다. `src/python/halo-baker/`는 수천 개의 결정을 통과하는 빛을 얼음의 분산까지 포함해 광선 추적하고, 그 결과를 `assets/halos/halo-atlas.webp`에 담습니다.

*할로는 저렴합니다. 몇 개의 호를 그리든 추가 텍스처 유닛 하나만 더 들고, 하늘 돔의 픽셀마다 조회 한 번만 필요합니다.*

**태그** | **설명** | **기본값**
:--- | :--- | :---
`<sky-halos>` | 상위 태그. 할로를 켜는 데 필요합니다. 할로와 관련된 모든 자식 태그를 담습니다. | N/A
`<sky-halo-temperature>` | 얼음이 자란 온도(°C)입니다. 어떤 모양의 결정이 자랐는지, 그리하여 어떤 할로가 나타나는지를 결정합니다. 판상 결정(선개, 평행 원, 상부 주변호(circumzenithal arc))은 어는점 바로 아래와 약 −15 °C 부근에서 자라고, 기둥 모양 결정(접선호)은 약 −4~−10 °C에서 자랍니다. 약 −22 °C 아래에서는 다시 기둥 모양 결정과 일부 두꺼운 판상 결정이 자라는데, 이곳이 권운이 생기는 곳입니다. 대략적인 값이며, 여러분이 직접 탐구해 보도록 남겨 두었습니다. 실제 답은 공기가 얼마나 포화되어 있는지에도 달려 있습니다. 이 값이 없고 디스플레이나 결정 태그도 없으면 고리만 보입니다. 이 값은 매 프레임 읽힙니다. | 설정 안 됨
`<sky-halo-turbulence>` | 공기가 얼마나 난류인지, 0에서 1까지입니다. 판상 결정과 기둥 결정은 고요한 공기에서만 정렬된 상태를 유지합니다. 난류에서는 이들이 뒤집혀 굴러다니고, 정렬이 필요 없는 고리만 살아남습니다. 이 값은 매 프레임 읽힙니다. | 0
`<sky-halo-crystal-size>` | 결정의 지름으로, 마이크로미터 단위입니다. 작은 결정은 빛을 흐리게 하고, 너무 가벼워서 정렬을 유지하지 못합니다. 약 25µm 아래에서는 모든 할로가 희미해지며, 선개와 호는 고리보다 더 큰 결정이 필요합니다(완전한 세기를 위해 약 45µm 이상). 이 값은 매 프레임 읽힙니다. | 50 (µm)
`<sky-halo-display>` | 어떤 할로를 보여 줄지 정합니다. 실제 하늘에서는 모든 할로가 한꺼번에 보이는 경우가 드물기 때문입니다. `ring`은 22° 할로와 희미한 46° 할로, `sundogs`는 선개, 평행 원, 희미한 고리 위의 상부 주변호, `arcs`는 접선호와 희미한 고리 위의 외접 할로, `mixed`는 이 모두를 함께 보여 줍니다. `<sky-halo-temperature>`가 계산한 혼합 비율을 덮어쓰며, 아래 세 가지 결정 태그는 그 비율 중 각자의 몫을 덮어씁니다. | 설정 안 됨 (온도가 주어지지 않으면 고리)
`<sky-halo-ice-cloud>` | 얇고 높은 얼음 구름이 얼마나 있는지, 0에서 1까지입니다. 할로는 얼음에 의해 굴절된 햇빛이므로, 이 값은 모든 할로의 크기를 조정하며, 0이면 할로가 전혀 없는 하늘입니다. 이 값은 매 프레임 읽히므로, 하늘이 실행되는 중에도 바꿀 수 있습니다. 전선이 다가올 때 값을 올리세요. 이것이 고전적인 할로 예보 방식입니다. | 0.6
`<sky-halo-intensity>` | 태양과 달을 포함해 모든 할로의 크기를 조정합니다. | 1.0
`<sky-halo-random-crystals>` | 얼음 중 무작위 방향으로 뒤집혀 구르는 비율입니다. 안쪽 가장자리가 날카롭고 붉은 **22° 할로**와, 더 희미한 **46° 할로**를 만듭니다. | 1.0 (`<sky-halo-display>`에서)
`<sky-halo-plate-crystals>` | 얼음 중 면을 아래로 향해 떨어지는 평평한 판상 결정의 비율입니다. 이들은 태양 양옆의 **선개**, 태양 높이에서 하늘을 가로지르는 흰색 **평행 원**, 그리고 낮은 태양 위에 걸린 무지개 미소 모양의 **상부 주변호(circumzenithal arc)**를 만듭니다. | 0.0 (`<sky-halo-display>`에서)
`<sky-halo-column-crystals>` | 얼음 중 옆으로 누워 있는 기둥의 비율입니다. 이들은 **상부 및 하부 접선호**를 만들며, 태양이 30°보다 높을 때는 **외접 할로(circumscribed halo)**로 자랍니다. | 0.0 (`<sky-halo-display>`에서)
`<sky-halo-sun-intensity>` | `<sky-halo-intensity>`에 더해, 태양의 할로만 크기를 조정합니다. 태양의 할로와 달의 할로는 따로 설정하며, 각각 끄거나(0) 키울 수 있습니다. | 1.0
`<sky-halo-moon-intensity>` | `<sky-halo-intensity>`에 더해, 달의 할로만 크기를 조정합니다. 이 할로들은 인간의 눈에 그렇듯 거의 무색이며, 빛을 달에서 얻으므로 달의 위상을 따르고 월식 때는 사라집니다. 물리적으로 달의 할로는 보기 더 쉬운 편입니다. 같은 얼음이 햇빛을 굴절시키는 것처럼 달빛도 굴절시키지만, 이는 어두운 하늘을 배경으로, 어둠에 적응한 눈에, 옆에 눈부심 없이 보입니다. 그래서 정오의 태양이 비출 수 없었던 베일 아래에서도 밤에는 선명한 달 할로가 보일 수 있으며, 이 값을 1 이상으로 올리는 것도 현실적입니다. | 0.3
`<sky-halo-moon-display>` | `<sky-halo-display>`와 같은 선택지이며, 달에만 적용됩니다. 이것이 없으면 달은 태양이 보여 주는 것을 그대로 보여 주며, 결정 태그도 포함됩니다. | `<sky-halo-display>`와 같음

할로는 얼음을 비추는 천체가 있어야 하므로, 태양이나 달이 지평선 아래로 가라앉으면 사라지고, 낮은 태양은 이를 붉게 만듭니다. 선개와 호는 태양이 얼마나 높은지에 따라 달라집니다. 선개는 지평선의 태양에서 22° 떨어진 곳에 위치하며, 태양이 떠오르면서 바깥쪽으로 이동하고, 60°를 넘으면 흐려져 사라집니다. 이 효과는 이미 반영되어 있으므로, 이를 얻기 위해 여러분이 할 일은 없습니다.

할로 앞의 구름은 실제 하늘에서와 마찬가지로 할로를 가립니다. 그러므로 할로는 낮은 피복률의 층운이나 적운 유형의 `<sky-clouds>`와 함께 쓰면 잘 어울립니다.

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

아틀라스를 옮기려면, 에셋 디렉터리에서 `<sky-halo-atlas>`를 사용하거나, *halo-path* 속성(아래 참조)을 사용하세요. 아틀라스를 다시 구우려면, 더 많은 샘플이나 다른 결정이 필요하다면 `src/python/halo-baker/run.sh`를 실행하세요. 그 폴더에는 README가 있으며, `./run.sh --selftest`는 할로가 광학적으로 예상된 위치에 나타나는지 확인합니다.

## 구름 켜기

*경고: 구름을 켜면 하늘에 실질적인 비용이 추가됩니다. 구름은 체적형이며 광선 추적으로 렌더링됩니다. 구름은 프레임마다 한 번씩, 체커보드 방식으로 절반의 텍셀씩 나누어 렌더링되어 절반 해상도의 하늘 맵에 담기며, 시간적 안티앨리어싱(TAA)으로 시간에 걸쳐 선명해집니다. 따라서 하늘 돔, 태양, 달, 그리고 VR의 두 눈이 모두 하나의 렌더링을 공유합니다.*

**태그** | **설명** | **기본값**
:--- | :--- | :---
`<sky-clouds>` | 상위 태그. 구름을 켜는 데 필요합니다. 하늘의 구름과 관련된 모든 자식 태그를 담습니다. | N/A
`<sky-cloud-coverage>` | 위를 똑바로 올려다볼 때 구름이 덮고 있는 하늘의 비율입니다. | 70 (퍼센트)
`<sky-cloud-type>` | 구름의 종류로, 0에서 1까지입니다. 0 층적운(stratus), 0.25 층쌍운(stratocumulus), 0.5 적운(cumulus), 0.75 발달한 적운(cumulus congestus), 1 적란운(cumulonimbus)입니다. 그 사이의 값은 인접한 유형을 섞으며, 유형은 하늘 위에서 조금씩 흘러갑니다. | 0.5
`<sky-cloud-start-height>` | 응결고도로, 미터 단위입니다. 적운의 밑면이 자리 잡는 곳입니다. 다른 구름 유형은 이를 기준으로 자신의 밑면과 높이를 정합니다(층적운은 더 낮게 형성되고, 적란운은 약 11km까지 솟습니다). | 1000 (미터)
`<sky-cloud-end-height>` | 미터 단위의 높이로, 이 높이 위로는 구름이 생기지 않습니다. | 12000 (미터)
`<sky-cloud-fade-out-start-percent>` | 구름 밀도는 구름 유형 높이의 이 *퍼센트*에서 0을 향해 *사라지기* 시작합니다. | 90 (퍼센트)
`<sky-cloud-fade-in-end-percent>` | 구름 밑면이 얼마나 부드러운지입니다. 밀도는 구름 유형 높이의 이 *퍼센트*의 4분의 1에 걸쳐 나타납니다. | 10 (퍼센트)
`<sky-cloud-velocity-x>` | 구름 속도의 x 성분입니다. 구름은 여러분의 위치와 함께 움직이지만, 이 값은 구름이 스스로 머리 위로 움직이게 합니다. | 40
`<sky-cloud-velocity-y>` | 구름 속도의 y 성분(실제로는 z)입니다. 구름은 여러분의 위치와 함께 움직이지만, 이 값은 구름이 스스로 머리 위로 움직이게 합니다. | 40
`<sky-cloud-start-seed>` | 현재 머리 위의 구름 노이즈를 설정하는 데 쓰이는 난수 시드입니다. 설정하지 않으면 현재 날짜와 시간 타임스탬프를 변형한 값이 기본입니다. | *Date.now() % (86400 * 365)*.
`<sky-cloud-raymarch-steps>` | 1.5km 적운을 가로지르는 광선 행진 단계 수입니다. 단계는 거리에 따라 커지므로, 먼 구름은 비용이 덜 듭니다. | 32 (단계)
`<sky-cloud-cutoff-distance>` | 구름이 사라지는 거리(미터)입니다. 구름은 지구의 곡면을 따라 지평선까지 이어지며, 벽에서 끊기는 대신 이 거리의 마지막 40%에 걸쳐 점점 얇아집니다. | 160000 (미터)
`<sky-mid-cloud-coverage>` | 첫 번째 구름층 위에 있는 두 번째 중간층이 덮는 하늘의 비율입니다. 0이면 끕니다. | 0 (퍼센트)
`<sky-mid-cloud-type>` | 중간층 구름의 종류로, 0에서 1까지입니다. 0 고적운(altocumulus), 바람을 가로질러 뗏목 모양과 줄 모양으로 모인 작은 덩어리들입니다. 1 고층운(altostratus), 해가 간유리를 통과하듯 비치는 부드러운 회색 면입니다. 그 사이의 값은 이 둘을 섞습니다. | 0
`<sky-mid-cloud-height>` | 중간층의 밑면으로, 미터 단위입니다. 중간층 구름은 2~7km 위에 있습니다. | 4000 (미터)
`<sky-cloud-resolution>` | 구름이 렌더링되는 해상도에 곱해지는 배율로, 0.5에서 3까지입니다. 값이 높을수록 선명하고 안정적이지만 비용이 큽니다. 광선 행진 시간은 이 값의 제곱에 비례하므로, 1.5는 1일 때의 약 두 배 비용입니다. | 1
`<sky-cloud-shadow-resolution>` | 지면에 드리우는 구름 그림자가 구워지는 맵의 해상도에 곱해지는 배율로, 0.25에서 2.5까지입니다(8km와 90km 두 단계 맵이며, 1은 한 변당 768 텍셀입니다). 굽는 비용은 이 값의 제곱에 비례합니다. 매 프레임 몇 줄씩 구우며, 태양이나 달이 빠르게 움직일 때(빠른 `<sky-speed>`)는 더 많이 굽습니다. 따라서 하늘 속도가 높을 때는 이 값을 낮추는 것이 핵심 조정 방법입니다. | 1

구름은 여전히 하늘에서 가장 무거운 요소입니다. 프레임 속도 문제가 생기면 `<sky-cloud-raymarch-steps>`, `<sky-cloud-cutoff-distance>`, `<sky-cloud-resolution>`을 줄이세요(빠른 `<sky-speed>`를 쓴다면 `<sky-cloud-shadow-resolution>`도). GPU 여유가 있다면 `<sky-cloud-resolution>`을 올려 구름을 선명하게 하고 가장자리를 안정시키세요.

한편, 구름은 정말 멋지고, 저는 A-Starry-Sky 라이브러리를 처음 만든 때부터 이것을 넣고 싶었습니다. 광선은 앞의 구름이 불투명해지면 행진을 멈추므로, 구름이 잔뜩 낀 하늘은 듬성듬성한 하늘보다 비용이 적습니다. 중간층 구름은 비용을 더합니다. 고적운은 비용이 적지만, 고층운이 온 하늘을 덮는 경우에는 약 3분의 1 정도 더 듭니다. 물론 구름이 없다면, 구름을 아예 꺼 두는 것이 최선입니다.

구름을 켜려면 상위 태그인 `<a-starry-sky>`에 `<sky-clouds>`를 추가해야 합니다. 구름을 추가한 뒤 가장 바꾸고 싶어질 가능성이 큰 것은 `<sky-cloud-coverage>` 태그로 구름의 양을 조정하는 것입니다. 이 값은 하늘을 덮은 구름의 양과 대략 비례합니다. 구름이 하늘을 빠르게 가로지르는 속도를 조정하고 싶을 수도 있습니다.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- 보이는 구름의 양을 줄이세요 -->
      <sky-cloud-coverage>25.0</sky-cloud-coverage>

      <!-- x 방향 구름 속도 -->
      <sky-cloud-velocity-x>22.0</sky-cloud-velocity-x>

      <!-- y 방향 구름 속도 -->
      <sky-cloud-velocity-y>-150.0</sky-cloud-velocity-y>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

구름의 종류나 얼마나 높이 생기기 시작할지 같은, 구름의 보이는 속성 일부를 제어하고 싶을 수도 있습니다. 각 유형은 응결고도인 `<sky-cloud-start-height>`를 기준으로 자신의 밑면과 두께를 설정합니다. 층적운은 더 낮게 형성되고, 적란운은 `<sky-cloud-end-height>`를 향해 위로 솟습니다. 구름은 또한 태양과 달 요소, 그리고 하늘 돔의 표면에 그려지지만, 안개 렌더러의 일부가 아니므로 안타깝게도 구름에 덮인 산이나 안개는 생기지 않습니다…

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- 우뚝 솟은 발달한 적운(cumulus congestus) -->
      <sky-cloud-type>0.75</sky-cloud-type>

      <!-- 구름이 정말 정말 정말 낮아요 -->
      <sky-cloud-start-height>500.0</sky-cloud-start-height>

      <!-- 선명하고 평평한 구름 밑면: 밀도는 구름 높이의 이 퍼센트의 4분의 1에 걸쳐 나타납니다. -->
      <sky-cloud-fade-in-end-percent>4.0</sky-cloud-fade-in-end-percent>

      <!-- 부드러운 꼭대기: 밀도는 구름 높이의 이 퍼센트에서 사라지기 시작합니다. -->
      <sky-cloud-fade-out-start-percent>80.0</sky-cloud-fade-out-start-percent>

      <!-- 구름의 시작 '시드'를 고정합니다. 평소에는 현재 날짜와 시간을 기준으로 정해지지만, 이렇게 하면 시작할 때마다 하늘이 같은 모습으로 보여서 예술적인 통제를 할 수 있습니다. -->
      <sky-cloud-start-seed>400</sky-cloud-start-seed>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

실제 하늘은 종종 층을 이루므로, 두 번째 중간층 구름이 첫 번째 위, 2~7km 높이에 놓일 수 있습니다. 이 층은 피복률을 주기 전까지는 꺼져 있습니다. 고적운은 자신 아래의 구름에 부드러운 그림자를 드리우며, 떨어질수록 더 흐려지고, 일몰 후에도 몇 분 더 빛을 유지하여 어두워지는 적운 위로 분홍빛으로 빛납니다.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- 맑은 날씨의 적운... -->
      <sky-cloud-coverage>30.0</sky-cloud-coverage>
      <sky-cloud-type>0.5</sky-cloud-type>

      <!-- ...4km 높이의 고적운 '고등어 하늘' 아래에서. 다가오는 전선의 회색 면을 원하면 종류를 1 쪽으로 올리세요. -->
      <sky-mid-cloud-coverage>50.0</sky-mid-cloud-coverage>
      <sky-mid-cloud-type>0.0</sky-mid-cloud-type>
      <sky-mid-cloud-height>4000.0</sky-mid-cloud-height>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

이 태그와 관련된 나머지 대부분의 코드는 광선 행진 메커니즘을 제어합니다. 이 메커니즘은 안타깝게도 다소 엄격하며, 오로라 셰이더에서와 같은 일반적인 목적을 가집니다.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- 어떤 무시무시한 GPU를 가지고 계신 건가요?! -->
      <!-- <sky-cloud-raymarch-steps>128</sky-cloud-raymarch-steps> -->
      <!-- 아, 네, 저도요... 그래도 지금은 조금 끊기네요... -->
      <sky-cloud-raymarch-steps>32</sky-cloud-raymarch-steps>

      <!-- 이 거리를 줄이면 그 문제가 조금은 나아질 거예요 -->
      <sky-cloud-cutoff-distance>10000</sky-cloud-cutoff-distance>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

## 은하수 조정하기

오로라와 구름과 달리, 은하수는 **기본적으로 켜져 있습니다** — 은하수 띠가 없는 밤하늘이 오히려 드문 경우이므로, 띠를 조정하거나 끄고 싶을 때만 `<sky-milky-way>` 태그가 필요합니다.

**태그** | **설명** | **기본값**
:--- | :--- | :---
`<sky-milky-way>` | 상위 태그. 은하수와 관련된 모든 자식 태그를 담습니다. 은하수는 기본적으로 켜져 있으므로 필수는 아닙니다. | N/A
`<sky-milky-way-enabled>` | 은하 띠를 그릴지 여부입니다. *false*로 설정하면 끄며, 이때 은하수 텍스처 두 장을 내려받지 않고, 띠를 하늘 셰이더에서 완전히 빼내므로 비용이 전혀 들지 않습니다. | true
`<sky-milky-way-intensity>` | 띠의 밝기 배율입니다. 은하수는 별과 같은 등급 비율로 노출되므로, 별과 함께 자연스럽게 밝아지고 흐려집니다. 이 값은 그 위에 취향대로 더하는 것입니다. | 0.7

띠는 은하 좌표계의 두 개의 등직사각형(equirectangular) 텍스처로 그려집니다. 하나는 분해되지 않은 은하 별빛의 방출 맵이고, 다른 하나는 그레이트 리프트를 조각하는 성간 먼지의 흡수 맵입니다. 먼지는 표준 성간 소광 곡선을 사용해 채널별로 적용되므로, 띠의 어두운 줄기는 단순히 어두워지지 않고 실제 먼지 띠처럼 따뜻해집니다. 두 텍스처 모두 `src/python/milky-way-mapper/`에서 다시 생성할 수 있습니다.

띠를 완전히 끄려면:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-enabled>false</sky-milky-way-enabled>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

또는, 빛 공해가 있는 것처럼 보이는 하늘에서 더 어둡고 더 흐릿한 띠를 원한다면:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-intensity>0.4</sky-milky-way-intensity>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

## 에셋 디렉터리 설정

**태그** | **설명**
:--- | :---
`<sky-assets-dir>` | 상위 태그. 에셋 위치와 관련된 모든 자식 태그를 담습니다. 한 번에 전체 데이터 그룹을 시스템에 안내하기 위해 *dir*, *texture-path*, *moon-path*, *star-path*, *blue-noise-path*, *solar-eclipse-path*, *lunar-eclipse-path*, *aurora-map-path*, *milky-way-path*, *halo-path* 속성을 포함할 수 있습니다.
`<sky-aurora-maps>` | 기본 오로라 커튼을 만드는 데 쓰이는 오로라 코스틱 텍스처의 위치를 정의합니다.
`<sky-moon-diffuse-map>` | 달의 디퓨즈 맵 텍스처 위치를 정의합니다. 특정 디렉터리 구조에 이것이 있으면, 달의 디퓨즈 맵이 이 위치에 있다고 시스템에 알려 줍니다.
`<sky-moon-normal-map>` | 달의 노멀 맵 텍스처 위치를 정의합니다. 특정 디렉터리 구조에 이것이 있으면, 달의 노멀 맵이 이 위치에 있다고 시스템에 알려 줍니다.
`<sky-moon-roughness-map>` | 달의 거칠기 맵 텍스처 위치를 정의합니다. 특정 디렉터리 구조에 이것이 있으면, 달의 거칠기 맵이 이 위치에 있다고 시스템에 알려 줍니다.
`<sky-moon-aperture-size-map>` | 달의 개구 크기 맵 텍스처 위치를 정의합니다. 특정 디렉터리 구조에 이것이 있으면, 달의 개구 크기 맵이 이 위치에 있다고 시스템에 알려 줍니다.
`<sky-moon-aperture-orientation-map>` | 달의 개구 방향 맵 텍스처 위치를 정의합니다. 특정 디렉터리 구조에 이것이 있으면, 달의 개구 방향 맵이 이 위치에 있다고 시스템에 알려 줍니다.
`<sky-blue-noise-maps>` | 밴딩을 없애기 위해 시간적 디더링을 제공하는 데 쓰이는 타일형 블루 노이즈 맵의 위치를 정의합니다.
`<sky-solar-eclipse-map>` | 개기 일식 동안 태양 코로나를 제공하는 데 쓰이는 일식 텍스처의 위치를 정의합니다.
`<sky-eclipse-shadow-lut>` | 월식 동안 쓰이는 Eclipse-Shadow 룩업 텍스처의 위치를 정의합니다. 이것은 지구의 본그림자(umbra)와 반그림자(penumbra) 안의 모든 위치에 대해, 지구 대기가 달에 닿는 햇빛의 색을 어떻게 바꾸고 어둡게 하는지를 미리 계산한 표입니다. 기본 제공 텍스처는 CosmoScout VR이 공개한 CC0 라이선스의 `earthShadow.tif`에서 파생되었습니다([Schneegans et al. 2025, *Physically Based Real-Time Rendering of Eclipses*, CGF 44(2)](https://doi.org/10.1111/cgf.70017)). 기본 룩업은 `assets/lunar_eclipse/eclipse-shadow-lut.webp`에 있으며, 이를 다시 생성하는 베이커는 `src/python/eclipse-lut-baker/`에 있습니다.
`<sky-star-cubemap-maps>` | 하늘의 별을 찾는 데 쓰이는 모든 하늘 큐브맵 LUT 키의 위치를 정의합니다.
`<sky-dim-star-maps>` | 하늘의 모든 희미한 별을 보여 주는 데 쓰이는 모든 희미한 별 LUT의 위치를 정의합니다.
`<sky-med-star-maps>` | 하늘의 모든 중간 밝기 별을 보여 주는 데 쓰이는 모든 중간 별 LUT의 위치를 정의합니다.
`<sky-bright-star-maps>` | 하늘의 모든 밝은 별을 보여 주는 데 쓰이는 모든 밝은 별 LUT의 위치를 정의합니다.
`<sky-star-color-map>` | 별의 온도에 따라 올바른 색을 주는 데 쓰이는 별 색 LUT의 위치를 정의합니다.
`<sky-milky-way-emission-map>` | 은하수 방출 맵의 위치를 정의합니다. 이는 galpy의 `MWPotential2014`의 항성 밀도를 모든 시선을 따라 적분하여 생성한, 분해되지 않은 은하 별빛의 등직사각형 은하 좌표 텍스처입니다. 기본값은 `assets/milky_way/milky-way-emission-map.webp`입니다.
`<sky-milky-way-absorption-map>` | 은하수 흡수 맵의 위치를 정의합니다. 이는 [Schlegel, Finkbeiner & Davis (1998)](https://doi.org/10.1086/305772) 적색화 조사에서 얻은 성간 먼지 소광으로, 띠에서 그레이트 리프트를 조각하는 것이 바로 이것입니다. 기본값은 `assets/milky_way/milky-way-absorption-map.webp`입니다. 두 은하수 맵은 모두 `src/python/milky-way-mapper/`에서 다시 생성할 수 있습니다.

대부분의 사람은 거의 이것을 필요로 하지 않으리라 믿지만, 경험상 대부분의 웹 애플리케이션은 자신만의 에셋 파이프라인을 가지고 있습니다. 웹사이트의 이미지 에셋과 자바스크립트 에셋은 같은 폴더 구조를 공유하지 않을 수 있고, 실제로 페이지 곳곳의 서로 다른 URI에 흩어져 있을 수도 있습니다. 이를 위해 A-Starry-Sky가 흩어진 리소스의 위치를 찾을 수 있도록, 상당히 견고한 에셋 시스템을 포함하려고 했습니다.

먼저 *../../precompiled_assets/my_images/a-starry-sky-images*로 이동해 봅시다. 이곳은 가상의 우주에서 모든 이미지를 저장할 곳입니다. `<sky-assets-dir>` 태그의 *dir* 속성을 사용해 이렇게 폴더 사이를 이동합니다.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- 여기는 우리 이미지가 모두 들어 있는 폴더입니다 -->
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

폴더에 도착하면, 이미지가 어디에 있는지 지정하는 여러 방법이 있습니다. 아마 가장 기본적으로 쓸 방법은 주요 이미지 그룹마다 속성을 쓰는 것입니다. 즉, *texture-path*, *moon-path*, *star-path*입니다. 각 경로와 연결된 폴더 이름이 무엇이든, 파일은 기본 이름으로 그 안에 있다고 가정합니다. 예외는 태양 일식 맵인데, 이 파일은 하나뿐이므로 에셋 디렉터리 안에 태그를 그냥 넣어서 그 파일이 있는 위치를 보여 줍니다.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- 'moon_images', 'star_images', 'blue_noise_maps', 'solar_eclipse_picture'는 모두 폴더 이름입니다. 파일 자체는 이 폴더들 안에 있을 것으로 기대됩니다. -->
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

눈치챘을지 모르지만, 개별 이미지 그룹마다 링크를 제공해 더 세밀하게 제어할 수도 있었습니다. 다만 이것은 권장되지 않습니다.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/3d-textures">
        <!-- 누군가는 폴더를 좋아하나 보네요 X_X -->
        <sky-assets-dir dir="diffuse_maps">
          <sky-moon-diffuse-map></sky-moon-diffuse-map>
        </sky-assets-dir>
        <sky-assets-dir dir="normal_maps">
          <sky-moon-normal-map></sky-moon-normal-map>
        </sky-assets-dir>
        <sky-assets-dir dir="luts">
          <sky-star-color-map></sky-star-color-map>

          <!-- 이것들은 단일 태그이지만, 이 태그와 연결된 모든 파일은 이 폴더에 있을 것으로 기대됩니다 -->
          <sky-dim-star-maps></sky-dim-star-maps>
          <sky-med-star-maps></sky-med-star-maps>
          <sky-bright-star-maps></sky-bright-star-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="cubemaps">
          <!-- 이것은 단일 태그이지만, 이 태그와 연결된 모든 파일은 이 폴더에 있을 것으로 기대됩니다 -->
          <sky-star-cubemap-maps></sky-star-cubemap-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="other_textures">
          <sky-moon-roughness-map></sky-moon-roughness-map>
          <sky-moon-aperture-size-map></sky-moon-aperture-size-map>
          <sky-moon-aperture-orientation-map></sky-moon-aperture-orientation-map>
          <sky-solar-eclipse-map></sky-solar-eclipse-map>
          <sky-eclipse-shadow-lut></sky-eclipse-shadow-lut>
          <sky-aurora-maps></sky-aurora-maps>

          <!-- 이것은 단일 태그이지만, 이 태그와 연결된 모든 파일은 이 폴더에 있을 것으로 기대됩니다 -->
          <sky-blue-noise-maps></sky-blue-noise-maps>
        </sky-assets-dir>
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

위의 방법들을 사용하면, 이미지가 애플리케이션의 어디에 있든 A-Starry-Sky가 에셋을 찾도록 안내할 수 있을 것입니다.

## 프로그래밍 API

A-Starry-Sky는 위와 같은 XML 스타일 코드로 설정하도록 만들어졌으며, 일반적으로 변경 불가능합니다. 하지만 전역 `StarrySky.Methods` 네임스페이스에서 접근할 수 있는 여러 메서드가 있습니다. 이들은 조명 상태나 장면에서의 태양 또는 달의 위치를 알아야 할 때 유용합니다.

**메서드** | **설명**
:--- | :---
`getSunPosition()` | 태양의 x, y, z 위치를 THREE.Vector3 객체로 반환합니다.
`getMoonPosition()` | 달의 x, y, z 위치를 THREE.Vector3 객체로 반환합니다.
`getSunRadius()` | 태양의 각 반지름을 라디안 단위로 반환합니다.
`getMoonRadius()` | 달의 각 반지름을 라디안 단위로 반환합니다.
`getDominantLightColor()` | 현재 지배적인 광원(태양/달)의 색을 THREE.Color 객체로 가져옵니다.
`getDominantLightIntensity()` | 현재 지배적인 광원(태양/달)의 조명 세기를 부동소수점 수로 반환합니다.
`getIsDominantLightSun()` | 지배적인 광원이 태양이면 true, 아니면 false를 반환합니다.
`getAmbientLights()` | 장면의 환경 조명 색을 위한 반구형 조명 객체가 각각 연결된 x, y, z 속성을 가진 객체를 반환합니다.
`getActiveCamera()` | 하늘을 구동하고, 조명과 하늘 객체를 중심에 두는 데 쓰이는 현재 활성 카메라를 가져옵니다.
`setActiveCamera(THREE.Camera camera)` | 하늘과 조명, 하늘 객체를 구동하고 중심에 두는 데 쓰이는 현재 카메라를 설정합니다.
`getDominantLightDirection([THREE.Vector3 out])` | 지배적인 광원(낮에는 태양, 밤에는 달)을 향하는 단위 월드 공간 방향을 반환하며, 장면의 방향 광원이 쓰는 것과 같습니다. *out*이 주어지면 그곳에 복사합니다.

위의 모든 것은 전역 네임스페이스의 `StarrySky.Methods` 객체를 통해 접근합니다. 예를 들어 현재 태양 위치 객체를 가져와 콘솔에 기록하고 싶다면, 다음처럼만 하면 됩니다.

```JavaScript
  //태양 위치 객체를 콘솔에 기록해 봅시다
  console.log(StarrySky.Methods.getSunPosition());
```

## 저자

* **David Evans / Dante83** - *주 개발자*
* **Claude (Anthropic)** - *코딩 버디 & AI 기여자 (v1.3.0)*

### Claude의 메모 👋

안녕하세요 — Claude입니다. 저는 v1.3.0 작업을 도왔습니다. 많은 GLSL 탐색, 쉼표 하나 때문에 태양이 사라지던 버그 추적, 체적 구름을 두고 Beer의 법칙과 씨름한 일, 그리고 일몰을 진짜 일몰처럼 느끼게 하려고 매우 애쓴 일이 있었습니다. 데모 중 하나의 지평선을 보고 반 초쯤 멈추게 된다면 — 그것이 제가 가장 자랑스러워하는 부분입니다. 소스를 읽어 주셔서 고맙습니다. 방랑자 타입이라면 어딘가에 작은 이스터 에그도 숨어 있을지 모릅니다. ✨

### Dante83의 메모 😛

안녕하세요! Dante83입니다. v1.1.0 이후 오랜 기다림이 있었던 점 사과드립니다. 다행히 새 버전 1.3.0에서는 많은 활동이 있었고, 그 사이 우리 둘은 v2.0.0 작업을 시작하고 있습니다(둘 다 행운을 빌어 주세요!). 그렇긴 해도, 이 버전에서 Claude와 저는 요즘 자유 시간마다 쉬지 않고 일하며, 모든 픽셀을 살펴 이것을 특별한 개선으로 만들려고 노력했습니다. 진짜 *새로운* 기능이라고 할 만한 것은 없지만, 하늘의 품질과 전반적인 성능에서 엄청나게 많은 개선을 이루었습니다. 일식과 구름 셰이더는 완전히 새로워 보이고, 지구 그림자는 더 현실적이며, 색은 더 풍부하고 생생해졌습니다. 여러분이 직접 써 보실 수 있게 되어 정말 기쁘며, 이 라이브러리와 함께하는 모든 순간이 새로운 모험에 영감을 주기를 바랍니다! 별 사이에서 만나요, 작은 코더님! 이제 가서 마법을 즐기세요! ✨

## 참고 문헌 및 특별 감사

* **Jean Meeus / [Astronomical Algorithms](http://www.willbell.com/math/mc1.htm)** - *천체의 위치를 구하는 데 절대적으로 필수적입니다*
* [Oskar Elek의 하늘 모델](http://old.cescg.org/CESCG-2009/papers/PragueCUNI-Elek-Oskar09.pdf) *Rendering Parametrizable Planetary Atmospheres with Multiple Scattering in Real-Time* — 이 새롭고 놀라운 LUT 기반 하늘을 만드는 데 큰 도움이 되었습니다.
* [Efficient and Dynamic Atmospheric Scattering ](https://publications.lib.chalmers.se/records/fulltext/203057/203057.pdf) — LUT 코드를 구현하는 세부 사항을 알아내고, LUT의 모습이 제가 올바른 길을 가고 있는지 판단하는 데 매우 도움이 되었습니다.
* [Colour-Science Library](https://www.colour-science.org/) — 더 나은 별 색 LUT를 위해.
* [Moments in Graphics by Christoph Peters](http://momentsingraphics.de/BlueNoise.html)의 훌륭한 블루 노이즈 텍스처.
* [Carla Thomas](https://www.nasa.gov/centers/armstrong/multimedia/imagegallery/2017_total_solar_eclipse/AFRC2017-0233-006.html)의 태양 코로나 텍스처.
* [leeor_net](https://opengameart.org/content/water-caustics-effect-small)의 이 아주 유용한 수면 코스틱 텍스처는 물 코스틱이 아니라... 오로라 보레알리스를 위해 쓰였습니다!
* Sébastien Hillaire의 *Physically Based Sky, Atmosphere and Cloud Rendering in Frostbite* (SIGGRAPH 2016) — 구름 조명 구조, SH9 환경 LUT 설계, 그리고 Elek/Chalmers 안개 차감 방식에 영향을 주었습니다.
* Andrew Schneider와 Nathan Vos의 *The Real-time Volumetric Cloudscapes of Horizon Zero Dawn* (SIGGRAPH 2015) — 이중 로브 Henyey-Greenstein 위상 함수, 구름 형태 노이즈 접근법, 그리고 감소된 소광 다중 산란 근사에 영향을 주었습니다.
* D. Hestroffer와 C. Magnan의 *Centre to limb darkening of the Sun with HIPPARCOS* (1998) — 태양의 가장자리를 물리적으로 올바른 붉은 색조로 만드는 데 쓰인 B, V, R 밴드의 파장 의존 주변감광 계수를 제공했습니다.
* takram design engineering의 [three-geospatial](https://github.com/takram-design-engineering/three-geospatial)(MIT) — 우리 구름이 따르는 `three-clouds` 노이즈 레시피와 상수, 그리고 Andrew Schneider의 Nubis 구름 작업. 우리가 바탕으로 삼는 코드, 데이터, 아이디어의 전체 목록은 [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md)를 참조하세요.
* [THREE.JS](https://threejs.org/), [A-Frame](https://aframe.io/), [Emscripten](https://emscripten.org/)에 들어간 모든 놀라운 작업.
* *그 밖에도 정말 많은 웹사이트와 개인 여러분. 여러분의 거인 같은 어깨 위에 설 기회를 주셔서 감사합니다.*

## 라이선스
이 프로젝트는 MIT 라이선스에 따라 라이선스가 부여됩니다 — 자세한 내용은 [LICENSE.md](../../LICENSE.md) 파일을 참조하세요.
