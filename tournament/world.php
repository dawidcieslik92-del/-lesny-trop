<?php
declare(strict_types=1);
// A room gets exactly one authoritative layout when the host starts the round.
const HABITATS=[
 'leaf'=>['cap','chan','red','red','red','chan','cap','fly','pale','pale'],
 'pine'=>['cap','chan','bay','bay','butter','butter','saffron','saffron','fly','bitter','false'],
 'mixed'=>['cap','cap','red','chan','chan','bay','bay','butter','saffron','fly','bitter','false','pale']
];
function eligibleForests(string $choice,string $target):array{
 return array_values(array_filter(array_keys(HABITATS),fn($key)=>($choice==='random'||$choice===$key)&&(!$target||in_array($target,HABITATS[$key],true))));
}
function makeWorld(array &$r,array $config):void{
 $forest=eligibleForests($r['biome'],$r['species']);
 $r['biome']=$forest[random_int(0,count($forest)-1)];
 $r['seed']=random_int(1,2147483646);
 $pool=HABITATS[$r['biome']];$n=$config['mushrooms'];
 $prices=json_decode(file_get_contents(__DIR__.'/prices.json'),true);
 $masses=json_decode(file_get_contents(__DIR__.'/masses.json'),true);
 $types=[];while(count($types)<$n-3)$types=array_merge($types,$pool);
 $types=array_slice($types,0,$n-3);
 // Keep each native species, including dangerous ones, in the round.
 if($r['mode']==='weight'){
  $target=$r['species'];$minimum=(int)ceil($r['goal']/$masses[$target]);
  for($j=count($pool);$j<count($types)&&count(array_keys($types,$target,true))<$minimum+3;$j++){
   if($types[$j]!==$target)$types[$j]=$target;
  }
 }
 array_push($types,'gold','gold','gold');shuffle($types);
 $positions=[];$mass=0;$map=[];
 // Rejection sampling for natural spacing. Fallback to jittered cells on a saturated map.
 for($attempt=0;$attempt<9000&&count($positions)<$n;$attempt++){
  $x=random_int(-710,710)/10;$z=random_int(100,1520)/10;
  foreach($positions as [$X,$Z])if(($x-$X)**2+($z-$Z)**2<64.001)continue 2;
  $positions[]=[$x,$z];
 }
 if(count($positions)<$n){
  $positions=[];
  for($i=0;$i<225;$i++)$positions[]=[($i%15-7)*10+random_int(-8,8)/10,11+intdiv($i,15)*10+random_int(-8,8)/10];
  shuffle($positions);
 }
 foreach($types as $i=>$type){
  [$x,$z]=$positions[$i];
  $grams=(int)round($masses[$type]*random_int($type===$r['species']?100:40,185)/100);
  if($type===$r['species'])$mass+=$grams;
  $map[$i+2]=[$type,$x,$z,$prices[$type],$i+1,$grams];
 }
 if($mass<$r['goal'])fail('Wybrany cel jest za wysoki dla tego lasu.');
 for($i=0;$i<$config['waste'];$i++){
  for($j=0;$j<100;$j++){
   $x=random_int(-710,710)/10;$z=random_int(100,1520)/10;
   foreach($map as $o)if(($x-$o[1])**2+($z-$o[2])**2<4)continue 2;
   break;
  }
  $map[$n+$i+2]=[['can','bottle','tire'][$i%3],$x,$z,0,$i+1,0];
 }
 $r['map']=$map;
}
