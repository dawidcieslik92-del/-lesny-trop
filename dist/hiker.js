// Foreground rig. Coordinates are local to each joint, including the wrist pivot.
(()=>{
const {sin,cos,PI}=Math,clamp=x=>Math.max(0,Math.min(x,1)),ease=x=>(x=clamp(x),x*x*(3-2*x));
let c;
function pose(x,y,a,s,draw){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);draw();c.restore()}
function shade(x,y,w,h,...colors){
 const grad=c.createLinearGradient(x,y,x+w,y+h);colors.forEach((v,i)=>grad.addColorStop(i/(colors.length-1),v));return grad
}
function box(x,y,w,h,r,fill){c.fillStyle=fill;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function egg(x,y,w,h,f,a=0){c.beginPath();c.ellipse(x,y,w,h,a,0,PI*2);c.fillStyle=f;c.fill()}
function stroke(p,color,w){c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.stroke(new Path2D(p))}
function shape(p,f){c.fillStyle=f;c.fill(new Path2D(p))}
const leather=()=>shade(-32,-12,65,21,'#221b16','#765138','#966746','#463326','#251d19');
const cloth=()=>shade(-45,0,90,4,'#141914','#414937','#5b6348','#313626','#171c17');
function sleeve(x,y,endX,endY){
 const d=Math.hypot(endX-x,endY-y);
 pose(x,y,Math.atan2(y-endY,x-endX)+PI/2,1,()=>{
 box(-38,-6,76,d+55,28,cloth());
 for(let i=0;i<5;i++)egg(0,44+i*27,39,9,'#0e181833',sin(i*3.4)*.24);
 box(-33,-9,66,34,8,shade(-30,0,62,0,'#1c2019','#65684e','#22271e'));
 for(let i=-28;i<30;i+=4)box(i,-6,1,27,1,'#0b150f77')
 })
}
function glove(x,y,angle,prop){
 pose(x,y,angle,1,()=>{
 box(-28,-28,62,71,22,leather());
 prop();
 for(let i=0;i<4;i++){
 const w=30-i*2;
 pose(-13+i*12,-22+Math.abs(i-1)*3,-.25+i*.12,1,()=>{
 box(-7,-8,14,w,6,shade(-7,0,14,0,'#33241b','#b88b61','#60402c'));
 box(-6,4,12,1,1,'#3b261b66')
 })
 }
 egg(-21,2,12,27,leather(),.56);
 stroke('M-25 16 Q-7 11 12 26','#c2976877',1)
 })
}
function boot(side,phase,quality,pace){
 const lift=Math.max(0,cos(phase)),forward=sin(phase)*pace;
 pose(side*39,forward*47,side*.125,1+.07*lift*pace,()=>{
 egg(3,14,34,65,'#13100c44');
 box(-27,-63,54,112,25,'#171613');
 for(let i=0;i<8;i++)box(-28,-36+10*i,56,5,2,'#26241e');
 box(-25,-61,50,100,24,quality?cloth():leather());
 stroke('M-21 -31 Q0 -42 21 -31','#1c1916',3);
 stroke('M-21 -34 Q0 -45 21 -34','#d2b18588',1);
 box(-15,-29,30,64,7,'#32291e');
 for(let i=-23;i<=14;i+=9){
 for(let side of [-1,1])egg(16*side,i,3,3,'#c7a777');
 stroke('M-16 '+i+' l32 8 M16 '+i+' l-32 8',quality?'#f1ae60':'#bcab84',2)
 }
 box(-29,13,58,290,18,cloth());
 for(let i=0;i<5;i++)egg(0,23+i*17,30,8,'#19201655',i%2?.13:-.13)
 })
}
function fungus(type,size=1){
 pose(0,0,.12,size,()=>{
 box(-9,-12,18,40,8,shade(-9,0,18,0,'#ad8956','#ffedc5','#cfaf7b'));
 const tint='#'+type[2].toString(16).padStart(6,'0');
 egg(0,-11,25,8,'#dfbc83');
 shape('M-26 -11 C-25 -39 21 -44 26 -11 Q0 -4 -26 -11',shade(-22,-29,37,26,'#ffe0ae',tint,'#482512'));
 egg(-8,-27,9,3,'#ffffff3a',-.27)
 })
}
function container(capacity,items,types,drop){
 const wicker=capacity>=28,w=capacity===46?94:capacity===28?82:capacity===18?71:59;
 const weave=wicker?'#c08c4b':capacity===18?'#8a9268':'#c3ab86';
 const rim=shade(-w,0,w*2,0,'#332519',weave,'#f1d29a',weave,'#36281b');
 if(capacity!==10){
 const arc='M-'+(w-6)+' 3 C-'+w+' -110 '+w+' -110 '+(w-6)+' 3';
 stroke(arc,'#3b2a1c',11);stroke(arc,rim,7)
 }
 box(-w,-2,2*w,101,28,rim);
 egg(0,0,w,31,rim);egg(0,0,w-6,26,shade(0,-26,0,54,'#543625','#1b120c','#92623a'));
 items.slice(-9).forEach((t,i)=>pose(sin(i*2.39)*w*.55,9+cos(i*4)*10,i*.85,.6,()=>fungus(types[t])));
 if(drop)drop();
 shape('M-'+w+' 0 Q0 54 '+w+' 0 L'+w+' 69 Q0 117 -'+w+' 69Z',rim);
 for(let i=-w+8;i<w;i+=10)stroke('M'+i+' 27 l'+(-i*.09)+' 47','#331d1260',wicker?3:1);
 if(wicker)for(let y=4;y<72;y+=7)stroke('M-'+(w-1)+' '+y+' q'+(w-1)+' 49 '+(w*2-2)+' 0',y%2?'#724325aa':'#f9d59e77',3);
 else{
 stroke('M-'+w+' 1 Q0 55 '+w+' 1','#6b4c32',5);
 stroke('M-22 25 Q-24 55 -41 74 M-21 25 Q-17 63 -7 75','#3b281c',3)
 }
}
function phone(lift,radar,sway){
 const k=ease(lift);
 pose((1-k)*137+sway*3,650*(1-k)+sway*2,.68*(1-k)-.028+sway*.009,.82+.18*k,()=>{
 sleeve(105,132,215,391);
 egg(83,70,62,119,leather(),-.35);
 box(-115,-202,230,407,33,shade(-113,-175,220,340,'#0d1010','#9b9b8e','#303637','#0b0d0e'));
 box(-112,-199,224,401,31,'#090d0d');
 box(-105,-192,210,387,25,shade(0,-182,0,380,'#325647','#10211c'));
 box(-34,-185,68,16,10,'#080c0e');egg(23,-177,4,4,'#18262f');
 c.textAlign='left';c.fillStyle='#ffebbc';c.font='bold 11px system-ui';c.fillText('LEŚNY TROP',-87,-133);
 c.fillStyle='#b4efcd';c.fillText('● GPS',52,-133);
 c.drawImage(radar,-105,-114,210,210);
 c.textAlign='center';c.font='bold 12px system-ui';c.fillText('▲  Twoja pozycja',0,123);
 c.font='11px system-ui';c.fillStyle='#e7e5cd';c.fillText('Naciśnij M lub Schowaj',0,148);
 box(-32,182,64,4,2,'#ffffffbb');
 for(let i=0;i<4;i++)pose(-112,3+i*31,.14,1,()=>box(-12,-12,30-i,25,11,shade(-10,-10,19,17,'#34251e','#9e7151','#5d422e')));
 pose(122,69,-.39,1,()=>{box(-20,-53,39,113,19,leather());stroke('M-16 -23 Q0 -12 16 -18','#34231888',2)})
 })
}
function snack(i){
 if(!i){box(-42,-53,84,53,12,'#ac692a');box(-39,-50,78,50,10,'#f7cf8e');box(-42,-31,84,8,3,'#669541');box(-39,-24,79,6,3,'#b0603c');return}
 let hue=i===1?'#52a9c8':'#f99935';
 box(-11,-95,22,31,5,'#c1dada');box(-13,-97,26,5,2,hue);
 box(-26,-74,52,120,21,shade(-26,0,52,0,'#345557',hue,'#d0ecde',hue,'#395057'));
 for(let y=-57;y<43;y+=8)box(-25,y,50,3,2,'#eaffff44');
 box(-26,-47,52,44,4,i===1?'#1a5573':'#8c361a');c.fillStyle='#fff7e2';c.textAlign='center';c.font='bold 11px system-ui';c.fillText(i===1?'WODA':'IZO',0,-21);
 box(-19,-64,5,95,2,'#ffffff44')
}
window.drawHiker=(ctx,{W,H,horizon,stride,pace,gesture,goods,capacity,species,boots,knife,phoneLift,radar})=>{
 c=ctx;const unit=Math.min(W/390,H/565),sway=sin(stride)*pace,down=ease((.16-horizon/H)/.49);
 pose(W*.5,H*.51,0,unit,()=>{
 if(down>0)pose(sway*5,H*.49/unit+75-down*264,.015*sway,1,()=>{
 for(let side of [-1,1])boot(side,stride+(side<0?PI:0),boots,pace)
 });
 if(gesture?.kind==='pick'){
 const t=gesture.elapsed/gesture.length,reach=ease(t/.3),carry=ease((t-.34)/.44),away=ease((t-.81)/.19);
 const X=195*(1-reach)+47-130*carry+230*away,Y=320*(1-reach)+19+46*carry-118*sin(PI*carry)+300*away;
 const by=128+210*(1-ease(t/.44)+away);
 pose(-86,by,-.08,1,()=>container(capacity,t<.8?goods.slice(0,-1):goods,species,t>.71&&t<.84?()=>pose(2,-65+95*ease((t-.71)/.13),.26,1,()=>fungus(species[gesture.item])):null));
 if(t<.34){
 pose(3,13,0,1,()=>fungus(species[gesture.item]));
 const cut=ease((t-.17)/.15);
 pose(X+54-45*cut,Y+4,-.11+.28*cut,1,()=>{
 shape('M0 0 L-110 0 Q-89 16 -48 14 L0 14Z',shade(0,0,0,14,'#53605e','#fbfff8','#8e9894'));
 box(-8,-2,52,18,4,knife?'#b57c3b':'#533926')
 })
 }
 sleeve(X+8,Y+28,307,292);
 glove(X,Y,-.45+.49*carry,()=>{if(t>=.34&&t<=.71)pose(-33,-7,-.24,1,()=>fungus(species[gesture.item]))})
 }else if(gesture){
 const t=gesture.elapsed/gesture.length,k=ease(t/.34)*(1-ease((t-.7)/.3)),x=198-(gesture.item?113:154)*k,y=337-380*k;
 sleeve(x,y,264,297);glove(x,y,.23-k*(gesture.item?1.94:.1)+.055*sin(t*34),()=>snack(gesture.item))
 }else if(down>.15&&!phoneLift){
 pose(-W*.49/unit+9+7*sway,H*.49/unit-112*down+8*pace*cos(stride*2),-.19+sway*.05,.88,()=>container(capacity,goods,species))
 }
 if(phoneLift)pose(0,0,0,H>W?1:.86,()=>phone(phoneLift,radar,sway))
 })
}
window.kiosk=(ctx,u,v,k)=>{
 c=ctx;pose(u,v,0,k/145,()=>{
 const timber=shade(-100,0,200,0,'#41281b','#835531','#68412a','#322317');
 for(let i of [-93,82])box(i,-280,13,280,2,timber);
 box(-103,-118,206,118,2,timber);
 for(let i=-98;i<100;i+=14)box(i,-109,2,108,0,'#2c201975');
 box(-110,-130,220,15,2,'#b18855');
 pose(-46,-165,0,.66,()=>container(28,[],{}));
 for(let i=0;i<3;i++)pose(29+i*22,-147,0,.4,()=>snack(1+i%2));
 box(-111,-263,222,58,3,timber);
 c.fillStyle='#fff1bc';c.textAlign='center';c.font='bold 33px Georgia';c.fillText('SKLEPIK',0,-222);
 shape('M-130 -261 L-102 -303 L105 -303 L130 -261Z',cloth());
 for(let i=-130;i<130;i+=20)box(i,-264,20,15,4,i%40===-10||i%40===30?'#44503a':'#ae935b')
 })
}
})();
