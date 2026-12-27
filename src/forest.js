import * as T from 'three';
import {createNoise2D} from 'simplex-noise';
window.makeForest=async function(canvas,world,plants,art,boxes,types){
const r=new T.WebGLRenderer({canvas,alpha:true,antialias:false,powerPreference:'high-performance'});
const scene=new T.Scene(),camera=new T.PerspectiveCamera(),loader=new T.TextureLoader();
let seed=47;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),noise=createNoise2D(rand);
function height(x,z){return .47*noise(x*.059,z*.059)+.105*noise(x*.26,z*.26)+.033*noise(x*.8,z*.8)}
let [floor,fn,bark,bn,leaves]=await Promise.all(['forest_ground_05Diffuse','forest_ground_05nor_gl','pine_barkDiffuse','pine_barknor_gl','forest_leaves_03Diffuse'].map(async name=>{
 const tex=await loader.loadAsync(name+'.webp');tex.wrapS=tex.wrapT=T.RepeatWrapping;
 if(name.endsWith('Diffuse'))tex.colorSpace=T.SRGBColorSpace;
 tex.anisotropy=Math.min(4,r.capabilities.getMaxAnisotropy());return tex
}));
const geom=new T.PlaneGeometry(200,200,340,340);geom.rotateX(-Math.PI/2);
const pos=geom.attributes.position,colors=[];
for(let i=0;i<pos.count;i++){
 let x=pos.getX(i),z=-pos.getZ(i),n=noise(x*.45,z*.45)*.13+noise(x*.09,z*.09)*.15+.72;
 pos.setY(i,height(x,z));colors.push(n*1.04,n,n*.9)
}
geom.setAttribute('color',new T.Float32BufferAttribute(colors,3));geom.computeVertexNormals();
floor.repeat.set(48,48);fn.repeat.set(48,48);
const mat=new T.MeshStandardMaterial({map:floor,normalMap:fn,normalScale:new T.Vector2(.75,.75),vertexColors:true});
mat.onBeforeCompile=s=>{
 s.uniforms.litter={value:leaves};
 s.fragmentShader='uniform sampler2D litter;\n'+s.fragmentShader.replace('#include <map_fragment>',`
 vec2 p=vMapUv;
 float lane=abs((p.x-24.)*4.143-2.*sin((24.-p.y)*.746));
 float coverage=clamp(.65+.24*sin(p.x*3.+cos(p.y*8.))+.18*cos(p.y*5.)-.53*smoothstep(1.,2.,lane),0.,1.);
 diffuseColor*=mix(texture2D(map,p),texture2D(litter,p*1.37),coverage);`)
};
const ground=new T.Mesh(geom,mat);ground.receiveShadow=true;scene.add(ground);
scene.fog=new T.FogExp2(0xc3c7b1,.064);
let sky=new T.Texture(art.forest);sky.needsUpdate=true;sky.colorSpace=T.SRGBColorSpace;sky.wrapS=T.MirroredRepeatWrapping;
const skyGeo=new T.CylinderGeometry(56,56,110,80,1,true);sky.repeat.set(4,1);
let pano=new T.Mesh(skyGeo,new T.MeshBasicMaterial({map:sky,side:T.BackSide,fog:true}));scene.add(pano);
let sun=new T.DirectionalLight(0xffe6bf,2.4);sun.position.set(12,18,8);scene.add(sun,new T.HemisphereLight(0xfff9e9,0x79735c,1.35));
r.shadowMap.enabled=true;r.shadowMap.autoUpdate=false;r.shadowMap.needsUpdate=true;r.shadowMap.type=T.PCFShadowMap;
sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-105,right:105,top:105,bottom:-105,far:260,near:.1});sun.position.multiplyScalar(5.5);sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.035;sun.shadow.bias=-.00015;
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
// Crossed evergreen crowns keep the canopy visible from every bearing.
const crown=new T.MeshLambertMaterial({map:cut(6),alphaTest:.49,side:T.DoubleSide});
batch(new T.PlaneGeometry(1,1),crown,trunks.concat(trunks),(o,i,m)=>{
 temp.position.y+=o.size*.39+5.25;
 temp.scale.set(o.size*.84,o.size*1.04,1);
 temp.rotation.y=o.i*.76+(i>=trunks.length?Math.PI/2:0);
 m.setColorAt(i,new T.Color().setScalar(.46+o.i*.036))
});
for(let [name,index,width] of [['fern',4,1.15],['grass',5,.62],['fir',6,1.65],['rock',7,.63]]){
 const group=plants.filter(o=>o.type===name);let terrain=new T.MeshLambertMaterial({map:cut(index),alphaTest:.49,side:T.DoubleSide});
 batch(new T.PlaneGeometry(1,1).translate(0,.45,0),terrain,group.concat(group),(o,i,m)=>{
 temp.scale.setScalar(o.size*width);temp.rotation.y=o.i*1.23+(i>=group.length?1.57:0);m.setColorAt(i,new T.Color().setScalar(.34+.38*rand()))
 },true)
}
const stem=new T.CylinderGeometry(.035,.058,.19,9).translate(0,.095,0),head=new T.SphereGeometry(1,16,10);
let stalks=new T.InstancedMesh(stem,new T.MeshStandardMaterial({color:0xf2deb3}),640),caps=new T.InstancedMesh(head,new T.MeshStandardMaterial({roughness:.47}),640);
scene.add(stalks,caps);stalks.frustumCulled=caps.frustumCulled=false;
function mushrooms(){
 let n=0;
 for(let o of world){let sp=types[o.type];if(!sp||o.gone)continue;
 let [,,color,size,flat]=sp;temp.position.set(o.x,height(o.x,o.z)-.02,-o.z);temp.rotation.set(0,o.i,.07*Math.sin(o.x));temp.scale.setScalar(size);temp.updateMatrix();stalks.setMatrixAt(n,temp.matrix);
 temp.position.y+=.197*size;temp.scale.set(.143*size,flat*size,.136*size);temp.updateMatrix();caps.setMatrixAt(n,temp.matrix);caps.setColorAt(n,new T.Color(color));n++
 }
 stalks.count=caps.count=n;stalks.instanceMatrix.needsUpdate=caps.instanceMatrix.needsUpdate=true;if(caps.instanceColor)caps.instanceColor.needsUpdate=true
}
let key='',dim='';
return ({x,z,a,F,H,W,horizon,cam,rain,revision})=>{
 if(dim!==[W,H,horizon].join()){if(canvas.width!==W||canvas.height!==H)r.setSize(W,H,false);dim=[W,H,horizon].join();camera.fov=2*Math.atan(H/2/F)*180/Math.PI;camera.near=.04;camera.far=96;camera.setViewOffset(W,H,0,H/2-horizon,W,H);camera.updateProjectionMatrix()}
 if(key!==revision){mushrooms();key=revision}
 const y=height(x,z);camera.position.set(x,y+cam,-z);camera.rotation.y=-a;pano.position.set(x,y+23,-z);
 scene.fog.density=rain?.1:.049;sun.intensity=rain?1:2.4;r.render(scene,camera);
 return (X,Z)=>height(X,Z)-y
}
}
