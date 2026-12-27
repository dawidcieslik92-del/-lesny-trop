<?php
ini_set('display_errors','0');
header('Content-Type: text/plain; charset=utf-8');
header('Cache-Control: no-store');
function storageCheck(){
 $dir=getenv('TROP_DATA')?:sys_get_temp_dir().'/trop-v6-'.substr(hash('sha256',__DIR__),0,20);
 if(is_link($dir)||(!is_dir($dir)&&!@mkdir($dir,0700,true)&&!is_dir($dir)))return false;
 $dir=realpath($dir);$root=realpath($_SERVER['DOCUMENT_ROOT']);
 if(!$dir||!$root||str_starts_with($dir.'/',$root.'/'))return false;
 $path=$dir.'/check-'.bin2hex(random_bytes(12));
 $fp=fopen($path,'x+');
 if(!$fp)return false;
 try{
  return flock($fp,LOCK_EX)&&fwrite($fp,'ok')===2&&fflush($fp)&&rename($path,$path.'.done')&&unlink($path.'.done');
 }finally{fclose($fp);@unlink($path);@unlink($path.'.done');}
}
try{$ok=PHP_VERSION_ID>=80100&&storageCheck();}catch(Throwable $e){$ok=false;}
echo $ok?"PHP OK. Zapis i blokada działają.\n":"Sprawdź PHP 8.1+ i uprawnienia do prywatnego katalogu.\n";
echo "Sprawdź HTTPS w przeglądarce i usuń sprawdz.php po teście.";
