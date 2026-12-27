import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// All distances in metres. The tyre rests on the local Y=0 plane.
export function parkedCar(o,shadowTex){
 const parts=[],group=new T.Group(),paint=o.x<-6?0x434e59:0x485444;
 const trim=0x1d1d1c,glass=0x293939,chrome=0xabaea9,radius=.328;
 function add(g,color,x=0,y=0,z=0){
  if(g.index)g=g.toNonIndexed();
  g.deleteAttribute('uv');g.translate(x,y,z);
  const c=new T.Color(color),colors=new Float32Array(g.attributes.position.count*3);
  for(let i=0;i<colors.length;i+=3)c.toArray(colors,i);
  g.setAttribute('color',new T.BufferAttribute(colors,3));parts.push(g)
 }
 function box(x,y,z,w,h,d,color,angle=0){add(new T.BoxGeometry(w,h,d).rotateZ(angle),color,x,y,z)}
 function shell(path,width,bevel,color){
  const shape=new T.Shape(path.map(([x,y])=>new T.Vector2(x,y)));
  const g=new T.ExtrudeGeometry(shape,{depth:2*width,bevelThickness:bevel,bevelSize:bevel,bevelSegments:3});
  add(g,color,0,0,-width)
 }
 shell([[-1.98,.44],[-1.98,.65],[-1.8,.735],[-1,.83],[1.84,.93],[1.97,.78],[1.97,.43],[1.75,.39],[-1.72,.39]],.775,.094,paint);
 shell([[-1.045,.895],[-.385,1.386],[-.17,1.42],[1.42,1.42],[1.64,1.345],[1.862,.966]],.728,.047,glass);
 shell([[-.4,1.422],[-.14,1.46],[1.46,1.46],[1.657,1.393],[1.51,1.381],[-.38,1.39]],.756,.028,paint);
 box(0,.325,0,3.98,.11,1.685,trim);
 for(const side of [-1,1]){
  const z=side*.779;
  box(-.72,1.157,z,.88,.056,.035,paint,.64);
  box(.245,1.177,z,.089,.51,.025,trim);
  box(1.09,1.2,z,.06,.465,.025,trim,.23);
  box(1.717,1.182,z,.14,.53,.055,paint,.48);
  box(.414,.931,z,2.857,.022,.035,chrome,.03);
  box(.596,1.54,side*.638,1.87,.036,.042,trim);
  for(const x of [-.29,1.48])box(x,1.51,side*.638,.085,.07,.044,trim);
  box(-.751,1.002,side*.915,.164,.11,.182,paint);
  box(-.665,1.002,side*.915,.009,.08,.146,chrome);
  box(0,.507,side*.87,2.03,.057,.024,trim);
  for(const x of [-.87,.245,1.13])box(x,.647,side*.87,.009,.456,.008,trim);
  for(const x of [.095,.945])box(x,.791,side*.881,.156,.03,.025,chrome);
  for(const x of [-1.34,1.34]){
   function wheel(r,d,offset,color){add(new T.CylinderGeometry(r,r,d,36).rotateX(Math.PI/2),color,x,radius,side*offset)}
   wheel(.385,.017,.876,trim);
   wheel(radius,.208,.803,0x151515);
   add(new T.TorusGeometry(radius-.039,.039,10,40),0x242322,x,radius,side*.88);
   wheel(.217,.04,.901,chrome);wheel(.183,.013,.925,0x393834);
   for(let j=0;j<5;j++){
    const a=2*Math.PI*j/5;
    box(x+.115*Math.cos(a),radius+.115*Math.sin(a),side*.935,.154,.047,.021,chrome,a)
   }
   wheel(.063,.028,.936,chrome);
   wheel(.033,.014,.952,trim)
  }
  box(1.988,.767,side*.682,.1,.25,.286,0x931c12);
  box(2.04,.773,side*.682,.01,.038,.26,0xffdaba);
  box(-2.024,.681,side*.642,.08,.113,.34,0xe7e2c9);
  box(-2.053,.66,side*.802,.03,.055,.04,0xd99029)
 }
 box(-2.071,.613,0,.015,.19,.88,trim);
 for(let i=0;i<3;i++)box(-2.081,.55+i*.061,0,.015,.012,.88,chrome);
 for(let s of [-1,1]){
  box(s*2.045,.409,0,.052,.09,1.57,trim);
  box(s*2.078,s<0?.433:.673,0,.016,.112,.48,0xe0ddca)
 }
 const body=new T.Mesh(mergeGeometries(parts),new T.MeshPhongMaterial({vertexColors:true,shininess:47,specular:0x343434}));
 body.castShadow=body.receiveShadow=true;group.add(body);
 const shadows=new T.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
 function shade(x,z,w,d){
  const m=new T.Mesh(new T.PlaneGeometry(w,d).rotateX(-Math.PI/2),shadows);
  m.position.set(x,.004,z);group.add(m)
 }
 shade(0,0,5.7,2.86);
 for(let x of [-1.34,1.34])for(let z of [-.82,.82])shade(x,z,1.08,.68);
 group.position.set(o.x,0,-o.z);return group
}

// Use the same depth buffer as the cars so posts and stalls cannot show through doors.
export function parkingProps(world,scene,cut,shadowTex){
 const boards=[];
 let store;
 for(const o of world){
  const t=o.type;
  if(!['post','trail','parking','bin','shop','store'].includes(t))continue;
  const [w,h]={post:[.16,.65],trail:[2,2.25],parking:[.7,2.25],bin:[1.22,1.82],shop:[3.78,3.75],store:[2,2.6]}[t];
  const anchor=new T.Group();anchor.position.set(o.x,0,-o.z);scene.add(anchor);
  if(t==='post'){
   for(const [y,height,col] of [[.24,.48,0x714127],[.515,.07,0xffedc4],[.6,.1,0x593725]]){
    const part=new T.Mesh(new T.CylinderGeometry(.076,.076,height,12),new T.MeshStandardMaterial({color:col}));
    part.position.y=y;part.castShadow=true;anchor.add(part)
   }
  }else{
   let map;
   if(t==='bin'||t==='shop')map=cut(t==='bin'?11:15);
   else{
    const tile=document.createElement('canvas');tile.width=Math.round(240*w);tile.height=Math.round(240*h);
    const ctx=tile.getContext('2d');
    if(t==='store')window.kiosk(ctx,tile.width/2,tile.height,240);
    else window.drawParking(ctx,t,tile.width/2,tile.height,240,o,null);
    map=new T.CanvasTexture(tile);map.colorSpace=T.SRGBColorSpace
   }
   const board=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,alphaTest:.45}));
   board.position.y=h/2-(t==='shop'||t==='bin'?w*.036:0);
   anchor.add(board);boards.push(board);
   if(t==='store')store=anchor
  }
  const shade=new T.Mesh(new T.PlaneGeometry(Math.max(.58,w),Math.max(.4,w*.36)).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false}));
  shade.position.y=.006;anchor.add(shade)
 }
 return (a,duel)=>{for(const board of boards)board.rotation.y=-a;if(store)store.visible=!duel}
}
