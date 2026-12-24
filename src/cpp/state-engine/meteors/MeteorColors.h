//Written by src/python/meteor-mapper/bake.py. Do not edit.
#pragma once

//Linear sRGB of one unit of energy from each source of light, where Mg has a luminance of 1.
const float METEOR_RGB_MG[3] = {0.0000f, 1.3412f, 0.5646f};
const float METEOR_RGB_NA[3] = {2.9169f, 0.7498f, 0.0000f};
const float METEOR_RGB_FE[3] = {0.0000f, 1.9397f, 3.8885f};
const float METEOR_RGB_HOTMETAL[3] = {0.0285f, 0.0000f, 0.1474f};
const float METEOR_RGB_AIR[3] = {0.8047f, 0.0680f, 0.0000f};
const float METEOR_RGB_GLOW[3] = {0.4435f, 0.3252f, 0.2235f};
const float METEOR_RGB_GREENLINE[3] = {0.5898f, 1.9085f, 0.0000f};

//Shares of the Mg, Na and Fe multiplets in measured meteors of each shower, from Vojacek et al. 2015.
//NORMAL is the mean of the catalogue's ordinary meteors, for showers it does not hold.
const float METEOR_MIX_PER[3] = {0.4444f, 0.3075f, 0.2481f};
const float METEOR_MIX_GEM[3] = {0.5882f, 0.1421f, 0.2696f};
const float METEOR_MIX_LEO[3] = {0.3757f, 0.2247f, 0.3996f};
const float METEOR_MIX_LYR[3] = {0.4925f, 0.2489f, 0.2585f};
const float METEOR_MIX_ORI[3] = {0.5038f, 0.2748f, 0.2214f};
const float METEOR_MIX_TAU[3] = {0.3433f, 0.3951f, 0.2616f};
const float METEOR_MIX_QUA[3] = {0.4819f, 0.2254f, 0.2927f};
const float METEOR_MIX_AQR[3] = {0.6664f, 0.0643f, 0.2694f};
const float METEOR_MIX_CAP[3] = {0.3452f, 0.4040f, 0.2509f};
const float METEOR_MIX_DRA[3] = {0.2410f, 0.4478f, 0.3112f};
const float METEOR_MIX_NORMAL[3] = {0.3932f, 0.3442f, 0.2626f};
const float METEOR_MIX_IRON[3] = {0.1042f, 0.0260f, 0.8698f};

//The colours of whole meteors as measured, at a luminance of 1, for the tests.
//MEASURED PER 1.472 0.897 0.628
//MEASURED GEM 0.993 0.994 1.082
//MEASURED LEO 1.891 0.789 0.473
//MEASURED LYR 1.586 0.864 0.624
//MEASURED ORI 1.531 0.869 0.734
