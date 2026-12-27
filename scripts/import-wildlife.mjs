import {mkdir,writeFile,cp,readFile} from 'node:fs/promises';
const candidates={boar:{slug:'wild-boar',clips:{idle:'Idle',walk:'Walk',run:'Run',attack:'Attack'}}};
const manifest={};await mkdir('dist/animals',{recursive:true});
async function modelFile(file,url){
 try{return await readFile(file)}catch(e){if(e.code!=='ENOENT')throw e}
 const response=await fetch(url,{signal:AbortSignal.timeout(60000)});
 if(!response.ok)throw Error(url+' HTTP '+response.status);
 return Buffer.from(await response.arrayBuffer())
}
for(const [species,{slug,clips}] of Object.entries(candidates)){
 const url='https://mint.gg/api/moving-packs/free/'+slug;
 const b=await modelFile('dist/animals/'+species+'.glb',url);
 if(b.length<20||b.length>30000000||b.readUInt32LE(0)!==0x46546c67||b.readUInt32LE(4)!==2||b.readUInt32LE(8)!==b.length||b.readUInt32LE(16)!==0x4e4f534a)throw Error('Invalid GLB '+species);
 const doc=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)).toString());
 for(const name of Object.values(clips))if(!doc.animations?.some(a=>a.name===name&&a.channels?.length))throw Error('Missing animation '+species+' '+name);
 const file=species+'.glb';await writeFile('dist/animals/'+file,b);
 manifest[species]={file,clips,scale:1,yaw:Math.PI,source:url,license:'CC0-1.0'};
}
await cp('node_modules/three/examples/jsm/libs/basis','dist/animals/basis',{recursive:true});
await writeFile('dist/animals/manifest.json',JSON.stringify(manifest,null,2));

const vendorURL='https://tevy.dev/models/casual-walker/v1/lod1.glb';
const vendor=await modelFile('dist/animals/vendor.glb',vendorURL);
if(vendor.length<20||vendor.length>3000000||vendor.readUInt32LE(0)!==0x46546c67||vendor.readUInt32LE(8)!==vendor.length)throw Error('Invalid vendor GLB');
const vendorDoc=JSON.parse(vendor.subarray(20,20+vendor.readUInt32LE(12)).toString());
if(!vendorDoc.skins?.length||!vendorDoc.animations?.some(a=>/idle/i.test(a.name)&&a.channels?.length))throw Error('Vendor rig or idle missing');
await writeFile('dist/animals/vendor.glb',vendor);
console.log('Vendor validated',vendor.length,vendorDoc.animations.map(a=>a.name));

