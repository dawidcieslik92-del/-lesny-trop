import {mkdir,writeFile,cp} from 'node:fs/promises';
const candidates={fox:{slug:'red-fox',clips:{idle:'idle',walk:'walk',run:'trot'}},deer:{slug:'roe-deer',clips:{idle:'idle',walk:'walk',run:'trot'}},hare:{slug:'mountain-hare',clips:{idle:'idle',walk:'hop',run:'hop'}}};
const manifest={};await mkdir('dist/animals',{recursive:true});
for(const [species,{slug,clips}] of Object.entries(candidates)){
 const url='https://tevy.dev/models/'+slug+'/v1/lod1.glb';
 const response=await fetch(url,{signal:AbortSignal.timeout(60000)});
 if(!response.ok)throw Error(url+' HTTP '+response.status);
 const b=Buffer.from(await response.arrayBuffer());
 if(b.length<20||b.length>3000000||b.readUInt32LE(0)!==0x46546c67||b.readUInt32LE(4)!==2||b.readUInt32LE(8)!==b.length||b.readUInt32LE(16)!==0x4e4f534a)throw Error('Invalid GLB '+species);
 const doc=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)).toString());
 for(const name of Object.values(clips))if(!doc.animations?.some(a=>a.name===name&&a.channels?.length))throw Error('Missing animation '+species+' '+name);
 const file=species+'.glb';await writeFile('dist/animals/'+file,b);
 manifest[species]={file,clips,scale:1,yaw:Math.PI,source:url,license:'CC0-1.0'};
}
await cp('node_modules/three/examples/jsm/libs/basis','dist/animals/basis',{recursive:true});
await writeFile('dist/animals/manifest.json',JSON.stringify(manifest,null,2));
