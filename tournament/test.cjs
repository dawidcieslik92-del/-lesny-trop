const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const dir=process.env.TROP_DATA;
assert(dir&&dir.includes('trop-test-'),'Wskaż osobny katalog trop-test-* używany przez serwer testowy')
async function send(op,data={},ok=true){
 let r=await fetch('http://127.0.0.1:8898/api.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op,...data})});let b=await r.json();assert.equal(r.ok,ok,JSON.stringify(b));return b
}
async function run(){
 const priv=await send('new',{name:'P1',mode:'clean',limit:8,duration:120,public:false})
 assert(!(await send('list')).rooms.some(v=>v.id===priv.id))
 const login=p=>({token:p.token,code:p.code})
 for(let i=2;i<=8;i++)assert.equal((await send('join',{code:priv.code,name:'P'+i})).count,i)
 await send('join',{code:priv.code,name:'P9'},false)
 assert.equal((await send('poll',login(priv))).waste,66)
 await send('cancel',login(priv))
 const max=await send('new',{name:'Max',mode:'count',limit:8,duration:480,public:false})
 for(let i=2;i<=8;i++)await send('join',{code:max.code,name:'P'+i})
 assert.equal((await send('poll',login(max))).mushrooms,188)
 await send('cancel',login(max))
 for(const mode of ['count','price','variety','clean']){
 const A=await send('new',{name:'Jan',mode,limit:2,duration:120,public:true})
 const rooms=(await send('list')).rooms;assert(rooms.some(v=>v.id===A.id));assert(!rooms[0].token)
 let B=await send('join',{id:A.id,name:'Ola'})
 await send('start',login(B),false);await send('start',login(A))
 const file=path.join(dir,A.code+'.json')
 function advance(delta){let room=JSON.parse(fs.readFileSync(file));room.start-=delta;room.players.forEach(p=>p.last-=delta);fs.writeFileSync(file,JSON.stringify(room))}
 advance(5)
 let item=mode==='clean'?12:2
 const map=JSON.parse(fs.readFileSync('build/turniej/map.json'));if(mode==='clean')item=+Object.keys(map).find(i=>map[i][0]==='bottle')
 assert.equal(A.mushrooms,{count:128,price:116,variety:110,clean:100}[mode])
 const outside=+Object.keys(map).find(id=>map[id][3]&&map[id][4]>A.mushrooms)
 await send('pick',{...login(A),item:outside,x:0,z:0},false)
 let [t,x,z]=map[item];let pair=await Promise.all([A,B].map(p=>send('pick',{...login(p),item,x,z})))
 assert.equal(pair.filter(p=>p.bag.length===1).length,1);assert.equal(pair.filter(p=>p.note.includes('szybszy')).length,1);let who=pair[0].bag.length?A:B
 advance(3)
 const state=await send(mode==='clean'?'bin':'sell',{...login(who),x:mode==='clean'?-2.6:0,z:-4})
 assert.equal(state.players[who.me][3],mode==='price'?10:1);assert.equal(state.bag.length,0)
 advance(140)
 let final=await send('pick',{...login(A),item:3,x:0,z:4})
 assert.equal(final.left,0);assert.equal(final.taken.length,1);assert.deepEqual(final.players,state.players)
 console.log('OK',mode)
 }
}
run()
