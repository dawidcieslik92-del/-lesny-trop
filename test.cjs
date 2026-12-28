const assert=require('node:assert/strict'),vm=require('node:vm');
const script=require('fs').readFileSync('dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
let ctx=new Proxy({},{get:()=>()=>ctx}),els={};
const storage=new Map([['trop3',JSON.stringify({money:17,xp:300,gear:['spray','knife']})]]);
const localStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
vm.runInNewContext(script+`
assert.equal(profile.money,137);assert(!owns('spray'));assert(owns('knife'));
assert.equal(JSON.parse(localStorage.getItem('trop3')).money,137);
assert(!JSON.parse(localStorage.getItem('trop3')).gear.includes('spray'));
assert(!refundRetiredSpray(profile));assert.equal(profile.money,137);
assert(!gear.some(row=>row[0]==='spray'));assert(!slots.some(row=>row[0]==='spray'));assert(slots.some(row=>row[0]==='optics'));
assert.equal(view,'main');assert($('panel').open);assert($('shopTab').hidden);assert($('closeBag').hidden);
assert.deepEqual(stickResponse(.1,0,true),[0,0]);assert(stickResponse(.5,0,true)[0]>0);assert(stickResponse(.5,0,true)[0]<.3);assert(stickResponse(-1,0,true)[0]<0);assert(Math.abs(stickResponse(1,1,false)[0])<1);
showMatch(true);assert.equal(view,'match');assert(!$('online').hidden);closePanel();assert.equal(view,'main');
drawMap();mapBtn.onclick();assert.equal(mapMode,1);drawMap();mapBtn.onclick();assert.equal(mapMode,0);
const mushrooms=things.filter(o=>species[o.type]);
ready=true;startBot();assert(duel&&bot);moveBot(15);assert(other===0&&bot.bag.length>0);moveBot(240);assert(finished&&other>0&&rivals[0][0]==="Bot");assert.equal(mushrooms.filter(o=>!o.gone).length,120);bot=null;duel=active=finished=ready=false;entered=true;other=0;rivals=[];
assert.equal(mushrooms.length,188);
assert(mushrooms.every(o=>o.z>forestEdge&&o.grams>0&&o.size===bodyScale(o.grams)));
assert(things.some(o=>o.type==='car'&&o.z<forestEdge));
assert(behindCar(-3.8,0,0,-12,1.38));assert(!behindCar(0,0,0,-12,1.38));assert(!behindCar(-3.8,0,0,-3,1.38));assert(things.filter(o=>o.type==='car').every(o=>o.z< -3));
assert.equal(mushrooms.filter(o=>!o.gone).length,120);
assert.equal(mushrooms.filter(o=>!o.gone&&['fly','pale'].includes(o.type)).length,16);
assert.equal(cap(),10);assert(!atStore());
assert(things.some(o=>o.type==='boar'));assert(!things.some(o=>['deer','fox','hare','bee','mos'].includes(o.type)));
profile.money=250;assert(!buy('tote'));assert(!purchase(1));profile.money=0;
for(let m of mushrooms)for(let n of mushrooms)if(m!==n)assert(hypot(m.x-n.x,m.z-n.z)>=8);
voice=false;active=entered=true;things.length=0;
assert(!exert(1,false));assert.equal(stamina,100);
for(let i=0;i<240&&!resting;i++)exert(.05,true);
assert(resting);assert.equal(stamina,0);assert(!exert(1,true));
const recovery=stamina;food=water=0;exert(1,false);assert(stamina<2*recovery);
assert(consume(0));assert.equal(food,55);assert(consume(1));assert.equal(water,60);
assert(consume(2));const boosted=stamina;assert(exert(1,true));assert.equal(stamina,boosted);
time=12;exert(1,true);assert(stamina<boosted);
assert(!purchase(1));profile.money=3;x=3.5;z=6.8;assert(purchase(1));x=z=0;assert.equal(profile.stock[1],2);
duel=true;assert(!purchase(0));duel=false;time=0;profile=fresh();food=water=stamina=100;boostUntil=0;
function near(t){x=z=0;things.length=0;add(t,0,t==='shop'?1.5:t==='store'?1.2:.4);step(.01)}
things.length=0;x=z=0;add('shop',0,.4);step(.01);assert(Math.abs(z-.4)>=1.37);assert.equal(target.type,'shop');x=z=0;
let chimes=0;ringSale=()=>chimes++;near('shop');action();assert.equal(view,'shop');assert($('confirmTransaction').disabled);assert($('shopTab').hidden);assert($('match').hidden);closePanel();assert.equal(chimes,0);near('gold');action();assert.equal(gesture.kind,'pick');assert(things[0].cut&&things[0].gone);assert.equal(goods.length,1);near('shop');action();assert.equal(points,0);completeTransaction();assert.equal(points,50);assert.equal(chimes,1);
for(let t of ['bottle','can','tire']){near(t);action()}
near('bin');action();assert.equal(view,'bin');assert.equal(points,50);completeTransaction();assert.equal(points,59);assert.equal(profile.salvage.can,1);assert.equal(profile.salvage.tire,1);
assert.equal(trash.length,0);
assert.equal(profile.money,50);x=3.5;z=6.8;assert.equal(buy("knife"),true);x=z=0;assert.equal(profile.money,5);near("cap");action();near("shop");action();completeTransaction();assert.equal(profile.money,18);near("fly");action();assert.equal(profile.money,13);assert.equal(profile.xp,50);assert.equal(goods.length,0);assert(!buy("basket"));
for(let i=0;i<11;i++){near('cap');action()}assert.equal(goods.length,10);assert(!target);
$('bag').onclick();assert.equal($('panel').className,'inventory');assert.equal(bagTab,'equipment');assert.match($('inventory').innerHTML,/equipment-photo/);assert.doesNotMatch($('inventory').innerHTML,/data-blade=/);
bagTab='harvest';showItems();assert.match($('inventory').innerHTML,/Borowik szlachetny/);assert.match($('inventory').innerHTML,/mushroom-photo/);
bagTab='knives';showItems();assert($('inventory').innerHTML.includes('Nożyk grzybiarza</strong><small>Założono'));assert.doesNotMatch($('inventory').innerHTML,/data-slot=/);
bagTab='provisions';showItems();assert.match($('inventory').innerHTML,/Kanapka/);assert.match($('inventory').innerHTML,/data-consume=/);
bagTab='materials';showItems();assert.match($('inventory').innerHTML,/Guma/);assert.match($('inventory').innerHTML,/waste-photo/);
bagTab='waste';trash=['can'];showItems();assert.match($('inventory').innerHTML,/Puszka/);assert.match($('inventory').innerHTML,/waste-photo/);trash=[];
assert.match($('wares').innerHTML,/equipment-photo/);assert.match($('wares').innerHTML,/data-buy="optics"/);assert($('provisions').hidden);assert($('shopTab').hidden&&$('match').hidden);$('closeBag').onclick();assert(!$('panel').open);
near('poo');assert.equal($('say').textContent,'nosz k*rwa mać');
near('web');assert(web>time);near('mos');assert.equal(things.length,0);time+=4;
R=()=>.1;near('root');assert.equal(goods.length,6);assert.equal(things.length,5);
things.length=0;x=0;z=20;soloRun=true;health=100;time=20;add('boar',0,30);const wild=things[0];boarStep(wild,.05);assert(wild.warnUntil>time&&wild.z===30);time+=3.6;boarStep(wild,.05);assert(wild.z<30);wild.z=20.6;boarStep(wild,.05);assert.equal(health,75);assert.equal(wild.cool,time+25);soloRun=false;health=100;blocked=0;
x=3.5;z=6.8;profile.money=250;assert(!buy("basket"));assert(buy("tote"));assert.equal(cap(),18);assert(buy("basket"));assert.equal(cap(),28);assert(!buy("big"));profile.xp=200;assert(buy("big"));assert.equal(cap(),46);assert(!buy("big"));
profile.money=320;assert(!buy('spray'));assert.equal(profile.money,320);assert(!buy('ranger'));profile.salvage.can++;assert(buy('ranger'));assert.equal(blade(),'ranger');assert.equal(profile.salvage.tire,0);
assert(buy('optics'));gesture=null;let focal=F;toggleScope();assert.equal(F,3*focal);assert.equal($('scope').textContent,'Odsuń 1×');assert.equal($('lens').hidden,false);toggleScope();assert.equal(F,focal);assert.equal($('lens').hidden,true);
toggleScope();showPanel('inventory');assert.equal(F,focal);assert(!zoom);closePanel();
toggleScope();onkeydown({code:'Escape'});assert(!zoom);assert.equal(F,focal);
toggleScope();onresize();assert(!zoom);assert.equal(F,baseF);assert($('lens').hidden);assert(equip('basic'));assert.equal(blade(),'basic');assert(equip('knife'));animateUse('pick','cap');assert.equal(gesture.knife,'knife');
time=40;step(.01);assert(rain);duel=true;deadline=Date.now()-1;step(.01);assert(ended);
`,{assert,localStorage,Image:class {},innerWidth:390,innerHeight:840,requestAnimationFrame(){},document:{getElementById:id=>els[id]??={style:{},setPointerCapture(){},setAttribute(){},getBoundingClientRect:()=>({width:100,height:100,left:0,top:0}),replaceChildren(){},append(){},getContext:()=>ctx,showModal(){this.open=true},close(){this.open=false;this.onclose?.()}},createElement:()=>({getContext:()=>ctx})}})
console.log('OK')



