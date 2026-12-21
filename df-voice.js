/*
 * DEAD FREQUENCY: pre-rendered Ukrainian dialogue; no runtime speech service.
 * Three native-uk_UA Piper model speakers: Lada, Mykyta, Tetiana.
 * https://huggingface.co/rhasspy/piper-voices/tree/main/uk/uk_UA/ukrainian_tts/medium
 * The model card describes the training dataset as CC0.
 */
(()=>{
'use strict';
const cues=Object.freeze({"story0":[0.0,2.13959,"Диспетчерка","Комплекс мовчить. Відповідай."],"story1":[2.28458,3.27392,"Адам","Я вже тут був. Це повторюється."],"story2":[5.70349,2.94372,"Докторка Ворд","Сигнал живий. Він відповідає."],"story3":[8.7922,2.84621,"Полковник Кейд","Я вже намагався тебе врятувати."],"story4":[11.7834,1.84435,"Сигнал","Ми всі тут. У радіо."],"story5":[13.77274,1.96531,"Диспетчерка","Реактор живиться спогадами."],"story6":[15.88304,3.09347,"Сигнал","Ти спустився туди, де вже немає поверхів."],"story7":[19.1215,3.12236,"Сигнал","Ти лише спогад. Це не твоє тіло."],"enter":[22.38884,1.44794,"Адам","Я заходжу."],"low":[23.98177,2.15741,"Диспетчерка","Небезпека. Стан критичний."],"clear":[26.28417,2.92685,"Адам","Тут чисто. Рухаюся далі."],"boss":[29.35601,2.18812,"Диспетчерка","Увага. Велика аномалія."],"loss":[31.68912,2.15506,"Сигнал","Знову третя сімнадцять."],"win0":[33.98916,2.121,"Диспетчерка","Нарешті тиша. Вони вільні."],"win1":[36.25515,3.37311,"Адам","Тепер вони вільні. Залишаюся я."],"win2":[39.77324,1.59311,"Сигнал","Ми знайшли тебе."]});
const url=new URL('df-voice-uk.mp3',document.currentScript?.src||document.baseURI).href;
let enabled=true, context=null, download=null, decoded=null, current=null, pending=null, seq=0;
let lastTime=-Infinity;
const lastKey=Object.create(null);
const rankOf=key=>key.startsWith('win')?7:key==='loss'?7:key==='boss'?6:key.startsWith('story')?5:key==='low'?4:key==='clear'?3:1;
const cooldownOf=key=>key==='low'?16000:key==='enter'?4500:key==='clear'?3000:1200;
function caption(key){const cue=cues[key];return cue?cue[2]+': '+cue[3]:''}
function emit(text='',durationMs=0){
 try{window.dispatchEvent(new CustomEvent('dfvoicecaption',{detail:{text,durationMs}}))}catch(_){}
}
function load(){
 if(!download)download=fetch(url,{cache:'force-cache'}).then(r=>{
   if(!r.ok)throw Error('Voice resource unavailable');
   return r.arrayBuffer();
 }).catch(()=>{download=null;return null});
 return download;
}
function decode(){
 if(!context)return Promise.resolve(null);
 if(!decoded)decoded=load().then(b=>{
   if(!b)throw Error('Voice download incomplete');
   // Callback form also works in WebKit implementations without promise support.
   return new Promise((resolve,reject)=>context.decodeAudioData(b.slice(0),resolve,reject));
 }).catch(()=>{decoded=null;return null});
 return decoded;
}
function unlock(shared){
 if(!enabled)return false;
 try{
  if(!context){
   const WebAudio=window.AudioContext||window.webkitAudioContext;
   context=shared?.createBufferSource?shared:WebAudio?new WebAudio():null;
  }
  if(!context||context.state==='closed')return false;
  if(context.state==='suspended'||context.state==='interrupted'){const task=context.resume();if(task?.catch)task.catch(()=>{})}
  decode();return true;
 }catch(_){return false}
}
function stop(){
 seq++;pending=null;
 const old=current;current=null;
 if(old){try{old.source.stop()}catch(_){}}
 emit();
}
function setEnabled(value){enabled=Boolean(value);if(!enabled)stop();return enabled}
function play(key){
 const cue=cues[key];
 if(!cue||!enabled||!unlock())return false;
 const now=performance.now(),rank=rankOf(key);
 if(now-(lastKey[key]??-Infinity)<cooldownOf(key))return false;
 if(current||pending){
  if(rank<=Math.max(current?.rank??0,pending?.rank??0))return false;
  stop();
 }else if(rank<5&&now-lastTime<650)return false;
 const token=++seq;pending={rank};
 decode().then(buffer=>{
  if(token!==seq)return;
  pending=null;if(!enabled||!buffer||context.state!=='running')return;
  let source=null, amp=null;
  try{
   const [offset,length]=cue, duration=Math.min(length,buffer.duration-offset);
   if(!(duration>0))return;
   source=context.createBufferSource();amp=context.createGain();
   source.buffer=buffer;source.connect(amp);amp.connect(context.destination);
   amp.gain.value=.69;
   current={source,rank};
   source.onended=()=>{
    if(current?.source===source){current=null;emit()}
    try{source.disconnect();amp.disconnect()}catch(_){}
   };
   source.start(0,offset,duration);
   lastKey[key]=lastTime=performance.now();emit(caption(key),duration*1000);
  }catch(_){if(current?.source===source)current=null;try{source?.disconnect();amp?.disconnect()}catch(__){}}
 });
 return true;
}
window.DF_VOICE=Object.freeze({play,unlock,setEnabled,stop,caption});
load();
})();
