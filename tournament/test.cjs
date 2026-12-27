const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const dir=process.env.TROP_DATA;
assert(dir&&dir.includes('trop-test-'),'Wskaż osobny katalog trop-test-* używany przez serwer testowy')
async function send(op,data={},ok=true){
 let r=await fetch('http://127.0.0.1:8898/api.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op,...data})});let b=await r.json();assert.equal(r.ok,ok,JSON.stringify(b));return b
}
async function run(){
 assert.match(await (await fetch('http://127.0.0.1:8898/sprawdz.php')).text(),/PHP OK/)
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
 let full=await send('start',login(max));assert.equal(Object.keys(full.map).length,full.mushrooms+full.waste)
 let previous=full.seed
 await send('new',{name:'X',mode:'weight',species:'red',biome:'pine',goal:500,limit:2,duration:120},false)
 for(const mode of ['count','price','variety','clean']){
 const A=await send('new',{name:'Jan',mode,biome:mode==='count'?'leaf':mode==='price'?'pine':'mixed',limit:2,duration:120,public:true})
 const rooms=(await send('list')).rooms;assert(rooms.some(v=>v.id===A.id));assert(!rooms[0].token)
 let B=await send('join',{id:A.id,name:'Ola'})
 await send('start',login(B),false);const world=await send('start',login(A))
 assert(!A.map&&!B.map);assert.notEqual(previous,world.seed);previous=world.seed
 assert.deepEqual((await send('poll',login(B))).map,world.map)
 assert(!(await send('poll',{...login(A),seed:world.seed})).map)
 const map=world.map;const fungi=Object.values(map).filter(o=>o[3])
 assert.equal(fungi.length,A.mushrooms)
 assert(fungi.every(v=>v[2]>=10&&v[5]>0))
 for(const m of fungi)for(const n of fungi)if(m!==n)assert(Math.hypot(m[1]-n[1],m[2]-n[2])>=8)
 if(world.biome==='leaf')assert(!fungi.some(o=>['butter','saffron','bay'].includes(o[0])))
 if(world.biome==='pine')assert(!fungi.some(o=>['red','pale'].includes(o[0])))
 const file=path.join(dir,A.code+'.json')
 function advance(delta){let room=JSON.parse(fs.readFileSync(file));room.start-=delta;room.players.forEach(p=>p.last-=delta);fs.writeFileSync(file,JSON.stringify(room))}
 advance(31)
 const item=+Object.keys(map).find(i=>map[i][0]===(mode==='clean'?'bottle':'cap'))
 assert.equal(A.mushrooms,{count:128,price:116,variety:110,clean:100}[mode])
 const outside=10000
 await send('pick',{...login(A),item:outside,x:0,z:0},false)
 let [t,x,z]=map[item];let pair=await Promise.all([A,B].map(p=>send('pick',{...login(p),item,x,z})))
 assert.equal(pair.filter(p=>p.bag.length===1).length,1);assert.equal(pair.filter(p=>p.note.includes('szybszy')).length,1);let who=pair[0].bag.length?A:B
 advance(29)
 const state=await send(mode==='clean'?'bin':'sell',{...login(who),x:mode==='clean'?-2.6:0,z:-4})
 assert.equal(state.players[who.me][3],mode==='price'?10:1);assert.equal(state.bag.length,0)
 advance(140)
 let final=await send('pick',{...login(A),item:3,x:0,z:4})
 assert.equal(final.left,0);assert.equal(final.taken.length,1);assert.deepEqual(final.players,state.players)
 console.log('OK',mode)
 }
 const a=await send('new',{name:'A',mode:'weight',goal:500,species:'cap',biome:'random',duration:480,limit:2})
 const b=await send('join',{name:'B',code:a.code});const world=await send('start',login(a))
 const file=path.join(dir,a.code+'.json')
 let pts=0
 for(const [id,[kind,x,z,,,grams]] of Object.entries(world.map).sort((a,b)=>Number(a[1][0]==='cap')-Number(b[1][0]==='cap'))){
 if(kind!=='cap'&&kind!=='gold')continue;
 let room=JSON.parse(fs.readFileSync(file));room.start-=40;room.players.forEach(p=>p.last-=40);fs.writeFileSync(file,JSON.stringify(room))
 let res=await send('pick',{...login(a),item:+id,x,z,grams:999999})
 if(kind==='cap')pts+=grams
 assert.equal(res.players[0][3],pts);assert.equal(res.weights.at(-1),grams)
 if(pts>=500){assert.equal(res.left,0);break}
 }
 assert(pts>=500);const end=await send('poll',login(b));assert.equal(end.left,0);assert.equal(end.players[0][3],pts);console.log('OK weight')
}
run()
