//Does rain fall and dry out as it should?   node tests/weather/rain.mjs
import {medianDrop, fallSpeed, sharesLeft, humidity, SHARE_STEPS} from '../../src/webgpu/rain-physics.js';

let failed = 0;
const check = function(what, value, low, high){
  const good = value >= low && value <= high;
  if(!good) ++failed;
  console.log(`${good ? 'ok  ' : 'FAIL'} ${what}: ${value.toFixed(3)} (${low} to ${high})`);
};
const landing = (rate, fall, above, below) => sharesLeft(rate, fall, above, below)[SHARE_STEPS - 1];

check('median drop at 1 mm/h, mm', medianDrop(1), 0.85, 0.95);
check('median drop at 25 mm/h, mm', medianDrop(25), 1.7, 1.85);
check('a 1 mm drop falls at, m/s', fallSpeed(1), 3.8, 4.3);
check('a 5 mm drop falls at, m/s', fallSpeed(5), 8.8, 9.4);
check('humidity at 30 C over a dew point of 10 C', humidity(30, 10), 0.27, 0.31);
check('steady rain in damp air, share landing', landing(3, 500, 0, 0.1), 0.9, 1.0);
check('a downpour from 1500 m in fair air', landing(50, 1500, 0, 0.4), 0.8, 1.0);
check('light rain from 3500 m over a desert', landing(0.5, 3500, 0.35, 0.8), 0.0, 0.1);
let ordered = 1;
for(const rate of [0.1, 1, 10, 100]) for(const dry of [0, 0.2, 0.5, 0.9]){
  const s = sharesLeft(rate, 3000, 0, dry);
  for(let k = 1; k < SHARE_STEPS; ++k) if(s[k] > s[k - 1] + 1e-6 || s[k] > 1.000001 || s[k] < 0) ordered = 0;
}
check('never more rain lower down', ordered, 1, 1);
let harder = 1;
for(let r = 0.2; r < 100; r *= 2) if(landing(r * 2, 2000, 0, 0.5) < landing(r, 2000, 0, 0.5)) harder = 0;
check('heavy rain gets through better than light', harder, 1, 1);
process.exit(failed ? 1 : 0);
