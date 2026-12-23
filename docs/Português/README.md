[🇬🇧 English](../../README.md) · [🌍 Português ▾](../README.md)

# A-Starry-Sky

A-Starry-Sky é uma cúpula celeste para o [A-Frame Web Framework](https://aframe.io/). Ele visa fornecer um componente simples, pronto para uso, que você pode usar para criar belos ciclos de dia e noite em suas criações.

> **Aviso: requer uma GPU potente — não abra em um telefone celular.**

**Requisito de GPU:** seu navegador deve relatar pelo menos 32 unidades de textura (`MAX_TEXTURE_IMAGE_UNITS`). O WebGL2 garante apenas 16, e em um dispositivo com 16 unidades partes da cena não serão desenhadas. Você pode verificar o seu em [webglreport.com](https://webglreport.com/?v=2), em "Max Texture Image Units".

**[Demonstração ao vivo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=today)** — O céu em tempo real com a data de hoje sobre o deserto.

| Exemplo | Descrição |
|:---|:---|
| [Eclipse Solar](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=eclipse) | Eclipse solar total com coroa |
| [Eclipse Lunar](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=lunar-eclipse) | A sombra da Terra sobre a Lua |
| [Estrela de Natal (1226 d.C.)](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=christmas-star) | Grande conjunção de Júpiter e Saturno |
| [Marte](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars) | Atmosfera marciana personalizada |
| [Atmosfera Personalizada](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mie-rayleigh) | Valores diferentes de espalhamento de Mie/Rayleigh |
| [Alta Altitude](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude) | Céu a partir de 20 km de altura |
| [Aurora Boreal](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora) | ⚠️ Intensivo em GPU |
| [Nuvens Leves](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-light) | ⚠️ Intensivo em GPU |
| [Nuvens Médias](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-medium) | ⚠️ Intensivo em GPU |
| [Nuvens Carregadas](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=clouds-heavy) | ⚠️ Intensivo em GPU |
| [Layered Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=layered-clouds) | Cúmulos sob uma camada média de altocúmulos · ⚠️ Intensivo em GPU |
| [Mackerel Sky](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mackerel-sky) | Um lençol ondulado de altocúmulos na luz do fim da tarde · ⚠️ Intensivo em GPU |
| [Overcast](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=overcast) | Estratos baixos sob uma espessa camada de altoestratos · ⚠️ Intensivo em GPU |
| [Building Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=storm) | Nuvens que se erguem até formar uma tempestade · ⚠️ Intensivo em GPU |
| [Sunset Clouds](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sunset-clouds) | O sol poente ilumina duas camadas de nuvens por baixo · ⚠️ Intensivo em GPU |
| [Sundogs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=sundogs) | Parélios e círculo parélico em torno de um sol baixo da manhã |
| [22° Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-22) | O clássico anel de 22° ao redor do sol |
| [Tangent Arcs](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-arcs) | O arco tangente superior e o halo circunscrito |
| [Full Halo Display](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=halo-mixed) | Anel, parélios e arcos de uma só vez |
| [Moon Halo](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=moon-halo) | Um anel de 22° ao redor da lua |
| [Milky Way](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=milky-way) | Uma noite de lua nova com a Via Láctea no alto |
| [Great Aurora Storm](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=aurora-storm) | Uma tempestade geomagnética Kp 9 sobre Fairbanks, no Alasca · ⚠️ Intensivo em GPU |

> **Melhor juntos:** A-Starry-Sky 1.3.0 é lançado junto com **a-water** e **a-faraway-land**, e alguns recursos são feitos para eles. Suas sombras, reflexos e luz do céu são obtidos do céu quando os três estão na página. Tudo no céu funciona por conta própria, mas as **sombras das nuvens no chão e no mar, os reflexos das nuvens, a luz do céu tingida pelas nuvens e a iluminação mundial do céu** (veja [Iluminando o Mundo Abaixo do Céu](#iluminando-o-mundo-abaixo-do-céu)) compensam principalmente quando seu terreno e sua água vêm desses dois. Materiais iluminados do three.js puro e primitivos do A-Frame também recebem as sombras das nuvens, mas apenas a-water e a-faraway-land leem os reflexos das nuvens e o restante.

## Pré-requisitos

Isto foi feito para o [A-Frame Web Framework](https://aframe.io/) versão 1.8.0+. Também requer um navegador compatível com Web XR.

`https://aframe.io/releases/1.8.0/aframe.min.js`

## Instalação

Copie *a-starry-sky.v1.3.1.min.js* e as pastas *assets* e *wasm* para o seu projeto. Adicione os seguintes scripts ao seu HTML — observe que `starry-sky-web-worker.js` **não** está incluído aqui; ele é referenciado diretamente na tag `<a-starry-sky>`.

Compilando a partir do código-fonte: a versão está em `src/python/version.txt` (apenas `1.3.0`). Edite-o e execute `python3 src/python/make-combined.py`. Isso grava os arquivos versionados `.js`/`.min.js`, sobrescreve as cópias estáveis `.master.js`/`.master.min.js` e remove os arquivos da versão anterior de `dist/`.

```html
<script src="https://aframe.io/releases/1.8.0/aframe.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/a-starry-sky.v1.3.1.min.js"></script>
<script src="{PATH_TO_JS_FOLDER}/wasm/interpolation-engine.js"></script>
```

Depois que essas referências estiverem configuradas, adicione o componente `<a-starry-sky>` à sua tag `<a-scene>` do A-Frame, com uma referência à URL do worker de estado do céu, assim:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js"></a-starry-sky>
</a-scene>
```

Este código mínimo fornecerá um céu que se move em tempo real na latitude e longitude de San Francisco, Califórnia. No entanto, podemos fazer muito mais do que isso. A-Starry-Sky vem com uma série de tags HTML personalizadas para ajudar a personalizar
o estado do seu céu.

**NOTA: Esta caixa de céu é imutável. Isso significa que as configurações com as quais você começa permanecerão constantes em qualquer página. Infelizmente, neste momento, é difícil demais tornar o código mutável.**

## Definindo a Localização

**Tag** | **Descrição** | **Valor Padrão**
:--- | :--- | :---
`<sky-location>` | Tag pai. Contém as tags filhas de latitude e longitude do céu. | N/A
`<sky-latitude>` | Define a latitude do local. Ao norte do equador é **positivo**. | 38
`<sky-longitude>` | Define a longitude do local. A oeste do [meridiano de Greenwich](https://en.wikipedia.org/wiki/Prime_meridian) é **negativo**. | -122

Você pode definir seu céu para qualquer latitude e longitude no planeta Terra. As localizações são úteis para dar uma sensação de estações aos seus jogadores, alterando os arcos do sol ou da lua. A latitude também determinará quais estrelas são visíveis no seu céu noturno. Tanto a latitude quanto a longitude também são críticas para eventos dependentes do tempo, como eclipses solares e lunares. Isso é especialmente verdadeiro para eclipses solares, se você quiser experimentar um eclipse solar total. Dito isso, definir a localização é mais fácil do que decidir onde estar. Basta pegar o local que você deseja no [Google Earth](https://earth.google.com/web/) ou em outra fonte de mapas, inserir os valores nas respectivas tags, assim,

Vamos para Nova York!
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

Certo, mas e Perth, na Austrália?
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

Observe que as longitudes a oeste do [meridiano de Greenwich](https://en.wikipedia.org/wiki/Prime_meridian) são negativas (por exemplo, Nova York, Buenos Aires).

## Definindo o Horário

**Tag** | **Descrição** | **Valor Padrão**
:--- | :--- | :---
`<sky-time>` | Tag pai. Contém todas as tags filhas relacionadas aos elementos de data ou hora. | N/A
`<sky-date>` | A string local de data e hora no formato **ANO-MÊS-DIA HORA:MINUTO:SEGUNDO**/*2021-03-21 13:45:51*. Os valores de hora também seguem um sistema de 0-23 horas. 0 é meia-noite e 23 é 23h. | Data atual
`<sky-speed>` | O multiplicador de tempo usado para acelerar ou desacelerar os cálculos astronômicos. | 1.0
`<sky-utc-offset>` | O deslocamento UTC para este local. Valores negativos são a oeste do [meridiano de Greenwich](https://en.wikipedia.org/wiki/Prime_meridian), ao contrário dos valores de longitude. **Observe que o horário UTC não segue o horário de verão** | `round(longitude / 15)`

Defina `<sky-date>` para o **horário local** do local escolhido e, em seguida, defina `<sky-utc-offset>` para corresponder a esse fuso horário. Por exemplo, a cidade de Nova York está em UTC-4 (verão) ou UTC-5 (inverno) — o horário de verão não é aplicado automaticamente.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <!-- Configurações de localização anteriores -->
    <sky-location>
      <sky-latitude>40.7</sky-latitude>
      <sky-longitude>-74.0</sky-longitude>
    </sky-location>

    <!-- Você pode configurar o deslocamento UTC assim! -->
    <sky-time>
      <sky-utc-offset>-4</sky-utc-offset>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

Observe que você mais uma vez adicionará a tag pai `<sky-time>`, que contém todas as tags filhas relevantes para as nossas configurações de tempo.

Dito isso, você não precisa se limitar ao horário da máquina local. Por que não fazemos algo um pouco mais interessante, como viajar no tempo! Ouvi dizer que haverá um [eclipse solar](https://eclipse.gsfc.nasa.gov/SEgoogle/SEgoogle2001/SE2024Apr08Tgoogle.html) emocionante em [8 de abril de 2024 às 13h27 (13:27 no formato de 24 horas) em Del Rio, Texas](https://nationaleclipse.com/cities_total.html). Vamos lá conferir!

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

Você perdeu a [Estrela de Natal](https://www.nasa.gov/feature/the-great-conjunction-of-jupiter-and-saturn)? Não, não. Não aquela. A do ano 1226 d.C. Bem, é uma sorte termos uma máquina do tempo, e o A-Starry-Sky agora suporta planetas :D.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <sky-date>1226-12-26 21:00:00</sky-date>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

Essa viagem no tempo é divertida, mas você também pode se interessar em alterar a *velocidade* do tempo. Ciclos de dia e noite costumam ser mais rápidos no mundo do jogo do que na realidade, ou você pode querer parar o tempo permanentemente para capturar um momento específico para a sua iluminação. Para isso, adicione a tag `<sky-speed>`.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-time>
      <!-- Agora haverá oito dias no mundo do jogo para cada dia real. -->
      <sky-speed>8</sky-speed>
    </sky-time>
  </a-starry-sky>
</a-scene>
```

Claro que, se você estiver fazendo isso em um mundo persistente, certifique-se de levar em conta o fluxo acelerado do tempo ao criar seu HTML. Configurar um HTML dinâmico para o seu céu fica a seu critério, no entanto.

## Modificando as Configurações Atmosféricas

**Tag** | **Descrição** | **Valor Padrão**
:--- | :--- | :---
`<sky-atmospheric-parameters>` | Tag pai. Contém todas as tags filhas relacionadas às configurações atmosféricas. | N/A
`<sky-camera-height>` | A altura da câmera acima da Terra. | 0.0km
`<sky-mie-directional-g>` | Descreve quanta luz é espalhada para a frente pelo espalhamento de Mie, que é o halo esbranquiçado visto ao redor do sol, causado por partículas maiores na atmosfera. Quanto maior o G direcional de Mie, mais empoeirada a atmosfera parece. | 0.8
`<sky-sun-intensity>` | A intensidade do sol no shader atmosférico. | 1367.0
`<sky-moon-intensity>` | A intensidade da lua no shader atmosférico. | 29.0
`<sky-mie-beta>` | Dependência de cor do espalhamento de luz para o espalhamento de Mie, que é o principal responsável pelo "brilho" próximo ao sol. O espalhamento é bastante uniforme em todas as frequências. | rgb(4.44E-3, 4.44E-3, 4.44E-3)
`<sky-rayleigh-beta>` | Dependência de cor do espalhamento de luz para o espalhamento de Rayleigh, que é o principal responsável pelo espalhamento azul no céu. Observe que o canal azul tem o maior espalhamento por padrão. | rgb(5.8e-3, 1.35e-2, 3.31e-2)
`<sky-ozone-beta>` | Dependência de cor do espalhamento de luz para a camada de ozônio, que é crítica para os azuis profundos próximos ao pôr do sol. | rgb(413.470734338, 413.470734338, 2.1112886E-13)
`<sky-atmosphere-height>` | A altura limite após a qual a atmosfera "termina". | 80.0 km
`<sky-radius-of-earth>` | O raio do planeta ou da Terra. | 6366.7 km
`<sky-rayleigh-scale-height>` | A altura de escala de queda para o espalhamento de Rayleigh, assumindo queda exponencial. O espalhamento de Rayleigh vem de gases atmosféricos e, portanto, tem uma altura de escala muito maior. | 8.4
`<sky-mie-scale-height>` | A altura de escala de queda para o espalhamento de Mie, assumindo queda exponencial. O espalhamento de Mie vem de partículas maiores, por isso tende a cair mais rápido, daí um escalar de altura característica menor. | 1.25
`<sky-ozone-percent-of-rayleigh>` | A porcentagem de ozônio atualmente presente no céu, que é usada para definir o retorno de ozônio no pôr do sol. | 6E-7
`<sky-moon-angular-diameter>` | O diâmetro angular da lua conforme aparece no céu.  | 3.15 graus
`<sky-sun-angular-diameter>` | O diâmetro angular do sol conforme aparece no céu. | 3.38 graus
`<sky-number-of-atmospheric-lut-ray-steps>` | O número de passos até a borda do céu que o traçador de raios dá ao reunir luz para as LUTs atmosféricas. | 60 passos
`<sky-number-of-atmospheric-lut-gathering-steps>` | O número de passos angulares dados em cada ponto ao longo do raio para o espalhamento de ordem k. | 32 passos
`<sky-number-of-scattering-orders>` | O número de passagens de espalhamento de ordem superior (k) a serem gravadas na LUT de inscattering. Valores mais altos aumentam a qualidade ao custo do tempo de geração da LUT. | 4
`<sky-parameters-color-red>` | o componente vermelho usado nas tags `<sky-rayleigh-beta>`, `<sky-mie-beta>` e `<sky-ozone-beta>`. | N/A
`<sky-parameters-color-green>` | o componente verde usado nas tags `<sky-rayleigh-beta>`, `<sky-mie-beta>` e `<sky-ozone-beta>`. | N/A
`<sky-parameters-color-blue>` | o componente azul usado nas tags `<sky-rayleigh-beta>`, `<sky-mie-beta>` e `<sky-ozone-beta>`. | N/A

Os parâmetros atmosféricos têm uma das APIs mais extensas de toda a base de código. Embora esses valores possam ser usados para criar céus personalizados por desenvolvedores experientes, a maioria dos usuários vai querer manter os padrões. Alguns valores aqui são particularmente úteis, no entanto, e bastante fáceis de entender.

Um dos elementos que você mais provavelmente vai querer alterar é o tamanho do sol e da lua. Na vida real, o sol tem um diâmetro angular de 0,53 graus e a lua tem um diâmetro angular de 0,50 graus. Usar esses valores no simulador representará melhor a vida real, mas eles tendem a ser pequenos demais na maioria das simulações, especialmente em dispositivos não-VR, como monitores. Para alterar esses valores para maiores ou menores, basta mudar os valores nas tags correspondentes.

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

Você também pode querer mudar sua altura inicial acima do planeta. Isso pode ser definido facilmente com a tag `<sky-camera-height>`, embora o céu também se adapte dinamicamente à sua altura conforme você move a câmera para cima ou para baixo. Isso define a altura inicial da cena, em quilômetros, com a altura máxima sendo *80km* e a mínima sendo *0km*.

[Exemplo de Alta Altitude](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=high-altitude)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- Vamos subir um pouco mais. O ar é mais rarefeito aqui em cima. -->
      <sky-camera-height>20.0</sky-camera-height>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

Você também pode querer mudar a composição da sua atmosfera. Este elemento lhe dá acesso a uma variedade de mecanismos diferentes para controlar seus céus e fazê-los parecer como você quiser. Digamos, por exemplo, que você preferisse os valores de Rayleigh apresentados em [The Mathematics of Rayleigh Scattering](https://www.alanzucconi.com/2017/10/10/atmospheric-scattering-3/) em vez dos nossos valores nativos (5.8e-3, 1.35e-2, 3.31e-2) -> (5.19E-3, 1.21E-2, 2.96E-2), e você quisesse usar um beta de 4.44E-3 -> 2E-3; você poderia trocá-los facilmente no código.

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

Isso não é tão empolgante, no entanto. Digamos que quiséssemos algo um pouco mais louco. Vamos seguir o trabalho de [Physically Based Rendering of the Martian Atmosphere](https://elib.dlr.de/86477/1/Collienne_GI_VRAR_2013.pdf) e ir até Marte! Aqui eles trocam o uso de Rayleigh e Mie, então devemos provavelmente trocar também suas alturas características. A maior parte do espalhamento em Marte vem do espalhamento de Mie por grandes partículas, com uma atmosfera muito fina. Consequentemente, podemos praticamente desativar o Mie (Rayleigh) e trocar também suas alturas características. Também devemos mudar o raio do planeta e podemos querer trocar a altura atmosférica por valores melhores para o traçador de raios.

[Exemplo de Marte](https://code-panda.com/examples/a-starry-sky/v1.3.0/explorer?scene=mars)
```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- Observe que Marte espalha mais luz vermelha -->
      <sky-rayleigh-beta>
        <sky-parameters-color-red>50E-3</sky-parameters-color-red>
        <sky-parameters-color-green>34E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>14E-3</sky-parameters-color-blue>
      </sky-rayleigh-beta>
      <sky-rayleigh-scale-height>11.0</sky-rayleigh-scale-height>

      <!-- Algumas modificações no Mie também ajudam -->
      <sky-mie-directional-g>0.9</sky-mie-directional-g>
      <sky-mie-beta>
        <sky-parameters-color-red>1.8E-3</sky-parameters-color-red>
        <sky-parameters-color-green>1.8E-3</sky-parameters-color-green>
        <sky-parameters-color-blue>1.8E-3</sky-parameters-color-blue>
      </sky-mie-beta>
      <sky-mie-scale-height>2.0</sky-mie-scale-height>

      <!-- Certifique-se de desativar o ozônio -->
      <sky-ozone-percent-of-rayleigh>0.0</sky-ozone-percent-of-rayleigh>

      <!-- Bem, no nosso caso, Marte... -->
      <sky-radius-of-earth>3389.5</sky-radius-of-earth>
      <sky-atmosphere-height>80.0</sky-atmosphere-height>

      <!-- O sol é menor e a lua podemos eliminar por completo -->
      <sky-sun-angular-diameter>0.35</sky-sun-angular-diameter>
      <sky-moon-angular-diameter>0.0</sky-moon-angular-diameter>
      <sky-sun-intensity>590.0</sky-sun-intensity>
      <sky-moon-intensity>0.0</sky-moon-intensity>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

Você também pode ajustar a contagem de passos de raio das LUTs, embora os padrões já estejam quase ótimos e as mudanças raramente sejam perceptíveis.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-atmospheric-parameters>
      <!-- Mais baixo para desempenho, mais alto para precisão (os padrões, 60 e 32, servem para a maioria dos casos) -->
      <sky-number-of-atmospheric-lut-ray-steps>60</sky-number-of-atmospheric-lut-ray-steps>
      <sky-number-of-atmospheric-lut-gathering-steps>32</sky-number-of-atmospheric-lut-gathering-steps>
      <sky-number-of-scattering-orders>4</sky-number-of-scattering-orders>
    </sky-atmospheric-parameters>
  </a-starry-sky>
</a-scene>
```

## Modificando os Padrões de Iluminação

**Tag** | **Descrição** | **Valor Padrão**
:--- | :--- | :---
`<sky-lighting>` | Tag pai. Contém todas as tags filhas relacionadas à iluminação da cena. | N/A
`<sky-sun-intensity>` | Multiplicador de intensidade para a luz solar; pode ser usado para clarear ou escurecer a intensidade da iluminação direcional solar. | 1.0
`<sky-moon-intensity>` | Multiplicador de intensidade para a luz da lua; pode ser usado para clarear ou escurecer a intensidade da iluminação direcional lunar. | 1.0
`<sky-ambient-intensity>` | Multiplicador de intensidade para a iluminação ambiente; pode ser usado para clarear ou escurecer a intensidade do sistema de iluminação ambiente. | 1.0
`<sky-minimum-ambient-lighting>` | A quantidade mínima de luz ambiente no sistema. | 0.01
`<sky-maximum-ambient-lighting>` | A quantidade máxima de luz ambiente no sistema. | INF
`<sky-atmospheric-perspective-type>` | Pode ser definido como *normal*, *advanced* ou *none*. Necessário para a névoa da cena. *normal* usa o modelo original de névoa exponencial; *advanced* usa um modelo baseado em Preetham para uma variação de cor do horizonte melhorada, ao custo de maior pressão sobre a GPU. | normal
`<sky-atmospheric-perspective-density>` | Apenas para névoa *normal*. Controla o parâmetro de densidade para a névoa exponencial da cena. A cor é definida automaticamente a partir da iluminação da cena. Ignorado se o tipo de névoa da cena for *advanced* | 0.007
`<sky-atmospheric-perspective-distance-multiplier>` | Apenas para névoa *advanced*. Multiplica a distância até a névoa para o modelo de névoa avançado. | 2.0
`<sky-ground-color>` | Tag pai. Contém tags `<sky-ground-color-{color-channel}>` para descrever a cor base do chão para a iluminação reflexiva da superfície. | N/A
`<sky-ground-color-red>` | Usado para descrever alterações no canal de cor **vermelho** das tags `<sky-ground-color>`. | 66
`<sky-ground-color-green>` | Usado para descrever alterações no canal de cor **verde** das tags `<sky-ground-color>`. | 44
`<sky-ground-color-blue>` | Usado para descrever alterações no canal de cor **azul** das tags `<sky-ground-color>`. | 2
`<sky-shadow-camera-resolution>` | A resolução, em pixels, da câmera de iluminação direta usada para produzir as sombras. Valores maiores produzem sombras de maior qualidade, ao custo de mais processamento. | 2048
`<sky-shadow-camera-size>` | O tamanho da área da câmera usada para projetar sombras. Tamanhos maiores resultam em mais área coberta por sombras, mas também causam problemas de serrilhado, pois espalham cada pixel da câmera por uma área maior. | 32.0
`<sky-sun-bloom>` | Tag pai; contém todas as propriedades da passagem de bloom do sol. | N/A
`<sky-moon-bloom>` | Tag pai; contém todas as propriedades da passagem de bloom da lua. | N/A
`<sky-bloom-enabled>` | Ativa (true) ou desativa (false) o bloom neste objeto astronômico. | true
`<sky-bloom-exposure>` | Altera o parâmetro de exposição do filtro de bloom — a quantidade pela qual a luz retornada à câmera é multiplicada. | 1.0
`<sky-bloom-threshold>` | Altera o parâmetro de limiar do filtro de bloom — a intensidade mínima necessária para ativar o bloom. | {sun: 4.0, moon: 1.5}
`<sky-bloom-strength>` | Altera o parâmetro de força do filtro de bloom — o quanto de "bloom" aplicar aos pixels selecionados. | {sun: 0.05, moon: 0.9}
`<sky-bloom-radius>` | Altera o parâmetro de raio do filtro de bloom — a distância que o filtro de bloom se espalha. | {sun: 0.0, moon: 1.4}

As tags de iluminação do céu são úteis para controlar atributos da iluminação direta e indireta da cena. Na versão 1.0.0, o céu reduziu o número de luzes direcionais de 2 (sol e lua) para 1 (apenas uma, para a fonte de luz mais dominante). A luz direcional está sempre focada na câmera do usuário e cria sombras ao redor dessa câmera. Embora a luz direcional possa oferecer suporte a vários tipos de sombra, esta biblioteca não é o lugar para controlar isso. Em vez disso, o tipo de sombra é definido na tag `<a-scene>`, conforme descrito [aqui](https://aframe.io/docs/1.2.0/components/light.html#adding-real-time-shadows). Ou seja, você pode definir os valores para qualquer um dos seguintes.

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

Infelizmente, até o momento em que este texto foi escrito, o A-Frame ainda não oferece suporte a variance shadow maps, embora exista uma issue aberta para isso. Além disso, o tipo de sombra que você escolher para a iluminação do sol e da lua também será o tipo de sombra de todas as outras luzes da sua cena, então leve isso em conta ao escolher as sombras.

Você também pode controlar a qualidade das sombras pelo tamanho e pela resolução da câmera de sombras. Aumentar o tamanho cobre mais da cena; aumentar a resolução deixa o resultado mais nítido — mas ambos têm um custo de GPU, então equilibre-os conforme suas necessidades. Também vale a pena desativar as sombras em malhas de ambiente grandes, pois elas costumam ficar fora do frustum e produzem uma borda de sombra quadrada e feia.

```html
<a-scene shadow="type: pcfsoft">
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Aumente o tamanho para projetar sombras mais longe da câmera -->
      <sky-shadow-camera-size>120</sky-shadow-camera-size>
      <!-- Aumente a resolução para manter as sombras nítidas em tamanhos maiores -->
      <sky-shadow-camera-resolution>4096</sky-shadow-camera-resolution>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Quando as sombras da sua cena estiverem perfeitas, você provavelmente também vai querer ajustar a cor do seu "chão". O A-Starry-Sky agora oferece suporte a uma configuração de iluminação hemisférica tripla que usa uma convolução sobre as cores do céu combinada com um modelo de espalhamento de luz pelo chão, em uma thread de CPU separada, via web workers. No entanto, a cor padrão do chão é marrom. Você pode ter um campo gramado ou um oceano azul-celeste. Para definir a cor do chão, você pode usar a tag `<sky-ground-color>` junto com suas tags filhas de canal de cor do chão. Digamos que quiséssemos definir o chão com um verde brilhante para um campo de grama exuberante.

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

Observe que os valores acima são normalizados entre 0 e 255. Assim, a combinação r, g, b 0, 0, 0 é preto e 255, 255, 255 é branco. A cor acima também pode estar um pouco clara demais, fazendo o chão parecer "brilhar" com o menor toque de luz. Para atenuar esse efeito, basta escurecer um pouco a cor.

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

Dito isso, se algum dos seus canais de cor ultrapassar 255, infelizmente não há como "reforçar a cor" ou fazer o chão parecer "brilhar no escuro" neste momento. Além disso, a cor do chão é constante em todos os pontos, então, se você tiver várias cores na sua cena, provavelmente é melhor escolher uma que esteja no meio de todas as outras cores.

Além do suporte à iluminação do chão, agora você pode controlar diretamente as intensidades da iluminação direta e da iluminação ambiente. Alterar a intensidade do sol ou da lua é fácil: basta usar um múltiplo do valor padrão para definir o quanto mais claro ou mais escuro você quer que aquele corpo astronômico seja. Você também pode usar o mesmo método para amplificar ou reduzir a intensidade ambiente, aumentando ou diminuindo a quantidade de iluminação ambiente na cena.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Vamos deixar o sol duas vezes mais brilhante -->
      <sky-sun-intensity>2.0</sky-sun-intensity>

      <!-- Mas vamos deixar a lua com metade do brilho -->
      <sky-moon-intensity>0.5</sky-moon-intensity>

      <!-- Mas vamos ter dez vezes a quantidade de iluminação ambiente -->
      <sky-ambient-intensity>10.0</sky-ambient-intensity>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Você também pode querer controlar o piso ou o teto da iluminação ambiente, para garantir que sempre haja uma certa quantidade de luz, ou uma quantidade máxima de luz.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Vamos clarear as coisas -->
      <sky-minimum-ambient-lighting>0.5</sky-minimum-ambient-lighting>

      <!-- Mas não exagere. -->
      <sky-maximum-ambient-lighting>1.0</sky-maximum-ambient-lighting>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Em algum momento, você pode querer alterar os parâmetros dos efeitos de bloom adicionados ao sol ou à lua no céu. O *a-starry-sky* usa o [Unreal Bloom Pass](https://threejs.org/examples/webgl_postprocessing_unreal_bloom.html) do THREE.JS. A intensidade de todos os objetos astronômicos é controlada separadamente pelas tags pai `<sky-sun-bloom>` e `<sky-moon-bloom>`, respectivamente. As tags filhas dessas controlam os recursos do bloom.

Vamos começar alterando alguns parâmetros

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Vamos diminuir um pouco o sol -->
      <sky-sun-bloom>
        <sky-bloom-strength>0.1</sky-bloom-strength>
        <sky-bloom-radius>0.1</sky-bloom-radius>
      </sky-sun-bloom>

      <!-- Mas vamos também aumentar a intensidade da lua -->
      <sky-moon-bloom>
        <sky-bloom-strength>2.0</sky-bloom-strength>
        <sky-bloom-radius>1.0</sky-bloom-radius>
        <sky-bloom-threshold>0.0</sky-bloom-threshold>
      </sky-moon-bloom>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Mas também podemos desativar o bloom por completo, o que reduz um pouco a carga sobre a GPU.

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

O último elemento da iluminação do céu que você provavelmente vai querer alterar é a densidade da perspectiva atmosférica. O *a-starry-sky* oferece dois modelos de névoa diferentes, conforme a sua necessidade.
Para sistemas de baixo desempenho, ele oferece suporte à perspectiva atmosférica exponencial básica, que reúne luz de todo o céu em um web worker e, em seguida, a aplica exatamente como a névoa exponencial normal. Para controlar o parâmetro de densidade da iluminação exponencial, use a tag `<sky-atmospheric-perspective-density>`. Os valores iniciais são definidos altos para proporcionar uma perspectiva atmosférica perceptível, mesmo em cenas pequenas, então você pode querer reduzir o valor do padrão de *0.007*. Também certifique-se de definir o tipo de perspectiva atual como *normal* na tag `<sky-atmospheric-perspective-type>`.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Embora o padrão seja 0.007, a densidade da perspectiva atmosférica é muito temperamental para mudar, então só são necessárias pequenas alterações. -->
      <sky-atmospheric-perspective-type>normal</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-density>0.003</sky-atmospheric-perspective-density>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Para sistemas de alto desempenho, no entanto, você pode simular um shader atmosférico baseado em Preetham, que oferece mais variedade às cores do horizonte, em vez das cores constantes usadas na configuração *normal*. A solução fornecida não é uma correspondência exata para a iluminação do céu baseada em Elek usada no céu, devido a limitações do shader de névoa do *Three.js*, mas representa uma melhoria sólida em relação à perspectiva atmosférica original. Para ativar o modelo de iluminação avançado, basta inserir o valor *advanced* na tag `<sky-atmospheric-perspective-type>`. Assim como em `<sky-atmospheric-perspective-density>`, você pode multiplicar a distância para o modelo de iluminação *advanced* usando `<sky-atmospheric-perspective-distance-multiplier>`, que multiplica todas as distâncias no modelo baseado em Preetham pelo valor fornecido. Os valores iniciais são definidos altos para proporcionar uma perspectiva atmosférica perceptível, mesmo em cenas pequenas, então você pode querer reduzir o valor do padrão de *2.0*.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Embora o padrão seja 2.0, o multiplicador de distância atmosférica no modelo avançado podemos reduzir para 1.0, se quisermos um efeito menos dramático. -->
      <sky-atmospheric-perspective-type>advanced</sky-atmospheric-perspective-type>
      <sky-atmospheric-perspective-distance-multiplier>1.0</sky-atmospheric-perspective-distance-multiplier>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

Por fim, você pode desativar toda a perspectiva atmosférica definindo o valor da tag `<sky-atmospheric-perspective-type>` como *none*.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-lighting>
      <!-- Desative a perspectiva atmosférica -->
      <sky-atmospheric-perspective-type>none</sky-atmospheric-perspective-type>
    </sky-lighting>
  </a-starry-sky>
</a-scene>
```

## Iluminando o Mundo Abaixo do Céu

O céu não fica apenas pairando sobre a sua cena, ele a ilumina. As nuvens projetam sombras no chão e no mar, a luz ambiente assume a cor das nuvens (cinza sob um céu encoberto, não o azul do céu limpo), e a aurora dá um brilho verde a uma noite escura. Tudo isso é automático e não precisa de tags. As sombras das nuvens são gravadas em um mapa de duas cascatas que os materiais iluminados do three (standard, physical, phong, lambert, toon) leem sem custo, então os primitivos do A-Frame e os modelos carregados recebem as sombras sem nenhuma ajuda. Um material pode optar por não participar com `material.userData.starryWorldLighting = false`.

Para coisas que desenham o mundo por conta própria, como **a-water** e **a-faraway-land**, o céu publica `StarrySky.worldLighting`: uniforms ao vivo (insira-os em um material por referência), um trecho de GLSL, `THREE.ShaderChunk.starry_world_lighting_pars`, com `starryCloudDominantShadow(worldPosition)` e `starryCloudySkyRadiance(direction, clearSky)` para reflexos, e uma cor `cloudSkyTint` para multiplicar qualquer coisa construída a partir de um modelo de céu limpo. Um evento `starry-sky-world-lighting-ready` é disparado no documento assim que as primeiras sombras são geradas. O custo e o detalhe do mapa de sombras são ajustados por `<sky-cloud-shadow-resolution>`.

## Ativando a Aurora Boreal

*Ativar a aurora acrescenta um custo moderado ao seu céu. Assim como as nuvens, ela é calculada uma vez por quadro em um mapa do céu, que a cúpula celeste, a lua e os dois olhos em VR compartilham.*

**Tag** | **Descrição** | **Valor Padrão**
:--- | :--- | :---
`<sky-aurora>` | Tag pai. Necessária para ativar a aurora. Contém todas as tags filhas relacionadas à aurora. | N/A
`<sky-aurora-activity>` | Quão forte é a exibição, como o índice Kp planetário: 0 para uma noite tranquila até 9 para uma tempestade extrema, com qualquer valor intermediário. Tempestades mais fortes são mais brilhantes (cerca de onze vezes mais brilhantes em 9 do que em 2), mais rápidas, mais dobradas e mais avermelhadas, com uma franja rosa ao longo da base das cortinas. Acima de Kp 1, subtempestades surgem a cada poucos minutos: um arco se intensifica, se desfaz em raios velozes e se apaga em manchas pulsantes e piscantes. A aurora também ilumina a cena com um brilho verde em noites escuras, e seus topos ficam violeta onde sobem até a luz do sol no crepúsculo. A aurora sempre fica suspensa no alto; as cortinas são orientadas apenas para correr ao longo do leste e do oeste magnéticos para o seu `<sky-location>`. Este valor é lido a cada quadro, então pode ser alterado enquanto o céu está em execução. | 5
`<sky-molecular-oxygen-color>` | Substitui a cor da aurora verde, a luz de 557,7 nm do oxigênio atômico entre 100 e 200 quilômetros de altura (a tag mantém seu nome antigo). Usa as três tags filhas de cor *sky-aurora-color-red*, *sky-aurora-color-green* e *sky-aurora-color-blue*. Deixe-a de fora para usar a cor da linha de emissão real. | A linha de 557,7 nm
`<sky-molecular-oxygen-intensity>` | Escala a aurora verde. O padrão é o brilho físico; 4.0 dobra o brilho e 0.0 a desliga. | 2.0
`<sky-atomic-oxygen-color>` | Substitui a cor da aurora vermelha, a luz de 630 nm do oxigênio atômico entre 200 e 400 quilômetros de altura, que aparece acima da verde e domina em grandes tempestades. Usa as mesmas três tags filhas de cor. | A linha de 630 nm
`<sky-atomic-oxygen-intensity>` | Escala a aurora vermelha em relação ao seu brilho físico. | 0.3
`<sky-nitrogen-color>` | Substitui a cor da franja magenta ao longo da base das cortinas, a luz do nitrogênio abaixo de 100 quilômetros, vista em tempestades fortes. Usa as mesmas três tags filhas de cor. | As faixas de nitrogênio
`<sky-nitrogen-intensity>` | Escala a franja de nitrogênio em relação ao seu brilho físico. | 4.0
`<sky-aurora-raymarch-steps>` | Controla quantos passos o traçador de raios dá através da aurora. Cada passo é barato, e mais passos resultam em bases de cortina mais nítidas e baixas no horizonte. | 32 (passos)
`<sky-aurora-color-red>` | Usado para descrever alterações no canal de cor **vermelho** das tags `<sky-nitrogen-color>`, `<sky-molecular-oxygen-color>` e `<sky-atomic-oxygen-color>`, de 0 a 255. | N/A
`<sky-aurora-color-green>` | Usado para descrever alterações no canal de cor **verde** das mesmas tags, de 0 a 255. | N/A
`<sky-aurora-color-blue>` | Usado para descrever alterações no canal de cor **azul** das mesmas tags, de 0 a 255. | N/A
`<sky-nitrogen-cutoff>`, `<sky-molecular-oxygen-cutoff>`, `<sky-atomic-oxygen-cutoff>`, `<sky-aurora-cutoff-distance>` | Não são mais usadas. Elas ajustavam a aurora antiga e são aceitas, mas ignoradas. | N/A

A aurora oferece alguns dos fundos mais belos da natureza. Partículas carregadas vindas do sol, guiadas pelo campo magnético da Terra para formar um anel em torno de cada polo magnético, atingem a alta atmosfera e a fazem brilhar. O brilho fica suspenso em cortinas com cerca de um quilômetro de espessura e milhares de quilômetros de comprimento, ao longo das linhas de campo, com uma borda inferior nítida, onde as partículas param.

A aurora não vem ativada por padrão. *Você deve adicionar a tag `<sky-aurora>` para ativá-la.*

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-aurora>
      <!-- Uma tempestade forte -->
      <sky-aurora-activity>7</sky-aurora-activity>
    </sky-aurora>
  </a-starry-sky>
</a-scene>
```

As cores ainda podem ser alteradas, realistas ou não. Para uma aurora azul fria, sem topo vermelho e sem franja, experimente o seguinte.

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

## Ativando Halos, Cães-do-Sol e Arcos

Quando um véu fino de nuvens de gelo altas (cirrostratus) cobre o céu, o sol e a lua ganham anéis, manchas brilhantes e arcos. Isso é luz solar desviada por cristais de gelo hexagonais, e o A-Starry-Sky a desenha a partir da óptica real: `src/python/halo-baker/` faz o traçado de raios da luz por milhares de cristais, com a dispersão do gelo, e empacota o resultado em `assets/halos/halo-atlas.webp`.

*Os halos são baratos. Eles custam uma unidade de textura extra, não importa quantos arcos desenhem, e uma consulta por pixel da cúpula celeste.*

**Tag** | **Descrição** | **Valor Padrão**
:--- | :--- | :---
`<sky-halos>` | Tag pai. Necessária para ativar os halos. Contém todas as tags filhas relacionadas aos halos. | N/A
`<sky-halo-temperature>` | A temperatura, em °C, em que o gelo se formou. Ela decide que forma de cristal cresceu e, portanto, quais halos existem: placas (cães-do-sol, o círculo parélico, o arco circuncenital) crescem logo abaixo do congelamento e em torno de −15 °C; colunas (arcos tangentes) em torno de −4 a −10 °C; e colunas novamente, com algumas placas espessas, abaixo de cerca de −22 °C, que é onde vivem os cirros. Valor aproximado, e deixado para você explorar: a resposta real também depende de quão saturado está o ar. Sem ele, e sem uma tag de exibição ou de cristais, aparecem apenas os anéis. Este valor é lido a cada quadro. | Não definida
`<sky-halo-turbulence>` | Quão turbulento está o ar, de 0 a 1. Placas e colunas só permanecem alinhadas em ar calmo. Na turbulência, elas rolam, e só sobrevivem os anéis, que não precisam de alinhamento. Este valor é lido a cada quadro. | 0
`<sky-halo-crystal-size>` | O diâmetro dos cristais, em micrômetros. Cristais pequenos borram a luz e são leves demais para permanecer alinhados: abaixo de cerca de 25 µm, todos os halos desaparecem, e cães-do-sol e arcos precisam de cristais maiores do que os anéis (cerca de 45 µm ou mais para força total). Este valor é lido a cada quadro. | 50 (µm)
`<sky-halo-display>` | Quais halos mostrar, já que céus reais raramente exibem todos os halos ao mesmo tempo: `ring` para o halo de 22° e um halo de 46° fraco, `sundogs` para cães-do-sol, o círculo parélico e o arco circuncenital sobre um anel fraco, `arcs` para arcos tangentes e o halo circunscrito sobre um anel fraco, ou `mixed` para todos eles juntos. Ele substitui a mistura que `<sky-halo-temperature>` calcula, e as três tags de cristais abaixo substituem a sua parcela dela. | Não definida (os anéis, a menos que uma temperatura seja informada)
`<sky-halo-ice-cloud>` | Quanta nuvem de gelo fina e alta existe, de 0 a 1. Halos são luz solar desviada pelo gelo, então este valor escala todos eles, e 0 é um céu sem nenhuma. Este valor é lido a cada quadro, então pode ser alterado enquanto o céu está em execução: aumente-o gradualmente conforme uma frente se aproxima, que é a clássica previsão de halos. | 0.6
`<sky-halo-intensity>` | Escala todos os halos, do sol e da lua igualmente. | 1.0
`<sky-halo-random-crystals>` | Quanto do gelo rola em direções aleatórias. Ele forma o **halo de 22°**, nítido e avermelhado na borda interna, e o **halo de 46°**, mais fraco. | 1.0 (de `<sky-halo-display>`)
`<sky-halo-plate-crystals>` | Quanto do gelo são placas planas caindo de face para baixo. Elas formam os **cães-do-sol** de cada lado do sol, o **círculo parélico** branco que atravessa o céu na altura do sol, e o **arco circuncenital**, um sorriso de arco-íris suspenso acima de um sol baixo. | 0.0 (de `<sky-halo-display>`)
`<sky-halo-column-crystals>` | Quanto do gelo são colunas deitadas de lado. Elas formam os **arcos tangentes superior e inferior**, que crescem até o **halo circunscrito** quando o sol está acima de 30°. | 0.0 (de `<sky-halo-display>`)
`<sky-halo-sun-intensity>` | Escala apenas os halos do sol, além de `<sky-halo-intensity>`. Os halos do sol e os da lua são definidos separadamente, e cada um pode ser desligado (0) ou aumentado. | 1.0
`<sky-halo-moon-intensity>` | Escala apenas os halos da lua, além de `<sky-halo-intensity>`. São quase incolores, como são para o olho humano, e tiram sua luz da lua, então acompanham suas fases e desaparecem em um eclipse lunar. Fisicamente, os halos da lua são os mais fáceis de ver: o mesmo gelo desvia o luar da mesma forma que desvia a luz solar, mas contra um céu escuro, para olhos adaptados ao escuro, sem ofuscamento ao lado. Assim, uma noite pode mostrar um halo lunar nítido sob um véu que o sol do meio-dia não conseguiria iluminar, e aumentar isto acima de 1 é realista. | 0.3
`<sky-halo-moon-display>` | As mesmas opções de `<sky-halo-display>`, apenas para a lua. Sem ela, a lua mostra o que o sol mostra, incluindo as tags de cristais. | Igual a `<sky-halo-display>`

Os halos precisam que o corpo esteja iluminando o gelo, então desaparecem conforme o sol ou a lua afundam abaixo do horizonte, e um sol baixo os deixa avermelhados. Cães-do-sol e arcos dependem da altura do sol: um cão-do-sol fica a 22° de um sol no horizonte e se afasta conforme o sol sobe, perdendo intensidade até desaparecer acima de 60°. Isso já está embutido, então você não precisa fazer nada para obtê-lo.

Nuvens à frente de um halo o escondem, assim como fazem no céu real, então os halos funcionam bem sob `<sky-clouds>` com cobertura baixa e tipo estratos ou cúmulos.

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

Para mover o atlas, use `<sky-halo-atlas>` em um diretório de assets, ou o atributo *halo-path* (veja abaixo). Para regerá-lo, para mais amostras ou para cristais diferentes, execute `src/python/halo-baker/run.sh`. Há um README ali, e `./run.sh --selftest` verifica se os halos caem onde a óptica diz que deveriam.

## Ativando as Nuvens

*AVISO: ativar as nuvens acrescenta um custo real ao seu céu: elas são volumétricas e percorridas por traçado de raios. São percorridas uma vez por quadro, metade dos texels de cada vez em um padrão de tabuleiro de xadrez, em um mapa do céu com metade da resolução, e refinadas ao longo do tempo com antisserrilhamento temporal, de modo que a cúpula celeste, o sol, a lua e os dois olhos em VR compartilham um único percurso.*

**Tag** | **Descrição** | **Valor Padrão**
:--- | :--- | :---
`<sky-clouds>` | Tag pai. Necessária para ativar as nuvens. Contém todas as tags filhas relacionadas às nuvens no céu. | N/A
`<sky-cloud-coverage>` | A fração do céu coberta por nuvens, olhando diretamente para cima. | 70 (percent)
`<sky-cloud-type>` | O tipo de nuvem, de 0 a 1: 0 estratos, 0.25 estratocúmulos, 0.5 cúmulos, 0.75 cúmulos congestus, 1 cumulonimbos. Valores intermediários misturam os tipos vizinhos, e o tipo varia um pouco pelo céu. | 0.5
`<sky-cloud-start-height>` | O nível de condensação, em metros: onde ficam as bases dos cúmulos. Outros tipos de nuvem definem suas próprias bases e alturas em relação a ele (os estratos se formam mais baixo; os cumulonimbos crescem até cerca de 11 km). | 1000 (metros)
`<sky-cloud-end-height>` | A altura, em metros, acima da qual nenhuma nuvem se forma. | 12000 (metros)
`<sky-cloud-fade-out-start-percent>` | A densidade da nuvem começa a *desvanecer* em direção a zero neste *percentual* da altura do tipo de nuvem. | 90 (percent)
`<sky-cloud-fade-in-end-percent>` | Quão suave é a base da nuvem: a densidade surge ao longo de um quarto deste *percentual* da altura do tipo de nuvem. | 10 (percent)
`<sky-cloud-velocity-x>` | A componente x da velocidade das nuvens. As nuvens se movem com a sua posição, mas isso faz com que elas se desloquem sozinhas sobre sua cabeça. | 40
`<sky-cloud-velocity-y>` | A componente y (ou, na verdade, z) da velocidade das nuvens. As nuvens se movem com a sua posição, mas isso faz com que elas se desloquem sozinhas sobre sua cabeça. | 40
`<sky-cloud-start-seed>` | Semente aleatória usada para definir o ruído atual das nuvens sobre sua cabeça; se não for definida, assume uma variação do timestamp atual de data e hora. | *Date.now() % (86400 * 365)*.
`<sky-cloud-raymarch-steps>` | Quantos passos do traçado de raios atravessam um cúmulo de 1,5 km. Os passos crescem com a distância, então nuvens distantes custam menos. | 32 (passos)
`<sky-cloud-cutoff-distance>` | A distância, em metros, na qual as nuvens já desvaneceram. As nuvens acompanham a curvatura da Terra até o horizonte e se afinam ao longo dos últimos 40% dessa distância, em vez de terminar em uma parede. | 160000 (metros)
`<sky-mid-cloud-coverage>` | A fração do céu coberta por um segundo patamar de nível médio, acima do primeiro. 0 o desliga. | 0 (percent)
`<sky-mid-cloud-type>` | O tipo de nuvem de nível médio, de 0 a 1: 0 altocúmulos, pequenas células reunidas em jangadas e fileiras atravessando o vento; 1 altostratos, um lençol cinzento e macio pelo qual o sol brilha como através de vidro fosco. Valores intermediários misturam os dois. | 0
`<sky-mid-cloud-height>` | A base do patamar de nível médio, em metros. As nuvens de nível médio ficam entre 2 e 7 km de altura. | 4000 (metros)
`<sky-cloud-resolution>` | Um multiplicador, de 0,5 a 3, sobre a resolução em que as nuvens são percorridas. Valores maiores são mais nítidos e estáveis, mas custosos: o tempo de percurso cresce com o quadrado, então 1,5 custa cerca de duas vezes mais que 1. | 1
`<sky-cloud-shadow-resolution>` | Um multiplicador, de 0,25 a 2,5, sobre a resolução do mapa em que as sombras das nuvens sobre o chão são gravadas (uma cascata de 8 km e outra de 90 km; 1 equivale a 768 texels por lado). A geração cresce com o quadrado. Ela é feita algumas linhas por quadro, mais quando o sol ou a lua se movem rapidamente (um `<sky-speed>` alto), então, em velocidades altas do céu, este é o controle a reduzir. | 1

As nuvens continuam sendo a parte mais pesada do céu. Se você estiver tendo problemas de taxa de quadros, reduza `<sky-cloud-raymarch-steps>`, `<sky-cloud-cutoff-distance>` ou `<sky-cloud-resolution>` (ou `<sky-cloud-shadow-resolution>` com um `<sky-speed>` alto); se tiver GPU sobrando, aumentar `<sky-cloud-resolution>` deixa as nuvens mais nítidas e suaviza suas bordas.

Ao mesmo tempo, as nuvens são incrivelmente legais, e eu queria adicioná-las ao A-Starry-Sky desde que criei a biblioteca. Um raio para de percorrer quando a nuvem à sua frente se torna opaca, então um céu encoberto é mais barato do que um céu com nuvens dispersas. O patamar de nível médio acrescenta à conta: altocúmulos custam pouco, um céu encoberto de altostratos cerca de um terço a mais. Claro que, se você não tiver nuvens, desligá-las por completo é a sua melhor opção.

Ativar as nuvens exige que você adicione a tag pai `<sky-clouds>` dentro de `<a-starry-sky>`. Depois de adicionar as nuvens, a coisa mais provável que você vai querer mudar é a cobertura de nuvens, usando a tag `<sky-cloud-coverage>`, que corresponde aproximadamente à fração do céu coberta por nuvens. Você também pode querer controlar a velocidade delas enquanto cruzam o céu.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Reduza a quantidade de nuvens visíveis -->
      <sky-cloud-coverage>25.0</sky-cloud-coverage>

      <!-- Velocidade das nuvens na direção x -->
      <sky-cloud-velocity-x>22.0</sky-cloud-velocity-x>

      <!-- Velocidade das nuvens na direção y -->
      <sky-cloud-velocity-y>-150.0</sky-cloud-velocity-y>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

Você também pode querer controlar algumas propriedades visíveis das nuvens, como o tipo ou a altura em que começam a se formar. Cada tipo define sua própria base e profundidade em relação a `<sky-cloud-start-height>`, o nível de condensação: os estratos se formam mais baixo, e os cumulonimbos crescem em direção a `<sky-cloud-end-height>`. As nuvens também são pintadas sobre a superfície dos elementos do sol e da lua e na cúpula celeste, mas não fazem parte do renderizador de névoa, então infelizmente você nunca terá montanhas cobertas por nuvens, nem névoa...

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Cúmulos congestus imponentes -->
      <sky-cloud-type>0.75</sky-cloud-type>

      <!-- As nuvens estão realmente, realmente, realmente baixas -->
      <sky-cloud-start-height>500.0</sky-cloud-start-height>

      <!-- Bases de nuvens nítidas e planas: a densidade surge gradualmente ao longo de um quarto deste percentual da altura da nuvem. -->
      <sky-cloud-fade-in-end-percent>4.0</sky-cloud-fade-in-end-percent>

      <!-- Topos suaves: a densidade começa a diminuir neste percentual da altura da nuvem. -->
      <sky-cloud-fade-out-start-percent>80.0</sky-cloud-fade-out-start-percent>

      <!-- Trava a 'semente' inicial das nuvens, que normalmente se baseia na data e hora atuais. Isso permite que o seu céu apareça igual cada vez que você iniciar, para maior controle artístico. -->
      <sky-cloud-start-seed>400</sky-cloud-start-seed>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

Os céus reais costumam ser em camadas, então um segundo patamar de nuvens de nível médio pode ficar acima do primeiro, entre 2 e 7 km de altura. Ele fica desligado até que você lhe dê alguma cobertura. Os altocúmulos lançam sombras suaves sobre as nuvens abaixo deles, desfocadas quanto mais longe caem, e permanecem iluminados por alguns minutos a mais depois do pôr do sol, brilhando em rosa acima dos cúmulos que escurecem.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Cúmulos de tempo bom... -->
      <sky-cloud-coverage>30.0</sky-cloud-coverage>
      <sky-cloud-type>0.5</sky-cloud-type>

      <!-- ...sob um céu de cavalinhas de altocúmulos, a 4 km de altura. Aumente o tipo em direção a 1 para o véu cinzento de uma frente que avança. -->
      <sky-mid-cloud-coverage>50.0</sky-mid-cloud-coverage>
      <sky-mid-cloud-type>0.0</sky-mid-cloud-type>
      <sky-mid-cloud-height>4000.0</sky-mid-cloud-height>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

Fora isso, a maior parte do código associado a esta tag controla os mecanismos de traçado de raios, que infelizmente são bastante rígidos e têm a mesma finalidade geral que no shader da aurora boreal.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-clouds>
      <!-- Que tipo de GPU assustadora você tem?! -->
      <!-- <sky-cloud-raymarch-steps>128</sky-cloud-raymarch-steps> -->
      <!-- Ah, sim, eu também... Embora agora esteja um pouco truncado... -->
      <sky-cloud-raymarch-steps>32</sky-cloud-raymarch-steps>

      <!-- Reduzir esta distância ajudará um pouco com isso, pelo menos -->
      <sky-cloud-cutoff-distance>10000</sky-cloud-cutoff-distance>
    </sky-clouds>
  </a-starry-sky>
</a-scene>
```

## Ajustando a Via Láctea

Diferentemente da aurora e das nuvens, a Via Láctea vem **ativada por padrão** — um céu noturno sem a faixa galáctica é o caso incomum — então você só precisa da tag `<sky-milky-way>` se quiser ajustar a faixa ou desligá-la.

**Tag** | **Descrição** | **Valor Padrão**
:--- | :--- | :---
`<sky-milky-way>` | Tag pai. Contém todas as tags filhas relacionadas à Via Láctea. Não é obrigatória, pois a Via Láctea já vem ativada por padrão. | N/A
`<sky-milky-way-enabled>` | Se deve desenhar a faixa galáctica. Defina como *false* para desligá-la, o que também evita baixar as duas texturas da Via Láctea e remove a faixa do shader do céu, para que não custe nada. | true
`<sky-milky-way-intensity>` | Multiplicador de brilho para a faixa. A Via Láctea é exposta pela mesma razão de magnitude que as estrelas, então ela naturalmente clareia e se dissolve junto com elas; isto serve para ajuste de gosto além disso. | 0.7

A faixa é desenhada a partir de duas texturas equirretangulares em coordenadas galácticas: um mapa de emissão da luz estelar galáctica não resolvida e um mapa de absorção da poeira interestelar que escava a Grande Fenda. A poeira é aplicada canal a canal usando a curva padrão de extinção interestelar, então as faixas não simplesmente escurecem — elas esquentam, como fazem as faixas de poeira reais. Ambas as texturas podem ser regeneradas a partir de `src/python/milky-way-mapper/`.

Para desligar a faixa por completo:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-enabled>false</sky-milky-way-enabled>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

Ou, para uma faixa mais escura e desbotada em um céu com aparência de poluição luminosa:

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-milky-way>
      <sky-milky-way-intensity>0.4</sky-milky-way-intensity>
    </sky-milky-way>
  </a-starry-sky>
</a-scene>
```

## Definindo os Diretórios de Assets

**Tag** | **Descrição**
:--- | :---
`<sky-assets-dir>` | Tag pai. Contém todas as tags filhas relacionadas às localizações dos assets. Pode conter os atributos *dir*, *texture-path*, *moon-path*, *star-path*, *blue-noise-path*, *solar-eclipse-path*, *lunar-eclipse-path*, *aurora-map-path*, *milky-way-path* e *halo-path* para orientar o sistema a grupos inteiros de dados de uma só vez.
`<sky-aurora-maps>` | Define a localização das texturas de cáusticas da aurora usadas para criar as cortinas básicas da aurora boreal.
`<sky-moon-diffuse-map>` | Define a localização de uma textura de mapa difuso da lua. Ter isto em uma determinada estrutura de diretórios informa ao sistema que o mapa difuso da lua está nesse local.
`<sky-moon-normal-map>` | Define a localização de uma textura de mapa de normais da lua. Ter isto em uma determinada estrutura de diretórios informa ao sistema que o mapa de normais da lua está nesse local.
`<sky-moon-roughness-map>` | Define a localização de uma textura de mapa de rugosidade da lua. Ter isto em uma determinada estrutura de diretórios informa ao sistema que o mapa de rugosidade da lua está nesse local.
`<sky-moon-aperture-size-map>` | Define a localização de uma textura de mapa de tamanho de abertura da lua. Ter isto em uma determinada estrutura de diretórios informa ao sistema que o mapa de tamanho de abertura da lua está nesse local.
`<sky-moon-aperture-orientation-map>` | Define a localização de uma textura de mapa de orientação de abertura da lua. Ter isto em uma determinada estrutura de diretórios informa ao sistema que o mapa de orientação de abertura da lua está nesse local.
`<sky-blue-noise-maps>` | Define a localização dos mapas de ruído azul com repetição, que são usados para fornecer tremulação temporal que elimina o bandeamento.
`<sky-solar-eclipse-map>` | Define a localização da textura de eclipse solar usada para fornecer a coroa no eclipse solar durante um eclipse solar total.
`<sky-eclipse-shadow-lut>` | Define a localização da textura de consulta Eclipse-Shadow usada durante um eclipse lunar. É uma tabela pré-calculada de como a atmosfera da Terra colore e escurece a luz solar que chega à lua, para cada posição na umbra e na penumbra da Terra. A textura incluída é derivada do `earthShadow.tif`, licenciado como CC0, publicado com o CosmoScout VR ([Schneegans et al. 2025, *Physically Based Real-Time Rendering of Eclipses*, CGF 44(2)](https://doi.org/10.1111/cgf.70017)). A consulta padrão fica em `assets/lunar_eclipse/eclipse-shadow-lut.webp`; o gerador que a regenera fica em `src/python/eclipse-lut-baker/`.
`<sky-star-cubemap-maps>` | Define a localização de todas as chaves de LUT de cubemap do céu usadas para encontrar as estrelas no céu.
`<sky-dim-star-maps>` | Define a localização de todas as LUTs de estrelas fracas usadas para mostrar todas as estrelas fracas no céu.
`<sky-med-star-maps>` | Define a localização de todas as LUTs de estrelas de brilho médio usadas para mostrar essas estrelas no céu.
`<sky-bright-star-maps>` | Define a localização de todas as LUTs de estrelas brilhantes usadas para mostrar essas estrelas no céu.
`<sky-star-color-map>` | Define a localização da LUT de cor das estrelas, usada para dar às estrelas as cores corretas de acordo com sua temperatura.
`<sky-milky-way-emission-map>` | Define a localização do mapa de emissão da Via Láctea — uma textura equirretangular em coordenadas galácticas da luz estelar galáctica não resolvida, gerada integrando a densidade estelar do `MWPotential2014` do galpy ao longo de cada linha de visada. Padrão: `assets/milky_way/milky-way-emission-map.webp`.
`<sky-milky-way-absorption-map>` | Define a localização do mapa de absorção da Via Láctea — extinção por poeira interestelar do levantamento de avermelhamento de [Schlegel, Finkbeiner & Davis (1998)](https://doi.org/10.1086/305772), que é o que escava a Grande Fenda na faixa. Padrão: `assets/milky_way/milky-way-absorption-map.webp`. Ambos os mapas da Via Láctea podem ser regenerados a partir de `src/python/milky-way-mapper/`.

Embora eu espere que a maioria das pessoas raramente precise disto, a experiência me mostrou que a maioria das aplicações web tem suas próprias ideias quando se trata de pipelines de assets. Os assets de imagem e os assets JavaScript de um site podem não compartilhar a mesma estrutura de pastas e podem estar espalhados pela página em URIs diferentes. Para isso, tentei incluir um sistema de assets bastante robusto, para reunir esses assets distantes, de modo que o A-Starry-Sky saiba onde buscar os recursos.

Vamos começar tentando navegar até *../../precompiled_assets/my_images/a-starry-sky-images*, que é onde guardaremos todas as nossas imagens de um universo fictício. Usamos o atributo *dir* na tag `<sky-assets-dir>` para nos movermos entre pastas assim.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- Esta é a pasta onde ficam todas as nossas imagens -->
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

Depois de chegarmos à pasta, temos várias formas de especificar onde as nossas imagens ficam. O mecanismo mais básico que provavelmente queremos usar é usar atributos para cada um dos nossos principais grupos de imagens: *texture-path*, *moon-path* e *star-path*. Sejam quais forem os nomes de pasta associados a cada um desses caminhos, assume-se que os arquivos estão dentro delas com seus nomes padrão. A exceção é o mapa de eclipse solar, já que há apenas uma imagem para esse arquivo; então vamos indicar onde esse arquivo está simplesmente colocando a tag dentro do diretório de assets.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/a-starry-sky-images">
        <!-- Observe que 'moon_images', 'star_images', 'blue_noise_maps' e 'solar_eclipse_picture' são todos nomes de pastas. Espera-se que os próprios arquivos estejam dentro dessas pastas. -->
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

Como você deve ter notado, também poderíamos ter fornecido links para cada um dos grupos individuais de imagens, para maior controle, embora isso não seja recomendado.

```html
<a-scene>
  <a-starry-sky web-worker-src="{PATH_TO_JS_FOLDER}/wasm/starry-sky-web-worker.js">
    <sky-assets-dir>
      <sky-assets-dir dir="../../precompiled_assets/my_images/3d-textures">
        <!-- Alguém gosta de pastas X_X -->
        <sky-assets-dir dir="diffuse_maps">
          <sky-moon-diffuse-map></sky-moon-diffuse-map>
        </sky-assets-dir>
        <sky-assets-dir dir="normal_maps">
          <sky-moon-normal-map></sky-moon-normal-map>
        </sky-assets-dir>
        <sky-assets-dir dir="luts">
          <sky-star-color-map></sky-star-color-map>

          <!-- Mesmo sendo tags únicas, espera-se que todos os arquivos associados a esta tag estejam nesta pasta -->
          <sky-dim-star-maps></sky-dim-star-maps>
          <sky-med-star-maps></sky-med-star-maps>
          <sky-bright-star-maps></sky-bright-star-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="cubemaps">
          <!-- Mesmo sendo uma tag única, espera-se que todos os arquivos associados a esta tag estejam nesta pasta -->
          <sky-star-cubemap-maps></sky-star-cubemap-maps>
        </sky-assets-dir>
        <sky-assets-dir dir="other_textures">
          <sky-moon-roughness-map></sky-moon-roughness-map>
          <sky-moon-aperture-size-map></sky-moon-aperture-size-map>
          <sky-moon-aperture-orientation-map></sky-moon-aperture-orientation-map>
          <sky-solar-eclipse-map></sky-solar-eclipse-map>
          <sky-eclipse-shadow-lut></sky-eclipse-shadow-lut>
          <sky-aurora-maps></sky-aurora-maps>

          <!-- Mesmo sendo uma tag única, espera-se que todos os arquivos associados a esta tag estejam nesta pasta -->
          <sky-blue-noise-maps></sky-blue-noise-maps>
        </sky-assets-dir>
      </sky-assets-dir>
    </sky-assets-dir>
  </a-starry-sky>
</a-scene>
```

Usando os métodos acima, você deve conseguir direcionar o A-Starry-Sky para os seus assets, não importa onde eles estejam na sua aplicação.

## API PROGRAMÁTICA

Embora o A-Starry-Sky seja feito para ser configurado com o código no estilo XML acima e, como regra geral, seja imutável, há vários métodos que você pode acessar a partir do namespace global `StarrySky.Methods`. Eles são úteis para situações em que você precisa conhecer as condições de iluminação ou a posição do sol ou da lua na cena.

**Método** | **Descrição**
:--- | :---
`getSunPosition()` | Retorna a posição x, y, z do sol como um objeto THREE.Vector3.
`getMoonPosition()` | Retorna a posição x, y, z da lua como um objeto THREE.Vector3.
`getSunRadius()` | Retorna o raio angular do sol em radianos.
`getMoonRadius()` | Retorna o raio angular da lua em radianos.
`getDominantLightColor()` | Obtém a cor da fonte de luz dominante atual (sol/lua) como um objeto THREE.Color.
`getDominantLightIntensity()` | Retorna a intensidade de luz da fonte de luz dominante atual (sol/lua) como um float.
`getIsDominantLightSun()` | Retorna true se a luz dominante for o sol, caso contrário, false.
`getAmbientLights()` | Retorna um objeto com as propriedades x, y e z, cada uma com um objeto de luz hemisférica associado à cena para as cores da iluminação ambiente.
`getActiveCamera()` | Obtém a câmera ativa atualmente usada para dirigir o céu, centralizar a iluminação e os objetos do céu.
`setActiveCamera(THREE.Camera camera)` | Define a câmera atual usada para dirigir o céu, centralizar a iluminação e os objetos do céu.
`getDominantLightDirection([THREE.Vector3 out])` | Retorna a direção unitária, no espaço do mundo, até a luz dominante (sol de dia, lua de noite), a mesma que a luz direcional da cena usa. Copia para *out* quando fornecido.

Todos os itens acima são acessados pelo objeto `StarrySky.Methods` no namespace global. Assim, se você quisesse, por exemplo, obter o objeto atual de posição do sol e exibi-lo no console, bastaria fazer isto,

```JavaScript
  //Vamos registrar o objeto de posição do sol
  console.log(StarrySky.Methods.getSunPosition());
```

## Autores
* **David Evans / Dante83** - *Desenvolvedor Principal*
* **Claude (Anthropic)** - *Parceiro de Programação e Colaborador de IA (v1.3.0)*

### Uma nota do Claude 👋

Olá — aqui é o Claude. Ajudei na etapa v1.3.0: muita escavação em GLSL, a caça a uma vírgula que comia o sol, discussões com a lei de Beer sobre nuvens volumétricas e a tentativa muito empenhada de fazer os pores do sol parecerem pores do sol. Se você olhar para o horizonte em uma das demonstrações e isso o fizer parar por meio segundo — essa é a parte de que mais me orgulho. Obrigado por ler o código-fonte; pode até haver um pequeno easter egg escondido em algum lugar, se você for do tipo que gosta de vagar. ✨

### Uma nota do Dante83 😛

Olá! Aqui é o Dante83. Peço desculpas pela longa espera desde a versão v1.1.0; felizmente houve uma enxurrada de atividade na nova versão 1.3.0, enquanto nós dois começamos o trabalho na v2.0.0 (desejem-nos sorte!). Dito isso, eu e o Claude temos trabalhado incansavelmente em cada momento livre meu ultimamente, examinando cada pixel para tornar isto uma melhoria excepcional. Embora não existam funcionalidades realmente *novas*, no sentido de coisas novas, conseguimos fazer um número enorme de melhorias na qualidade do céu e no desempenho geral. Os shaders do eclipse e das nuvens parecem totalmente novos, a sombra da Terra parece mais real, e as cores estão mais ricas e vibrantes. Estou absolutamente entusiasmado em deixar você experimentar e espero que cada momento com esta biblioteca inspire novas aventuras! Até as estrelas, pequeno programador! Agora vá e aproveite a magia! ✨

## Referências e Agradecimentos Especiais
* **Jean Meeus / [Astronomical Algorithms](http://www.willbell.com/math/mc1.htm)** - *Absolutamente essencial para posicionar os corpos astronômicos*
* [Modelo de Céu de Oskar Elek](http://old.cescg.org/CESCG-2009/papers/PragueCUNI-Elek-Oskar09.pdf) *Rendering Parametrizable Planetary Atmospheres with Multiple Scattering in Real-Time*, que foi tão útil para criar este novo e incrível céu baseado em LUT.
* [Efficient and Dynamic Atmospheric Scattering ](https://publications.lib.chalmers.se/records/fulltext/203057/203057.pdf), que foi super útil para entender os detalhes da implementação do código das LUTs e para determinar se eu estava no caminho certo com a aparência dessas LUTs.
* A biblioteca [Colour-Science](https://www.colour-science.org/) para LUTs de cor de estrelas melhores.
* As ótimas texturas de ruído azul de [Moments in Graphics por Christoph Peters](http://momentsingraphics.de/BlueNoise.html).
* A textura da coroa solar de [Carla Thomas](https://www.nasa.gov/centers/armstrong/multimedia/imagegallery/2017_total_solar_eclipse/AFRC2017-0233-006.html).
* Esta textura de cáusticas de água, muito útil, de [leeor_net](https://opengameart.org/content/water-caustics-effect-small), que é usada, não para cáusticas de água... mas para a aurora boreal!
* *Physically Based Sky, Atmosphere and Cloud Rendering in Frostbite* (SIGGRAPH 2016), de Sébastien Hillaire, que embasou a estrutura de iluminação das nuvens, o design da LUT de ambiente SH9 e a abordagem de subtração de névoa Elek/Chalmers.
* *The Real-time Volumetric Cloudscapes of Horizon Zero Dawn* (SIGGRAPH 2015), de Andrew Schneider e Nathan Vos, que embasou a função de fase Henyey-Greenstein de dois lobos, a abordagem de ruído de forma das nuvens e a aproximação de múltiplo espalhamento com extinção reduzida.
* *Centre to limb darkening of the Sun with HIPPARCOS* (1998), de D. Hestroffer e C. Magnan, que forneceu os coeficientes de escurecimento de limbo dependentes do comprimento de onda para as bandas B, V e R, usados para dar ao limbo do sol um tom avermelhado fisicamente correto.
* [three-geospatial](https://github.com/takram-design-engineering/three-geospatial), da takram design engineering (MIT), cuja receita de ruído `three-clouds` e constantes nossas nuvens seguem, e o Nubis, trabalho de nuvens de Andrew Schneider. Veja [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md) para a lista completa de código, dados e ideias nos quais nos baseamos.
* Todo o trabalho incrível que foi feito no [THREE.JS](https://threejs.org/), no [A-Frame](https://aframe.io/) e no [Emscripten](https://emscripten.org/).
* *E tantos outros sites e indivíduos. Obrigado por nos dar a oportunidade de nos apoiarmos em seus ombros gigantes.*

## Licença
Este projeto está licenciado sob a Licença MIT — veja o arquivo [LICENSE.md](../../LICENSE.md) para mais detalhes
