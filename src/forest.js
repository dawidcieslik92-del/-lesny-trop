import {parkedCar,parkingProps} from './parking.js';
import * as T from 'three';
import {KTX2Loader} from 'three/addons/loaders/KTX2Loader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {clone as cloneSkeleton} from 'three/addons/utils/SkeletonUtils.js';
import {createNoise2D} from 'simplex-noise';
window.makeForest=async function(canvas,world,plants,art,boxes,types,worldSeed=47,biome="mixed"){
const r=new T.WebGLRenderer({canvas,alpha:true,antialias:false,powerPreference:'high-performance'});
const scene=new T.Scene(),camera=new T.PerspectiveCamera(),loader=new T.TextureLoader();
let seed=worldSeed;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),noise=createNoise2D(rand);
function height(x,z){return T.MathUtils.smoothstep(z,8,16)*(.47*noise(x*.059,z*.059)+.105*noise(x*.26,z*.26)+.033*noise(x*.8,z*.8))}
let [floor,fn,bark,bn,leaves]=await Promise.all(['forest_ground_05Diffuse','forest_ground_05nor_gl','pine_barkDiffuse','pine_barknor_gl','forest_leaves_03Diffuse'].map(async name=>{
 const tex=await loader.loadAsync(name+'.webp');tex.wrapS=tex.wrapT=T.RepeatWrapping;
 if(name.endsWith('Diffuse'))tex.colorSpace=T.SRGBColorSpace;
 tex.anisotropy=Math.min(4,r.capabilities.getMaxAnisotropy());return tex
}));
const geom=new T.PlaneGeometry(240,240,360,360);geom.rotateX(-Math.PI/2);geom.translate(0,0,-94);
const pos=geom.attributes.position,colors=[];
for(let i=0;i<pos.count;i++){
 let x=pos.getX(i),z=-pos.getZ(i),n=noise(x*.45,z*.45)*.13+noise(x*.09,z*.09)*.15+.72;
 pos.setY(i,height(x,z));colors.push(n*1.04,n,n*.9)
}
geom.setAttribute('color',new T.Float32BufferAttribute(colors,3));geom.computeVertexNormals();
floor.repeat.set(57.6,57.6);fn.repeat.set(57.6,57.6);
const mat=new T.MeshStandardMaterial({map:floor,normalMap:fn,normalScale:new T.Vector2(.75,.75),vertexColors:true});
const gravel=new T.CanvasTexture(art.gravel);gravel.wrapS=gravel.wrapT=T.RepeatWrapping;gravel.colorSpace=T.SRGBColorSpace;
mat.onBeforeCompile=s=>{
 s.uniforms.gravel={value:gravel};
 s.uniforms.litter={value:leaves};
 s.fragmentShader='uniform sampler2D litter; uniform sampler2D gravel;\n'+s.fragmentShader.replace('#include <map_fragment>',`
 vec2 p=vMapUv;
 vec2 world=(p-28.8)*4.166667+vec2(0.,94.);
 float lane=abs(world.x-2.*sin(world.y*.18));
 float coverage=clamp(.65+.24*sin(p.x*3.+cos(p.y*8.))+.18*cos(p.y*5.)-.53*smoothstep(1.,2.,lane),0.,1.);
 vec4 earth=mix(texture2D(map,p),texture2D(litter,p*1.37),coverage);
 float yard=(1.-smoothstep(7.5,8.,world.y))*step(-8.,world.y)*step(abs(world.x),11.7);
 vec4 rock=texture2D(gravel,p);
 float stripe=min(abs(world.x+11.1),min(abs(world.x+6.225),abs(world.x+1.375)));
 rock.rgb+=vec3(.39,.36,.28)*(1.-smoothstep(.028,.052,stripe))*step(-6.5,world.y)*step(world.y,-2.5);
 diffuseColor*=mix(earth,rock,yard);`)
};
const ground=new T.Mesh(geom,mat);ground.receiveShadow=true;scene.add(ground);
scene.fog=new T.FogExp2(0xc3c7b1,.064);
let sky=new T.Texture(art.forest);sky.needsUpdate=true;sky.colorSpace=T.SRGBColorSpace;sky.wrapS=T.MirroredRepeatWrapping;
const skyGeo=new T.CylinderGeometry(56,56,110,80,1,true);sky.repeat.set(4,1);
let pano=new T.Mesh(skyGeo,new T.MeshBasicMaterial({map:sky,side:T.BackSide,fog:true}));scene.add(pano);
let sun=new T.DirectionalLight(0xffe6bf,2.4);sun.position.set(12,18,8);scene.add(sun,new T.HemisphereLight(0xfff9e9,0x79735c,1.35));
r.shadowMap.enabled=true;r.shadowMap.autoUpdate=false;r.shadowMap.needsUpdate=true;r.shadowMap.type=T.PCFShadowMap;
sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-125,right:125,top:125,bottom:-125,far:300,near:.1});sun.position.multiplyScalar(5.5);sun.position.z-=94;sun.target.position.z=-94;scene.add(sun.target);sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.035;sun.shadow.bias=-.00015;
let temp=new T.Object3D();
function batch(geo,material,list,place,cast=false){
 const m=new T.InstancedMesh(geo,material,list.length);list.forEach((o,i)=>{temp.position.set(o.x,height(o.x,o.z),-o.z);temp.rotation.set(0,0,0);temp.scale.setScalar(1);place(o,i,m);temp.updateMatrix();m.setMatrixAt(i,temp.matrix)});
 m.frustumCulled=false;m.castShadow=cast;m.receiveShadow=true;scene.add(m);return m
}
bark.repeat.set(1,6);bn.repeat.set(1,6);
let trunks=world.filter(o=>o.type==='tree');
batch(new T.CylinderGeometry(.13,.29,15,10,2),new T.MeshStandardMaterial({map:bark,normalMap:bn}),trunks,(o,i,m)=>{
 temp.position.y+=5.15;temp.rotation.y=rand()*6.28;temp.rotation.z=(rand()-.5)*.045;temp.scale.set(o.size*.105,.74,o.size*.105);m.setColorAt(i,new T.Color().setScalar(.36+.55*rand()))
},true);
function cut(idx){
 let [l,t,b,d]=boxes[idx],tile=document.createElement('canvas');tile.width=256;tile.height=256;
 let img=art.objects;tile.getContext('2d').drawImage(img,img.width*l,img.height*t,(b-l)*img.width,(d-t)*img.height,0,0,256,256);
 let map=new T.CanvasTexture(tile);map.colorSpace=T.SRGBColorSpace;return map
}
for(const pine of [false,true]){
 const trees=trunks.filter(o=>Boolean(biome==='pine'||biome==='mixed'&&o.i%2)===pine);
 if(!trees.length)continue;
 const tile=document.createElement('canvas');tile.width=tile.height=640;
 const img=art.canopy;tile.getContext('2d').drawImage(img,pine?img.width/2:0,0,img.width/2,img.height,0,0,640,640);
 const map=new T.CanvasTexture(tile);map.colorSpace=T.SRGBColorSpace;
 const crown=new T.MeshLambertMaterial({map,alphaTest:.45,side:T.DoubleSide});
 batch(new T.PlaneGeometry(1,1),crown,trees.concat(trees),(o,i,m)=>{
 const h=7+o.size*.68;temp.position.y+=h*.5-.13;temp.scale.set(h*.85,h,1);
 temp.rotation.y=o.i*.76+(i>=trees.length?Math.PI/2:0);
 m.setColorAt(i,new T.Color().setScalar(.49+o.i*.037))
 })
}
for(let [name,index,width] of [['fern',4,1.15],['grass',5,.62],['fir',6,1.65],['rock',7,.63]]){
 const group=plants.filter(o=>o.type===name);let terrain=new T.MeshLambertMaterial({map:cut(index),alphaTest:.49,side:T.DoubleSide});
 batch(new T.PlaneGeometry(1,1).translate(0,.45,0),terrain,group.concat(group),(o,i,m)=>{
 temp.scale.setScalar(o.size*width);temp.rotation.y=o.i*1.23+(i>=group.length?1.57:0);m.setColorAt(i,new T.Color().setScalar(.34+.38*rand()))
 },true)
}
// Each species has its own radial profile, stem, and mottled cap.
const colonies=new Map();
for(const [id,[,,color]] of Object.entries(types)){
 const funnel=['chan','false','saffron'].includes(id), amanita=['fly','pale'].includes(id);
 const w={cap:.063,gold:.063,bitter:.048,bay:.034,butter:.03,red:.038}[id]||.024;
 const h={cap:.166,gold:.166,chan:.14,false:.15,red:.236,fly:.214,pale:.222,saffron:.11,butter:.12}[id]||.165;
 const radius={red:.112,chan:.142,false:.122,saffron:.17,fly:.155,butter:.135}[id]||.146;
 const tint=new T.Color(color), ivory=new T.Color(funnel?0xf9bd68:0xf5dfb9);
 const stem=[[0,-.02],[w,-.018],[w*1.15,.027],[w*.93,h*.55],[w*.75,h*.9],[w*(funnel?1.65:.83),h],[0,h+.016]];
 if(amanita)stem.splice(4,0,[w*.88,h*.62],[w*1.95,h*.56],[w,h*.72]);
 const cap=(funnel?[[0,0],[.32,-.09],[.7,.1],[1,.24],[.97,.31],[.73,.34],[.48,.29],[.22,.13],[0,.09]]:
 [[0,.01],[.55,.015],[.88,-.08],[1,0],[.98,.2],[.86,.42],[.61,.59],[.25,.68],[0,.69]]).map(([x,y])=>[x*radius,h+y*radius*(id==='pale'?.68:id==='red'?1.23:1)]);
 function build(profile,head){
  const geo=new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),28);
  const p=geo.attributes.position,colors=[];
  for(let i=0;i<p.count;i++){
   const X=p.getX(i),Z=p.getZ(i),Y=p.getY(i),j=i%profile.length;
   const band=head&&j>2;
   let tone=(band?tint:ivory).clone();
   if(head)p.setY(i,Y+Math.hypot(X,Z)*(funnel?.115:.03)*noise(19*X,19*Z));
   if(id==='fly'&&band&&rand()<.16)tone.copy(ivory);
   tone.multiplyScalar((head&&j<=2?.64:1)*(.91+.24*noise(X*37+Y*15,Z*41)+rand()*.1));
   colors.push(tone.r,tone.g,tone.b);
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals();
  const surface=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:id==='butter'?.28:.71});
  surface.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec3 localPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalPos=position;');
   shader.fragmentShader='varying vec3 localPos;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    float grain=fract(sin(dot(floor(localPos*475.),vec3(127.1,311.7,74.7)))*43758.5);
    float theta=atan(localPos.z,localPos.x);
    float fibers=sin(theta*92.+localPos.y*25.+grain*.7);
    diffuseColor.rgb*=.91+.14*grain+.045*fibers;
    diffuseColor.rgb*=mix(.53,1.,smoothstep(.0,.08,localPos.y));
    `)
  };
  const mesh=new T.InstancedMesh(geo,surface,512);
  mesh.frustumCulled=false;mesh.receiveShadow=true;scene.add(mesh);return mesh
 }
 colonies.set(id,[build(stem,false),build(cap,true)])
}
// Small contact shadows follow the underlying terrain. Cut caps never enter the static shadow map.
const shadeTile=document.createElement('canvas');shadeTile.width=shadeTile.height=64;
const ctx=shadeTile.getContext('2d'),falloff=ctx.createRadialGradient(32,32,1,32,32,31);
falloff.addColorStop(0,'rgba(9,6,3,.83)');falloff.addColorStop(.38,'rgba(17,9,3,.38)');falloff.addColorStop(1,'rgba(17,9,3,0)');ctx.fillStyle=falloff;ctx.fillRect(0,0,64,64);
const shadowTex=new T.CanvasTexture(shadeTile);
for(const o of world)if(o.type==='car')scene.add(parkedCar(o,shadowTex));
const faceBoards=parkingProps(world,scene,cut,shadowTex);
const litterActors=[];
for(const [type,index,width] of [['bottle',8,.37],['tire',9,.86],['can',10,.22],['poo',13,.31],['root',14,1.46],['web',12,1.4]]){
 const material=new T.MeshBasicMaterial({map:cut(index),alphaTest:.35,side:T.DoubleSide});
 const geometry=new T.PlaneGeometry(1,1);
 for(const o of world.filter(o=>o.type===type)){
 const mesh=new T.Mesh(geometry,material);const w=width*o.size;
 mesh.scale.set(w,w,1);mesh.position.set(o.x,height(o.x,o.z)+w*.5,-o.z);scene.add(mesh);litterActors.push({o,mesh});
 }
}
function instances(geo,material,limit){
 const m=new T.InstancedMesh(geo,material,limit);m.frustumCulled=false;m.count=0;scene.add(m);return m
}
const footprints=()=>instances(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),512);
const dark=footprints(),wildShadows=footprints();
const stubs=instances(new T.CylinderGeometry(.032,.048,.07,12),new T.MeshStandardMaterial({color:0xe6d6ad,roughness:.98}),512);
const parts=instances(new T.SphereGeometry(1,12,8),new T.MeshStandardMaterial({roughness:.89}),1800);
const up=new T.Vector3(0,1,0),dir=new T.Vector3(),tone=new T.Color();
// Optional locally bundled animated assets; retain the existing rig until verified.
const animalModels=new Map(), animalActors=new Map();
let wildlifeDisposed=false, lastWildTime=null;
const manifestURL=new URL('animals/manifest.json',document.baseURI);
const ktx2=new KTX2Loader().setTranscoderPath(new URL('basis/',manifestURL).href).detectSupport(r);
const wildlifeLoader=new GLTFLoader().setKTX2Loader(ktx2).setMeshoptDecoder(MeshoptDecoder);
const vendorActors=[];
wildlifeLoader.loadAsync(new URL('vendor.glb',manifestURL).href).then(asset=>{
 if(wildlifeDisposed)return;
 const clip=asset.animations.find(a=>/idle/i.test(a.name));if(!clip)return;
 for(const {anchor,type} of faceBoards.vendors){
  const root=cloneSkeleton(asset.scene);
  const bounds=new T.Box3().setFromObject(root),size=bounds.getSize(new T.Vector3());
  if(size.y<=0)return;
  const scale=1.73/size.y,center=bounds.getCenter(new T.Vector3());
  root.scale.multiplyScalar(scale);
  root.position.set(-center.x*scale,.16-bounds.min.y*scale,-.25-center.z*scale);
  root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;
   const tint=m=>{const c=m.clone();const tint=new T.Color(type==='shop'?0x84945e:0xd9c5a0);c.onBeforeCompile=shader=>{shader.uniforms.vendorTint={value:tint};shader.fragmentShader='uniform vec3 vendorTint;\n'+shader.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n float chroma=max(max(diffuseColor.r,diffuseColor.g),diffuseColor.b)-min(min(diffuseColor.r,diffuseColor.g),diffuseColor.b); float blueCloth=(1.0-smoothstep(0.015,0.065,chroma))*smoothstep(0.025,0.09,length(diffuseColor.rgb))*(1.0-smoothstep(0.45,0.75,length(diffuseColor.rgb))); diffuseColor.rgb=mix(diffuseColor.rgb, vendorTint * (0.35+0.65*length(diffuseColor.rgb)),blueCloth);');};return c};
   o.material=Array.isArray(o.material)?o.material.map(tint):tint(o.material);
  }});
  anchor.add(root);const mixer=new T.AnimationMixer(root),idle=mixer.clipAction(clip),look=mixer.clipAction(asset.animations.find(a=>a.name==='look_around')||clip),wave=mixer.clipAction(asset.animations.find(a=>a.name==='wave')||clip);idle.play();vendorActors.push({anchor,type,mixer,idle,look,wave,current:idle,near:false,elapsed:0,next:8+Math.random()*5,transaction:0,arm:root.getObjectByName('forearm_R'),hand:root.getObjectByName('hand_R')});
 }
}).catch(e=>console.warn('Vendor unavailable',e));
await fetch(manifestURL).then(r=>{if(!r.ok)throw Error("Wildlife manifest HTTP "+r.status);return r.json()}).then(async manifest=>{
 for(const [species,entry] of Object.entries(manifest)){
  if(!entry.file||!entry.clips?.idle||!entry.clips?.walk||!entry.clips?.run)continue;
  try{
   const asset=await wildlifeLoader.loadAsync(new URL(entry.file,manifestURL).href);
   if(wildlifeDisposed)break;
   if(!['idle','walk','run',...(species==='boar'?['attack']:[])].every(k=>asset.animations.some(a=>a.name===entry.clips[k])))continue;
   animalModels.set(species,{asset,entry});
  }catch(e){console.warn('Wildlife asset unavailable:',species,e)}
 }
});
if(!animalModels.has('boar'))throw Error('Required 3D boar model could not load');
function animatedAnimal(o,ground,dt){
 const model=animalModels.get(o.type);if(!model)return false;
 let actor=animalActors.get(o);
 if(!actor){
  const root=cloneSkeleton(model.asset.scene), mixer=new T.AnimationMixer(root);
  root.scale.setScalar(model.entry.scale||1);
  scene.add(root);actor={root,mixer,action:null};animalActors.set(o,actor);
 }
 actor.root.visible=true;actor.root.position.set(o.x,ground,-o.z);
 actor.root.rotation.y=-o.heading+(model.entry.yaw||0);
 const state=o.type==='boar'&&o.attackUntil>lastWildTime?'attack':(o.running||o.until>0)?'run':o.walking?'walk':'idle';
 const clip=model.asset.animations.find(a=>a.name===model.entry.clips[state]);
 const action=actor.mixer.clipAction(clip);
 if(action!==actor.action){actor.action?.fadeOut(.15);action.reset().setLoop(state==='attack'?T.LoopOnce:T.LoopRepeat,state==='attack'?1:Infinity).fadeIn(.15).play();actor.action=action}
 actor.mixer.update(dt);return true;
}
const vendorTransaction=e=>{for(const v of vendorActors)if(v.type===e.detail&&v.anchor.visible)v.transaction=1.6};window.addEventListener('vendor-transaction',vendorTransaction);
function wildlife(x,z,time){
 const dt=lastWildTime===null?0:Math.max(0,Math.min(.1,time-lastWildTime));lastWildTime=time;for(const v of vendorActors){if(!v.anchor.visible)continue;const distance=Math.hypot(x-v.anchor.position.x,z+v.anchor.position.z);if(distance>35){v.near=false;continue}const near=distance<3.5;v.elapsed+=dt;let action=v.current;if(v.transaction>0)action=v.idle;else if(near&&!v.near)action=v.wave;else if(v.current!==v.idle&&v.elapsed>=v.current.getClip().duration)action=v.idle;else if(v.current===v.idle&&v.elapsed>=v.next)action=v.look;if(action!==v.current){v.current.fadeOut(.2);action.reset().fadeIn(.2).play();v.current=action;v.elapsed=0;v.next=8+Math.random()*5}v.near=near;v.mixer.update(dt);if(v.transaction>0){v.transaction=Math.max(0,v.transaction-dt);const t=1.6-v.transaction,w=Math.sin(Math.PI*t/1.6);v.arm?.rotateX(w*.28);v.hand?.rotateX(w*(.18+Math.sin(t*19)*.10));}}
 for(const actor of animalActors.values())actor.root.visible=false;
 parts.count=wildShadows.count=0;
 for(const o of world){
 if((!o.animal&&o.type!=='boar')||Math.hypot(x-o.x,z-o.z)>40)continue;
 if(o.type==='boar'&&!Number.isFinite(o.heading))o.heading=0;const sn=Math.sin(o.heading),cs=Math.cos(o.heading),ground=height(o.x,o.z);
 temp.position.set(o.x,ground+.019,-o.z);temp.rotation.set(0,0,0);temp.scale.setScalar(o.type==='deer'?1.5:1);temp.updateMatrix();
 wildShadows.setMatrixAt(wildShadows.count++,temp.matrix);
 if(animatedAnimal(o,ground,dt))continue;
 if(!o.animal)continue;window.animalRig(o,time,([ax,ay,az],[bx,by,bz],radius,color)=>{
 const f=(ax+bx)/2,l=(az+bz)/2;
 temp.position.set(o.x+f*sn+l*cs,ground+(ay+by)/2,-o.z-f*cs+l*sn);
 dir.set((bx-ax)*sn+(bz-az)*cs,by-ay,(az-bz)*-sn-(bx-ax)*cs);
 const span=dir.length();temp.quaternion.setFromUnitVectors(up,dir.normalize());
 temp.scale.set(radius,span/2+radius*.67,radius);temp.updateMatrix();
 parts.setMatrixAt(parts.count,temp.matrix);parts.setColorAt(parts.count++,tone.setHex(color))
 })
 }
 wildShadows.instanceMatrix.needsUpdate=parts.instanceMatrix.needsUpdate=true;
 if(parts.instanceColor)parts.instanceColor.needsUpdate=true
}
function mushrooms(){
 dark.count=stubs.count=0;

 for(const pair of colonies.values())for(const mesh of pair)mesh.count=0;
 for(const o of world){
 const pair=colonies.get(o.type);if(!pair)continue;
 const y=height(o.x,o.z);
 if(o.cut){
 temp.position.set(o.x,y+.009*o.size,-o.z);temp.rotation.set(.05,0,.03);temp.scale.setScalar(o.size);temp.updateMatrix();
 stubs.setMatrixAt(stubs.count++,temp.matrix);continue
 }
 if(o.gone)continue;
 temp.position.set(o.x,y+.012,-o.z);
 temp.rotation.set((height(o.x,o.z+.1)-height(o.x,o.z-.1))*5,0,(height(o.x+.1,o.z)-height(o.x-.1,o.z))*5);
 temp.scale.set(.55*o.size,1,.48*o.size);temp.updateMatrix();dark.setMatrixAt(dark.count++,temp.matrix);
 temp.position.set(o.x,height(o.x,o.z),-o.z);temp.rotation.set(.05*Math.cos(o.z),o.i,.07*Math.sin(o.x));temp.scale.setScalar(o.size);temp.updateMatrix();
 for(const mesh of pair)mesh.setMatrixAt(mesh.count++,temp.matrix)
 }
 dark.instanceMatrix.needsUpdate=stubs.instanceMatrix.needsUpdate=true;for(const pair of colonies.values())for(const mesh of pair)mesh.instanceMatrix.needsUpdate=true
}
let key='',dim='';
const frame=({x,z,a,F,H,W,horizon,cam,rain,revision,time,duel})=>{
 faceBoards(a,duel);for(const {o,mesh} of litterActors){mesh.visible=!o.gone&&!o.cut;mesh.rotation.y=-a;}
 if(dim!==[W,H,horizon,F].join()){if(canvas.width!==W||canvas.height!==H)r.setSize(W,H,false);dim=[W,H,horizon,F].join();camera.fov=2*Math.atan(H/2/F)*180/Math.PI;camera.near=.04;camera.far=96;camera.setViewOffset(W,H,0,H/2-horizon,W,H);camera.updateProjectionMatrix()}
 wildlife(x,z,time);if(key!==revision){mushrooms();key=revision}
 const y=height(x,z);camera.position.set(x,y+cam,-z);camera.rotation.y=-a;pano.position.set(x,y+23,-z);
 scene.fog.density=rain?.1:.049;sun.intensity=rain?1:2.4;r.render(scene,camera);
 return (X,Z)=>height(X,Z)-y
}
frame.dispose=()=>{
 wildlifeDisposed=true;window.removeEventListener('vendor-transaction',vendorTransaction);for(const v of vendorActors)v.mixer.stopAllAction();ktx2.dispose();for(const actor of animalActors.values())actor.mixer.stopAllAction();
 scene.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose();if(o.isInstancedMesh)o.dispose()});
 for(const tex of [floor,fn,bark,bn,leaves,gravel])tex.dispose();
 sun.shadow.dispose();r.dispose()
};
return frame
}


