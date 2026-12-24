import fs from 'node:fs';

//Frozen reference skies, drawn the same way by the GLSL and the WebGPU build.
//date is local time at the given place, as in <sky-date>. look is [yaw, pitch] in degrees.
const texas = {lat: 29.3709, lon: -100.8959, utc: -5};
//face turns the camera towards a body's azimuth at the given pitch; track looks right at it.
//Times were picked by the sun and moon heights the sky itself reports.
export const scenes = {
  noon:      {...texas, date: '2024-06-10 14:00:00', face: ['sun', 60, 25]},
  sun10:     {...texas, date: '2024-06-10 18:00:00', face: ['sun', 0, 15]},
  sunset2:   {...texas, date: '2024-06-10 18:38:00', face: ['sun', 0, 15]},
  sunset0:   {...texas, date: '2024-06-10 18:48:00', face: ['sun', 0, 15]},
  antisun0:  {...texas, date: '2024-06-10 18:48:00', face: ['sun', 180, 15]},
  dusk6:     {...texas, date: '2024-06-10 19:19:00', face: ['sun', 0, 15]},
  night:     {...texas, date: '2024-06-06 00:30:00', look: [190, 40]},
  fullmoon:  {...texas, date: '2024-06-21 23:00:00', face: ['moon', 0, 40]},
  solar:     {...texas, date: '2024-04-08 13:28:00', track: 'sun', fov: 30},
  lunar:     {...texas, date: '2025-03-14 01:58:00', track: 'moon', fov: 30},
  sundisk:   {...texas, date: '2024-06-10 18:00:00', track: 'sun', fov: 20},
  moondisk:  {...texas, date: '2024-06-18 22:00:00', track: 'moon', fov: 12},
  halos:     {...texas, date: '2024-06-10 16:40:00', track: 'sun', halos: 1},
  aurora:    {lat: 69.6, lon: 18.9, utc: 1, date: '2024-06-11 23:00:00', look: [0, 45], aurora: 6},
  cumulus:   {...texas, date: '2024-06-10 16:00:00', look: [90, 18], clouds: {coverage: 40, type: 0.55}},
  cloudset:  {...texas, date: '2024-06-10 18:38:00', face: ['sun', 0, 15], clouds: {coverage: 40, type: 0.55}},
  overcast:  {...texas, date: '2024-06-10 14:00:00', look: [180, 25], clouds: {coverage: 75, type: 0.2, mid: 40}},
  storm:     {...texas, date: '2024-06-10 17:00:00', look: [60, 15], clouds: {coverage: 20, type: 1.0}},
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
      ${tag('sky-cloud-start-seed', 1234567)}${tag('sky-cloud-velocity-x', c.wind ?? 0)}${tag('sky-cloud-velocity-y', 0)}
      ${tag('sky-mid-cloud-coverage', c.mid)}</sky-clouds>` : ''}
  </a-starry-sky>`;
}
