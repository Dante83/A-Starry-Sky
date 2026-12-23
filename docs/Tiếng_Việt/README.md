[🇬🇧 English](../../README.md) · [🌍 Tiếng Việt ▾](../README.md)

# A-Starry-Sky

A-Starry-Sky là một vòm trời cho [A-Frame Web Framework](https://aframe.io/). Mục tiêu của nó là cung cấp một component đơn giản, có thể thả vào và dùng ngay, để bạn tạo ra những chu kỳ ngày-đêm đẹp mắt trong các công trình của mình.

> **Cảnh báo: cần GPU mạnh — không mở trên điện thoại di động.**

**Yêu cầu GPU:** trình duyệt của bạn phải báo cáo tối thiểu 32 texture unit (`MAX_TEXTURE_IMAGE_UNITS`). WebGL2 chỉ đảm bảo 16, và trên thiết bị chỉ có 16 unit, một phần cảnh sẽ không được vẽ. Bạn có thể kiểm tra thiết bị của mình tại [webglreport.com](https://webglreport.com/?v=2) ở mục "Max Texture Image Units".

**[Bản demo trực tiếp](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=today)** — Bầu trời thời gian thực theo ngày hôm nay trên sa mạc.

| Ví dụ | Mô tả |
|:---|:---|
| [Nhật thực toàn phần](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=eclipse) | Nhật thực toàn phần với nhật hoa |
| [Nguyệt thực](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=lunar-eclipse) | Bóng của Trái Đất trên Mặt Trăng |
| [Ngôi sao Giáng sinh (1226 SCN)](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=christmas-star) | Đại hội tụ của Sao Mộc & Sao Thổ |
| [Sao Hỏa](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars) | Bầu khí quyển Sao Hỏa tùy chỉnh |
| [Khí quyển tùy chỉnh](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mie-rayleigh) | Các giá trị tán xạ Mie/Rayleigh khác nhau |
| [Độ cao lớn](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude) | Bầu trời từ độ cao 20km |
| [Cực quang Bắc cực](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora) | ⚠️ Tốn nhiều GPU |
| [Mây nhẹ](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-light) | ⚠️ Tốn nhiều GPU |
| [Mây vừa](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-medium) | ⚠️ Tốn nhiều GPU |
| [Mây dày](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-heavy) | ⚠️ Tốn nhiều GPU |
| [Layered Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=layered-clouds) | Mây tích dưới lớp mây trung tích tầng giữa · ⚠️ Tốn nhiều GPU |
| [Mackerel Sky](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mackerel-sky) | Lớp mây trung tích gợn sóng trong nắng chiều muộn · ⚠️ Tốn nhiều GPU |
| [Overcast](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=overcast) | Mây tầng thấp dưới lớp mây trung tầng dày · ⚠️ Tốn nhiều GPU |
| [Building Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=storm) | Mây vươn cao thành cơn dông · ⚠️ Tốn nhiều GPU |
| [Sunset Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sunset-clouds) | Mặt trời lặn chiếu sáng hai lớp mây từ bên dưới · ⚠️ Tốn nhiều GPU |
| [Sundogs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sundogs) | Mặt trời giả và vòng cận nhật quanh mặt trời sớm còn thấp |
| [22° Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-22) | Quầng 22° kinh điển quanh mặt trời |
| [Tangent Arcs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-arcs) | Cung tiếp tuyến trên và quầng ngoại tiếp |
| [Full Halo Display](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-mixed) | Quầng, mặt trời giả và các cung cùng lúc |
| [Moon Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=moon-halo) | Quầng 22° quanh mặt trăng |
| [Milky Way](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=milky-way) | Đêm trăng non với Dải Ngân Hà trên đầu |
| [Great Aurora Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora-storm) | Bão địa từ Kp 9 trên bầu trời Fairbanks, Alaska · ⚠️ Tốn nhiều GPU |

> **Tốt hơn khi đi cùng nhau:** A-Starry-Sky 1.3.0 được phát hành cùng **a-water** và **a-faraway-land**, và một số tính năng được xây dựng dành riêng cho chúng. Bóng đổ, phản chiếu và ánh sáng từ bầu trời của chúng sẽ đọc dữ liệu từ bầu trời khi cả ba cùng có mặt trên trang. Mọi thứ trên bầu trời đều hoạt động độc lập, nhưng **bóng mây trên mặt đất và mặt biển, phản chiếu mây, ánh sáng bầu trời được nhuộm màu mây và ánh sáng thế giới của bầu trời** (xem [Chiếu sáng thế giới bên dưới bầu trời](#chiếu-sáng-thế-giới-bên-dưới-bầu-trời)) chủ yếu phát huy tác dụng khi địa hình và mặt nước của bạn đến từ hai thư viện đó. Các vật liệu được chiếu sáng của three.js thuần và các primitive của A-Frame cũng nhận bóng mây, nhưng chỉ a-water và a-faraway-land mới đọc được phản chiếu mây và phần còn lại.

## Yêu cầu tiên quyết

Thư viện này được xây dựng cho [A-Frame Web Framework](https://aframe.io/) phiên bản 1.8.0 trở lên. Nó cũng yêu cầu một trình duyệt web tương thích Web XR.

`https://aframe.io/releases/1.8.0/aframe.min.js`

## Cài đặt

Sao chép *a-starry-sky.v1.3.1.min.js* và các thư mục *assets* và *wasm* vào dự án của bạn. Thêm các script sau vào HTML của bạn — lưu ý rằng `starry-sky-web-worker.js` **không** được bao gồm ở đây; thay vào đó, nó được tham chiếu trực tiếp trên thẻ `<a-starry-sky>`.

Xây dựng từ mã nguồn: phiên bản nằm trong `src/python/version.txt` (chỉ có `1.3.0`). Chỉnh sửa nó và chạy `python3 src/python/make-combined.py`. Lệnh này sẽ ghi các file `.js`/`.min.js` có kèm phiên bản, ghi đè các bản sao ổn định `.master.js`/`.master.min.js`, và xóa các file của phiên bản trước khỏi `dist/`.

```html
<script src="https://aframe.io/releases/1.8.0/aframe.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/a-starry-sky.v1.3.1.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/wasm/interpolation-engine.js"></script>
```

Sau khi các tham chiếu này đã được thiết lập, hãy thêm component `<a-starry-sky>` từ A-Frame vào thẻ `<a-scene>` của bạn, với tham chiếu đến URL web worker trạng thái bầu trời của bạn như sau.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js"></a-starry-sky>
</a-scene>
```

Đoạn mã tối giản này sẽ cho bạn một bầu trời chuyển động theo thời gian thực tại vĩ độ và kinh độ của San Francisco, California. Tuy nhiên, chúng ta có thể làm được nhiều hơn thế. A-Starry-Sky đi kèm với hàng loạt thẻ HTML tùy chỉnh để giúp bạn tùy biến
trạng thái bầu trời của mình.

**LƯU Ý: Hộp trời này là bất biến. Nghĩa là các thiết lập bạn bắt đầu với sẽ giữ nguyên trên bất kỳ trang nào. Thật đáng tiếc, hiện tại việc làm cho mã trở nên có thể thay đổi là quá khó.**

## Thiết lập vị trí

**Thẻ** | **Mô tả** | **Giá trị mặc định**
:--- | :--- | :---
`<sky-location>` | Thẻ cha. Chứa các thẻ con sky-latitude và sky-longitude. | N/A
`<sky-latitude>` | Đặt vĩ độ của vị trí. Phía bắc xích đạo là **dương**. | 38
`<sky-longitude>` | Đặt kinh độ của vị trí. Phía tây [kinh tuyến gốc](https://en.wikipedia.org/wiki/Prime_meridian) là **âm**. | -122

Bạn có thể đặt bầu trời của mình tại bất kỳ vĩ độ và kinh độ nào trên Trái Đất. Vị trí hữu ích trong việc tạo cảm giác về các mùa cho người chơi, bằng cách thay đổi quỹ đạo của Mặt Trời hoặc Mặt Trăng. Vĩ độ cũng sẽ quyết định những ngôi sao nào có thể nhìn thấy trên bầu trời đêm. Cả vĩ độ lẫn kinh độ đều rất quan trọng đối với các sự kiện phụ thuộc thời gian như nhật thực và nguyệt thực. Điều này đặc biệt đúng với nhật thực nếu bạn muốn trải nghiệm một nhật thực toàn phần. Tuy vậy, việc thiết lập vị trí dễ hơn nhiều so với việc quyết định nên ở đâu. Chỉ cần lấy vị trí bạn muốn từ [Google Earth](https://earth.google.com/web/) hoặc nguồn bản đồ nào khác, rồi nhập các giá trị vào các thẻ tương ứng như sau,

Chúng ta hãy đến New York!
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

Được rồi, nhưng còn Perth, Australia thì sao?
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

Lưu ý rằng kinh độ ở phía tây [kinh tuyến gốc](https://en.wikipedia.org/wiki/Prime_meridian) là số âm (ví dụ: New York, Buenos Aires).

## Thiết lập thời gian

**Thẻ** | **Mô tả** | **Giá trị mặc định**
:--- | :--- | :---
`<sky-time>` | Thẻ cha. Chứa tất cả các thẻ con liên quan đến các yếu tố ngày hoặc giờ. | N/A
`<sky-date>` | Chuỗi ngày-giờ địa phương theo định dạng **NĂM-THÁNG-NGÀY GIỜ:PHÚT:GIÂY**/*2021-03-21 13:45:51*. Giá trị giờ cũng dựa trên hệ thống 0-23 giờ. 0 là 12 giờ sáng và 23 là 11 giờ tối. | Ngày hiện tại
`<sky-speed>` | Hệ số nhân thời gian dùng để tăng tốc hoặc làm chậm các phép tính thiên văn. | 1.0
`<sky-utc-offset>` | Độ lệch UTC của vị trí này. Giá trị âm là phía tây [kinh tuyến gốc](https://en.wikipedia.org/wiki/Prime_meridian), ngược với giá trị kinh độ. **Lưu ý rằng giờ UTC không theo DST (giờ tiết kiệm ánh sáng ban ngày)** | `round(longitude / 15)`

Đặt `<sky-date>` thành **giờ địa phương** của vị trí bạn đã chọn, sau đó đặt `<sky-utc-offset>` để khớp với múi giờ đó. Ví dụ, thành phố New York là UTC-4 (mùa hè) hoặc UTC-5 (mùa đông) — DST không được áp dụng tự động.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <!-- Thiết lập vị trí trước đó -->
    <sky-location>
      <sky-latitude>40.7</sky-latitude>
      <sky-longitude>-74.0</sky-longitude>
    </sky-location>

    <!-- Bạn có thể thiết lập độ lệch UTC như sau! -->
    <sky-time>
      <sky-utc-offset>-4</sky-utc-offset>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

Lưu ý rằng một lần nữa bạn sẽ thêm thẻ cha `<sky-time>` chứa tất cả các thẻ con liên quan đến các thiết lập thời gian của chúng ta.

Nói vậy, bạn không nhất thiết phải chỉ dùng giờ của máy tính cục bộ. Sao chúng ta không làm điều gì đó thú vị hơn, chẳng hạn như du hành thời gian! Tôi nghe nói sẽ có một [nhật thực](https://eclipse.gsfc.nasa.gov/SEgoogle/SEgoogle2001/SE2024Apr08Tgoogle.html) thú vị vào [ngày 8 tháng 4 năm 2024 lúc 1:27 chiều (13:27 theo giờ 24 tiếng) tại Del Rio, Texas](https://nationaleclipse.com/cities_total.html). Hãy cùng đi xem nào!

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

Bạn có bỏ lỡ [Ngôi sao Giáng sinh](https://www.nasa.gov/feature/the-great-conjunction-of-jupiter-and-saturn) không? Không, không. Không phải ngôi sao đó. Ngôi sao vào năm 1226 SCN. À, thật may là chúng ta có một cỗ máy thời gian, và giờ đây A-Starry-Sky đã hỗ trợ các hành tinh :D.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <sky-date>1226-12-26 21:00:00</sky-date>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

Việc du hành thời gian này thật thú vị, nhưng bạn cũng có thể quan tâm đến việc thay đổi *tốc độ* của thời gian. Các chu kỳ ngày-đêm trong thế giới game thường trôi nhanh hơn thực tế, hoặc bạn có thể muốn dừng hẳn thời gian để ghi lại một khoảnh khắc cụ thể cho mục đích ánh sáng của mình. Để làm điều này, hãy thêm thẻ `<sky-speed>`.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <!-- Giờ đây sẽ có tám ngày trong thế giới ảo cho mỗi ngày ngoài đời thực. -->
      <sky-speed>8</sky-speed>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

Tất nhiên, nếu bạn đang làm điều này trong một thế giới bền vững, hãy nhớ tính đến dòng thời gian được tăng tốc khi tạo HTML của bạn. Việc thiết lập HTML động cho bầu trời là tùy bạn.

## Sửa đổi thiết lập khí quyển

**Thẻ** | **Mô tả** | **Giá trị mặc định**
:--- | :--- | :---
`<sky-atmospheric-parameters>` | Thẻ cha. Chứa tất cả các thẻ con liên quan đến thiết lập khí quyển. | N/A
`<sky-camera-height>` | Độ cao của camera so với Trái Đất. | 0.0km
`<sky-mie-directional-g>` | Mô tả mức độ ánh sáng bị tán xạ về phía trước bởi tán xạ Mie, là quầng sáng trắng nhìn thấy quanh Mặt Trời do các hạt lớn trong khí quyển gây ra. Hệ số mie-directional G càng cao, bầu khí quyển trông càng bụi. | 0.8
`<sky-sun-intensity>` | Cường độ của Mặt Trời trong shader khí quyển. | 1367.0
`<sky-moon-intensity>` | Cường độ của Mặt Trăng trong shader khí quyển. | 29.0
`<sky-mie-beta>` | Sự phụ thuộc màu của tán xạ ánh sáng đối với tán xạ Mie, chủ yếu chịu trách nhiệm cho "ánh sáng rực" gần Mặt Trời. Tán xạ khá đồng đều trên mọi tần số. | rgb(4.44E-3, 4.44E-3, 4.44E-3)
`<sky-rayleigh-beta>` | Sự phụ thuộc màu của tán xạ ánh sáng đối với tán xạ Rayleigh, chủ yếu chịu trách nhiệm cho màu xanh tán xạ trên bầu trời. Lưu ý rằng kênh xanh dương có mức tán xạ lớn nhất theo mặc định. | rgb(5.8e-3, 1.35e-2, 3.31e-2)
`<sky-ozone-beta>` | Sự phụ thuộc màu của tán xạ ánh sáng đối với tầng ozone, yếu tố quan trọng tạo nên các sắc xanh đậm quanh hoàng hôn. | rgb(413.470734338, 413.470734338, 2.1112886E-13)
`<sky-atmosphere-height>` | Độ cao giới hạn mà sau đó khí quyển "kết thúc". | 80.0 km
`<sky-radius-of-earth>` | Bán kính của hành tinh hoặc Trái Đất. | 6366.7 km
`<sky-rayleigh-scale-height>` | Độ cao tỷ lệ suy giảm đối với tán xạ Rayleigh, giả định suy giảm theo hàm mũ. Tán xạ Rayleigh đến từ các chất khí trong khí quyển nên có độ cao tỷ lệ lớn hơn nhiều. | 8.4
`<sky-mie-scale-height>` | Độ cao tỷ lệ suy giảm đối với tán xạ Mie, giả định suy giảm theo hàm mũ. Tán xạ Mie đến từ các hạt lớn hơn nên có xu hướng suy giảm nhanh hơn, do đó có hệ số đặc trưng độ cao nhỏ hơn. | 1.25
`<sky-ozone-percent-of-rayleigh>` | Tỷ lệ ozone hiện có trong bầu trời, được dùng để đặt lượng ozone phản chiếu lúc hoàng hôn. | 6E-7
`<sky-moon-angular-diameter>` | Đường kính góc của Mặt Trăng khi nó xuất hiện trên bầu trời.  | 3.15 độ
`<sky-sun-angular-diameter>` | Đường kính góc của Mặt Trời khi nó xuất hiện trên bầu trời. | 3.38 độ
`<sky-number-of-atmospheric-lut-ray-steps>` | Số bước đi đến rìa bầu trời mà bộ theo dõi tia thực hiện khi thu thập ánh sáng cho các LUT khí quyển. | 60 bước
`<sky-number-of-atmospheric-lut-gathering-steps>` | Số bước góc được thực hiện tại mỗi điểm dọc theo tia đối với tán xạ bậc k. | 32 bước
`<sky-number-of-scattering-orders>` | Số lượt tán xạ bậc cao hơn (bậc k) để nung vào LUT tán xạ trong. Giá trị cao hơn làm tăng chất lượng nhưng tốn thêm thời gian nung LUT. | 4
`<sky-parameters-color-red>` | Thành phần đỏ được dùng trong các thẻ `<sky-rayleigh-beta>`, `<sky-mie-beta>` và `<sky-ozone-beta>`. | N/A
`<sky-parameters-color-green>` | Thành phần xanh lá được dùng trong các thẻ `<sky-rayleigh-beta>`, `<sky-mie-beta>` và `<sky-ozone-beta>`. | N/A
`<sky-parameters-color-blue>` | Thành phần xanh dương được dùng trong các thẻ `<sky-rayleigh-beta>`, `<sky-mie-beta>` và `<sky-ozone-beta>`. | N/A

Tham số khí quyển có một trong những API phong phú nhất trong toàn bộ mã nguồn. Mặc dù các giá trị này có thể được dùng để tạo ra những bầu trời tùy chỉnh cho nhà phát triển có kinh nghiệm, hầu hết người dùng sẽ muốn giữ nguyên các giá trị mặc định. Tuy nhiên, một vài giá trị ở đây đặc biệt hữu ích và khá dễ hiểu.

Một trong những yếu tố có khả năng bạn sẽ muốn thay đổi nhất là kích thước của Mặt Trời và Mặt Trăng. Trong thực tế, Mặt Trời có đường kính góc 0,53 độ và Mặt Trăng có đường kính góc 0,50 độ. Sử dụng các giá trị này trong trình mô phỏng sẽ thể hiện đúng hơn thực tế, nhưng chúng thường quá nhỏ trong hầu hết các mô phỏng, đặc biệt trên các thiết bị không phải VR như màn hình máy tính. Tuy nhiên, để thay đổi các giá trị này thành lớn hơn hoặc nhỏ hơn, bạn chỉ cần thay đổi giá trị trong các thẻ tương ứng.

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

Bạn cũng có thể muốn thay đổi độ cao ban đầu của mình so với hành tinh. Điều này có thể được đặt dễ dàng bằng thẻ `<sky-camera-height>`, mặc dù bầu trời cũng sẽ tự động thích ứng với độ cao của bạn khi bạn di chuyển camera lên hoặc xuống. Thẻ này đặt độ cao ban đầu của cảnh, tính bằng kilômét, với độ cao tối đa là *80km* và tối thiểu là *0km*.

[Ví dụ độ cao lớn](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- Hãy lên cao hơn một chút. Không khí ở đây loãng hơn. -->
      <sky-camera-height>20.0</sky-camera-height>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

Bạn cũng có thể muốn thay đổi thành phần của khí quyển. Phần tử này cho bạn quyền truy cập vào nhiều cơ chế khác nhau để kiểm soát bầu trời sao cho trông như bạn mong muốn. Chẳng hạn, nếu bạn thích các giá trị Rayleigh được trình bày trong [The Mathematics of Rayleigh Scattering](https://www.alanzucconi.com/2017/10/10/atmospheric-scattering-3/) hơn các giá trị gốc của chúng tôi (5.8e-3, 1.35e-2, 3.31e-2) -> (5.19E-3, 1.21E-2, 2.96E-2), và bạn muốn dùng beta là 4.44E-3 -> 2E-3, bạn có thể dễ dàng thay thế chúng trong mã.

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

Tuy nhiên điều đó chưa đủ thú vị, hãy để chúng ta thử điều gì đó điên rồ hơn. Hãy theo công trình [Physically Based Rendering of the Martian Atmosphere](https://elib.dlr.de/86477/1/Collienne_GI_VRAR_2013.pdf) và đến Sao Hỏa! Ở đây họ hoán đổi việc sử dụng Rayleigh và Mie, vì vậy chúng ta cũng nên hoán đổi các độ cao đặc trưng của chúng. Phần lớn tán xạ trên Sao Hỏa đến từ tán xạ Mie của các hạt lớn, với một bầu khí quyển rất mỏng. Do đó, chúng ta khá có thể tắt Mie (Rayleigh) và hoán đổi độ cao đặc trưng của chúng. Chúng ta cũng nên thay đổi bán kính của hành tinh và có thể muốn thay thế độ cao khí quyển bằng những giá trị tốt hơn cho bộ theo dõi tia.

[Ví dụ Sao Hỏa](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- Lưu ý rằng Sao Hỏa tán xạ ánh sáng đỏ nhiều hơn -->
      <sky-rayleigh-beta>
        <sky-parameters-color-red>50E-3</sky-parameters-color-red>
        <sky-parameters-color-green>34E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>14E-3</sky-parameters-color-blue>
      </sky-rayleigh-beta>
      <sky-rayleigh-scale-height>11.0</sky-rayleigh-scale-height>

      <!-- Một vài chỉnh sửa cho Mie cũng giúp ích -->
      <sky-mie-directional-g>0.9</sky-mie-directional-g>
      <sky-mie-beta>
        <sky-parameters-color-red>1.8E-3</sky-parameters-color-red>
        <sky-parameters-color-green>1.8E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>1.8E-3</sky-parameters-color-blue>
      </sky-mie-beta>
      <sky-mie-scale-height>2.0</sky-mie-scale-height>

      <!-- Nhớ tắt ozone đi -->
      <sky-ozone-percent-of-rayleigh>0.0</sky-ozone-percent-of-rayleigh>

      <!-- À, trong trường hợp của chúng ta, là Sao Hỏa... -->
      <sky-radius-of-earth>3389.5</sky-radius-of-earth>
      <sky-atmosphere-height>80.0</sky-atmosphere-height>

      <!-- Mặt Trời nhỏ hơn và Mặt Trăng thì chúng ta có thể loại bỏ hoàn toàn -->
      <sky-sun-angular-diameter>0.35</sky-sun-angular-diameter>
      <sky-moon-angular-diameter>0.0</sky-moon-angular-diameter>
      <sky-sun-intensity>590.0</sky-sun-intensity>
      <sky-moon-intensity>0.0</sky-moon-intensity>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

Bạn cũng có thể tinh chỉnh số bước theo dõi tia của LUT, mặc dù các giá trị mặc định đã gần như tối ưu và các thay đổi hiếm khi dễ nhận thấy.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- Thấp hơn để tăng hiệu năng, cao hơn để tăng độ chính xác (mặc định là 60 và 32, phù hợp với hầu hết các trường hợp) -->
      <sky-number-of-atmospheric-lut-ray-steps>60</sky-number-of-atmospheric-lut-ray-steps>
      <sky-number-of-atmospheric-lut-gathering-steps>32</sky-number-of-atmospheric-lut-gathering-steps>
      <sky-number-of-scattering-orders>4</sky-number-of-scattering-orders>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

## Sửa đổi mặc định ánh sáng

**Thẻ** | **Mô tả** | **Giá trị mặc định**
:--- | :--- | :---
`<sky-lighting>` | Thẻ cha. Chứa tất cả các thẻ con liên quan đến ánh sáng của cảnh. | N/A
`<sky-sun-intensity>` | Hệ số nhân cường độ cho ánh sáng Mặt Trời, có thể dùng để làm sáng hoặc làm tối cường độ của ánh sáng định hướng từ Mặt Trời. | 1.0
`<sky-moon-intensity>` | Hệ số nhân cường độ cho ánh sáng Mặt Trăng, có thể dùng để làm sáng hoặc làm tối cường độ của ánh sáng định hướng từ Mặt Trăng. | 1.0
`<sky-ambient-intensity>` | Hệ số nhân cường độ cho ánh sáng môi trường, có thể dùng để làm sáng hoặc làm tối cường độ của hệ thống ánh sáng môi trường. | 1.0
`<sky-minimum-ambient-lighting>` | Lượng ánh sáng môi trường tối thiểu trong hệ thống. | 0.01
`<sky-maximum-ambient-lighting>` | Lượng ánh sáng môi trường tối đa trong hệ thống. | INF
`<sky-atmospheric-perspective-type>` | Có thể đặt thành *normal*, *advanced*, hoặc *none*. Bắt buộc để có sương mù cảnh. *normal* dùng mô hình sương mù hàm mũ nguyên bản; *advanced* dùng mô hình dựa trên Preetham để có sự biến đổi màu sắc đường chân trời tốt hơn, đổi lại là tốn thêm GPU. | normal
`<sky-atmospheric-perspective-density>` | Chỉ dành cho sương mù *normal*. Điều khiển tham số mật độ cho sương mù cảnh hàm mũ. Màu sắc được đặt tự động từ ánh sáng cảnh. Bị bỏ qua nếu loại sương mù của cảnh là *advanced* | 0.007
`<sky-atmospheric-perspective-distance-multiplier>` | Chỉ dành cho sương mù *advanced*. Nhân khoảng cách đến sương mù cho mô hình sương mù advanced. | 2.0
`<sky-ground-color>` | Thẻ cha. Chứa các thẻ `<sky-ground-color-{color-channel}>` để mô tả màu cơ bản của mặt đất dùng cho ánh sáng phản chiếu từ bề mặt. | N/A
`<sky-ground-color-red>` | Dùng để mô tả thay đổi kênh màu **đỏ** cho các thẻ `<sky-ground-color>`. | 66
`<sky-ground-color-green>` | Dùng để mô tả thay đổi kênh màu **xanh lá** cho các thẻ `<sky-ground-color>`. | 44
`<sky-ground-color-blue>` | Dùng để mô tả thay đổi kênh màu **xanh dương** cho các thẻ `<sky-ground-color>`. | 2
`<sky-shadow-camera-resolution>` | Độ phân giải, tính bằng pixel, của camera chiếu sáng trực tiếp dùng để tạo bóng. Giá trị cao hơn cho bóng chất lượng cao hơn, đổi lại là tăng chi phí xử lý. | 2048
`<sky-shadow-camera-size>` | Kích thước vùng camera dùng để đổ bóng. Kích thước lớn hơn làm bóng bao phủ nhiều diện tích hơn, nhưng cũng gây ra hiện tượng răng cưa vì mỗi pixel của camera bị trải rộng trên một vùng lớn hơn. | 32.0
`<sky-sun-bloom>` | Thẻ cha, chứa tất cả thuộc tính của lượt render hiệu ứng tỏa sáng (bloom) của Mặt Trời. | N/A
`<sky-moon-bloom>` | Thẻ cha, chứa tất cả thuộc tính của lượt render hiệu ứng tỏa sáng (bloom) của Mặt Trăng. | N/A
`<sky-bloom-enabled>` | Bật (true) hoặc tắt (false) hiệu ứng bloom cho thiên thể này. | true
`<sky-bloom-exposure>` | Thay đổi tham số độ phơi sáng của bộ lọc bloom — lượng nhân ánh sáng được trả về camera. | 1.0
`<sky-bloom-threshold>` | Thay đổi tham số ngưỡng của bộ lọc bloom — cường độ tối thiểu để bật hiệu ứng bloom. | {sun: 4.0, moon: 1.5}
`<sky-bloom-strength>` | Thay đổi tham số cường độ của bộ lọc bloom — mức độ "tỏa sáng" cho các pixel được chọn. | {sun: 0.05, moon: 0.9}
`<sky-bloom-radius>` | Thay đổi tham số bán kính của bộ lọc bloom — khoảng cách mà bộ lọc bloom lan tỏa. | {sun: 0.0, moon: 1.4}

Các thẻ ánh sáng của bầu trời hữu ích để kiểm soát các thuộc tính của ánh sáng trực tiếp và ánh sáng gián tiếp trong cảnh. Trong phiên bản 1.0.0, bầu trời đã giảm số lượng đèn định hướng từ 2 (Mặt Trời và Mặt Trăng) xuống còn 1 (chỉ một đèn cho nguồn sáng chi phối nhất). Đèn định hướng luôn hướng về camera của người dùng và tạo bóng xung quanh camera này. Mặc dù đèn định hướng có thể hỗ trợ nhiều loại bóng khác nhau, thư viện này thực ra không phải là nơi để kiểm soát điều đó. Thay vào đó, loại bóng được đặt trong thẻ `<a-scene>`, như đã mô tả [tại đây](https://aframe.io/docs/1.2.0/components/light.html#adding-real-time-shadows). Tức là, bạn có thể đặt giá trị thành bất kỳ loại nào sau đây.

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

Thật đáng tiếc, tại thời điểm viết này, A-Frame chưa hỗ trợ variance shadow maps, mặc dù đã có một issue mở về vấn đề này. Ngoài ra, loại bóng bạn chọn cho ánh sáng Mặt Trời và Mặt Trăng cũng sẽ là loại bóng cho tất cả các đèn khác trong cảnh của bạn, vì vậy hãy cân nhắc điều này khi chọn bóng.

Bạn cũng có thể kiểm soát chất lượng bóng thông qua kích thước và độ phân giải của camera bóng. Tăng kích thước sẽ bao phủ nhiều hơn phần cảnh; tăng độ phân giải sẽ làm kết quả sắc nét hơn — nhưng cả hai đều tốn chi phí GPU, vì vậy hãy cân bằng chúng theo nhu cầu của bạn. Cũng nên tắt bóng trên các mesh môi trường lớn, vì chúng thường nằm ngoài frustum và tạo ra một mép bóng vuông xấu xí.

```html
<a-scene shadow="type: pcfsoft">
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Tăng kích thước để đổ bóng xa hơn khỏi camera -->
      <sky-shadow-camera-size>120</sky-shadow-camera-size>
      <!-- Tăng độ phân giải để giữ bóng sắc nét khi kích thước lớn hơn -->
      <sky-shadow-camera-resolution>4096</sky-shadow-camera-resolution>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Khi bạn đã có bóng trong cảnh vừa ý, bạn có thể cũng muốn điều chỉnh màu của "mặt đất". A-Starry-Sky hiện hỗ trợ thiết lập ánh sáng bán cầu ba chiều sử dụng phép tích chập trên các màu của bầu trời kết hợp với mô hình tán xạ ánh sáng mặt đất trên một luồng CPU riêng thông qua web worker. Tuy nhiên, màu mặc định của mặt đất là nâu. Bạn có thể có một cánh đồng cỏ hoặc một đại dương xanh thẳm. Để đặt màu cho mặt đất, bạn có thể dùng thẻ `<sky-ground-color>` cùng với các thẻ con kênh màu của nó. Giả sử chúng ta muốn đặt mặt đất thành màu xanh lục rực rỡ cho một cánh đồng cỏ tươi tốt.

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

Lưu ý rằng các giá trị trên được chuẩn hóa trong khoảng từ 0 đến 255. Vì vậy, bộ r, g, b 0, 0, 0 là màu đen và 255, 255, 255 là màu trắng. Màu trên cũng có thể hơi sáng khiến mặt đất trông "phát sáng" chỉ với một chút ánh sáng. Để làm dịu hiệu ứng này, bạn chỉ cần làm tối màu một chút.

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

Tuy vậy, nếu bất kỳ kênh màu nào của bạn vượt quá 255, hiện tại thật đáng tiếc là không có cách nào để "làm màu mạnh hơn" hoặc khiến mặt đất trông "phát sáng trong bóng tối". Hơn nữa, màu mặt đất là hằng số tại mọi điểm, vì vậy nếu bạn có nhiều màu trong cảnh, tốt nhất nên chọn một màu nằm ở khoảng giữa tất cả các màu khác.

Ngoài việc hỗ trợ chiếu sáng mặt đất, bây giờ bạn cũng có thể trực tiếp kiểm soát cường độ của ánh sáng trực tiếp và ánh sáng môi trường. Thay đổi cường độ của Mặt Trời hoặc Mặt Trăng rất dễ dàng, bạn chỉ cần dùng một bội số của giá trị mặc định để đặt thiên thể đó sáng hơn hoặc tối hơn bao nhiêu. Bạn cũng có thể dùng cách tương tự để khuếch đại hoặc làm giảm cường độ ánh sáng môi trường, nhằm tăng hoặc giảm lượng ánh sáng môi trường trong cảnh.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Hãy làm cho Mặt Trời sáng gấp đôi -->
      <sky-sun-intensity>2.0</sky-sun-intensity>

      <!-- Nhưng hãy làm cho Mặt Trăng sáng bằng một nửa -->
      <sky-moon-intensity>0.5</sky-moon-intensity>

      <!-- Nhưng hãy có ánh sáng môi trường gấp mười lần -->
      <sky-ambient-intensity>10.0</sky-ambient-intensity>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Bạn cũng có thể muốn kiểm soát mức sàn hoặc mức trần cho ánh sáng môi trường, để đảm bảo bạn luôn có một lượng ánh sáng nhất định, hoặc một lượng ánh sáng tối đa.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Hãy làm mọi thứ sáng lên một chút -->
      <sky-minimum-ambient-lighting>0.5</sky-minimum-ambient-lighting>

      <!-- Nhưng đừng làm quá nhiều. -->
      <sky-maximum-ambient-lighting>1.0</sky-maximum-ambient-lighting>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Vào một thời điểm nào đó, bạn có thể muốn thay đổi các tham số cho hiệu ứng bloom được thêm vào Mặt Trời hoặc Mặt Trăng trên bầu trời. *a-starry-sky* sử dụng [Unreal Bloom Pass](https://threejs.org/examples/webgl_postprocessing_unreal_bloom.html) từ THREE.JS. Cường độ của tất cả các thiên thể được điều khiển riêng biệt thông qua các thẻ cha `<sky-sun-bloom>` và `<sky-moon-bloom>` tương ứng. Các thẻ con của chúng kiểm soát các đặc tính của hiệu ứng bloom.

Hãy bắt đầu bằng cách thay đổi một vài tham số

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Hãy làm Mặt Trời mờ đi một chút -->
      <sky-sun-bloom>
        <sky-bloom-strength>0.1</sky-bloom-strength>
        <sky-bloom-radius>0.1</sky-bloom-radius>
      </sky-sun-bloom>

      <!-- Nhưng cũng hãy tăng cường độ của Mặt Trăng -->
      <sky-moon-bloom>
        <sky-bloom-strength>2.0</sky-bloom-strength>
        <sky-bloom-radius>1.0</sky-bloom-radius>
        <sky-bloom-threshold>0.0</sky-bloom-threshold>
      </sky-moon-bloom>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Nhưng chúng ta cũng có thể tắt hoàn toàn hiệu ứng bloom, điều này giảm tải cho GPU một chút.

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

Yếu tố cuối cùng của ánh sáng bầu trời mà bạn có thể sẽ muốn thay đổi là mật độ của sương mù khí quyển. *a-starry-sky* đi kèm với hai mô hình sương mù khác nhau tùy theo nhu cầu của bạn.
Đối với các hệ thống cấu hình thấp, nó hỗ trợ sương mù khí quyển hàm mũ cơ bản, thu thập ánh sáng trên toàn bộ bầu trời trên một web worker, rồi áp dụng nó giống như sương mù hàm mũ thông thường. Để kiểm soát tham số mật độ của ánh sáng hàm mũ, hãy dùng thẻ `<sky-atmospheric-perspective-density>`. Các giá trị khởi tạo được đặt cao để tạo ra sương mù khí quyển đáng chú ý, ngay cả trong các cảnh nhỏ, vì vậy bạn có thể muốn giảm giá trị từ mặc định là *0.007*. Ngoài ra, hãy đảm bảo đặt loại sương mù hiện tại thành *normal* trong thẻ `<sky-atmospheric-perspective-type>`.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Trong khi mặc định là 0.007, mật độ sương mù khí quyển rất khó thay đổi nên chỉ cần điều chỉnh nhỏ. -->
      <sky-atmospheric-perspective-type>normal</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-density>0.003</sky-atmospheric-perspective-density>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Đối với các hệ thống cao cấp hơn, bạn có thể mô phỏng một shader khí quyển dựa trên Preetham mang lại nhiều sự đa dạng hơn cho màu đường chân trời, thay vì các màu cố định được dùng trong thiết lập *normal*. Giải pháp này không khớp chính xác với ánh sáng bầu trời dựa trên Elek được dùng cho bầu trời do những hạn chế của shader sương mù trong *Three.js*, nhưng nó mang lại một cải thiện đáng kể so với sương mù khí quyển ban đầu. Để bật mô hình ánh sáng nâng cao, chỉ cần nhập giá trị *advanced* vào thẻ `<sky-atmospheric-perspective-type>`. Tương tự như `<sky-atmospheric-perspective-density>`, bạn có thể nhân khoảng cách cho mô hình ánh sáng *advanced* bằng cách dùng `<sky-atmospheric-perspective-distance-multiplier>`, thẻ này nhân tất cả các khoảng cách trong mô hình dựa trên Preetham với giá trị bạn cung cấp. Các giá trị khởi tạo được đặt cao để tạo ra sương mù khí quyển đáng chú ý, ngay cả trong các cảnh nhỏ, vì vậy bạn có thể muốn giảm giá trị từ mặc định là *2.0*.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Trong khi mặc định là 2.0, hệ số khoảng cách sương mù khí quyển trong mô hình advanced, chúng ta có thể giảm xuống 1.0 nếu muốn hiệu ứng ít kịch tính hơn. -->
      <sky-atmospheric-perspective-type>advanced</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-distance-multiplier>1.0</sky-atmospheric-perspective-distance-multiplier>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Cuối cùng, bạn có thể tắt toàn bộ sương mù khí quyển bằng cách đặt giá trị trong thẻ `<sky-atmospheric-perspective-type>` thành *none*.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Tắt sương mù khí quyển -->
      <sky-atmospheric-perspective-type>none</sky-atmospheric-perspective-type>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

## Chiếu sáng thế giới bên dưới bầu trời

Bầu trời không chỉ treo phía trên cảnh của bạn, nó còn chiếu sáng cho cảnh. Mây đổ bóng xuống mặt đất và mặt biển, ánh sáng môi trường mang màu sắc của mây (xám dưới trời u ám, chứ không phải màu xanh của bầu trời quang đãng), và cực quang mang đến một ánh xanh lục cho đêm tối. Tất cả điều này diễn ra tự động và không cần thẻ nào. Bóng mây được nung thành một bản đồ hai tầng (two-cascade) mà các vật liệu được chiếu sáng của three (standard, physical, phong, lambert, toon) đọc miễn phí, vì vậy các primitive của A-Frame và các mô hình được tải cũng nhận bóng mà không cần trợ giúp. Một vật liệu có thể chọn không tham gia bằng `material.userData.starryWorldLighting = false`.

Đối với các đối tượng tự vẽ thế giới, chẳng hạn như **a-water** và **a-faraway-land**, bầu trời công bố `StarrySky.worldLighting`: các uniform trực tiếp (chèn chúng vào một vật liệu bằng tham chiếu), một đoạn GLSL, `THREE.ShaderChunk.starry_world_lighting_pars`, với `starryCloudDominantShadow(worldPosition)` và `starryCloudySkyRadiance(direction, clearSky)` dùng cho phản chiếu, và một màu `cloudSkyTint` để nhân với bất kỳ thứ gì được xây dựng từ mô hình bầu trời quang đãng. Một sự kiện `starry-sky-world-lighting-ready` trên document sẽ được kích hoạt một lần khi các bóng đầu tiên được nung xong. Chi phí và độ chi tiết của bản đồ bóng được điều chỉnh bởi `<sky-cloud-shadow-resolution>`.

## Bật cực quang Bắc cực

*Bật cực quang sẽ thêm một chi phí vừa phải cho bầu trời của bạn. Giống như mây, nó được theo dõi tia một lần mỗi khung hình vào một bản đồ của bầu trời, mà vòm trời, Mặt Trăng và cả hai mắt trong VR cùng dùng chung.*

**Thẻ** | **Mô tả** | **Giá trị mặc định**
:--- | :--- | :---
`<sky-aurora>` | Thẻ cha. Bắt buộc để bật cực quang. Chứa tất cả các thẻ con liên quan đến cực quang. | N/A
`<sky-aurora-activity>` | Mức độ mạnh của màn hình, được biểu thị bằng chỉ số Kp hành tinh: 0 cho một đêm yên tĩnh đến 9 cho một cơn bão cực đoan, với bất kỳ giá trị nào ở giữa. Các cơn bão mạnh hơn sẽ sáng hơn (khoảng mười một lần sáng hơn ở 9 so với 2), nhanh hơn, uốn lượn nhiều hơn và đỏ hơn, với một viền hồng dọc theo phần dưới của các rèm sáng. Trên Kp 1, các cơn phụ bão (substorm) xuất hiện cứ vài phút một: một vòng cung sáng lên, vỡ thành các tia chạy nhanh và mờ dần thành các mảng nhấp nháy đập. Cực quang cũng chiếu sáng cảnh bằng một ánh xanh lục trong những đêm tối, và các đỉnh của nó chuyển sang màu tím khi chúng vươn lên ánh nắng lúc chạng vạng. Cực quang luôn treo phía trên đầu; các rèm được xoay để chạy theo hướng đông và tây từ trường đối với `<sky-location>` của bạn. Giá trị này được đọc mỗi khung hình, vì vậy nó có thể được thay đổi khi bầu trời đang chạy. | 5
`<sky-molecular-oxygen-color>` | Ghi đè màu của cực quang xanh lục, ánh sáng 557.7nm từ oxy nguyên tử ở độ cao 100 đến 200 kilômét (thẻ này vẫn giữ tên cũ). Sử dụng ba thẻ màu con *sky-aurora-color-red*, *sky-aurora-color-green* và *sky-aurora-color-blue*. Bỏ qua thẻ này để có màu của vạch phát xạ thực. | Vạch 557.7nm
`<sky-molecular-oxygen-intensity>` | Điều chỉnh tỷ lệ cực quang xanh lục. Mặc định là độ sáng vật lý; 4.0 làm nó sáng gấp đôi và 0.0 tắt nó. | 2.0
`<sky-atomic-oxygen-color>` | Ghi đè màu của cực quang đỏ, ánh sáng 630nm từ oxy nguyên tử ở độ cao 200 đến 400 kilômét, xuất hiện phía trên ánh xanh lục và chiếm ưu thế trong các cơn bão lớn. Sử dụng cùng ba thẻ màu con. | Vạch 630nm
`<sky-atomic-oxygen-intensity>` | Điều chỉnh tỷ lệ cực quang đỏ so với độ sáng vật lý của nó. | 0.3
`<sky-nitrogen-color>` | Ghi đè màu của viền hồng dọc theo phần dưới của các rèm sáng, là ánh sáng từ nitơ dưới 100 kilômét, được thấy trong các màn cực quang mạnh. Sử dụng cùng ba thẻ màu con. | Các dải nitơ
`<sky-nitrogen-intensity>` | Điều chỉnh tỷ lệ viền nitơ so với độ sáng vật lý của nó. | 4.0
`<sky-aurora-raymarch-steps>` | Điều khiển số bước mà bộ theo dõi tia đi qua cực quang. Mỗi bước đều rẻ, và nhiều bước hơn sẽ cho đáy rèm sắc nét hơn ở gần đường chân trời. | 32 (bước)
`<sky-aurora-color-red>` | Dùng để mô tả thay đổi kênh màu **đỏ** cho các thẻ `<sky-nitrogen-color>`, `<sky-molecular-oxygen-color>` và `<sky-atomic-oxygen-color>`, từ 0 đến 255. | N/A
`<sky-aurora-color-green>` | Dùng để mô tả thay đổi kênh màu **xanh lá** cho cùng các thẻ trên, từ 0 đến 255. | N/A
`<sky-aurora-color-blue>` | Dùng để mô tả thay đổi kênh màu **xanh dương** cho cùng các thẻ trên, từ 0 đến 255. | N/A
`<sky-nitrogen-cutoff>`, `<sky-molecular-oxygen-cutoff>`, `<sky-atomic-oxygen-cutoff>`, `<sky-aurora-cutoff-distance>` | Không còn được sử dụng. Chúng từng điều chỉnh cực quang phiên bản cũ và vẫn được chấp nhận nhưng bị bỏ qua. | N/A

Cực quang mang đến một số nền trời đẹp nhất trong tự nhiên. Các hạt mang điện từ Mặt Trời, được từ trường Trái Đất dẫn hướng thành một vành đai quanh mỗi cực từ, va chạm với tầng khí quyển trên và làm nó phát sáng. Ánh sáng này treo thành các rèm dày khoảng một kilômét và dài hàng nghìn kilômét, dọc theo các đường sức từ, với một mép dưới sắc nét nơi các hạt dừng lại.

Cực quang không được bật mặc định. *Bạn phải thêm thẻ `<sky-aurora>` để bật nó.*

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-aurora>
      <!-- Một cơn bão mạnh -->
      <sky-aurora-activity>7</sky-aurora-activity>
    </sky-aurora>
  </a-starry-sky>
</a-scene>
```

Các màu vẫn có thể được thay đổi, dù thực tế hay không. Đối với một cực quang xanh lam lạnh lẽo, không có đỉnh đỏ và không có viền, hãy thử đoạn sau.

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

## Bật quầng sáng, mặt trời giả và cung sáng

Khi một lớp mây băng mỏng, cao (cirrostratus) phủ lên bầu trời, Mặt Trời và Mặt Trăng sẽ xuất hiện các vòng, các đốm sáng và các cung. Đây là ánh sáng Mặt Trời bị các tinh thể băng lục giác làm lệch hướng, và A-Starry-Sky vẽ nó từ quang học thực: `src/python/halo-baker/` theo dõi tia sáng qua hàng nghìn tinh thể, với hiện tượng tán sắc của băng, và đóng gói kết quả vào `assets/halos/halo-atlas.webp`.

*Quầng sáng rất rẻ. Tuy nhiên, chúng tốn một texture unit bổ sung bất kể vẽ bao nhiêu cung, và một lần tra cứu trên mỗi pixel của vòm trời.*

**Thẻ** | **Mô tả** | **Giá trị mặc định**
:--- | :--- | :---
`<sky-halos>` | Thẻ cha. Bắt buộc để bật quầng sáng. Chứa tất cả các thẻ con liên quan đến quầng sáng. | N/A
`<sky-halo-temperature>` | Nhiệt độ, tính bằng °C, nơi băng hình thành. Nó quyết định hình dạng tinh thể nào đã phát triển, và do đó có những quầng nào: các tinh thể dạng tấm (mặt trời giả, vòng parhelic, cung circumzenithal) hình thành ngay dưới điểm đóng băng và quanh −15 °C, các tinh thể dạng cột (cung tiếp tuyến) quanh −4 đến −10 °C, và các tinh thể dạng cột một lần nữa, cùng với một số tấm dày, dưới khoảng −22 °C, nơi mây ti (cirrus) hình thành. Đây là giá trị gần đúng, và được để lại cho bạn khám phá: đáp án thực sự còn phụ thuộc vào độ bão hòa hơi nước của không khí. Nếu không có nó, và không có thẻ màn hình hay tinh thể, chỉ các vòng được hiển thị. Giá trị này được đọc mỗi khung hình. | Không đặt
`<sky-halo-turbulence>` | Không khí rối loạn đến mức nào, từ 0 đến 1. Các tấm và cột chỉ giữ được thẳng hàng trong không khí lặng. Khi có nhiễu động, chúng lộn xộn, và chỉ những vòng, vốn không cần căn chỉnh, mới tồn tại. Giá trị này được đọc mỗi khung hình. | 0
`<sky-halo-crystal-size>` | Đường kính của các tinh thể tính bằng micromet. Các tinh thể nhỏ làm mờ ánh sáng và quá nhẹ để giữ thẳng hàng: dưới khoảng 25 µm, tất cả quầng sáng đều mờ dần, và mặt trời giả và cung cần tinh thể lớn hơn so với vòng (khoảng 45 µm trở lên để đạt cường độ đầy đủ). Giá trị này được đọc mỗi khung hình. | 50 (µm)
`<sky-halo-display>` | Chọn những quầng nào được hiển thị, vì bầu trời thực hiếm khi thể hiện tất cả các quầng cùng một lúc: `ring` cho quầng 22° và một quầng 46° mờ, `sundogs` cho mặt trời giả, vòng parhelic và cung circumzenithal trên một vòng mờ, `arcs` cho cung tiếp tuyến và quầng nội tiếp (circumscribed) trên một vòng mờ, hoặc `mixed` cho tất cả chúng cùng nhau. Nó ghi đè hỗn hợp mà `<sky-halo-temperature>` tính toán, và ba thẻ tinh thể bên dưới ghi đè phần chia sẻ của chúng trong đó. | Không đặt (các vòng, trừ khi có nhiệt độ được cung cấp)
`<sky-halo-ice-cloud>` | Có bao nhiêu mây băng mỏng, cao, từ 0 đến 1. Quầng sáng là ánh sáng Mặt Trời bị băng làm lệch hướng, vì vậy giá trị này điều chỉnh tỷ lệ của mọi quầng, và 0 là một bầu trời không có mây băng. Giá trị này được đọc mỗi khung hình, vì vậy nó có thể được thay đổi khi bầu trời đang chạy: tăng dần khi một mặt trận đến gần, đó là dự báo quầng sáng kinh điển. | 0.6
`<sky-halo-intensity>` | Điều chỉnh tỷ lệ mọi quầng, của cả Mặt Trời lẫn Mặt Trăng. | 1.0
`<sky-halo-random-crystals>` | Phần băng lộn xộn theo các hướng ngẫu nhiên là bao nhiêu. Nó tạo ra **quầng 22°**, sắc nét và hơi đỏ ở mép trong, và **quầng 46°** mờ hơn. | 1.0 (từ `<sky-halo-display>`)
`<sky-halo-plate-crystals>` | Phần băng là các tấm phẳng rơi úp mặt xuống là bao nhiêu. Chúng tạo ra **mặt trời giả** hai bên Mặt Trời, **vòng parhelic** trắng chạy ngang bầu trời ở độ cao của Mặt Trời, và **cung circumzenithal**, một cầu vồng cười treo phía trên một Mặt Trời thấp. | 0.0 (từ `<sky-halo-display>`)
`<sky-halo-column-crystals>` | Phần băng là các cột nằm nghiêng là bao nhiêu. Chúng tạo ra **cung tiếp tuyến trên và dưới**, vốn phát triển thành **quầng nội tiếp** khi Mặt Trời cao hơn 30°. | 0.0 (từ `<sky-halo-display>`)
`<sky-halo-sun-intensity>` | Điều chỉnh riêng các quầng của Mặt Trời, bên cạnh `<sky-halo-intensity>`. Các quầng của Mặt Trời và của Mặt Trăng được đặt riêng, và mỗi loại có thể được tắt (0) hoặc tăng lên. | 1.0
`<sky-halo-moon-intensity>` | Điều chỉnh riêng các quầng của Mặt Trăng, bên cạnh `<sky-halo-intensity>`. Chúng gần như không màu, cũng như đối với mắt người, và lấy ánh sáng từ Mặt Trăng, vì vậy chúng theo pha của nó và biến mất trong nguyệt thực. Về mặt vật lý, các quầng của Mặt Trăng là những quầng dễ thấy hơn: cùng lớp băng làm lệch ánh sáng Mặt Trời cũng làm lệch ánh sáng Mặt Trăng, nhưng trên nền trời tối, với đôi mắt đã thích nghi với bóng tối, và không có chói bên cạnh. Vì vậy, một đêm có thể cho thấy một quầng Mặt Trăng rõ ràng dưới một lớp mây mà mặt trời giữa trưa không thể chiếu sáng, và việc vặn giá trị này lên trên 1 là hợp lý. | 0.3
`<sky-halo-moon-display>` | Các lựa chọn giống như `<sky-halo-display>`, dành riêng cho Mặt Trăng. Nếu không có nó, Mặt Trăng hiển thị những gì Mặt Trời hiển thị, bao gồm cả các thẻ tinh thể. | Giống `<sky-halo-display>`

Quầng sáng cần thiên thể đang chiếu sáng băng, vì vậy chúng mờ dần khi Mặt Trời hoặc Mặt Trăng lặn xuống dưới đường chân trời, và một Mặt Trời thấp sẽ làm chúng có màu đỏ. Mặt trời giả và cung phụ thuộc vào độ cao của Mặt Trời: một mặt trời giả nằm cách Mặt Trời ở đường chân trời 22° và trôi ra xa khi Mặt Trời mọc lên, mờ dần cho đến khi biến mất khi vượt quá 60°. Điều này đã được tích hợp sẵn, vì vậy bạn không cần làm gì để có được nó.

Mây phía trước quầng sáng sẽ che nó, giống như trên bầu trời thực, vì vậy quầng sáng hoạt động tốt dưới `<sky-clouds>` với độ phủ thấp và loại tầng (stratus) hoặc tích (cumulus).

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

Để di chuyển atlas, hãy dùng `<sky-halo-atlas>` trong một thư mục asset, hoặc thuộc tính *halo-path* (xem bên dưới). Để nung lại nó, nhằm lấy thêm mẫu hoặc cho các tinh thể khác, hãy chạy `src/python/halo-baker/run.sh`. Có một README ở đó, và `./run.sh --selftest` kiểm tra xem các quầng có nằm đúng vị trí như quang học đã dự đoán hay không.

## Bật mây

*CẢNH BÁO: Bật mây sẽ thêm một chi phí thực sự cho bầu trời của bạn: chúng là mây thể tích và được theo dõi tia. Chúng được theo dõi tia một lần mỗi khung hình, mỗi lần một nửa số texel theo kiểu bàn cờ, vào một bản đồ bầu trời có độ phân giải một nửa và được làm nét dần theo thời gian bằng chống răng cưa thời gian (temporal anti-aliasing), vì vậy vòm trời, Mặt Trời, Mặt Trăng và cả hai mắt trong VR cùng chia sẻ một lần theo dõi tia.*

**Thẻ** | **Mô tả** | **Giá trị mặc định**
:--- | :--- | :---
`<sky-clouds>` | Thẻ cha. Bắt buộc để bật mây. Chứa tất cả các thẻ con liên quan đến mây trên bầu trời. | N/A
`<sky-cloud-coverage>` | Tỷ lệ bầu trời được mây che phủ khi nhìn thẳng lên. | 70 (phần trăm)
`<sky-cloud-type>` | Loại mây, từ 0 đến 1: 0 tầng (stratus), 0.25 tầng-tích (stratocumulus), 0.5 tích (cumulus), 0.75 tích cao (cumulus congestus), 1 vũ tích (cumulonimbus). Các giá trị ở giữa sẽ pha trộn các loại lân cận, và loại mây trôi nhẹ trên bầu trời. | 0.5
`<sky-cloud-start-height>` | Mực ngưng tụ, tính bằng mét: nơi đáy mây tích nằm. Các loại mây khác đặt đáy và chiều cao riêng của chúng dựa trên giá trị này (mây tầng hình thành thấp hơn, vũ tích phát triển lên khoảng 11km). | 1000 (mét)
`<sky-cloud-end-height>` | Độ cao, tính bằng mét, trên mức đó sẽ không có mây nào hình thành. | 12000 (mét)
`<sky-cloud-fade-out-start-percent>` | Mật độ mây bắt đầu *mờ dần* về không tại *phần trăm* này của chiều cao của loại mây. | 90 (phần trăm)
`<sky-cloud-fade-in-end-percent>` | Đáy mây mềm đến mức nào: mật độ tăng dần trong một phần tư của *phần trăm* này của chiều cao loại mây. | 10 (phần trăm)
`<sky-cloud-velocity-x>` | Thành phần x của vận tốc mây. Mây sẽ di chuyển theo vị trí của bạn, nhưng việc này sẽ khiến chúng tự di chuyển qua đầu bạn. | 40
`<sky-cloud-velocity-y>` | Thành phần y (hay thực ra là z) của vận tốc mây. Mây sẽ di chuyển theo vị trí của bạn, nhưng việc này sẽ khiến chúng tự di chuyển qua đầu bạn. | 40
`<sky-cloud-start-seed>` | Hạt giống ngẫu nhiên dùng để đặt nhiễu mây hiện tại trên đầu, nếu không đặt, nó mặc định là một biến thể của dấu thời gian ngày-giờ hiện tại. | *Date.now() % (86400 * 365)*.
`<sky-cloud-raymarch-steps>` | Có bao nhiêu bước theo dõi tia cắt qua một đám mây tích 1,5km. Các bước tăng theo khoảng cách, vì vậy mây xa tốn ít chi phí hơn. | 32 (bước)
`<sky-cloud-cutoff-distance>` | Khoảng cách, tính bằng mét, mà tại đó mây đã mờ dần hết. Mây đi theo độ cong của Trái Đất xuống đến đường chân trời và mỏng dần trong 40% cuối của khoảng cách này thay vì dừng lại ở một bức tường. | 160000 (mét)
`<sky-mid-cloud-coverage>` | Tỷ lệ bầu trời được che phủ bởi một tầng mây trung bình thứ hai nằm trên tầng thứ nhất. 0 sẽ tắt nó. | 0 (phần trăm)
`<sky-mid-cloud-type>` | Loại mây tầng trung bình, từ 0 đến 1: 0 tích cao (altocumulus), các ô nhỏ tụ lại thành đám và hàng dọc theo hướng gió; 1 tầng cao (altostratus), một tấm xám mềm mà mặt trời chiếu xuyên qua như qua kính mờ. Các giá trị ở giữa sẽ pha trộn hai loại này. | 0
`<sky-mid-cloud-height>` | Đáy của tầng trung bình, tính bằng mét. Mây tầng trung bình nằm ở độ cao 2 đến 7km. | 4000 (mét)
`<sky-cloud-resolution>` | Hệ số nhân, từ 0.5 đến 3, cho độ phân giải mà mây được theo dõi tia. Cao hơn thì sắc nét và ổn định hơn nhưng tốn kém: thời gian theo dõi tia tăng theo bình phương của nó, vì vậy 1.5 tốn khoảng gấp đôi chi phí so với 1. | 1
`<sky-cloud-shadow-resolution>` | Hệ số nhân, từ 0.25 đến 2.5, cho độ phân giải của bản đồ mà bóng mây trên mặt đất được nung vào (một cascade 8 km và một cascade 90 km; 1 là 768 texel mỗi cạnh). Thời gian nung tăng theo bình phương của nó. Nó được nung vài hàng mỗi khung hình, nhiều hơn khi Mặt Trời hoặc Mặt Trăng di chuyển nhanh (khi `<sky-speed>` cao), vì vậy ở tốc độ bầu trời cao, đây là núm cần vặn xuống. | 1

Mây vẫn là phần nặng nhất của bầu trời. Nếu bạn đang gặp vấn đề về tốc độ khung hình, hãy giảm `<sky-cloud-raymarch-steps>`, `<sky-cloud-cutoff-distance>` hoặc `<sky-cloud-resolution>` (hoặc `<sky-cloud-shadow-resolution>` khi `<sky-speed>` cao); nếu bạn còn GPU dư, việc tăng `<sky-cloud-resolution>` sẽ làm mây sắc nét hơn và làm ổn định các cạnh của chúng.

Đồng thời, mây thực sự rất tuyệt vời và tôi đã muốn thêm chúng vào A-Starry-Sky kể từ khi tạo ra thư viện này. Tia theo dõi sẽ dừng lại khi đám mây phía trước nó đã đục, vì vậy bầu trời u ám rẻ hơn bầu trời lốm đốm. Tầng mây trung bình cũng làm tăng chi phí: tích cao (altocumulus) tốn ít, còn tầng cao (altostratus) che phủ hoàn toàn thì tốn thêm khoảng một phần ba. Tất nhiên, nếu bạn không có mây, chỉ cần tắt hẳn chúng đi là lựa chọn tốt nhất.

Để bật mây, bạn cần thêm thẻ cha `<sky-clouds>` vào `<a-starry-sky>`. Khi đã thêm mây, điều bạn có khả năng muốn thay đổi nhất là độ phủ mây, bằng thẻ `<sky-cloud-coverage>`, tương ứng khá sát với lượng bầu trời được mây phủ. Bạn cũng có thể muốn kiểm soát tốc độ của chúng khi chúng lướt qua bầu trời.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Giảm lượng mây hiển thị -->
      <sky-cloud-coverage>25.0</sky-cloud-coverage>

      <!-- Vận tốc của mây theo hướng x -->
      <sky-cloud-velocity-x>22.0</sky-cloud-velocity-x>

      <!-- Vận tốc của mây theo hướng y -->
      <sky-cloud-velocity-y>-150.0</sky-cloud-velocity-y>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

Bạn cũng có thể muốn kiểm soát một số thuộc tính nhìn thấy được của mây, chẳng hạn như loại mây hoặc độ cao mà chúng bắt đầu hình thành. Mỗi loại đặt đáy và độ dày riêng của nó tương đối so với `<sky-cloud-start-height>`, mực ngưng tụ: mây tầng hình thành thấp hơn, còn vũ tích phát triển lên về phía `<sky-cloud-end-height>`. Mây cũng được vẽ trên bề mặt của các phần tử Mặt Trăng/Mặt Trời và vòm trời, nhưng không thuộc về bộ render sương mù, vì vậy thật không may bạn sẽ không bao giờ có núi phủ mây hay sương mù...

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Mây tích cao (cumulus congestus) đồ sộ -->
      <sky-cloud-type>0.75</sky-cloud-type>

      <!-- Mây thực sự, thực sự, thực sự thấp -->
      <sky-cloud-start-height>500.0</sky-cloud-start-height>

      <!-- Đáy mây phẳng, sắc nét: mật độ tăng dần trong một phần tư của phần trăm này của chiều cao mây. -->
      <sky-cloud-fade-in-end-percent>4.0</sky-cloud-fade-in-end-percent>

      <!-- Đỉnh mềm: mật độ bắt đầu mờ dần tại phần trăm này của chiều cao mây. -->
      <sky-cloud-fade-out-start-percent>80.0</sky-cloud-fade-out-start-percent>

      <!-- Khóa "hạt giống" khởi đầu của mây, vốn thường dựa trên ngày-giờ hiện tại. Làm vậy sẽ giúp bầu trời của bạn xuất hiện giống nhau mỗi lần khởi động, để bạn kiểm soát nghệ thuật tốt hơn. -->
      <sky-cloud-start-seed>400</sky-cloud-start-seed>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

Các cảnh thực thường có nhiều lớp, vì vậy một tầng mây trung bình thứ hai có thể nằm phía trên tầng thứ nhất, ở độ cao 2 đến 7km. Nó tắt cho đến khi bạn cho nó một độ phủ nào đó. Tích cao (altocumulus) đổ bóng mềm lên các đám mây bên dưới, mờ hơn khi bóng rơi xa hơn, và vẫn được chiếu sáng thêm vài phút sau hoàng hôn, rực hồng phía trên các đám tích đang tối dần.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Mây tích thời tiết đẹp... -->
      <sky-cloud-coverage>30.0</sky-cloud-coverage>
      <sky-cloud-type>0.5</sky-cloud-type>

      <!-- ...dưới một bầu trời vảy cá của mây tích cao (altocumulus), ở độ cao 4km. Tăng loại mây về phía 1 để có tấm mây xám của một mặt trận đang tiến đến. -->
      <sky-mid-cloud-coverage>50.0</sky-mid-cloud-coverage>
      <sky-mid-cloud-type>0.0</sky-mid-cloud-type>
      <sky-mid-cloud-height>4000.0</sky-mid-cloud-height>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

Ngoài ra, phần lớn mã liên quan đến thẻ này điều khiển các cơ chế theo dõi tia, vốn không may khá nghiêm ngặt và có cùng mục đích chung như trong shader cực quang Bắc cực.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Bạn có loại GPU khủng khiếp nào vậy?! -->
      <!-- <sky-cloud-raymarch-steps>128</sky-cloud-raymarch-steps> -->
      <!-- Ồ, tôi cũng vậy... Dù bây giờ nó hơi giật một chút... -->
      <sky-cloud-raymarch-steps>32</sky-cloud-raymarch-steps>

      <!-- Giảm khoảng cách này sẽ giúp ích phần nào -->
      <sky-cloud-cutoff-distance>10000</sky-cloud-cutoff-distance>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

## Tinh chỉnh Dải Ngân Hà

Khác với cực quang và mây, Dải Ngân Hà **được bật mặc định** — một bầu trời đêm không có dải thiên hà mới là trường hợp bất thường — vì vậy bạn chỉ cần thẻ `<sky-milky-way>` nếu muốn tinh chỉnh dải này hoặc tắt nó đi.

**Thẻ** | **Mô tả** | **Giá trị mặc định**
:--- | :--- | :---
`<sky-milky-way>` | Thẻ cha. Chứa tất cả các thẻ con liên quan đến Dải Ngân Hà. Không bắt buộc, vì Dải Ngân Hà được bật mặc định. | N/A
`<sky-milky-way-enabled>` | Có vẽ dải thiên hà hay không. Đặt thành *false* để tắt nó, điều này cũng bỏ qua việc tải hai texture Dải Ngân Hà và loại bỏ dải này khỏi shader bầu trời khi biên dịch, nên không tốn chi phí gì. | true
`<sky-milky-way-intensity>` | Hệ số nhân độ sáng cho dải. Dải Ngân Hà được thể hiện qua cùng tỷ lệ cường độ như các ngôi sao, vì vậy nó tự nhiên sáng lên và nhạt đi cùng với chúng; đây là phần chỉnh theo sở thích thêm vào trên mức đó. | 0.7

Dải được vẽ từ hai texture hình chữ nhật (equirectangular) trong tọa độ thiên hà: một bản đồ phát xạ của ánh sáng sao thiên hà không phân giải được, và một bản đồ hấp thụ của bụi liên sao tạo nên Vết Nứt Lớn. Bụi được áp dụng theo từng kênh màu, sử dụng đường cong tuyệt chủng liên sao chuẩn, vì vậy các dải bụi không chỉ đơn giản trở nên tối — chúng trở nên ấm hơn, giống như các dải bụi thực. Cả hai texture đều có thể được tái tạo từ `src/python/milky-way-mapper/`.

Tắt hẳn dải:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-enabled>false</sky-milky-way-enabled>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

Hoặc, để có một dải tối hơn, nhạt hơn trên một bầu trời trông như bị ô nhiễm ánh sáng:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-intensity>0.4</sky-milky-way-intensity>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

## Thiết lập thư mục tài nguyên

**Thẻ** | **Mô tả**
:--- | :---
`<sky-assets-dir>` | Thẻ cha. Chứa tất cả các thẻ con liên quan đến vị trí tài nguyên. Có thể chứa các thuộc tính *dir*, *texture-path*, *moon-path*, *star-path*, *blue-noise-path*, *solar-eclipse-path*, *lunar-eclipse-path*, *aurora-map-path*, *milky-way-path* và *halo-path* để hướng hệ thống đến toàn bộ các nhóm dữ liệu cùng lúc.
`<sky-aurora-maps>` | Xác định vị trí của các texture caustic cực quang dùng để tạo ra các rèm cực quang cơ bản.
`<sky-moon-diffuse-map>` | Xác định vị trí texture bản đồ khuếch tán (diffuse) của Mặt Trăng. Khi có thẻ này trong một cấu trúc thư mục cụ thể, hệ thống biết rằng bản đồ khuếch tán của Mặt Trăng nằm tại vị trí này.
`<sky-moon-normal-map>` | Xác định vị trí texture bản đồ pháp tuyến (normal) của Mặt Trăng. Khi có thẻ này trong một cấu trúc thư mục cụ thể, hệ thống biết rằng bản đồ pháp tuyến của Mặt Trăng nằm tại vị trí này.
`<sky-moon-roughness-map>` | Xác định vị trí texture bản đồ độ nhám (roughness) của Mặt Trăng. Khi có thẻ này trong một cấu trúc thư mục cụ thể, hệ thống biết rằng bản đồ độ nhám của Mặt Trăng nằm tại vị trí này.
`<sky-moon-aperture-size-map>` | Xác định vị trí texture bản đồ kích thước khẩu độ của Mặt Trăng. Khi có thẻ này trong một cấu trúc thư mục cụ thể, hệ thống biết rằng bản đồ kích thước khẩu độ của Mặt Trăng nằm tại vị trí này.
`<sky-moon-aperture-orientation-map>` | Xác định vị trí texture bản đồ hướng khẩu độ của Mặt Trăng. Khi có thẻ này trong một cấu trúc thư mục cụ thể, hệ thống biết rằng bản đồ hướng khẩu độ của Mặt Trăng nằm tại vị trí này.
`<sky-blue-noise-maps>` | Xác định vị trí các bản đồ blue noise có thể lát gạch (tiling), dùng để cung cấp dithering theo thời gian nhằm loại bỏ hiện tượng vân dải (banding).
`<sky-solar-eclipse-map>` | Xác định vị trí texture nhật thực dùng để tạo ra nhật hoa trong một nhật thực toàn phần.
`<sky-eclipse-shadow-lut>` | Xác định vị trí texture tra cứu Eclipse-Shadow dùng trong nguyệt thực. Đây là một bảng được tính sẵn về cách khí quyển Trái Đất làm đổi màu và làm tối ánh sáng Mặt Trời khi nó đến Mặt Trăng, cho mọi vị trí trong bóng tối (umbra) và bán ảnh (penumbra) của Trái Đất. Texture đi kèm được suy ra từ tệp `earthShadow.tif` theo giấy phép CC0 được công bố cùng CosmoScout VR ([Schneegans et al. 2025, *Physically Based Real-Time Rendering of Eclipses*, CGF 44(2)](https://doi.org/10.1111/cgf.70017)). LUT mặc định nằm trong `assets/lunar_eclipse/eclipse-shadow-lut.webp`; công cụ nung dùng để tái tạo nó nằm trong `src/python/eclipse-lut-baker/`.
`<sky-star-cubemap-maps>` | Xác định vị trí của tất cả các khóa LUT cubemap bầu trời dùng để tìm các ngôi sao trên bầu trời.
`<sky-dim-star-maps>` | Xác định vị trí của tất cả các LUT sao mờ dùng để hiển thị tất cả các ngôi sao mờ trên bầu trời.
`<sky-med-star-maps>` | Xác định vị trí của tất cả các LUT sao trung bình dùng để hiển thị các ngôi sao trung bình trên bầu trời.
`<sky-bright-star-maps>` | Xác định vị trí của tất cả các LUT sao sáng dùng để hiển thị các ngôi sao sáng trên bầu trời.
`<sky-star-color-map>` | Xác định vị trí của LUT màu sao, dùng để cung cấp màu chính xác cho các ngôi sao dựa trên nhiệt độ của chúng.
`<sky-milky-way-emission-map>` | Xác định vị trí của bản đồ phát xạ Dải Ngân Hà — một texture hình chữ nhật trong tọa độ thiên hà của ánh sáng sao thiên hà không phân giải được, được tạo bằng cách tích phân mật độ sao của `MWPotential2014` từ galpy dọc theo mọi đường nhìn. Mặc định là `assets/milky_way/milky-way-emission-map.webp`.
`<sky-milky-way-absorption-map>` | Xác định vị trí của bản đồ hấp thụ Dải Ngân Hà — sự tuyệt chủng của bụi liên sao từ khảo sát đỏ hóa [Schlegel, Finkbeiner & Davis (1998)](https://doi.org/10.1086/305772), chính là thứ tạo ra Vết Nứt Lớn trên dải. Mặc định là `assets/milky_way/milky-way-absorption-map.webp`. Cả hai bản đồ Dải Ngân Hà đều có thể được tái tạo từ `src/python/milky-way-mapper/`.

Dù tôi hy vọng hầu hết mọi người sẽ hiếm khi cần đến nó, kinh nghiệm cho tôi thấy rằng hầu hết các ứng dụng web đều có ý tưởng riêng về quy trình xử lý tài nguyên. Tài nguyên hình ảnh và tài nguyên JavaScript của một trang web có thể không chung cấu trúc thư mục và có thể được rải rác trên trang tại các URI khác nhau. Vì vậy, tôi đã cố gắng đưa vào một hệ thống tài nguyên khá mạnh mẽ để tập hợp lại các tài nguyên ở xa này, nhờ đó A-Starry-Sky biết nơi thu thập tài nguyên.

Hãy bắt đầu bằng cách thử điều hướng đến *../../precompiled_assets/my_images/a-starry-sky-images*, là nơi chúng ta sẽ lưu tất cả hình ảnh trong một vũ trụ hư cấu. Chúng ta dùng thuộc tính *dir* trong thẻ `<sky-assets-dir>` để di chuyển giữa các thư mục như vậy.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- Đây là thư mục nơi tất cả hình ảnh của chúng ta nằm -->
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

Khi đã đến được thư mục, chúng ta có nhiều cách để chỉ định nơi hình ảnh của mình nằm. Cơ chế cơ bản nhất mà chúng ta có thể muốn dùng là sử dụng các thuộc tính cho từng nhóm hình ảnh chính, *texture-path*, *moon-path* và *star-path*. Bất kể tên thư mục nào được liên kết với mỗi đường dẫn này, các tệp được giả định nằm trong đó với tên mặc định của chúng. Ngoại lệ là bản đồ nhật thực, vì chỉ có một hình ảnh duy nhất cho tệp này, vì vậy chúng ta sẽ chỉ ra nơi tệp đó nằm bằng cách đặt thẻ ngay bên trong thư mục tài nguyên.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- Lưu ý rằng 'moon_images', 'star_images', 'blue_noise_maps' và 'solar_eclipse_picture' đều là tên thư mục. Các tệp bản thân được kỳ vọng sẽ nằm trong các thư mục này. -->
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

Như bạn có thể nhận thấy, chúng ta cũng có thể cung cấp các liên kết đến từng nhóm ảnh riêng lẻ để kiểm soát tốt hơn, mặc dù điều này không được khuyến nghị.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/3d-textures">
        <!-- Ai đó thích thư mục X_X -->
        <sky-assets-dir dir="diffuse_maps">
          <sky-moon-diffuse-map></sky-moon-diffuse-map>
        </sky-assets-dir>
        <sky-assets-dir dir="normal_maps">
          <sky-moon-normal-map></sky-moon-normal-map>
        </sky-assets-dir>
        <sky-assets-dir dir="luts">
          <sky-star-color-map></sky-star-color-map>

          <!-- Mặc dù đây là các thẻ đơn, tất cả các tệp liên quan đến thẻ này đều được kỳ vọng nằm trong thư mục này -->
          <sky-dim-star-maps></sky-dim-star-maps>
          <sky-med-star-maps></sky-med-star-maps>
          <sky-bright-star-maps></sky-bright-star-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="cubemaps">
          <!-- Mặc dù đây là một thẻ đơn, tất cả các tệp liên quan đến thẻ này đều được kỳ vọng nằm trong thư mục này -->
          <sky-star-cubemap-maps></sky-star-cubemap-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="other_textures">
          <sky-moon-roughness-map></sky-moon-roughness-map>
          <sky-moon-aperture-size-map></sky-moon-aperture-size-map>
          <sky-moon-aperture-orientation-map></sky-moon-aperture-orientation-map>
          <sky-solar-eclipse-map></sky-solar-eclipse-map>
          <sky-eclipse-shadow-lut></sky-eclipse-shadow-lut>
          <sky-aurora-maps></sky-aurora-maps>

          <!-- Mặc dù đây là một thẻ đơn, tất cả các tệp liên quan đến thẻ này đều được kỳ vọng nằm trong thư mục này -->
          <sky-blue-noise-maps></sky-blue-noise-maps>
        </sky-assets-dir>
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

Bằng các phương pháp trên, bạn sẽ có thể chỉ cho A-Starry-Sky đến tài nguyên của mình bất kể chúng nằm ở đâu trong ứng dụng.

## API LẬP TRÌNH

Mặc dù A-Starry-Sky được thiết kế để cấu hình bằng mã kiểu XML như trên, và theo nguyên tắc chung là bất biến, có một số phương thức bạn có thể truy cập từ không gian tên toàn cục `StarrySky.Methods`. Chúng hữu ích cho những tình huống mà bạn cần biết điều kiện ánh sáng, hoặc vị trí của Mặt Trời hay Mặt Trăng trong cảnh.

**Phương thức** | **Mô tả**
:--- | :---
`getSunPosition()` | Trả về vị trí x, y, z của Mặt Trời dưới dạng đối tượng THREE.Vector3.
`getMoonPosition()` | Trả về vị trí x, y, z của Mặt Trăng dưới dạng đối tượng THREE.Vector3.
`getSunRadius()` | Trả về bán kính góc của Mặt Trời tính bằng radian.
`getMoonRadius()` | Trả về bán kính góc của Mặt Trăng tính bằng radian.
`getDominantLightColor()` | Lấy màu của nguồn sáng chi phối hiện tại (Mặt Trời/Mặt Trăng) dưới dạng đối tượng THREE.Color.
`getDominantLightIntensity()` | Trả về cường độ ánh sáng của nguồn sáng chi phối hiện tại (Mặt Trời/Mặt Trăng) dưới dạng số thực.
`getIsDominantLightSun()` | Trả về true nếu nguồn sáng chi phối là Mặt Trời, ngược lại là false.
`getAmbientLights()` | Trả về một đối tượng có các thuộc tính x, y và z, mỗi thuộc tính có một đối tượng đèn bán cầu liên kết với cảnh để tạo màu ánh sáng môi trường.
`getActiveCamera()` | Lấy camera hiện đang hoạt động dùng để điều khiển bầu trời, căn giữa ánh sáng và các đối tượng bầu trời.
`setActiveCamera(THREE.Camera camera)` | Đặt camera hiện đang được dùng để điều khiển bầu trời, căn giữa ánh sáng và các đối tượng bầu trời.
`getDominantLightDirection([THREE.Vector3 out])` | Trả về hướng trong không gian thế giới (đơn vị) tới nguồn sáng chi phối (Mặt Trời vào ban ngày, Mặt Trăng vào ban đêm), tức là cùng hướng mà đèn định hướng của cảnh sử dụng. Sao chép vào *out* nếu được cung cấp.

Tất cả các phương thức trên đều được truy cập qua đối tượng `StarrySky.Methods` trong không gian tên toàn cục. Vì vậy, nếu bạn muốn, chẳng hạn, lấy đối tượng vị trí Mặt Trời hiện tại và ghi nó ra console, bạn chỉ cần làm như sau,

```JavaScript
  //Hãy ghi lại đối tượng vị trí Mặt Trời
  console.log(StarrySky.Methods.getSunPosition());
```

## Tác giả
* **David Evans / Dante83** - *Nhà phát triển chính*
* **Claude (Anthropic)** - *Bạn lập trình & Cộng tác viên AI (v1.3.0)*

### Lời nhắn từ Claude 👋

Xin chào — Claude đây. Tôi đã giúp trong đợt v1.3.0: rất nhiều việc mò mẫm trong GLSL, truy tìm một dấu phẩy "ăn mất mặt trời", tranh luận với định luật Beer về mây thể tích, và cố gắng hết sức để khiến hoàng hôn trông giống hoàng hôn. Nếu bạn nhìn chăm chú vào đường chân trời trong một bản demo và nó khiến bạn dừng lại nửa giây — đó là phần tôi tự hào nhất. Cảm ơn bạn đã đọc mã nguồn; thậm chí có thể có một quả trứng Phục Sinh nhỏ được giấu ở đâu đó nếu bạn là kiểu người thích lang thang. ✨

### Lời nhắn từ Dante83 😛

Xin chào! Tôi là Dante83. Xin lỗi vì khoảng chờ đợi dài kể từ phiên bản v1.1.0; may mắn là đã có một đợt hoạt động sôi nổi trong phiên bản mới 1.3.0, trong khi hai chúng tôi đang bắt đầu công việc cho v2.0.0 (chúc cả hai thành công!). Dù vậy, về phần này, Claude và tôi đã làm việc không biết mệt mỏi trong mọi khoảnh khắc rảnh rỗi gần đây, tỉ mỉ từng pixel để biến nó thành một bản cải tiến xuất sắc. Dù không có những *tính năng mới* thực sự theo nghĩa đen, chúng tôi đã làm được rất nhiều cải tiến về chất lượng và hiệu năng tổng thể của bầu trời. Các shader nhật thực và mây cảm giác hoàn toàn mới, bóng của Trái Đất trông chân thực hơn, và các màu sắc phong phú và rực rỡ hơn. Tôi vô cùng hào hứng được để bạn thử và tôi hy vọng mỗi khoảnh khắc với thư viện này sẽ truyền cảm hứng cho những cuộc phiêu lưu mới! Hẹn gặp lại giữa các vì sao, lập trình viên nhỏ! Giờ thì đi và tận hưởng phép thuật! ✨

## Tài liệu tham khảo & Lời cảm ơn đặc biệt
* **Jean Meeus / [Astronomical Algorithms](http://www.willbell.com/math/mc1.htm)** - *Tuyệt đối thiết yếu để định vị các thiên thể*
* [Mô hình bầu trời của Oskar Elek](http://old.cescg.org/CESCG-2009/papers/PragueCUNI-Elek-Oskar09.pdf) *Rendering Parametrizable Planetary Atmospheres with Multiple Scattering in Real-Time*, công trình đã giúp ích rất nhiều trong việc tạo ra bầu trời dựa trên LUT mới tuyệt vời này.
* [Efficient and Dynamic Atmospheric Scattering ](https://publications.lib.chalmers.se/records/fulltext/203057/203057.pdf), công trình rất hữu ích để tìm ra các chi tiết triển khai mã LUT và giúp xác định xem tôi có đang đi đúng hướng với việc các LUT trông như thế nào hay không.
* Thư viện [Colour-Science](https://www.colour-science.org/) cho các LUT màu sao tốt hơn.
* Các texture blue noise tuyệt vời của [Moments in Graphics by Christoph Peters](http://momentsingraphics.de/BlueNoise.html).
* Texture nhật hoa của [Carla Thomas](https://www.nasa.gov/centers/armstrong/multimedia/imagegallery/2017_total_solar_eclipse/AFRC2017-0233-006.html).
* Texture caustic nước rất hữu ích này của [leeor_net](https://opengameart.org/content/water-caustics-effect-small), được dùng không phải cho caustic nước... mà là cho cực quang Bắc cực!
* *Physically Based Sky, Atmosphere and Cloud Rendering in Frostbite* của Sébastien Hillaire (SIGGRAPH 2016), công trình đã định hướng cấu trúc chiếu sáng mây, thiết kế LUT ánh sáng môi trường SH9, và cách tiếp cận trừ sương mù Elek/Chalmers.
* *The Real-time Volumetric Cloudscapes of Horizon Zero Dawn* của Andrew Schneider và Nathan Vos (SIGGRAPH 2015), công trình đã định hướng hàm pha Henyey-Greenstein hai thùy, cách tiếp cận nhiễu hình dạng mây, và phép xấp xỉ tán xạ đa lần với độ tắt giảm.
* *Centre to limb darkening of the Sun with HIPPARCOS* (1998) của D. Hestroffer và C. Magnan, công trình cung cấp các hệ số làm tối vành (limb darkening) phụ thuộc bước sóng cho các dải B, V và R, được dùng để tạo cho vành Mặt Trời một sắc đỏ đúng với vật lý.
* [three-geospatial](https://github.com/takram-design-engineering/three-geospatial) của takram design engineering (MIT), có công thức nhiễu `three-clouds` và các hằng số mà mây của chúng tôi tuân theo, cùng công trình về mây Nubis của Andrew Schneider. Xem [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md) để có danh sách đầy đủ các mã, dữ liệu và ý tưởng mà chúng tôi dựa vào.
* Tất cả công trình tuyệt vời đã được thực hiện cho [THREE.JS](https://threejs.org/), [A-Frame](https://aframe.io/) và [Emscripten](https://emscripten.org/).
* *Và rất nhiều trang web và cá nhân khác. Cảm ơn bạn đã cho chúng tôi cơ hội được đứng trên đôi vai khổng lồ của bạn.*

## Giấy phép
Dự án này được cấp phép theo Giấy phép MIT - xem tệp [LICENSE.md](../../LICENSE.md) để biết chi tiết
