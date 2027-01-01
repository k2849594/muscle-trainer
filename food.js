// Питание: расчёт калорий и БЖУ, сборка меню. Значения продуктов: на 100 г, сухой или сырой вес, округлены по таблицам состава.
// id: [название, ккал, белки, жиры, углеводы, метки, шаг граммов, отдел магазина]
export const F = {
 chicken:['Куриная грудка',113,23,2,0,'meat',10,'Мясо и рыба'],turkey:['Филе индейки',115,23,2,0,'meat',10,'Мясо и рыба'],beef:['Говядина постная',150,21,7,0,'meat,red',10,'Мясо и рыба'],
 pork:['Свиная вырезка',142,21,6,0,'meat,red,pork',10,'Мясо и рыба'],mince:['Фарш из индейки',150,19,8,0,'meat',10,'Мясо и рыба'],
 salmon:['Лосось или форель',200,20,13,0,'fish',10,'Мясо и рыба'],cod:['Треска или минтай',78,17.5,.7,0,'fish',10,'Мясо и рыба'],tuna:['Тунец в собственном соку',110,25,1,0,'fish',10,'Мясо и рыба'],shrimp:['Креветки очищенные',90,20,1,0,'fish',10,'Мясо и рыба'],
 egg:['Яйцо куриное',150,12.6,10.5,.8,'egg',55,'Молочное и яйца'],white:['Белок яичный',50,11,.2,.7,'egg',35,'Молочное и яйца'],
 curd:['Творог 5%',121,17,5,3,'dairy',10,'Молочное и яйца'],yog:['Йогурт греческий 2%',73,9,2,4,'dairy',10,'Молочное и яйца'],milk:['Молоко 2,5%',53,3,2.5,4.8,'dairy',50,'Молочное и яйца'],kefir:['Кефир 1%',40,3,1,4,'dairy',50,'Молочное и яйца'],cheese:['Сыр 45%',350,25,27,0,'dairy',5,'Молочное и яйца'],whey:['Протеин сывороточный',390,78,6,7,'dairy',5,'Молочное и яйца'],
 tofu:['Тофу плотный',144,15,9,3,'soy',10,'Овощи и бобовые'],tempeh:['Темпе',190,19,11,8,'soy',10,'Овощи и бобовые'],soyiso:['Протеин гороховый',380,80,5,4,'',5,'Бакалея'],
 lentil:['Чечевица сухая',330,24,1.5,48,'',5,'Бакалея'],beans:['Фасоль варёная',110,8,.5,17,'',10,'Бакалея'],chick:['Нут варёный',155,8.5,2.6,24,'',10,'Бакалея'],
 buck:['Гречка сухая',340,12.6,3.3,64,'',5,'Бакалея'],rice:['Рис сухой',350,7,.8,78,'',5,'Бакалея'],oat:['Овсяные хлопья',365,12.5,6.5,61,'oat',5,'Бакалея'],pasta:['Макароны из твёрдых сортов',350,12.5,1.5,71,'gluten',5,'Бакалея'],bulgur:['Булгур сухой',345,12,1.5,70,'gluten',5,'Бакалея'],quinoa:['Киноа сухая',365,14,6,62,'',5,'Бакалея'],
 potato:['Картофель',77,2,.3,17,'',10,'Овощи и бобовые'],sweet:['Батат',86,1.6,.1,20,'',10,'Овощи и бобовые'],bread:['Хлеб цельнозерновой',235,10,3,41,'gluten',10,'Бакалея'],lavash:['Лаваш цельнозерновой',270,9,2,53,'gluten',10,'Бакалея'],cornbread:['Хлебцы гречневые',360,11,3,70,'',5,'Бакалея'],
 banana:['Банан',90,1.1,.3,21,'',10,'Фрукты'],apple:['Яблоко',50,.3,.2,11.5,'',10,'Фрукты'],berry:['Ягоды',45,.8,.4,9,'',10,'Фрукты'],
 olive:['Масло оливковое',890,0,99,0,'',1,'Бакалея'],butter:['Масло сливочное',740,.5,82,.8,'dairy',1,'Молочное и яйца'],nuts:['Орехи',620,18,55,12,'nuts',5,'Бакалея'],pb:['Арахисовая паста',600,25,50,16,'nuts',5,'Бакалея'],avo:['Авокадо',160,2,15,3,'',10,'Овощи и бобовые'],flax:['Семена льна или тыквы',540,24,44,14,'',5,'Бакалея'],
 veg:['Овощной салат',22,1,.2,4,'',10,'Овощи и бобовые'],broc:['Брокколи',34,2.8,.4,4.5,'',10,'Овощи и бобовые'],mix:['Овощная смесь',40,2,.3,7,'',10,'Овощи и бобовые'],tomato:['Помидоры и огурцы',18,.9,.2,3,'',10,'Овощи и бобовые'],spinach:['Шпинат',23,2.9,.4,2,'',10,'Овощи и бобовые']
};
// тип | название | источник белка | источник углеводов | источник жира | постоянная часть | как готовить
const R = `
b|Овсянка с протеином и ягодами|whey|oat|nuts|berry:100|Сварите хлопья на воде 5 минут, снимите с огня, вмешайте протеин. Добавьте ягоды и орехи.
b|Творог с бананом и орехами|curd|banana|nuts||Смешайте творог с нарезанным бананом, посыпьте орехами.
b|Омлет с хлебом и овощами|white|bread|olive|egg:110,tomato:150|Взбейте яйца с белками, жарьте под крышкой 5–6 минут. Подайте с хлебом и овощами.
b|Гречка с яйцом и шпинатом|white|buck|olive|egg:110,spinach:80|Отварите гречку 15 минут. Обжарьте шпинат, залейте яйцами и белками.
b|Йогурт с хлопьями и ягодами|yog|oat|nuts|berry:120|Залейте хлопья йогуртом на ночь, утром добавьте ягоды и орехи.
b|Тост с авокадо и тунцом|tuna|bread|avo|tomato:100|Разомните авокадо на хлебе, сверху тунец и помидоры.
b|Скрэмбл из тофу|tofu|bread|olive|tomato:150,spinach:50|Раскрошите тофу, обжарьте со шпинатом и куркумой 5 минут.
b|Овсянка с растительным протеином|soyiso|oat|flax|berry:100|Сварите хлопья, снимите с огня, вмешайте протеин, добавьте ягоды и семена.
b|Гречка с индейкой|turkey|buck|olive|tomato:150|Отварите гречку, индейку нарежьте и обжарьте 7–8 минут.
b|Рисовая каша с растительным протеином|soyiso|rice|flax|banana:80|Сварите рис до мягкости, вмешайте протеин и банан, посыпьте семенами.
l|Курица с рисом и брокколи|chicken|rice|olive|broc:150|Курицу запекайте 20 минут при 190 °C. Рис варите 15 минут, брокколи 4 минуты.
l|Говядина с гречкой|beef|buck|olive|veg:150|Тушите говядину с луком 60 минут или возьмите быстрый отруб и жарьте 8 минут.
l|Индейка с булгуром|turkey|bulgur|olive|mix:150|Обжарьте индейку с овощами 10 минут, смешайте с готовым булгуром.
l|Паста с курицей и томатами|chicken|pasta|olive|tomato:200|Отварите пасту. Курицу обжарьте, добавьте томаты, тушите 8 минут.
l|Лосось с картофелем|salmon|potato|olive|veg:150|Запекайте рыбу и дольки картофеля при 200 °C: картофель 30 минут, рыбу 15.
l|Чечевица с рисом и тофу|tofu|rice|olive|lentil:40,mix:150|Отварите чечевицу 20 минут и рис. Тофу обжарьте до корочки.
l|Боул с нутом и темпе|tempeh|quinoa|olive|chick:80,veg:150|Отварите киноа, обжарьте темпе, добавьте нут и овощи.
l|Свинина с картофелем|pork|potato|olive|veg:150|Вырезку обжарьте целиком 4 минуты с каждой стороны, доведите в духовке 12 минут.
l|Тунец с киноа и фасолью|tuna|quinoa|olive|beans:80,veg:150|Отварите киноа 15 минут, смешайте с тунцом, фасолью и овощами.
l|Омлет с картофелем и овощами|white|potato|olive|egg:110,mix:150|Отварите картофель, обжарьте с овощами, залейте яйцами.
d|Треска с картофелем|cod|potato|olive|broc:150|Запекайте рыбу 15 минут при 190 °C, картофель отварите.
d|Котлеты из индейки с гречкой|mince|buck|olive|veg:200|Сформируйте котлеты с луком, запекайте 20 минут при 190 °C.
d|Творог с ягодами|curd|berry|nuts|apple:120|Смешайте творог с фруктами и орехами. Быстрый ужин без готовки.
d|Курица с овощами и бататом|chicken|sweet|olive|mix:200|Запеките всё на одном противне 25 минут при 200 °C.
d|Креветки с рисом|shrimp|rice|olive|mix:200|Креветки жарьте 3 минуты, добавьте овощи и рис.
d|Ролл с курицей|chicken|lavash|avo|veg:150|Обжарьте курицу полосками, заверните с овощами и авокадо.
d|Тофу с гречкой и овощами|tofu|buck|olive|mix:200|Обжарьте тофу и овощи на сильном огне 7 минут, добавьте гречку.
d|Темпе с картофелем|tempeh|potato|olive|broc:200|Обжарьте темпе по 3 минуты с каждой стороны, подайте с картофелем.
l|Дал из чечевицы с рисом|lentil|rice|olive|mix:200|Варите чечевицу с луком и куркумой 20 минут, подайте с рисом.
l|Нут с киноа и овощами|chick|quinoa|olive|veg:200|Отварите киноа, смешайте с нутом, овощами и лимоном.
d|Чечевица с гречкой и брокколи|lentil|buck|flax|broc:200|Отварите чечевицу и гречку вместе 20 минут, добавьте брокколи и семена.
d|Фасоль с картофелем и томатами|beans|potato|olive|mix:200|Потушите фасоль с овощной смесью 15 минут, подайте с картофелем.
d|Лосось с рисом|salmon|rice|olive|broc:150|Жарьте рыбу 4 минуты с каждой стороны, подайте с рисом.
d|Яйца с фасолью и овощами|white|beans|olive|egg:110,veg:200|Потушите фасоль с томатами, вбейте яйца, накройте на 5 минут.
s|Протеиновый коктейль с бананом|whey|banana|nuts||Взбейте протеин с водой и бананом, орехи отдельно.
s|Йогурт с яблоком|yog|apple|nuts||Нарежьте яблоко в йогурт, добавьте орехи.
s|Творог с хлебцами|curd|cornbread|flax|tomato:80|Намажьте творог на хлебцы, добавьте овощи и семена.
s|Бутерброд с индейкой|turkey|bread|avo|tomato:80|Отварная или запечённая индейка, хлеб, авокадо, овощи.
s|Растительный коктейль|soyiso|banana|flax||Взбейте протеин с водой и бананом, семена добавьте в стакан.
s|Тунец на хлебцах|tuna|cornbread|avo|tomato:80|Смешайте тунец с авокадо, разложите на хлебцы.
`;
export const MEALS = R.trim().split('\n').map((l,id)=>{const [t,name,p,c,f,fix,how]=l.split('|');
  return {id,t,name,p,c,f,fix:fix?fix.split(',').map(x=>{const [k,g]=x.split(':');return [k,+g]}):[],how}});
export const EXCL={dairy:'Молочное',egg:'Яйца',fish:'Рыба и морепродукты',red:'Красное мясо',pork:'Свинина',gluten:'Глютен',nuts:'Орехи',soy:'Соя'};
export const DIETS={any:'Обычное',veg:'Вегетарианское',vegan:'Веганское'};
const tags=m=>[m.p,m.c,m.f,...m.fix.map(x=>x[0])].flatMap(k=>F[k][5].split(',').filter(Boolean));
export function mealOk(m,n){
  const t=tags(m),bad=[...n.excl];
  if(bad.includes('gluten'))bad.push('oat');      // обычная овсянка содержит следы глютена
  if(n.diet!=='any')bad.push('meat','fish'); if(n.diet==='vegan')bad.push('egg','dairy');
  return !t.some(x=>bad.includes(x));
}
export const ACT={1:['Сидячая работа, мало хожу',1.3],2:['Хожу 5–8 тысяч шагов',1.4],3:['Много на ногах',1.55],4:['Физическая работа',1.75]};

export function targets(u,body,trainDays){
  // База: обмен из InBody → по безжировой массе (Katch–McArdle) → Mifflin–St Jeor
  const w=body?.weight||u.weight;let bmr,src;
  const ffm=body?.ffm||(body?.weight&&body?.pbf!=null?body.weight*(1-body.pbf/100):null);
  if(body?.bmr){bmr=body.bmr;src='обмен из вашего InBody'}
  else if(ffm){bmr=370+21.6*ffm;src='безжировая масса из InBody'}
  else{bmr=10*w+6.25*u.height-5*u.age+(u.sex==='f'?-161:5);src='формула Миффлина – Сан-Жеора'}
  const tdee=bmr*ACT[u.activity][1]+trainDays*300/7;
  const bmi=w/(u.height/100)**2,warn=[];
  let k={mass:1.1,strength:1.05,endurance:1,fatloss:.8}[u.goal];
  if(u.goal==='mass'&&u.level===3)k=1.06;
  if(k<1&&(u.age<18||bmi<18.5)){k=1;warn.push(u.age<18?'До 18 лет дефицит калорий подбирает врач, поэтому здесь поддержание.':'Вес ниже нормы, поэтому дефицит не применяется.')}
  let kcal=tdee*k;if(kcal<bmr){kcal=bmr;warn.push('Калории подняты до уровня базового обмена: ниже опускаться не стоит.')}
  // белок считаем от веса, но при высоком весе ограничиваем ИМТ 27
  const pw=Math.min(w,27*(u.height/100)**2);
  const pg={mass:1.8,strength:1.8,endurance:1.5,fatloss:2.1}[u.goal];
  let p=pg*pw;if(u.kidney){p=Math.min(p,.8*pw);warn.push('При болезни почек норму белка определяет врач. Здесь стоит осторожное значение 0,8 г/кг.')}
  const f=Math.max(.8*pw,kcal*.3/9);let c=(kcal-p*4-f*9)/4;
  if(c<100){c=100;kcal=p*4+f*9+c*4}
  const rate={mass:'+0,25–0,5% веса в неделю',strength:'вес стабилен или растёт медленно',endurance:'вес стабилен',fatloss:'−0,5–1% веса в неделю'}[u.goal];
  return {kcal:Math.round(kcal/10)*10,p:Math.round(p),f:Math.round(f),c:Math.round(c),bmr:Math.round(bmr),tdee:Math.round(tdee/10)*10,src,warn,rate:k===1&&u.goal==='fatloss'?'вес стабилен':rate,water:Math.round(w*.033*10)/10,bmi};
}
const mac=(k,g)=>[1,2,3,4].map(i=>F[k][i]*g/100);      // ккал, Б, Ж, У
const step=(k,g)=>Math.max(0,Math.round(g/F[k][6])*F[k][6]);
export const sum=items=>items.reduce((a,[k,g])=>mac(k,g).map((x,i)=>x+a[i]),[0,0,0,0]);
const CAP={olive:25,nuts:45,butter:20,pb:40,avo:150,flax:40,whey:60,soyiso:60,curd:350,yog:450,banana:220,apple:250,berry:250,potato:420,sweet:380,beans:300,white:280,buck:130,rice:130,oat:110,pasta:140,bulgur:130,quinoa:120,bread:160,lavash:140,cornbread:70,lentil:130,chick:350,tofu:300,tempeh:250,beef:250,chicken:280};
const MIN={chicken:90,turkey:80,beef:100,pork:100,mince:100,salmon:100,cod:130,tuna:80,shrimp:130,tofu:100,tempeh:80,curd:120,yog:150,lentil:50,chick:120,beans:150,whey:15,soyiso:15,white:35};
export function portion(m,t,big=1,small=1){                     // t = {p,f,c} на приём пищи
  const fx=sum(m.fix);let a=100,b=60,d=8;
  for(let i=0;i<40;i++){                          // решаем 3 уравнения по очереди, граммы не отрицательные
    const g=(need,k,i1,others)=>Math.min((CAP[k]||400)*big,Math.max(0,(need-others.reduce((s,[q,x])=>s+F[q][i1]*x/100,0))/(F[k][i1]/100||1)));
    a=g(t.p-fx[1],m.p,2,[[m.c,b],[m.f,d]]);b=g(t.c-fx[3],m.c,4,[[m.p,a],[m.f,d]]);d=g(t.f-fx[2],m.f,3,[[m.p,a],[m.c,b]]);
  }
  a=Math.max(a,(MIN[m.p]||0)*small);
  return [[m.p,step(m.p,a)],[m.c,step(m.c,b)],...m.fix,[m.f,step(m.f,d)]].filter(x=>x[1]>0);
}
const SHARE={3:['b','l','d'],4:['b','l','s','d'],5:['b','s','l','s','d']},W={b:.27,l:.33,d:.28,s:.17};
export const MEALNAME={b:'Завтрак',l:'Обед',d:'Ужин',s:'Перекус'};
export function makeMenu(t,n){
  const pool={},days=[];for(const k of 'blds')pool[k]=MEALS.filter(m=>m.t===k&&mealOk(m,n));
  const any=MEALS.filter(m=>mealOk(m,n));const seq=SHARE[n.meals];
  for(let d=0;d<7;d++){let si=0;days.push(seq.map((k,i)=>{const l=pool[k].length?pool[k]:any;const id=l.length?l[(d+(k==='s'?si++*2:0)+(k==='d'?1:0))%l.length].id:null;return {k,id}}))}
  return {days,empty:!any.length};
}
export function solveDay(day,t){
  const tot=day.reduce((s,m)=>s+W[m.k],0);
  const big=Math.max(1,t.kcal/2600),small=Math.min(1,t.p/150);let goal={p:t.p,f:t.f,c:t.c};const run=()=>day.map(m=>m.id==null?null:portion(MEALS[m.id],{p:goal.p*W[m.k]/tot,f:goal.f*W[m.k]/tot,c:goal.c*W[m.k]/tot},big,small));
  let it=run();                                   // одна-две поправки, если продукты сами несут лишние жиры или углеводы
  for(let i=0;i<4;i++){const s=sum(it.filter(Boolean).flat());goal={p:Math.max(10,goal.p+(t.p-s[1])*.7),f:Math.max(5,goal.f+(t.f-s[2])*.7),c:Math.max(10,goal.c+(t.c-s[3])*.7)};it=run()}
  // если порции упёрлись в разумный предел, добираем углеводы фруктами, а белок коктейлем
  let s=sum(it.filter(Boolean).flat());const at=Math.max(0,day.findIndex(m=>m.k==='s'));
  const add=(k,g)=>{const o=it[at]?.find(x=>x[0]===k);if(F[k][7]==='Фрукты')g=Math.min(g,350-(o?o[1]:0));g=step(k,g);if(g>0&&it[at]){it[at]=o?it[at].map(x=>x===o?[k,x[1]+g]:x):[...it[at],[k,g]];s=sum(it.filter(Boolean).flat())}};
  if(t.p-s[1]>10)add('soyiso',Math.min(50,(t.p-s[1])/.8));
  for(const [k,cap] of [['banana',150],['cornbread',60],['apple',200],['cornbread',60]])if(t.c-s[3]>12)add(k,Math.min(cap*big,(t.c-s[3])/(F[k][4]/100)));
  return {items:it,total:s};
}
export function shopping(menu,t){
  const g={};menu.days.forEach(d=>solveDay(d,t).items.filter(Boolean).flat().forEach(([k,x])=>g[k]=(g[k]||0)+x));
  const by={};for(const k in g)(by[F[k][7]]??=[]).push([k,g[k]]);return by;
}
export const alternatives=(k,id,n)=>MEALS.filter(m=>m.t===k&&m.id!==id&&mealOk(m,n));
export const grams=(k,g)=>k==='egg'?`${Math.round(g/55)} шт.`:k==='white'?`${Math.round(g/35)} шт.`:k==='milk'||k==='kefir'?`${g} мл`:g>=1000?`${(g/1000).toFixed(1).replace('.',',')} кг`:`${g} г`;
