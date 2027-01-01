// Подбор тренировок: цель, дни, время, место, уровень, ограничения и выбранные мышцы → недельный план.
import {M} from './muscles.js';
import {EXERCISES,X} from './exercises.js';

export const GOALS = {
  mass:{name:'Рост мышц',short:'масса',sets:3,reps:[6,12],iso:[10,15],rest:120,restIso:75,load:'67–80% от максимума',week:'10–20',tempo:'опускание 2–3 секунды',
    why:'Около 10 и больше подходов на группу в неделю, каждый подход почти до отказа.'},
  strength:{name:'Сила',short:'сила',sets:4,reps:[3,6],iso:[6,10],rest:180,restIso:90,load:'80–90% от максимума',week:'6–12',tempo:'подъём как можно быстрее, опускание под контролем',
    why:'Тяжёлый вес, мало повторений, длинный отдых и частая практика базовых движений.'},
  endurance:{name:'Выносливость',short:'выносливость',sets:3,reps:[15,25],iso:[15,25],rest:45,restIso:40,load:'40–60% от максимума',week:'6–12',tempo:'ровный темп без пауз',
    why:'Лёгкий вес, много повторений, короткий отдых.'},
  fatloss:{name:'Снижение жира',short:'сушка',sets:3,reps:[8,12],iso:[12,15],rest:90,restIso:60,load:'65–80% от максимума',week:'8–14',tempo:'опускание 2–3 секунды',
    why:'Силовые сохраняют мышцы, жир уходит за счёт дефицита калорий в питании.'}
};
export const PLACES = {gym:'Тренажёрный зал',home:'Дом: гантели, скамья, резинка',street:'Турник, брусья, резинка'};
const ALLOW = {gym:['bb','db','m','c','sm','bar','bw','o'],home:['db','bw','band','o'],street:['bar','bw','band']};
export const LIMITS = {b:'Поясница',k:'Колени',s:'Плечи',w:'Локти и кисти',n:'Шея'};
export const LEVELS = {1:'Новичок, до 6 месяцев',2:'Средний, 6 месяцев – 2 года',3:'Опытный, больше 2 лет'};

const FULL=[['squat','hpress','hrow','ham','side','abs','bi','calf','tri'],['hinge','vpull','ohp','lunge','fly','tri','core','bi','calf'],['squat','incline','hrow','glute','rear','abs','tri','bi','calf']];
const UP=[['hpress','hrow','vpull','ohp','tri','bi','side','rear'],['incline','vpull','hrow','side','bi','tri','fly','cuff']];
const LOW=[['squat','ham','lunge','abs','calf','quad','add'],['hinge','squat','ham','core','calf','quad','glute','abd']];
const PUSH=[['hpress','ohp','incline','side','tri','fly','tri'],['incline','hpress','side','ohp','tri','fly','tri']];
const PULL=[['vpull','hrow','rear','bi','trap','bi','fore'],['hrow','vpull','rear','bi','cuff','bi','lowb']];
export function template(days){
  const d=(name,slots)=>({name,slots:[...slots]});
  return {
    1:[d('Всё тело',FULL[0])],
    2:[d('Всё тело А',FULL[0]),d('Всё тело Б',FULL[1])],
    3:[d('Всё тело А',FULL[0]),d('Всё тело Б',FULL[1]),d('Всё тело В',FULL[2])],
    4:[d('Верх А',UP[0]),d('Низ А',LOW[0]),d('Верх Б',UP[1]),d('Низ Б',LOW[1])],
    5:[d('Верх',UP[0]),d('Низ А',LOW[0]),d('Жимы',PUSH[1]),d('Тяги',PULL[1]),d('Низ Б',LOW[1])],
    6:[d('Жимы А',PUSH[0]),d('Тяги А',PULL[0]),d('Ноги А',LOW[0]),d('Жимы Б',PUSH[1]),d('Тяги Б',PULL[1]),d('Ноги Б',LOW[1])]
  }[days];
}
export const WEEKDAYS={1:['Ср'],2:['Пн','Чт'],3:['Пн','Ср','Пт'],4:['Пн','Вт','Чт','Пт'],5:['Пн','Вт','Ср','Пт','Сб'],6:['Пн','Вт','Ср','Чт','Пт','Сб']};

// Предпочтительный порядок внутри типа движения для каждой цели
const STRENGTH_FIRST=new Set(['squat','bb_bench','deadlift','ohp_bb','bb_row','pullup','front_squat','bb_incline','close_bench','rdl','hipthrust']);
export function allowed(e,p){
  return ALLOW[p.place].includes(e.eq) && !e.flags.some(f=>p.limits.includes(f)) && e.lvl<=Math.max(p.level,1)+(p.level===1?0:0);
}
export function exFor(mid){                       // все упражнения мышцы, лучшие первыми
  const m=M[mid],l=m.ex.map(i=>X[i]);
  for(const e of EXERCISES)if(e.p.includes(mid)&&!l.includes(e))l.push(e);
  return l;
}
function score(e,p,used,focus){
  let s=0;
  if(p.goal==='strength'&&STRENGTH_FIRST.has(e.id))s+=6;
  if(e.eq==='bw'&&p.place!=='street')s-=3;       // при наличии весов свой вес слабее по прогрессии
  if(e.eq==='band'&&p.place==='home')s-=1;
  if(p.level===1&&(e.eq==='m'||e.eq==='c'||e.eq==='db'))s+=2;
  s+=e.p.filter(m=>focus.includes(m)).length*3;
  s-=(used[e.id]||0)*8;
  return s;
}
function pick(slot,p,used,focus,inDay){
  const c=EXERCISES.filter(e=>e.slot===slot&&!inDay.has(e.id)&&allowed(e,p));
  if(!c.length)return null;
  return c.map((e,i)=>[score(e,p,used,focus)-i*.3,e]).sort((a,b)=>b[0]-a[0])[0][1];
}
export function dose(e,p,focused){
  const g=GOALS[p.goal],heavy=e.compound;
  let sets=g.sets+(p.level===3?1:0)-(p.level===1&&g.sets>3?1:0);
  if(!heavy)sets=Math.min(sets,3); if(focused)sets++;
  let [a,b]=heavy?g.reps:g.iso;
  if(['calf','tib','abs','obl','core','fore','cuff','neck','foot','hand'].includes(e.slot)&&!e.hold){a=Math.max(a,12);b=Math.max(b,20)}
  if(e.slot==='cuff'||e.slot==='neck'||e.slot==='foot')sets=Math.min(sets,3);
  const unit=e.hold?'сек':'повт.';
  if(e.hold){[a,b]=e.slot==='neck'?[10,10]:e.slot==='breath'?[60,120]:p.goal==='endurance'?[45,75]:[20,45]}
  return {ex:e.id,sets,reps:[a,b],unit,rest:heavy?g.rest:g.restIso,focus:!!focused};
}
export const minutes=it=>it.sets*((it.unit==='сек'?it.reps[1]:it.reps[1]*3.2)+it.rest)/60+1;
export const dayMinutes=d=>Math.round(d.items.reduce((s,i)=>s+minutes(i),0)+7);

export function makePlan(p){
  const focus=p.focus.filter(m=>M[m]),used={};
  const noEx=focus.filter(m=>!exFor(m).length);
  let days;
  if(p.mode==='only'&&focus.length){
    // Только выбранные мышцы: каждая получает 2–3 тренировки в неделю
    const n=p.days;days=Array.from({length:n},(_,i)=>({name:'Тренировка '+(i+1),slots:[],items:[]}));
    const freq=Math.min(n,p.goal==='strength'||p.goal==='endurance'?3:2);
    const byNeed=[...focus].filter(m=>exFor(m).some(e=>allowed(e,p)));
    byNeed.forEach((m,mi)=>{
      for(let k=0;k<freq;k++){
        const d=days[(mi+k*Math.max(1,Math.floor(n/freq)))%n];
        // мышца уже загружена как основная другим упражнением дня
        if(d.items.filter(i=>X[i.ex].p.includes(m)).length>=(focus.length<=3?2:1))continue;
        for(let r=0;r<(focus.length<=3?2:1);r++){
          const c=exFor(m).filter(e=>allowed(e,p)&&!d.items.some(i=>i.ex===e.id));
          if(!c.length)break;
          const e=c.map((e,i)=>[(e.p.includes(m)?6:0)+score(e,p,used,focus)-i*.6,e]).sort((a,b)=>b[0]-a[0])[0][1];
          used[e.id]=(used[e.id]||0)+1;d.items.push(dose(e,p,false));
        }
      }
    });
    days=days.filter(d=>d.items.length);
  }else{
    days=template(p.days).map(t=>{
      const inDay=new Set(),items=[];
      for(const s of t.slots){const e=pick(s,p,used,focus,inDay);if(!e)continue;inDay.add(e.id);used[e.id]=(used[e.id]||0)+1;items.push({...dose(e,p,e.p.some(m=>focus.includes(m))),pr:items.length})}
      return {name:t.name,items};
    });
    // каждая выбранная мышца должна быть основной минимум дважды в неделю
    for(const m of focus){
      const need=Math.min(2,days.length);
      const have=()=>days.filter(d=>d.items.some(i=>X[i.ex].p.includes(m))).length;
      const order=days.map((d,i)=>i).sort((a,b)=>affinity(days[b],m)-affinity(days[a],m));
      for(const i of order){
        if(have()>=need)break;const d=days[i];
        if(d.items.some(x=>X[x.ex].p.includes(m)))continue;
        const c=exFor(m).filter(e=>allowed(e,p)&&!d.items.some(x=>x.ex===e.id));
        if(!c.length)break;
        const e=c.map((e,i)=>[(e.p.includes(m)?6:0)+score(e,p,used,focus)-i*.6,e]).sort((a,b)=>b[0]-a[0])[0][1];
        used[e.id]=(used[e.id]||0)+1;d.items.push(dose(e,p,true));
      }
    }
  }
  for(const d of days){
    // порядок: база раньше изоляции, акцент раньше остального, пресс и мелочь в конце
    const rank=i=>{const e=X[i.ex];return (e.compound?0:10)+(i.focus?-4:0)+(['abs','obl','core','calf','tib','fore','neck','foot','hand','breath','cuff'].includes(e.slot)?8:0)};
    d.items=d.items.map((x,i)=>[rank(x),i,x]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2]);
    // уложиться во время: сокращаем подсобные до 2 подходов, затем убираем наименее важные, затем подходы
    for(const i of [...d.items].reverse()){if(dayMinutes(d)<=p.time)break;if(!X[i.ex].compound&&!i.focus&&i.sets>2)i.sets=2}
    while(dayMinutes(d)>p.time&&d.items.length>3){
      const pool=d.items.filter(i=>!i.focus),l=pool.length?pool:d.items;
      d.items.splice(d.items.indexOf(l.reduce((a,b)=>(b.pr??0)>=(a.pr??0)?b:a)),1);
    }
    while(dayMinutes(d)>p.time){const t=[...d.items].sort((a,b)=>b.sets-a.sets)[0];if(t.sets<=2)break;t.sets--}
    d.items.forEach(i=>delete i.pr);
  }
  return {params:{...p,focus},days,noEx,made:Date.now()};
}
function affinity(d,m){const g=M[m].group;return d.items.filter(i=>M[X[i.ex].p[0]].group===g).length*2-d.items.length*.1}

// Замены того же движения
export function swaps(exId,p,day){
  const e=X[exId];
  return EXERCISES.filter(o=>o.id!==exId&&(o.slot===e.slot||o.p[0]===e.p[0])&&allowed(o,p)&&!day.items.some(i=>i.ex===o.id))
    .sort((a,b)=>(b.p[0]===e.p[0])-(a.p[0]===e.p[0]));
}
// 6-недельный цикл
export const WEEKS=[
  {n:1,rir:3,t:'Подберите веса: в запасе 3 повторения.'},{n:2,rir:2,t:'Добавьте вес или повторение.'},{n:3,rir:2,t:'Ещё немного вперёд, техника та же.'},
  {n:4,rir:1,t:'Тяжёлая неделя: в запасе 1 повторение.'},{n:5,rir:1,t:'Пик цикла. Спите не меньше 7–8 часов.'},{n:6,rir:4,t:'Разгрузка: подходов вдвое меньше, вес на 10–20% легче.'}];
export const setsInWeek=(it,w)=>w===6?Math.max(1,Math.round(it.sets/2)):it.sets;

// Подходы в неделю по группам: основная мышца 1, помогающая 0,5
export function volume(plan){
  const v={};
  for(const d of plan.days)for(const i of d.items){
    const e=X[i.ex],g1=new Set(e.p.map(m=>M[m].group)),g2=new Set(e.s.map(m=>M[m].group).filter(g=>!g1.has(g)));
    g1.forEach(g=>v[g]=(v[g]||0)+i.sets);g2.forEach(g=>v[g]=(v[g]||0)+i.sets*.5);
  }
  return v;
}
