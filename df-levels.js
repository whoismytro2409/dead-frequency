/* VANTA-6 room plans. Coordinate metadata only; no game state or browser I/O. */
(function(root){
'use strict';
// Rectangles use playable-area fractions. x,y = left/top; floor paint is NOT cover.
const maps=[
 {motif:'inspection', title:'Коридор огляду',
  normal:[[.075,.23,.28,.095,'checkpoint'],[.645,.23,.28,.095,'checkpoint'],[.075,.60,.23,.085,'checkpoint'],[.695,.60,.23,.085,'checkpoint']],
  boss:[[.085,.37,.235,.12,'checkpoint'],[.68,.37,.235,.12,'checkpoint'],[.12,.64,.14,.08,'console'],[.74,.64,.14,.08,'console']],
  decor:[[.46,.07,.08,.86,'inspection'],[.03,.12,.31,.064,'stripe'],[.66,.12,.31,.064,'stripe']]},
 {motif:'turbines', title:'Турбінні ряди',
  normal:[[.16,.205,.15,.23,'turbine'],[.16,.59,.15,.20,'turbine'],[.63,.27,.16,.19,'turbine'],[.63,.58,.16,.20,'turbine']],
  boss:[[.13,.30,.19,.32,'turbine'],[.68,.30,.19,.32,'turbine']],
  decor:[[.08,.08,.07,.84,'service'],[.83,.10,.06,.80,'service'],[.35,.48,.27,.075,'grate'],[.35,.68,.27,.075,'grate']]},
 {motif:'wards', title:'Ізолятори',
  normal:[[.08,.21,.26,.12,'lab'],[.38,.40,.24,.085,'lab'],[.66,.21,.26,.12,'lab'],[.09,.68,.25,.085,'lab'],[.67,.68,.25,.085,'lab']],
  boss:[[.08,.22,.22,.12,'lab'],[.70,.22,.22,.12,'lab'],[.095,.60,.225,.11,'capsule'],[.68,.60,.225,.11,'capsule']],
  decor:[[.05,.12,.32,.26,'ward'],[.63,.12,.32,.26,'ward'],[.04,.53,.32,.29,'ward'],[.64,.53,.32,.29,'ward']]},
 {motif:'bunker', title:'Шлюзи сховища',
  normal:[[.07,.25,.47,.09,'bunker'],[.46,.51,.47,.09,'bunker'],[.07,.74,.29,.09,'bunker']],
  boss:[[.07,.28,.24,.10,'bunker'],[.69,.28,.24,.10,'bunker'],[.34,.60,.32,.08,'bunker'],[.085,.69,.14,.12,'console'],[.775,.69,.14,.12,'console']],
  decor:[[.055,.13,.89,.045,'stripe'],[.05,.85,.90,.035,'stripe'],[.49,.38,.37,.075,'service']]},
 {motif:'relay', title:'Естакада ретрансляторів',
  normal:[[.13,.24,.19,.085,'console'],[.39,.40,.22,.085,'console'],[.67,.57,.20,.085,'console'],[.13,.71,.19,.085,'console']],
  boss:[[.115,.38,.18,.12,'console'],[.705,.38,.18,.12,'console'],[.38,.58,.24,.085,'console']],
  decor:[[.06,.11,.86,.79,'circuit'],[.11,.19,.25,.18,'ward'],[.63,.52,.25,.20,'ward']]},
 {motif:'reactor', title:'Контур охолодження',
  normal:[[.28,.30,.44,.075,'reactor'],[.18,.45,.125,.15,'reactor'],[.695,.45,.125,.15,'reactor'],[.31,.68,.38,.075,'reactor']],
  boss:[[.245,.37,.135,.21,'reactor'],[.62,.37,.135,.21,'reactor'],[.31,.71,.38,.08,'reactor']],
  decor:[[.235,.245,.53,.49,'ring'],[.32,.34,.36,.31,'ring'],[.42,.41,.16,.17,'core']]},
 {motif:'fissures', title:'Розлом під фундаментом',
  normal:[[.065,.17,.27,.115,'rock'],[.22,.38,.22,.11,'rock'],[.63,.25,.30,.15,'rock'],[.69,.54,.235,.12,'rock'],[.065,.70,.30,.125,'rock'],[.57,.77,.21,.08,'rock']],
  boss:[[.075,.27,.22,.19,'rock'],[.70,.36,.225,.17,'rock'],[.33,.62,.29,.095,'rock']],
  decor:[[.13,.09,.62,.72,'fracture'],[.53,.32,.35,.48,'fracture'],[.06,.58,.31,.30,'grate']]},
 {motif:'broadcast', title:'Кільце передавача',
  normal:[[.355,.17,.29,.08,'monolith'],[.14,.37,.15,.19,'monolith'],[.71,.37,.15,.19,'monolith'],[.37,.62,.26,.085,'monolith'],[.11,.73,.16,.085,'console'],[.73,.73,.16,.085,'console']],
  boss:[[.075,.32,.21,.095,'console'],[.715,.32,.21,.095,'console'],[.42,.43,.16,.19,'monolith'],[.09,.69,.17,.085,'monolith'],[.74,.69,.17,.085,'monolith']],
  decor:[[.16,.16,.68,.68,'signal'],[.26,.23,.48,.54,'ring'],[.49,.07,.025,.86,'inspection']]}
];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function positionClear(x,y,walls,r,W,H){
 return x>=r+2&&x<=W-r-2&&y>=78+r&&y<=H-r-5&&walls.every(b=>{
  const dx=x-clamp(x,b.x,b.x+b.w),dy=y-clamp(y,b.y,b.y+b.h);
  return dx*dx+dy*dy>=r*r;
 });
}
function segmentClear(a,b,walls,r){
 return walls.every(o=>{
  const dx=Math.max(0,o.x-Math.max(a.x,b.x),Math.min(a.x,b.x)-o.x-o.w);
  const dy=Math.max(0,o.y-Math.max(a.y,b.y),Math.min(a.y,b.y)-o.y-o.h);
  return dx*dx+dy*dy>=r*r;
 });
}
function components(walls,r,W,H){
 const minX=r+2,maxX=W-r-2,minY=78+r,maxY=H-r-5;
 if(minX>maxX||minY>maxY)return [];
 const nx=Math.max(2,Math.ceil((maxX-minX)/10)+1),ny=Math.max(2,Math.ceil((maxY-minY)/10)+1);
 const points=Array.from({length:nx*ny},(_,i)=>({
  x:minX+(maxX-minX)*(i%nx)/(nx-1),y:minY+(maxY-minY)*Math.floor(i/nx)/(ny-1)}));
 const seen=new Uint8Array(points.length);
 const groups=[];
 for(let i=0;i<points.length;i++){
  if(seen[i])continue;
  seen[i]=1;
  if(!positionClear(points[i].x,points[i].y,walls,r,W,H))continue;
  const connected=[points[i]],queue=[i];
  for(let j=0;j<queue.length;j++){
   let k=queue[j],x=k%nx,y=Math.floor(k/nx);
   for(const t of [x>0?k-1:-1,x+1<nx?k+1:-1,y>0?k-nx:-1,y+1<ny?k+nx:-1]){
    if(t<0||seen[t])continue;
    if(!positionClear(points[t].x,points[t].y,walls,r,W,H)){seen[t]=1;continue}
    if(!segmentClear(points[k],points[t],walls,r))continue;
    seen[t]=1;connected.push(points[t]);queue.push(t);
   }
  }
  groups.push(connected);
 }
 return groups.sort((a,b)=>b.length-a.length);
}
function nearest(points,x,y){
 let selected=null,score=Infinity;
 for(const p of points){const v=(p.x-x)**2+(p.y-y)**2;if(v<score){score=v;selected=p}}
 return selected&&{x:selected.x,y:selected.y};
}
function inspect(walls,W,H,boss){
 const grouped=components(walls,boss?25:17,W,H);
 const all=grouped.reduce((a,g)=>a+g.length,0);
 return {connected:grouped[0]||[],share:all?grouped[0].length/all:0};
}
function get(sec,boss,W,H){
 const idx=clamp(Math.floor(Number(sec)||0),0,7),m=maps[idx];
 W=Math.max(120,Number(W)||350);H=Math.max(125,Number(H)||500);
 const y0=82, dh=H-y0;
 const box=(row)=>({x:Math.round(row[0]*W),y:Math.round(y0+row[1]*dh),w:Math.round(row[2]*W),h:Math.max(8,Math.round(row[3]*dh)),style:row[4]});
 const condensed=dh<190;
 let walls=(boss?m.boss:m.normal).map(box);
 if(condensed){walls=walls.filter(b=>b.y+b.h<H-42);walls.forEach(b=>{b.h=Math.min(20,b.h)});}
 let check=inspect(walls,W,H,boss);
 // Remove the cover responsible for breaking a route, not an arbitrary wall.
 // Only normally needed in the compact landscape arena / unusual split-screen sizes.
 while(walls.length&&check.share<.988) {
  let removed=0,best=-Infinity,res=null;
  for(let i=0;i<walls.length;i++){
   const c=inspect(walls.filter((_,j)=>i!==j),W,H,boss);
   const score=c.share*1000+c.connected.length*.005;
   if(score>best){best=score;removed=i;res=c}
  }
  walls.splice(removed,1);check=res;
 }
 const route=check.connected;
 const preferredPlayer=nearest(route,W*.50,y0+dh*.90);
 const player=preferredPlayer||{x:W*.50,y:clamp(H*.78,91,Math.max(91,H-18))};
 const enemySpawns=[];
 if(boss){
  const goal=nearest(route.filter(p=>Math.hypot(p.x-player.x,p.y-player.y)>=55),W*.50,y0+dh*.18)||nearest(route,W*.5,y0+dh*.16);
  if(goal)enemySpawns.push(goal);
 }else{
  // Spread enemies across the upstage half first; low rooms use lateral wings.
  const targets=[[.13,.10],[.85,.12],[.36,.10],[.64,.12],[.11,.33],[.88,.34],[.32,.32],[.66,.33],[.17,.51],[.82,.52],[.51,.30],[.47,.52],[.10,.69],[.89,.68]];
  const limit=Math.max(4+idx,8);
  for(const gap of [40,35,31,26,24,22]){
   if(enemySpawns.length>=limit)break;
   for(const [tx,ty] of targets){
    if(enemySpawns.length>=limit)break;
    const free=route.filter(p=>Math.hypot(p.x-player.x,p.y-player.y)>=Math.max(condensed?43:55,Math.min(95,dh*.33))&&enemySpawns.every(e=>Math.hypot(p.x-e.x,p.y-e.y)>=gap));
    const selected=nearest(free,W*tx,y0+dh*ty);
    if(selected)enemySpawns.push(selected);
   }
  }
 }
 const decor=m.decor.map(box);
 return {walls,player,enemySpawns,decor,motif:m.motif,title:m.title};
}
root.DF_LEVELS=Object.freeze({get});
})(typeof window!=='undefined'?window:globalThis);
