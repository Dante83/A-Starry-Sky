//How rain falls, in plain numbers: no three.js here, so tests/weather/rain.mjs can check it.
//Rates are mm/h of water, sizes mm, heights meters, temperatures C.

//Drop sizes in rain (Marshall and Palmer 1948): N(D) = 8000 exp(-slope D), per m3 per mm
export const slopeOf = rate => 4.1 * Math.pow(Math.max(rate, 1e-3), -0.21);
//Half the water is in drops smaller than this
export const medianDrop = rate => 3.67 / slopeOf(rate);
//m/s, still air (Atlas and others 1973)
export const fallSpeed = D => Math.max(0.2, 9.65 - 10.3 * Math.exp(-0.6 * D));
export const hailSpeed = D => 9.0 * Math.sqrt(0.1 * D);
export const SNOW_SPEED = 1.2;

//hPa over water (Bolton 1980)
export const vapourPressure = T => 6.112 * Math.exp(17.67 * T / (T + 243.5));
export const humidity = (T, dewPoint) => Math.min(1.0, vapourPressure(Math.min(dewPoint, T)) / vapourPressure(T));
//Where rising air clouds over
export const liftedBase = (T, dewPoint) => 125.0 * Math.max(0.0, T - dewPoint);

//Share of rain still falling, at SHARE_STEPS even steps from the cloud's base to the ground.
//A drop of radius r shrinks by r dr/dt = -dryness * GROWTH * ventilation, so it is the small ones
//that go first. dryAbove and dryBelow are 1 - humidity at the base and at the ground.
export const SHARE_STEPS = 16;
const GROWTH = 1.0e-10;   //m2/s, the heat and vapour terms together at 10 to 20 C
export function sharesLeft(rate, fall, dryAbove, dryBelow, out = new Float32Array(SHARE_STEPS)){
  const slope = slopeOf(rate), BINS = 24, INNER = 4;
  out.fill(0.0);
  let all = 0.0;
  for(let i = 0; i < BINS; ++i){
    const born = (i + 0.5) * 10.0 / slope / BINS;
    //What this size brings down: water, times speed, times how many
    const flux = Math.exp(-slope * born) * born * born * born * fallSpeed(born);
    all += flux;
    let D = born;
    for(let k = 0; k < SHARE_STEPS; ++k){
      out[k] += flux * (D / born) ** 3;
      for(let j = 0; j < INNER && D > 0.0; ++j){
        const f = (k + (j + 0.5) / INNER) / (SHARE_STEPS - 1), dryness = dryAbove + (dryBelow - dryAbove) * Math.min(f, 1.0);
        const v = fallSpeed(D), ventilation = 0.78 + 0.262 * Math.sqrt(v * D * 1e-3 / 1.5e-5);
        const r2 = 0.25e-6 * D * D - 2.0 * dryness * GROWTH * ventilation / v * fall / (SHARE_STEPS - 1) / INNER;
        D = r2 > 0.0 ? 2.0e3 * Math.sqrt(r2) : 0.0;
      }
    }
  }
  for(let k = 0; k < SHARE_STEPS; ++k) out[k] /= all;
  return out;
}
