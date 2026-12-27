const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
const out='build/turniej';fs.rmSync(out,{force:true,recursive:true});fs.mkdirSync(out,{recursive:true});fs.cpSync('dist',out,{recursive:true});
for(let f of ['api.php'])fs.copyFileSync('tournament/'+f,out+'/'+f)
let html=fs.readFileSync('dist/index.html','utf8');
let src=html.split('<script>')[1].split('</script>')[0];
let ctx={innerWidth:390,innerHeight:840,document:{getElementById:()=>({getContext(){}})},Math}
vm.runInNewContext(src.slice(0,src.indexOf('function speak('))+';this.map=Object.fromEntries(things.flatMap((o,i)=>names[o.type]?[[i,[o.type,o.x,o.z,value[o.type]||0,o.rank]]]:[]));this.prices=value;',ctx)
for(let f of ['map','prices'])fs.writeFileSync(out+'/'+f+'.json',JSON.stringify(ctx[f]))
html=html .replace('loadArt();let last=0;',()=>fs.readFileSync('tournament/turniej.js','utf8')+'\nloadArt();let last=0;').replace('Menu · 1 na 1','Turnieje').replace(' /　03',' /　04')
html=html.replace('if(duel)points=Math.max(0,points-(t===\'boar\'?8:5))','if(duel)blocked=time+2').replace('Złapany! Tracisz punkty.','Złapany! Postój 2 s.').replace("let n=goods.length&&","let n=!duel&&goods.length&&").replace('time=240-clock','time=(game?.duration||240)-clock').replace("if(clock<=0)","if(clock<=0&&!session)").replace("if(e.code==='KeyP'){","if(e.code==='KeyP'){if(session&&!duel)return;").replace("if(ended)return;turn","if(ended)return;turn").replace("if(!duel&&document.hidden","if(!session&&document.hidden")
fs.writeFileSync(out+'/index.html',html)
