//The shape of lightning, grown the way air breaks down: a step at a time, each more likely where the field
//is stronger. The dielectric breakdown model of Niemeyer, Pietronero and Wiesmann, 1984, with the field from
//the sum over what has grown so far, as in Kim, Sewall, Sud and Lin, "Fast Simulation of Laplacian Growth",
//2007. No three and no page in here, so that Node can draw the shapes alone.
//
//  growToGround(random)    from the origin down to y = -1
//  growInCloud(random)     both ways out from the origin, to about x = -1 and 1, in a flat layer
//
//Both are generators: a step is a small part of a millisecond, so that a bolt can grow over many frames.
//They return {pieces, main}. pieces are [from, to, current, born, isMain]: places as [x, y, z], current 0 .. 1,
//and born 0 .. 1, when it grew, as the way along the channel. main is a list of the brightest channels, as places.

//Higher picks the strongest field more surely: fewer forks
//eta is a range, for some storms' bolts fork more than others. pull is how much the far end draws it.
const GROUND = {cells: 44, eta: [4.5, 6.0], pull: 0.16, most: 800};
const CLOUD = {cells: 34, eta: [3.8, 5.0], pull: 0.14, most: 600, layer: 4};
//How far a place strays from its cell, and pieces from straight, each time they are cut in two
//Side shoots shorter than this many steps are left out: they are too faint to see, and only look like fur
const TWIG = 4;
//How likely a step that turns back on the one before is, against one that goes on: or it folds over itself
const BACK = 0.04, ASIDE = 0.45;
const STRAY = 0.42, CROOKED = 0.17;
//What is kept of a step back the way it came, and of steps to the side: seen from the end, a wide swing looks
//like a fold
const BACKWARDS = 0.15, SIDEWAYS = 0.7;

function* grow(random, {eta: [low, high], pull, most, layer}, wanted, done){
  const eta = low + (high - low) * random();
  const cells = [], taken = new Set(), waiting = new Map();
  const key = (x, y, z) => x + ',' + y + ',' + z;
  const add = function(x, y, z, parent){
    const cell = {x, y, z, parent, steps: parent ? parent.steps + Math.hypot(x - parent.x, y - parent.y, z - parent.z) : 0.0, below: 0};
    cells.push(cell);
    taken.add(key(x, y, z));
    waiting.delete(key(x, y, z));
    //This much more field at every place that waits
    for(const c of waiting.values()) c.field += 1.0 - 0.5 / Math.hypot(c.x - x, c.y - y, c.z - z);
    for(let i = -1; i <= 1; ++i) for(let j = -1; j <= 1; ++j) for(let k = -1; k <= 1; ++k){
      const X = x + i, Y = y + j, Z = z + k, name = key(X, Y, Z);
      if(taken.has(name) || waiting.has(name) || (layer && Math.abs(Y) > layer)) continue;
      let field = 0.0;
      for(const o of cells) field += 1.0 - 0.5 / Math.hypot(o.x - X, o.y - Y, o.z - Z);
      const place = {x: X, y: Y, z: Z, field, parent: cell};
      place.eases = eases(place);
      waiting.set(name, place);
    }
    return cell;
  };
  const eases = function({x, y, z, parent: p}){
    if(!p.parent) return 1.0;
    const a = [x - p.x, y - p.y, z - p.z], b = [p.x - p.parent.x, p.y - p.parent.y, p.z - p.parent.z];
    const turn = (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / (Math.hypot(...a) * Math.hypot(...b));
    return turn < -0.1 ? BACK : turn < 0.4 ? ASIDE : 1.0;
  };
  let last = add(0, 0, 0, null);
  while(!done(last) && cells.length < most){
    const list = [...waiting.values()];
    let least = Infinity, greatest = -Infinity, sum = 0.0;
    for(const c of list){
      c.total = c.field / cells.length + pull * wanted(c);
      least = Math.min(least, c.total); greatest = Math.max(greatest, c.total);
    }
    for(const c of list) sum += c.odds = ((c.total - least) / (greatest - least || 1.0)) ** eta * c.eases;
    let at = random() * sum, chosen = list[list.length - 1];
    for(const c of list) if((at -= c.odds) <= 0.0){ chosen = c; break; }
    last = add(chosen.x, chosen.y, chosen.z, chosen.parent);
    yield;
  }
  return done(last) ? {cells, last} : null;
}

function finish(random, cells, ends, size, share, cuts, axis, way){
  //axis and way: which of x, y and z it runs along, and to which side
  for(const c of cells){
    c.raw = c.parent ? [c.x, c.y, c.z].map(v => (v + (random() - 0.5) * 2.0 * STRAY) / size) : [0.0, 0.0, 0.0];
    c.at = c.parent ? c.raw.map(function(v, i){ const d = v - c.parent.raw[i]; return c.parent.at[i] + d * (i !== axis ? SIDEWAYS : d * way < 0.0 ? BACKWARDS : 1.0); }) : [0.0, 0.0, 0.0];
  }
  //That took it further along than it should go
  const far = Math.abs(ends[0].at[axis]);
  for(const c of cells) c.at[axis] /= far;
  //What grew out of each place, itself included
  for(let i = cells.length - 1; i >= 0; --i){ ++cells[i].below; if(cells[i].parent) cells[i].parent.below += cells[i].below; }
  const ways = ends.map(function(end){ const way = []; for(let c = end; c; c = c.parent){ c.main = true; way.unshift(c.at); } return way; });
  let longest = 0.0, reach = 0.0;
  for(const c of cells) longest = Math.max(longest, c.steps);
  for(const e of ends) reach = Math.max(reach, e.steps);
  //How far each goes on, at the longest
  for(const c of cells) c.on = 0;
  for(let i = cells.length - 1; i >= 0; --i){ const c = cells[i]; if(c.parent) c.parent.on = Math.max(c.parent.on, c.on + 1); }
  for(const c of cells) c.kept = c.main || (c.parent.kept && (c.on + 1 >= TWIG || (!c.parent.main && c.parent.on === c.on + 1)));
  const pieces = [];
  const cut = function(a, b, current, was, is, main, times){
    if(!times){ pieces.push([a, b, current, was, is, main]); return; }
    const long = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    const middle = a.map((v, i) => (v + b[i]) * 0.5 + (random() - 0.5) * 2.0 * CROOKED * long);
    cut(a, middle, current, was, (was + is) * 0.5, main, times - 1);
    cut(middle, b, current, (was + is) * 0.5, is, main, times - 1);
  };
  //The one channel carries nearly all of it. The rest get what their own forks draw.
  for(const c of cells) if(c.parent && c.kept){
    const current = c.main ? 1.0 : Math.min(0.05 + share * Math.sqrt(c.below / cells.length * 4.0), 1.4 * share);
    cut(c.parent.at, c.at, current, Math.min(c.parent.steps / reach, 1.0), Math.min(c.steps / reach, 1.0), !!c.main, c.main ? cuts : cuts - 1);
  }
  //The main channel first, for whoever has not got room for all, then the stronger forks
  pieces.sort((a, b) => b[2] - a[2]);
  return {pieces: pieces.map(p => [p[0], p[1], p[2], p[3], p[5]]), main: ways};
}

export function* growToGround(random = Math.random){
  const size = GROUND.cells;
  let grown = null;
  while(!grown) grown = yield* grow(random, GROUND, c => -c.y / size, c => c.y <= -size);
  return finish(random, grown.cells, [grown.last], size, 0.35, 2, 1, -1);
}
export function* growInCloud(random = Math.random){
  //Each side as the ground's, but across, and one after the other: together, one starves the other
  const size = CLOUD.cells, sides = [];
  for(const side of [1, -1]){
    let grown = null;
    while(!grown) grown = yield* grow(random, CLOUD, c => side * c.x / size, c => side * c.x >= size);
    sides.push(finish(random, grown.cells, [grown.last], size, 0.3, 3, 0, side));
  }
  return {pieces: sides[0].pieces.concat(sides[1].pieces).sort((a, b) => b[2] - a[2]), main: [sides[0].main[0], sides[1].main[0]]};
}
