//A collection of utilities for creating our custom HTML tags
StarrySky.HTMLTagUtils = {};

StarrySky.HTMLTagUtils.clampAndWarn = function(inValue, minValue, maxValue, tagName){
  const result = Math.min(Math.max(inValue, minValue), maxValue);
  if(inValue > maxValue){
    console.warn(`The tag, ${tagName}, with a value of ${inValue} is outside of it's range and was clamped. It has a max value of ${maxValue} and a minimum value of ${minValue}.`);
  }
  else if(inValue < minValue){
    console.warn(`The tag, ${tagName}, with a value of ${inValue} is outside of it's range and was clamped. It has a minmum value of ${minValue} and a minimum value of ${minValue}.`);
  }
  return result;
};

//Parse a sky tag once the document can be read, whether the script and the tag
//arrived before DOMContentLoaded or long after it.
StarrySky.HTMLTagUtils.parseWhenReady = function(tag, parse){
  const run = function(){
    //A tag moved in the DOM connects again, but is only read once
    if(!tag.skyDataLoaded && tag.isConnected){
      parse();
    }
  };
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', run, {once: true});
  }
  else{
    //Still wait a tick, so children appended right after the tag are there
    setTimeout(run, 0);
  }
};
