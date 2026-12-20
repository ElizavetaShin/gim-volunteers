const pictures=["assets/images/photo-000.jpg",
"assets/images/photo-001.jpg",
"assets/images/photo-002.jpg",
"assets/images/photo-003.jpg",
"assets/images/photo-004.jpg",
"assets/images/photo-005.jpg",
"assets/images/photo-006.jpg",
"assets/images/photo-007.jpg",
"assets/images/photo-008.jpg",
"assets/images/photo-009.jpg",
"assets/images/photo-010.jpg"];
Object.assign(pictures,{"12": "assets/images/photo-012.jpg", "13": "assets/images/photo-013.jpg", "25": "assets/images/photo-025.jpg", "31": "assets/images/photo-031.jpg", "33": "assets/images/photo-033.jpg", "34": "assets/images/photo-034.jpg", "40": "assets/images/photo-040.jpg", "41": "assets/images/photo-041.jpg", "47": "assets/images/photo-047.jpg", "49": "assets/images/photo-049.jpg", "50": "assets/images/photo-050.jpg", "52": "assets/images/photo-052.jpg", "55": "assets/images/photo-055.jpg", "56": "assets/images/photo-056.jpg", "57": "assets/images/photo-057.jpg", "58": "assets/images/photo-058.jpg", "59": "assets/images/photo-059.jpg", "60": "assets/images/photo-060.jpg", "62": "assets/images/photo-062.jpg", "63": "assets/images/photo-063.jpg", "64": "assets/images/photo-064.jpg", "65": "assets/images/photo-065.jpg", "66": "assets/images/photo-066.jpg", "67": "assets/images/photo-067.jpg", "68": "assets/images/photo-068.jpg", "107": "assets/images/photo-107.jpg", "108": "assets/images/photo-108.webp"});
const alt=['Волонтёры у расписной стены Покровского собора','Посетители рассматривают витрину с экспонатами','Гости в портретной галерее','Волонтёр в чёрной толстовке у стен собора','Волонтёр во дворе музея','Участница команды у входа в собор','Волонтёр в дверях музейного зала','Графика в экспозиции музея','Витрина выставки костюма','Музейное занятие перед большой картиной','Участники мастер-класса за общим столом'];
Object.assign(alt,{"12": "Посетители на вечерней экскурсии", "13": "Экскурсионная группа у картин", "25": "Рассказ о картине в выставочном зале", "31": "Волонтёр с табличкой встречает гостей", "33": "Занятие в музейной мастерской", "34": "Посетители у большого парадного портрета", "40": "Группа у витрины музея", "41": "Встреча с гостями Ночи музеев", "47": "Волонтёр помогает юным посетителям", "49": "Участники музейного занятия в движении", "50": "Музейное занятие с родителями и детьми", "52": "Волонтёр с программой для гостей", "55": "Кокошник в музейной витрине", "56": "Экспонаты в зале археологии", "57": "Портрет в анфиладе музейных залов", "58": "Встреча группы на улице", "59": "Экскурсия у здания музея", "60": "Участники музейной команды на лестнице", "62": "Главное здание Исторического музея вечером", "63": "Предметы с драгоценными камнями в витрине", "64": "Музейное занятие с детьми в Ночь искусств", "65": "Волонтёр рассказывает участникам о древнегреческих сосудах", "66": "Две расписанные чаши с растительным орнаментом", "67": "Участники мастер-класса по античной вазописи", "68": "Чаша с изображением совы и кисть", "107": "Две участницы команды с программами в музейном зале", "108": "Волонтёры Исторического музея в гостях у творческого сообщества МИРА"});
Object.assign(pictures,{"181":"assets/images/photo-181.webp","182":"assets/images/photo-182.webp","183":"assets/images/photo-183.webp","184":"assets/images/photo-184.webp","185":"assets/images/photo-185.webp"});
Object.assign(alt,{"181":"Экспонаты в музейной витрине","182":"Посетители рассматривают экспозицию","183":"Встреча в исторических палатах","184":"Деталь музейной экспозиции","185":"Посетители музея у витрин"});
Object.assign(pictures,{"191":"assets/images/photo-191.webp","192":"assets/images/photo-192.webp","193":"assets/images/photo-193.webp","194":"assets/images/photo-194.webp"});
Object.assign(alt,{"191":"Композиция с золотым яйцом","192":"Скульптурная композиция","193":"Объект «Химера»","194":"Объект с окнами и птичьими лапами"});
Object.assign(pictures,{"195":"assets/images/photo-195.webp","196":"assets/images/photo-196.webp"});
Object.assign(alt,{"195":"Канфар в золотой оправе","196":"Фигурка птицы золотистого цвета"});
const projects=[
 {
  name:'Ночь музеев',images:[13,41,12],pos:[48,53],
  intro:'Волонтёры помогают организовать одну из крупнейших музейных акций: встречают и координируют посетителей.',
  text:'Ночь музеев входит в число крупных мероприятий, в организации которых участвуют волонтёры Исторического музея. Команда помогает посетителям ориентироваться в программе и поддерживает проведение музейных событий.'
 },
 {
  name:'День юного археолога',images:[10,68,65,66],cover:10,pos:[46,50,45,50],
  intro:'На мастер-классе «В мастерской античного вазописца» ребята познакомились с древнегреческой керамикой и расписали заготовки чаш.',
  text:'27 сентября 2026 года волонтёры Исторического музея провели мастер-класс «В мастерской античного вазописца». Участники познакомились с назначением античных сосудов и особенностями их росписи, а затем создали собственный сувенир — расписную чашу.'
 },
 {
  name:'В гостях у МИРА',images:[108],pos:[50],
  intro:'Волонтёры ГИМ посетили открытое хранение творческого сообщества МИРА в Москве, где хранится около 40 тысяч предметов.',
  text:'Волонтёры Исторического музея побывали на экскурсии по открытому хранению творческого сообщества МИРА. Они познакомились с собранием живописи и графики, книг и журналов, тканей и костюмов, узнали о миссии сообщества и планах открытия МИРА музея в Суздале весной 2027 года. Благодарим Анну Борунову и Славу Шутова за тёплый приём и содержательную экскурсию.',
  credit:'Фото и видео: Милана Талаева и Полина Влацкая, волонтёры ГИМ. Автор текста: Полина Влацкая.'
 },
 {
  name:'Ночь искусств',images:[62,64,63],pos:[58,50],
  intro:'В рамках всероссийской акции Исторический музей приглашает гостей на экскурсии, музыкальные программы и специальные события.',
  text:'Ночь искусств объединяет разные музейные форматы: театрализованные экскурсии, музыкальные программы и встречи с кураторами. Исторический музей продлевает работу выставок и предлагает посетителям специальную программу вечера.',
  credit:'Текст и фотографии — Полина Влацкая, волонтёр ГИМ'
 },
 {
  name:'Игры и квесты',images:[34,57],pos:[35,50],
  intro:'В проектном направлении волонтёры разрабатывают музейные игры, квесты и познавательные задания для посетителей.',
  text:'Авторские игры и квесты — один из форматов проектной работы волонтёров ГИМ. Участники программы разрабатывают собственные идеи для культурных мероприятий, помогая посетителям знакомиться с историей и музейной экспозицией.'
 },
 {
  name:'Музейная мастерская',images:[33,50],pos:[52,50],
  intro:'Волонтёры участвуют в разработке и проведении мастер-классов для посетителей разных возрастов.',
  text:'Мастер-классы входят в организационное и проектное направления волонтёрской программы. Участники помогают проводить занятия и могут создавать собственные образовательные и творческие форматы для музейной аудитории.'
 }
];
const roles=[
 ['Встречают посетителей','Волонтёры помогают гостям ориентироваться во время музейных мероприятий. Можно также пройти обучение взаимодействию с посетителями с инвалидностью.',31],
 ['Помогают на мероприятиях','Команда участвует в организации культурных событий, например Ночи музеев, Дня юного археолога, концертов и Дня Покровского собора.',49],
 ['Помогают в фондах музея','Участники могут получить опыт работы вместе с хранителем коллекции: помогать с атрибуцией, оцифровкой предметов и составлением каталогов.',56],
 ['Проводят мастер-классы','Волонтёры помогают проводить занятия и разрабатывают мастер-классы для посетителей разных возрастов.',10],
 ['Ведут соцсети','В медийном направлении волонтёры пишут публикации для сообщества программы, готовят фото- и видеоматериалы.',107],
 ['Создают свои проекты','Волонтёры могут предлагать и реализовывать собственные проекты: музейные игры, квесты, мастер-классы и информационные материалы.',40]
];
const faq=[
 ['С какого возраста можно участвовать?','Волонтёром Исторического музея можно стать с 18 лет.'],
 ['Когда открывается набор?','Набор проходит весной и осенью. Следите за объявлениями, условиями и актуальными формами заявок в <a href="https://vk.ru/gim_volunteer" target="_blank" rel="noopener">сообществе «ГИМ. Волонтёрство»</a>.'],
 ['Сколько времени нужно выделить?','График зависит от свободного времени волонтёра. Желательно уделять добровольческой деятельности около пяти часов в месяц.'],
 ['Что делать, если я пока не выбрал направление?','Познакомьтесь с направлениями программы и расскажите куратору о своих интересах. В ГИМ есть организационное, проектное, фондовое и инклюзивное направления.'],
 ['Кому задать вопрос о программе?','По вопросам волонтёрства можно написать на официальную почту <a href="mailto:volunteer@shm.ru">volunteer@shm.ru</a>. Подробности также есть в <a href="https://vk.ru/gim_volunteer" target="_blank" rel="noopener">сообществе программы</a>.'],
 ['Где узнать актуальные новости?','В <a href="https://vk.ru/gim_volunteer" target="_blank" rel="noopener">сообществе «ГИМ. Волонтёрство» во ВКонтакте</a> публикуют объявления о наборе, новые проекты, события и новости команды. Подпишитесь, чтобы их не пропустить.']
];

const shapes={"cornice":{"x":1005.0,"y":432.734,"w":154.0,"h":42.53200000000004,"d":"M1158.99 467.852L1158.95 475.24L1005.25 475.266L1005 467.988L1012.77 467.706V452.879L1009.72 452.389L1006.11 446.19L1014.62 439.746L1015 432.901L1069.87 432.792L1091.86 432.776L1149.99 432.734L1150.35 439.825L1158.13 446.06L1154.82 450.966C1154.06 452.108 1153.45 452.691 1151.45 452.634L1151.36 467.701L1159 467.847L1158.99 467.852Z","inset":0.4},"zigzag":{"x":1193.0,"y":436.093,"w":154.0,"h":35.815,"d":"M1346.96 461.338L1347 471.898L1193.17 471.908L1193 461.596L1197.63 461.236L1217.32 436.623L1234.43 456.668L1251.72 436.224L1268.77 456.756L1285.76 436.623L1303.17 456.863L1320.89 436.093L1341.17 461.138L1346.96 461.338Z","inset":0.2},"scallop":{"x":1380.9999059698039,"y":439.6794287264139,"w":153.99928850311335,"h":28.64057127358609,"d":"M1533.49 454.824C1533.81 454.846 1534.53 455.091 1534.76 455.229C1535.08 455.406 1535.05 456.562 1534.84 456.891L1531.95 461.481L1531.45 468.32L1384.38 468.293L1384.27 461.81L1381.37 457.335C1381.2 457.082 1381.01 456.184 1381 455.891C1380.99 455.5 1381.78 454.686 1382.23 454.669L1386.75 454.473C1389.3 445.417 1397.32 438.92 1406.96 439.751C1414.08 440.364 1419.94 444.697 1423.34 451.069C1427.37 444.684 1433.47 440.747 1440.78 440.898C1448.09 441.049 1454.52 445.612 1457.97 452.229C1461.52 445.084 1468 440.382 1475.88 440.333C1483.59 440.284 1490.08 444.897 1493.77 451.754C1497 446.061 1502.11 441.818 1508.69 440.871C1518.14 439.511 1526.74 445.43 1529.37 454.531L1533.49 454.82L1533.49 454.824Z","inset":3.55},"cupola":{"x":1193.0,"y":585.029,"w":154.0,"h":67.94100000000003,"d":"M1346.71 652.957L1193.08 652.919L1193 642.56L1201.9 642.406C1203.81 632.13 1213.1 625.565 1223.8 627.653C1223.8 622.014 1226.5 617.199 1230.62 614.35C1235.59 610.914 1241.51 610.78 1247.36 613.194C1248.33 607.753 1251.68 603.959 1255.79 600.485C1261.18 595.925 1266.2 591.269 1270.09 585.029C1274.11 591.167 1278.94 595.957 1284.37 600.491C1288.44 603.889 1291.7 607.663 1292.99 613.079C1298.59 610.876 1304.14 610.921 1309.25 614.012C1313.57 616.63 1316.82 621.497 1316.82 627.641C1327.28 626.038 1337.05 632.035 1338.76 642.406L1347 642.63L1346.71 652.97L1346.71 652.957Z","inset":0.32},"stepped":{"x":1381.0,"y":594.367,"w":154.0,"h":49.264999999999986,"d":"M1534.91 643.621L1381.12 643.632L1381 636.294L1388.53 636.072L1388.26 622.425L1415.52 597.503L1436.25 617.242L1460.66 594.367L1482.68 615.997L1502.77 597.53L1528.6 621.878L1528.14 636.072L1535 636.191L1534.91 643.621Z","inset":0.3},"double":{"x":1005.0020284696258,"y":753.004,"w":153.99550902938142,"h":61.99199999999996,"d":"M1154.27 814.996L1009.85 814.962L1009.5 806.784C1006.64 804.256 1004.63 801.559 1005.06 797.467L1013.29 796.891C1013.81 785.548 1021.14 776.252 1030.37 771.949C1041.15 766.928 1052.98 768.703 1062.31 776.123C1072.31 772.179 1079.34 763.947 1083.22 753.004C1086.62 763.567 1093.29 772.01 1103.6 776.299C1106.99 773.677 1110.8 771.875 1115.18 770.811C1132.69 766.556 1149.45 778.84 1150.93 796.633L1158.98 797.169C1159.21 801.756 1157.15 803.958 1154.43 806.723L1154.28 814.996H1154.27Z","inset":4.9},"gable":{"x":1193.0,"y":745.939,"w":154.0,"h":76.12099999999998,"d":"M1216.47 821.851L1200.13 821.823L1199.81 804.282L1193 786.874L1270.02 745.939L1347 787.254L1339.5 804.434L1339.23 822.06L1216.47 821.851Z","inset":7.3},"lintel":{"x":1005.0,"y":603.194,"w":154.0,"h":31.61200000000008,"d":"M1152.56 634.781L1010.56 634.806L1010.54 620.387L1006.93 617.599L1006.84 612.873L1005 611.519L1005.18 603.718L1106.2 603.194L1158.95 603.521L1159 611.558L1156.7 612.537L1156.66 617.376L1152.61 620.402L1152.56 634.781Z","inset":5.6},"arch":{"x":632.784,"y":552.4998567772076,"w":98.43200000000002,"h":133.00014322279242,"d":"M634.812 685.5L634.767 672.74L640.511 672.152L640.478 632.302L640.557 611.289L637.591 609.431L637.41 600.421L632.784 597.241L632.818 588.503L640.105 588.124C641.811 575.777 648.674 565.332 659.383 558.831C672.42 550.923 688.931 550.29 702.38 557.684C713.971 564.056 721.591 575.291 723.709 588.011L731.216 588.356L731.165 597.173L726.618 600.873L726.449 608.894C726.409 609.645 724.619 610.713 723.788 611.108L724.008 672L730.261 672.48L730.103 685.494H634.818L634.812 685.5Z","inset":0},"broadarch":{"x":800.428,"y":717.5000491725804,"w":139.144,"h":132.99995082741964,"d":"M826.766 850.484L800.428 850.5L800.559 837.413C800.586 834.579 804.482 832.757 806.818 831.947C803.092 829.315 801.057 825.721 801.155 821.584C801.254 817.585 803.503 814.176 807.026 811.599C802.824 809.592 800.865 806.035 801.309 801.959C801.735 798.053 804.356 794.857 808.695 793.616L806.337 791.87L806.255 778.695C803.798 777.065 801.992 774.915 801.899 772.223C801.806 769.591 803.327 766.927 805.379 765.006L800.466 762.851L800.559 748.915L816.048 748.702C827.669 729.345 845.735 717.97 868.523 717.516C892.569 717.035 911.56 727.435 923.498 748.374L939.485 748.894L939.572 762.96L934.594 765.001C936.64 767.129 937.909 769.52 937.767 772.152C937.619 774.849 936.065 777.043 933.269 778.477L933.346 789.671C933.357 791.432 932.547 792.324 930.545 793.637C935.004 794.485 937.893 797.67 938.418 801.527C938.987 805.701 936.87 809.395 932.673 811.485C936.147 814.22 938.341 817.651 938.429 821.606C938.516 825.568 936.448 829.129 932.908 831.816C935.485 832.779 939.08 834.245 939.091 837.139L939.151 850.473L826.772 850.5L826.766 850.484Z","inset":0},"triple":{"x":417.0,"y":732.8086313246256,"w":154.0001134318294,"h":102.38336867537441,"d":"M570.641 821.125L570.761 835.192L506.821 834.986L417.274 835.019L417.245 821.524L422.462 821.116L422.438 775.019L420.253 773.433L420.435 766.832C420.541 762.974 419.988 759.376 417 756.561L417.043 751.353L425.374 751.204C427.853 743.93 432.95 737.642 440.085 734.778C452.6 729.753 466.47 734.62 473.066 746.236C479.446 735.297 492.216 730.051 504.025 734.586C508.997 736.498 512.533 740.49 515.353 744.819C522.785 733.76 536.871 729.811 548.791 735.504C555.349 738.636 559.754 744.483 562.305 751.204L570.602 751.276C570.963 752.424 571.294 755.379 570.569 756.441C568.339 759.328 567.076 762.191 567.138 765.881L567.273 773.674L564.895 775.096L565.02 820.871L570.641 821.111V821.125Z","inset":0}};

'use strict';
const $=q=>document.querySelector(q),$$=q=>Array.from(document.querySelectorAll(q));
const pad=n=>String(n).padStart(2,'0');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const mobileLayout=matchMedia('(max-width: 650px)');
const NS='http://www.w3.org/2000/svg';
const arrow='<svg class="icon"><use href="#arrow"/></svg>';
function node(tag,attrs={},children=[]){const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));for(const child of children)e.append(child);return e}
// Use one display crop for thumbnails, listing cards and the lightbox.
// No source pixels or subject proportions are changed.
const displayCrops={"65":"assets/images/crop-065.svg","66":"assets/images/crop-066.svg","67":"assets/images/crop-067.svg","68":"assets/images/crop-068.svg","62":"assets/images/crop-062.svg","63":"assets/images/crop-063.svg","64":"assets/images/crop-064.svg","108":"assets/images/crop-108.svg"};
function displayPicture(id){return displayCrops[id]||pictures[id]}
function photo(id){const img=new Image();img.src=displayPicture(id);img.alt=alt[id]||'Фотография из архива волонтёров ГИМ';img.decoding='async';img.draggable=false;return img}
const num=Number;
let maskId=0;
function aspectRatio(button){const [a,b]=button.dataset.ratio.split(':').map(Number);return a/b}
function framedPhoto(button,id,whole=false){
 const name=whole?button.dataset.whole:button.dataset.shape;
 const shape=shapes[name];
 if(!shape)throw new Error('Unknown architectural shape: '+name);
 const {x,y,w,h,d,inset=0}=shape;
 const ratio=whole?w/h:aspectRatio(button);
 const totalH=whole?h:w/ratio;
 const uid='clip-photo-'+(++maskId);
 const path=node('path',{d,transform:'translate('+(-x)+' '+(-y)+')'});
 const layers=[path];
 if(!whole){
  // The roof is never distorted. The wall is a separate rectangle whose
  // top overlaps the continuous bottom edge of the roof by 1.8 SVG units.
  const joinAt=h-1.8;
  layers.push(node('rect',{x:inset,y:joinAt,width:w-2*inset,height:totalH-joinAt}));
 }
 const clip=node('clipPath',{id:uid,clipPathUnits:'userSpaceOnUse'},layers);
 const defs=node('defs',{},[clip]);
 const image=node('image',{x:0,y:0,width:w,height:totalH,href:pictures[id],preserveAspectRatio:'xMidYMid slice','clip-path':'url(#'+uid+')'});
 const svg=node('svg',{viewBox:'0 0 '+w+' '+totalH,width:w,height:totalH,preserveAspectRatio:'xMidYMid meet','aria-hidden':'true'},[defs,image]);
 button.style.aspectRatio=String(ratio);
 button.setAttribute('aria-label','Увеличить фотографию: '+(alt[id]||'из архива ГИМ'));
 return {svg,image}
}
/* Projects: title-only list, left photo and description. */
const names=$('#project-names'),previewImage=$('#preview-image');
let selectedProject=-1,previewSerial=0;
const projectEntries=[];
let lastHoverPoint=null;
function projectPicture(p,i){
 const id=p.cover??p.images[0];
 const img=photo(id);
 const position=p.pos?.[Math.max(0,p.images.indexOf(id))]??50;
 img.style.objectPosition='50% '+Math.max(20,Math.min(80,position))+'%';
 if(id===108){img.style.objectFit='cover';img.style.objectPosition='50% 24%'}
 return img
}
function revealProjectText(i){
 projectEntries.forEach(({entry,link,mobile},j)=>{
  entry.classList.toggle('active',j===i);link.classList.toggle('active',j===i);
  link.setAttribute('aria-expanded',String(j===i));
  if(j===i){link.setAttribute('aria-current','true');if(!mobile.firstChild)mobile.append(projectPicture(projects[j],j))}
  else{link.removeAttribute('aria-current');mobile.replaceChildren()}
 });
}
function selectProject(i){
 revealProjectText(i);
 if(i===selectedProject)return;
 selectedProject=i;const p=projects[i],serial=++previewSerial;
 const old=previewImage.lastElementChild;
 [...previewImage.children].forEach(ch=>{if(ch!==old)ch.remove()});
 if(old){old.getAnimations?.().forEach(a=>a.cancel());old.style.opacity='1'}
 const img=projectPicture(p,i);previewImage.append(img);
 if(old&&!reduced.matches&&img.animate){
  const a=img.animate([{opacity:0},{opacity:1}],{duration:380,easing:'ease-out',fill:'both'});
  a.finished.catch(()=>{}).then(()=>{if(serial===previewSerial){old.remove();a.cancel()}})
 }else if(old)old.remove()
}
projects.forEach((p,i)=>{
 const entry=document.createElement('div');entry.className='project-entry';
 const link=document.createElement('a');link.className='project-name';link.href='#projects/'+pad(i+1);
 const name=document.createElement('span');name.className='project-label';name.textContent=p.name;
 const cue=document.createElement('span');cue.className='project-cue';cue.setAttribute('aria-hidden','true');cue.innerHTML=arrow;
 link.append(name,cue);
 const mobile=document.createElement('div');mobile.className='mobile-project-content';
 const detail=document.createElement('div');detail.className='project-inline-detail';detail.id='project-intro-'+pad(i+1);
 const inner=document.createElement('div');const text=document.createElement('p');text.textContent=p.intro;inner.append(text);detail.append(inner);
 link.setAttribute('aria-controls',detail.id);link.setAttribute('aria-expanded','false');
 let firstTouch=false;
 link.addEventListener('pointermove',e=>{
  if(mobileLayout.matches||e.pointerType!=='mouse')return;
  const point=[e.clientX,e.clientY];
  if(lastHoverPoint&&Math.hypot(point[0]-lastHoverPoint[0],point[1]-lastHoverPoint[1])<1)return;
  lastHoverPoint=point;selectProject(i)
 });
 link.addEventListener('pointerdown',e=>{firstTouch=!mobileLayout.matches&&e.pointerType==='touch'&&selectedProject!==i});
 link.addEventListener('focus',()=>{if(!mobileLayout.matches)selectProject(i)});
 link.addEventListener('click',e=>{
  if(mobileLayout.matches){
   e.preventDefault();
   if(entry.classList.contains('active'))revealProjectText(-1);
   else selectProject(i);
  }else if(firstTouch){e.preventDefault();selectProject(i);firstTouch=false}
 });
 entry.append(link,mobile,detail);names.append(entry);projectEntries.push({entry,link,mobile})
});
selectProject(0);
function restoreDesktopProject(){if(!mobileLayout.matches)revealProjectText(Math.max(0,selectedProject))}
if(mobileLayout.addEventListener)mobileLayout.addEventListener('change',restoreDesktopProject);
else mobileLayout.addListener(restoreDesktopProject);
/* Project cards, fully visible. Home grid has two large + four small cards.
   Detailed catalog keeps two equal cards per row and all original copy. */
function projectCard(p,i,full){
 const a=document.createElement('article');
 a.className='project-card reveal';a.style.setProperty('--delay',(i%4)*45+'ms');
 const index=pad(i+1);
 if(full){a.id='project-'+index;a.tabIndex=-1}
 const id=p.cover??(full&&p.images.length>1?p.images[1]:p.images[0]);
 const b=document.createElement('button');b.className='pic';
 b.setAttribute('aria-label','Увеличить фото проекта «'+p.name+'»');
 const img=photo(id);img.loading='lazy';
 const position=p.pos?.[Math.max(0,p.images.indexOf(id))]??50;
 img.style.objectPosition='50% '+Math.max(20,Math.min(80,position))+'%';
 if(id===108){img.style.objectFit='cover';img.style.objectPosition='50% 24%'}
 b.append(img);b.onclick=()=>openLight(id,p.images);
 const title=document.createElement(full?'h2':'h3');title.className='project-title';title.textContent=p.name;
 const text=document.createElement('p');text.textContent=full?p.text:p.intro;
 a.append(b,title,text);
 if(full&&p.credit){const credit=document.createElement('p');credit.className='credit';credit.textContent=p.credit;a.append(credit)}
 return a
}
projects.forEach((p,i)=>$('#catalog').append(projectCard(p,i,true)));
const portraitSet=[3,4,5,6];
portraitSet.forEach((id,i)=>{
 const b=document.createElement('button');b.className='pic reveal';b.style.setProperty('--delay',i*65+'ms');b.setAttribute('aria-label','Увеличить фотографию: '+alt[id]);const img=photo(id);img.loading='lazy';b.append(img);b.onclick=()=>openLight(id,portraitSet);$('#portraits').append(b)
});
$$('[data-photo]').forEach(button=>{
 const id=num(button.dataset.photo);
 const group=button.dataset.group?button.dataset.group.split(',').map(Number):[id];
 if(button.dataset.whole||button.dataset.shape){const {svg}=framedPhoto(button,id,Boolean(button.dataset.whole));button.append(svg)}
 else {const img=photo(id);img.loading=button.classList.contains('hero-picture')?'eager':'lazy';button.append(img)}
 button.onclick=()=>openLight(id,group)
});
/* A card rises only in response to the visitor, not a looping animation.
   Its fixed slot preserves the hit area while its frame is moving. */
const heroPocket=$('.hero-pocket-row');
if(heroPocket){
 const slots=[...heroPocket.querySelectorAll('.hero-slot')];
 let active=null,lastInput='mouse';
 function lift(slot){
  if(active===slot)return;
  slots.forEach(el=>el.classList.toggle('is-active',el===slot));
  active=slot;
 }
 slots.forEach(slot=>{
  const card=slot.querySelector('.hero-picture');
  const showOriginal=card.onclick;
  card.addEventListener('pointerenter',e=>{
   if(e.pointerType==='mouse')lift(slot);
  });
  slot.addEventListener('pointerleave',e=>{
   if(e.pointerType==='mouse'&&active===slot)lift(null);
  });
  card.addEventListener('pointerdown',e=>{lastInput=e.pointerType});
  card.onclick=e=>{
   // On a touch screen the first tap reveals the full frame. A second
   // tap opens the existing photographic gallery; keyboard click opens it immediately.
   if(e.detail!==0&&lastInput!=='mouse'&&active!==slot){lift(slot);return}
   showOriginal();
  };
 });
 document.addEventListener('pointerdown',e=>{
  if(!heroPocket.contains(e.target))lift(null);
 });
 document.addEventListener('keydown',e=>{if(e.key==='Escape')lift(null)});
 window.addEventListener('hashchange',()=>lift(null));
}
/* Native button semantics; at most one direction is open. Frequently asked questions are always visible. */
// Reversible optical masks for the actual exhibit photographs.
const exhibitMasks={"191":{"size":[2048,1356],"box":[784,236,714,1118],"filter":"brightness(1.02) saturate(.91) contrast(1.03)","paths":["M1113 361 C1114 313 1143 257 1173 254 C1209 251 1238 302 1241 356 C1245 400 1231 434 1200 440 C1166 446 1124 435 1116 401 Z","M891 333 C887 323 894 318 891 309 C886 300 896 294 899 296 C894 286 900 280 909 280 C913 268 921 269 928 274 C934 262 940 267 947 273 C958 270 960 281 956 292 C980 295 995 310 1013 326 C1047 357 1084 389 1122 417 C1168 448 1223 445 1263 433 C1305 417 1352 397 1384 386 C1406 384 1416 387 1419 395 C1431 389 1440 390 1440 402 C1440 414 1435 419 1426 430 C1444 425 1445 433 1427 451 C1441 451 1434 463 1415 479 C1428 477 1426 488 1408 508 C1412 518 1404 533 1393 546 C1368 593 1322 637 1278 663 C1253 680 1245 701 1237 725 L1221 770 C1218 778 1232 782 1231 792 L1196 792 L1202 758 Q1211 722 1207 700 C1196 691 1176 689 1162 691 C1144 694 1134 718 1126 741 L1105 778 L1102 787 1074 782 1083 756 1081 723 C1080 699 1069 695 1046 681 C996 637 974 568 964 497 C956 454 955 412 944 390 L936 386 C928 400 917 394 920 381 L921 367 L896 382 C887 384 895 371 902 357 L907 348 Q895 351 891 333 Z","M803 590 C801 582 807 576 817 578 C810 569 810 562 821 563 C818 552 830 551 841 556 C841 545 851 540 858 550 C869 538 878 547 883 552 C891 544 903 549 896 570 C915 578 929 596 941 611 C987 655 1047 746 1084 776 C1125 794 1178 792 1230 787 C1336 773 1407 755 1459 715 Q1480 704 1473 729 L1465 753 Q1482 748 1475 769 L1463 790 Q1479 789 1468 811 L1459 831 C1447 880 1426 933 1380 988 C1344 1030 1309 1063 1298 1096 C1277 1139 1245 1164 1237 1165 L1213 1218 1203 1237 C1231 1234 1251 1246 1258 1255 L1260 1260 C1294 1264 1320 1274 1320 1292 L1319 1312 C1311 1345 1173 1351 1065 1348 C956 1348 811 1330 805 1300 L804 1277 C808 1259 856 1244 917 1234 C955 1222 985 1193 1008 1168 L1024 1131 C1011 1093 945 1041 917 983 C881 927 879 855 878 793 C877 739 882 692 872 673 C866 687 856 678 856 664 L841 649 Q830 672 818 670 C815 665 825 649 834 637 L825 626 C817 626 811 621 812 612 C802 608 801 602 816 598 Z M1040 1134 C1034 1169 1015 1197 998 1218 L979 1233 C1023 1225 1088 1220 1133 1220 L1178 1159 1195 1120 C1144 1105 1085 1100 1040 1134 Z"]},"192":{"size":[1356,2048],"box":[424,500,700,1420],"filter":"brightness(.98) saturate(.82) contrast(1.04)","paths":["M762 531 Q760 519 773 518 Q788 514 794 533 L817 585 835 623 855 647 875 599 Q885 576 892 588 L895 612 890 633 C916 641 926 652 939 683 Q944 705 930 731 L910 754 C923 797 947 849 963 904 L978 934 Q960 947 950 930 C936 881 923 838 912 810 C938 914 971 1001 981 1083 C989 1118 1013 1152 1016 1219 Q1048 1213 1069 1225 L1094 1255 Q1110 1292 1098 1325 C1083 1380 1102 1434 1080 1504 C1068 1545 1043 1570 1018 1592 C1047 1662 1012 1732 974 1778 L951 1837 C943 1875 907 1898 869 1904 C816 1904 765 1887 726 1865 C687 1839 661 1806 643 1769 Q605 1761 592 1736 L564 1685 Q544 1653 534 1610 L520 1555 C489 1531 509 1500 502 1464 C489 1434 488 1381 500 1340 C481 1307 498 1258 514 1214 Q531 1170 552 1140 C565 1092 587 1056 611 1010 L614 967 C596 964 581 938 576 917 C539 929 512 968 477 943 Q448 929 440 891 C427 854 452 821 471 783 C489 749 516 721 540 729 Q559 728 588 751 L627 801 676 834 697 816 C701 773 702 736 729 716 C706 701 681 640 705 622 Q728 619 760 641 L794 653 795 627 778 587 Z M787 1060 C802 1041 830 1044 849 1050 C878 1050 900 1074 917 1112 L941 1178 Q914 1194 876 1186 Q816 1185 782 1209 C785 1160 789 1104 787 1060 Z M617 1081 Q646 1022 703 994 L721 1023 712 1096 669 1131 611 1149 Z"]},"193":{"size":[1356,2048],"box":[150,196,980,1848],"filter":"brightness(1.27) saturate(.85) contrast(1.04)","paths":["M178 268 L202 269 291 286 318 292 289 243 286 213 Q306 214 330 239 L371 276 414 293 Q488 242 556 233 Q685 217 758 250 L799 287 837 279 857 262 853 321 Q900 321 972 309 L1053 303 1111 300 Q1090 330 1049 346 L945 362 905 380 Q942 408 971 452 L998 519 Q1027 582 1007 640 L980 668 976 1157 Q958 1166 944 1154 L933 1160 922 1149 908 1163 899 1149 L885 1159 874 1148 858 1167 842 1156 829 1183 836 1246 844 1292 827 1375 847 1409 830 1442 864 1507 854 1543 878 1578 864 1595 890 1634 865 1655 847 1641 849 1685 871 1717 841 1735 842 1779 826 1816 839 1866 827 1915 847 1970 824 2030 797 1977 777 1916 753 1880 739 1830 712 1857 696 1908 694 1973 672 1922 666 1851 646 1816 650 1743 632 1685 629 1610 609 1552 600 1528 578 1553 552 1543 530 1555 512 1511 489 1490 478 1508 478 1559 498 1601 491 1648 545 1713 529 1750 509 1723 504 1787 485 1815 505 1866 521 1931 499 1999 477 1948 459 1898 434 1841 416 1877 377 1910 375 1869 390 1811 383 1758 377 1687 351 1625 343 1571 322 1533 332 1500 315 1466 326 1406 292 1399 292 1361 308 1310 312 1234 331 1182 321 1156 Q273 1165 228 1155 L213 1127 226 855 216 610 227 476 187 444 169 392 Q165 379 191 384 L254 397 331 424 362 424 338 385 Q287 352 251 317 Z"]},"194":{"size":[1356,2048],"box":[340,696,532,1164],"filter":"brightness(1.17) saturate(.94) contrast(1.06)","paths":["M350 706 L859 705 863 1496 749 1496 C740 1546 746 1625 755 1676 C767 1704 793 1723 816 1744 L835 1776 Q817 1781 799 1767 L770 1753 C779 1777 789 1811 779 1828 Q764 1821 755 1798 L742 1774 Q745 1807 741 1841 L738 1849 C722 1836 715 1814 719 1796 L716 1768 C698 1794 678 1817 658 1827 L641 1829 C655 1804 665 1783 672 1761 C678 1746 688 1733 697 1711 C710 1668 706 1578 699 1497 L505 1497 C499 1549 498 1616 495 1675 Q493 1702 509 1728 L523 1767 523 1822 Q506 1819 499 1802 L486 1770 Q479 1811 459 1846 Q444 1837 442 1820 L443 1785 Q425 1811 405 1826 Q400 1816 413 1796 L428 1756 Q407 1771 378 1785 L375 1774 405 1752 C427 1735 444 1716 451 1698 C460 1651 460 1566 456 1496 L349 1496 Z"]},"55":{"size":[1320,877],"box":[300,45,740,786],"filter":"brightness(1.04) contrast(1.04) saturate(.94)","paths":["M435 668 C368 578 312 453 315 350 C312 245 369 152 472 97 C553 54 650 48 747 70 C889 105 997 219 1007 396 C1016 487 992 582 950 656 L944 649 829 477 C818 396 791 302 730 266 Q662 221 601 260 C551 288 537 372 528 448 C508 506 473 609 435 668 Z","M529 439 Q550 460 568 441 L574 692 Q577 729 589 751 L628 744 658 778 Q642 794 604 803 L569 811 526 821 491 821 515 784 Q520 763 520 716 Z","M803 449 Q822 466 835 453 L835 675 Q835 716 852 739 L902 752 968 732 Q992 729 1009 747 L1030 782 Q988 790 960 780 L924 771 878 774 Q835 768 809 742 Q786 718 789 681 Z"]},"63":{"size":[989,1320],"box":[74,479,268,450],"filter":"brightness(1.08) saturate(.95) contrast(1.04)","paths":["M123 490 Q197 487 283 491 L285 500 C277 543 279 577 260 599 C245 628 221 635 213 639 L216 650 C237 659 245 672 240 692 C234 715 223 734 217 747 L218 766 228 782 Q219 790 221 801 C231 833 260 851 289 864 L314 870 Q326 873 331 890 C328 902 313 911 274 913 L120 913 Q93 911 81 900 L80 891 Q91 873 117 868 C157 851 179 832 188 802 Q190 786 182 783 L190 769 189 746 C177 721 165 710 163 688 Q160 665 184 653 L189 640 C159 634 140 615 130 582 Q122 548 123 505 L121 500 Z"]},"195":{"size":[800,533],"box":[41,94,690,402],"filter":"brightness(1.02) saturate(.95)","paths":["M50 128 Q51 122 59 122 C56 113 68 108 79 110 Q91 113 96 124 L117 125 Q143 127 171 128 C189 119 213 114 242 110 C298 103 361 103 426 103 C511 103 578 109 618 130 L676 132 Q680 121 687 118 Q696 115 704 117 Q715 120 716 126 L720 132 Q724 140 715 144 L698 148 L689 162 L679 179 L684 209 Q690 231 700 247 Q709 256 703 265 Q699 271 693 267 L665 247 Q638 252 609 263 L607 286 L605 331 L602 370 L604 389 L610 400 Q620 410 614 423 L607 428 Q617 434 615 443 Q610 449 603 449 Q599 451 593 448 Q587 452 581 448 Q573 453 568 447 L559 449 Q555 454 550 454 Q543 450 537 452 L533 474 Q492 485 438 487 L315 488 Q276 488 244 481 Q236 473 240 453 Q232 459 225 452 Q218 454 212 448 Q206 455 196 452 Q187 456 178 452 Q170 446 172 439 Q174 434 181 432 L181 424 Q171 424 172 415 Q173 405 177 399 L174 340 L172 291 L170 250 Q143 235 116 245 L87 261 Q77 272 72 268 Q66 265 72 253 Q82 240 88 224 Q96 207 91 192 L87 179 Q85 162 89 153 L78 146 L56 140 Q48 136 50 128 Z M109 163 C121 156 144 153 164 151 C176 174 180 214 169 228 Q153 242 131 231 Q114 219 106 199 Q96 178 109 163 Z M616 160 Q645 160 660 170 Q678 177 671 194 C664 217 646 230 615 235 L611 216 Q609 180 616 160 Z"]},"196":{"size":[1000,847],"box":[111,94,832,587],"filter":"brightness(1.02) saturate(.95)","paths":["M126 258 Q129 246 135 240 C133 232 130 225 132 210 L132 185 C136 171 147 158 163 145 C184 123 206 110 239 105 C266 100 294 103 321 111 C345 116 361 124 366 142 L366 184 Q355 219 361 254 C360 283 371 306 394 317 C419 329 452 326 488 324 C528 322 554 327 582 343 C615 362 642 397 660 431 Q667 445 665 462 Q671 475 699 475 Q713 469 731 476 Q760 482 801 485 L883 487 Q913 490 923 505 Q931 516 927 532 Q926 546 913 551 Q888 552 851 545 L784 532 Q743 523 712 511 Q694 518 682 540 Q667 567 645 575 Q618 581 591 576 L580 583 Q567 604 563 630 Q561 644 569 648 L603 653 L627 650 Q638 650 647 660 L649 665 L628 665 Q606 667 590 662 L577 662 L548 660 L532 657 L512 662 L478 661 L453 658 L442 653 Q448 650 474 650 L502 646 Q509 641 509 628 L504 610 Q494 599 499 583 L491 574 Q477 578 467 566 L459 555 Q452 558 438 552 C401 537 374 521 348 507 C330 499 320 484 316 465 Q307 445 300 422 Q282 397 274 368 Q265 325 264 280 L260 253 Q255 233 240 224 Q228 215 210 212 Q192 218 175 232 L151 246 Q149 261 137 270 Q129 276 126 268 Z"]}};
let exhibitSerial=0;
function exhibit(id){
 const m=exhibitMasks[id],uid='exhibit-outline-'+(++exhibitSerial);
 const clip=node('clipPath',{id:uid,clipPathUnits:'userSpaceOnUse'},m.paths.map(d=>node('path',{d,'clip-rule':'evenodd'})));
 const defs=node('defs',{},[clip]);
 const image=node('image',{href:pictures[id],x:0,y:0,width:m.size[0],height:m.size[1],preserveAspectRatio:'none','clip-path':'url(#'+uid+')'});
 image.style.filter=m.filter;
 const svg=node('svg',{viewBox:m.box.join(' '),preserveAspectRatio:'xMidYMid meet','aria-hidden':'true'},[defs,image]);
 svg.classList.add('exhibit-cutout');return svg
}
function flipCue(){
 const span=document.createElement('span');span.className='flip-cue';span.setAttribute('aria-hidden','true');span.textContent='↗';return span
}
const roleTiles=[];
const tileLabels=[['Встречают посетителей',0,195],['Помогают на мероприятиях',1,191],['Проводят мастер-классы',3,194],['Ведут соцсети',4,196]];
tileLabels.forEach(([title,i,objectId])=>{
 const button=document.createElement('button');button.type='button';button.className='role-tile';
 button.setAttribute('aria-label',title+' — показать фотографию');button.setAttribute('aria-pressed','false');
 const wrap=document.createElement('span');wrap.className='role-turn';
 const front=document.createElement('span');front.className='role-face role-front';
 const label=document.createElement('span');label.className='role-title';label.textContent=title;
 front.append(label,flipCue(),exhibit(objectId));
 const back=document.createElement('span');back.className='role-face role-back';back.append(photo(roles[i][2]));
 wrap.append(front,back);button.append(wrap);
 roleTiles.push(button);
 button.addEventListener('click',()=>{
  const shouldOpen=button.getAttribute('aria-pressed')!=='true';
  if(shouldOpen&&mobileLayout.matches)roleTiles.forEach(tile=>{if(tile!==button)tile.setAttribute('aria-pressed','false')});
  button.setAttribute('aria-pressed',String(shouldOpen))
 });
 button.addEventListener('keydown',e=>{if(e.key==='Escape')button.setAttribute('aria-pressed','false')});
 $('#role-tiles').append(button)
});
function detailsItem(target,title,copy,index,prefix,open=false){
 const group=document.createElement('div');group.className=prefix==='role'?'role':'direction';
 const id=prefix+'-'+index;
 group.innerHTML='<button class="disclosure" aria-controls="'+id+'" aria-expanded="'+open+'">'+title+'<span class="plus" aria-hidden="true"></span></button><div class="details" id="'+id+'"><div><p>'+copy+'</p></div></div>';
 target.append(group);return group.querySelector('button')
}
roles.forEach(([title,copy,id],i)=>{
 const d=detailsItem($('.directions'),title,copy,i,'direction',false);
 d.onclick=()=>{
  const shouldOpen=d.getAttribute('aria-expanded')!=='true';
  $$('.directions .disclosure').forEach(button=>button.setAttribute('aria-expanded','false'));
  if(shouldOpen)d.setAttribute('aria-expanded','true');
 }
});
const faqArt=[191,195,194,63,196,193];
const faqClosers=[];
faq.forEach(([question,answer],i)=>{
 const item=document.createElement('li');item.className='faq-tile';
 const turn=document.createElement('div');turn.className='faq-turn';
 const front=document.createElement('button');front.type='button';front.className='faq-face faq-front';
 const answerId='faq-answer-'+(i+1);
 front.setAttribute('aria-expanded','false');front.setAttribute('aria-controls',answerId);
 const title=document.createElement('span');title.className='faq-title';title.textContent=question;
 front.append(title,flipCue(),exhibit(faqArt[i]));
 const back=document.createElement('div');back.id=answerId;back.className='faq-face faq-back';
 const h=document.createElement('h3');h.textContent=question;
 const close=document.createElement('button');close.type='button';close.className='faq-close';
 close.setAttribute('aria-label','Закрыть ответ');close.textContent='↙';
 const copy=document.createElement('p');copy.innerHTML=answer;
 back.append(h,close,copy);turn.append(front,back);item.append(turn);
 let pinned=false,blocked=false;
 function setFlipped(open,focus=false){
  item.classList.toggle('is-flipped',open);front.setAttribute('aria-expanded',String(open));
  back.inert=!open;back.setAttribute('aria-hidden',String(!open));
  front.tabIndex=open?-1:0;front.setAttribute('aria-hidden',String(open));
  if(focus)(open?close:front).focus({preventScroll:true})
 }
 setFlipped(false);
 const closeFromOther=()=>{pinned=false;blocked=false;setFlipped(false)};
 faqClosers.push(closeFromOther);
 front.addEventListener('click',e=>{
  if(mobileLayout.matches)faqClosers.forEach(closeOther=>{if(closeOther!==closeFromOther)closeOther()});
  pinned=true;setFlipped(true,e.detail===0||document.activeElement===front)
 });
 item.addEventListener('pointerenter',e=>{if(!mobileLayout.matches&&e.pointerType==='mouse'&&!blocked&&!item.contains(document.activeElement))setFlipped(true)});
 item.addEventListener('pointerleave',e=>{
  if(mobileLayout.matches||e.pointerType!=='mouse')return;blocked=false;
  if(!pinned&&!back.contains(document.activeElement))setFlipped(false)
 });
 close.addEventListener('click',()=>{pinned=false;blocked=true;setFlipped(false,true)});
 item.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();pinned=false;blocked=true;setFlipped(false,true)}});
 item.addEventListener('focusout',()=>{queueMicrotask(()=>{if(!pinned&&!item.matches(':hover')&&!item.contains(document.activeElement))setFlipped(false)})});
 $('.faq').append(item)
});
/* Accessible dialogs and swipe/keyboard gallery navigation. */
const light=$('#light'),join=$('#join');
let lightGroup=[],lightIndex=0;
function openLight(id,group=[id]){
 lightGroup=group.includes(id)?group:[id];lightIndex=lightGroup.indexOf(id);
 renderLight();if(!light.open)light.showModal()
}
function renderLight(){
 const id=lightGroup[lightIndex],img=$('#light img');
 img.src=displayPicture(id);img.alt=alt[id]||'Фотография из архива ГИМ';
 $('#light-index').textContent=pad(lightIndex+1);$('#light-total').textContent=pad(lightGroup.length);
 $('#light .controls').hidden=lightGroup.length<2
}
function nextLight(dir){if(lightGroup.length){lightIndex=(lightIndex+lightGroup.length+dir)%lightGroup.length;renderLight()}}
$$('[data-light]').forEach(b=>b.onclick=()=>nextLight(num(b.dataset.light)));
$$('[data-join]').forEach(b=>b.onclick=()=>{if(b.classList.contains('mobile-nav-cta'))closeMenu(true);join.showModal()});
$$('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
function swipe(el,move){
 let origin=null,suppress=false;
 el.addEventListener('pointerdown',e=>{if(e.isPrimary){origin=[e.clientX,e.clientY];suppress=false}});
 el.addEventListener('pointercancel',()=>origin=null);
 el.addEventListener('pointerup',e=>{if(!origin)return;const x=e.clientX-origin[0],y=e.clientY-origin[1];origin=null;if(Math.abs(x)>35&&Math.abs(x)>Math.abs(y)*1.25){suppress=true;move(x<0?1:-1)}});
 el.addEventListener('click',e=>{if(suppress&&e.detail){e.preventDefault();e.stopPropagation();suppress=false}},true)
}
swipe($('#light img'),nextLight);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')closeMenu(true);
 const dir=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
 if(!dir||e.altKey||e.ctrlKey||e.metaKey)return;
 if(light.open)nextLight(dir);
 else return;
 e.preventDefault()
});
const menuLayout=matchMedia('(max-width: 900px)');
const menu=$('.menu'),nav=$('#nav');
function setMenu(open,restoreFocus=false){
 const wasOpen=nav.classList.contains('open');
 open=Boolean(open&&menuLayout.matches);
 nav.classList.toggle('open',open);
 menu.setAttribute('aria-expanded',String(open));
 menu.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню');
 document.documentElement.classList.toggle('mobile-menu-open',open);
 // Nothing behind the full-screen menu can receive focus or pointer input.
 for(const el of [$('#main'),$('.site-footer')])el.inert=open;
 if(!open&&wasOpen&&restoreFocus&&menuLayout.matches)menu.focus({preventScroll:true});
}
function closeMenu(restoreFocus=false){setMenu(false,restoreFocus)}
menu.onclick=e=>{
 const open=!nav.classList.contains('open');setMenu(open);
 if(open&&e.detail===0)nav.querySelector('a')?.focus({preventScroll:true})
};
function mobileLayoutChanged(){closeMenu()}
if(menuLayout.addEventListener)menuLayout.addEventListener('change',mobileLayoutChanged);
else menuLayout.addListener(mobileLayoutChanged);
document.addEventListener('click',e=>{if(!menu.contains(e.target)&&!nav.contains(e.target))closeMenu()});
document.addEventListener('keydown',e=>{
 if(e.key!=='Tab'||!nav.classList.contains('open'))return;
 const items=[...nav.querySelectorAll('a,button'),menu];
 const current=items.indexOf(document.activeElement);
 if(current===-1||(e.shiftKey&&current===0)||(!e.shiftKey&&current===items.length-1)){
  e.preventDefault();items[e.shiftKey?items.length-1:0].focus()
 }
});
$$('[data-top]').forEach(b=>b.onclick=()=>window.scrollTo({top:0,behavior:reduced.matches?'auto':'smooth'}));
$$('[data-scroll]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.scroll)?.scrollIntoView({behavior:reduced.matches?'auto':'smooth'}));
/* All routes remain in this standalone HTML file. */
const pageTitles={home:'ГИМ — волонтёры',about:'О нас',projects:'Проекты',team:'Волонтёрам'};
let activePage='',lastRoute='';
const positions=new Map();
if('scrollRestoration' in history)history.scrollRestoration='manual';
function route(back=false){
 const hash=location.hash.slice(1)||'home';
 const [page,chapter]=hash.split('/');
 const next=Object.hasOwn(pageTitles,page)?page:'home';
 const selected=next==='projects'&&projects.some((_,i)=>pad(i+1)===chapter);
 const previous=lastRoute;
 if(previous&&previous!==hash)positions.set(previous,window.scrollY);
 $$('dialog[open]').forEach(d=>d.close());closeMenu();
 activePage=next;lastRoute=hash;document.body.classList.toggle('route-projects',next==='projects');document.body.classList.toggle('route-about',next==='about');document.body.classList.toggle('route-team',next==='team');
 $$('[data-page]').forEach(el=>{el.hidden=el.dataset.page!==next});
 $$('#nav a').forEach(el=>{if(el.hash==='#'+next)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')});
 document.title=next==='home'?pageTitles.home:pageTitles[next]+' — ГИМ волонтёры';
 const target=selected?$('#project-'+chapter):$('[data-page="'+next+'"] h1');
 if(previous)target?.focus({preventScroll:true});
 const y=back&&positions.has(hash)?positions.get(hash):selected?Math.max(0,target.getBoundingClientRect().top+window.scrollY-30):0;
 window.scrollTo({top:y,left:0,behavior:'instant'});
 const current=$('[data-page="'+next+'"]');
 current.querySelectorAll('.waiting').forEach(el=>el.classList.remove('waiting'));
 if(previous&&next!=='home'&&!selected&&!back&&!reduced.matches){current.classList.remove('page-enter');requestAnimationFrame(()=>current.classList.add('page-enter'))}
 setupReveal(current)
}
document.addEventListener('click',event=>{
 if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 const link=event.target.closest('a[href^="#"]');if(!link)return;
 event.preventDefault();
 if(link.hash!==location.hash){try{history.pushState(null,'',link.hash)}catch{location.hash=link.hash;return}}
 route(false)
});
addEventListener('popstate',()=>route(true));
addEventListener('hashchange',()=>{if((location.hash.slice(1)||'home')!==lastRoute)route(true)});
let observer;
function setupReveal(current){
 if(reduced.matches||!('IntersectionObserver' in window))return;
 observer?.disconnect();
 observer=new IntersectionObserver(entries=>{
  entries.forEach(({target,isIntersecting})=>{if(isIntersecting){target.classList.remove('waiting');observer.unobserve(target)}})
 },{rootMargin:'0px 0px -2% 0px'});
 current.querySelectorAll('.reveal').forEach(el=>{
  if(el.getBoundingClientRect().top>innerHeight*.96){el.classList.add('waiting');observer.observe(el)}
 })
}
/* Keep short Russian conjunctions and prepositions with the word that follows. */
function typography(root){
 const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 const glue=/(^|[\s«(])(в|во|и|а|но|с|со|у|к|ко|о|об|обо|от|ото|без|до|за|из|из-за|из-под|на|над|по|при|про|под|для|перед|через|после|около|вместо|между|ради|или|не|ни|что|как|где|чем|если|среди|вдоль|насчёт|против) +(?=\S)/giu;
 let n;while((n=walk.nextNode())){
  if(!n.parentElement||n.parentElement.closest('script,style,svg'))continue;
  const before=n.data;n.data=before.replace(glue,'$1$2\u00a0').replace(glue,'$1$2\u00a0').replace(/ (—|–)(?=\s)/g,'\u00a0$1').replace(/(\d) (часов|лет|раза|дня)/gu,'$1\u00a0$2')
 }
}
typography(document.body);route();
