//For shoot.mjs --eval, with a scene that rains and has an arch: the shelter map against three's own rays.
(async()=>{
const d=StarrySky.skyDirectorRef,f=d.renderers.fallingRenderer,r=d.renderer;
const s=f.shelter;const h=await s.heights();const lean=h.lean,eye=h.eye,meshes=[];
d.scene.traverseVisible(o=>{if(o.isMesh&&o.material&&o.material.depthWrite!==false&&!o.isInstancedMesh)meshes.push(o);});
const ray=new THREE.Raycaster();let n=0,bad=0,worst=0,hits=0;
for(let k=0;k<600;k++){const x=(Math.random()-.5)*20,z=(Math.random()-.5)*20;
 const dir=new THREE.Vector3(lean.x,-1,lean.y).normalize();const top=140;ray.set(new THREE.Vector3(eye.x+x-lean.x*top,eye.y+top,eye.z+z-lean.y*top),dir);ray.far=1000;
 const hit=ray.intersectObjects(meshes,false)[0];const m=h.at(x,z);n++;if(!hit)continue;hits++;const e=Math.abs(hit.point.y-eye.y-m);if(e>0.15)bad++;else worst=Math.max(worst,e);}
return {n,hits,bad,worst:+worst.toFixed(3),lean:[lean.x,lean.y]};})()
