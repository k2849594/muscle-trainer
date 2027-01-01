// Хранилище: сразу на устройстве (localStorage), затем в личной базе приложения, чтобы данные были на всех устройствах.
// Каждая запись: ключ → {t: время, v: значение, del?: удалено}
const KEY='trainer.v1';let map={},db=null,base='',subs=[],chain=Promise.resolve();
try{map=JSON.parse(localStorage.getItem(KEY)||'{}')}catch{map={}}
const local=()=>{try{localStorage.setItem(KEY,JSON.stringify(map))}catch{}};
const push=k=>{if(!db)return;const r=map[k];chain=chain.then(()=>db.doc(base+'/'+k).set({t:r.t,del:!!r.del,json:JSON.stringify(r.v??null)})).catch(()=>{})};
const timers={};
export const store={
  synced:false,
  get:(k,d)=>map[k]&&!map[k].del?map[k].v:d,
  set(k,v){map[k]={t:Date.now(),v};local();clearTimeout(timers[k]);timers[k]=setTimeout(()=>push(k),700)},
  del(k){map[k]={t:Date.now(),del:true};local();push(k)},
  list:p=>Object.keys(map).filter(k=>k.startsWith(p)&&!map[k].del).map(k=>({key:k,...map[k].v})),
  onSync:f=>subs.push(f),
  wipe(){for(const k in map)this.del(k)},
  // перенос между версиями: весь дневник одной строкой, при вставке остаётся более новая запись
  dump:()=>JSON.stringify({trainer:1,map}),
  merge(txt){const o=JSON.parse(txt);if(o?.trainer!==1||!o.map||typeof o.map!=='object')throw new Error('format');let n=0;
    for(const [k,r] of Object.entries(o.map)){if(!/^(profile|params|nutri|focus|plan|week|draft|menu|shop|log-\d+|inbody-\d+)$/.test(k)||!r||!Number.isFinite(r.t)||(map[k]&&map[k].t>=r.t))continue;map[k]={t:r.t,v:r.v,...(r.del?{del:true}:{})};push(k);n++}
    local();return n}
};
addEventListener('pagehide',()=>{for(const k in timers){clearTimeout(timers[k])}});
(async()=>{
  const c=window.claude;if(!c?.use)return;
  try{
    const [d,u]=await Promise.all([c.use('db'),c.use('user')]);if(!d||!u)return;
    const id=await u.id();if(!id)return;const b='data/users/'+id;
    const snap=await d.collection(b).get();if(snap.metadata?.fromCache)return;
    db=d;base=b;let changed=false;const seen={};
    for(const s of snap.docs){const r=s.data();seen[s.id]=r.t;if(!map[s.id]||map[s.id].t<r.t){let v=null;try{v=JSON.parse(r.json)}catch{continue}map[s.id]={t:r.t,v,...(r.del?{del:true}:{})};changed=true}}
    local();for(const k in map)if(!seen[k]||seen[k]<map[k].t)push(k);
    store.synced=true;subs.forEach(f=>f(changed));
  }catch(e){console.warn('sync off',e?.code||e?.message)}
})();
