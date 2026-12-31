'use strict';
(() => {
 const byId = id => document.getElementById(id);
 const file = key => 'assets/' + key + '.webp';
 const buttons = [...document.querySelectorAll('[data-cat]')];
 const options = byId('options'), open = byId('open'), shot = byId('shot');
 const viewer = byId('viewer'), large = byId('large'), vista = byId('vista');
 const menu = document.querySelector('.menu-control');
 const modKey = '<kbd>Shift</kbd> или <kbd>Ctrl</kbd>';
 const towns = [
   ['castle','Замок'], ['rampart','Оплот'], ['tower','Башня'],
   ['inferno','Инферно'], ['necropolis','Некрополис'], ['dungeon','Темница'],
   ['stronghold','Цитадель'], ['fortress','Крепость'], ['conflux','Сопряжение'],
   ['cove','Причал'], ['factory','Фабрика'], ['bulwark','Кронверк']
 ];
 const galleries = {
   fight: [
     {key:'active',label:'Мой ход',color:'#60ddd2',title:'Ход активного отряда',
      text:'Бирюзовые клетки показывают, куда может пойти ваш отряд. Попробуйте прямо на этом снимке! Зажмите ' + modKey + ' и ведите курсор от левой армии к правой.'},
     {key:'ally',label:'Союзник',color:'#79a8ff',title:'Ход союзника',
      text:'Синим показан пример хода союзника. В игре зажмите ' + modKey + ' и наведите курсор на его фигуру или клетку. Отпустите клавишу, чтобы вернуться к текущему ходу.'},
     {key:'enemy',label:'Противник',color:'#ff8069',title:'Ход противника',
      text:'Красным показаны клетки, до которых противник может добраться за ход. В игре удерживайте ' + modKey + ' над нужным отрядом. Так проще выбрать безопасное место перед его ходом.'},
     {key:'siege',label:'Осада',color:'#eead68',title:'Бой у крепостной стены',
      text:'При осаде подсветка учитывает укрепления и ворота. Для летающих отрядов мод проверяет, где они могут приземлиться. Скрытые ловушки на такой подсказке не видны.'}
   ],
   town: towns.map(([key,title]) => ({key,title,
     text:'Выберите один из 12 городов, чтобы рассмотреть его постройки и рельеф. В галерее показаны игровые кадры с полностью отстроенными городами.'})),
   map: [
     {key:'adventure',label:'Заснеженные земли',title:'Лес и снежные перевалы',
      text:'На карте видны перепады высоты, тени от деревьев и отдельные постройки. Профиль Classic HD пропускает скрытые за ними части фона, чтобы на плотных участках оставалось меньше работы для видеокарты.'},
     {key:'swamp',label:'Болота',title:'Болотные тропы',
      text:'Поляны среди деревьев, дороги и озёра на карте приключений. Чтобы рассмотреть мелкие детали в игре, откройте меню сочетанием <kbd>Ctrl</kbd> + <kbd>O</kbd> и выберите масштаб «100%».'}
   ]
 };
 const panoramas = [['bulwark','Кронверк'],['cove-evening','Причал на закате'],['conflux','Сопряжение'],['cove','Причал ночью']];
 const selection = {fight:0, town:0, map:0};
 let category = 'fight', scene = 0, preview = null, pointer = null;
 const modulo = (value,n) => (value % n + n) % n;
 function getItem() {
   return galleries[category][preview ?? selection[category]];
 }
 function display(){
   const item = getItem();
   const path = file(item.key);
   if (shot.getAttribute('src') !== path) shot.src = path;
   shot.alt = item.title + ' — игровой кадр Heroes3D Classic HD';
   open.href = path;
   byId('shot-name').textContent = item.title;
   byId('explain').innerHTML = item.key === 'active' && !matchMedia('(any-hover: hover)').matches
     ? 'Бирюзовые клетки показывают доступный ход вашего отряда. Нажмите «Союзник» или «Противник», чтобы сравнить зоны. В игре удерживайте ' + modKey + ' и наведите курсор на отряд.'
     : item.text;
   const select = options.querySelector('select');
   if (select) select.selectedIndex = selection.town;
   options.querySelectorAll('[data-slide]').forEach((b,i) => {
     b.setAttribute('aria-pressed', String(i === (preview ?? selection[category])));
   });
   if (viewer.open){
     large.src = path;
     large.alt = shot.alt;
     byId('source').href = path;
     byId('view-title').textContent = item.title;
     byId('slide-number').textContent = (selection[category]+1) + ' / ' + galleries[category].length;
   }
 }
 function choose(index){
   preview = null;
   selection[category] = modulo(index,galleries[category].length);
   display();
 }
 const step = delta => choose(selection[category] + delta);
 function createArrow(delta){
   const arrow = byId(delta === -1 ? 'back' : 'forward').cloneNode(true);
   arrow.removeAttribute('id');
   arrow.setAttribute('aria-label',delta === -1 ? 'Предыдущий город' : 'Следующий город');
   arrow.addEventListener('click',() => step(delta));
   return arrow;
 }
 function changeCategory(next){
   pointer = preview = null;
   category = next;
   buttons.forEach(b => b.setAttribute('aria-pressed',String(b.dataset.cat === next)));
   options.replaceChildren();
   if (category === 'town'){
     const select = document.createElement('select');
     select.setAttribute('aria-label','Выберите город');
     towns.forEach(([key,title]) => select.add(new Option(title,key)));
     select.addEventListener('change',() => choose(select.selectedIndex));
     options.append(createArrow(-1),select,createArrow(1));
   } else {
     galleries[category].forEach((item,index) => {
       const btn = document.createElement('button');
       btn.type = 'button';
       btn.dataset.slide = String(index);
       btn.textContent = item.label;
       if(item.color){
         btn.style.setProperty('--accent',item.color);
         btn.prepend(document.createElement('i'));
       }
       btn.addEventListener('click',() => choose(index));
       options.append(btn);
     });
   }
   display();
 }
 buttons.forEach(b => b.addEventListener('click',() => changeCategory(b.dataset.cat)));
 function setPreview(value){
   if (preview === value) return;
   preview = value;
   display();
 }
 function previewFrom(event){
   if(category !== 'fight' || viewer.open || selection.fight === 3) return;
   const held = (event.shiftKey || event.ctrlKey) && !event.altKey && !event.metaKey;
   setPreview(pointer !== null && held ? (pointer < .5 ? 1 : 2) : null);
 }
 const leave = () => { pointer = null; setPreview(null); };
 open.addEventListener('pointermove',e => {
   if (e.pointerType === 'touch') return;
   const rect = open.getBoundingClientRect();
   pointer = (e.clientX - rect.left) / rect.width;
   previewFrom(e);
 });
 open.addEventListener('pointerleave',leave);
 window.addEventListener('blur',leave);
 window.addEventListener('keyup',previewFrom);
 open.addEventListener('click',e => {
   if (typeof viewer.showModal !== 'function' || e.ctrlKey || e.shiftKey || e.metaKey || e.altKey) return;
   e.preventDefault();
   leave();
   viewer.showModal();
   display();
 });
 byId('close').addEventListener('click',() => viewer.close());
 byId('back').addEventListener('click',() => step(-1));
 byId('forward').addEventListener('click',() => step(1));
 viewer.addEventListener('click',e => {
   if(e.target === viewer || e.target.classList.contains('view-screen')) viewer.close();
 });
 viewer.addEventListener('close',() => { large.removeAttribute('src'); });
 let touch = null;
 large.addEventListener('touchstart',e => { touch = e.touches.length === 1 ? e.touches[0] : null; },{passive:true});
 large.addEventListener('touchend',e => {
   if (!touch || e.touches.length || window.visualViewport?.scale > 1) return;
   const dx = e.changedTouches[0].clientX - touch.clientX;
   const dy = e.changedTouches[0].clientY - touch.clientY;
   if (Math.abs(dx) > Math.max(Math.abs(dy)*1.6,52)) step(dx>0 ? -1 : 1);
   touch = null;
 },{passive:true});
 function setMenu(expanded){
   menu.setAttribute('aria-expanded',String(expanded));
   menu.setAttribute('aria-label', expanded ? 'Закрыть навигацию' : 'Открыть навигацию');
 }
 const menuOpen = () => menu.getAttribute('aria-expanded') === 'true';
 menu.addEventListener('click',() => setMenu(!menuOpen()));
 document.addEventListener('click',e => { if(menuOpen() && !menu.contains(e.target))setMenu(false); });
 document.addEventListener('focusin',e => { if(menuOpen() && !e.target.closest('.mast'))setMenu(false); });
 window.addEventListener('keydown',e => {
   if (e.key === 'Escape' && menuOpen()){setMenu(false);menu.focus();return;}
   if ((viewer.open || (e.target.closest?.('.gallery') && e.target.tagName !== 'SELECT')) &&
        ['ArrowLeft','ArrowRight'].includes(e.key) && !(e.altKey || e.metaKey || e.ctrlKey || e.shiftKey)){
     e.preventDefault();
     step(e.key === 'ArrowLeft' ? -1 : 1);
     if (e.target.hasAttribute('data-slide')) options.children[selection[category]].focus({preventScroll:true});
   }
   if(e.key === 'Shift' || e.key === 'Control') previewFrom(e);
 });
 function turn(delta){
   scene = modulo(scene+delta,panoramas.length);
   const requested = scene, [key,label] = panoramas[scene];
   const img = new Image();
   img.onload = () => {
     if (requested !== scene) return;
     vista.src = img.src;
     byId('vista-name').textContent = label;
   };
   img.src = file(key);
 }
 byId('vista-next').addEventListener('click',() => turn(1));
 byId('vista-prev').addEventListener('click',() => turn(-1));
 let timer;
 const copy = byId('copy');
 copy.addEventListener('click',async() => {
   clearTimeout(timer);
   const sum = byId('sha');
   const label = copy.querySelector('span'),icon = copy.querySelector('use');
   try{
     await navigator.clipboard.writeText(sum.textContent.trim());
     label.textContent = 'Сумма скопирована';
     icon.setAttribute('href','#tick');
   }catch{
     const range = document.createRange();
     range.selectNodeContents(sum);
     const selected = window.getSelection();
     selected.removeAllRanges();
     selected.addRange(range);
     label.textContent = 'Скопируйте выделенную сумму';
   }
   timer = setTimeout(() => {
     label.textContent = 'Скопировать сумму';
     icon.setAttribute('href','#copy-icon');
   },3000);
 });
 const fragments = {'#battles':'fight','#towns':'town','#maps':'map'};
 function updateFragment(){
   if(fragments[location.hash]) changeCategory(fragments[location.hash]);
 }
 changeCategory(fragments[location.hash] || 'fight');
 window.addEventListener('hashchange',updateFragment);
 document.documentElement.classList.add('js');
})();
