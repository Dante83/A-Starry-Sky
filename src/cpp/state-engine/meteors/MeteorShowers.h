#pragma once
#include "../world_state/Location.h"

//A meteor in the shared buffer: a header, then its track, evenly spaced in time.
//header: start (s into the batch), duration (s), start point x y z (km), direction x y z,
//        brightest apparent magnitude, shower, speed (km/s), brightest absolute magnitude,
//        height at its brightest (km), train strength (0 to 1), when it breaks up (s after its start, or -1),
//        and one spare
//track:  distance along the path (km), light (1 at absolute magnitude 0), linear r g b
//Directions are in the frame the stars are drawn in, x north, y up, z west, with the observer at
//the origin.
const int METEOR_HEADER_FLOATS = 16;
const int METEOR_TRACK_POINTS = 32;
const int METEOR_TRACK_FLOATS = 5;
const int METEOR_FLOATS = METEOR_HEADER_FLOATS + METEOR_TRACK_POINTS * METEOR_TRACK_FLOATS;

struct MeteorSource;

class MeteorShowers{
public:
  MeteorShowers(Location* locationRef);
  //Fills out with the meteors of the next stretch of time, in order of their start, and
  //returns how many. solarLongitude is J2000, in degrees, and siderealTime is local, in
  //radians, both at the start; nothing fainter than magnitude faintest is made; skySpeed is how fast they move against real time.
  int fill(double solarLongitude, double siderealTime, double seconds, double skySpeed, float rate, double faintest, unsigned int seed, float* out, int maximum);
private:
  Location* location;
  unsigned int state;
  double faintestMagnitude;
  double random();
  double gaussian();
  bool make(const MeteorSource& source, const double* radiant, float* out);
  bool burn(const MeteorSource& source, double entrySpeed, double magnitude, double cosZenith, float* out, double& peakDistance, double& peakHeight);
};
