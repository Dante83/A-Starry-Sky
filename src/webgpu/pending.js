//Stand-ins for the passes still to be ported. Each draws nothing.
const anyUniform = () => new Proxy({}, {get: (o, k) => o[k] || (o[k] = {value: null})});
const nothing = function(){ this.tick = this.firstTick = function(){}; };
const radius = degrees => degrees * Math.PI / 360.0;

export const pending = {
  CloudLUTLibrary: function(){},
  Renderers: {
    FogRenderer: nothing,
    CloudRenderer: nothing,
    AuroraRenderer: nothing,
    WorldLightingRenderer: nothing,
    SunRenderer: function(skyDirector){
      nothing.call(this);
      this.sunAngularRadiusInRadians = radius(skyDirector.assetManager.data.skyAtmosphericParameters.sunAngularDiameter);
    },
    MoonRenderer: function(skyDirector){
      nothing.call(this);
      this.moonAngularRadiusInRadians = radius(skyDirector.assetManager.data.skyAtmosphericParameters.moonAngularDiameter);
      this.moonMaterial = {uniforms: anyUniform()};
    }
  }
};
