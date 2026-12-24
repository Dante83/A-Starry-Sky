//Stand-ins for the passes still to be ported. Each draws nothing.
const nothing = function(){ this.tick = this.firstTick = function(){}; };

export const pending = {
  CloudLUTLibrary: function(){},
  Renderers: {
    CloudRenderer: nothing,
    WorldLightingRenderer: nothing
  }
};
