import assert from 'node:assert/strict';
import {parkedCar} from './src/parking.js';
for(const x of [-3.8,-8.65]){
 const car=parkedCar({x,z:-4.5},null);
 const vertices=car.children[0].geometry.attributes.position;
 const contacts=new Set();
 for(let i=0;i<vertices.count;i++){
  const y=vertices.getY(i)+car.position.y;
  if(Math.abs(y)<1e-5)contacts.add([Math.sign(vertices.getX(i)),Math.sign(vertices.getZ(i))].join())
 }
 assert.equal(contacts.size,4,'Wszystkie cztery opony powinny dotykać żwiru');
 assert.equal(car.children[0].castShadow,true);
 assert.equal(car.children.length,6)
}
console.log('Parking OK')

