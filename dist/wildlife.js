// Local skeleton coordinates are forward, height and lateral offset, in metres.
function animalRig(o,time,part){
 const {sin,cos}=Math,fox=o.type==='fox',hare=o.type==='hare',deer=!fox&&!hare;
 const fur=fox?0xa64a1e:hare?0x786045:0x98603a,shade=fox?0x622612:hare?0x59422e:0x734127;
 const white=0xeee1c6,black=0x241d19;
 const L=deer?.43:fox?.30:.19,H=deer?.67:fox?.31:.16,R=deer?.18:fox?.115:.10;
 const run=o.running?1:0,s=o.stride;
 const hop=run*Math.max(0,sin(s))*(deer?.14:hare?.12:.07);
 const y=H+hop+.007*sin(time*3+o.i);
 const tube=(a,b,r,col)=>part(a,b,r,col);
 const oval=(x,y,z,l,r,col)=>part([x-l*.5,y,z],[x+l*.5,y,z],r,col);
 oval(0,y,0,L*1.72,R,fur);
 oval(-L*.63,y+.018,0,L*.58,R*1.02,fur);
 oval(L*.49,y-.015,0,L*.55,R,fur);
 oval(L*.14,y-R*.54,0,L*1.15,R*.51,fox?white:0xb69267);
 const lift=deer?.36:hare?.081:.12,grazing=!run&&deer?.28*Math.max(0,sin(time*.8+o.i)):0;
 const hx=L*1.21+grazing*.6,hy=y+lift-grazing;
 tube([L*.61,y,0],[hx,hy,0],R*.61,fur);
 tube([L*.86,y-.06,0],[hx+.025,hy-.04,0],R*.32,white);
 const head=deer?.098:.073;
 oval(hx,hy,0,head*1.65,head,fur);
 const nose=hx+head*(hare?1.26:2.08);
 tube([hx,hy-.012,0],[nose,hy-head*.54,0],head*.53,fur);
 oval(nose,hy-head*.5,0,.028,.021,black);
 for(const side of [-1,1]){
 const z=side*head*.59,ear=deer?.16:hare?.19:.084;
 tube([hx-.025,hy+head*.39,z],[hx-.065-run*.05,hy+ear,z*1.8],head*.32,fox?black:fur);
 tube([hx-.005,hy+head*.52,z],[hx-.048-run*.049,hy+ear*.94,z*1.73],head*.16,0x674537);
 oval(hx+head*.55,hy+.014,z*1.35,.024,.015,black);
 for(const dir of [-1,1]){
 const p=s+(side===1?Math.PI*.33:0)+(dir===1?Math.PI:0);
 const fx=dir*L*.64,z=side*R*.55,swing=sin(p)*run*H*.46;
 const knee=[fx+dir*H*.12+swing*.43,y*.58,z],ankle=[fx-dir*H*.09+swing*.77,y*.28,z];
 const foot=[fx+swing,.025+run*(hop+Math.max(0,cos(p))*H*.2),z];
 tube([fx,y,z],knee,R*(hare?.53:.39),fur);
 tube(knee,ankle,R*.19,shade);tube(ankle,foot,R*.129,fox?black:shade);
 oval(foot[0]+.019,foot[1],z,hare?.085:.056,.024,black)
 }
 }
 if(fox){
 const tip=[-L*2.35,y-.107+.06*sin(s+time),.035*cos(time)];
 tube([-L*.78,y,0],tip,.073,fur);tube(tip,[-L*2.69,tip[1]-.018,0],.044,white)
 }else oval(-L*.96,y+.014,0,.08,deer?.083:.048,white)
}
function drawAnimal2D(c,o,u,v,k,angle,time){
 const f=Math.sin(o.heading-angle),l=Math.cos(o.heading-angle);
 c.save();c.translate(u,v);c.scale(k,k);
 c.fillStyle='#15170f55';c.beginPath();c.ellipse(0,0,o.type==='deer'?.5:.31,.06,0,0,Math.PI*2);c.fill();
 animalRig(o,time,([x,y,z],[X,Y,Z],r,color)=>{
 const a=x*f+z*l,b=X*f+Z*l;
 c.fillStyle='#'+color.toString(16).padStart(6,'0');
 c.beginPath();c.ellipse((a+b)/2,-(Y+y)/2,Math.hypot(a-b,Y-y)/2+r*.66,r,Math.atan2(y-Y,b-a),0,Math.PI*2);c.fill()
 });
 c.restore()
}
