/* Original vector cutscenes for DEAD FREQUENCY. All artwork and captions are local. */
(()=>{
'use strict';
const corridor='<path fill="#0b151d" d="M0 0H640V350H0z"/><path fill="#142731" d="M0 0L221 99H418L640 0V350L414 230H227L0 350z"/><path fill="#0c1824" d="M0 350L226 230H414L640 350z"/><path stroke="#3b6575" stroke-width="2" fill="none" d="M0 0L221 99V229L0 350M640 0L418 99V229L640 350M0 299L225 218M640 297L416 216M94 43V300M165 74V257M550 43V300M478 75V259"/><path fill="#18313c" d="M242 113h154v118H242z"/><path fill="#0b171c" d="M262 125h115v106H262z"/><path fill="#245061" d="M317 126h4v106h-4zm-27 43h16v2h-16zm42 0h16v2h-16z"/><path fill="#79b5b2" opacity=".65" d="M231 83h183v5H231zM86 26l69 29v7L86 34zM551 27l-69 29v7l69-28z"/><path fill="#17242c" d="M46 239h125l-17 74H19z"/><path fill="#38505a" d="M49 233h121v8H49z"/><path fill="#213840" d="M567 103h43v100h-43z"/><text x="567" y="123" fill="#73adb1" font-family="monospace" font-size="10">VANTA</text><path fill="#17313f" d="M0 349h640v1H0z"/><g class="dfs-beacon"><circle fill="#e15d59" cx="320" cy="102" r="7"/><circle fill="#ff6d61" opacity=".16" cx="320" cy="103" r="35"/></g>';
const radio='<path fill="#101d24" d="M180 208l157-23 126 43-20 38-240 12z"/><path fill="#22343d" d="M175 201l137-21 120 24-18 46-207 22z"/><path fill="#345463" d="M175 201l135-24 122 25-147 17z"/><path fill="#111c23" d="M237 203l86-13 69 15-92 11z"/><path stroke="#97e6ca" stroke-width="1.3" fill="none" class="dfs-pulse" d="M259 204l17-2 8-6 14 11 9-7 12 4 28-4"/><path stroke="#647a82" stroke-width="5" d="M400 200l46-99"/><path stroke="#608794" opacity=".45" stroke-width="2" d="M240 236l135-15m-131 21 129-14m-121 21 117-13"/><circle fill="#b7e2d6" cx="396" cy="229" r="7"/>';
const towers='<path fill="#07131b" d="M0 0h640v350H0z"/><path fill="#122735" d="M0 63h640v221H0z"/><path fill="#0b1721" d="M0 350l161-87h319l160 87z"/><path fill="#223d4b" d="M0 86l136 33v91L0 278zm640 0l-136 33v91l136 68z"/><path stroke="#426477" fill="none" d="M0 278l136-68h368l136 68M0 86l136 33h368l136-33M45 97v160m43-150v132m507-141v160m-43-150v131m-418 19L72 350m174-92-20 92m280-92 62 92m-174-92 20 92"/><path stroke="#7c8396" stroke-width="3" d="M153 108h334"/><path fill="#142933" d="M111 103h58v148h-58zm360 0h58v148h-58z"/><path stroke="#8fa1a9" opacity=".4" stroke-dasharray="4 7" d="M119 122h38m322 0h38m-398 18h38m322 0h38m-398 18h38m322 0h38m-398 18h38m322 0h38m-398 18h38m322 0h38m-398 18h38m322 0h38"/>';
const aperture='<circle fill="#152e41" cx="320" cy="171" r="99"/><circle fill="#081725" stroke="#4a8292" stroke-width="3" cx="320" cy="171" r="86"/><circle fill="none" stroke="#66b9b6" opacity=".45" stroke-width="2" stroke-dasharray="7 7" cx="320" cy="171" r="76"/><g class="dfs-pulse"><circle fill="none" stroke="#7ee1c8" stroke-width="3" opacity=".35" cx="320" cy="171" r="56"/><path fill="#5fb5a9" opacity=".25" d="M297 89h46l23 82-24 74h-44l-24-74z"/><path stroke="#91e3bd" stroke-width="2" fill="none" d="M232 170h35l19-31 14 62 15-41 20 19 18-33 13 24h44"/></g>';
const receiver='<rect x="181" y="85" width="278" height="183" rx="3" fill="#0c161d" stroke="#42636e" stroke-width="3"/><rect x="204" y="107" width="232" height="112" rx="2" fill="#071619" stroke="#275857"/><path fill="#18364a" d="M188 235h264v24H188z"/><path stroke="#648793" stroke-width="2" d="M213 247h80m58 0h60"/><path fill="#7bdc9f" d="M414 239h15v3h-15z"/>';
const apartment='<path fill="#13232d" d="M0 0h640v350H0z"/><path fill="#212f35" d="M0 243h640v107H0z"/><path fill="#2b3c43" d="M94 39h452v210H94z"/><path fill="#d82931" d="M100 68h2v157h-2z"/><path fill="#274d59" d="M118 52h404v182H118z"/><path fill="#39455a" d="M123 65h393v74H123z"/><path fill="#d19178" opacity=".58" d="M123 122h393v44H123z"/><path fill="#1b3344" d="M123 166h393v59H123z"/><path fill="#27445b" d="M123 200l49-42 46 17 49-49 42 32 58-34 46 44 48-30 55 46v42H123z"/><path stroke="#314d52" stroke-width="8" d="M320 51v186m-204-91h408"/><path stroke="#59645e" stroke-width="6" d="M0 242h640"/><path fill="#17303a" d="M165 286h323l31 22v42H129v-42z"/>';
const glyph=(s,y=161,size=28)=>'<text x="320" y="'+y+'" fill="var(--dfs-ink,#a7ebdc)" text-anchor="middle" font-family="monospace" font-size="'+size+'" letter-spacing="3">'+s+'</text>';
const wave=(c='#a7efd0')=>'<path class="dfs-wave" stroke="'+c+'" stroke-width="2" stroke-linecap="round" d="M207 172h24l8-12 8 31 12-49 8 54 10-24 23 8 12-30 8 45 8-36 8 18 12-2 8-20 8 31 10-20 8 6h51" fill="none"/>';
const faces='<g class="dfs-rise" fill="#6c9f9d" opacity=".4"><path d="M215 184c0-21 15-39 37-39s35 17 35 39v25h-72zM292 176c0-25 15-44 31-44 19 0 34 19 34 44v36h-65zM363 187c0-24 15-40 35-40s34 17 34 40v24h-69z"/></g>';
const backlit='<path class="dfs-rise" d="M302 164c0-12 8-24 20-24 11 0 19 11 19 24l-7 13 7 12 14 33h-69l15-33 7-12z" fill="#0a141a" stroke="#d48a7d" stroke-width="2"/>';
const packet='<g class="dfs-pulse" fill="#c8d4c5"><path d="M230 112h103l15 15v78H230z"/><path d="M299 133h96l15 15v61H299z" fill="#97adac"/><path stroke="#4a6c70" stroke-width="2" d="M246 139h67m-67 13h75m-75 13h40m30 0h70m-70 13h55"/></g>';
const scenes={
 intro:{title:'Пролог · 03:17',tone:'teal',beats:[
  [1600,corridor,'17 листопада 1999 року. VANTA-6 не відповідає.'],
  [1800,corridor+radio,'Ти прокидаєшся біля аварійного радіоприймача.'],
  [1900,corridor+radio+glyph('03:17',85,23),'У радіо лунає твій голос: «Цього разу не йди за мною».']]},
 signal:{title:'Центр передачі',tone:'teal',beats:[
  [1650,towers+aperture,'За склом мерехтить сигнал.'],
  [1850,towers+aperture+faces,'1 846 голосів просять про допомогу.'],
  [1800,towers+receiver+glyph('1 846',157,27)+wave(),'Усі вони досі тут. Тільки тіл уже немає.']]},
 core:{title:'Джерело сигналу',tone:'ember',beats:[
  [1800,towers+aperture,'Передавач відкривається.'],
  [1850,towers+aperture+backlit,'«Ти ніколи не був рятувальником».'],
  [1750,towers+receiver+glyph('0.0 MHz',148,23)+wave('#f3a48b'),'«Ти лише спогад». Попереду останній бій.']]},
 win0:{title:'Фінал · Тиша',tone:'dawn',beats:[
  [1600,towers+receiver+glyph('03:17:59',159,30)+wave(),'Ти вимикаєш передавач.'],
  [1850,towers+receiver+glyph('03:18:00',170,29),'Секундна стрілка нарешті йде далі.'],
  [1700,apartment,'Нарешті, тиша.']]},
 win1:{title:'Фінал · Заміна',tone:'dawn',beats:[
  [1750,towers+aperture+backlit,'Ти займаєш місце сутності.'],
  [1800,apartment,'1 846 людей повертаються до своїх родин.'],
  [1750,towers+receiver+wave(),'У радіоефірі лишається тільки твій голос.']]},
 win2:{title:'Фінал · Остання передача',tone:'ember',beats:[
  [1700,towers+receiver+packet,'Документи передано. Світ дізнається правду.'],
  [1700,apartment,'Минає дев’ять днів.'],
  [1850,towers+receiver+glyph('0.0 MHz',149,27)+wave('#f3a48b'),'Радіо оживає: «Ми знайшли тебе».']]}
};
let current=null;
function stop(){
 const state=current;current=null;
 if(!state)return;
 if(state.timer!==null)clearTimeout(state.timer);
 document.removeEventListener('keydown',state.key,true);
 if(state.node.parentNode)state.node.parentNode.removeChild(state.node);
 if(state.focus?.isConnected){try{state.focus.focus({preventScroll:true})}catch(_){}}
}
function active(){return Boolean(current)}
function play(id,opts={}){
 const scene=scenes[id];
 if(!scene||!document.body||active())return false;
 const reduce=Boolean(opts.reduceMotion)||Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
 const node=document.createElement('div');node.id='dfscene-view';node.className='dfs-overlay'+(reduce?' dfs-reduced':'');
 node.setAttribute('role','dialog');node.setAttribute('aria-modal','true');node.setAttribute('aria-labelledby','dfs-title');node.dataset.tone=scene.tone;
 node.innerHTML='<section class="dfs-shell"><header class="dfs-head"><div><span class="dfs-tag">VANTA-6 / КІНОСЦЕНА</span><h2 id="dfs-title"></h2></div><button type="button" class="dfs-skip">Пропустити <span aria-hidden="true">↗</span></button></header><figure class="dfs-art"></figure><footer class="dfs-footer"><p class="dfs-caption" aria-live="polite" aria-atomic="true"></p><div class="dfs-steps" aria-hidden="true"></div></footer></section>';
 const title=node.querySelector('#dfs-title'),skip=node.querySelector('.dfs-skip'),art=node.querySelector('.dfs-art'),caption=node.querySelector('.dfs-caption'),steps=node.querySelector('.dfs-steps');
 title.textContent=scene.title;
 const state={node,timer:null,focus:document.activeElement,finished:false,index:0,key:null};
 const finish=(skipped=false)=>{
  if(current!==state||state.finished)return;
  state.finished=true;stop();
  if(typeof opts.onDone==='function')opts.onDone({skipped,id});
 };
 function paint(){
  if(current!==state)return;
  if(state.index>=scene.beats.length){finish();return}
  const [duration,svg,sub]=scene.beats[state.index];
  art.innerHTML='<svg viewBox="0 0 640 350" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false"><g class="dfs-frame">'+svg+'</g></svg>';
  caption.textContent=sub;
  steps.innerHTML=scene.beats.map((_,i)=>'<span class="'+(i<state.index?'dfs-done':i===state.index?'dfs-now':'')+'"></span>').join('');
  state.index++;state.timer=setTimeout(paint,duration);
 }
 state.key=e=>{
  if(e.key==='Escape'||e.key==='Enter'){e.preventDefault();e.stopImmediatePropagation();finish(true);return}
  if(e.key==='Tab'){e.preventDefault();e.stopImmediatePropagation();skip.focus()}
 };
 skip.addEventListener('click',()=>finish(true));current=state;
 document.addEventListener('keydown',state.key,true);document.body.appendChild(node);
 paint();try{skip.focus({preventScroll:true})}catch(_){}
 return true;
}
window.DF_SCENES=Object.freeze({play,active,stop});
})();
