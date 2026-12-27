import {mkdir,writeFile,cp} from 'node:fs/promises';
const candidates={boar:{slug:'wild-boar',clips:{idle:'Idle',walk:'Walk',run:'Run',attack:'Attack'}}};
const manifest={};await mkdir('dist/animals',{recursive:true});
for(const [species,{slug,clips}] of Object.entries(candidates)){
 const url='https://mint.gg/api/moving-packs/free/'+slug;
 const response=await fetch(url,{signal:AbortSignal.timeout(60000)});
 if(!response.ok)throw Error(url+' HTTP '+response.status);
 const b=Buffer.from(await response.arrayBuffer());
 if(b.length<20||b.length>30000000||b.readUInt32LE(0)!==0x46546c67||b.readUInt32LE(4)!==2||b.readUInt32LE(8)!==b.length||b.readUInt32LE(16)!==0x4e4f534a)throw Error('Invalid GLB '+species);
 const doc=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)).toString());
 for(const name of Object.values(clips))if(!doc.animations?.some(a=>a.name===name&&a.channels?.length))throw Error('Missing animation '+species+' '+name);
 const file=species+'.glb';await writeFile('dist/animals/'+file,b);
 manifest[species]={file,clips,scale:1,yaw:Math.PI,source:url,license:'CC0-1.0'};
}
await cp('node_modules/three/examples/jsm/libs/basis','dist/animals/basis',{recursive:true});
await writeFile('dist/animals/manifest.json',JSON.stringify(manifest,null,2));
