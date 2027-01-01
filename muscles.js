// Справочник мышц. Поля строки:
// id | название | латынь | группа | меши модели | что делает | начало → прикрепление | упражнения (лучшие первыми) | совет
export const GROUPS = {
  chest:['Грудь','front'], back:['Спина','back'], traps:['Трапеции','back'], delts:['Плечи','front'], cuff:['Вращатели плеча','back'],
  biceps:['Бицепс','front'], triceps:['Трицепс','back'], forearm:['Предплечья','front'], hand:['Кисть','front'],
  abs:['Пресс','front'], lowback:['Разгибатели спины','back'], breath:['Дыхательные','front'],
  glutes:['Ягодицы','back'], hipflex:['Сгибатели бедра','front'], quads:['Квадрицепс','front'], hams:['Задняя поверхность бедра','back'],
  adductors:['Приводящие','front'], calves:['Икры','back'], shin:['Голень спереди и сбоку','front'], foot:['Стопа','front'],
  neck:['Шея','front'], face:['Лицо и челюсть','front']
};
const RAW = `
pec_up|Большая грудная, верх|Pectoralis major, pars clavicularis|chest|clavicular part of pectoralis major|Поднимает руку вперёд и сводит её к центру. Даёт объём под ключицами.|Ключица → плечевая кость|db_incline,bb_incline,incline_m,cable_fly_inc,pushup_feet|Угол скамьи 15–30°. При большем наклоне работу забирают передние дельты.
pec_mid|Большая грудная, середина|Pectoralis major, pars sternocostalis|chest|sternocostal part of pectoralis major|Сводит руку перед грудью. Главная мышца любого горизонтального жима.|Грудина и рёбра → плечевая кость|bb_bench,db_bench,chest_press,pecdeck,cable_cross,db_fly,pushup,band_fly|Сочетайте один жим и одно сведение: жим даёт нагрузку, сведение растягивает мышцу под весом.
pec_low|Большая грудная, низ|Pectoralis major, pars abdominalis|chest|abdominal part of pectoralis major|Опускает и сводит руку. Формирует нижний контур груди.|Влагалище прямой мышцы живота → плечевая кость|dips,bb_decline,cable_cross,pullover|На брусьях наклоните корпус вперёд: так работает грудь, а не только трицепс.
pec_minor|Малая грудная|Pectoralis minor|chest|pectoralis minor|Тянет лопатку вперёд и вниз, помогает вдоху.|Рёбра 3–5 → клювовидный отросток лопатки|dips,pullover,pushup|Часто бывает укорочена при сидячей работе. После тренировки груди растягивайте её в дверном проёме 2 × 30 секунд.
subclavius|Подключичная|Subclavius|chest|subclavius|Стабилизирует ключицу.|Первое ребро → ключица|pushup,dips|Отдельно не тренируется. Работает как стабилизатор в жимах и отжиманиях.
serratus|Передняя зубчатая|Serratus anterior|chest|serratus anterior|Прижимает лопатку к рёбрам и поворачивает её, когда рука идёт вверх.|Рёбра 1–9 → край лопатки|pushup_plus,pullover,ohp_db,plank|В верхней точке отжимания дотолкнитесь от пола ещё на 2–3 см. Это и есть её работа.

lat|Широчайшая|Latissimus dorsi|back|latissimus dorsi|Тянет руку вниз и назад. Создаёт ширину спины.|Грудные и поясничные позвонки, таз → плечевая кость|pullup,latpull,vbar_pull,chinup,bb_row,cable_row,db_row,straight_pd,band_pd|Начинайте тягу с опускания лопаток и ведите локти к тазу, а не кисти к груди.
teres_major|Большая круглая|Teres major|back|teres major|Помогает широчайшей: приводит руку и вращает её внутрь.|Лопатка → плечевая кость|latpull,pullup,straight_pd,db_row|Растёт от тех же вертикальных тяг, что и широчайшая. Отдельный день ей не нужен.
rhomb_major|Большая ромбовидная|Rhomboid major|back|rhomboid major|Сводит лопатки.|Позвонки T2–T5 → лопатка|cable_row,bb_row,body_row,facepull,rear_fly_db|Задерживайте сведённые лопатки на секунду в каждом повторении тяги.
rhomb_minor|Малая ромбовидная|Rhomboid minor|back|rhomboid minor|Сводит и слегка приподнимает лопатки.|Позвонки C7–T1 → лопатка|cable_row,body_row,facepull,bb_row|Работает вместе с большой ромбовидной.
serr_post_s|Верхняя задняя зубчатая|Serratus posterior superior|breath|serratus posterior superior|Считается, что приподнимает рёбра на вдохе.|Позвонки C7–T3 → рёбра 2–5|breath|Силовых упражнений для неё нет. Она включается при глубоком вдохе.
serr_post_i|Нижняя задняя зубчатая|Serratus posterior inferior|breath|serratus posterior inferior|Считается, что опускает нижние рёбра на выдохе.|Позвонки T11–L2 → рёбра 9–12|breath|Силовых упражнений для неё нет. Она включается при полном выдохе.

trap_up|Трапеция, верх|Trapezius, pars descendens|traps|descending part of trapezius|Поднимает плечи и лопатки, разгибает шею.|Затылок и шея → ключица|shrug_db,shrug_bb,farmer,deadlift|Поднимайте плечи строго вверх, без вращения. Пауза 1 секунда вверху.
trap_mid|Трапеция, середина|Trapezius, pars transversa|traps|transverse part of trapezius|Сводит лопатки. Даёт толщину верха спины.|Позвонки C7–T3 → акромион лопатки|facepull,cable_row,bb_row,rear_fly_db,body_row|Тяните к верху живота с разведёнными локтями, чтобы сместить работу с широчайших.
trap_low|Трапеция, низ|Trapezius, pars ascendens|traps|ascending part of trapezius|Опускает лопатку и поворачивает её при подъёме руки.|Позвонки T4–T12 → ость лопатки|y_raise,facepull,latpull,pullup|Важна для здоровья плеч. Берите лёгкий вес и 12–20 повторений.
lev_scap|Поднимающая лопатку|Levator scapulae|neck|levator scapulae|Поднимает лопатку и наклоняет шею.|Позвонки C1–C4 → верхний угол лопатки|shrug_db,farmer,neck_side|Часто перенапряжена от работы за столом. Чаще ей нужна растяжка, а не дополнительная нагрузка.

delt_front|Передняя дельта|Deltoideus, pars clavicularis|delts|clavicular part of deltoid|Поднимает руку вперёд, помогает в каждом жиме.|Ключица → плечевая кость|ohp_db,ohp_bb,ohp_m,arnold,front_raise,pike|Обычно хватает жимов. Отдельные подъёмы вперёд нужны, только если она заметно отстаёт.
delt_side|Средняя дельта|Deltoideus, pars acromialis|delts|acromial part of deltoid|Отводит руку в сторону. Делает плечи шире.|Акромион → плечевая кость|lat_raise,cable_lat,ohp_db,ohp_m,arnold|Отстающую дельту грузите 2–3 раза в неделю, по 3–5 подходов на 10–20 повторений.
delt_rear|Задняя дельта|Deltoideus, pars spinalis|delts|spinal part of deltoid|Отводит руку назад. Уравновешивает плечо после жимов.|Ость лопатки → плечевая кость|rear_fly_db,rear_m,rear_cable,facepull,rear_band,body_row|Держите лопатки неподвижно и ведите движение локтем в сторону.

supraspin|Надостная|Supraspinatus|cuff|supraspinatus|Начинает отведение руки и удерживает головку плеча в суставе.|Лопатка → плечевая кость|ext_rot,lat_raise,cuban,y_raise|Тренируйте лёгким весом по 15–20 повторений. Боль сбоку плеча при подъёме руки — повод показаться врачу.
infraspin|Подостная|Infraspinatus|cuff|infraspinatus muscle|Вращает плечо наружу, защищает сустав.|Лопатка → плечевая кость|ext_rot,facepull,cuban,rear_fly_db|2–3 подхода наружного вращения два раза в неделю в конце тренировки.
teres_minor|Малая круглая|Teres minor|cuff|teres minor|Вращает плечо наружу.|Край лопатки → плечевая кость|ext_rot,facepull,cuban|Работает вместе с подостной.
subscap|Подлопаточная|Subscapularis|cuff|subscapularis|Вращает плечо внутрь, удерживает сустав спереди.|Передняя сторона лопатки → плечевая кость|int_rot,pullup,straight_pd|Самая крупная мышца вращательной манжеты. Много работает в тягах и жимах.

bic_long|Бицепс, длинная головка|Biceps brachii, caput longum|biceps|long head of biceps brachii|Сгибает локоть и разворачивает ладонь вверх. Формирует пик.|Лопатка, над суставом → лучевая кость|incline_curl,curl_bb,cable_curl,curl_db,chinup,band_curl|Лучше всего растягивается, когда локоть позади корпуса: сгибания на наклонной скамье.
bic_short|Бицепс, короткая головка|Biceps brachii, caput breve|biceps|short head of biceps brachii|Сгибает локоть и разворачивает ладонь вверх. Даёт толщину.|Клювовидный отросток лопатки → лучевая кость|preacher,curl_m,conc,curl_bb,curl_db,chinup,band_curl|Сильнее включается, когда локоть вынесен вперёд: скамья Скотта, концентрированные сгибания.
brachialis|Плечевая|Brachialis|biceps|brachialis|Самый сильный сгибатель локтя. Выталкивает бицепс и расширяет руку.|Плечевая кость → локтевая кость|hammer,rope_hammer,rev_curl,preacher,pullup|Нейтральный хват и медленное опускание, 3 секунды.
coracobr|Клювовидно-плечевая|Coracobrachialis|biceps|coracobrachialis|Приводит руку и поднимает её вперёд.|Клювовидный отросток → плечевая кость|cable_cross,front_raise,db_fly,pushup|Отдельно не тренируется: ей хватает сведений и жимов.

tri_long|Трицепс, длинная головка|Triceps brachii, caput longum|triceps|long head of triceps brachii|Разгибает локоть и отводит руку назад. Самая объёмная часть руки.|Лопатка, под суставом → локтевой отросток|oh_cable,oh_db,skull,rope_pd,tri_m,oh_band|Растёт лучше, когда рука поднята над головой: мышца работает в растянутом положении.
tri_lat|Трицепс, латеральная головка|Triceps brachii, caput laterale|triceps|lateral head of triceps brachii|Разгибает локоть. Видна сбоку как «подкова».|Плечевая кость → локтевой отросток|pushdown,rope_pd,close_bench,dips_tri,close_push,bench_dip|Прижмите локти к корпусу и полностью выпрямляйте руки.
tri_med|Трицепс, медиальная головка|Triceps brachii, caput mediale|triceps|medial head of triceps brachii|Разгибает локоть в любом положении руки.|Плечевая кость → локтевой отросток|close_bench,pushdown,tri_m,skull,close_push,bench_dip|Работает во всех разгибаниях. Особый приём не нужен.
anconeus|Локтевая|Anconeus|triceps|anconeus|Помогает разогнуть локоть и стабилизирует его.|Плечевая кость → локтевая кость|pushdown,rope_pd,close_bench|Отдельно не тренируется.

brachiorad|Плечелучевая|Brachioradialis|forearm|brachioradialis|Сгибает локоть при нейтральном хвате. Самая заметная мышца предплечья.|Плечевая кость → лучевая кость|hammer,rev_curl,rope_hammer,zottman|Сгибания обратным хватом 2–3 подхода после бицепса.
pron_teres|Круглый пронатор|Pronator teres|forearm|humeral head of pronator teres,ulnar head of pronator teres|Разворачивает ладонь вниз.|Плечевая и локтевая кости → лучевая кость|pron_sup,zottman,farmer|Вращения с гантелью, взятой за один край.
pron_quad|Квадратный пронатор|Pronator quadratus|forearm|pronator quadratus|Разворачивает ладонь вниз у запястья.|Локтевая кость → лучевая кость|pron_sup,zottman|Работает вместе с круглым пронатором.
supinator|Супинатор|Supinator|forearm|supinator|Разворачивает ладонь вверх.|Локтевая кость → лучевая кость|pron_sup,zottman,curl_db|Разворачивайте кисть наружу в верхней части подъёма гантели.
fcr|Лучевой сгибатель запястья|Flexor carpi radialis|forearm|flexor carpi radialis|Сгибает кисть и отводит её к большому пальцу.|Плечевая кость → основание кисти|wrist_curl,farmer,hang|12–20 повторений. Предплечья хорошо переносят частую работу.
palm_long|Длинная ладонная|Palmaris longus|forearm|palmaris longus|Помогает сгибать кисть. Примерно у каждого седьмого её нет, и это норма.|Плечевая кость → ладонный апоневроз|wrist_curl,farmer|Отдельно не тренируется.
fcu|Локтевой сгибатель запястья|Flexor carpi ulnaris|forearm|humeral head of flexor carpi ulnaris,ulnar head of flexor carpi ulnaris|Сгибает кисть и отводит её к мизинцу.|Плечевая и локтевая кости → кисть|wrist_curl,farmer,hang|Держит тяжёлую гантель от заваливания.
fds|Поверхностный сгибатель пальцев|Flexor digitorum superficialis|forearm|flexor digitorum superficialis,flexor digitorum superficialis (2)|Сгибает средние фаланги пальцев. Основа хвата.|Плечевая, локтевая, лучевая кости → пальцы|hang,farmer,grip,wrist_curl,deadlift|Вис на перекладине до отказа: 3 подхода в конце тренировки спины.
fdp|Глубокий сгибатель пальцев|Flexor digitorum profundus|forearm|flexor digitorum profundus|Сгибает кончики пальцев.|Локтевая кость → конечные фаланги|hang,farmer,grip|Лучше всего растёт от удержаний толстого грифа и висов.
fpl|Длинный сгибатель большого пальца|Flexor pollicis longus|forearm|flexor pollicis longus|Сгибает большой палец, замыкает хват.|Лучевая кость → большой палец|grip,farmer|Держите блин щипком за край 20–40 секунд.
ecrl|Длинный лучевой разгибатель запястья|Extensor carpi radialis longus|forearm|extensor carpi radialis longus|Разгибает кисть.|Плечевая кость → кисть|wrist_ext,rev_curl,zottman|Укрепление разгибателей снижает риск «локтя теннисиста».
ecrb|Короткий лучевой разгибатель запястья|Extensor carpi radialis brevis|forearm|extensor carpi radialis brevis|Разгибает кисть и удерживает её при сильном хвате.|Плечевая кость → кисть|wrist_ext,rev_curl,zottman|При боли снаружи локтя уменьшите вес и делайте медленное опускание.
ecu|Локтевой разгибатель запястья|Extensor carpi ulnaris|forearm|extensor carpi ulnaris,extensor carpi ulnaris (2)|Разгибает кисть и отводит её к мизинцу.|Плечевая кость → кисть|wrist_ext,rev_curl|15–20 повторений с лёгкой гантелью.
ext_dig|Разгибатель пальцев|Extensor digitorum|forearm|extensor digitorum|Выпрямляет пальцы.|Плечевая кость → пальцы|finger_ext,wrist_ext|Растягивайте пальцами резинку: это баланс к работе на хват.
ext_dm|Разгибатель мизинца|Extensor digiti minimi|forearm|extensor digiti minimi|Выпрямляет мизинец.|Плечевая кость → мизинец|finger_ext,wrist_ext|Работает вместе с разгибателем пальцев.
ext_ind|Разгибатель указательного пальца|Extensor indicis|forearm|extensor indicis|Выпрямляет указательный палец.|Локтевая кость → указательный палец|finger_ext|Работает вместе с разгибателем пальцев.
apl|Длинная отводящая большой палец|Abductor pollicis longus|forearm|abductor pollicis longus|Отводит большой палец.|Лучевая и локтевая кости → кисть|finger_ext,grip|Нагружается в упражнениях с резинкой на пальцах.
epb|Короткий разгибатель большого пальца|Extensor pollicis brevis|forearm|extensor pollicis brevis|Выпрямляет большой палец.|Лучевая кость → большой палец|finger_ext|Нагружается в упражнениях с резинкой на пальцах.
epl|Длинный разгибатель большого пальца|Extensor pollicis longus|forearm|extensor pollicis longus|Выпрямляет большой палец до конца.|Локтевая кость → большой палец|finger_ext|Нагружается в упражнениях с резинкой на пальцах.

thenar|Мышцы возвышения большого пальца|Thenar|hand|abductor pollicis brevis,opponens pollicis,flexor pollicis brevis|Двигают большой палец к остальным пальцам.|Кости запястья → большой палец|grip,finger_ext|Сюда входят короткая отводящая, противопоставляющая мышцы и короткий сгибатель большого пальца.
add_poll|Приводящая большой палец|Adductor pollicis|hand|oblique head of adductor pollicis,transverse head of adductor pollicis|Прижимает большой палец к ладони, даёт силу щипка.|Кости кисти → большой палец|grip,farmer|Щипковый хват блина.
hypothenar|Мышцы возвышения мизинца|Hypothenar|hand|abductor digiti minimi of hand,flexor digiti minimi brevis of hand,opponens digiti minimi of hand|Двигают мизинец, помогают удерживать широкие предметы.|Кости запястья → мизинец|grip,finger_ext|Сюда входят отводящая, противопоставляющая мышцы и короткий сгибатель мизинца.
hand_lum|Червеобразные кисти|Lumbricales manus|hand|set of lumbricals of hand|Сгибают пальцы у основания, оставляя их прямыми.|Сухожилия сгибателей → пальцы|grip,finger_ext|Участвуют в щипковом хвате.
hand_dint|Тыльные межкостные кисти|Interossei dorsales manus|hand|set of dorsal interossei of hand|Разводят пальцы.|Пястные кости → пальцы|finger_ext|Разведение пальцев с резинкой, 2–3 подхода по 20–30 повторений.
hand_pint|Ладонные межкостные кисти|Interossei palmares|hand|set of palmar interossei of hand|Сводят пальцы вместе.|Пястные кости → пальцы|grip|Сжимайте лист картона между прямыми пальцами.

rectus|Прямая мышца живота|Rectus abdominis|abs|rectus abdominis,linea alba|Сгибает корпус и подкручивает таз. Это «кубики».|Лобковая кость → рёбра 5–7 и грудина|cable_crunch,hang_raise,rollout,rev_crunch,crunch,decline_crunch,leg_raise,plank|Пресс растёт от нагрузки, как любая мышца: 8–15 повторений с весом. Видимым его делает низкий процент жира.
ext_obl|Наружная косая|Obliquus externus abdominis|abs|external oblique|Поворачивает и наклоняет корпус, стабилизирует его.|Рёбра 5–12 → таз и белая линия|woodchop,side_bend,bike,side_plank,hang_raise,pallof|Повороты на блоке дают нагрузку через всю амплитуду.
int_obl|Внутренняя косая|Obliquus internus abdominis|abs|internal oblique|Поворачивает корпус в свою сторону, удерживает поясницу.|Таз и грудопоясничная фасция → рёбра|woodchop,side_plank,pallof,bike,side_bend|Работает в паре с наружной косой противоположной стороны.
transversus|Поперечная мышца живота|Transversus abdominis|abs|transversus abdominis|Внутренний корсет: втягивает живот и стабилизирует поясницу.|Рёбра, фасция, таз → белая линия|vacuum,deadbug,plank,pallof,birddog|Выдохните и втяните живот на 10–20 секунд, продолжая спокойно дышать.
ql|Квадратная поясничная|Quadratus lumborum|lowback|quadratus lumborum|Наклоняет корпус вбок и удерживает таз ровно.|Таз → 12-е ребро и поясница|side_plank,farmer_one,side_bend,hyper|Ходьба с гантелью в одной руке тренирует её безопаснее наклонов.

ilio_l|Подвздошно-рёберная поясницы|Iliocostalis lumborum|lowback|iliocostalis lumborum|Разгибает и наклоняет поясницу.|Таз и крестец → нижние рёбра|hyper,deadlift,rdl,goodmorning,superman|В разгибаниях не переразгибайте спину: останавливайтесь на прямой линии.
ilio_t|Подвздошно-рёберная груди|Iliocostalis thoracis|lowback|iliocostalis thoracis|Разгибает грудной отдел, держит осанку.|Нижние рёбра → верхние рёбра|deadlift,hyper,bb_row,superman|Много работает, когда вы держите спину прямой в тягах.
ilio_c|Подвздошно-рёберная шеи|Iliocostalis cervicis|neck|iliocostalis cervicis|Разгибает и наклоняет шею.|Рёбра 3–6 → позвонки C4–C6|neck_fe,chintuck|Отдельно не тренируется.
long_t|Длиннейшая груди|Longissimus thoracis|lowback|longissimus thoracis|Главный разгибатель спины: «столбы» вдоль позвоночника.|Крестец и поясница → рёбра и позвонки|deadlift,rdl,hyper,goodmorning,superman|Одной тяжёлой тяги и одного разгибания в неделю большинству хватает.
long_c|Длиннейшая шеи|Longissimus cervicis|neck|longissimus cervicis|Разгибает шею.|Позвонки T1–T5 → позвонки C2–C6|neck_fe,chintuck|Отдельно не тренируется.
long_cap|Длиннейшая головы|Longissimus capitis|neck|longissimus capitis|Разгибает и поворачивает голову.|Верхние грудные позвонки → череп|neck_fe,chintuck|Отдельно не тренируется.
spin_t|Остистая груди|Spinalis thoracis|lowback|spinalis thoracis|Выпрямляет грудной отдел.|Остистые отростки T11–L2 → T2–T8|hyper,deadlift,superman|Работает вместе с длиннейшей.
semi_t|Полуостистая груди|Semispinalis thoracis|lowback|semispinalis thoracis|Разгибает и поворачивает грудной отдел.|Позвонки T6–T10 → C6–T4|superman,hyper,birddog|Глубокая мышца осанки.
semi_c|Полуостистая шеи|Semispinalis cervicis|neck|semispinalis cervicis|Разгибает шею.|Позвонки T1–T6 → C2–C5|neck_fe,chintuck|Тренируется лёгким сопротивлением.
semi_cap|Полуостистая головы|Semispinalis capitis|neck|semispinalis capitis|Самый мощный разгибатель головы, толщина шеи сзади.|Позвонки C4–T6 → затылок|neck_ext,neck_fe,chintuck,shrug_bb|Если цель — толстая шея, начните с разгибаний с лёгким блином, 15–25 повторений.
multif|Многораздельные|Multifidus|lowback|multifidus cervicis,multifidus lumborum,multifidus thoracis|Стабилизируют каждый позвонок.|Крестец и позвонки → остистые отростки выше|birddog,hyper,superman,deadbug|Качество важнее веса: медленные повторения с удержанием 5–10 секунд.
rotatores|Мышцы-вращатели|Rotatores|lowback|rotatores|Поворачивают соседние позвонки и отслеживают их положение.|Поперечный отросток → соседний позвонок|birddog,pallof,deadbug|Отдельно не тренируются.
tlf|Грудопоясничная фасция|Fascia thoracolumbalis|lowback|posterior layer of thoracolumbar fascia|Не мышца, а прочная пластина, которая связывает широчайшую, ягодицы и мышцы живота.|Позвоночник и таз|deadlift,birddog,plank|Укрепляется вместе с мышцами, которые к ней крепятся.

intercost|Наружные межрёберные|Intercostales externi|breath|external intercostal muscle|Поднимают рёбра на вдохе.|Ребро → ребро ниже|breath,pullover|Развиваются дыхательными упражнениями и кардио.
diaphragm|Диафрагма|Diaphragma|breath||Главная мышца вдоха. Создаёт внутрибрюшное давление, которое защищает поясницу в тяжёлых подходах.|Рёбра, грудина, поясница → сухожильный центр|breath,vacuum|Вдыхайте животом и боками, а не плечами: 5 минут в день.
pelvic|Мышцы тазового дна|Diaphragma pelvis|abs||Поддерживают органы таза, участвуют в удержании корпуса.|Лобковая кость → копчик|kegel,deadbug,bridge|Сжимайте на выдохе на 5 секунд, затем полностью расслабляйте.

glut_max|Большая ягодичная|Gluteus maximus|glutes|gluteus maximus|Разгибает бедро: вставание, бег, прыжок. Самая крупная мышца тела.|Таз и крестец → бедро и подвздошно-большеберцовый тракт|hipthrust,rdl,squat,bulgarian,legpress,lunge_db,kickback_c,bridge,sl_bridge|Сочетайте движение с растяжением (румынская тяга, присед) и ягодичный мост.
glut_med|Средняя ягодичная|Gluteus medius|glutes|gluteus medius|Отводит бедро и держит таз ровно при ходьбе.|Таз → большой вертел бедра|abductor,side_leg,band_walk,bulgarian,stepup|Если колени заваливаются внутрь в приседе, начните с неё.
glut_min|Малая ягодичная|Gluteus minimus|glutes|gluteus minimus|Отводит бедро и поворачивает его внутрь.|Таз → большой вертел бедра|abductor,side_leg,band_walk,stepup|Работает вместе со средней ягодичной.
tfl|Напрягатель широкой фасции|Tensor fasciae latae|glutes|tensor fasciae latae|Отводит и сгибает бедро, натягивает тракт сбоку бедра.|Таз → подвздошно-большеберцовый тракт|band_walk,side_leg,abductor,hipflex_band|Часто перегружен у бегунов. Укрепляйте ягодичные, чтобы снять с него работу.
itb|Подвздошно-большеберцовый тракт|Tractus iliotibialis|glutes|iliotibial tract|Не мышца, а сухожильная полоса. Стабилизирует колено сбоку.|Таз → большеберцовая кость|band_walk,side_leg,abductor|Его не растянуть и не накачать. При боли снаружи колена укрепляйте ягодичные и снизьте беговой объём.
piriformis|Грушевидная|Piriformis|glutes|piriformis|Вращает бедро наружу. Рядом проходит седалищный нерв.|Крестец → большой вертел бедра|band_walk,side_leg,bulgarian|При боли, отдающей в ногу, сначала обратитесь к врачу.
obt_int|Внутренняя запирательная|Obturator internus|glutes|obturator internus|Вращает бедро наружу, центрирует сустав.|Таз изнутри → бедро|band_walk,side_leg|Глубокая мышца-стабилизатор.
obt_ext|Наружная запирательная|Obturator externus|adductors|obturator externus|Вращает бедро наружу, помогает приведению.|Таз снаружи → бедро|adductor,sumo_db|Глубокая мышца-стабилизатор.
gemelli|Близнецовые|Gemelli|glutes|gemellus inferior,gemellus superior|Вращают бедро наружу.|Седалищная кость → бедро|band_walk,side_leg|Глубокие мышцы-стабилизаторы.
quad_fem|Квадратная мышца бедра|Quadratus femoris|glutes|quadratus femoris|Вращает бедро наружу.|Седалищная кость → бедро|band_walk,sumo_db|Не путайте с квадрицепсом: это маленькая глубокая мышца таза.

psoas|Большая поясничная|Psoas major|hipflex|psoas major|Поднимает бедро, связывает позвоночник с ногой.|Позвонки T12–L5 → малый вертел бедра|hipflex_band,hang_raise,leg_raise|После долгого сидения полезна растяжка в выпаде 2 × 30–45 секунд.
iliacus|Подвздошная|Iliacus|hipflex|iliacus|Поднимает бедро.|Внутренняя сторона таза → малый вертел бедра|hipflex_band,hang_raise,leg_raise|Работает вместе с поясничной.
sartorius|Портняжная|Sartorius|hipflex|sartorius|Сгибает, отводит и разворачивает бедро. Самая длинная мышца тела.|Таз → большеберцовая кость изнутри|hipflex_band,stepup,lunge_db|Отдельно не тренируется.

rec_fem|Прямая мышца бедра|Rectus femoris|quads|rectus femoris|Разгибает колено и поднимает бедро.|Таз → надколенник|leg_ext,rev_nordic,hipflex_band,hack|Приседания её почти не растят, поэтому добавьте разгибания ног.
vast_lat|Латеральная широкая|Vastus lateralis|quads|vastus lateralis|Разгибает колено. Даёт ширину бедра снаружи.|Бедренная кость → надколенник|squat,legpress,hack,bulgarian,leg_ext,front_squat,smith_squat,lunge_db,db_squat,band_squat,bw_squat|Глубокий присед растит её лучше частичного.
vast_med|Медиальная широкая|Vastus medialis|quads|vastus medialis|Разгибает колено. Это «капля» над коленом.|Бедренная кость → надколенник|leg_ext,squat,hack,legpress,front_squat,bulgarian,stepup,bw_squat|Работает во всей амплитуде. Не сокращайте движение в верхней точке разгибания.
vast_int|Промежуточная широкая|Vastus intermedius|quads|vastus intermedius|Разгибает колено. Лежит под прямой мышцей бедра.|Бедренная кость → надколенник|squat,legpress,leg_ext,hack,front_squat,db_squat,bw_squat|Растёт вместе с остальными головками.

bf_long|Бицепс бедра, длинная головка|Biceps femoris, caput longum|hams|long head of biceps femoris|Сгибает колено и разгибает бедро.|Седалищная кость → малоберцовая кость|rdl,legcurl_s,legcurl_l,goodmorning,rdl_db,nordic,hyper,slide_curl|Нужны оба типа движений: наклоны с весом и сгибания ног.
bf_short|Бицепс бедра, короткая головка|Biceps femoris, caput breve|hams|short head of biceps femoris|Только сгибает колено.|Бедренная кость → малоберцовая кость|legcurl_l,legcurl_s,nordic,slide_curl|Румынская тяга её не нагружает. Нужны сгибания ног.
semiten|Полусухожильная|Semitendinosus|hams|semitendinosus|Сгибает колено, разгибает бедро, разворачивает голень внутрь.|Седалищная кость → большеберцовая кость|legcurl_s,legcurl_l,rdl,nordic,rdl_db,slide_curl|Сгибания сидя растягивают её сильнее, чем лёжа.
semimem|Полуперепончатая|Semimembranosus|hams|semimembranosus|Сгибает колено и разгибает бедро.|Седалищная кость → большеберцовая кость|rdl,legcurl_s,goodmorning,legcurl_l,rdl_db,nordic|Опускайте вес 3 секунды, пока спина остаётся прямой.
popliteus|Подколенная|Popliteus|hams|popliteus|«Отпирает» колено в начале сгибания.|Бедренная кость → большеберцовая кость|slide_curl,legcurl_s,balance|Отдельно не тренируется.

add_mag|Большая приводящая|Adductor magnus|adductors|adductor magnus,adductor minimus|Сводит бёдра и мощно разгибает бедро в глубоком приседе.|Таз → бедренная кость|adductor,squat,sumo_db,legpress,copenhagen,cable_add|Глубокий присед с широкой постановкой ног уже даёт ей большую нагрузку.
add_long|Длинная приводящая|Adductor longus|adductors|adductor longus|Сводит бёдра, помогает поднимать ногу.|Лобковая кость → бедренная кость|adductor,copenhagen,cable_add,sumo_db|Чаще всего травмируется в игровых видах спорта. Копенгагенская планка снижает этот риск.
add_brev|Короткая приводящая|Adductor brevis|adductors|adductor brevis|Сводит бёдра.|Лобковая кость → бедренная кость|adductor,cable_add,copenhagen,sumo_db|Работает вместе с длинной приводящей.
gracilis|Тонкая|Gracilis|adductors|gracilis|Сводит бёдра и помогает сгибать колено.|Лобковая кость → большеберцовая кость|adductor,cable_add,copenhagen|Сохраняйте полную амплитуду: разводите ноги до заметного растяжения.
pectineus|Гребенчатая|Pectineus|adductors|pectineus|Поднимает и приводит бедро.|Лобковая кость → бедренная кость|adductor,hipflex_band,cable_add|Отдельно не тренируется.

gastro_m|Икроножная, медиальная головка|Gastrocnemius, caput mediale|calves|medial head of gastrocnemius|Поднимает на носок, сгибает колено.|Бедренная кость → пяточная кость|calf_st,calf_press,calf_db|Колени держите прямыми. Внизу задерживайтесь на 2 секунды в растяжении.
gastro_l|Икроножная, латеральная головка|Gastrocnemius, caput laterale|calves|lateral head of gastrocnemius|Поднимает на носок, сгибает колено.|Бедренная кость → пяточная кость|calf_st,calf_press,calf_db|Икрам нужна частота: 3 раза в неделю по 3–4 подхода.
soleus|Камбаловидная|Soleus|calves|soleus|Поднимает на носок при согнутом колене. Главная мышца для ходьбы и бега.|Кости голени → пяточная кость|calf_seat,calf_seat_db,calf_st,calf_press|Очень вынослива. Хорошо отвечает на 15–25 повторений.
achilles|Ахиллово сухожилие|Tendo calcaneus|calves|calcaneal tendon|Не мышца, а самое прочное сухожилие тела. Передаёт силу икр на стопу.|Икроножная и камбаловидная → пяточная кость|calf_st,calf_db,calf_seat|Укрепляется медленно, за месяцы. Повышайте нагрузку плавно.
plantaris|Подошвенная|Plantaris|calves|plantaris|Слабо помогает икрам.|Бедренная кость → пяточная кость|calf_st,calf_db|Отдельно не тренируется.
tib_post|Задняя большеберцовая|Tibialis posterior|calves|tibialis posterior|Поддерживает свод стопы, разворачивает её внутрь.|Кости голени → свод стопы|calf_db,short_foot,balance|Важна при плоскостопии.
fdl|Длинный сгибатель пальцев стопы|Flexor digitorum longus|calves|flexor digitorum longus|Сгибает пальцы ног.|Большеберцовая кость → пальцы|towel,calf_db|Тренируется вместе со стопой.
fhl|Длинный сгибатель большого пальца стопы|Flexor hallucis longus|calves|flexor hallucis longus|Отталкивает большой палец от земли при беге.|Малоберцовая кость → большой палец|towel,calf_db,balance|Отталкивайтесь большим пальцем в подъёмах на носки.

tib_ant|Передняя большеберцовая|Tibialis anterior|shin|tibialis anterior|Тянет носок на себя.|Большеберцовая кость → свод стопы|tib_raise,ankle|2–3 подхода по 15–25. Помогает от боли в голени при беге.
edl|Длинный разгибатель пальцев стопы|Extensor digitorum longus|shin|extensor digitorum longus|Поднимает пальцы и носок.|Кости голени → пальцы|tib_raise,ankle|Работает вместе с передней большеберцовой.
ehl|Длинный разгибатель большого пальца стопы|Extensor hallucis longus|shin|extensor hallucis longus|Поднимает большой палец.|Малоберцовая кость → большой палец|tib_raise,ankle|Работает вместе с передней большеберцовой.
fib_long|Длинная малоберцовая|Fibularis longus|shin|fibularis longus|Отводит стопу наружу, защищает от подворота.|Малоберцовая кость → подошва|balance,evert,ankle|После растяжения голеностопа начинайте с баланса на одной ноге.
fib_brev|Короткая малоберцовая|Fibularis brevis|shin|fibularis brevis|Отводит стопу наружу.|Малоберцовая кость → плюсна|balance,evert,ankle|Работает вместе с длинной малоберцовой.
fib_tert|Третья малоберцовая|Fibularis tertius|shin|fibularis tertius|Поднимает наружный край стопы.|Малоберцовая кость → плюсна|evert,tib_raise,ankle|Есть не у всех людей.

foot_bigtoe|Мышцы большого пальца стопы|Abductor, flexor et adductor hallucis|foot|abductor hallucis,lateral head of flexor hallucis brevis,medial head of flexor hallucis brevis,oblique head of adductor hallucis,transverse head of adductor hallucis|Держат внутренний свод и стабилизируют толчок.|Пяточная кость и плюсна → большой палец|short_foot,towel,balance|Сюда входят отводящая, приводящая мышцы и короткий сгибатель.
foot_fdb|Короткий сгибатель пальцев|Flexor digitorum brevis|foot|flexor digitorum brevis|Сгибает пальцы и держит свод.|Пяточная кость → пальцы|towel,short_foot,balance|Ходите босиком дома: это самая простая тренировка стопы.
foot_little|Мышцы мизинца стопы|Abductor, flexor et opponens digiti minimi|foot|abductor digiti minimi of foot,flexor digiti minimi brevis of foot,opponens digiti minimi of foot|Держат наружный край стопы.|Пяточная кость и плюсна → мизинец|short_foot,balance,towel|Сюда входят отводящая, противопоставляющая мышцы и короткий сгибатель.
foot_lum|Червеобразные стопы|Lumbricales pedis|foot|first lumbrical of foot,second lumbrical of foot,third lumbrical of foot,fourth lumbrical of foot|Сгибают пальцы у основания.|Сухожилия сгибателей → пальцы|towel,short_foot|Отдельно не тренируются.
foot_int|Подошвенные межкостные|Interossei plantares|foot|first plantar interosseous of foot,second plantar interosseous of foot,third plantar interosseous of foot|Сводят пальцы, удерживают передний свод.|Плюсневые кости → пальцы|short_foot,towel|Отдельно не тренируются.
foot_ehb|Короткий разгибатель большого пальца|Extensor hallucis brevis|foot|extensor hallucis brevis|Поднимает большой палец.|Пяточная кость → большой палец|tib_raise,ankle|Отдельно не тренируется.

scm|Грудино-ключично-сосцевидная|Sternocleidomastoideus|neck|sternocleidomastoid|Поворачивает и наклоняет голову. Самая заметная мышца шеи.|Грудина и ключица → череп за ухом|neck_fe,neck_side,chintuck|Начинайте с сопротивления ладонью, без рывков. Вес добавляйте через 3–4 недели.
splen_cap|Ременная головы|Splenius capitis|neck|splenius capitis|Разгибает и поворачивает голову.|Позвонки C7–T3 → череп|neck_ext,neck_fe,neck_side|Тренируется разгибаниями шеи.
splen_cerv|Ременная шеи|Splenius cervicis|neck|splenius cervicis|Разгибает и поворачивает шею.|Позвонки T3–T6 → C1–C3|neck_ext,neck_fe|Тренируется разгибаниями шеи.
scal_a|Передняя лестничная|Scalenus anterior|neck|scalenus anterior|Наклоняет шею, поднимает первое ребро.|Позвонки C3–C6 → первое ребро|neck_side,neck_fe,breath|Онемение руки вместе с болью в шее — повод показаться врачу.
scal_m|Средняя лестничная|Scalenus medius|neck|scalenus medius|Наклоняет шею в сторону.|Позвонки C2–C7 → первое ребро|neck_side,breath|Работает вместе с передней лестничной.
scal_p|Задняя лестничная|Scalenus posterior|neck|scalenus posterior|Наклоняет шею, поднимает второе ребро.|Позвонки C5–C7 → второе ребро|neck_side,breath|Работает вместе со средней лестничной.
suboccip|Подзатылочные|Musculi suboccipitales|neck|obliquus capitis inferior,obliquus capitis superior,rectus capitis posterior major,rectus capitis posterior minor|Точно наводят голову. Связаны с головной болью напряжения.|Позвонки C1–C2 → затылок|chintuck|Чаще нуждаются в расслаблении. Делайте подбородок назад по 10 раз каждый час работы за столом.
infrahyoid|Подподъязычные|Musculi infrahyoidei|neck|omohyoid,sternohyoid,sternothyroid,thyrohyoid|Опускают подъязычную кость при глотании и речи.|Грудина и лопатка → подъязычная кость|chintuck,neck_fe|Четыре тонкие мышцы спереди шеи. Силовой тренировки не требуют.

masseter|Жевательная|Masseter|face|deep part of masseter,superficial part of masseter|Сжимает челюсти.|Скула → нижняя челюсть||Развивается обычным жеванием. Стискивание зубов и жёсткие тренажёры для челюсти могут вызвать боль в суставе.
temporalis|Височная|Temporalis|face|temporalis|Сжимает челюсти и тянет нижнюю челюсть назад.|Висок → нижняя челюсть||Силовая тренировка не нужна. Мягкий массаж висков снимает напряжение.
med_pter|Медиальная крыловидная|Pterygoideus medialis|face|medial pterygoid|Поднимает нижнюю челюсть.|Основание черепа → нижняя челюсть||Силовая тренировка не нужна.
lat_pter|Латеральная крыловидная|Pterygoideus lateralis|face|inferior head of lateral pterygoid,superior head of lateral pterygoid|Открывает рот и двигает челюсть вперёд.|Основание черепа → нижняя челюсть||Щелчки и боль при открывании рта — повод обратиться к стоматологу.
frontalis|Лобная|Frontalis|face|frontalis|Поднимает брови.|Сухожильный шлем → кожа бровей||Мимическая мышца. Силовая тренировка не нужна.
corrugator|Сморщивающая бровь|Corrugator supercilii|face|corrugator supercilii|Сдвигает брови.|Лобная кость → кожа брови||Мимическая мышца. Силовая тренировка не нужна.
procerus|Мышца гордецов|Procerus|face|procerus|Опускает кожу между бровями.|Носовая кость → кожа переносицы||Мимическая мышца. Силовая тренировка не нужна.
orb_oculi|Круговая глаза|Orbicularis oculi|face|orbital part of orbicularis oculi,palpebral part of orbicularis oculi|Закрывает глаз и зажмуривает его.|Край глазницы → кожа век||Мимическая мышца. Силовая тренировка не нужна.
nasalis|Носовая|Nasalis|face|nasalis|Сужает и расширяет ноздри.|Верхняя челюсть → хрящи носа||Мимическая мышца. Силовая тренировка не нужна.
lev_lab|Поднимающая верхнюю губу|Levator labii superioris|face|levator labii superioris|Поднимает верхнюю губу.|Край глазницы → верхняя губа||Мимическая мышца. Силовая тренировка не нужна.
zyg_maj|Большая скуловая|Zygomaticus major|face|zygomaticus major|Поднимает уголки рта: мышца улыбки.|Скула → угол рта||Мимическая мышца. Силовая тренировка не нужна.
zyg_min|Малая скуловая|Zygomaticus minor|face|zygomaticus minor|Поднимает верхнюю губу.|Скула → верхняя губа||Мимическая мышца. Силовая тренировка не нужна.
risorius|Мышца смеха|Risorius|face|risorius|Тянет углы рта в стороны.|Фасция щеки → угол рта||Мимическая мышца. Силовая тренировка не нужна.
orb_oris|Круговая рта|Orbicularis oris|face|orbicularis oris|Сжимает и вытягивает губы.|Вокруг рта||Мимическая мышца. Силовая тренировка не нужна.
dep_ang|Опускающая угол рта|Depressor anguli oris|face|depressor anguli oris|Опускает уголки рта.|Нижняя челюсть → угол рта||Мимическая мышца. Силовая тренировка не нужна.
dep_lab|Опускающая нижнюю губу|Depressor labii inferioris|face|depressor labii inferioris|Опускает нижнюю губу.|Нижняя челюсть → нижняя губа||Мимическая мышца. Силовая тренировка не нужна.
mentalis|Подбородочная|Mentalis|face|mentalis|Поднимает кожу подбородка.|Нижняя челюсть → кожа подбородка||Мимическая мышца. Силовая тренировка не нужна.
`;
export const MUSCLES = RAW.trim().split('\n').filter(Boolean).map(l=>{
  const [id,name,latin,group,meshes,does,attach,ex,tip]=l.split('|');
  return {id,name,latin,group,meshes:meshes?meshes.split(','):[],does,attach,ex:ex?ex.split(','):[],tip};
});
export const M = Object.fromEntries(MUSCLES.map(m=>[m.id,m]));
// Не мышцы (сухожилия и фасции) не попадают в счётчик
export const NOT_MUSCLE = new Set(['tlf','itb','achilles']);
