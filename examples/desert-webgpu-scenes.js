//The skies in the menu of desert-webgpu.html: the scene list of a-starry-sky-explorer, the one
//that runs on code-panda, plus this page's own demo. Each is the child tags of <a-starry-sky>,
//which are read once at load, so picking another reloads the page with ?scene=<name>.
//
//`live` names the sliders a scene offers, for the few values the sky reads every frame.

var DESERT = '<sky-location><sky-latitude>29.3709</sky-latitude><sky-longitude>-100.8959</sky-longitude></sky-location>';
var ADV = '<sky-lighting><sky-atmospheric-perspective-type>advanced</sky-atmospheric-perspective-type></sky-lighting>';
function time(date, utc, speed){
  return '<sky-time>' + (date ? '<sky-date>' + date + '</sky-date><sky-utc-offset>' + utc + '</sky-utc-offset>' : '') +
         '<sky-speed>' + speed + '</sky-speed></sky-time>';
}
function clouds(o){
  return '<sky-clouds>' +
    '<sky-cloud-coverage>' + o.low + '</sky-cloud-coverage>' +
    '<sky-cloud-type>' + o.lowType + '</sky-cloud-type>' +
    (o.mid != null ? '<sky-mid-cloud-coverage>' + o.mid + '</sky-mid-cloud-coverage>' +
                     '<sky-mid-cloud-type>' + o.midType + '</sky-mid-cloud-type>' +
                     '<sky-mid-cloud-height>' + (o.midHeight || 4500) + '</sky-mid-cloud-height>' : '') +
    '<sky-cloud-velocity-x>' + (o.vx != null ? o.vx : 30) + '</sky-cloud-velocity-x>' +
    '<sky-cloud-velocity-y>' + (o.vy != null ? o.vy : 15) + '</sky-cloud-velocity-y>' +
    '</sky-clouds>';
}
function halos(o){
  return '<sky-halos>' +
    '<sky-halo-display>' + o.display + '</sky-halo-display>' +
    '<sky-halo-ice-cloud>' + o.ice + '</sky-halo-ice-cloud>' +
    '<sky-halo-crystal-size>' + (o.size || 60) + '</sky-halo-crystal-size>' +
    '<sky-halo-turbulence>' + (o.turbulence || 0) + '</sky-halo-turbulence>' +
    (o.moon ? '<sky-halo-moon-intensity>' + o.moon + '</sky-halo-moon-intensity>' : '') +
    '</sky-halos>';
}

var SCENES = {
  'desert': {label: 'Desert demo - eclipse day at 800x', group: 'This page',
    inner: DESERT + time('2024-04-08 09:00:00', -5, 800) + ADV},

  //── from the A-Starry-Sky desert demo ──────────────────────────────────────────────────
  'today': {label: 'Today — Live Sky', group: 'Classic', inner: DESERT + ADV},
  'christmas-star': {label: 'Christmas Star, 1226', group: 'Classic',
    inner: time('1226-12-26 23:00:00', -6, 0) + ADV},
  'mars': {label: 'Mars Atmosphere', group: 'Classic', inner:
    '<sky-atmospheric-parameters>' +
    '<sky-rayleigh-beta><sky-parameters-color-red>19.918E-3</sky-parameters-color-red><sky-parameters-color-green>13.577E-3</sky-parameters-color-green><sky-parameters-color-blue>5.57E-3</sky-parameters-color-blue></sky-rayleigh-beta>' +
    '<sky-mie-beta><sky-parameters-color-red>10.0E-3</sky-parameters-color-red><sky-parameters-color-green>10.0E-3</sky-parameters-color-green><sky-parameters-color-blue>10.0E-3</sky-parameters-color-blue></sky-mie-beta>' +
    '<sky-mie-directional-g>0.9</sky-mie-directional-g><sky-ozone-percent-of-rayleigh>0.0</sky-ozone-percent-of-rayleigh>' +
    '<sky-radius-of-earth>3389.5</sky-radius-of-earth><sky-atmosphere-height>10.8</sky-atmosphere-height>' +
    '<sky-mie-scale-height>2.0</sky-mie-scale-height><sky-rayleigh-scale-height>30.0</sky-rayleigh-scale-height>' +
    '<sky-sun-angular-diameter>0.35</sky-sun-angular-diameter><sky-moon-angular-diameter>0.0</sky-moon-angular-diameter>' +
    '<sky-sun-intensity>590.0</sky-sun-intensity><sky-moon-intensity>0.0</sky-moon-intensity>' +
    '</sky-atmospheric-parameters>' + time(null, 0, 200) + ADV},
  'mie-rayleigh': {label: 'Wild Sky', group: 'Classic', inner:
    '<sky-atmospheric-parameters>' +
    '<sky-mie-beta><sky-parameters-color-red>2.0E-2</sky-parameters-color-red><sky-parameters-color-green>1.34E-2</sky-parameters-color-green><sky-parameters-color-blue>3.31E-2</sky-parameters-color-blue></sky-mie-beta>' +
    '<sky-rayleigh-beta><sky-parameters-color-red>1.0E-2</sky-parameters-color-red><sky-parameters-color-green>2.22E-2</sky-parameters-color-green><sky-parameters-color-blue>4.44E-2</sky-parameters-color-blue></sky-rayleigh-beta>' +
    '</sky-atmospheric-parameters>' + time(null, 0, 200) + ADV},
  'aurora': {label: 'Aurora Borealis', group: 'Classic', live: ['aurora'],
    inner: '<sky-location><sky-latitude>69.6</sky-latitude><sky-longitude>18.9</sky-longitude></sky-location>' +
           time('2024-03-20 22:00:00', 1, 60) + '<sky-aurora><sky-aurora-activity>5</sky-aurora-activity></sky-aurora>' + ADV},
  'clouds-light': {label: 'Clouds — Light', group: 'Classic',
    inner: DESERT + time('2024-10-22 11:00:00', -6, 200) + clouds({low: 25, lowType: 0.5}) + ADV},
  'clouds-medium': {label: 'Clouds — Medium', group: 'Classic',
    inner: DESERT + time('2024-10-22 11:00:00', -6, 200) + clouds({low: 55, lowType: 0.5}) + ADV},
  'clouds-heavy': {label: 'Clouds — Heavy', group: 'Classic',
    inner: DESERT + time('2024-10-22 11:00:00', -6, 200) + clouds({low: 85, lowType: 0.5}) + ADV},
  'eclipse': {label: 'Solar Eclipse 2024', group: 'Classic',
    inner: DESERT + time('2024-04-08 09:00:00', -5, 200) + ADV},
  'lunar-eclipse': {label: 'Lunar Eclipse 2018', group: 'Classic', inner:
    '<sky-location><sky-latitude>-40.9</sky-latitude><sky-longitude>174.9</sky-longitude></sky-location>' +
    time('2018-02-01 00:30:00', 13, 200) + ADV},
  'high-altitude': {label: 'High Altitude', group: 'Classic', inner:
    '<sky-atmospheric-parameters><sky-camera-height>20.0</sky-camera-height></sky-atmospheric-parameters>' +
    DESERT + time(null, 0, 200) + ADV},

  //── new in 1.3.0 ──────────────────────────────────────────────────────────
  'layered-clouds': {label: 'Layered Clouds — Cumulus under Altocumulus', group: 'Layered clouds',
    inner: DESERT + time('2024-10-22 14:00:00', -6, 60) +
           clouds({low: 35, lowType: 0.5, mid: 45, midType: 0.2, midHeight: 4500}) + ADV},
  'mackerel-sky': {label: 'Mackerel Sky', group: 'Layered clouds',
    inner: DESERT + time('2024-10-22 16:30:00', -6, 60) +
           clouds({low: 15, lowType: 0.5, mid: 75, midType: 0.05, midHeight: 5000, vx: 12, vy: 6}) + ADV},
  'overcast': {label: 'Overcast — Stratus under Altostratus', group: 'Layered clouds',
    inner: DESERT + time('2024-10-22 12:00:00', -6, 60) +
           clouds({low: 80, lowType: 0.1, mid: 85, midType: 1.0, midHeight: 4000, vx: 20, vy: 10}) + ADV},
  'storm': {label: 'Building Storm', group: 'Layered clouds',
    inner: DESERT + time('2024-10-22 17:00:00', -6, 60) +
           clouds({low: 25, lowType: 1.0, mid: 40, midType: 0.6, midHeight: 4500}) + ADV},
  'sunset-clouds': {label: 'Sunset through Layered Clouds', group: 'Layered clouds',
    inner: DESERT + time('2024-10-22 17:20:00', -6, 40) +
           clouds({low: 30, lowType: 0.45, mid: 50, midType: 0.25, midHeight: 4500}) + ADV},

  'sundogs': {label: 'Sundogs & Parhelic Circle', group: 'Halos',
    inner: DESERT + time('2024-01-20 08:10:00', -6, 4) + halos({display: 'sundogs', ice: 0.85, size: 70}) + ADV},
  'halo-22': {label: '22° Halo', group: 'Halos',
    inner: DESERT + time('2024-01-20 10:30:00', -6, 4) + halos({display: 'ring', ice: 0.8}) + ADV},
  'halo-arcs': {label: 'Tangent Arcs & Circumscribed Halo', group: 'Halos',
    inner: DESERT + time('2024-04-20 11:30:00', -6, 4) + halos({display: 'arcs', ice: 0.85, size: 80}) + ADV},
  'halo-mixed': {label: 'Full Halo Display', group: 'Halos',
    inner: DESERT + time('2024-01-20 09:10:00', -6, 4) + halos({display: 'mixed', ice: 0.9, size: 80}) + ADV},
  'moon-halo': {label: 'Moon Halo', group: 'Halos',
    inner: DESERT + time('2024-02-24 20:30:00', -6, 4) + halos({display: 'ring', ice: 0.8, moon: 1.0}) + ADV},

  'milky-way': {label: 'Milky Way — New Moon Night', group: 'Night',
    inner: DESERT + time('2024-08-05 23:30:00', -6, 10) +
           '<sky-milky-way><sky-milky-way-intensity>1.0</sky-milky-way-intensity></sky-milky-way>' + ADV},
  'aurora-storm': {label: 'Aurora — Great Storm (Kp 9)', group: 'Night', live: ['aurora'],
    inner: '<sky-location><sky-latitude>64.8</sky-latitude><sky-longitude>-147.7</sky-longitude></sky-location>' +
           time('2024-03-20 23:00:00', -9, 30) + '<sky-aurora><sky-aurora-activity>9</sky-aurora-activity></sky-aurora>' + ADV}
};

//Which scenes carry which live controls (the panel only shows what the scene actually has).
SCENES['sundogs'].live = SCENES['halo-22'].live = SCENES['halo-arcs'].live = SCENES['halo-mixed'].live = SCENES['moon-halo'].live = ['halos'];

//The order of the dropdown, grouped.
var SCENE_ORDER = ['desert', 'today', 'christmas-star', 'mars', 'mie-rayleigh', 'aurora', 'clouds-light', 'clouds-medium',
  'clouds-heavy', 'eclipse', 'lunar-eclipse', 'high-altitude',
  'layered-clouds', 'mackerel-sky', 'overcast', 'storm', 'sunset-clouds',
  'sundogs', 'halo-22', 'halo-arcs', 'halo-mixed', 'moon-halo',
  'milky-way', 'aurora-storm'];

//The menu itself, top right.
function mountSkyMenu(sceneName){
  var el = function(tag, props, parent){
    var e = Object.assign(document.createElement(tag), props);
    if(parent) parent.appendChild(e);
    return e;
  };
  var panel = el('div', {id: 'sky-menu'}, document.body);
  var select = el('select', {title: 'Sky'}, panel), groups = {};
  SCENE_ORDER.forEach(function(key){
    var scene = SCENES[key];
    groups[scene.group] = groups[scene.group] || el('optgroup', {label: scene.group}, select);
    el('option', {value: key, textContent: scene.label, selected: key === sceneName}, groups[scene.group]);
  });
  select.addEventListener('change', function(){
    var next = new URLSearchParams(location.search);
    next.set('scene', select.value);
    location.search = next.toString();
  });

  var SLIDERS = {
    aurora: [['Storm (Kp)', 'skyAurora', 'activity', 0, 9, 0.1]],
    halos: [['Ice cloud', 'skyHalos', 'iceCloud', 0, 1, 0.01], ['Turbulence', 'skyHalos', 'turbulence', 0, 1, 0.01],
      ['Crystal size', 'skyHalos', 'crystalSize', 10, 150, 1]]
  };
  (SCENES[sceneName].live || []).forEach(function(kind){
    SLIDERS[kind].forEach(function(s){
      var row = el('label', {textContent: s[0]}, panel);
      var input = el('input', {type: 'range', min: s[3], max: s[4], step: s[5]}, row);
      var value = el('span', {}, row);
      input.addEventListener('input', function(){
        StarrySky.DefaultData[s[1]][s[2]] = Number(input.value);
        value.textContent = input.value;
      });
      //The scene's own value, once the sky has read its tags.
      document.addEventListener('starry-sky-atmosphere-ready', function(){
        input.value = StarrySky.DefaultData[s[1]][s[2]];
        value.textContent = input.value;
      });
    });
  });
}
