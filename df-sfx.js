/* DEAD FREQUENCY — original abstract game sound design, no sampled weapons or network calls. */
(()=>{
'use strict';
const weight={shot:2,dash:3,ability:4,alert:3,attack:2,death:1,enter:2,toggle:2,pickup:2,frequency:3,reload:2,dry:1,swap:1,damage:4,clear:3};
const cooldown={shot:.034,dash:.10,ability:.16,alert:.14,attack:.085,death:.070,enter:.10,toggle:.08,pickup:.09,frequency:.12,reload:.11,dry:.22,swap:.11,damage:.09,clear:.2};
// [oscillator, pitch start in Hz, pitch end, offset, seconds, relative level]
const S=(a,b,at,t,g=.82)=>['sine',a,b,at,t,g];
const T=(a,b,at,t,g=.85)=>['triangle',a,b,at,t,g];
const Q=(a,b,at,t,g=.40)=>['square',a,b,at,t,g];
const Z=(a,b,at,t,g=.46)=>['sawtooth',a,b,at,t,g];
// [filter type, center frequency, Q, offset, seconds, relative level]
const N=(hz,at,t,g=.50,q=.50)=>['bandpass',hz,q,at,t,g];
const theme=(tones,texture=[],level=1)=>({tones,texture,level});
const weapons=[
 theme([T(390,150,0,.09),S(175,92,.025,.075,.33)],[N(1950,0,.034,.45)]),                              // Ward: rounded double transient
 theme([Q(695,456,0,.034,.38),T(500,335,.009,.04,.31)],[N(3400,0,.022,.48)],.83),                   // Viper: small glass tic
 theme([T(226,100,0,.13,.84),S(138,58,.026,.12,.68)],[N(720,0,.115,.55)]),                        // Hammer: diffuse low thud
 theme([T(340,150,0,.066),T(226,115,.07,.09,.57)],[N(1410,0,.033,.37),N(630,.068,.035,.31)]),        // Bishop: two-part knocking motif
 theme([S(710,250,0,.24,.81),S(1005,505,.022,.155,.36),T(390,228,.05,.16,.27)]),                    // Resonator: rounded falling chord
 theme([Z(263,62,0,.19,.60),S(97,42,.025,.25,.49)],[N(380,.035,.17,.59,.75)]),                     // Blackout: low synth collapse
 theme([Q(410,285,0,.048,.30),T(320,169,.018,.09,.47)],[N(2350,0,.046,.65)],.86),                   // Marshal: broad dry flutter
 theme([T(212,73,0,.22,.82),T(176,67,.033,.20,.49),S(65,34,.070,.22,.39)],[N(330,0,.16,.44)]),       // Undertaker: longer rolling low chord
 theme([S(2450,870,0,.068,.52),T(1100,408,.017,.12,.60)],[N(4050,0,.018,.32,1.4)]),                // Needle: whistle over pluck
 theme([T(128,52,0,.28,.83),T(513,240,0,.075,.62),S(336,116,.152,.20,.38)],[N(560,0,.11,.47)]),      // Last Word: punch plus late tail
 theme([T(820,420,0,.09,.57),S(1120,705,.015,.065,.37)],[N(1670,0,.05,.40)]),                       // Kestrel: higher airy chirp
 theme([Z(142,510,0,.13,.45),S(701,110,.055,.22,.53),Q(372,102,.10,.115,.26)],[N(530,.075,.19,.36,2.3)])  // Frequency: rising/falling static
];
const heroes=[
 {dash:theme([T(218,117,0,.17)],[N(815,0,.14,.48)]),ability:theme([T(454,525,0,.19),T(660,815,.105,.21),S(855,1046,.24,.22,.69)])},
 {dash:theme([S(760,345,0,.18),S(1235,600,.039,.13,.39)],[N(1440,.018,.12,.26)]),ability:theme([S(960,240,0,.38),S(520,765,.115,.25,.56),T(1070,320,.26,.22,.51)])},
 {dash:theme([T(138,70,0,.11),T(213,167,.08,.16,.59)],[N(523,0,.15,.52)]),ability:theme([T(243,155,0,.14),T(294,328,.132,.19),T(466,640,.25,.26)],[N(1880,.18,.05,.25)])},
 {dash:theme([S(235,418,0,.18),T(435,528,.063,.10,.61)]),ability:theme([S(440,443,0,.58),S(553,557,.04,.52,.70),S(659,669,.09,.48,.54),T(882,899,.21,.30,.35)])},
 {dash:theme([Q(470,90,0,.16,.42),S(166,85,.045,.16,.59)],[N(945,.020,.122,.30,1.7)]),ability:theme([Z(160,73,0,.37,.65),T(121,405,.11,.29,.65),S(485,1155,.22,.24,.42)],[N(690,0,.23,.52,1.1)])},
 {dash:theme([Z(312,540,0,.09,.44),T(440,140,.037,.16,.52)],[N(1025,.024,.08,.33)]),ability:theme([Z(140,920,0,.25,.52),Q(875,180,.14,.26,.44),S(650,283,.215,.31,.43)],[N(3100,.14,.16,.56,.85)])}
];
const enemies=[
 {alert:theme([T(183,214,0,.24,.68)],[N(656,0,.15,.35)]),attack:theme([T(210,90,0,.16)],[N(405,0,.10,.43)]),death:theme([S(200,56,0,.18)],[N(550,0,.16,.38)])},
 {alert:theme([T(620,840,0,.105),T(775,1060,.115,.13,.57)]),attack:theme([Z(700,200,0,.19,.62)],[N(1320,.02,.09,.35)]),death:theme([T(615,255,0,.12),T(302,98,.11,.15,.51)])},
 {alert:theme([T(102,107,0,.30),S(178,122,.10,.26,.48)]),attack:theme([T(127,48,0,.24),S(95,43,.036,.18,.51)],[N(375,0,.17,.51)]),death:theme([T(126,49,0,.24),S(74,34,.10,.22,.42)],[N(265,0,.20,.54)])},
 {alert:theme([Q(850,829,0,.1,.44),Q(1040,1020,.11,.12,.48)]),attack:theme([Q(1260,560,0,.104,.50),T(822,382,.04,.18,.60)]),death:theme([Q(620,420,0,.11,.47),Q(420,150,.09,.21,.42),S(150,70,.21,.13,.33)])},
 {alert:theme([Z(95,158,0,.44,.47),T(188,342,.08,.33,.55),S(540,700,.22,.22,.47)]),attack:theme([Z(176,72,0,.22,.57),T(366,88,.026,.31,.68)],[N(665,0,.24,.62)],.94),death:theme([T(294,80,0,.45),S(140,44,.09,.44,.66),S(70,39,.38,.27,.46)],[N(440,.02,.37,.47)])}
];
const ui={
 enter:theme([T(157,233,0,.23),S(315,404,.18,.19,.38)]),toggle:theme([S(460,678,0,.115,.73)]),
 pickup:theme([S(490,580,0,.11),S(658,821,.09,.16,.73)]),frequency:theme([S(558,250,0,.2),Q(820,550,.085,.19,.32)],[N(1480,0,.12,.36)]),
 reload:theme([T(425,221,0,.055,.58),T(655,422,.12,.067,.49),T(210,177,.23,.075,.61)],[N(1260,.076,.065,.3)]),
 dry:theme([T(173,146,0,.048,.42)],[N(1780,0,.026,.38)]),swap:theme([T(745,348,0,.082,.51),S(385,314,.068,.09,.44)]),
 damage:theme([T(164,76,0,.14),S(96,58,.027,.18,.55)],[N(620,0,.11,.50)]),
 clear:theme([S(460,554,0,.14),S(594,704,.125,.15),S(721,881,.251,.22,.64)])
};
let enabled=true, ctx=null, bus=null, noise=null, active=new Set(), last=Object.create(null);
function unlock(shared){
 if(!enabled)return ctx;
 try{
  if(!ctx||ctx.state==='closed'){
   const Audio=window.AudioContext||window.webkitAudioContext;ctx=shared?.createOscillator&&shared.state!=='closed'?shared:Audio?new Audio():null;
   if(!ctx)return null;
   active.forEach(x=>discard(x));last=Object.create(null);noise=null;bus=ctx.createGain();bus.gain.value=.58;
   if(ctx.createDynamicsCompressor){
    const c=ctx.createDynamicsCompressor();c.threshold.value=-17;c.knee.value=11;c.ratio.value=9;c.attack.value=.002;c.release.value=.12;bus.connect(c);c.connect(ctx.destination);
   }else bus.connect(ctx.destination);
  }
  if(ctx.state==='suspended'||ctx.state==='interrupted'){const resumed=ctx.resume();if(resumed?.catch)resumed.catch(()=>{})}
  return ctx;
 }catch(_){return null}
}
function discard(sound){
 if(!active.has(sound))return;
 active.delete(sound);
 for(const node of sound.sources){try{node.onended=null;node.stop();node.disconnect()}catch(_){}}
 for(const node of sound.rest){try{node.disconnect()}catch(_){}}
 try{sound.gain.disconnect()}catch(_){}
}
function setEnabled(flag){
 enabled=Boolean(flag);
 if(!enabled)active.forEach(s=>discard(s));
 return enabled;
}
function buffer(){
 if(noise)return noise;
 noise=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*.76),ctx.sampleRate);
 const data=noise.getChannelData(0);
 // Deterministic custom texture; modest color and narrow spectral peaks.
 let seed=8157,y=0;
 for(let i=0;i<data.length;i++){seed=(1664525*seed+1013904223)>>>0;const n=(seed/4294967296)*2-1;y=y*.72+n*.28;data[i]=.52*n+.48*y;}
 return noise;
}
function layer(s,t,a,params,isNoise,vel){
 const [kind,x,y,offset,len,str]=params, when=t+offset, finish=when+len;
 const amp=ctx.createGain(), top=Math.min(.16,Math.max(.001,str*vel));
 amp.gain.setValueAtTime(.0001,when);
 amp.gain.exponentialRampToValueAtTime(top,when+Math.min(len*.28,isNoise?.006:.011));
 amp.gain.exponentialRampToValueAtTime(Math.max(.00013,top*.31),when+len*.56);
 amp.gain.exponentialRampToValueAtTime(.0001,finish);
 amp.connect(a);s.rest.push(amp);
 let n;
 if(isNoise){
  n=ctx.createBufferSource();n.buffer=buffer();
  const f=ctx.createBiquadFilter();f.type=kind;f.frequency.value=x;f.Q.value=y;n.connect(f);f.connect(amp);s.rest.push(f);
 }else{
  n=ctx.createOscillator();n.type=kind;
  n.frequency.setValueAtTime(x,when);n.frequency.exponentialRampToValueAtTime(y,finish);n.connect(amp);
 }
 s.sources.push(n);
 if(isNoise)n.start(when,(s.seed*.119)%.09);else n.start(when);
 n.stop(finish+.003);
}
let serial=0;
function play(kind,id,event,shared){
 if(!enabled)return false;
 const k=kind==='ui'?(typeof event==='string'?event:id):event||({hero:'ability',enemy:'attack',weapon:'shot'}[kind]);
 let recipe;
 if(kind==='hero')recipe=heroes[id]?.[k];
 else if(kind==='enemy')recipe=enemies[id]?.[k];
 else if(kind==='weapon'&&k==='shot')recipe=weapons[id];
 else if(kind==='ui')recipe=ui[k];
 if(!recipe||!unlock(shared)||ctx.state!=='running')return false;
 const key=kind+':'+id+':'+k,t=ctx.currentTime+.002,priority=weight[k]||1;
 if(t-(last[key]??-Infinity)<(cooldown[k]||.05))return false;
 if(active.size>=10){
  const weakest=[...active].sort((a,b)=>a.priority-b.priority||a.seed-b.seed)[0];
  if(weakest.priority>priority||weakest.priority===priority&&priority<=1)return false;
  discard(weakest);
 }
 const gain=ctx.createGain(),s={gain,sources:[],rest:[],priority,seed:++serial}, v=recipe.level*(kind==='weapon'?.115:kind==='enemy'?.083:kind==='hero'?.123:.084);
 gain.gain.value=1;gain.connect(bus);active.add(s);
 try{
  recipe.tones.forEach(p=>layer(s,t,gain,p,false,v));
  recipe.texture.forEach(p=>layer(s,t,gain,p,true,v));
  let remaining=s.sources.length;
  for(const n of s.sources)n.onended=()=>{if(--remaining===0)discard(s)};
  if(!remaining){discard(s);return false}
  last[key]=t;return true;
 }catch(_){discard(s);return false}
}
window.DF_SFX=Object.freeze({unlock,play,setEnabled,stop(){active.forEach(s=>discard(s))}});
})();
