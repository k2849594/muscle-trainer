// 3D-тело: загрузка модели, выбор касанием, подсветка, камера.
import * as T from './vendor/three.js';
import {MUSCLES,M} from './muscles.js';
import {VIEW} from './views.js';

const byMesh={};for(const m of MUSCLES)for(const n of m.meshes)byMesh[n]=m.id;
const WALL=new Set(['transversus','int_obl','intercost','pec_minor']); // стенки туловища: не заслоняют глубокие мышцы
const norm=n=>n.toLowerCase().replace(/\b(left|right) /,'');

export class Body3D{
  constructor(canvas,onPick){
    this.canvas=canvas;this.onPick=onPick;this.parts=[];this.of={};this.layer=0;this.sel=[];this.sec=[];this.focus=[];this.pad={top:0,bottom:0,right:0};
    const r=this.r=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
    r.setPixelRatio(Math.min(devicePixelRatio||1,2));
    const s=this.scene=new T.Scene();
    s.add(new T.HemisphereLight(0xffffff,0xc9b8b2,1.7));
    const k=new T.DirectionalLight(0xffffff,2.1),f=new T.DirectionalLight(0xdfe6ff,.9);
    this.rig=new T.Group();k.position.set(-1.6,2.2,2.4);f.position.set(2.4,.6,-1);this.rig.add(k,f,k.target,f.target);s.add(this.rig);
    this.cam=new T.PerspectiveCamera(26,1,.05,30);
    const c=this.ctl=new T.OrbitControls(this.cam,canvas);
    c.enableDamping=true;c.dampingFactor=.12;c.minDistance=.45;c.maxDistance=6;c.minPolarAngle=.35;c.maxPolarAngle=2.5;c.rotateSpeed=.75;c.zoomSpeed=.9;
    c.addEventListener('change',()=>this.dirty=true);c.addEventListener('start',()=>{this.tween=null});
    this.mat={
      base:new T.MeshStandardMaterial({vertexColors:true,roughness:.58}),
      dim:this.dimMat(),
      sel:new T.MeshStandardMaterial({color:0x1f45ff,roughness:.45,emissive:0x0a1a90,emissiveIntensity:.35}),
      sec:new T.MeshStandardMaterial({color:0x8ea3ff,roughness:.55}),
      focus:new T.MeshStandardMaterial({color:0xf0a800,roughness:.5}),
      ghost:new T.MeshStandardMaterial({color:0xb9a9a5,transparent:true,opacity:.1,depthWrite:false,roughness:1}),
      bone:new T.MeshStandardMaterial({vertexColors:true,roughness:.7})
    };
    this.tap();this.resize();new ResizeObserver(()=>this.resize()).observe(canvas.parentElement);
    const loop=t=>{requestAnimationFrame(loop);if(document.hidden||this.paused)return;this.step(t);this.ctl.update();if(this.dirty){this.dirty=false;this.draw()}};requestAnimationFrame(loop);
  }
  dimMat(){                                            // приглушённый «гипсовый» вид для невыбранных мышц
    const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.75});
    m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat g=dot(diffuseColor.rgb,vec3(.45,.4,.15));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34+g*.8,.33+g*.78,.33+g*.77),.84);')};
    return m;
  }
  async load(url,progress){
    const res=await fetch(url);if(!res.ok)throw new Error('HTTP '+res.status);
    let buf;
    if(res.body?.getReader){const rd=res.body.getReader(),ch=[];let n=0;for(;;){const {done,value}=await rd.read();if(done)break;ch.push(value);n+=value.length;progress?.(n)}
      const u=new Uint8Array(n);let o=0;for(const c of ch){u.set(c,o);o+=c.length}buf=u.buffer}
    else buf=await res.arrayBuffer();
    const g=await new T.GLTFLoader().parseAsync(buf,'');
    this.root=g.scene;const add=[];
    g.scene.traverse(o=>{if(!o.isMesh)return;const e=o.userData.n?o.userData:o.parent.userData;
      if(e.n==='skeleton'){o.material=this.mat.bone;this.bones=o;return}
      const id=byMesh[norm(e.n)];
      const reg=(mesh,side)=>{mesh.userData={id,deep:e.l==='d',side};mesh.material=this.mat.base;this.parts.push(mesh);if(id)(this.of[id]??=[]).push(mesh)};
      reg(o,e.m?1:0);
      if(e.m){const r=new T.Mesh(o.geometry);r.scale.set(-1,1,1);add.push([o.parent,r]);reg(r,-1)}
    });
    add.forEach(([p,r])=>p.add(r));
    this.scene.add(g.scene);
    g.scene.updateMatrixWorld(true);
    for(const p of this.parts){p.geometry.computeBoundingBox();p.geometry.computeBoundingSphere();p.userData.box=new T.Box3().setFromObject(p)}
    // мягкая тень под стопами
    const sh=new T.Mesh(new T.CircleGeometry(.55,48),new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;void main(){float d=length(v);gl_FragColor=vec4(.1,.05,.05,.32*pow(max(0.,1.-d),1.6));}'}));
    sh.rotation.x=-Math.PI/2;sh.position.y=-.002;this.shadow=sh;this.scene.add(sh);
    this.ready=true;this.paint();this.home(0,true);
  }
  resize(){const p=this.canvas.parentElement,w=p.clientWidth,h=p.clientHeight;if(!w||!h)return;this.w=w;this.h=h;this.r.setSize(w,h,false);this.view()}
  setPad(p){Object.assign(this.pad,p);this.view()}
  view(){                                              // центр сцены — середина свободного от панелей места
    const {w,h,pad}=this;if(!w)return;this.cam.aspect=w/h;
    this.cam.setViewOffset(w,h,pad.right/2,(pad.bottom-pad.top)/2,w,h);this.cam.updateProjectionMatrix();this.dirty=true}
  free(){return {w:Math.max(120,this.w-this.pad.right),h:Math.max(140,this.h-this.pad.top-this.pad.bottom)}}
  draw(){this.rig.quaternion.setFromAxisAngle(new T.Vector3(0,1,0),this.ctl.getAzimuthalAngle());this.r.render(this.scene,this.cam)}
  setLayer(l){this.layer=l;this.paint()}
  setSel(sel,sec=[]){this.sel=sel;this.sec=sec;this.paint()}
  setFocus(f){this.focus=f;this.paint()}
  paint(){
    if(!this.ready)return;
    const S=new Set(this.sel),C=new Set(this.sec),F=new Set(this.focus),any=S.size>0;
    const deepSel=[...S,...C].some(id=>(this.of[id]||[]).some(m=>m.userData.deep));
    for(const m of this.parts){const {id,deep}=m.userData;let t='base';m.visible=true;
      if(id&&S.has(id))t='sel';else if(id&&C.has(id))t='sec';
      else if(this.layer===1&&!deep)m.visible=false;
      else if(any)t=deepSel&&(!deep||WALL.has(id))?'ghost':'dim';
      else if(id&&F.has(id))t='focus';
      m.material=this.mat[t];m.renderOrder=t==='ghost'?2:0}
    this.dirty=true;
  }
  boxOf(ids,side){const b=new T.Box3();for(const id of ids)for(const m of this.of[id]||[])if(!side||m.userData.side===side||m.userData.side===0)b.union(m.userData.box);return b}
  has(id){return !!this.of[id]}
  // Кадр: куда смотреть, чтобы мышцы были видны
  shot(ids,side,fw,fh,zoom=1.55){
    ids=ids.filter(i=>this.of[i]);if(!ids.length)return null;
    let b=this.boxOf(ids);const wide=b.max.x-b.min.x>.42;
    const limb=wide&&!['chest','back','traps','abs','lowback'].includes(M[ids[0]].group);
    if(limb){side=side||1;b=this.boxOf(ids,side)}
    const c=b.getCenter(new T.Vector3()),z=b.getSize(new T.Vector3());
    let az=(VIEW[ids[0]]||0)*Math.PI/180;
    if(limb){if(side<0)az=-az}else if(Math.abs(az)<1)az=.0;else if(Math.abs(az)>2.1)az=Math.PI;
    const t=Math.tan(this.cam.fov*Math.PI/360),asp=fw/fh,width=Math.hypot(z.x*Math.cos(az),z.z*Math.sin(az));
    const need=Math.max(z.y/2,width/2/asp,.07)*zoom/t*(this.h?this.h/fh:1);
    return {c,az,pol:1.45,d:Math.min(5.2,Math.max(.55,need))};
  }
  goto(s,now){if(!s)return;const o=this.ctl,a0=o.getAzimuthalAngle();let da=(s.az-a0)%(2*Math.PI);if(da>Math.PI)da-=2*Math.PI;if(da<-Math.PI)da+=2*Math.PI;
    const from={c:o.target.clone(),az:a0,pol:o.getPolarAngle(),d:this.cam.position.distanceTo(o.target)};
    const place=k=>{const c=from.c.clone().lerp(s.c,k),az=from.az+da*k,p=from.pol+(s.pol-from.pol)*k,d=from.d+(s.d-from.d)*k;
      o.target.copy(c);this.cam.position.set(c.x+d*Math.sin(p)*Math.sin(az),c.y+d*Math.cos(p),c.z+d*Math.sin(p)*Math.cos(az));this.cam.lookAt(c);this.dirty=true};
    if(now||matchMedia('(prefers-reduced-motion:reduce)').matches){place(1);this.tween=null}else this.tween={t0:performance.now(),place}}
  step(t){if(!this.tween)return;const k=Math.min(1,(t-this.tween.t0)/650);if(k<0)return;this.tween.place(1-(1-k)**3);if(k===1)this.tween=null}
  lookAt(ids,side){const f=this.free();this.goto(this.shot(ids,side,f.w,f.h))}
  home(az=0,now){const f=this.free(),t=Math.tan(this.cam.fov*Math.PI/360);
    this.goto({c:new T.Vector3(0,.87,0),az,pol:1.5,d:Math.min(6,Math.max(1.0,.44/(f.w/f.h))/t*(this.h/f.h))},now)}
  flip(){const a=this.ctl.getAzimuthalAngle(),c=this.ctl.target.clone();
    this.goto({c,az:Math.abs(a)>Math.PI/2?0:Math.PI,pol:this.ctl.getPolarAngle(),d:this.cam.position.distanceTo(c)});}
  tap(){let s=null;const c=this.canvas;
    c.addEventListener('pointerdown',e=>{s=s?{multi:true}:{x:e.clientX,y:e.clientY,t:e.timeStamp,id:e.pointerId}});
    c.addEventListener('pointercancel',()=>s=null);
    c.addEventListener('pointerup',e=>{const a=s;s=null;if(!a||a.multi||Math.hypot(e.clientX-a.x,e.clientY-a.y)>9||e.timeStamp-a.t>600||!this.ready)return;
      const b=c.getBoundingClientRect();this.pick((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2)})}
  // Возвращает все мышцы под пальцем, от ближней к глубокой
  pick(x,y){
    const ray=new T.Raycaster(),px=2/this.w,py=2/this.h;let hits=[];
    const pool=this.parts.filter(m=>m.userData.id&&(this.layer===0||m.userData.deep));
    for(const [dx,dy] of [[0,0],[10,0],[-10,0],[0,10],[0,-10]]){ // промах на тонкой мышце: ищем рядом
      ray.setFromCamera(new T.Vector2(x+dx*px,y+dy*py),this.cam);hits=ray.intersectObjects(pool,false);if(hits.length)break}
    if(!hits.length)return this.onPick(null);
    const d0=hits[0].distance,ids=[];for(const h of hits)if(h.distance-d0<.16&&!ids.includes(h.object.userData.id))ids.push(h.object.userData.id);
    this.onPick(ids.slice(0,6),hits[0].object.userData.side||Math.sign(hits[0].point.x)||1);
  }
  // Картинка «что работает» для карточки упражнения
  snapshot(sel,sec,size=300){
    if(!this.ready)return null;
    const keep={sel:this.sel,sec:this.sec,layer:this.layer,pos:this.cam.position.clone(),tar:this.ctl.target.clone(),h:this.h,tween:this.tween};
    const shown=sel.filter(i=>this.of[i]);if(!shown.length)return null;
    this.layer=0;this.setSel(shown,sec);this.h=size;
    const s=this.shot(shown,1,size,size,2.1);s.d=Math.max(s.d,1.5);
    this.r.setPixelRatio(1);this.r.setSize(size,size,false);this.cam.clearViewOffset();this.cam.aspect=1;this.cam.updateProjectionMatrix();
    this.cam.position.set(s.c.x+s.d*Math.sin(s.az),s.c.y+s.d*.1,s.c.z+s.d*Math.cos(s.az));this.cam.lookAt(s.c);this.cam.updateMatrixWorld();
    this.rig.rotation.set(0,s.az,0);this.r.render(this.scene,this.cam);
    const c=document.createElement('canvas');c.width=c.height=size;c.getContext('2d').drawImage(this.r.domElement,0,0,size,size);
    this.h=keep.h;this.layer=keep.layer;this.cam.position.copy(keep.pos);this.ctl.target.copy(keep.tar);this.cam.lookAt(keep.tar);
    this.r.setPixelRatio(Math.min(devicePixelRatio||1,2));this.r.setSize(this.w,this.h,false);this.view();this.setSel(keep.sel,keep.sec);this.draw();
    return c.toDataURL('image/webp',.85);
  }
}
