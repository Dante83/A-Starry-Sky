//The WebGPU build of A-Starry-Sky. Load it after the shared scripts (see
//examples/desert-webgpu.html): it registers its own renderers and tables under the names
//SkyDirector already builds everything through, so the tags, assets, astronomy and lighting
//are the same code as the WebGL2 build.
import {AtmosphericLUTLibrary} from './passes/atmosphere-tables.js';
import {AtmosphereRenderer} from './passes/dome.js';
import {FogRenderer} from './passes/fog.js';
import {CloudLUTLibrary} from './passes/cloud-noise.js';
import {CloudRenderer} from './passes/clouds.js';
import {MeteringSurveyRenderer} from './passes/metering.js';
import {AuroraRenderer} from './passes/aurora.js';
import {TextureArrayBuilder, StellarLUTLibrary} from './textures.js';
import {SunRenderer} from './passes/sun.js';
import {MoonRenderer} from './passes/moon.js';
import {MeteorRenderer} from './passes/meteors.js';
import {FallingRenderer} from './passes/falling.js';
import {LightningRenderer} from './passes/lightning.js';
import {PrecipitationRenderer} from './passes/rain-shafts.js';
import {WorldLightingRenderer} from './passes/world-lighting.js';

StarrySky.TextureArrayBuilder = TextureArrayBuilder;
Object.assign(StarrySky.LUTlibraries, {AtmosphericLUTLibrary, StellarLUTLibrary, CloudLUTLibrary});
Object.assign(StarrySky.Renderers, {
  AtmosphereRenderer,
  AuroraRenderer,
  CloudRenderer,
  FallingRenderer,
  FogRenderer,
  LightningRenderer,
  MeteorRenderer,
  MeteringSurveyRenderer,
  MoonRenderer,
  PrecipitationRenderer,
  SunRenderer,
  WorldLightingRenderer
});
//SkyDirector waits for this.
StarrySky.webgpuLoaded = true;
window.dispatchEvent(new Event('starry-sky-webgpu-loaded'));
