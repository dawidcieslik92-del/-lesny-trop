const assert=require('node:assert/strict'),app=require('./lan.cjs')()
app.listen(0,'127.0.0.1',async()=>{
try{
const url='http://127.0.0.1:'+app.address().port
assert((await (await fetch(url)).text()).includes('window.localRace=true'))
const webmanifest=await fetch(url+'/manifest.webmanifest');
assert.equal(webmanifest.headers.get('content-type'),'application/manifest+json');
const pwa=await webmanifest.json();assert.equal(pwa.display,'standalone');assert.equal(pwa.start_url,'./');
for(const icon of pwa.icons){const result=await fetch(url+'/'+icon.src);assert.equal(result.headers.get('content-type'),'image/png');const bytes=Buffer.from(await result.arrayBuffer()),n=Number(icon.sizes.split('x')[0]);assert.equal(bytes.readUInt32BE(16),n);assert.equal(bytes.readUInt32BE(20),n)}
assert.equal((await fetch(url+'/items.webp')).status,200);
assert.equal((await fetch(url+'/items-extra.webp')).headers.get('content-type'),'image/webp');

const manifest=await (await fetch(url+'/animals/manifest.json')).json();
assert.equal(manifest.boar.file,'boar.glb');
const model=await fetch(url+'/animals/boar.glb');
assert.equal(model.status,200);
assert.equal(model.headers.get('content-type'),'model/gltf-binary');
assert.equal(Buffer.from(await model.arrayBuffer()).readUInt32LE(0),0x46546c67);
assert.equal((await fetch(url+'/animals/basis/basis_transcoder.wasm')).headers.get('content-type'),'application/wasm');
assert.equal((await fetch(url+'/animals/fox.glb')).status,404);

const post=async data=>fetch(url+'/match',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
const A=await (await post({op:'new'})).json()
assert((await (await post({...A,op:'poll'})).json()).wait)
const B=await (await post({op:'join',id:A.id})).json()
assert.equal((await post({op:'join',id:A.id})).status,409)
assert.equal((await post({op:'poll',id:A.id})).status,403)
await new Promise(r=>setTimeout(r,1300))
let poll=async (player,score,end)=> (await post({...player,op:'poll',score,end})).json()
await poll(A,12,false);assert.equal((await poll(B,25,true)).points,12)
let last=await poll(A,20,true);assert(last.end);assert.equal(last.points,25);assert.equal((await poll(B,88,true)).points,20)
console.log('LAN OK')
}finally{app.close()}})


