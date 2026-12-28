const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const src=fs.readFileSync('dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
let ctx=new Proxy({},{get:()=>()=>ctx}),els={};
const document={getElementById:id=>els[id]??={style:{},attributes:{},classList:{toggle(){},remove(){}},setAttribute(k,v){this.attributes[k]=v},getContext:()=>ctx,showModal(){this.open=true},close(){this.open=false;this.onclose?.()}},createElement:()=>({getContext:()=>ctx})};
vm.runInNewContext(src+`
voice=false;ready=true;
for(const post of things.filter(o=>o.type==='post'))for(const stall of things.filter(o=>['shop','store','bin'].includes(o.type)))assert(Math.abs(post.x-stall.x)>={shop:2.2,store:1.55,bin:.9}[stall.type]||Math.abs(post.z-stall.z)>={shop:1.65,store:1.35,bin:.9}[stall.type]);
const old=things.filter(o=>species[o.type]).map(o=>[o.x,o.z]);
enterSolo();assert(soloRun&&entered&&active);assert.equal(clock,Infinity);
assert.equal(mapBounds().x,90);assert.equal(mapBounds().z,190);assert(things.some(o=>o.type==='tree'&&o.z>175));
const pool=things.filter(o=>species[o.type]);assert.equal(pool.length,188);
assert(pool.filter(o=>!o.gone).length>=180);
assert(pool.some(o=>Math.abs(o.x)>72||o.z>153));
assert(pool.every((o,i)=>hypot(o.x-old[i][0],o.z-old[i][1])>.001));
assert(pool.filter(o=>!o.gone).every(o=>o.z>10&&Math.abs(o.x)<90&&o.z<190&&o.grams>0));
for(const a of pool)if(!a.gone)for(const b of pool)if(a!==b&&!b.gone)assert(hypot(a.x-b.x,a.z-b.z)>=7.199);
let one=pool.find(o=>!o.gone),location=[one.x,one.z],count=things.length;
target=one;action();assert(one.gone&&one.cut);assert(one.regrowsAt>=time+30&&one.regrowsAt<=time+75);
time=one.regrowsAt-5;nextRegrowCheck=0;regrowMushrooms();assert(one.gone);
time+=6;nextRegrowCheck=0;regrowMushrooms();assert(!one.gone&&!one.cut);assert(hypot(one.x-location[0],one.z-location[1])>=15);assert.equal(things.length,count);
for(let i=0;i<1000;i++){one.gone=one.cut=true;scheduleRegrowth(one);time=one.regrowsAt+1;nextRegrowCheck=0;regrowMushrooms();assert(!one.gone);assert.equal(things.length,count)}
// No ending due to the wall clock in solo, and map collision bounds are updated.
things.length=0;time=4000;food=water=stamina=100;health=100;step(.05);assert(!ended);assert.equal(clock,Infinity);assert.equal($('score').textContent,'Bez limitu');
x=89.99;z=189.99;a=0;keys.KeyD=keys.KeyW=true;step(.5);assert(x<=90&&z<=190);keys={};x=0;z=20;vx=vz=0;
// Hunger and thirst both reduce real movement speed. Food alone doesn't heal.
food=water=100;assert.equal(movementPenalty(),1);food=0;assert.equal(movementPenalty(),.8);water=0;assert(Math.abs(movementPenalty()-.6)<1e-9);
health=50;profile.stock=[1,1,1,0];assert(consume(0));assert.equal(health,50);
assert(!consume(3));profile.money=9;x=3.5;z=6.8;assert(purchase(3));assert(consume(3));assert.equal(health,75);assert(!consume(3));assert.equal(profile.stock[3],0);
x=0;z=20;
profile.money=1000;profile.xp=400;x=3.5;z=6.8;assert(buy('shirt'));assert(buy('techshirt'));assert.equal(activeGear('shirt'),'techshirt');assert.equal(shirtStrain(),.8);assert(equipGear('shirt','shirt'));assert.equal(shirtStrain(),.92);assert(buy('trekboots'));assert.equal(runSpeed(),7.5);assert(buy('rainboots'));assert.equal(runSpeed(),8);
assert(buy('tote'));assert.equal(cap(),18);assert(buy('basketSmall'));assert.equal(cap(),22);assert(buy('basket'));assert(buy('basketWide'));assert.equal(cap(),36);assert(buy('big'));assert(buy('basketMax'));assert.equal(cap(),64);
goods=Array(23).fill('cap');assert(!equipGear('vessel','basketSmall'));goods=[];assert(equipGear('vessel','basketSmall'));assert.equal(cap(),22);
assert(buy('ruckMax'));assert.equal(wasteCap(),30);assert(buy('ruckSmall'));assert.equal(wasteCap(),30);assert(equipGear('ruck','ruckSmall'));assert.equal(wasteCap(),15);assert(equipGear('ruck','ruckMax'));assert.equal(wasteCap(),30);
selectedGear='shirt';bagTab='equipment';showItems();assert.match($('inventory').innerHTML,/data-equip-gear="techshirt"/);assert.match($('inventory').innerHTML,/extra-item-photo/);
assert.match(storeCards(),/Plaster/);assert.match(storeCards(),/Koszyk mały/);assert.match(storeCards(),/Koszulka techniczna/);
view='shop';transactionSummary();assert(!$('priceList').hidden);assert.match($('priceTable').innerHTML,/Borowik szlachetny/);assert.match($('priceTable').innerHTML,/50 monet/);assert.match($('priceTable').innerHTML,/5 monet/);view='bin';transactionSummary();assert($('priceList').hidden);
closePanel();fast=false;$('run').onclick();assert(fast);assert.equal($('run').textContent,'Bieg wł.');syncRun(true);assert.equal($('run').textContent,'BIEGNIESZ');$('run').onclick();assert(!fast);
// The warning starts at 12 m, gives 3.5 s of grace, then a 3 m/s chase.
things.length=0;x=0;z=20;time=5000;health=100;hurtUntil=0;add('boar',0,31);let boar=things[0];
assert.match(boarStep(boar,.05),/Uwaga/);assert.equal(boar.z,31);assert.equal(health,100);
boar.z=20.5;time+=3;boarStep(boar,.05);assert.equal(health,100);
time+=.6;boarStep(boar,.05);assert.equal(health,75);assert.equal($('hpSegments').attributes['data-segments'],'3');
add('boar',0,20.6);let another=things[1];another.until=time+5;boarStep(another,.05);assert.equal(health,75);
for(let i=0;i<3;i++){time+=30;boar.z=20.5;boarStep(boar,.05);time+=3.6;boarStep(boar,.05)}
assert.equal(health,0);assert(ended);assert.equal(view,'end');assert.equal($('hpSegments').attributes['data-segments'],'0');
`,{assert,Image:class {},innerWidth:390,innerHeight:840,requestAnimationFrame(){},document});
console.log('Survival OK')
