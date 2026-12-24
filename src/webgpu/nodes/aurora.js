//The aurora's shaders: aurora-curtain.glsl, aurora-patch.glsl and aurora-march.glsl,
//which explain the constants. Each function returns the value of one texel.
import {Fn, If, Loop, Continue, float, int, ivec2, vec2, vec3, vec4, mix, select, smoothstep, step} from 'three/tsl';

export const MAP_K = 1.0723687100246826;
export const CURTAIN_TEXELS = 4096;
export const PATCH_TEXELS = 256;
const CURTAIN_U_RANGE = 6400.0;
const PATCH_EXTENT = 1200.0;

//Hash without sine (Dave Hoskins, https://www.shadertoy.com/view/4djSRW, MIT License),
//the GLSL's own. Cells come in as integers: neighbours must hash a shared corner alike, and
//no compiler can fold an offset through an integer the way it can regroup floats.
const hash22 = Fn(function([cell]){
  const p = vec2(cell).toVar();
  const p3 = p.xyx.mul(vec3(0.1031, 0.1030, 0.0973)).fract().toVar();
  p3.addAssign(p3.dot(p3.yzx.add(33.33)));
  return p3.xx.add(p3.yz).mul(p3.zy).fract().mul(2.0).sub(1.0);
});
const hash42 = Fn(function([p]){
  const p4 = p.xyxy.mul(vec4(0.1031, 0.1030, 0.0973, 0.1099)).fract().toVar();
  p4.addAssign(p4.dot(p4.wzxy.add(33.33)));
  return p4.xxyz.add(p4.yzzw).mul(p4.zywx).fract();
});

//Simplex noise from https://www.shadertoy.com/view/Msf3WH (MIT License)
const simplexNoise = Fn(function([p]){
  const K1 = 0.366025404, K2 = 0.211324865;
  const i = p.add(p.x.add(p.y).mul(K1)).floor().toVar();
  const a = p.sub(i).add(i.x.add(i.y).mul(K2)).toVar();
  const m = step(a.y, a.x);
  const o = vec2(m, m.oneMinus()).toVar();
  const b = a.sub(o).add(K2).toVar();
  const c = a.sub(1.0).add(2.0 * K2).toVar();
  const h = vec3(0.5).sub(vec3(a.dot(a), b.dot(b), c.dot(c))).max(0.0).toVar();
  const cell = ivec2(i).toVar();
  const n = h.mul(h).mul(h).mul(h).mul(vec3(a.dot(hash22(cell)), b.dot(hash22(cell.add(ivec2(o)))), c.dot(hash22(cell.add(1)))));
  return n.dot(vec3(70.0));
});

//The four arcs at x (0 to 1) along the strips: [fold in km, brightness, rays].
const ARC_WEIGHT = [0.6, 1.0, 0.8, 0.4];
export function curtainAt(x, U){
  const RAY_WIDTH = [6.0, 20.0], RAY_DRIFT = 0.3, RAY_CONTRAST = 0.65;
  const u = x.sub(0.5).mul(CURTAIN_U_RANGE).toVar();
  const t = U.time;
  const fold = [], brightness = [], rays = [];
  for(let k = 0; k < 4; ++k){
    fold.push(simplexNoise(vec2(u.div(500.0), t.mul(0.004).add(k * 11.3))).mul(70.0)
      .add(simplexNoise(vec2(u.div(150.0).add(k * 5.7), t.mul(0.012).add(k * 3.1))).mul(25.0))
      .add(simplexNoise(vec2(u.div(40.0), t.mul(0.03).add(k * 1.7))).mul(6.0)).mul(U.foldScale));
    const b = simplexNoise(vec2(u.div(900.0).add(k * 2.3), t.mul(0.003).add(k * 4.1)));
    brightness.push(smoothstep(-0.35, 0.5, b).mul(ARC_WEIGHT[k]));
    const r1 = simplexNoise(vec2(u.div(RAY_WIDTH[0]).sub(t.mul(RAY_DRIFT)), t.mul(0.05).add(k * 9.1)));
    const r2 = simplexNoise(vec2(u.div(RAY_WIDTH[1]).add(t.mul(0.3 * RAY_DRIFT)), t.mul(0.02).add(k * 6.7)));
    const r = r1.mul(0.6).add(r2.mul(0.4)).mul(0.5).add(0.5).clamp(0.0, 1.0).toVar();
    rays.push(r.mul(r).mul(RAY_CONTRAST).add(1.0 - RAY_CONTRAST));
  }
  return [vec4(...fold), vec4(...brightness), vec4(...rays)];
}

//The pulsating patches.
const valueNoise = Fn(function([p]){
  const cell = ivec2(p.floor()).toVar();
  const f = p.fract().toVar();
  f.assign(f.mul(f).mul(f.mul(-2.0).add(3.0)));
  const at = (x, y) => hash42(vec2(cell.add(ivec2(x, y)))).x;
  return mix(mix(at(0, 0), at(1, 0), f.x), mix(at(0, 1), at(1, 1), f.x), f.y);
});
const twoOctaves = Fn(function([p]){
  return valueNoise(p).mul(0.65).add(valueNoise(p.mul(2.3).add(7.1)).mul(0.35));
});
export const patchAt = (uv, U) => Fn(function(){
  const CELL = 80.0, DRIFT = 0.5, DUTY = 0.5, EASE_ON = 0.15, EASE_OFF = 0.2;
  const OCCUPANCY = 0.6, RAGGEDNESS = 0.55, MOTTLING = 0.45;
  //u along magnetic east, v poleward, km, as the march measures footprints.
  const foot = uv.sub(0.5).mul(2.0 * PATCH_EXTENT).toVar();
  const position = foot.sub(vec2(U.patchTime.mul(DRIFT), 0.0)).div(CELL).toVar();
  const cell = ivec2(position.floor()).toVar();
  const density = float(0.0).toVar();
  Loop({start: int(-1), end: int(1), condition: '<=', name: 'j'}, {start: int(-1), end: int(1), condition: '<=', name: 'i'}, function({i, j}){
    const neighbour = vec2(cell.add(ivec2(i, j))).toVar();
    const h = hash42(neighbour).toVar();
    const g = hash42(neighbour.add(71.3)).toVar();
    If(g.w.lessThanEqual(OCCUPANCY), function(){
      const centre = neighbour.add(0.2).add(h.xy.mul(0.6));
      const radius = h.z.mul(0.3).add(0.3).toVar();
      const local = position.sub(neighbour).toVar();
      const warp = vec2(twoOctaves(local.mul(3.0).add(g.xy.mul(17.0))), twoOctaves(local.mul(3.0).add(h.zw.mul(23.0)).add(5.2))).sub(0.5);
      const offset = position.sub(centre).add(warp.mul(radius.mul(2.0 * RAGGEDNESS))).toVar();
      offset.y.mulAssign(g.z.add(1.0));
      const shape = smoothstep(radius.mul(0.5), radius, offset.length()).oneMinus()
        .mul(twoOctaves(local.mul(6.0).add(g.zw.mul(31.0))).mul(MOTTLING).add(1.0 - MOTTLING));
      const cycle = U.patchTime.div(mix(5.0, 20.0, h.w)).add(g.x).fract().toVar();
      const pulse = smoothstep(0.0, EASE_ON, cycle).mul(smoothstep(DUTY - EASE_OFF, DUTY, cycle).oneMinus());
      density.assign(density.max(shape.mul(pulse).mul(g.y.mul(0.5).add(0.5))));
    });
  });
  return density.mul(smoothstep(250.0, 600.0, foot.y).oneMinus());
})();

//The march.
const SHEET_WIDTH = 3.0, HALO_WIDTH = 30.0, HALO_AMOUNT = 0.08;
const RED_SHEET_AMOUNT = 0.3, RED_HALO_AMOUNT = 0.1;
const COLUMN_KR = 10.0;
const LOWER_SCALE = 5.0, UPPER_SCALE = 22.0;
const GREEN_PER_PROMPT = 3.0;
const FOOT_HEIGHT = 100.0;
const SUNLIT_EMISSION = vec3(0.02137, 0.0, 0.14540);

const raySphereExit = function(r0, cosZenith, radius){
  const b = cosZenith.mul(r0).toVar();
  return b.mul(b).add((radius - r0) * (radius + r0)).max(0.0).sqrt().sub(b);
};
const columnProfile = Fn(function([h, peak, lower, upper]){
  const x = h.sub(peak).toVar();
  const shape = select(x.lessThan(0.0), x.mul(x).negate().div(lower.mul(lower)).exp(), x.negate().div(upper).exp());
  return shape.div(lower.mul(0.8862269).add(upper));
});
const greenOf = (prompt, h) => prompt.mul(GREEN_PER_PROMPT).mul(smoothstep(92.0, 104.0, h));

const rayMarch = function(A, U, T, direction, texel){
  const earth = A.C.radiusOfEarth;
  const steps = U.steps.mul(2.0).toVar();
  const tStart = raySphereExit(earth, direction.y, earth + 80.0).toVar();
  const span = raySphereExit(earth, direction.y, earth + 640.0).sub(tStart).toVar();
  const east = vec2(U.poleward.y.negate(), U.poleward.x).toVar();
  const at = t => vec3(0.0, earth, 0.0).add(direction.mul(t));
  //(u, v, h): km along the arc, km poleward, and the altitude, down the field line.
  const footprint = function(position){
    const r = position.length().toVar();
    const h = r.sub(earth).toVar();
    const ground = position.xz.mul(float(earth).div(r)).add(U.poleward.mul(h.sub(FOOT_HEIGHT).mul(U.cotDip))).toVar();
    return vec3(ground.dot(east), ground.dot(U.poleward), h);
  };
  const footPerKm = footprint(at(tStart.add(span))).xy.sub(footprint(at(tStart)).xy).abs().div(span.max(1e-3)).toVar();

  const peakHeight = mix(120.0, 95.0, U.energy).toVar();
  const redPerPrompt = mix(1.2, 0.15, U.energy).mul(U.redScale).toVar();
  const arcBase = vec4(0.1, 0.35, 0.6, 0.85).mul(U.ovalWidth).add(U.ovalOffset).toVar();
  const oneOverOvalDiameter = float(0.5).div(U.ovalRadius).toVar();
  const jitter = T.blueNoise.load(ivec2(texel.mod(128))).r.add(U.frame.mul(0.61803398875)).fract().toVar();

  const glow = vec3(0.0).toVar(), patchGlow = vec3(0.0).toVar();
  const footJump = footPerKm.length().toVar();
  Loop({start: int(0), end: int(steps.ceil()), condition: '<'}, function({i}){
    const stepFraction = float(i).add(jitter).div(steps).toVar();
    const dt = stepFraction.mul(2.0).mul(span).div(steps).toVar();
    const position = at(tStart.add(span.mul(stepFraction).mul(stepFraction))).toVar();
    const foot = footprint(position).toVar();

    If(U.patchScale.greaterThan(0.0), function(){
      const uv = foot.xy.div(2.0 * PATCH_EXTENT).add(0.5).toVar();
      If(uv.x.greaterThan(0.0).and(uv.y.greaterThan(0.0)).and(uv.x.lessThan(1.0)).and(uv.y.lessThan(1.0)), function(){
        const density = T.patches.sample(uv).level(footJump.mul(dt).mul(PATCH_TEXELS / (2.0 * PATCH_EXTENT)).max(1.0).log2()).r.toVar();
        If(density.greaterThan(1e-4), function(){
          const prompt = columnProfile(foot.z, float(105.0), float(LOWER_SCALE), float(12.0)).toVar();
          patchGlow.addAssign(U.promptEmission.mul(prompt).add(U.greenEmission.mul(greenOf(prompt, foot.z))).mul(dt.mul(density)));
        });
      });
    });

    const x = foot.x.div(CURTAIN_U_RANGE).add(0.5).toVar();
    If(x.lessThanEqual(0.0).or(x.greaterThanEqual(1.0)), () => { Continue(); });

    const lod = footPerKm.x.mul(dt).mul(CURTAIN_TEXELS / CURTAIN_U_RANGE).max(1.0).log2().toVar();
    const read = map => map.sample(vec2(x, 0.5)).level(lod);
    const fold = read(T.fold).toVar(), brightness = read(T.brightness).toVar(), rays = read(T.rays).toVar();

    const halfStepAcross = footPerKm.y.mul(dt).mul(0.5).toVar();
    const jump = halfStepAcross.mul(halfStepAcross).toVar();
    const sheetWidthSquared = jump.add(SHEET_WIDTH * SHEET_WIDTH).toVar();
    const haloWidthSquared = jump.add(HALO_WIDTH * HALO_WIDTH).toVar();
    const across = vec4(foot.y).sub(arcBase.add(foot.x.mul(foot.x).mul(oneOverOvalDiameter)).add(fold)).toVar();
    const acrossSquared = across.mul(across).toVar();
    const sheet = brightness.mul(rays).dot(acrossSquared.negate().div(sheetWidthSquared).exp()).mul(SHEET_WIDTH).div(sheetWidthSquared.sqrt()).toVar();
    const halo = brightness.dot(acrossSquared.negate().div(haloWidthSquared).exp()).mul(HALO_WIDTH).div(haloWidthSquared.sqrt()).toVar();
    If(sheet.add(halo).lessThan(1e-4), () => { Continue(); });

    const prompt = columnProfile(foot.z, peakHeight, float(LOWER_SCALE), float(UPPER_SCALE)).toVar();
    const red = redPerPrompt.mul(columnProfile(foot.z, float(240.0), float(35.0), float(90.0)));
    const curtain = sheet.add(halo.mul(HALO_AMOUNT)).toVar();
    const curtainEmission = U.promptEmission.mul(prompt).add(U.greenEmission.mul(greenOf(prompt, foot.z))).mul(curtain);
    const redEmission = U.redEmission.mul(sheet.mul(RED_SHEET_AMOUNT).add(halo.mul(RED_HALO_AMOUNT)).mul(red));

    //In sunlight: on the sun's side of the Earth, or clear of its shadow.
    const alongSun = position.dot(U.sunDirection).toVar();
    const fromShadowAxis = position.sub(U.sunDirection.mul(alongSun)).length();
    const sunlit = select(alongSun.greaterThan(0.0), float(1.0), smoothstep(earth + 60.0, earth + 140.0, fromShadowAxis));
    const resonant = columnProfile(foot.z, peakHeight.add(100.0), float(40.0), float(200.0)).mul(20.0);
    glow.addAssign(curtainEmission.add(redEmission).add(SUNLIT_EMISSION.mul(curtain.mul(sunlit).mul(resonant))).mul(dt));
  });
  return glow.mul(U.columnScale).add(patchGlow.mul(U.patchScale)).mul(COLUMN_KR);
};

export const marchAt = (A, U, T, texel, size, history) => Fn(function(){
  const p = vec2(texel).add(0.5).add(U.jitter).div(size).mul(2.0).sub(1.0).mul(MAP_K).toVar();
  const pSquared = p.dot(p).toVar();
  const direction = vec3(p.x.mul(2.0), pSquared.oneMinus(), p.y.mul(2.0)).div(pSquared.add(1.0)).toVar();
  const glow = vec3(0.0).toVar();
  //Only ever above the horizon; the guard band below stays empty.
  If(direction.y.greaterThan(0.0), function(){
    glow.assign(rayMarch(A, U, T, direction, texel));
  });
  return mix(history.load(ivec2(texel)).rgb, glow, U.historyBlend);
})();
