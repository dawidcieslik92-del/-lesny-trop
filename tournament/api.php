<?php
declare(strict_types=1);
require_once __DIR__.'/world.php';
// Short-lived rooms on one host. No data from the clinic.
ini_set('display_errors','0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
function reply(array $result,int $status=200):never{
 http_response_code($status);echo json_encode($result,JSON_UNESCAPED_UNICODE);exit;
}
function fail(string $msg):never{reply(['error'=>$msg],400);}
if($_SERVER['REQUEST_METHOD']!=='POST'||($_SERVER['CONTENT_TYPE']??'')!=='application/json')fail('Niepoprawne żądanie');
$b=json_decode(file_get_contents('php://input',false,null,0,2048),true);
if(!is_array($b))fail('Niepoprawne dane');
$op=$b['op']??'';$now=microtime(true);
$dir=getenv('TROP_DATA')?:sys_get_temp_dir().'/trop-v6-'.substr(hash('sha256',__DIR__),0,20);
if(is_link($dir)||(!is_dir($dir)&&!@mkdir($dir,0700,true)&&!is_dir($dir)))fail('Brak katalogu do zapisu');
$dir=realpath($dir);$root=realpath($_SERVER['DOCUMENT_ROOT']);
if(!$dir||!$root||str_starts_with($dir.'/',$root.'/'))fail('Wymagany katalog danych poza stroną');
$lock=fopen($dir.'/rooms.lock','c');
if(!$lock||!flock($lock,LOCK_EX))fail('Brak blokady zapisu');
function writeRoom($file,$r){
 $temp=$file.'.tmp';
 if(!file_put_contents($temp,json_encode($r,JSON_THROW_ON_ERROR))||!rename($temp,$file))fail('Błąd zapisu stanu');
}
function description($r){
 $extra=count($r['players'])-2;
 $base=['count'=>128,'price'=>116,'variety'=>110,'clean'=>100,'weight'=>128][$r['mode']];
 return ['biome'=>$r['biome'],'species'=>$r['species'],'goal'=>$r['goal'],'mushrooms'=>$base+max(0,$extra)*8+($r['duration']===480?12:($r['duration']===240?6:0)),
 'waste'=>$r['mode']==='clean'?42+max(0,$extra)*4:34,'id'=>$r['id'],'mode'=>$r['mode'],'limit'=>$r['limit'],'duration'=>$r['duration'],'count'=>count($r['players']),'owner'=>$r['players'][0]['name']];}
if(in_array($op,['new','list'],true)){
 $list=[];$total=0;
 foreach(glob($dir.'/*.json') as $path){
 $v=json_decode(file_get_contents($path),true);
 if(!$v||$v['expires']<$now){unlink($path);continue;}
 $total++;
 if(!$v['start']&&$v['public']&&count($v['players'])<$v['limit'])$list[]=description($v);
 }
 if($op==='list')reply(['rooms'=>$list]);
 if($total>=24)fail('Brak wolnych pokoi');
 $mode=$b['mode']??'';$limit=$b['limit']??0;$duration=$b['duration']??0;
 if(!in_array($mode,['count','variety','price','clean','weight'],true)||!is_int($limit)||$limit<2||$limit>8||!in_array($duration,[120,240,480],true))fail('Złe ustawienia');
 $biome=$b['biome']??'random';$target=$mode==='weight'?($b['species']??null):'';$goal=$mode==='weight'?($b['goal']??null):0;
 if(!is_string($biome)||!is_string($target)||!eligibleForests($biome,$target))fail('Ten gatunek nie występuje w wybranym lesie');
 if($mode==='weight'&&(!in_array($target,['cap','red','chan','butter','bay','saffron'],true)||!in_array($goal,[250,500,1000,1500],true)))fail('Nieprawidłowy cel wagowy');
 do{$code=(string)random_int(100000,999999);$file=$dir.'/'.$code.'.json';}while(file_exists($file));
 $r=['biome'=>$biome,'species'=>$target,'goal'=>$goal,'id'=>bin2hex(random_bytes(6)),'mode'=>$mode,'limit'=>$limit,'duration'=>$duration,'public'=>!empty($b['public']),'players'=>[],'taken'=>[],'start'=>0,'expires'=>$now+600];
}else{
 $code=$b['code']??'';
 if($op==='join'&&!$code&&is_string($b['id']??null)){
 foreach(glob($dir.'/*.json') as $path){
 $v=json_decode(file_get_contents($path),true);
 if($v['public']&&$v['id']===$b['id']){$code=basename($path,'.json');break;}
 }}
 if(!is_string($code)||!preg_match('/^[0-9]{6}$/D',$code))fail('Sprawdź kod turnieju');
 $file=$dir.'/'.$code.'.json';
 if(!is_file($file))fail('Turniej nie istnieje');
 $r=json_decode(file_get_contents($file),true);
 if(!$r||$now>$r['expires'])fail('Turniej wygasł');
}
$created=in_array($op,['join','new'],true);
if($created){
 if($r['start']||count($r['players'])>=$r['limit'])fail('Brak miejsc lub turniej już trwa');
 $name=trim((string)($b['name']??''));
 if(!preg_match('/^[\pL0-9 _-]{1,16}$/uD',$name))fail('Wpisz nick do 16 znaków');
 if(in_array($name,array_column($r['players'],'name'),true))fail('Nick jest zajęty');
 $i=count($r['players']);$token=bin2hex(random_bytes(24));
 $r['players'][]=['token'=>$token,'name'=>$name,'x'=>0,'z'=>0,'pts'=>0,'bag'=>[],'weights'=>[],'seen'=>[],'money'=>0,'xp'=>0,'last'=>$now];
}else{
 $i=array_search($b['token']??'',array_column($r['players'],'token'),true);
 if($i===false)fail('Sesja wygasła');
}
if($op==='start'){
 if($i!==0||$r['start']||count($r['players'])<2)fail('Start wymaga organizatora i co najmniej dwóch osób');
 makeWorld($r,description($r));$r['start']=$now+3;$r['expires']=$now+3+$r['duration']+180;
}
if($op==='leave'&&$i>0&&!$r['start']){array_splice($r['players'],$i,1);writeRoom($file,$r);reply(['ok'=>true]);}
if($op==='cancel'&&$i===0&&!$r['start']){unlink($file);reply(['ok'=>true]);}
$p=&$r['players'][$i];$note='';$left=isset($r['winner'])?0:$r['start']+$r['duration']-$now;
if($r['start']&&$r['start']<=$now&&$left>0){
 $x=(float)($b['x']??0);$z=(float)($b['z']??0);
 if(!is_finite($x)||!is_finite($z)||abs($x)>72||$z< -7||$z>153||($z<8&&abs($x)>11))fail('Poza terenem');
 $distance=hypot($x-$p['x'],$z-$p['z']);
 if($distance<=7*($now-max($p['last'],$r['start']))+.45){
 $p['x']=$x;$p['z']=$z;$p['last']=$now;
 }else{$note='Zbyt szybki ruch';}
 if($op==='pick'){
 $map=$r['map'];
 $id=$b['item']??-1;
 if(!is_int($id)||!isset($map[$id]))fail('Nieznany okaz');
 [$type,$X,$Z,$price,$rank,$grams]=$map[$id];
 if($rank>description($r)[$price===0?'waste':'mushrooms'])fail('Poza pulą turnieju');
 if(isset($r['taken'][$id]))$note='Ktoś był szybszy!';
 elseif(hypot($p['x']-$X,$p['z']-$Z)>2.7)$note='Podejdź bliżej';
 elseif($price===0&&count(array_intersect($p['bag'],['can','bottle','tire']))>=10)$note='Pełny worek na odpady';
 elseif($price>0&&count(array_diff($p['bag'],['can','bottle','tire']))>=10)$note='Pełny worek. Wróć do skupu.';
 else{
 $r['taken'][$id]=$i;
 if($price<0){$p['money']=max(0,$p['money']-5);$p['xp']=max(0,$p['xp']-10);$note='Niejadalny! Kara do PD i monet rundy.';}
 elseif($price===0){$p['bag'][]=$type;$note='Zanieś odpad do pojemnika';}
 else{
 $p['weights'][]=$grams;$p['bag'][]=$type;$p['seen'][$type]=true;$note='Zebrano!';
 if($r['mode']==='weight'&&$type===$r['species']){
  $p['pts']+=$grams;
  if($p['pts']>=$r['goal']){$r['winner']=$i;$left=0;$r['expires']=$now+180;}
 }
 if($r['mode']==='count')$p['pts']++;
 if($r['mode']==='variety')$p['pts']=count($p['seen']);
 }}}
 if($op==='sell'||$op==='bin'){
 $bin=$op==='bin';
 if(hypot($p['x']+($bin?2.6:0),$p['z']+($bin?3:4))<($bin?2.7:3.3)){
 $prices=json_decode(file_get_contents(__DIR__.'/prices.json'),true);$keep=[];$gain=0;
 foreach($p['bag'] as $type){
 $price=$prices[$type]??0;
 if(($price===0)===$bin)$gain+=$bin?1:$price;else $keep[]=$type;
 }
 $p['bag']=$keep;if(!$bin){$p['weights']=[];$p['money']+=$gain;$p['xp']+=$gain;}
 if($r['mode']===($bin?'clean':'price'))$p['pts']+=$gain;
 $note=($bin?'Oddane odpady: ':'Utarg: ').$gain;
 }}
}
writeRoom($file,$r);
$players=array_map(fn($v)=>[$v['name'],round($v['x'],2),round($v['z'],2),$v['pts']],$r['players']);
$world=isset($r['seed'])&&($b['seed']??null)!==$r['seed']?['map'=>$r['map'],'seed'=>$r['seed']]:[];
reply($world+description($r)+['me'=>$i,'players'=>$players,'bag'=>$p['bag'],'weights'=>$p['weights'],'taken'=>array_keys($r['taken']),'money'=>$p['money'],'xp'=>$p['xp'],'note'=>$note,'left'=>$r['start']?max(0,$left):null]+($created?['code'=>$code,'token'=>$token]:[]));
