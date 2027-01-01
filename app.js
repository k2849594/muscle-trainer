import {MUSCLES,M,GROUPS,NOT_MUSCLE} from './muscles.js';
import {EXERCISES,X,EQUIP} from './exercises.js';
import * as P from './plan.js';
import * as N from './food.js';
import {store} from './store.js';
import {Body3D} from './body3d.js';
import {STRETCH,RELAX,MAP} from './relax.js';
import {FIG,figure} from './figures.js';
import {inbodyView,inbodyActions,latest,advice} from './inbody.js';

export const $=i=>document.getElementById(i);
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const ic=n=>`<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
export const nf=(x,d=0)=>Number(x).toLocaleString('ru-RU',{maximumFractionDigits:d});
export const plural=(n,a,b,c)=>{const m=n%100,k=n%10;return m>10&&m<20?c:k===1?a:k>1&&k<5?b:c};
export const toast=t=>{const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2600)};
export const num=v=>{const x=parseFloat(String(v).replace(',','.'));return Number.isFinite(x)?x:null};
export const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
export const dmy=s=>new Date(s.length===10?s+'T12:00':s).toLocaleDateString('ru-RU',{day:'numeric',month:'short',year:'numeric'});

/* ---------- данные человека ---------- */
const DEF={sex:'m',age:30,height:178,weight:78,goal:'mass',level:1,activity:2,sample:true};
const PDEF={days:3,time:60,place:'gym',limits:[],mode:'full'};
const NDEF={meals:4,diet:'any',excl:[],kidney:false};
export const U=()=>({...DEF,...store.get('profile',{})});
export const setU=p=>store.set('profile',{...U(),...p});
const PP=()=>({...PDEF,...store.get('params',{})}),setPP=p=>store.set('params',{...PP(),...p});
const NP=()=>({...NDEF,...store.get('nutri',{})}),setNP=p=>store.set('nutri',{...NP(),...p});
export const focus=()=>store.get('focus',[]).filter(i=>M[i]);
export const setFocus=f=>{store.set('focus',[...new Set(f)]);b3?.setFocus(focus())};
const plan=()=>store.get('plan',null);
const sampleNote=()=>U().sample?`<div class="note warn">Расчёт на примере: ${U().age} лет, ${U().height} см, ${U().weight} кг. <button class="link" data-a="tab" data-v="profile">Указать свои данные</button></div>`:'';

/* ---------- каркас ---------- */
const TABS=[['body','Тело','body'],['plan','План','plan'],['food','Питание','food'],['inbody','InBody','scan'],['profile','Профиль','me']];
let tab='body',b3=null;
export function go(t,push=true){
  if(!TABS.some(x=>x[0]===t))t='body';tab=t;closeOver();
  for(const [k] of TABS)$(k).classList.toggle('on',k===t);
  $('nav').innerHTML=TABS.map(([k,n,i])=>`<button data-a="tab" data-v="${k}"${k===t?' aria-current="page"':''}>${ic(i)}${n}</button>`).join('');
  if(b3)b3.paused=t!=='body';
  render();if(push&&location.hash!=='#'+t)history.replaceState(null,'','#'+t);
}
export function render(keep){
  const el=$(tab),y=el.scrollTop;
  ({body:bodyView,plan:planView,food:foodView,inbody:()=>inbodyView($('inbody')),profile:profileView})[tab]();
  if(keep)el.scrollTop=y;else if(tab!=='body')el.scrollTop=0;
}
export const A={};                                       // действия кнопок: data-a="имя" data-v="значение"
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(t&&A[t.dataset.a]&&t.tagName!=='INPUT'&&t.tagName!=='SELECT')A[t.dataset.a](t.dataset.v,t,e)});
document.addEventListener('change',e=>{const t=e.target.closest('[data-c]');if(t&&A[t.dataset.c])A[t.dataset.c](t.type==='checkbox'?t.checked:t.value,t,e)});
document.addEventListener('input',e=>{const t=e.target.closest('[data-i]');if(t&&A[t.dataset.i])A[t.dataset.i](t.value,t,e)});
A.tab=v=>go(v);
addEventListener('hashchange',()=>go(location.hash.slice(1)||'body',false));

const offText=()=>({ok:'Готово: приложение работает без интернета.',bad:'Не удалось сохранить приложение на устройство. Откройте его ещё раз с интернетом.'}[window.OFFLINE?.state]||'Сохраняю приложение на устройство. Не закрывайте его, пока здесь не появится «Готово».');
addEventListener('offstate',()=>{const e=$('offst');if(e)e.textContent=offText();if(window.OFFLINE.state==='ok'&&window.OFFLINE.fresh)toast('Готово: теперь работает без интернета')});
const stackO=[];
export function over(title,html,after){stackO.push({title,html,after});showOver()}
function showOver(){const o=stackO.at(-1),el=$('over');if(!o){el.classList.remove('on');el.innerHTML='';return}
  el.classList.add('on');el.setAttribute('aria-label',o.title);
  el.innerHTML=`<div class="ohead"><button class="ib" data-a="back" aria-label="Назад">${ic('back')}</button><h2>${esc(o.title)}</h2></div><div class="obody">${typeof o.html==='function'?o.html():o.html}</div>`;
  o.after?.(el);thumbs(el)}
export function refreshOver(){const o=$('over').querySelector('.obody'),y=o?.scrollTop||0;showOver();const n=$('over').querySelector('.obody');if(n)n.scrollTop=y}
export function closeOver(){stackO.length=0;clearInterval(anim);showOver()}
A.back=()=>{clearInterval(anim);stackO.pop();showOver();if(!stackO.length)render(true)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&stackO.length)A.back()});

/* ---------- картинки упражнений ---------- */
const snaps={};
function snap(id){if(snaps[id])return snaps[id];if(!b3?.ready)return '';if(id.startsWith('m:')){const i=id.slice(2);if(!b3.has(i))return '';try{return snaps[id]=b3.snapshot([i],[])||''}catch{return ''}}try{return snaps[id]=b3.snapshot(X[id].p,X[id].s)||''}catch{return ''}}
const th=id=>X[id].img?`<span class="th" style="background-image:url(img/${X[id].img}.webp)"></span>`:`<span class="th b3" data-snap="${id}"></span>`;
let thq=[];
function thumbs(root){thq=thq.filter(e=>e.isConnected);root.querySelectorAll('[data-snap]').forEach(e=>{if(!thq.includes(e))thq.push(e)});if(!thumbs.on){thumbs.on=true;requestAnimationFrame(thStep)}}
function thStep(){const e=thq[0];if(!e||!b3?.ready){thumbs.on=false;return}thq.shift();if(e.isConnected){const s=snap(e.dataset.snap);if(s)e.style.backgroundImage=`url(${s})`}requestAnimationFrame(thStep)}

/* ---------- Тело ---------- */
const ui={mode:'home',mid:null,gid:null,under:[],side:1,eq:'all',goal:null,sec:'train',h:'peek'};
const sheetH={peek:()=>Math.min(232,innerHeight*.34),half:()=>innerHeight*.5,full:()=>$('body').clientHeight-64};
const wide=()=>innerWidth>=900;
function sheet(h){ui.h=h;$('sheet').style.height=Math.round(sheetH[h]())+'px';if(b3)b3.setPad(wide()?{right:420,bottom:0,top:60}:{right:0,top:60,bottom:Math.min(sheetH[h](),innerHeight*.5)})}
const doses=(g,e)=>{const d=P.dose(e||X.bb_bench,{goal:g,level:2},false);return d};
const range=r=>r[0]===r[1]?r[0]:r[0]+'–'+r[1];
const restT=s=>s>=120?nf(s/60,1)+' мин':s+' с';
export const goalSeg=(cur,act)=>`<div class="seg" role="group" aria-label="Цель">${Object.entries(P.GOALS).map(([k,g])=>`<button data-a="${act}" data-v="${k}" aria-pressed="${k===cur}">${{mass:'Рост',strength:'Сила',endurance:'Выносли&shy;вость',fatloss:'Сушка'}[k]}</button>`).join('')}</div>`;
function bodyView(){
  $('side').innerHTML=`<button class="fab" data-a="flip">${ic('turn')}Повернуть</button><button class="fab" data-a="deep" aria-pressed="${b3?.layer===1}">${ic('deep')}Глубокие</button><button class="fab" data-a="homeView">${ic('full')}Целиком</button>`;
  const s=$('sbody');
  if(ui.mode==='muscle')s.innerHTML=muscleHtml(M[ui.mid]);
  else if(ui.mode==='group')s.innerHTML=groupHtml(ui.gid);
  else s.innerHTML=homeHtml();
  s.scrollTop=0;thumbs(s);sheet(ui.h);b3?.setFocus(focus());
}
const real=MUSCLES.filter(m=>!NOT_MUSCLE.has(m.id)).length;
function homeHtml(){const f=focus();return `<h2>Коснитесь мышцы</h2><p class="s" style="margin:4px 0 12px">Вращайте тело пальцем, приближайте двумя. Или начните с группы.</p>
  <div class="chips">${Object.entries(GROUPS).map(([k,g])=>`<button class="chip" data-a="group" data-v="${k}">${g[0]}</button>`).join('')}</div>
  ${f.length?`<div class="sec"><div class="row sp"><h3>Выбрано для плана: ${f.length}</h3><button class="link" data-a="clearFocus">Очистить</button></div><div class="chips w">${f.map(i=>`<button class="chip" data-a="mus" data-v="${i}">${M[i].name}</button>`).join('')}</div><button class="btn full" style="margin-top:14px" data-a="toPlan">Собрать план под эти мышцы</button></div>`:''}
  <p class="s" style="margin-top:18px">В справочнике ${real} ${plural(real,'мышца','мышцы','мышц')} и их частей, плюс сухожилия и фасции. Мелкие мышцы кисти и стопы собраны в группы. Диафрагма и тазовое дно описаны, но на модели их нет. Мышцы глазного яблока, языка, гортани и глотки не включены: в зале их не тренируют.</p>`}
function groupHtml(g){const l=MUSCLES.filter(m=>m.group===g),f=focus();const all=l.filter(m=>P.exFor(m.id).length&&!NOT_MUSCLE.has(m.id));const main=all.filter(m=>P.exFor(m.id).some(e=>e.p.includes(m.id)));const on=main.length&&main.every(m=>f.includes(m.id));
  return `<div class="row sp"><h2>${GROUPS[g][0]}</h2><button class="ib" data-a="homeView" aria-label="Закрыть">${ic('x')}</button></div>
  ${main.length?`<button class="btn full ${on?'alt':''}" style="margin:8px 0 6px" data-a="groupFocus" data-v="${g}">${on?'Убрать группу из плана':'Добавить группу в план'}</button>`:''}
  ${l.map(m=>`<button class="ex" data-a="mus" data-v="${m.id}"><span class="g"><b>${m.name}</b><small>${m.does}</small></span>${f.includes(m.id)?'<span class="foc">в плане</span>':''}</button>`).join('')}`}
const SMALL=new Set(['hand','foot','neck','cuff','forearm','shin','breath','hipflex']);
const KIND={all:['Все',()=>true],m:['Тренажёры',e=>['m','c','sm'].includes(e.eq)],w:['Свободные веса',e=>['bb','db'].includes(e.eq)],b:['Без зала',e=>['bw','bar','band','o'].includes(e.eq)]};
function muscleHtml(m){
  const goal=ui.goal||U().goal,all=P.exFor(m.id),f=focus().includes(m.id),g=P.GOALS[goal];
  const ord=goal==='strength'?[...all].sort((a,b)=>(b.compound&&b.p.includes(m.id))-(a.compound&&a.p.includes(m.id))):goal==='endurance'?[...all].sort((a,b)=>(a.lvl>2)-(b.lvl>2)):all;
  const l=ord.filter(KIND[ui.eq][1]),direct=all.some(e=>e.p.includes(m.id)),top=ord[0];
  const d=top?P.dose(top,{goal,level:2},false):null;
  const under=ui.under.filter(i=>i!==m.id);
  return `<div class="row sp" style="align-items:flex-start"><div class="g"><h2>${m.name}</h2><small><i lang="la">${m.latin}</i> · ${GROUPS[m.group][0].toLowerCase()}</small></div><button class="ib" data-a="homeView" aria-label="Закрыть">${ic('x')}</button></div>
  ${under.length?`<div class="chips" style="margin-top:8px" aria-label="Мышцы под этим местом">${under.map(i=>`<button class="chip" data-a="mus" data-v="${i}" data-u="1">${M[i].name}</button>`).join('')}</div>`:''}
  <p style="margin:10px 0">${m.does}</p>
  ${all.length&&!NOT_MUSCLE.has(m.id)?`<button class="btn full ${f?'alt':''}" data-a="togFocus" data-v="${m.id}">${f?ic('ok')+'В плане. Убрать':ic('plus')+'Добавить в план'}</button>`:''}
  ${m.meshes.length?'':'<p class="note" style="margin-top:12px">На 3D-модели этой мышцы нет, только описание.</p>'}
  <div class="seg" style="margin-top:14px" role="group" aria-label="Раздел">${Object.entries({train:'Трени&shy;ровка',stretch:'Растяжка',relax:'Расслаб&shy;ление'}).map(([k,n])=>`<button data-a="msec" data-v="${k}" aria-pressed="${ui.sec===k}">${n}</button>`).join('')}</div>
  ${ui.sec==='stretch'?stretchHtml(m):ui.sec==='relax'?relaxHtml(m):all.length?`<div class="sec"><h3 style="margin-bottom:10px">Как тренировать</h3>${goalSeg(goal,'mgoal')}
   <div class="num" style="margin-top:12px"><div><b>${d.sets}</b><span>подхода</span></div><div><b>${range(d.reps)}</b><span>${d.unit==='сек'?'секунд':'повторений'}</span></div><div><b>${restT(d.rest)}</b><span>отдых</span></div><div><b>${direct?(SMALL.has(m.group)?'4–9':g.week):'–'}</b><span>подходов в неделю</span></div></div>
   <p class="s" style="margin-top:10px">${d.unit==='сек'?'':`Вес: ${g.load}, темп: ${g.tempo}. `}${goal==='strength'?'В запасе 1–3 повторения.':'В запасе 0–2 повторения.'} ${direct?'Каждую мышцу тренируйте минимум 2 раза в неделю.':'Эта мышца получает нагрузку попутно.'}</p>
   <p class="note" style="margin-top:12px">${m.tip}</p></div>
   <div class="sec"><h3 style="margin-bottom:10px">Упражнения, лучшие первыми</h3><div class="chips">${Object.entries(KIND).filter(([k,v])=>all.some(v[1])).map(([k,v])=>`<button class="chip" data-a="eq" data-v="${k}" aria-pressed="${ui.eq===k}">${v[0]}</button>`).join('')}</div>
   ${l.map((e,i)=>exRow(e,`${EQUIP[e.eq]}${e.p.includes(m.id)?'':' · помогает'}`,i+1)).join('')||'<p class="s" style="padding:14px 0">С таким оборудованием упражнений нет.</p>'}</div>`
   :`<p class="note" style="margin-top:14px">${m.tip}</p>`}
  <div class="sec"><h3>Крепление</h3><p style="margin-top:6px">${m.attach}</p></div>`}
const figTh=(f,m)=>FIG[f]?`<span class="th fg">${figure(f)}</span>`:`<span class="th b3" data-snap="m:${m}"></span>`;
const doRow=(act,o,k,m,sub,n)=>`<button class="ex" data-a="${act}" data-v="${m}.${k}">${n?`<span class="rank">${n}</span>`:''}${figTh(o.fig,m)}<span class="g"><b>${o.name}</b><small>${sub}</small></span></button>`;
const sec_=s=>s<60?s+' сек':nf(s/60,1)+' мин';
const dose=o=>o.hold>=30?'30–60':o.hold===20?'15–30':'10–15';
function stretchHtml(m){const x=MAP[m.id];return `<div class="sec" style="margin-top:20px"><h3 style="margin-bottom:10px">Как тянуть</h3>
  ${x.note?`<p class="note" style="margin-bottom:12px">${x.note}</p>`:''}
  <div class="num n3"><div><b>2–3</b><span>подхода на сторону</span></div><div><b>${dose(STRETCH[x.st[0]])}</b><span>секунд держать</span></div><div><b>5–7</b><span>дней в неделю</span></div></div>
  ${x.st.map((k,i)=>doRow('st',STRETCH[k],k,m.id,STRETCH[k].feel,i+1)).join('')}
  <p class="s" style="margin-top:12px">Тяните разогретую мышцу до лёгкого натяжения, не до боли, и не пружиньте. Перед силовой тренировкой держите одну мышцу не дольше минуты, длинную растяжку оставьте на конец или на другой день.</p></div>`}
function relaxHtml(m){const x=MAP[m.id],s=STRETCH[x.st[0]],self=x.rl.map(k=>[k,RELAX[k]]);return `<div class="sec" style="margin-top:20px"><h3 style="margin-bottom:10px">Как максимально расслабить</h3>
  ${x.note&&ui.sec==='relax'?`<p class="note" style="margin-bottom:12px">${x.note}</p>`:''}
  <p class="s" style="margin-bottom:14px">Делайте по порядку, весь цикл займёт около 10 минут.</p>
  <ol class="steps"><li><b>Успокойте дыхание.</b> Лягте или сядьте с опорой. Минуту вдыхайте около 4 секунд и выдыхайте около 6. Если есть время, сначала погрейте мышцу 10 минут.</li>
  <li><b>Выполните приёмы для этой мышцы.</b> Давите терпимо, примерно на 5 из 10.${self.map(([k,o])=>doRow('rl',o,k,m.id,sec_(o.hold))).join('')}</li>
  <li><b>Напрягите и отпустите, 3 раза.</b> Примите положение из шага 4. ${s.pnf}${x.st[0]==='baby'?'':' Держите 5 секунд вполсилы, на выдохе полностью отпустите.'}</li>
  <li><b>Растяните.</b> ${dose(s)} секунд, 2–3 раза.${doRow('st',s,x.st[0],m.id,s.feel)}</li>
  <li><b>Полежите минуту без движения.</b> Почувствуйте, как мышца тяжелеет.</li></ol>
  <div class="note warn" style="margin-top:18px">Не делайте массаж и ролик на свежей травме, отёке, воспалении, при тромбозе или варикозе в этом месте, а также если принимаете препараты, разжижающие кровь, без разрешения врача. Онемение, прострел или резкая боль: сразу остановитесь.</div></div>`}
const bigPic=(o,m)=>FIG[o.fig]?`<div class="pic fg">${figure(o.fig)}${FIG[o.fig].cap?`<span>${FIG[o.fig].cap}</span>`:''}</div>`:M[m].meshes.length?'<div class="pic fg"><i id="fs"></i><span>Где эта мышца</span></div>':'';
const bigAfter=(o,m)=>()=>{const e=$('fs');if(e){const s=snap('m:'+m);if(s)e.style.backgroundImage=`url(${s})`;else e.parentNode.remove()}};
const steps_=l=>`<div class="sec"><h2>Как делать</h2><ol class="steps">${l.map(s=>`<li>${s}</li>`).join('')}</ol></div>`;
const others=(key,k)=>{const l=MUSCLES.filter(x=>MAP[x.id][key].includes(k));return l.length>1?`<div class="sec"><h2>${key==='st'?'Какие мышцы тянет':'Для каких мышц'}</h2><div class="chips w" style="margin-top:6px">${l.map(x=>`<button class="chip" data-a="mus" data-v="${x.id}">${x.name}</button>`).join('')}</div></div>`:''};
Object.assign(A,{
  msec:v=>{ui.sec=v;const y=$('sbody').scrollTop;bodyView();$('sbody').scrollTop=y},
  st:v=>{const [m,k]=v.split('.'),o=STRETCH[k];over(o.name,`${bigPic(o,m)}<div class="wrap" style="padding-top:16px"><p><b>Где чувствуется.</b> ${o.feel}</p><button class="btn full" style="margin-top:14px" data-a="hold" data-v="${o.hold}">Держать ${o.hold} секунд</button>
   ${steps_(o.steps)}<div class="note warn" style="margin-top:18px"><b>Осторожно.</b> ${o.err}</div>
   <div class="sec"><h2>Чтобы отпустило сильнее</h2><p>${o.pnf}${k==='baby'?'':' Держите 5 секунд вполсилы, затем на выдохе расслабьтесь и потянитесь чуть дальше. Повторите 3 раза.'}</p></div>${others('st',k)}</div>`,bigAfter(o,m))},
  rl:v=>{const [m,k]=v.split('.'),o=RELAX[k];over(o.name,`${bigPic(o,m)}<div class="wrap" style="padding-top:16px"><button class="btn full" data-a="hold" data-v="${o.hold}">Засечь ${sec_(o.hold)}</button>
   ${steps_(o.steps)}<div class="note warn" style="margin-top:18px"><b>Осторожно.</b> ${o.warn}</div>${others('rl',k)}</div>`,bigAfter(o,m))},
  hold:v=>rest(+v,'Дышите спокойно','Время вышло, медленно отпустите')
});
const exRow=(e,sub,n)=>`<button class="ex" data-a="ex" data-v="${e.id}">${n?`<span class="rank">${n}</span>`:''}${th(e.id)}<span class="g"><b>${e.name}</b><small>${sub}</small></span></button>`;

function select(id,side,under){
  ui.mode='muscle';ui.mid=id;ui.eq='all';ui.under=under||[];ui.side=side||ui.side;if(ui.h==='peek')ui.h='half';
  if(tab!=='body')go('body');else bodyView();
  if(b3?.ready){if(b3.has(id)){b3.setSel([id]);b3.lookAt([id],side||ui.side)}else{b3.setSel([]);b3.home()}}
}
Object.assign(A,{
  mus:(v,t)=>{$('res').hidden=true;closeOver();select(v,ui.side,t.dataset.u?ui.under:[])},
  group:v=>{ui.mode='group';ui.gid=v;ui.h='half';bodyView();const ids=MUSCLES.filter(m=>m.group===v&&b3?.has(m.id)).map(m=>m.id);b3?.setSel(ids);
    const c=b3?.shot(ids,1,b3.free().w,b3.free().h,1.35);if(c){if(!['face','neck','hand','foot','forearm'].includes(v)||GROUPS[v][1]==='back')c.az=GROUPS[v][1]==='back'?Math.PI:0;b3.goto(c)}},
  groupFocus:v=>{const ids=MUSCLES.filter(m=>m.group===v&&!NOT_MUSCLE.has(m.id)&&P.exFor(m.id).some(e=>e.p.includes(m.id))).map(m=>m.id),f=focus();const on=ids.every(i=>f.includes(i));setFocus(on?f.filter(i=>!ids.includes(i)):[...f,...ids]);toast(on?'Группа убрана':'Группа добавлена в план');bodyView()},
  togFocus:v=>{const f=focus(),on=f.includes(v);setFocus(on?f.filter(i=>i!==v):[...f,v]);toast(on?'Убрано из плана':'Добавлено. Выбрано мышц: '+(f.length+1));const y=$('sbody').scrollTop;bodyView();$('sbody').scrollTop=y},
  clearFocus:()=>{setFocus([]);tab==='body'?bodyView():render(true)},
  toPlan:()=>{ui.form=true;go('plan')},
  homeView:()=>{ui.mode='home';ui.h='peek';ui.under=[];b3?.setSel([]);bodyView();b3?.home()},
  flip:()=>b3?.flip(),
  deep:()=>{if(!b3)return;b3.setLayer(b3.layer?0:1);bodyView()},
  mgoal:v=>{ui.goal=v;const y=$('sbody').scrollTop;bodyView();$('sbody').scrollTop=y},
  eq:v=>{ui.eq=v;const y=$('sbody').scrollTop;bodyView();$('sbody').scrollTop=y}
});
function pick(ids,side){if(!ids){if(ui.mode!=='home')A.homeView();return}select(ids[0],side,ids)}
// панель: потянуть или нажать
{const g=$('grab');let s=null;
 g.addEventListener('pointerdown',e=>{s={y:e.clientY,h:$('sheet').offsetHeight,m:false};g.setPointerCapture(e.pointerId);$('sheet').classList.add('drag')});
 g.addEventListener('pointermove',e=>{if(!s)return;const d=s.y-e.clientY;if(Math.abs(d)>5)s.m=true;$('sheet').style.height=Math.max(90,Math.min(sheetH.full(),s.h+d))+'px'});
 const end=()=>{if(!s)return;$('sheet').classList.remove('drag');const h=$('sheet').offsetHeight,o=['peek','half','full'];
  if(!s.m)sheet({peek:'half',half:'full',full:'peek'}[ui.h]);else sheet(o.sort((a,b)=>Math.abs(sheetH[a]()-h)-Math.abs(sheetH[b]()-h))[0]);s=null};
 g.addEventListener('pointerup',end);g.addEventListener('pointercancel',end);
 g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();sheet({peek:'half',half:'full',full:'peek'}[ui.h])}})}
// поиск
const low=s=>s.toLowerCase().replace(/ё/g,'е');
$('q').addEventListener('input',()=>{const q=low($('q').value.trim()),r=$('res');if(q.length<2){r.hidden=true;return}
  const ws=q.split(/\s+/),hit=s=>{s=low(s);return ws.every(w=>s.includes(w))};
  const syn={пресс:'abs',спина:'back',ягодиц:'glutes',квадр:'quads',плеч:'delts',груд:'chest',голень:'shin',шея:'neck'};
  const gs=Object.entries(GROUPS).filter(([k,g])=>hit(g[0])||Object.entries(syn).some(([w,x])=>q.startsWith(w)&&x===k));
  const ms=MUSCLES.filter(m=>hit(m.name+' '+m.latin)).slice(0,14),es=EXERCISES.filter(e=>hit(e.name+' '+EQUIP[e.eq])).sort((a,b)=>low(b.name).startsWith(q)-low(a.name).startsWith(q)).slice(0,10);
  r.innerHTML=gs.map(([k,g])=>`<button data-a="sg" data-v="${k}"><b>${g[0]}</b> <small>группа</small></button>`).join('')+ms.map(m=>`<button data-a="sm" data-v="${m.id}">${m.name} <small lang="la">${m.latin}</small></button>`).join('')+es.map(e=>`<button data-a="se" data-v="${e.id}">${e.name} <small>упражнение</small></button>`).join('')||'<p class="s" style="padding:16px">Ничего не нашлось. Попробуйте название группы, например «спина».</p>';r.hidden=false});
const clearQ=()=>{$('q').value='';$('q').blur();$('res').hidden=true};
A.sg=v=>{clearQ();A.group(v)};A.sm=v=>{clearQ();select(v,1,[])};A.se=v=>{clearQ();A.ex(v)};

/* ---------- карточка упражнения ---------- */
let anim=0;
const history_=id=>store.list('log-').sort((a,b)=>b.t-a.t).map(l=>({t:l.t,sets:(l.items.find(i=>i.ex===id)?.done||[]).filter(s=>s&&s.ok)})).filter(x=>x.sets.length);
const setTxt=s=>s.w?`${nf(s.w,2)} кг × ${s.r}`:`${s.r}`;
A.ex=v=>{const e=X[v];if(!e)return;const goal=U().goal,d=P.dose(e,{goal,level:U().level},false),h=history_(v);
  over(e.name,()=>`${e.img?`<button class="pic" data-a="frame" aria-label="Показать старт или финиш"><i style="background-image:url(img/${e.img}.webp);background-size:auto 100%;background-position:0 50%" id="f0"></i><span id="fl">1. Старт</span></button>`:`<div class="pic" style="background:var(--soft)"><i id="fs" style="background-size:contain;background-position:center"></i><span>Работающие мышцы</span></div>`}
  <div class="wrap"><p class="s" style="margin-top:14px">${EQUIP[e.eq]} · ${e.compound?'базовое':e.hold?'удержание':'на одну мышцу'} · ${['','для любого уровня','средний уровень','для опытных'][e.lvl]}</p>
  <div class="num" style="margin-top:12px"><div><b>${d.sets}</b><span>подхода</span></div><div><b>${range(d.reps)}</b><span>${d.unit==='сек'?'секунд':'повторений'}</span></div><div><b>${restT(d.rest)}</b><span>отдых</span></div><div><b>${goal==='strength'?'1–3':'0–2'}</b><span>в запасе</span></div></div>
  <p class="s" style="margin-top:8px">Для цели «${P.GOALS[goal].name.toLowerCase()}».</p>
  <div class="sec"><h2>Как делать</h2><ol class="steps">${e.steps.map(s=>`<li>${s}</li>`).join('')}</ol></div>
  <div class="note warn" style="margin-top:18px"><b>Частая ошибка.</b> ${e.err}</div>
  ${e.flags.length?`<p class="s" style="margin-top:10px">Нагружает: ${e.flags.map(f=>P.LIMITS[f].toLowerCase()).join(', ')}. При боли выберите другое упражнение.</p>`:''}
  <div class="sec"><h2>Какие мышцы работают</h2><p class="s">Основные</p><div class="chips w" style="margin:6px 0 12px">${e.p.map(m=>`<button class="chip" data-a="mus" data-v="${m}">${M[m].name}</button>`).join('')}</div>${e.s.length?`<p class="s">Помогают</p><div class="chips w" style="margin-top:6px">${e.s.map(m=>`<button class="chip" data-a="mus" data-v="${m}">${M[m].name}</button>`).join('')}</div>`:''}
  <button class="btn alt full" style="margin-top:14px" data-a="show3d" data-v="${v}">Показать на теле</button></div>
  ${h.length?`<div class="sec"><h2>Ваши результаты</h2>${h.slice(0,6).map(x=>`<div class="row sp" style="padding:8px 0;border-bottom:1px solid var(--line)"><span>${dmy(new Date(x.t).toISOString())}</span><small>${x.sets.map(setTxt).join(', ')}</small></div>`).join('')}</div>`:''}</div>`,
  el=>{clearInterval(anim);if(e.img){const f=$('f0');const place=()=>{const w=f.clientHeight;f.style.width=w+'px';f.style.left='50%';f.style.marginLeft=-w/2+'px';f.style.backgroundSize='200% 100%'};place();let k=0;
     const set=n=>{k=n;f.style.backgroundPosition=(n?100:0)+'% 50%';$('fl').textContent=n?'2. Финиш':'1. Старт'};A.frame=()=>{clearInterval(anim);set(1-k)};
     if(!matchMedia('(prefers-reduced-motion:reduce)').matches)anim=setInterval(()=>$('f0')===f?set(1-k):clearInterval(anim),1300)}
   else{const s=snap(v);if(s)$('fs').style.backgroundImage=`url(${s})`}})};
A.show3d=v=>{const e=X[v];closeOver();if(tab!=='body')go('body');ui.mode='home';ui.h='peek';bodyView();b3?.setSel(e.p,e.s);b3?.lookAt(e.p.filter(i=>b3.has(i)),1);toast('Синие: основные, голубые: помогают')};

/* ---------- План ---------- */
const chipset=(act,obj,cur)=>`<div class="chips w">${Object.entries(obj).map(([k,n])=>`<button class="chip" data-a="${act}" data-v="${k}" aria-pressed="${Array.isArray(cur)?cur.includes(k):String(cur)===k}">${n}</button>`).join('')}</div>`;
function planForm(){const p=PP(),u=U(),f=focus();return `<div class="hero"><div class="wrap"><h1>Соберём план</h1><p class="s" style="margin-top:8px">${P.GOALS[u.goal].why}</p></div></div><div class="wrap stack" style="padding-top:22px;gap:26px">
  <fieldset><legend>Цель</legend>${goalSeg(u.goal,'goal')}</fieldset>
  <fieldset><legend>Тренировок в неделю</legend><div class="seg">${[1,2,3,4,5,6].map(d=>`<button data-a="pp" data-k="days" data-v="${d}" aria-pressed="${p.days===d}">${d}</button>`).join('')}</div></fieldset>
  <fieldset><legend>Длительность, минут</legend><div class="seg">${[30,45,60,75,90].map(d=>`<button data-a="pp" data-k="time" data-v="${d}" aria-pressed="${p.time===d}">${d}</button>`).join('')}</div></fieldset>
  <fieldset><legend>Где тренируетесь</legend>${chipset('place',P.PLACES,p.place)}</fieldset>
  <fieldset><legend>Опыт</legend>${chipset('level',P.LEVELS,u.level)}</fieldset>
  <fieldset><legend>Что беречь</legend>${chipset('limit',P.LIMITS,p.limits)}<p class="s" style="margin-top:8px">Упражнения с большой нагрузкой на эти места не попадут в план. При острой боли или травме сначала обратитесь к врачу.</p></fieldset>
  <fieldset><legend>Мышцы в приоритете${f.length?': '+f.length:''}</legend>${f.length?`<div class="chips w">${f.map(i=>`<button class="chip" data-a="unf" data-v="${i}" aria-label="Убрать: ${M[i].name}">${M[i].name} ${ic('x')}</button>`).join('')}</div>`:'<p class="s">Не выбраны, план будет на всё тело.</p>'}
   <button class="link" data-a="tab" data-v="body">${ic('plus')}Выбрать на теле</button>
   ${f.length?chipset('mode',{full:'Всё тело с акцентом',only:'Только выбранные'},p.mode):''}</fieldset>
  <button class="btn full" data-a="build">Составить план</button>${plan()?'<button class="btn line full" data-a="cancelForm">Оставить текущий</button>':''}</div>`}
function planView(){const pl=plan(),el=$('plan');if(!pl||ui.form){el.innerHTML=planForm();return}
  const w=store.get('week',1),W=P.WEEKS[w-1],p=pl.params,g=P.GOALS[p.goal],wd=P.WEEKDAYS[pl.days.length]||[],logs=store.list('log-'),draft=store.get('draft',null);
  const stale=p.goal!==U().goal||String([...p.focus].sort())!==String([...focus()].sort())||p.level!==U().level;
  const v=Object.entries(P.volume(pl)).filter(([k])=>!['hand','foot','breath','face'].includes(k)).sort((a,b)=>b[1]-a[1]),mx=Math.max(20,...v.map(x=>x[1]));
  el.innerHTML=`<div class="hero"><div class="wrap"><h1>${g.name}</h1><p style="margin-top:6px">${pl.days.length} ${plural(pl.days.length,'тренировка','тренировки','тренировок')} в неделю, до ${p.time} минут. ${P.PLACES[p.place]}.</p>
   <div class="row" style="margin-top:16px;gap:6px" role="group" aria-label="Неделя цикла">${P.WEEKS.map(x=>`<button data-a="week" data-v="${x.n}" aria-pressed="${x.n===w}" aria-label="Неделя ${x.n}" style="flex:1;height:44px;border-radius:10px;text-align:center;font:800 24px/44px var(--h);background:${x.n===w?'#fff':'#ffffff2b'};color:${x.n===w?'#8f1f19':'#fff'}">${x.n}</button>`).join('')}</div>
   <p class="s" style="margin-top:10px">Неделя ${w} из 6. ${W.t}</p></div></div>
  <div class="wrap">${sampleNote()?`<div style="margin-top:16px">${sampleNote()}</div>`:''}${stale?`<div class="note warn" style="margin-top:16px">Цель, опыт или выбранные мышцы изменились. <button class="link" data-a="build">Пересобрать план</button></div>`:''}
  ${draft?`<button class="btn full" style="margin-top:16px" data-a="resume">Продолжить тренировку</button>`:''}
  ${pl.noEx?.length?`<p class="note" style="margin-top:16px">Без упражнений: ${pl.noEx.map(i=>M[i].name).join(', ')}.</p>`:''}
  <div class="stack" style="margin-top:20px">${pl.days.map((d,i)=>{const done=logs.filter(l=>l.plan===pl.made&&l.week===w&&l.day===i).length;return `<article class="day"><div class="row sp"><div><h3>${d.name}</h3><small>${wd[i]||''}${wd[i]?', ':''}около ${Math.round(P.dayMinutes({items:d.items.map(x=>({...x,sets:P.setsInWeek(x,w)}))})/5)*5} минут</small></div>${done?`<span class="row foc">${ic('ok')}сделано</span>`:''}</div>
   ${d.items.map((it,j)=>`<div class="row" style="border-top:1px solid var(--line);padding-right:8px">${`<button class="ex" style="border:0" data-a="ex" data-v="${it.ex}">${th(it.ex)}<span class="g"><b>${X[it.ex].name}</b><small>${P.setsInWeek(it,w)} × ${range(it.reps)}${it.unit==='сек'?' сек':''}, отдых ${restT(it.rest)}${it.focus?' · <span class="foc">акцент</span>':''}</small></span></button>`}<button class="ib" data-a="swap" data-v="${i}-${j}" aria-label="Заменить ${X[it.ex].name}">${ic('swap')}</button></div>`).join('')}
   <div class="ft"><button class="btn full" data-a="start" data-v="${i}">Начать тренировку</button></div></article>`}).join('')}</div>
  ${p.goal==='fatloss'||p.goal==='endurance'?`<p class="note" style="margin-top:16px"><b>Кардио.</b> ${p.goal==='fatloss'?'2–3 раза в неделю по 25–40 минут в темпе, при котором можно говорить. Плюс 8–10 тысяч шагов в день.':'2–3 раза в неделю по 30–50 минут спокойно и один раз 6 × 2 минуты быстро, 2 минуты отдых.'}</p>`:''}
  <div class="sec"><h2>Подходы в неделю</h2><p class="s" style="margin-bottom:10px">Основная работа считается за 1, вспомогательная за 0,5. Ориентир для вашей цели: ${g.week} на крупную группу.</p>${v.map(([k,n])=>`<div class="bar"><span>${GROUPS[k][0]}</span><span class="tr"><i style="width:${n/mx*100}%"></i></span><b>${nf(n,1)}</b></div>`).join('')}</div>
  <div class="sec"><h2>Когда добавлять вес</h2><p>Сделали верхнюю границу повторений во всех подходах? В следующий раз прибавьте 2,5 кг в упражнениях на верх тела или 5 кг на низ. Если не получилось, оставьте вес и добавьте повторение. После шестой недели соберите новый план.</p></div>
  ${logs.length?`<div class="sec"><h2>История</h2>${logs.sort((a,b)=>b.t-a.t).slice(0,12).map(l=>`<details><summary>${dmy(new Date(l.t).toISOString())}, ${esc(l.name)}</summary>${l.items.filter(i=>X[i.ex]).map(i=>`<div class="row sp" style="padding:4px 0"><span>${X[i.ex].name}</span><small>${i.done.filter(s=>s?.ok).map(setTxt).join(', ')||'–'}</small></div>`).join('')}<button class="link" data-a="delLog" data-v="${esc(l.key)}">Удалить запись</button></details>`).join('')}</div>`:''}
  <button class="btn line full sec" data-a="editPlan">Изменить параметры</button></div>`;thumbs(el)}
Object.assign(A,{
  goal:v=>{setU({goal:v});render(true)},pp:(v,t)=>{setPP({[t.dataset.k]:+v});render(true)},place:v=>{setPP({place:v});render(true)},level:v=>{setU({level:+v});render(true)},mode:v=>{setPP({mode:v});render(true)},
  limit:v=>{const l=PP().limits;setPP({limits:l.includes(v)?l.filter(x=>x!==v):[...l,v]});render(true)},
  unf:v=>{setFocus(focus().filter(x=>x!==v));render(true)},
  build:()=>{const p={...PP(),goal:U().goal,level:U().level,focus:focus()};if(!p.focus.length)p.mode='full';const pl=P.makePlan(p);if(!pl.days.length)return toast('С такими ограничениями упражнений нет. Снимите одно из них.');store.set('plan',pl);store.set('week',1);ui.form=false;render();toast('План готов')},
  cancelForm:()=>{ui.form=false;render()},editPlan:()=>{ui.form=true;render()},week:v=>{store.set('week',+v);render(true)},
  swap:v=>{const [i,j]=v.split('-').map(Number),pl=plan(),it=pl.days[i].items[j],l=P.swaps(it.ex,pl.params,pl.days[i]);
    over('Чем заменить',`<div class="wrap"><p style="padding-top:14px">${X[it.ex].name}</p>${l.map(e=>`<button class="ex" data-a="doSwap" data-v="${v}-${e.id}">${th(e.id)}<span class="g"><b>${e.name}</b><small>${EQUIP[e.eq]}</small></span></button>`).join('')||'<p class="note" style="margin-top:12px">Подходящих замен для вашего места и ограничений нет.</p>'}</div>`)},
  doSwap:v=>{const [i,j,id]=v.split('-'),pl=structuredClone(plan()),it=pl.days[i].items[j];pl.days[i].items[j]={...P.dose(X[id],pl.params,it.focus),sets:it.sets};store.set('plan',pl);A.back();toast('Упражнение заменено')},
  delLog:(v,t)=>{if(t.dataset.sure){store.del(v);render(true)}else{t.dataset.sure=1;t.textContent='Точно удалить?'}}
});

/* ---------- Тренировка ---------- */
A.start=v=>{const pl=plan(),d=pl.days[v],w=store.get('week',1);if(store.get('draft',null)){toast('Есть незаконченная тренировка');return A.resume()}
  store.set('draft',{t:Date.now(),name:d.name,day:+v,week:w,plan:pl.made,items:d.items.map(it=>({...it,sets:P.setsInWeek(it,w),done:[]}))});A.resume()};
A.resume=()=>over('Тренировка',workHtml);
function hint(it){const h=history_(it.ex)[0];if(!h)return {txt:it.unit==='сек'?'Держите ровно, дышите.':'Первый раз: возьмите вес, с которым останется 2–3 повторения в запасе.',w:'',r:it.reps[0]};
  const w=Math.max(...h.sets.map(s=>+s.w||0)),all=h.sets.length>=it.sets&&h.sets.every(s=>s.r>=it.reps[1]),low=['squat','hinge','lunge','glute'].includes(X[it.ex].slot)?5:2.5;
  const nw=w&&all?w+low:w;return {txt:`Прошлый раз: ${h.sets.map(setTxt).join(', ')}.${w&&all?` Сегодня попробуйте ${nf(nw,1)} кг.`:''}`,w:nw||'',r:all?it.reps[0]:Math.min(it.reps[1],(h.sets[0].r||it.reps[0])+1)}}
function workHtml(){const d=store.get('draft',null);if(!d)return '';const tot=d.items.reduce((s,i)=>s+i.sets,0),ok=d.items.reduce((s,i)=>s+i.done.filter(x=>x?.ok).length,0);
  return `<div class="wrap"><div class="row sp" style="padding:16px 0 6px"><h2>${esc(d.name)}</h2><span class="s">${ok} из ${tot} подходов</span></div><div class="tr" style="height:8px;border-radius:4px;background:var(--soft);overflow:hidden"><i style="display:block;height:100%;width:${ok/tot*100}%;background:var(--act)"></i></div>
  <p class="note" style="margin-top:14px">Разминка: 5 минут лёгкого кардио, затем 2 подхода первого упражнения с половинным весом.</p>
  ${d.items.map((it,i)=>{const e=X[it.ex],h=hint(it),sec=it.unit==='сек';return `<section class="sec"><button class="ex" style="border:0;padding:0" data-a="ex" data-v="${it.ex}">${th(it.ex)}<span class="g"><b>${e.name}</b><small>${it.sets} × ${range(it.reps)}${sec?' сек':''}, отдых ${restT(it.rest)}</small></span></button><p class="s" style="margin-top:8px">${h.txt}</p>
   ${Array.from({length:it.sets},(_,k)=>{const s=it.done[k]||{},pw=it.done[k-1]?.w??h.w;return `<div class="set ${s.ok?'done':''} ${sec?'t':''}"><span class="rank">${k+1}</span>${sec?'':`<input id="w${i}-${k}" inputmode="decimal" aria-label="Вес, кг, подход ${k+1}" placeholder="${pw||'кг'}" value="${esc(s.w??'')}" data-i="wset" data-v="${i}-${k}-w">`}<input id="r${i}-${k}" inputmode="numeric" aria-label="${sec?'Секунды':'Повторения'}, подход ${k+1}" placeholder="${h.r}" value="${esc(s.r??'')}" data-i="wset" data-v="${i}-${k}-r"><button class="ok" data-a="okset" data-v="${i}-${k}" aria-label="Подход ${k+1} выполнен" aria-pressed="${!!s.ok}">${ic('ok')}</button></div>`}).join('')}</section>`}).join('')}
  <button class="btn full sec" data-a="finish">Завершить и сохранить</button><button class="btn line full" style="margin-top:10px" data-a="dropW">Отменить тренировку</button><div style="height:90px"></div></div>`}
const upd=(v,f)=>{const [i,k]=v.split('-').map(Number),d=structuredClone(store.get('draft'));const it=d.items[i];while(it.done.length<=k)it.done.push({});it.done[k]=it.done[k]||{};f(it.done[k],it,k);store.set('draft',d);return it};
Object.assign(A,{
  wset:(val,t)=>{const k=t.dataset.v.split('-')[2];upd(t.dataset.v,s=>{const n=num(val);if(n==null||n<0)delete s[k];else s[k]=Math.min(n,2000)})},
  okset:v=>{let start=false;const it=upd(v,(s,it,k)=>{s.ok=!s.ok;if(s.ok){const h=hint(it);if(s.r==null)s.r=it.unit==='сек'?it.reps[0]:h.r;if(s.w==null&&it.unit!=='сек'){const w=num(it.done[k-1]?.w??h.w);if(w)s.w=w}start=true}});refreshOver();start?rest(it.rest):rest(0)},
  finish:()=>{const d=store.get('draft');if(!d.items.some(i=>i.done.some(s=>s?.ok)))return toast('Отметьте хотя бы один подход');const t=Date.now();store.set('log-'+t,{...d,t,start:d.t});store.del('draft');rest(0);const n=d.items.reduce((s,i)=>s+i.done.filter(x=>x?.ok).length,0);closeOver();render();toast(`Сохранено: ${n} ${plural(n,'подход','подхода','подходов')}`)},
  dropW:(v,t)=>{if(!t.dataset.sure){t.dataset.sure=1;t.textContent='Точно отменить? Отметки пропадут';return}store.del('draft');rest(0);closeOver();render()}
});
let rt=0,rend=0;
function rest(s,label='Отдых',done='Отдых закончен, следующий подход'){clearInterval(rt);const el=$('rest');if(!s){el.classList.remove('on');return}rend=Date.now()+s*1000;el.innerHTML=`<b id="rtx"></b><span class="g">${label}</span><button data-a="plus30">+30 с</button><button data-a="skip">Дальше</button>`;el.classList.add('on');
  const f=()=>{const l=Math.ceil((rend-Date.now())/1000);if(l<=0){rest(0);toast(done);return}$('rtx').textContent=Math.floor(l/60)+':'+String(l%60).padStart(2,'0')};f();rt=setInterval(f,250)}
A.plus30=()=>{rend+=30000};A.skip=()=>rest(0);

/* ---------- Питание ---------- */
export const targetsNow=()=>{const u=U();return N.targets({...u,kidney:NP().kidney},latest(),plan()?.days.length??PP().days)};
function menu(){const n=NP(),key=JSON.stringify([n.meals,n.diet,n.excl]);let m=store.get('menu',null);if(!m||m.key!==key){m={key,...N.makeMenu(null,n)};if(!m.empty)store.set('menu',m)}return m}
function foodView(){const n=NP(),t=targetsNow(),u=U(),el=$('food'),m=menu(),day=ui.day??(new Date().getDay()+6)%7;
  const open=el.querySelector('#nset')?.open,shop=el.querySelector('#shop')?.open;
  const D=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'],s=m.empty||n.kidney?null:N.solveDay(m.days[day],t),checked=store.get('shop',[]);
  el.innerHTML=`<div class="hero"><div class="wrap"><p>${P.GOALS[u.goal].name}</p><div class="big" style="margin-top:6px">${nf(t.kcal)}</div><p>ккал в день</p>
   <div class="mac"><div><b>${t.p} г</b><small>белки</small></div><div><b>${t.f} г</b><small>жиры</small></div><div><b>${t.c} г</b><small>углеводы</small></div></div></div></div>
  <div class="wrap"><div class="stack" style="margin-top:16px">${sampleNote()}${t.warn.map(w=>`<div class="note warn">${w}</div>`).join('')}</div>
  <p class="s" style="margin-top:14px">Базовый обмен ${nf(t.bmr)} ккал (${t.src}). С учётом активности вы тратите около ${nf(t.tdee)}. Ожидаемо: ${t.rate}. Вода: около ${nf(t.water,1)} л в день с едой.</p>
  <details id="nset" ${open?'open':''} style="margin-top:10px;border-block:1px solid var(--line)"><summary>Настроить питание</summary><div class="stack" style="padding:6px 0 18px;gap:20px">
   <fieldset><legend>Цель</legend>${goalSeg(u.goal,'goal')}</fieldset>
   <fieldset><legend>Приёмов пищи</legend><div class="seg">${[3,4,5].map(x=>`<button data-a="np" data-k="meals" data-v="${x}" aria-pressed="${n.meals===x}">${x}</button>`).join('')}</div></fieldset>
   <fieldset><legend>Тип питания</legend>${chipset('diet',N.DIETS,n.diet)}</fieldset><fieldset><legend>Исключить</legend>${chipset('excl',N.EXCL,n.excl)}</fieldset>
   <button class="ck" data-a="kid" role="checkbox" aria-checked="${!!n.kidney}"><span class="ib" style="width:26px;height:26px;border:2px solid var(--mute);border-radius:6px">${n.kidney?ic('ok'):''}</span><span>Есть болезнь почек</span></button></div></details>
  ${n.kidney?'<p class="note warn" style="margin-top:18px">Меню при болезни почек здесь не составляется: норму белка, калия и соли подбирает врач.</p>':m.empty?'<p class="note warn" style="margin-top:18px">С такими исключениями блюд не осталось. Снимите одно из них.</p>':`
  <div class="sec"><h2>Меню на неделю</h2><div class="seg">${D.map((x,i)=>`<button data-a="day" data-v="${i}" aria-pressed="${i===day}">${x}</button>`).join('')}</div>
  ${m.days[day].map((x,i)=>{if(x.id==null)return '';const r=N.MEALS[x.id],q=N.sum(s.items[i]);return `<article class="meal"><div class="row sp" style="align-items:flex-start"><div class="g"><small>${N.MEALNAME[x.k]}, ${nf(q[0])} ккал, белка ${nf(q[1])} г</small><h3 style="margin-top:3px">${r.name}</h3></div><button class="ib" data-a="meal" data-v="${day}-${i}" aria-label="Заменить блюдо">${ic('swap')}</button></div>
   <ul>${s.items[i].map(([k,g])=>`<li><span>${N.F[k][0]}</span><span>${N.grams(k,g)}</span></li>`).join('')}</ul><p class="s">${r.how}</p></article>`}).join('')}
  <p class="note">За день: ${nf(s.total[0])} ккал, белки ${nf(s.total[1])} г, жиры ${nf(s.total[2])} г, углеводы ${nf(s.total[3])} г.</p><p class="s" style="margin-top:8px">Крупы и макароны указаны в сухом виде, мясо и рыба в сыром. Калорийность продуктов средняя.</p></div>
  <details id="shop" class="sec" ${shop?'open':''} style="border-block:1px solid var(--line)"><summary>Список покупок на неделю</summary>${Object.entries(N.shopping(m,t)).map(([d,l])=>`<h3 style="margin:14px 0 4px">${d}</h3>${l.map(([k,g])=>`<label class="ck ${checked.includes(k)?'done':''}"><input type="checkbox" id="sh-${k}" data-c="shop" data-k="${k}" ${checked.includes(k)?'checked':''}><span class="g">${N.F[k][0]}</span><small>${N.grams(k,Math.ceil(g/10)*10)}</small></label>`).join('')}`).join('')}<div style="height:12px"></div></details>`}
  <div class="sec"><h2>Как следить за результатом</h2><p>Взвешивайтесь утром 3–4 раза в неделю и сравнивайте средний вес по неделям. ${u.goal==='mass'?'Если за две недели вес не растёт, добавьте 150 ккал. Если растёт быстрее 0,5% в неделю, уберите 150.':u.goal==='fatloss'?'Если за две недели вес стоит, уберите 150 ккал или добавьте 2000 шагов в день. Если уходит быстрее 1% в неделю, добавьте 150 ккал.':'Если вес заметно меняется, сдвиньте калории на 150 в обратную сторону.'}</p></div></div>`}
Object.assign(A,{np:(v,t)=>{setNP({[t.dataset.k]:+v});render(true)},diet:v=>{setNP({diet:v});render(true)},kid:()=>{setNP({kidney:!NP().kidney});render(true)},
  excl:v=>{const l=NP().excl;setNP({excl:l.includes(v)?l.filter(x=>x!==v):[...l,v]});render(true)},day:v=>{ui.day=+v;render(true)},
  shop:(on,t)=>{const k=t.dataset.k,l=store.get('shop',[]);store.set('shop',on?[...l,k]:l.filter(x=>x!==k));t.closest('.ck').classList.toggle('done',on)},
  meal:v=>{const [d,i]=v.split('-').map(Number),x=menu().days[d][i],l=N.alternatives(x.k,x.id,NP());over('Другое блюдо',`<div class="wrap">${l.map(r=>`<button class="ex" data-a="setMeal" data-v="${v}-${r.id}"><span class="g"><b>${r.name}</b><small>${r.how}</small></span></button>`).join('')||'<p class="note" style="margin-top:14px">Других блюд с вашими исключениями нет.</p>'}</div>`)},
  setMeal:v=>{const [d,i,id]=v.split('-').map(Number),m=structuredClone(menu());m.days[d][i].id=id;store.set('menu',m);A.back();toast('Блюдо заменено')}});

/* ---------- Профиль ---------- */
function profileView(){const u=U(),a=latest();$('profile').innerHTML=`<div class="hero"><div class="wrap"><h1>О вас</h1><p class="s" style="margin-top:8px">По этим данным считаются план и питание.</p></div></div><div class="wrap stack" style="padding-top:20px;gap:24px">
  <fieldset><legend>Пол</legend><div class="seg">${[['m','Мужской'],['f','Женский']].map(([k,n])=>`<button data-a="sex" data-v="${k}" aria-pressed="${u.sex===k}">${n}</button>`).join('')}</div></fieldset>
  <div class="two">${[['age','Возраст, лет',12,95],['height','Рост, см',120,230],['weight','Вес, кг',30,300]].map(([k,n,lo,hi])=>`<label class="f">${n}<input id="p-${k}" inputmode="decimal" value="${nf(u[k],1)}" data-c="prof" data-k="${k}" data-lo="${lo}" data-hi="${hi}"></label>`).join('')}</div>
  ${a?.weight?`<p class="s">Питание считается по весу из последнего InBody: ${nf(a.weight,1)} кг.</p>`:''}
  <fieldset><legend>Цель</legend>${goalSeg(u.goal,'goal')}</fieldset><fieldset><legend>Опыт</legend>${chipset('level',P.LEVELS,u.level)}</fieldset>
  <fieldset><legend>Активность вне зала</legend>${chipset('act',Object.fromEntries(Object.entries(N.ACT).map(([k,v])=>[k,v[0]])),u.activity)}</fieldset>
  ${u.sample?'<button class="btn full" data-a="saveP">Это мои данные</button>':'<button class="btn full" data-a="tab" data-v="plan">Перейти к плану</button>'}
  <div class="sec" style="margin-top:10px"><h2>Важно</h2><p>Приложение не заменяет врача. Посоветуйтесь с ним до начала, если есть болезни сердца, давление, диабет, грыжа, недавняя травма или беременность. Остановитесь при боли в груди, головокружении или резкой боли в суставе.</p></div>
  <details><summary>На чём основаны рекомендации</summary><div class="stack" style="padding-bottom:12px"><p><a class="link" href="https://acsm.org/resistance-training-guidelines-update-2026/">ACSM, рекомендации по силовым тренировкам, 2026</a><br><small>Около 10 подходов на группу в неделю для роста, вес около 80% от максимума для силы, каждая группа минимум 2 раза в неделю.</small></p><p><a class="link" href="https://sportrxiv.org/index.php/server/preprint/view/460">Мета-регрессия объёма и частоты</a><br><small>Почему вспомогательные подходы считаются за половину.</small></p><p><a class="link" href="https://au.inbody.com/result-sheet-interpretation/">InBody, расшифровка бланка</a><br><small>Нормы процента жира, висцерального жира и воды.</small></p><p class="s">Растяжка и самомассаж: <a href="https://www.eurekalert.org/news-releases/1110660">согласованное мнение экспертов по растяжке</a> и <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6878859">обзор по массажному ролику</a>. Выбор поз, число подходов и приёмы для отдельных мышц составлены по общепринятой практике. Порядок упражнений, диапазоны для выносливости, нормы белка и жиров составлены по общепринятой практике спортивного питания и тренировок. Это ориентиры, а не медицинские назначения.</p></div></details>
  <details><summary>Авторы модели и рисунков</summary><p class="s" style="padding-bottom:12px">3D-тело: <a href="https://github.com/Charleeh/ecorche">Écorché</a>, CC BY-SA 4.0, на основе BodyParts3D © The Database Center for Life Science, CC BY 4.0, и Z-Anatomy, Gauthier Kervyn, CC BY-SA 4.0. Модель упрощена для телефона, у косых мышц живота убрана передняя пластина, чтобы был виден пресс. Рисунки упражнений: <a href="https://github.com/everkinetic/data">Everkinetic</a>, цветная версия <a href="https://github.com/ABaiMate/open-exercise-muscles">open-exercise-muscles</a>, CC BY-SA 4.0, кадры объединены попарно. Схемы растяжек нарисованы для этого приложения. 3D-движок three.js, MIT.</p></details>
  <p class="s">${store.synced?'Данные сохраняются в вашем личном разделе и видны только вам на всех устройствах.':'Данные сохраняются на этом устройстве.'}</p>
  ${window.OFFLINE?`<p class="note" id="offst">${offText()}</p>`:''}
  <details><summary>Перенести данные в другую версию</summary><div class="stack" style="padding-bottom:12px"><p class="s">Скопируйте данные здесь, откройте этот же раздел в другой версии приложения, вставьте и нажмите «Загрузить». Если запись есть в обеих, останется более новая.</p><button class="btn alt full" data-a="dump">Скопировать мои данные</button><label class="f">Данные из другой версии<textarea id="mv" rows="4" autocomplete="off" spellcheck="false" style="font:16px/1.4 inherit;width:100%;border-radius:10px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);padding:10px"></textarea></label><button class="btn full" data-a="merge">Загрузить</button></div></details>
  <button class="link" data-a="wipe" style="color:var(--redt)">Удалить все мои данные</button></div>`}
Object.assign(A,{sex:v=>{setU({sex:v,sample:false});render(true)},act:v=>{setU({activity:+v,sample:false});render(true)},
  prof:(v,t)=>{const x=num(v),{k,lo,hi}=t.dataset;if(x==null||x<+lo||x>+hi){toast(`Введите число от ${lo} до ${hi}`);t.value=nf(U()[k],1);return}setU({[k]:x,sample:false});toast('Сохранено')},
  saveP:()=>{setU({sample:false});render(true);toast('Сохранено')},
  dump:async()=>{const s=store.dump();try{await navigator.clipboard.writeText(s);toast('Скопировано')}catch{const e=$('mv');e.value=s;e.focus();e.select();toast('Выделено. Скопируйте текст из поля')}},
  merge:()=>{let n;try{n=store.merge($('mv').value.trim())}catch{return toast('Это не данные приложения. Скопируйте их целиком')}b3?.setFocus(focus());render();toast(n?'Загружено записей: '+n:'Новых данных нет')},
  wipe:(v,t)=>{if(!t.dataset.sure){t.dataset.sure=1;t.textContent='Точно удалить всё? Нажмите ещё раз';return}store.wipe();b3?.setFocus([]);render();toast('Данные удалены')}});
inbodyActions();

/* ---------- запуск ---------- */
go(location.hash.slice(1)||'body',false);
store.onSync(ch=>{if(ch&&!stackO.length&&!(document.activeElement?.matches?.('input')))render(true)});
addEventListener('resize',()=>{if(tab==='body')sheet(ui.h)});
(async()=>{const TOTAL=6144380,bar=$('loadb');
  try{b3=new Body3D($('cv'),pick);window.b3=b3;sheet(ui.h);b3.paused=tab!=='body';
    await b3.load('body.glb',n=>{bar.style.width=Math.min(100,n/TOTAL*100)+'%';$('loadt').textContent=`Загружаю тело: ${nf(n/1e6,1)} из 6,3 МБ`});
    $('load').remove();b3.setFocus(focus());if(ui.mid&&ui.mode==='muscle'){b3.setSel([ui.mid]);b3.lookAt([ui.mid],ui.side)}thumbs(document)
  }catch(e){console.error(e);$('load').innerHTML='<h2>3D-тело не загрузилось</h2><p class="s">Проверьте связь и откройте страницу снова. Список мышц и поиск работают.</p>'}
})();
