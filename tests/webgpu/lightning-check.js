//Run with shoot.mjs --eval in a stormy scene. Plays ten minutes of the fullest storm, asking for a strike
//by hand on every frame as well, and counts the flashes in the worst second. Then the same turned off.
(async () => {
  const director = StarrySky.skyDirectorRef, L = director.renderers.lightningRenderer, P = director.renderers.cloudRenderer.precipitation, settings = P.weather.settings;
  let t = 1e7, strikes = 0;
  document.addEventListener('starry-sky-lightning', () => { ++strikes; });
  const play = function(minutes, byHand){
    const peaks = []; let before = 0, rising = false, most = 0;
    strikes = 0;
    for(let i = 0; i < minutes * 3750; ++i){
      if(byHand) L.strike();
      L.tick(t += 16);
      const now = L.lamp.intensity;
      most = Math.max(most, now);
      if(now > before) rising = true;
      else if(now < before && rising){ rising = false; peaks.push(t); }
      before = now;
    }
    const worst = peaks.reduce((w, p) => Math.max(w, peaks.filter(q => q >= p && q < p + 1000).length), 0);
    return {strikes, flashes: peaks.length, worstSecond: worst, brightest: +most.toFixed(2)};
  };
  L.strike(); L.tick(t += 4000); await new Promise(r => setTimeout(r, 400));
  const was = {storm: settings.storm, flashes: settings.flashes};
  settings.storm = 1;
  const result = {byHand: play(10, true), natural: play(10, false)};
  settings.flashes = 0; play(0.05, false); result.off = play(5, true);
  Object.assign(settings, was); settings.storm = 0; settings.flashes = 0.5; play(0.05, false); result.calm = play(5, false);
  settings.storm = was.storm;
  return result;
})()
