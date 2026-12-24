//Child tags
window.customElements.define('sky-meteor-rate', class extends HTMLElement{});

//Drawn by the WebGPU build only.
StarrySky.DefaultData.skyMeteors = {
  //How many times the true number of shooting stars. 1 is what a person would see from a dark
  //place on that date, showers and all; 0 is none. Past 10 only the richest shower keeps
  //growing, so a few thousand on its night is a meteor storm. Read every frame, so it can be changed
  //while the sky runs.
  rate: 1.0,
  //Nothing fainter than this magnitude falls. 99 leaves it to nature; -8 is fireballs only,
  //as many of them as there would have been meteors. For demos and set pieces.
  faintest: 99.0
};

class SkyMeteors extends HTMLElement {
  constructor(){
    super();

    //Check if there are any child elements. Otherwise set them to the default.
    this.skyDataLoaded = false;
    this.data = StarrySky.DefaultData.skyMeteors;
  }

  connectedCallback(){
    //Hide the element
    this.style.display = "none";

    const self = this;
    StarrySky.HTMLTagUtils.parseWhenReady(self, function(){
      const rateTags = self.getElementsByTagName('sky-meteor-rate');
      if(rateTags.length > 1){
        console.error(`The <sky-meteors> tag can only contain 1 tag of type <sky-meteor-rate>. ${rateTags.length} found.`);
      }
      if(rateTags.length > 0){
        self.data.rate = StarrySky.HTMLTagUtils.clampAndWarn(parseFloat(rateTags[0].innerHTML), 0.0, 10000.0, '<sky-meteor-rate>');
      }

      self.skyDataLoaded = true;
      self.dispatchEvent(new Event('Sky-Data-Loaded', {bubbles: true}));
    });
  }
};
window.customElements.define('sky-meteors', SkyMeteors);
