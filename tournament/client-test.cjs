const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const script=fs.readFileSync('build/turniej/index.html','utf8').split('<script>')[1].split('</script>')[0]
const els={},ctx=new Proxy({},{get:()=>()=>ctx})
function element(){return {style:{},append(){},insertBefore(){},addEventListener(){},setAttribute(){},insertAdjacentHTML(){},replaceChildren(){},close(){this.open=false;this.onclose?.()},showModal(){this.open=true},getContext:()=>ctx}}
const document={head:element(),body:element(),createElement:element,getElementById:id=>els[id]??=element()}
vm.runInNewContext(script+`
voice=false;ready=true;els.join=els.host=els.room=null;
const lookup=document.getElementById;document.getElementById=id=>els[id]===null?null:lookup(id);pause();
session={code:'123456'};profile.stock[0]=10;
updateRoom({mushrooms:128,waste:34,players:[['Jan',0,0,0],['Ola',1,5,1]],mode:'count',me:0,bag:[],money:0,xp:0,taken:[2],duration:120,left:119,count:2});
assert.equal(cap(),10);assert.equal(things.filter(o=>species[o.type]&&!o.gone).length,127);assert(duel&&things[2].gone);assert.equal(profile.stock[0],1);assert(!radar.hidden);
keys.KeyW=keys.ShiftLeft=true;step(.05);assert(stamina<100);forest=()=>()=>0;render();
$('vitals').onclick();assert(panel.open);assert(consume(0));assert(!purchase(0));
`,{drawAnimal2D(){},drawParking(){},Image:class {},assert,els,document,innerWidth:390,innerHeight:840,requestAnimationFrame(){}})
console.log('Turniej UI OK')

