'use strict';
const modes={count:'Najwięcej grzybów',variety:'Najwięcej gatunków',price:'Największy utarg',clean:'Czysty las'};
const lobby=$('match'),panel=$('panel');
lobby.open=true;
lobby.innerHTML=`<summary>Turnieje · 2–8 osób</summary>
<section id="lounge">
<p>Podaj pseudonim i dołącz do otwartego turnieju lub wpisz kod otrzymany od gracza.</p>
<input id="nickname" maxlength="16" placeholder="Twój nick" aria-label="Twój nick" style="width:100%">
<p><input id="invite" maxlength="6" inputmode="numeric" placeholder="Kod" aria-label="Kod"> <button id="accept">Dołącz</button></p>
<button id="reloadList">Odśwież listę</button><div id="list"></div>
<p><b>Zorganizuj turniej</b></p>
<select id="kind" aria-label="Konkurencja">${Object.entries(modes).map(([v,s])=>'<option value="'+v+'">'+s+'</option>').join('')}</select>
<p>Limit <select id="limit">${[2,3,4,5,6,7,8].map(n=>'<option>'+n+'</option>').join('')}</select> Czas <select id="minutes"><option>2</option><option selected>4</option><option>8</option></select> min</p>
<label><input style="width:auto" type="checkbox" id="listed"> Pokaż na liście turniejów</label>
<p><button id="createCup">Utwórz turniej</button></p></section>
<p id="cupNote"></p><section hidden id="waiting"><b id="pin"></b><p id="players"></p><button id="startCup">Start</button><button id="abortCup">Anuluj</button></section>
<p>Wspólny teren i jedna pula okazów. Worek mieści 10 sztuk. Zbiory i różne gatunki liczą się od razu, utarg po sprzedaży, odpady po wyrzuceniu. Kary dotyczą tylko salda i PD tej rundy. Poziom solo nie daje przewagi.</p>`;
panel.insertBefore(lobby,$('shopTab'));
document.head.insertAdjacentHTML('beforeend','<style>select{background:#263f35;color:white;border:1px solid #fff4;padding:8px;border-radius:10px;font-size:16px}#cupNote{color:#ffd497}#pin{user-select:text}#list button{display:block;margin:7px 0}</style>')
let session=null,game=null,busy=false,next=null,errors=0,netTimer,requestId=0;
const note=s=>$('cupNote').textContent=s;
const normalStep=step,normalRender=render,normalAction=action,normalSummary=summary;
summary=function(){normalSummary();if(!session){$('lounge').hidden=active||!ready;if(active)note('Wybierz Nowa runda i otwórz Turnieje przed pierwszym krokiem.')}};
$('info').onclick=()=>{lobby.open=true;pause();if(!session&&!active)browse()};
$('wallet').onclick=()=>{lobby.open=false;$('shopTab').open=true;pause()};
panel.addEventListener('cancel',e=>{if(session&&!duel)e.preventDefault()});
async function post(data){
 const r=await fetch('api.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(6000)});
 const res=await r.json();if(!r.ok)throw Error(res.error||'Błąd serwera');return res
}
async function browse(){
 const id=++requestId;
 try{const r=await post({op:'list'});if(session||id!==requestId)return;
 $('list').replaceChildren();note(r.rooms.length?'':'Brak otwartych turniejów. Możesz utworzyć własny.');
 for(const v of r.rooms){let b=document.createElement('button');b.textContent=v.owner+' · '+modes[v.mode]+' · '+v.count+'/'+v.limit+' · '+v.duration/60+' min';b.onclick=()=>enter('join',{id:v.id});$('list').append(b)}
 }catch{note('Nie można pobrać listy. Sprawdź dostęp do serwera PHP.')}
}
$('reloadList').onclick=browse;
$('createCup').onclick=()=>enter('new',{mode:$('kind').value,limit:+$('limit').value,duration:60*$('minutes').value,public:$('listed').checked});
$('accept').onclick=()=>enter('join',{code:$('invite').value.trim()});
async function enter(op,options){
 if(session||active||busy||!ready)return;
 const name=$('nickname').value.trim();if(!name){note('Podaj pseudonim.');return}
 busy=true;requestId++;note('Łączenie…');
 try{let r=await post({op,...options,name});session={code:r.code,token:r.token};$('lounge').hidden=true;$('waiting').hidden=false;$('resume').hidden=true;$('pin').textContent='Kod zaproszenia '+r.code;
 $('startCup').hidden=$('abortCup').hidden=r.me!==0;$('reset').hidden=true;$('leaveCup').hidden=false;
 updateRoom(r);netTimer=setTimeout(tick,400)
 }catch(e){note(e.message)}finally{busy=false}
}
$('abortCup').onclick=()=>next={op:'cancel'};
$('startCup').onclick=()=>next={op:'start'};
$('waiting').insertAdjacentHTML('beforeend','<button id="leaveCup">Wyjdź</button>');
$('leaveCup').onclick=()=>next={op:'leave'};
function updateRoom(r){
 game=r;rivals=r.players.filter((_,i)=>i!==r.me);let me=r.players[r.me];
 const ranking=r.players.slice().sort((a,b)=>b[3]-a[3]).map(p=>p[0]+' '+p[3]).join(' · ');
 $('players').textContent=r.players.map(p=>p[0]).join(', ');
 $('startCup').disabled=r.count<2;
 if(r.left===null||r.left>r.duration){
 $('leaveCup').hidden=r.me===0||r.left!==null;
 note(modes[r.mode]+' · '+r.count+'/'+r.limit+' · '+r.mushrooms+' grzybów · '+(r.left===null?'Poczekalnia':'Start za '+Math.ceil(r.left-r.duration)+' s'));
 return
 }
 if(!duel){setPool(r.mushrooms,r.waste);beginDuel();radar.hidden=false;$('waiting').hidden=true;$('reset').hidden=false;$('resume').hidden=false;$('shopTab').hidden=true;note(modes[r.mode]+' · '+r.mushrooms+' grzybów · '+r.waste+' odpadów');lobby.open=false}
 deadline=Date.now()+r.left*1000;clock=r.left;points=me[3];profile.money=r.money;profile.xp=r.xp;
 const collected=r.bag.filter(t=>value[t]);
 if(collected.length>goods.length)animateUse('pick',collected.at(-1));
 if(goods.length&&!collected.length&&r.note?.startsWith('Utarg: '))ringSale();
 goods=collected;trash=r.bag.filter(t=>!value[t]);
 for(const id of r.taken)if(things[id]&&!things[id].gone){things[id].gone=true;revision++}
 if(hypot(x-me[1],z-me[2])>2.7){x=me[1];z=me[2]}
 if(r.note)speak(r.note,1.4);
 $('versus').textContent=ranking;
 if(r.left<=0){
 const high=Math.max(...r.players.map(p=>p[3])),winners=r.players.filter(p=>p[3]===high);
 ended=true;radar.hidden=true;$('resume').hidden=true;$('title').textContent=(winners.length>1?'Remis · ':'Wygrywa ')+winners.map(p=>p[0]).join(', ');summary();if(!panel.open)panel.showModal()
 }
}
async function tick(){
 let cmd=next||{op:'poll'};next=null;
 try{
 const r=await post({...session,...cmd,x,z});errors=0;
 if(r.ok){location.reload();return}
 updateRoom(r);if(r.left===0)return
 }catch(e){note(e.message);if(++errors>=4){ended=true;$('title').textContent='Utracono połączenie';$('reset').hidden=false;$('resume').hidden=true;$('waiting').hidden=true;if(!panel.open)panel.showModal();return}}
 netTimer=setTimeout(tick,duel?200:650)
}
action=function(){
 if(!session)return normalAction();
 if(!duel||ended||!target||target.gone||blocked>time||panel.open||next)return;
 next=target.type==='shop'?{op:'sell'}:target.type==='bin'?{op:'bin'}:{op:'pick',item:things.indexOf(target)}
};
$('action').onclick=action;
step=function(dt){
 if(!session)return normalStep(dt);
 if(!duel||ended)return;
 if(Date.now()>=deadline){clock=0;return}
 normalStep(dt);points=game.players[game.me][3];
 const lead=game.players.slice().sort((a,b)=>b[3]-a[3])[0];
 $('goal').textContent=modes[game.mode]+' · '+lead[0]+' '+lead[3];
}
render=function(){
 normalRender();if(!duel||!game)return;
 for(let [name,X,Z] of rivals){
 let dx=X-x,dz=Z-z,d=dx*sin(a)+dz*cos(a);if(d<.45||d>26)continue;
 let screen=W/2+F*(dx*cos(a)-dz*sin(a))/d,foot=horizon+1.38*F/d,h=Math.min(H*.8,F*1.65/d);
 g.save();g.translate(screen,foot);g.scale(h,h);g.lineCap='round';
 for(let sign of [-1,1]){line(g,sign*.066,-.43,sign*.098,-.04,'#292d29',.106);line(g,sign*.13,-.73,sign*.19,-.45,'#936139',.084)}
 oval(g,0,-.61,.156,.238,'#a96530');oval(g,0,-.87,.083,.101,'#b4815c');oval(g,0,-.936,.106,.064,'#494c31');g.restore();
 g.font='bold '+Math.max(14,W/65)+'px system-ui';g.textAlign='center';g.fillStyle='white';g.shadowColor='black';g.shadowBlur=6;g.fillText(name,screen,foot-h-10);g.shadowBlur=0
 }
}
