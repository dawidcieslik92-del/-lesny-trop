// Local two-player rooms. Run only on a trusted network.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{randomUUID,randomInt}=require('node:crypto')
const rooms=new Map(),dir=path.join(__dirname,'dist'),files=fs.readdirSync(dir,{recursive:true}).map(s=>s.split(path.sep).join('/')).filter(s=>/\.(js|html|webp|png|txt|css|json|glb|wasm|webmanifest)$/.test(s))
function server(){return http.createServer(async(req,res)=>{
 const send=(obj,code=200)=>{res.writeHead(code,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(obj))}
 if(req.method==='GET'){
  const name=req.url==='/'?'index.html':req.url.slice(1).split('?')[0]
  if(!files.includes(name))return send({},404)
  let raw=fs.readFileSync(path.join(dir,name))
  if(name==='index.html')raw=raw.toString().replace('<script src="forest.js">','<script>window.localRace=true</script><script src="forest.js">')
  res.setHeader('Content-Type',({'html':'text/html; charset=utf-8','css':'text/css','js':'text/javascript','webp':'image/webp','png':'image/png','webmanifest':'application/manifest+json','txt':'text/plain','json':'application/json','glb':'model/gltf-binary','wasm':'application/wasm'})[name.split('.').pop()]);return res.end(raw)
 }
 if(req.method!=='POST'||req.url!=='/match'||req.headers['content-type']!=='application/json'||(req.headers.origin&&req.headers.origin!=='http://'+req.headers.host))return send({},403)
 try{
 let body='';for await(let c of req){body+=c;if(body.length>800)return send({},413)}
 const {op,id,token,score,end}=JSON.parse(body),now=Date.now()
 for(const [k,r] of rooms)if(now>r.expires)rooms.delete(k)
 if(op==='new'){
  if(rooms.size>=100)return send({},429)
  let key;do{key=String(randomInt(100000,1000000))}while(rooms.has(key))
  const t=randomUUID();rooms.set(key,{tokens:[t],scores:[0,0],ended:[false,false],expires:now+120000});return send({id:key,token:t})
 }
 const room=rooms.get(id);if(!room)return send({},404)
 if(op==='join'){
  if(room.tokens.length>1)return send({},409)
  const t=randomUUID();room.tokens.push(t);room.start=now+1200;room.expires=room.start+300000;return send({id,token:t})
 }
 const i=room.tokens.indexOf(token);if(i===-1)return send({},403)
 if(op==='leave'){rooms.delete(id);return send({})}
 if(!room.start)return send({wait:true})
 if(now>=room.start&&!room.ended[i]&&Number.isInteger(score)&&score>=0&&score<100000){
  room.scores[i]=score;if(end||now>room.start+242000)room.ended[i]=true
 }
 return send({ms:room.start+240000-now,points:room.scores[1-i],end:room.ended[1-i]})
 }catch{return send({},400)}
})}
if(require.main===module){
 server().listen(8080,'0.0.0.0',()=>{for(const iface of Object.values(os.networkInterfaces()))for(const ip of iface)if(ip.family==='IPv4'&&!ip.internal)console.log('Leśny Trop   http://'+ip.address+':8080/')})
}
module.exports=server


