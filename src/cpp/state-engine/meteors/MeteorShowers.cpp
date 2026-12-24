#include "MeteorShowers.h"
#include "MeteorColors.h"
#include "../Constants.h"
#include <algorithm>
#include <cmath>
#include <vector>

//What a shower's stones are made of, which decides how they burn.
struct Material{
  double density;    //kg/m^3
  double heat;       //J/kg to vaporize it, drag and all
  double grains;     //how readily it crumbles into dust, as a multiple of a solid stone's surface
  double strength;   //Pa of air pressure that breaks a typical one
  double boils;      //K at which its surface gives way
};
const Material COMET = {1000.0, 6.0e6, 1.3, 3.0e4, 2350.0};
const Material FLUFF = {350.0, 3.0e6, 4.0, 5.0e3, 1650.0};       //the Draconids
const Material ROCK = {2600.0, 7.0e6, 1.4, 2.0e5, 2300.0};       //the Geminids
const Material MIXED = {1800.0, 6.0e6, 1.7, 6.0e4, 2550.0};

//Peaks, rates, speeds, population index and radiants: IMO Meteor Shower Calendar 2027, Table 5,
//and the drift of the radiants from its Table 6. Solar longitudes are J2000, so this holds in
//any year. The slopes, 10^(-B |longitude - peak|), are Jenniskens 1994, A&A 287, 990, Tables 3b
//and 3c. He has none for the Draconids: theirs is read off the IMO's five days of activity.
struct MeteorSource{
  double longitude, zhr;
  double rise, fall;                       //slopes of the peak
  double background, backgroundRise, backgroundFall;   //the share under the peak that is broad
  double speed, r;                         //km/s before the Earth slows it; population index
  double ra, dec, raDrift, decDrift;       //degrees, and degrees per degree of solar longitude
  double spread;                           //degrees
  const float* mix;
  Material material;
  double speedSpread;                      //km/s either way: none for a shower, whose stones share an orbit
};
const MeteorSource SHOWERS[] = {
  {283.15, 80.0, 2.5, 2.5, 0.15, 0.37, 0.45, 41.0, 2.1, 230.0, 49.0, 0.6, -0.2, 0.7, METEOR_MIX_QUA, MIXED},    //0 Quadrantids
  {32.32, 18.0, 0.22, 0.22, 0.0, 1.0, 1.0, 49.0, 2.1, 271.0, 34.0, 1.0, 0.0, 0.7, METEOR_MIX_LYR, COMET},       //1 April Lyrids
  {45.5, 50.0, 0.08, 0.08, 0.0, 1.0, 1.0, 66.0, 2.4, 338.0, -1.0, 0.85, 0.4, 0.8, METEOR_MIX_ORI, COMET},       //2 Eta Aquariids: Halley's dust, like the Orionids
  {128.0, 5.0, 0.041, 0.041, 0.0, 1.0, 1.0, 23.0, 2.5, 307.0, -10.0, 0.85, 0.25, 1.5, METEOR_MIX_CAP, COMET},   //3 Alpha Capricornids
  {128.0, 25.0, 0.091, 0.091, 0.0, 1.0, 1.0, 41.0, 2.5, 340.0, -16.0, 0.75, 0.25, 1.0, METEOR_MIX_AQR, ROCK},   //4 Southern delta Aquariids
  {140.0, 110.0, 0.35, 0.35, 0.25, 0.05, 0.092, 59.0, 2.2, 48.0, 58.0, 1.3, 0.15, 0.8, METEOR_MIX_PER, COMET},  //5 Perseids
  {195.4, 5.0, 0.4, 0.4, 0.0, 1.0, 1.0, 20.0, 2.6, 263.0, 56.0, 0.0, 0.0, 1.0, METEOR_MIX_DRA, FLUFF},          //6 Draconids
  {208.0, 20.0, 0.12, 0.12, 0.0, 1.0, 1.0, 66.0, 2.5, 95.0, 16.0, 0.7, 0.1, 0.8, METEOR_MIX_ORI, COMET},        //7 Orionids
  {223.0, 7.0, 0.026, 0.026, 0.0, 1.0, 1.0, 27.0, 2.3, 52.0, 15.0, 0.8, 0.15, 2.5, METEOR_MIX_TAU, COMET},      //8 Southern Taurids
  {230.0, 5.0, 0.026, 0.026, 0.0, 1.0, 1.0, 29.0, 2.3, 58.0, 22.0, 0.9, 0.2, 2.5, METEOR_MIX_TAU, COMET},       //9 Northern Taurids
  {235.27, 15.0, 0.55, 0.55, 0.17, 0.025, 0.15, 71.0, 2.5, 152.0, 22.0, 0.6, -0.4, 0.4, METEOR_MIX_LEO, COMET}, //10 Leonids
  {262.2, 150.0, 0.59, 0.81, 0.2, 0.09, 0.31, 35.0, 2.6, 112.0, 33.0, 1.0, 0.0, 0.6, METEOR_MIX_GEM, ROCK},     //11 Geminids
  {270.7, 10.0, 0.9, 0.9, 0.17, 0.08, 0.2, 33.0, 2.8, 217.0, 76.0, 0.0, -0.4, 0.8, METEOR_MIX_NORMAL, COMET}    //12 Ursids: not in the catalogue
};
const int NUMBER_OF_SHOWERS = sizeof(SHOWERS) / sizeof(SHOWERS[0]);

//The meteors of any night come from six broad patches fixed against the sun (Jones & Brown 1993), and
//some from no direction in particular.
//Here ra is ecliptic longitude from the sun and dec is ecliptic latitude, in degrees. The
//antihelion rate is the IMO's; the others are set by hand to give the few an hour of an
//ordinary evening and the dozen or so before dawn. The spreads of speed are set by hand too,
//leaning fast: at one brightness a slow stone is a far bigger, and so rarer, one.
const MeteorSource SPORADICS[] = {
  {0.0, 4.0, 0.0, 0.0, 0.0, 0.0, 0.0, 32.0, 3.0, 342.0, 0.0, 0.0, 0.0, 12.0, METEOR_MIX_NORMAL, MIXED, 8.0},   //13 helion
  {0.0, 4.0, 0.0, 0.0, 0.0, 0.0, 0.0, 32.0, 3.0, 198.0, 0.0, 0.0, 0.0, 12.0, METEOR_MIX_NORMAL, MIXED, 8.0},   //14 antihelion
  {0.0, 7.0, 0.0, 0.0, 0.0, 0.0, 0.0, 62.0, 3.0, 271.0, 19.0, 0.0, 0.0, 12.0, METEOR_MIX_NORMAL, COMET, 6.0},  //15 north apex
  {0.0, 7.0, 0.0, 0.0, 0.0, 0.0, 0.0, 62.0, 3.0, 273.0, -11.0, 0.0, 0.0, 12.0, METEOR_MIX_NORMAL, COMET, 6.0}, //16 south apex
  {0.0, 2.0, 0.0, 0.0, 0.0, 0.0, 0.0, 36.0, 3.0, 271.0, 58.0, 0.0, 0.0, 12.0, METEOR_MIX_NORMAL, MIXED, 8.0},  //17 north toroidal
  {0.0, 2.0, 0.0, 0.0, 0.0, 0.0, 0.0, 36.0, 3.0, 274.0, -60.0, 0.0, 0.0, 12.0, METEOR_MIX_NORMAL, MIXED, 8.0}, //18 south toroidal
  {0.0, 3.0, 0.0, 0.0, 0.0, 0.0, 0.0, 52.0, 3.0, 0.0, 0.0, 0.0, 0.0, 0.0, METEOR_MIX_NORMAL, MIXED, 16.0}      //19 from anywhere at all
};
const int NUMBER_OF_SPORADICS = sizeof(SPORADICS) / sizeof(SPORADICS[0]);

//The odds that a practised observer notices a meteor this many magnitudes above the faintest
//star they can see, in steps of 0.2 from -0.4: IMO Handbook for Meteor Observers, Table 7.4,
//after Koschack & Rendtel 1990.
const double NOTICED[] = {0.00046, 0.0011, 0.0023, 0.0046, 0.0081, 0.0122, 0.0182, 0.0257, 0.03444, 0.04365, 0.05495, 0.06918, 0.08511,
  0.10351, 0.13, 0.16, 0.2, 0.24, 0.29, 0.34674, 0.4, 0.46, 0.52, 0.57544, 0.63096, 0.67764, 0.71, 0.74, 0.77, 0.79, 0.81, 0.83, 0.85, 0.87,
  0.89, 0.91, 0.93, 0.94, 0.96, 0.98, 1.0};
const double LIMITING_MAGNITUDE = 6.5;     //the sky a ZHR is quoted for
//A ZHR counts what one observer sees, in a field 52.5 degrees in radius, and the sky around them
//holds more. This is the share of it in such a field, looking 50 degrees up, as
//tests/meteors/meteors.mjs measures it. Bright meteors are seen from far off, low down, so a
//shower rich in them (a small r) has more outside the field.
static double shareInView(double r){ return 0.352 + 0.065 * (r - 2.0); }
//Turned up past this, only the richest shower grows, as it does in a real storm
const float MOST_OF_THE_REST = 10.0f;
//Small stones crumble as they burn, which spends them sooner than a solid pebble: how many times
//over their surface has grown by the end
const double CRUMBLING = 9.0;
//An eye loses a moving light sooner than a star
const double FAINTEST_MOVING = 5.0;
const double FARTHEST = 600.0;             //km along the ground
const double SKY_EARTH_RADIUS = 6371.0;

//Density of the air from 60 km up, every 5 km, in kg/m^3: US Standard Atmosphere 1976
const double AIR[] = {3.10e-4, 1.63e-4, 8.28e-5, 3.99e-5, 1.85e-5, 8.22e-6, 3.42e-6, 1.39e-6, 5.60e-7, 2.33e-7, 9.71e-8, 4.29e-8, 2.22e-8,
  1.30e-8, 8.15e-9, 5.5e-9, 3.83e-9, 2.8e-9, 2.08e-9};
static double airDensity(double height){
  double at = std::min(std::max((height - 60.0) / 5.0, 0.0), 17.999);
  int i = static_cast<int>(at);
  return AIR[i] * pow(AIR[i + 1] / AIR[i], at - i);
}
static double smoothstep(double a, double b, double x){
  double t = std::min(std::max((x - a) / (b - a), 0.0), 1.0);
  return t * t * (3.0 - 2.0 * t);
}
static double noticed(double magnitudesAboveLimit){
  double at = (magnitudesAboveLimit + 0.4) / 0.2;
  if(at < 0.0){ return 0.0; }
  int i = static_cast<int>(at);
  return i >= 40 ? 1.0 : NOTICED[i] + (NOTICED[i + 1] - NOTICED[i]) * (at - i);
}

//Degrees of solar longitude since a shower's peak, -180 to 180
static double sincePeak(const MeteorSource& shower, double sun){
  return fmod(fmod(sun - shower.longitude, 360.0) + 540.0, 360.0) - 180.0;
}
static double activity(const MeteorSource& shower, double from){
  const double away = fabs(from);
  //Past the longest listed activity there is nothing to tell from the sporadics
  if(away > 40.0){ return 0.0; }
  const double zhr = shower.zhr * ((1.0 - shower.background) * pow(10.0, -away * (from < 0.0 ? shower.rise : shower.fall))
    + shower.background * pow(10.0, -away * (from < 0.0 ? shower.backgroundRise : shower.backgroundFall)));
  return zhr < 0.3 ? 0.0 : zhr;
}

MeteorShowers::MeteorShowers(Location* locationRef){
  location = locationRef;
  state = 1;
  faintestMagnitude = LIMITING_MAGNITUDE + 0.4;
}

//Mulberry32
double MeteorShowers::random(){
  state += 0x6D2B79F5u;
  unsigned int t = state;
  t = (t ^ (t >> 15)) * (t | 1u);
  t ^= t + (t ^ (t >> 7)) * (t | 61u);
  return (static_cast<double>(t ^ (t >> 14)) + 0.5) / 4294967296.0;
}
double MeteorShowers::gaussian(){
  return sqrt(-2.0 * log(random())) * cos(PI_TIMES_TWO * random());
}

int MeteorShowers::fill(double solarLongitude, double siderealTime, double seconds, double skySpeed, float rate, double faintest, unsigned int seed, float* out, int maximum){
  state = seed;
  faintestMagnitude = std::min(faintest, LIMITING_MAGNITUDE + 0.4);
  int count = 0;
  const double latitude = location->lat * DEG_2_RAD;
  const double sinLatitude = sin(latitude), cosLatitude = cos(latitude);
  const double obliquity = 23.4393 * DEG_2_RAD;
  const double STEP = 5.0;
  int richest = -1;
  double most = 0.0;
  for(int i = 0; i < NUMBER_OF_SHOWERS; ++i){
    const double zhr = activity(SHOWERS[i], sincePeak(SHOWERS[i], solarLongitude));
    if(zhr > most){ most = zhr; richest = i; }
  }
  for(double t = 0.0; t < seconds; t += STEP){
    const double step = std::min(STEP, seconds - t);
    const double sun = solarLongitude + skySpeed * t * INV_SECONDS_IN_DAY * 0.98564736;
    const double sidereal = siderealTime + skySpeed * t * INV_SECONDS_IN_DAY * 1.00273791 * PI_TIMES_TWO;
    const int first = count;
    for(int i = 0; i < NUMBER_OF_SHOWERS + NUMBER_OF_SPORADICS; ++i){
      const bool isShower = i < NUMBER_OF_SHOWERS;
      const MeteorSource& source = isShower ? SHOWERS[i] : SPORADICS[i - NUMBER_OF_SHOWERS];
      double zhr = source.zhr, ra, dec;
      if(isShower){
        const double from = sincePeak(source, sun);
        zhr = activity(source, from);
        if(zhr <= 0.0){ continue; }
        ra = (source.ra + source.raDrift * from) * DEG_2_RAD;
        dec = (source.dec + source.decDrift * from) * DEG_2_RAD;
      }
      else{
        const double lambda = (sun + source.ra) * DEG_2_RAD, beta = source.dec * DEG_2_RAD;
        ra = atan2(sin(lambda) * cos(obliquity) - tan(beta) * sin(obliquity), cos(lambda));
        dec = asin(sin(beta) * cos(obliquity) + cos(beta) * sin(obliquity) * sin(lambda));
      }
      const double hourAngle = sidereal - ra;
      double radiant[3] = {
        cosLatitude * sin(dec) - sinLatitude * cos(dec) * cos(hourAngle),
        sinLatitude * sin(dec) + cosLatitude * cos(dec) * cos(hourAngle),
        cos(dec) * sin(hourAngle)};
      const bool fromAnywhere = i == NUMBER_OF_SHOWERS + NUMBER_OF_SPORADICS - 1;
      if(!fromAnywhere && radiant[1] <= 0.0){ continue; }
      const double expected = (i == richest ? rate : std::min(rate, MOST_OF_THE_REST)) * zhr * (fromAnywhere ? 1.0 : radiant[1]) / shareInView(source.r) * step * INV_SECONDS_IN_HOUR;
      //Poisson, by counting arrivals
      for(double arrival = -log(random()); arrival < expected && count < maximum; arrival -= log(random())){
        if(fromAnywhere){
          //As many cross a level patch of air as its slant to them allows
          const double up = sqrt(random()), azimuth = PI_TIMES_TWO * random();
          radiant[0] = sqrt(1.0 - up * up) * cos(azimuth);
          radiant[1] = up;
          radiant[2] = sqrt(1.0 - up * up) * sin(azimuth);
        }
        float* meteor = out + count * METEOR_FLOATS;
        if(make(source, radiant, meteor)){
          meteor[0] = static_cast<float>(t + step * random());
          meteor[9] = static_cast<float>(i);
          ++count;
        }
      }
    }
    //In order of their start, so the renderer only ever has to look at the next one
    std::vector<int> order(count - first);
    for(size_t k = 0; k < order.size(); ++k){ order[k] = first + k; }
    std::sort(order.begin(), order.end(), [out](int a, int b){ return out[a * METEOR_FLOATS] < out[b * METEOR_FLOATS]; });
    std::vector<float> copy(out + first * METEOR_FLOATS, out + count * METEOR_FLOATS);
    for(size_t k = 0; k < order.size(); ++k){
      std::copy_n(copy.begin() + (order[k] - first) * METEOR_FLOATS, METEOR_FLOATS, out + (first + k) * METEOR_FLOATS);
    }
  }
  return count;
}

//Picks a place and a brightness until a person would have noticed the result, then burns it.
bool MeteorShowers::make(const MeteorSource& source, const double* radiant, float* out){
  double magnitude = 0.0, apparent = 0.0, x = 0.0, y = 0.0, z = 0.0;
  bool seen = false;
  for(int attempt = 0; attempt < 20000 && !seen; ++attempt){
    //N(brighter than m) goes as r^m
    magnitude = faintestMagnitude + log(random()) / log(source.r);
    const double ground = FARTHEST * sqrt(random()), azimuth = PI_TIMES_TWO * random();
    x = ground * cos(azimuth);
    z = ground * sin(azimuth);
    y = 95.0 - ground * ground / (2.0 * SKY_EARTH_RADIUS);
    const double distance = sqrt(ground * ground + y * y);
    if(y / distance < 0.03){ continue; }
    //Magnitudes are quoted for 100 km straight up; the air takes about a fifth of one per airmass
    apparent = magnitude + 5.0 * log10(distance * 0.01) + 0.2 * (distance / y - 1.0);
    seen = random() < noticed(LIMITING_MAGNITUDE - apparent);
  }
  if(!seen){ return false; }

  //A shower's radiant is a small patch
  double from[3], length = 0.0;
  for(int i = 0; i < 3; ++i){ from[i] = radiant[i] + gaussian() * source.spread * DEG_2_RAD; length += from[i] * from[i]; }
  length = sqrt(length);
  for(int i = 0; i < 3; ++i){ from[i] /= length; }
  //How steeply it comes in where it burns, over the curve of the Earth
  const double cosZenith = (from[0] * x + from[1] * (y + SKY_EARTH_RADIUS) + from[2] * z) / sqrt(x * x + (y + SKY_EARTH_RADIUS) * (y + SKY_EARTH_RADIUS) + z * z);
  //Nothing bound to the sun meets the Earth slower or faster than this
  const double speed = std::min(std::max(source.speed + source.speedSpread * gaussian(), 11.5), 72.0);
  double peakDistance, peakHeight;
  if(cosZenith < 0.02 || !burn(source, speed, magnitude, cosZenith, out, peakDistance, peakHeight)){ return false; }

  y += peakHeight - 95.0;
  out[2] = static_cast<float>(x + from[0] * peakDistance);
  out[3] = static_cast<float>(y + from[1] * peakDistance);
  out[4] = static_cast<float>(z + from[2] * peakDistance);
  out[5] = static_cast<float>(-from[0]);
  out[6] = static_cast<float>(-from[1]);
  out[7] = static_cast<float>(-from[2]);
  out[8] = static_cast<float>(apparent);
  out[10] = static_cast<float>(speed);
  out[11] = static_cast<float>(magnitude);
  out[12] = static_cast<float>(peakHeight);
  //Lasting trains belong to fast, bright meteors
  out[13] = static_cast<float>(smoothstep(42.0, 65.0, speed) * smoothstep(1.5, -3.0, magnitude));
  out[15] = 0.0f;
  return true;
}

//Single body ablation (Ceplecha et al. 1998): the air slows the stone, heats it, and boils it away,
//and the vapour's energy becomes light. Fills the track, starting where it is first bright
//enough to see. peakDistance is from there to its brightest, in km.
bool MeteorShowers::burn(const MeteorSource& source, double entrySpeed, double magnitude, double cosZenith, float* out, double& peakDistance, double& peakHeight){
  const Material& material = source.material;
  //Mass in kg, from brightness and speed: Jacchia, Verniani & Briggs 1967
  const double entry = entrySpeed * 1000.0;
  const double grams = pow(10.0, (55.34 - 8.75 * log10(entry * 100.0) - 1.5 * log10(std::max(cosZenith, 0.1)) - magnitude) / 2.25);
  const double startMass = grams * 0.001;
  //Every stone is a little different
  const double density = material.density * exp(0.25 * gaussian());
  const double grains = material.grains * exp(0.25 * gaussian());
  const double strength = material.strength * exp(0.9 * gaussian());
  const double flare = 4.0 + 14.0 * random();
  const double sodium = exp(0.45 * gaussian()), iron = exp(0.3 * gaussian());

  struct Step{ double time, distance, height, light, lost, speed; };
  const double crumbling = CRUMBLING * smoothstep(-1.0, 4.0, magnitude);
  std::vector<Step> steps;
  double mass = startMass, speed = entry, distance = 0.0, time = 0.0, height = 150.0;
  double surface = grains;
  bool broken = false;
  double brokenAt = -1.0;
  double brightest = 0.0;
  size_t brightestAt = 0;
  while(mass > startMass * 1e-4 && speed > 4000.0 && height > 40.0 && time < 14.0){
    //A curved Earth falls away under a shallow path
    height = 150.0 - distance * cosZenith + distance * distance * (1.0 - cosZenith * cosZenith) / (2.0 * SKY_EARTH_RADIUS);
    if(height > 151.0){ break; }
    const double air = airDensity(height);
    if(!broken && air * speed * speed > strength){
      broken = true;
      brokenAt = time;
      surface *= flare;
    }
    const double area = 1.21 * surface * (1.0 + crumbling * (1.0 - mass / startMass)) * pow(mass / density, 2.0 / 3.0);
    const double heating = 0.5 * air * speed * speed * speed;
    //Nothing boils until the surface is hot enough; below that it loses the heat by glowing
    const double temperature = pow(heating * 0.25 / 5.1e-8, 0.25);
    const double boiling = 1.0 / (1.0 + exp((material.boils - temperature) / 90.0));
    const double loss = area * heating * boiling / material.heat;
    const double drag = area * air * speed * speed / mass;
    //Small enough that neither the mass nor the height moves much
    const double step = std::min(std::min(0.004, 0.05 * mass / std::max(loss, 1e-12)), 0.05 * speed / std::max(drag, 1e-9));
    //Fast vapour turns more of its energy into light
    const double light = loss * speed * speed * speed;
    if(light > brightest){ brightest = light; brightestAt = steps.size(); }
    steps.push_back({time, distance, height, light, 1.0 - mass / startMass, speed});
    mass -= loss * step;
    speed -= drag * step;
    distance += speed * step * 0.001;
    time += step;
  }
  if(brightest <= 0.0 || steps.size() < 4){ return false; }

  //From where it is first visible to where it last is
  const double peakLight = pow(10.0, -0.4 * magnitude);
  const double faintest = std::max(0.004, pow(10.0, -0.4 * (std::max(FAINTEST_MOVING, magnitude + 1.0))) / peakLight) * brightest;
  size_t first = 0, last = steps.size() - 1;
  while(first < brightestAt && steps[first].light < faintest){ ++first; }
  while(last > brightestAt && steps[last].light < faintest){ --last; }
  if(last <= first){ return false; }
  const Step& begin = steps[first];
  const double duration = std::max(steps[last].time - begin.time, 0.02);
  peakDistance = steps[brightestAt].distance - begin.distance;
  peakHeight = steps[brightestAt].height;
  out[1] = static_cast<float>(duration);
  //One that breaks before it can be seen is only dust by then
  out[14] = static_cast<float>(brokenAt > begin.time && brokenAt < steps[last].time ? brokenAt - begin.time : -1.0);

  size_t at = first;
  for(int i = 0; i < METEOR_TRACK_POINTS; ++i){
    const double when = begin.time + duration * i / (METEOR_TRACK_POINTS - 1);
    while(at + 1 < last && steps[at + 1].time < when){ ++at; }
    const Step& a = steps[at];
    const Step& b = steps[std::min(at + 1, last)];
    const double k = b.time > a.time ? std::min(std::max((when - a.time) / (b.time - a.time), 0.0), 1.0) : 0.0;
    const double lost = a.lost + (b.lost - a.lost) * k, here = a.height + (b.height - a.height) * k;
    //A flare is shorter than the space between two points, so each keeps the brightest near it
    double light = a.light + (b.light - a.light) * k;
    const double half = 0.5 * duration / (METEOR_TRACK_POINTS - 1);
    for(size_t j = at; j > first && steps[j].time > when - half; --j){ light = std::max(light, steps[j].light); }
    for(size_t j = at; j < last && steps[j].time < when + half; ++j){ light = std::max(light, steps[j].light); }
    light *= peakLight / brightest;

    //What is glowing, per unit of Mg, Na and Fe light. How the air, the continuum and the green
    //line grow with speed is fitted to the five spectra bake.py takes apart.
    const double pace = a.speed / 36000.0;
    //Sodium boils off first, and is gone before the end
    const double na = source.mix[1] * sodium * 2.47 * exp(-2.2 * lost);
    const double mg = source.mix[0], fe = source.mix[2] * iron;
    const double airGlow = 1.2 * pow(pace, 3.0), glow = 5.6 * pow(pace, 0.8);
    const double greenLine = 1.3 * smoothstep(45000.0, 62000.0, a.speed) * smoothstep(94.0, 112.0, here);
    const double hotMetal = 3.0 * pace * smoothstep(0.0, 7.0, 2.5 * log10(std::max(light, 1e-6)));
    double rgb[3], luminance = 0.0;
    for(int c = 0; c < 3; ++c){
      rgb[c] = mg * METEOR_RGB_MG[c] + na * METEOR_RGB_NA[c] + fe * METEOR_RGB_FE[c] + airGlow * METEOR_RGB_AIR[c]
        + glow * METEOR_RGB_GLOW[c] + greenLine * METEOR_RGB_GREENLINE[c] + hotMetal * METEOR_RGB_HOTMETAL[c];
    }
    luminance = 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
    float* point = out + METEOR_HEADER_FLOATS + i * METEOR_TRACK_FLOATS;
    point[0] = static_cast<float>(a.distance + (b.distance - a.distance) * k - begin.distance);
    point[1] = static_cast<float>(light);
    for(int c = 0; c < 3; ++c){ point[2 + c] = static_cast<float>(rgb[c] / luminance); }
  }
  return true;
}
