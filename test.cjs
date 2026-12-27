const assert=require('node:assert/strict'),vm=require('node:vm');
const script=require('fs').readFileSync('dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
let ctx=new Proxy({},{get:()=>()=>ctx}),els={};
vm.runInNewContext(script+`
c.onpointerdown({pointerId:1,clientX:110});c.onpointermove({pointerId:1,clientX:160});assert(a>0);c.onpointermove({pointerId:1,clientX:80});assert(a<0);a=0;
voice=false;active=true;things.length=0;
function near(t){things.length=0;add(t,0,.4);step(.01)}
near('gold');action();assert.equal(goods.length,1);near('shop');action();assert.equal(points,50);
for(let t of ['bottle','can','tire']){near(t);action()}
near('bin');action();assert.equal(points,59);
for(let i=0;i<9;i++){near('cap');action()}assert.equal(goods.length,8);
near('poo');assert.equal($('say').textContent,'nosz k*rwa mać');
near('web');assert(web>time);near('mos');assert(blocked>time);time+=4;
R=()=>.1;near('root');assert.equal(goods.length,5);assert.equal(things.length,4);
for(let t of ['bee','boar']){things.length=0;add(t,0,4);step(.05);assert(things[0].z<4);let before=clock;near(t);assert(before-clock>4)}
time=40;step(.01);assert(rain);clock=.001;step(.01);assert(ended);
`,{assert,Image:class {},innerWidth:390,innerHeight:840,requestAnimationFrame(){},document:{getElementById:id=>els[id]??={style:{},setPointerCapture(){},getContext:()=>ctx,showModal(){}},createElement:()=>({getContext:()=>ctx})}})
console.log('OK')
