import fs from 'node:fs';

//Frozen reference skies, drawn the same way by the GLSL and the WebGPU build.
//date is local time at the given place, as in <sky-date>. look is [yaw, pitch] in degrees.
const texas = {lat: 29.3709, lon: -100.8959, utc: -5};
//face turns the camera towards a body's azimuth at the given pitch; track looks right at it.
//Times were picked by the sun and moon heights the sky itself reports.
export const scenes = {
  noon:      {...texas, date: '2024-06-10 14:00:00', face: ['sun', 60, 25]},
  sun10:     {...texas, date: '2024-12-12 17:54:00', face: ['sun', 0, 15]},
  sunset2:   {...texas, date: '2024-12-12 18:32:00', face: ['sun', 0, 15]},
  sunset0:   {...texas, date: '2024-12-12 18:42:00', face: ['sun', 0, 15]},
  antisun0:  {...texas, date: '2024-12-12 18:42:00', face: ['sun', 180, 15]},
  dusk6:     {...texas, date: '2024-12-12 19:13:00', face: ['sun', 0, 15]},
  night:     {...texas, date: '2024-06-06 00:30:00', look: [190, 40]},
  fullmoon:  {...texas, date: '2024-06-21 23:00:00', face: ['moon', 0, 40]},
  solar:     {...texas, date: '2024-04-08 13:28:00', track: 'sun', fov: 30},
  lunar:     {...texas, date: '2025-03-14 01:58:00', track: 'moon', fov: 30},
  sundisk:   {...texas, date: '2024-12-12 17:54:00', track: 'sun', fov: 20},
  moondisk:  {...texas, date: '2024-06-18 22:00:00', track: 'moon', fov: 12},
  halos:     {...texas, date: '2024-06-10 16:40:00', track: 'sun', halos: 1},
  aurora:    {lat: 69.6, lon: 18.9, utc: 1, date: '2024-12-11 23:00:00', look: [0, 45], aurora: 6},
  cumulus:   {...texas, date: '2024-06-10 16:00:00', look: [90, 18], clouds: {coverage: 40, type: 0.55}},
  cloudset:  {...texas, date: '2024-12-12 18:32:00', face: ['sun', 0, 15], clouds: {coverage: 40, type: 0.55}},
  cirrus:    {...texas, date: '2024-10-10 15:30:00', look: [60, 30], clouds: {coverage: 0, type: 0.5, high: 60, highType: 0.1}},
  veil:      {...texas, date: '2024-10-10 15:30:00', face: ['sun', 0, 35], halos: 0.8, clouds: {coverage: 0, type: 0.5, high: 95, highType: 0.9}},
  cirrusset: {...texas, date: '2024-10-10 19:18:00', face: ['sun', 0, 20], clouds: {coverage: 0, type: 0.5, high: 70, highType: 0.1}},
  overcast:  {...texas, date: '2024-06-10 14:00:00', look: [180, 25], clouds: {coverage: 75, type: 0.2, mid: 40}},
  storm:     {...texas, date: '2024-06-10 17:00:00', look: [60, 15], clouds: {coverage: 20, type: 1.0}},
  //weather: data.skyWeather, see src/webgpu/weather.js. land: hills and islands from serve.mjs
  shower:    {...texas, date: '2024-06-10 17:00:00', look: [60, 8], land: 1, clouds: {coverage: 40, type: 0.75}, weather: {rain: 3, convective: 1, temperature: 26, dewPoint: 18, wind: [3, 5]}},
  cloudburst:{...texas, date: '2024-06-10 17:00:00', look: [60, 8], land: 1, clouds: {coverage: 25, type: 1.0}, weather: {rain: 10, convective: 1, storm: 1, temperature: 28, dewPoint: 21, wind: [4, 6]}},
  steadyrain:{...texas, date: '2024-06-10 14:00:00', look: [180, 8], land: 1, clouds: {coverage: 95, type: 0.2, mid: 60}, weather: {rain: 3, temperature: 12, dewPoint: 11, wind: [2, 3]}},
  virga:     {lat: 34.5, lon: -110, utc: -7, date: '2024-07-10 18:40:00', face: ['sun', 40, 14], land: 1, clouds: {coverage: 30, type: 0.6, start: 3000}, weather: {shafts: 1, virga: 1, temperature: 35, dewPoint: 5, wind: [3, 3]}},
  snow:      {lat: 45, lon: 10, utc: 1, date: '2024-02-10 12:00:00', look: [60, 8], land: 1, clouds: {coverage: 60, type: 0.5}, weather: {rain: 1, convective: 0.6, temperature: -4, dewPoint: -5, wind: [2, 2]}},
  downpour:  {lat: 40, lon: -100, utc: -6, date: '2024-06-10 14:00:00', look: [60, 6], land: 1, clouds: {coverage: 95, type: 0.6, mid: 40}, weather: {rain: 12, convective: 0.5, storm: 1, temperature: 18, dewPoint: 16, wind: [4, 6]}},
  sleet:     {lat: 45, lon: 10, utc: 1, date: '2024-02-10 12:00:00', look: [60, 8], land: 1, clouds: {coverage: 95, type: 0.4}, weather: {rain: 2, temperature: 0.9, dewPoint: 0, wind: [3, 2]}},
  snowfall:  {lat: 45, lon: 10, utc: 1, date: '2024-02-10 12:00:00', look: [60, 8], land: 1, clouds: {coverage: 95, type: 0.4}, weather: {rain: 1.5, temperature: -4, dewPoint: -5, wind: [2, 2]}},
  //meteors: rate, seed, and which one to stop at when it is at its brightest: 0 is the brightest
  //of that shower in the batch, 1 the next. late is seconds after that. The camera turns to it.
  geminid:   {lat: 33, lon: -105, utc: -7, date: '2023-12-14 01:00:00', meteors: {rate: 20, shower: 11, pick: 0}, fov: 40},
  geminids:  {lat: 33, lon: -105, utc: -7, date: '2023-12-14 01:00:00', meteors: {rate: 20, shower: 11, pick: 6}, fov: 80},
  leonid:    {lat: 25, lon: -105, utc: -7, date: '2023-11-18 03:30:00', meteors: {rate: 100, shower: 10, pick: 0}, fov: 40},
  leontrain: {lat: 25, lon: -105, utc: -7, date: '2023-11-18 03:30:00', meteors: {rate: 100, shower: 10, pick: 0, late: 1.6}, fov: 40},
  leonlate:  {lat: 25, lon: -105, utc: -7, date: '2023-11-18 03:30:00', meteors: {rate: 100, shower: 10, pick: 0, late: 12}, fov: 25},
  ursid:     {lat: 45, lon: -105, utc: -7, date: '2028-12-22 01:30:00', meteors: {rate: 200, shower: 12, pick: 12}, fov: 40},
  fireball:  {lat: 45, lon: -105, utc: -6, date: '2023-08-13 02:00:00', meteors: {rate: 5, shower: 5, faintest: -8, pick: 2}, fov: 70},
  meteorstorm:{lat: 25, lon: -105, utc: -7, date: '2023-11-18 03:30:00', meteors: {rate: 3000, shower: 10, pick: 5}, fov: 80},
  perseid:   {lat: 45, lon: -105, utc: -6, date: '2023-08-13 02:00:00', meteors: {rate: 30, shower: 5, pick: 2}, fov: 40},
  lyrid:     {lat: 35, lon: -105, utc: -7, date: '2023-04-23 03:00:00', meteors: {rate: 60, shower: 1, pick: 2}, fov: 40},
  taurid:    {lat: 25, lon: -105, utc: -7, date: '2023-11-05 23:30:00', meteors: {rate: 100, shower: 8, pick: 1}, fov: 40},
  meteorcloud:{lat: 33, lon: -105, utc: -7, date: '2023-12-14 01:00:00', meteors: {rate: 20, shower: 11, pick: 0}, fov: 60, clouds: {coverage: 45, type: 0.5}},
  meteordusk:{lat: 45, lon: -105, utc: -6, date: '2023-08-12 20:50:00', meteors: {rate: 200, shower: 5, pick: 0}, fov: 60},
  meteornoon:{lat: 45, lon: -105, utc: -6, date: '2023-08-13 13:00:00', meteors: {rate: 1000, pick: 0}, look: [0, 45]},
  moonclouds:{...texas, date: '2024-06-21 23:00:00', face: ['moon', 40, 30], clouds: {coverage: 35, type: 0.5}}
};

//The example page's skies too, as menu-<name>, with their clocks stopped and a fixed cloud seed.
const menu = new Function(fs.readFileSync(new URL('../../examples/desert-webgpu-scenes.js', import.meta.url), 'utf8') + '; return SCENES;')();
const menuLook = {eclipse: {track: 'sun'}, 'lunar-eclipse': {track: 'moon'}, 'moon-halo': {track: 'moon'}};
Object.keys(menu).forEach(function(name){
  scenes['menu-' + name] = {...(menuLook[name] || (menu[name].group === 'Halos' ? {track: 'sun'} : {look: [200, 25]})),
    inner: menu[name].inner.replace(/<sky-speed>.*?<\/sky-speed>/, '<sky-speed>0</sky-speed>')
      .replace(/<sky-clouds>/, '<sky-clouds><sky-cloud-start-seed>1234567</sky-cloud-start-seed>')};
});

const tag = (name, value) => value === undefined ? '' : `<${name}>${value}</${name}>`;
export function skyMarkup(s){
  if(s.inner) return `<a-starry-sky web-worker-src="../dist/wasm/starry-sky-web-worker.js">${s.inner}</a-starry-sky>`;
  const c = s.clouds;
  return `<a-starry-sky web-worker-src="../dist/wasm/starry-sky-web-worker.js">
    <sky-location>${tag('sky-latitude', s.lat)}${tag('sky-longitude', s.lon)}</sky-location>
    <sky-time>${tag('sky-date', s.date)}${tag('sky-utc-offset', s.utc)}${tag('sky-speed', s.speed ?? 0)}</sky-time>
    <sky-lighting>${tag('sky-atmospheric-perspective-type', s.fog ?? 'advanced')}</sky-lighting>
    ${s.halos ? `<sky-halos>${tag('sky-halo-ice-cloud', s.halos)}</sky-halos>` : ''}
    ${s.aurora ? `<sky-aurora>${tag('sky-aurora-activity', s.aurora)}</sky-aurora>` : ''}
    ${c ? `<sky-clouds>${tag('sky-cloud-coverage', c.coverage)}${tag('sky-cloud-type', c.type)}
      ${tag('sky-cloud-start-height', c.start)}${tag('sky-cloud-start-seed', 1234567)}${tag('sky-cloud-velocity-x', c.wind ?? 0)}${tag('sky-cloud-velocity-y', 0)}
      ${tag('sky-mid-cloud-coverage', c.mid)}${tag('sky-mid-cloud-type', c.midType)}${tag('sky-high-cloud-coverage', c.high)}${tag('sky-high-cloud-type', c.highType)}</sky-clouds>` : ''}
  </a-starry-sky>`;
}
