AFRAME.registerComponent('starryskywrapper', {
  defaultValues: StarrySky.DefaultData,
  skyDirector: null,
  initialized: false,
  init: function(){
    this.skyDirector = new StarrySky.SkyDirector(this, this.el.getAttribute('web-worker-src'));
    StarrySky.skyDirectorRef = this.skyDirector;
  },
  tick: function(time, timeDelta){
    /*Do Nothing*/
  }
});

//A sky that was on the page before these scripts loaded was set up before this
//component existed, so attach it now
document.querySelectorAll('a-starry-sky').forEach(function(el){
  el.setAttribute('starryskywrapper', '');
});
