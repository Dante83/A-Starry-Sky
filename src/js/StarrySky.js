//Basic skeleton for the overall namespace of the A-Starry-Sky
StarrySky = {
  skyDirectorRef: null,
  assetPaths: {},
  DefaultData: {},
  LUTlibraries: {},
  Materials: {
    Atmosphere: {},
    Aurora: {},
    Autoexposure: {},
    Clouds: {},
    Fog: {},
    Halos: {},
    Moon: {},
    Postprocessing: {},
    Stars: {},
    Sun: {},
    WorldLighting: {}
  },
  Renderers: {},
  Methods: {
    getSunPosition: () => {return new THREE.Vector3();},
    getMoonPosition: () => {return new THREE.Vector3();},
    getSunRadius: () => {return 0.0;},
    getMoonRadius: () => {return 0.0;},
    getDominantLightColor: () => {return new THREE.Color(0.0, 0.0, 0.0);},
    getDominantLightIntensity: () => {return 0.0;},
    getIsDominantLightSun: () => {return false;},
    getDominantLightDirection: (out) => {return (out || new THREE.Vector3()).set(0.0, 0.0, 0.0);},
    getAmbientLights: () => {return {
      x: null,
      y: null,
      z: null
    }},
    setActiveCamera: (camera) => {
      if(StarrySky.skyDirectorRef !== null){
        StarrySky.skyDirectorRef.camera = camera;
      }
    },
    getActiveCamera: () => {
      if(StarrySky.skyDirectorRef !== null){
        return StarrySky.skyDirectorRef.camera;
      }
      return false;
    }
  }
};
