// Projected props in the same camera space as the trading post.
function drawParking(c,t,u,v,k,o,car){
 c.save();c.translate(u,v);c.scale(k/100,k/100);
 const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 const label=(s,x,y,px,col)=>{c.font='600 '+px+'px "Barlow Semi Condensed",sans-serif';c.textAlign='center';c.fillStyle=col;c.fillText(s,x,y)};
 const wood=c.createLinearGradient(-7,0,9,0);
 ['#372815','#96633a','#634222','#322616'].forEach((col,i)=>wood.addColorStop(i/3,col));
 function contact(x,y,w,h,angle=0){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(w,h);
  const grad=c.createRadialGradient(0,0,0,0,0,1);
  grad.addColorStop(0,'rgba(15,12,8,.95)');grad.addColorStop(.58,'rgba(19,15,12,.64)');grad.addColorStop(1,'rgba(19,15,12,0)');
  c.fillStyle=grad;c.fillRect(-1,-1,2,2);c.restore()
 }
 if(t!=='car')contact(0,0,32,8);
 if(t==='car'){
 const w=o.size*100;if(o.x< -6)c.filter='grayscale(.8) brightness(.78)';
 // The tyre baselines in the oblique 1024 × 512 photograph are staggered.
 const top=-w*.448;
 contact(0,0,w*.544,w*.079,.061);
 for(const [px,py] of [[95,434],[526,509],[877,467]])
  contact(w*(px/1024-.5),top+w*py/1024,w*.114,w*.029);
 c.drawImage(car,-w/2,top,w,w*.5)
 }else if(t==='parking'){
 rect(-3,-221,6,221,'#62615a');rect(-3,-221,2,221,'#c3c4bd');
 rect(-34,-221,68,72,'#e1e4dc');rect(-31,-218,62,66,'#154679');label('P',0,-162,63,'#f3f5ef')
 }else if(t==='post'){
 rect(-7,-64,14,64,wood);rect(-7,-56,14,7,'#e3d8b5');rect(-7,-65,14,3,'#4e3418')
 }else{
 rect(-6,-224,12,224,wood);
 for(const [y,title,sub,arrow] of [[-216,'WEJŚCIE DO LASU','Szlak borowikowy','↑'],[-148,'SKUP  /  SKLEP','Przy parkingu','↓']]){
 rect(-95,y,190,61,'#342919');rect(-93,y+2,186,55,'#94714c');rect(-90,y+5,180,49,'#1b372d');
 label(title,17,y+27,18,'#fff2d6');label(sub,17,y+45,13,'#e1c49b');label(arrow,-68,y+39,31,'#ffcc7b');
 for(const a of [-87,83])rect(a,y+27,3,3,'#a8a696')
 }
 }
 c.restore()
}
// Gravel and parking markings, shared with the accelerated terrain.
function gravelTexture(){
 const tile=document.createElement('canvas');tile.width=tile.height=512;
 const g=tile.getContext('2d');let seed=392;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 g.fillStyle='#8c8576';g.fillRect(0,0,512,512);
 for(let i=0;i<24000;i++){
 const c=65+Math.floor(rand()*110);g.fillStyle='rgba('+c+','+(c-4)+','+(c-12)+',.54)';
 g.fillRect(rand()*512,rand()*512,rand()*5+1,rand()*4+1)
 }
 return tile
}
