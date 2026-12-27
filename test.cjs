const assert=require('node:assert/strict'),vm=require('node:vm');
const script=require('fs').readFileSync('dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
let ctx=new Proxy({},{get:()=>()=>ctx}),els={};
vm.runInNewContext(script+`
aim.onpointerdown({pointerId:1,clientX:80,clientY:50});assert(turn>0);aim.onpointermove({pointerId:1,clientX:10,clientY:50});assert(turn<0);aim.onpointerup({pointerId:1});assert.equal(turn,0);c.onpointerdown({pointerType:"touch",pointerId:2});c.onpointermove({pointerType:"touch",pointerId:2,clientX:100});assert.equal(a,0);
drawMap();mapBtn.onclick();assert.equal(mapMode,1);drawMap();mapBtn.onclick();assert.equal(mapMode,0);
const mushrooms=things.filter(o=>species[o.type]);
assert.equal(mushrooms.length,188);
assert.equal(mushrooms.filter(o=>!o.gone).length,120);
assert.equal(mushrooms.filter(o=>!o.gone&&['fly','pale'].includes(o.type)).length,16);
assert.equal(cap(),10);assert(!atStore());profile.money=250;assert(!buy('tote'));assert(!purchase(1));profile.money=0;
for(let m of mushrooms)for(let n of mushrooms)if(m!==n)assert(hypot(m.x-n.x,m.z-n.z)>=8);
voice=false;active=true;things.length=0;
assert(!exert(1,false));assert.equal(stamina,100);
for(let i=0;i<240&&!resting;i++)exert(.05,true);
assert(resting);assert.equal(stamina,0);assert(!exert(1,true));
const recovery=stamina;food=water=0;exert(1,false);assert(stamina<2*recovery);
assert(consume(0));assert.equal(food,55);assert(consume(1));assert.equal(water,60);
assert(consume(2));const boosted=stamina;assert(exert(1,true));assert.equal(stamina,boosted);
time=12;exert(1,true);assert(stamina<boosted);
assert(!purchase(1));profile.money=3;x=2.8;z=-3.6;assert(purchase(1));x=z=0;assert.equal(profile.stock[1],2);
duel=true;assert(!purchase(0));duel=false;time=0;profile=fresh();food=water=stamina=100;boostUntil=0;
function near(t){things.length=0;add(t,0,.4);step(.01)}
let chimes=0;ringSale=()=>chimes++;near('shop');action();assert.equal(chimes,0);near('gold');action();assert.equal(gesture.kind,'pick');assert.equal(goods.length,1);near('shop');action();assert.equal(points,50);assert.equal(chimes,1);
for(let t of ['bottle','can','tire']){near(t);action()}
near('bin');action();assert.equal(points,59);
assert.equal(profile.money,50);x=2.8;z=-3.6;assert.equal(buy("knife"),true);x=z=0;assert.equal(profile.money,5);near("cap");action();near("shop");action();assert.equal(profile.money,18);near("fly");action();assert.equal(profile.money,13);assert.equal(profile.xp,50);assert.equal(goods.length,0);assert(!buy("basket"));
for(let i=0;i<11;i++){near('cap');action()}assert.equal(goods.length,10);assert(!target);
$('bag').onclick();assert.equal($('panel').className,'inventory');assert.match($('inventory').innerHTML,/Borowik szlachetny/);assert.match($('inventory').innerHTML,/Nożyk<small>Założono/);$('panel').onclose();assert.equal($('panel').className,'');
near('poo');assert.equal($('say').textContent,'nosz k*rwa mać');
near('web');assert(web>time);near('mos');assert(blocked>time);time+=4;
R=()=>.1;near('root');assert.equal(goods.length,6);assert.equal(things.length,5);
for(let t of ['bee','boar']){things.length=0;add(t,0,4);step(.05);assert(things[0].z<4);let before=clock;near(t);assert(before-clock>4)}
x=2.8;z=-3.6;profile.money=250;assert(!buy("basket"));assert(buy("tote"));assert.equal(cap(),18);assert(buy("basket"));assert.equal(cap(),28);assert(!buy("big"));profile.xp=200;assert(buy("big"));assert.equal(cap(),46);assert(!buy("big"));
time=40;step(.01);assert(rain);clock=.001;step(.01);assert(ended);
`,{assert,Image:class {},innerWidth:390,innerHeight:840,requestAnimationFrame(){},document:{getElementById:id=>els[id]??={style:{},setPointerCapture(){},getBoundingClientRect:()=>({width:100,height:100,left:0,top:0}),replaceChildren(){},append(){},getContext:()=>ctx,showModal(){}},createElement:()=>({getContext:()=>ctx})}})
console.log('OK')
