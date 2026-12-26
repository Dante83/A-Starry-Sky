//Draws reference skies in headless Chrome on the real GPU.
//  node tests/webgpu/shoot.mjs --build gl,gpu --scene noon,night --out <dir> [--size 1920x1080]
//    [--frames 40] [--timing] [--ground] [--extra '{"speed":1}'] [--eval <file.js>]
//VENDOR holds aframe-1.8.0.min.js, aframe-master.module.min.js and three.{webgpu,tsl,core}.js.
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {serve} from './serve.mjs';
import {scenes} from './scenes.mjs';

const args = {};
process.argv.slice(2).forEach(function(a, i, all){
  if(a.startsWith('--')) args[a.slice(2)] = all[i + 1] && !all[i + 1].startsWith('--') ? all[i + 1] : true;
});
const builds = (args.build || 'gl,gpu').split(',');
const names = !args.scene || args.scene === 'all' ? Object.keys(scenes) : args.scene.split(',');
const [width, height] = (args.size || '1920x1080').split('x').map(Number);
const frames = Number(args.frames || 40);
const out = args.out || path.join(os.tmpdir(), 'starry-sky-shots');
fs.mkdirSync(out, {recursive: true});

const port = 8200 + process.pid % 700;
const server = await serve(port, path.resolve(process.env.VENDOR || 'vendor'));
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'starry-chrome-'));
//ANGLE on OpenGL is what lets headless Chrome hand out a hardware WebGPU adapter on Linux.
const chrome = spawn(process.env.CHROME || 'google-chrome', ['--headless=new', '--no-first-run', '--hide-scrollbars',
  '--use-angle=gl', '--enable-features=Vulkan', '--disable-vulkan-surface', '--enable-unsafe-webgpu',
  '--enable-webgpu-developer-features', '--ignore-gpu-blocklist', '--disable-gpu-vsync', '--force-device-scale-factor=1',
  `--window-size=${width},${height}`, `--remote-debugging-port=${port + 1000}`, `--user-data-dir=${profile}`, 'about:blank'], {stdio: 'ignore'});
const sleep = ms => new Promise(r => setTimeout(r, ms));

let target;
for(let i = 0; i < 80 && !target; ++i){
  await sleep(150);
  try{ target = (await (await fetch(`http://127.0.0.1:${port + 1000}/json`)).json()).find(t => t.type === 'page'); }catch{}
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise(r => { ws.onopen = r; });
let id = 0, log = [];
const waiting = new Map();
ws.onmessage = function(e){
  const m = JSON.parse(e.data);
  if(m.id){ waiting.get(m.id)?.(m.result ?? m); waiting.delete(m.id); }
  if(m.method === 'Runtime.consoleAPICalled') log.push(`[${m.params.type}] ` + m.params.args.map(a => a.value ?? a.description).join(' '));
  if(m.method === 'Runtime.exceptionThrown') log.push('[exception] ' + (m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text));
  if(m.method === 'Log.entryAdded') log.push(`[${m.params.entry.level}] ${m.params.entry.text} ${m.params.entry.url ?? ''}`);
};
const send = (method, params = {}) => new Promise(r => { waiting.set(++id, r); ws.send(JSON.stringify({id, method, params})); });
const evaluate = async function(expression){
  const r = await send('Runtime.evaluate', {expression, awaitPromise: true, returnByValue: true});
  if(r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
  return r.result?.value;
};
await send('Runtime.enable'); await send('Page.enable'); await send('Log.enable');
await send('Emulation.setDeviceMetricsOverride', {width, height, deviceScaleFactor: 1, mobile: false});
const inPage = fs.readFileSync(new URL('./in-page.js', import.meta.url), 'utf8');

let failed = false;
//--page <file> shoots a page of the repository as it is, instead of the generated ones.
for(const name of names) for(const build of builds){
  log = [];
  const query = new URLSearchParams({build, scene: name});
  if(args.timing) query.set('timing', '1');
  if(args.ground) query.set('ground', '1');
  if(args.extra) query.set('extra', args.extra);
  await send('Page.navigate', {url: args.page ? `http://localhost:${port}/${args.page}` : `http://localhost:${port}/examples/page?${query}`});
  try{
    await sleep(400);
    await evaluate(inPage);
    const result = await evaluate(`HARNESS.run(${frames}, ${!!args.timing})`);
    const image = await evaluate('HARNESS.image');
    fs.writeFileSync(path.join(out, `${name}-${build}.png`), Buffer.from(image.slice(image.indexOf(',') + 1), 'base64'));
    console.log(`${name} ${build}: ${JSON.stringify(result)}`);
    //What the script returns is printed; a picture in its .image is saved beside the others.
    if(args.eval){
      const {image: picture, ...said} = Object(await evaluate(fs.readFileSync(args.eval, 'utf8')));
      if(picture) fs.writeFileSync(path.join(out, `${name}-${build}-eval.png`), Buffer.from(picture.slice(picture.indexOf(',') + 1), 'base64'));
      console.log(JSON.stringify(said));
    }
  }
  catch(e){ failed = true; console.log(`${name} ${build}: FAILED ${e.message}`); }
  const seen = new Set(log.filter(l => args.verbose || /^\[(error|warning|exception|assert)/.test(l)).filter(l => !/favicon/.test(l)));
  if([...seen].some(l => /^\[(error|exception)/.test(l))) failed = true;
  [...seen].slice(0, 25).forEach(l => console.log('   ' + l.slice(0, 1500)));
}
ws.close(); chrome.kill(); server.close();
await sleep(300);
fs.rmSync(profile, {recursive: true, force: true, maxRetries: 5});
process.exit(failed ? 1 : 0);
