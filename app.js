/* =========================================================
   CASPIAN Tech Store — сайт + панель сотрудника (демо)
   Данные хранятся в браузере (IndexedDB). Для рабочей версии
   этот слой меняется на сервер/БД — интерфейс остаётся тем же.
   ========================================================= */
const ADMIN_PASS='1234';
const PAGE=document.body.dataset.page||'store';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,8)+Date.now().toString(36).slice(-5);
const fmt=n=>Math.round(+n||0).toString().replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' ₸';
const clone=o=>JSON.parse(JSON.stringify(o));

/* ---------------- ICONS ---------------- */
const IC={
 pin:'<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
 shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
 swap:'<path d="M4 8h14l-3.5-3.5M20 16H6l3.5 3.5"/>',
 card:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18M7 15h4"/>',
 truck:'<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
 wrench:'<path d="M15 4a5 5 0 0 0-4.6 6.9L4 17.3V20h2.7l6.4-6.4A5 5 0 0 0 20 9l-3 1-2-2 1-3z"/>',
 cash:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
 plug:'<path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.5-4.5"/>',
 x:'<path d="M6 6l12 12M18 6L6 18"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
 trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
 copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
 eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 eyeoff:'<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6C3.8 8.4 2 12 2 12s3.5 7 10 7c1.8 0 3.4-.5 4.8-1.3"/>',
 left:'<path d="M15 5l-7 7 7 7"/>', right:'<path d="M9 5l7 7-7 7"/>',
 up:'<path d="M12 19V5M5 12l7-7 7 7"/>', down:'<path d="M12 5v14M5 12l7 7 7-7"/>',
 star:'<path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.3l1-6.2L3 9.7l6.2-.9z"/>',
 logout:'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',
 tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
 box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
 sliders:'<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
 db:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
 upload:'<path d="M12 16V4M6 10l6-6 6 6M4 20h16"/>',
 ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
 check:'<path d="M5 12l5 5 9-10"/>',
 fire:'<path d="M12 22c4 0 7-2.7 7-7 0-3-1.6-5.4-3.5-7.3.1 2-1 3.3-2.3 3.3C14 8 13 5 10 2c0 4-5 6.5-5 13 0 4.3 3 7 7 7z"/>',
 ig:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".9" fill="currentColor"/>',
 play:'<path d="M7 4l13 8-13 8z"/>',
 wa:'<path d="M20.5 3.5A11 11 0 0 0 3.2 17.3L2 22l4.8-1.2A11 11 0 0 0 20.5 3.5zM12 20a8 8 0 0 1-4.2-1.2l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 5 5 0 0 0 1 2.6 11 11 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.6-.3z"/>',
 tg:'<path d="M21.5 4.3L18.4 19c-.2 1-.9 1.3-1.7.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.2 13 1.5 11.5c-1-.3-1-1 .2-1.5l18.4-7.1c.9-.3 1.6.2 1.4 1.4z"/>'
};
const FILLED=['wa','tg','play'];
const icon=(n,c='')=>`<svg class="ic ${FILLED.includes(n)?'f':''} ${c}" viewBox="0 0 24 24">${IC[n]||''}</svg>`;
const SVC_ICONS=['swap','cash','shield','card','truck','wrench','plug','tag','box','star','phone','clock'];
const logoMark=()=>`<svg viewBox="0 0 24 24" fill="none"><defs><linearGradient id="lgm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#5fd0ff"/></linearGradient></defs><path d="M18.5 6.5A8 8 0 1 0 18.5 17.5" stroke="url(#lgm)" stroke-width="2.6" stroke-linecap="round"/><path d="M8 12.6c1.3-1.2 2.6-1.2 3.9 0s2.6 1.2 3.9 0" stroke="#5fd0ff" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const logo=(attr='')=>{const s=S.data.settings;return `<div class="logo" ${attr}><div class="logo-mark">${logoMark()}</div><div class="logo-txt"><b>${esc(s.brand)}</b><small>${esc(s.sub)}</small></div></div>`};

/* ---------------- CATALOG OF MODELS ---------------- */
const MODELS=window.MODELS||{};
const CATS=[['all','Все'],['iPhone','iPhone'],['iPad','iPad'],['Mac','MacBook'],['Watch','Apple Watch'],['AirPods','AirPods'],['Аксессуары','Аксессуары']];
const catName=c=>(CATS.find(x=>x[0]===c)||[0,c])[1];
const optLabel=c=>c==='Watch'?'Размер корпуса':(c==='iPhone'||c==='iPad'||c==='Mac')?'Память':'Вариант';
const preset=(cat,m)=>(MODELS[cat]||[]).find(p=>p.m===m);
const catIcon=c=>{const m=(MODELS[c]||[])[0];const col=m&&m.col.find(x=>x.img);return col?col.img:''};
const THEMES={
 'photo-giveaway':{bg:"url('img/promo-giveaway.jpg')",photo:1,name:'iPhone Air + AirPods 4'},
 'photo-tradein':{bg:"url('img/promo-tradein.jpg')",photo:1,name:'Trade-in'},
 'photo-orange':{bg:"url('img/promo-orange.jpg')",photo:1,name:'17 Pro Max'},
 'photo-blue':{bg:"url('img/promo-blue.jpg')",photo:1,name:'17 Pro'},
 blue:{bg:'linear-gradient(135deg,#0a2466,#1f6bff 58%,#5fd0ff)'},
 violet:{bg:'linear-gradient(135deg,#240c55,#6b3bff 58%,#c08bff)'},
 orange:{bg:'linear-gradient(135deg,#4d1a00,#ff6a1a 58%,#ffc06b)'},
 green:{bg:'linear-gradient(135deg,#033d2b,#13a874 58%,#8ef0c4)'},
 red:{bg:'linear-gradient(135deg,#4d0012,#e0193d 58%,#ff8a9e)'},
 dark:{bg:'linear-gradient(135deg,#0b1222,#18233d 58%,#2b3d66)'}
};
const GRADES=['Идеальное','Отличное','Хорошее','Есть следы использования'];
const QUICK={
 new:['Новый, запечатан','Официальная гарантия Apple','Гарантия магазина 1 год','eSIM + nano-SIM','Полный комплект'],
 used:['Без ремонта','Все функции работают','Face ID работает','Оригинальный дисплей','Полный комплект','Только устройство','Проверен по 40 пунктам','Гарантия магазина 1 год']
};

/* ---------------- STORAGE (IndexedDB) ---------------- */
const DATA_KEY='data-v2';
const DB={db:null,
 open(){return new Promise((res,rej)=>{const r=indexedDB.open('caspian-demo',1);r.onupgradeneeded=()=>{r.result.createObjectStore('kv');r.result.createObjectStore('media')};r.onsuccess=()=>{this.db=r.result;res()};r.onerror=()=>rej(r.error)})},
 run(st,mode,fn){return new Promise((res,rej)=>{const t=this.db.transaction(st,mode);const q=fn(t.objectStore(st));t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)})},
 get(k){return this.run('kv','readonly',s=>s.get(k))},
 set(k,v){return this.run('kv','readwrite',s=>s.put(v,k))},
 mget(id){return this.run('media','readonly',s=>s.get(id))},
 mput(id,b){return this.run('media','readwrite',s=>s.put(b,id))},
 mdel(id){return this.run('media','readwrite',s=>s.delete(id))},
 mclear(){return this.run('media','readwrite',s=>s.clear())}
};
const MEDIA={};
async function loadMedia(ids){for(const id of ids){if(!id||MEDIA[id])continue;const b=await DB.mget(id).catch(()=>null);if(b)MEDIA[id]=URL.createObjectURL(b)}}
const allMediaIds=()=>[...S.data.products.flatMap(p=>p.media.map(m=>m.id)),...S.data.promos.map(p=>p.img).filter(Boolean)];
const bc='BroadcastChannel' in window?new BroadcastChannel('caspian-demo'):null;
async function persist(){await DB.set(DATA_KEY,S.data);bc&&bc.postMessage('upd')}

/* ---------------- DEMO DATA ---------------- */
function mk(cat,model,cond,prices,o={}){
 const pr=preset(cat,model)||{mem:[],col:[]};
 const mems=Object.keys(prices).filter(Boolean);
 const cols=(o.cols?pr.col.filter(c=>o.cols.includes(c.name)):pr.col).map(c=>({...c}));
 const pp={};for(const[k,v]of Object.entries(prices))pp[k]=Array.isArray(v)?{price:v[0],old:v[1]||''}:{price:v,old:''};
 return {id:uid(),cat,model,cond,battery:o.bat||null,grade:o.grade||'',desc:o.desc||'',mems,cols,prices:pp,media:[],featured:!!o.hit,hidden:false,inStock:o.out?false:true,created:Date.now()-(o.age||0)*36e5};
}
function seed(){return {
 v:2,
 settings:{brand:'CASPIAN',sub:'TECH STORE',
  heroKicker:'Apple-техника в наличии · Темиртау',heroTitle:'Новая и б/у техника Apple',heroAccent:'в Темиртау',
  heroText:'iPhone, iPad, MacBook, AirPods и Apple Watch. Trade-in, выкуп по высокой цене, гарантия 1 год и рассрочка Kaspi.',
  stats:[{b:'13 тыс.+',t:'подписчиков в Instagram'},{b:'1 год',t:'гарантия на устройства'},{b:'Kaspi',t:'рассрочка без переплат'}],
  ticker:'TRADE-IN · НОВАЯ И Б/У ТЕХНИКА APPLE · ВЫКУПИМ ДОРОГО · ГАРАНТИЯ 1 ГОД · KASPI РАССРОЧКА · ДОСТАВКА · СЕРВИС',
  phone:'+7 706 705 44 44',whatsapp:'77067054444',instagram:'caspian_temirtau',telegram:'',
  address:'г. Темиртау, ул. Металлургов, 25',hours:'Ежедневно, 10:00 — 20:00',mapQuery:'Темиртау, улица Металлургов 25',
  catalogTitle:'Каталог',catalogText:'Актуальное наличие в магазине. Выберите модель, память и цвет — и напишите нам в WhatsApp.'},
 services:[
  {icon:'swap',t:'Trade-in',d:'Сдайте старое устройство в зачёт нового — оценка за 10 минут.'},
  {icon:'cash',t:'Выкупим дорого',d:'Купим ваш iPhone, iPad или MacBook по честной рыночной цене.'},
  {icon:'shield',t:'Гарантия 1 год',d:'Гарантия на все устройства — и новые, и б/у.'},
  {icon:'card',t:'Kaspi рассрочка',d:'Оформим рассрочку Kaspi прямо в магазине.'},
  {icon:'truck',t:'Доставка',d:'Доставим заказ по Темиртау в удобное время.'},
  {icon:'wrench',t:'Сервис',d:'Диагностика, замена стекла, дисплея и аккумулятора.'}
 ],
 promos:[
  {id:uid(),title:'Розыгрыш iPhone 17 Air и AirPods 4',text:'Подпишитесь на наш Instagram, отметьте двух друзей и участвуйте в розыгрыше.',badge:'Розыгрыш',until:'2026-12-31',theme:'photo-giveaway',btn:'Участвовать',link:'ig',url:'',img:null,active:true},
  {id:uid(),title:'Trade-in: старый iPhone в зачёт нового',text:'Принесите своё устройство — оценим и зачтём его стоимость в покупку.',badge:'Trade-in',until:'',theme:'photo-tradein',btn:'Оценить устройство',link:'wa',url:'',img:null,active:true},
  {id:uid(),title:'Стекло и чехол в подарок',text:'При покупке любого нового iPhone — защитное стекло и чехол бесплатно.',badge:'Подарок',until:'',theme:'violet',btn:'Выбрать iPhone',link:'catalog',url:'',img:null,active:true},
  {id:uid(),title:'Рассрочка Kaspi',text:'Покупайте технику Apple в рассрочку через Kaspi. Оформление за 5 минут.',badge:'Kaspi',until:'',theme:'red',btn:'Узнать условия',link:'wa',url:'',img:null,active:true}
 ],
 products:[
  mk('iPhone','iPhone 17 Pro Max','new',{'256 ГБ':829990,'512 ГБ':959990,'1 ТБ':1099990},{hit:1,desc:'• Новый, запечатан\n• Официальная гарантия Apple\n• eSIM + nano-SIM'}),
  mk('iPhone','iPhone 17 Pro','new',{'256 ГБ':[699990,739990],'512 ГБ':[829990,869990]},{hit:1,desc:'• Новый, запечатан\n• Гарантия магазина 1 год',age:1}),
  mk('iPhone','iPhone Air','new',{'256 ГБ':599990,'512 ГБ':699990},{hit:1,desc:'• Самый тонкий iPhone — 5,6 мм\n• Новый, запечатан',age:2}),
  mk('iPhone','iPhone 17','new',{'256 ГБ':469990,'512 ГБ':579990},{desc:'• Новый, запечатан\n• Дисплей ProMotion 120 Гц',age:3}),
  mk('iPhone','iPhone 16 Pro','used',{'128 ГБ':449990,'256 ГБ':[499990,529990]},{bat:93,grade:'Идеальное',cols:['Чёрный титан','Натуральный титан','Пустынный титан'],desc:'• Без ремонта\n• Face ID работает\n• Полный комплект\n• Гарантия магазина 1 год',age:4}),
  mk('iPhone','iPhone 16','new',{'128 ГБ':[359990,389990],'256 ГБ':[409990,439990]},{desc:'• Новый, запечатан\n• Кнопка «Камера», A18',age:5}),
  mk('iPhone','iPhone 15 Pro Max','used',{'256 ГБ':449990},{bat:91,grade:'Отличное',cols:['Натуральный титан','Синий титан'],desc:'• Без ремонта\n• Все функции работают\n• Гарантия магазина 1 год',age:6}),
  mk('iPhone','iPhone 15','used',{'128 ГБ':279990,'256 ГБ':319990},{bat:89,grade:'Отличное',cols:['Чёрный','Синий','Розовый'],desc:'• Проверен по 40 пунктам\n• Гарантия магазина 1 год',age:7}),
  mk('iPhone','iPhone 13','used',{'128 ГБ':[179990,194990]},{bat:86,grade:'Хорошее',cols:['Тёмная ночь','Синий'],desc:'• Оригинальный дисплей\n• Face ID работает',age:8}),
  mk('AirPods','AirPods Pro 3','new',{'':[129990,144990]},{hit:1,desc:'• Активное шумоподавление\n• Пульсометр, до 8 часов работы',age:9}),
  mk('AirPods','AirPods 4','new',{'':79990},{desc:'• Новые, запечатаны\n• USB-C, пространственный звук',age:10}),
  mk('AirPods','AirPods Max','new',{'':299990},{desc:'• Новые, запечатаны',age:10.5}),
  mk('Watch','Apple Watch Series 11','new',{'42 мм':209990,'46 мм':229990},{cols:['Чёрный','Серебристый','Розовое золото'],desc:'• Новые, запечатаны\n• Алюминиевый корпус',age:11}),
  mk('Mac','MacBook Air 13" (M5)','new',{'256 ГБ':599990,'512 ГБ':699990},{desc:'• Новый, запечатан\n• Apple M5, 16 ГБ ОЗУ',age:12}),
  mk('iPad','iPad Air 11" (M4)','new',{'128 ГБ':379990,'256 ГБ':439990},{desc:'• Новый, запечатан\n• Поддержка Apple Pencil Pro',age:13})
 ]
}}

/* ---------------- PRICE / PRODUCT HELPERS ---------------- */
const S={data:null,cat:'all',q:'',cond:'all',sort:'pop',stock:false};
const memsOf=p=>p.mems.length?p.mems:[''];
const priceOf=(p,m)=>(p.prices||{})[m]||{};
const discPct=x=>x&&+x.old>+x.price&&+x.price>0?Math.round((1-x.price/x.old)*100):0;
const maxDisc=p=>Math.max(0,...memsOf(p).map(m=>discPct(priceOf(p,m))));
function minPrice(p){let b=null;for(const m of memsOf(p)){const x=priceOf(p,m);if(+x.price>0&&(!b||+x.price<+b.price))b={...x,mem:m}}return b}
const pricedMems=p=>memsOf(p).filter(m=>+priceOf(p,m).price>0);
const colImg=(p,name)=>{const c=(name&&p.cols.find(c=>c.name===name))||p.cols.find(c=>c.img);return c&&c.img};
const waLink=txt=>{const n=(S.data.settings.whatsapp||'').replace(/\D/g,'');return `https://wa.me/${n}`+(txt?`?text=${encodeURIComponent(txt)}`:'')};
const igLink=()=>`https://instagram.com/${(S.data.settings.instagram||'').replace(/^@/,'')}`;
const tgLink=()=>{const t=(S.data.settings.telegram||'').trim();return !t?'':/^https?:/.test(t)?t:`https://t.me/${t.replace(/^@/,'')}`};
function toast(msg,err){const el=document.createElement('div');el.className='tst'+(err?' err':'');el.textContent=msg;$('#toast').appendChild(el);setTimeout(()=>el.remove(),2600)}
const condName=c=>c==='used'?'Б/у':'Новый';
const fmtDate=s=>{if(!s)return '';const d=new Date(s+'T00:00');return isNaN(d)?'':d.toLocaleDateString('ru-RU',{day:'numeric',month:'long'})};
const promoLive=p=>p.active&&(!p.until||new Date(p.until+'T23:59:59')>=new Date());
const noImg=()=>`<div class="noimg">${logoMark()}</div>`;
function cover(p){
 const m=p.media.find(x=>MEDIA[x.id]);
 if(m)return m.type==='video'?`<video class="um" src="${MEDIA[m.id]}" muted loop playsinline autoplay preload="metadata"></video>`:`<img class="um" src="${MEDIA[m.id]}" alt="${esc(p.model)}" loading="lazy">`;
 const im=colImg(p);return im?`<img class="ph" src="${im}" alt="${esc(p.model)}" loading="lazy">`:noImg();
}
function badges(p){
 const d=maxDisc(p);
 return `${d?`<span class="bdg bdg-sale">−${d}%</span>`:''}${p.featured?'<span class="bdg bdg-hit">Хит</span>':''}<span class="bdg ${p.cond==='used'?'bdg-used':'bdg-new'}">${condName(p.cond)}</span>${p.cond==='used'&&p.battery?`<span class="bdg bdg-bat">АКБ ${p.battery}%</span>`:''}`;
}
function card(p,tag='button'){
 const v=minPrice(p),from=pricedMems(p).length>1;
 const hasVid=p.media.some(m=>m.type==='video'&&MEDIA[m.id]);
 return `<${tag} class="card" ${tag==='button'?`data-a="open" data-id="${p.id}"`:''}>
  <div class="cm">${cover(p)}<div class="badges">${badges(p)}</div>${hasVid?`<span class="vid">${icon('play')}</span>`:''}</div>
  <div class="cb">
   <h3>${esc(p.model||'Модель не выбрана')}</h3>
   ${p.cond==='used'&&(p.battery||p.grade)?`<div class="sub">${p.battery?`<span>Аккумулятор <b>${p.battery}%</b></span>`:''}${p.grade?`<span>${esc(p.grade)}</span>`:''}</div>`:''}
   ${p.cols.length?`<div class="dots">${p.cols.slice(0,7).map(c=>`<span class="dot" style="background:${c.hex}" title="${esc(c.name)}"></span>`).join('')}${p.cols.length>7?`<em>+${p.cols.length-7}</em>`:''}</div>`:''}
   ${p.mems.length?`<div class="mems">${p.mems.map(esc).join(' · ')}</div>`:''}
   <div class="price">${v?`${from?'<small>от</small>':''}<b>${fmt(v.price)}</b>${+v.old>+v.price?`<s>${fmt(v.old)}</s>`:''}`:'<b style="font-size:16px">Цена по запросу</b>'}</div>
   ${v&&+v.old>+v.price?`<div class="save">Выгода ${fmt(v.old-v.price)}</div>`:''}
   <div class="stock ${p.inStock?'':'out'}">${p.inStock?'В наличии':'Нет в наличии'}</div>
  </div></${tag}>`;
}
function promoCard(p,admin){
 const th=THEMES[p.theme]||THEMES.blue;const img=p.img&&MEDIA[p.img];
 const href=p.link==='wa'?waLink(`Здравствуйте! Интересует акция «${p.title}»`):p.link==='ig'?igLink():p.link==='url'?p.url:'';
 const btn=admin?`<span class="btn">${esc(p.btn||'Подробнее')}</span>`:p.link==='catalog'?`<button class="btn" data-a="go" data-t="catalog">${esc(p.btn||'Подробнее')}</button>`:href?`<a class="btn" href="${esc(href)}" target="_blank" rel="noopener">${esc(p.btn||'Подробнее')}</a>`:'';
 const bg=img?`url('${img}')`:th.photo?th.bg:'';
 return `<article class="promo ${img?'has-img':''} ${!img&&th.photo?'photo':''}" style="background:${th.photo?'#05070d':th.bg}"><div class="pbg" ${bg?`style="background-image:${bg}"`:''}></div>${p.badge?`<span class="pb">${esc(p.badge)}</span>`:''}<h3>${esc(p.title||'Заголовок акции')}</h3><p>${esc(p.text)}</p><div class="pf"><span class="pu">${p.until?'до '+fmtDate(p.until):''}</span>${btn}</div></article>`;
}

/* =========================================================
   STOREFRONT
   ========================================================= */
function renderStore(){
 document.body.className='store';
 const s=S.data.settings,tg=tgLink();
 const tick=`<span>${esc(s.ticker)}</span>`.repeat(4);
 $('#app').innerHTML=`
 <header class="hdr"><div class="wrap">
  ${logo('data-a="top"')}
  <nav class="main"><button data-a="go" data-t="promos">Акции</button><button data-a="go" data-t="catalog">Каталог</button><button data-a="go" data-t="services">Услуги</button><button data-a="go" data-t="contacts">Контакты</button></nav>
  <a class="btn btn-p btn-sm hdr-cta" href="${waLink('Здравствуйте! Пишу с сайта.')}" target="_blank" rel="noopener">${icon('wa')}<span>Написать в WhatsApp</span></a>
 </div></header>

 <section class="hero">
  <div class="streak s1"></div><div class="streak s2"></div><div class="streak s3"></div>
  <div class="wrap hero-grid">
   <div>
    <div class="kicker"><span class="pulse"></span>${esc(s.heroKicker)}</div>
    <h1>${esc(s.heroTitle)}<br><span class="grad">${esc(s.heroAccent)}</span></h1>
    <p>${esc(s.heroText)}</p>
    <div class="hero-btns">
     <button class="btn btn-p" data-a="go" data-t="catalog">Смотреть каталог</button>
     <a class="btn btn-g" href="${igLink()}" target="_blank" rel="noopener">${icon('ig')} Instagram</a>
    </div>
    <div class="stats">${(s.stats||[]).map(x=>`<div><b>${esc(x.b)}</b><span>${esc(x.t)}</span></div>`).join('')}</div>
   </div>
   <div class="hero-vis"><div class="ring"></div>
    <div class="hp h2" data-a="heroOpen" data-m="iPhone 17 Pro"><img src="img/hero-17pro-blue.webp" alt="iPhone 17 Pro, тёмно-синий"><div class="shine" style="-webkit-mask-image:url(img/hero-17pro-blue.webp);mask-image:url(img/hero-17pro-blue.webp)"></div></div>
    <div class="hp h1" data-a="heroOpen" data-m="iPhone 17 Pro Max"><img src="img/hero-17promax-orange.webp" alt="iPhone 17 Pro Max, космический оранжевый"><div class="shine" style="-webkit-mask-image:url(img/hero-17promax-orange.webp);mask-image:url(img/hero-17promax-orange.webp)"></div></div>
    <span class="lbl l1">iPhone 17 Pro Max · Cosmic Orange</span><span class="lbl l2">iPhone 17 Pro · Deep Blue</span>
   </div>
  </div>
 </section>
 <div class="ticker"><div class="ticker-in">${tick}${tick}</div></div>

 <section class="sec" id="promos"><div class="wrap">
  <div class="sec-h"><div><div class="eyebrow">Акции и предложения</div><h2>Выгодно сейчас</h2></div><p>Розыгрыши, скидки и подарки — следите за обновлениями в нашем Instagram.</p></div>
  <div class="promos">${S.data.promos.filter(promoLive).map(p=>promoCard(p)).join('')||'<div class="empty">Сейчас нет активных акций</div>'}</div>
 </div></section>

 <section class="sec" id="catalog"><div class="wrap">
  <div class="sec-h"><div><div class="eyebrow">В наличии</div><h2>${esc(s.catalogTitle)}</h2></div><p>${esc(s.catalogText)}</p></div>
  <div class="cats" id="cats"></div>
  <div class="filters">
   <div class="search">${icon('search')}<input class="inp" id="q" placeholder="Поиск: iPhone 15, 256, синий…" value="${esc(S.q)}"></div>
   <select class="inp" id="fcond"><option value="all">Новые и б/у</option><option value="new">Новые</option><option value="used">Б/у</option></select>
   <select class="inp" id="fsort"><option value="pop">Популярные</option><option value="asc">Дешевле</option><option value="desc">Дороже</option><option value="sale">Со скидкой</option></select>
   <label class="tgl"><input type="checkbox" id="fstock" ${S.stock?'checked':''}><span class="sw"></span>В наличии</label>
  </div>
  <div class="grid" id="grid"></div>
 </div></section>

 <section class="sec" id="services"><div class="wrap">
  <div class="sec-h"><div><div class="eyebrow">Почему CASPIAN</div><h2>Услуги магазина</h2></div></div>
  <div class="svc">${S.data.services.map(x=>`<div class="svc-i"><div class="si">${icon(x.icon)}</div><h3>${esc(x.t)}</h3><p>${esc(x.d)}</p></div>`).join('')}</div>
 </div></section>

 <section class="sec" id="contacts"><div class="wrap">
  <div class="sec-h"><div><div class="eyebrow">Ждём вас</div><h2>Магазин в Темиртау</h2></div></div>
  <div class="ct">
   <div class="ct-list">
    <a class="ct-i" href="https://2gis.kz/search/${encodeURIComponent(s.mapQuery)}" target="_blank" rel="noopener"><div class="si">${icon('pin')}</div><div><small>Адрес</small><b>${esc(s.address)}</b></div></a>
    <div class="ct-i"><div class="si">${icon('clock')}</div><div><small>Режим работы</small><b>${esc(s.hours)}</b></div></div>
    <a class="ct-i" href="tel:${esc((s.phone||'').replace(/[^\d+]/g,''))}"><div class="si">${icon('phone')}</div><div><small>Телефон</small><b>${esc(s.phone)}</b></div></a>
    <a class="ct-i" href="${waLink('Здравствуйте!')}" target="_blank" rel="noopener"><div class="si" style="color:#25d366;background:rgba(37,211,102,.12)">${icon('wa')}</div><div><small>WhatsApp</small><b>Написать менеджеру</b></div></a>
    <a class="ct-i" href="${igLink()}" target="_blank" rel="noopener"><div class="si" style="color:#ff6fa8;background:rgba(255,80,150,.12)">${icon('ig')}</div><div><small>Instagram</small><b>@${esc(s.instagram)}</b></div></a>
    ${tg?`<a class="ct-i" href="${esc(tg)}" target="_blank" rel="noopener"><div class="si" style="color:#3ab0ff">${icon('tg')}</div><div><small>Telegram</small><b>Наш канал</b></div></a>`:''}
   </div>
   <div class="map"><iframe loading="lazy" title="Карта" src="https://maps.google.com/maps?q=${encodeURIComponent(s.mapQuery)}&z=16&output=embed"></iframe><a class="btn btn-p btn-sm mapbtn" href="https://2gis.kz/search/${encodeURIComponent(s.mapQuery)}" target="_blank" rel="noopener">${icon('pin')} Маршрут в 2ГИС</a></div>
  </div>
 </div></section>

 <footer><div class="wrap">
  <div class="fl">${logo('data-a="top"')}<span>© ${new Date().getFullYear()} ${esc(s.brand)} ${esc(s.sub)} · Темиртау</span></div>
  <div class="fl"><div class="soc"><a href="${igLink()}" target="_blank" rel="noopener" aria-label="Instagram">${icon('ig')}</a><a href="${waLink()}" target="_blank" rel="noopener" aria-label="WhatsApp">${icon('wa')}</a>${tg?`<a href="${esc(tg)}" target="_blank" rel="noopener" aria-label="Telegram">${icon('tg')}</a>`:''}</div><a href="admin.html">Вход для сотрудников</a></div>
 </div></footer>
 <div class="mbar"><button class="btn btn-g" data-a="go" data-t="catalog">Каталог</button><a class="btn btn-wa" href="${waLink('Здравствуйте! Пишу с сайта.')}" target="_blank" rel="noopener">${icon('wa')} WhatsApp</a></div>`;
 $('#fcond').value=S.cond;$('#fsort').value=S.sort;
 renderCats();renderGrid();
}
function renderCats(){
 const vis=S.data.products.filter(p=>!p.hidden);
 $('#cats').innerHTML=CATS.filter(([k])=>k==='all'||vis.some(p=>p.cat===k)).map(([k,n])=>{const c=k==='all'?vis.length:vis.filter(p=>p.cat===k).length;return `<button class="chip ${S.cat===k?'on':''}" data-a="cat" data-c="${k}">${n} <i>${c}</i></button>`}).join('');
}
function filtered(){
 let a=S.data.products.filter(p=>!p.hidden);
 if(S.cat!=='all')a=a.filter(p=>p.cat===S.cat);
 if(S.cond!=='all')a=a.filter(p=>p.cond===S.cond);
 if(S.stock)a=a.filter(p=>p.inStock);
 if(S.q){const words=S.q.toLowerCase().split(/\s+/).filter(Boolean);a=a.filter(p=>{const h=[p.model,catName(p.cat),condName(p.cond),p.desc,p.grade,...p.mems,...p.cols.map(c=>c.name)].join(' ').toLowerCase();return words.every(w=>h.includes(w))})}
 const mp=p=>{const v=minPrice(p);return v?+v.price:Infinity};
 const st=p=>p.inStock?0:1;
 if(S.sort==='asc')a.sort((x,y)=>st(x)-st(y)||mp(x)-mp(y));
 else if(S.sort==='desc')a.sort((x,y)=>st(x)-st(y)||mp(y)-mp(x));
 else if(S.sort==='sale')a.sort((x,y)=>maxDisc(y)-maxDisc(x)||st(x)-st(y));
 else a.sort((x,y)=>st(x)-st(y)||(y.featured-x.featured)||(y.created-x.created));
 return a;
}
function renderGrid(){const a=filtered();$('#grid').innerHTML=a.length?a.map(p=>card(p)).join(''):`<div class="empty">Ничего не найдено. Попробуйте изменить фильтры или <a href="${waLink('Здравствуйте! Ищу '+S.q)}" target="_blank" style="color:var(--acc2)">спросите нас в WhatsApp</a> — привезём под заказ.</div>`}

/* ---- Product modal ---- */
let PD=null;
function gallery(p){return [...p.media.filter(m=>MEDIA[m.id]).map(m=>({type:m.type,src:MEDIA[m.id],um:1})),...p.cols.filter(c=>c.img).map(c=>({type:'image',src:c.img,col:c.name}))]}
function openProduct(id){
 const p=S.data.products.find(x=>x.id===id);if(!p)return;
 const pm=pricedMems(p);const g=gallery(p);
 PD={p,mem:(minPrice(p)||{}).mem??(pm[0]??memsOf(p)[0]),col:(p.cols[0]||{}).name||'',mi:0};
 const ci=g.findIndex(x=>x.col===PD.col);if(!g[0]||!g[0].um)PD.mi=Math.max(0,ci);
 $('#modal').innerHTML=`<div class="ov" data-a="close"><div class="sheet" id="pdsheet"></div></div>`;
 document.body.classList.add('lock');renderPD();
}
function renderPD(){
 const {p}=PD;const g=gallery(p);const cur=g[PD.mi];
 const x=priceOf(p,PD.mem);const price=+x.price||0,old=+x.old>price?+x.old:0;
 const main=cur?(cur.type==='video'?`<video src="${cur.src}" controls playsinline autoplay muted loop></video>`:`<img class="${cur.um?'':'ph'}" src="${cur.src}" alt="${esc(p.model)}">`):noImg();
 const msg=`Здравствуйте! Интересует ${p.model}${PD.mem?', '+PD.mem:''}${PD.col?', '+PD.col:''} (${condName(p.cond).toLowerCase()}${p.cond==='used'&&p.battery?', АКБ '+p.battery+'%':''})${price?' — '+fmt(price):''}. Есть в наличии?`;
 $('#pdsheet').innerHTML=`<button class="x" data-a="close" aria-label="Закрыть">${icon('x')}</button>
 <div class="pd">
  <div class="pd-m"><div class="pd-main">${main}</div>${g.length>1?`<div class="thumbs">${g.map((m,i)=>`<button class="thumb ${i===PD.mi?'on':''}" data-a="mi" data-i="${i}">${m.type==='video'?`<video src="${m.src}" muted preload="metadata"></video>${icon('play')}`:`<img class="${m.um?'':'ph'}" src="${m.src}" alt="">`}</button>`).join('')}</div>`:''}</div>
  <div class="pd-i">
   <div><div class="pd-tags" style="margin-bottom:12px">${badges(p)}</div><h2>${esc(p.model)}</h2>${p.cond==='used'&&(p.battery||p.grade)?`<div class="sub" style="margin-top:8px;color:var(--mut);font-size:14px">${p.battery?`Аккумулятор <b style="color:#7cf0c2">${p.battery}%</b>`:''}${p.battery&&p.grade?' · ':''}${p.grade?'Состояние: '+esc(p.grade):''}</div>`:''}</div>
   ${p.mems.length?`<div class="og"><h4>${optLabel(p.cat)}: <b>${esc(PD.mem)}</b></h4><div class="opts">${p.mems.map(m=>{const y=priceOf(p,m);return `<button class="opt ${m===PD.mem?'on':''} ${+y.price?'':'dis'}" data-a="pm" data-v="${esc(m)}">${esc(m)}</button>`}).join('')}</div></div>`:''}
   ${p.cols.length?`<div class="og"><h4>Цвет: <b>${esc(PD.col)}</b></h4><div class="opts">${p.cols.map(c=>`<button class="copt ${c.name===PD.col?'on':''}" data-a="pc" data-v="${esc(c.name)}" title="${esc(c.name)}"><span style="background:${c.hex}"></span></button>`).join('')}</div></div>`:''}
   <div class="pbox">
    ${price?`<div class="pr"><b>${fmt(price)}</b>${old?`<s>${fmt(old)}</s> <span class="bdg bdg-sale">−${discPct(x)}%</span>`:''}</div>${old?`<div class="save" style="margin-top:4px">Ваша выгода ${fmt(old-price)}</div>`:''}<div class="kaspi">или ≈ ${fmt(Math.ceil(price/12/10)*10)} × 12 мес. в рассрочку Kaspi</div>`:'<div class="pr"><b style="font-size:24px">Цена по запросу</b></div>'}
    <div class="stock ${p.inStock?'':'out'}" style="margin-top:10px">${p.inStock?'В наличии в магазине':'Нет в наличии — привезём под заказ'}</div>
    <a class="btn btn-wa" href="${waLink(msg)}" target="_blank" rel="noopener">${icon('wa')} ${p.inStock?'Заказать в WhatsApp':'Узнать о поступлении'}</a>
   </div>
   ${p.desc?`<div class="desc">${esc(p.desc)}</div>`:''}
   <div class="perks"><div>${icon('shield')}Гарантия 1 год</div><div>${icon('swap')}Trade-in в зачёт</div><div>${icon('card')}Kaspi рассрочка</div><div>${icon('truck')}Доставка по городу</div></div>
  </div>
 </div>`;
}
function closeModal(){$('#modal').innerHTML='';document.body.classList.remove('lock');PD=null;PE=null}

/* =========================================================
   ADMIN
   ========================================================= */
let TAB='products',ED=null,ED_ORIG=[],PE=null,PE_ORIG=null,AQ='',ACAT='all';
const authed=()=>sessionStorage.getItem('caspian-admin')==='1';
function renderAdmin(){
 document.body.className='admin';
 if(!authed()){
  $('#app').innerHTML=`<div class="login"><form class="lbox" id="lform">${logo()}<h1>Панель сотрудника</h1><p>Введите пароль для доступа к управлению сайтом</p><input class="inp" id="lpass" type="password" inputmode="numeric" autocomplete="off" placeholder="••••" autofocus><button class="btn btn-p" type="submit">Войти</button><a class="back" href="index.html">← Вернуться на сайт</a></form></div>`;
  $('#lform').onsubmit=e=>{e.preventDefault();if($('#lpass').value===ADMIN_PASS){sessionStorage.setItem('caspian-admin','1');renderAdmin()}else{const b=$('#lform');b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');$('#lpass').value='';toast('Неверный пароль',1)}};
  return;
 }
 const tabs=[['products','box','Устройства'],['promos','tag','Акции'],['site','sliders','Сайт и контакты'],['data','db','Данные']];
 $('#app').innerHTML=`<header class="atop"><div class="wrap">${logo()}<nav class="atabs">${tabs.map(([k,i,n])=>`<button class="atab ${TAB===k?'on':''}" data-a="tab" data-t="${k}">${icon(i)}${n}</button>`).join('')}</nav><div class="r"><a class="btn btn-g btn-sm" href="index.html" target="_blank">${icon('ext')}<span>Сайт</span></a><button class="ib" data-a="logout" title="Выйти">${icon('logout')}</button></div></div></header><main class="wrap apage" id="am"></main><div id="sbar"></div>`;
 renderTab();
}
function renderTab(){
 $$('.atab').forEach(b=>b.classList.toggle('on',b.dataset.t===TAB));
 $('#sbar').innerHTML='';
 const m=$('#am');
 if(TAB==='products'){if(ED){m.innerHTML=editorHTML();renderSbar()}else m.innerHTML=productsHTML()}
 else if(TAB==='promos')m.innerHTML=promosHTML();
 else if(TAB==='site'){m.innerHTML=siteHTML();$('#sbar').innerHTML=`<div class="sbar"><div class="wrap"><span class="st">Изменения появятся на сайте сразу после сохранения</span><button class="btn btn-p" data-a="sitesave">${icon('check')} Сохранить</button></div></div>`}
 else m.innerHTML=dataHTML();
 window.scrollTo(0,0);
}

/* ---- products list ---- */
function productsHTML(){
 const all=S.data.products;
 const list=all.filter(p=>(ACAT==='all'||p.cat===ACAT)&&(!AQ||(p.model+' '+catName(p.cat)).toLowerCase().includes(AQ.toLowerCase()))).sort((a,b)=>b.created-a.created);
 return `<div class="mh"><div><h1>Устройства</h1><p>${all.length} на сайте · ${all.filter(p=>p.inStock&&!p.hidden).length} в наличии</p></div><button class="btn btn-p" data-a="new">${icon('plus')} Добавить устройство</button></div>
 <div class="filters" style="margin-top:0"><div class="search">${icon('search')}<input class="inp" id="aq" placeholder="Найти устройство" value="${esc(AQ)}"></div></div>
 <div class="cats" style="margin-bottom:16px">${CATS.map(([k,n])=>`<button class="chip ${ACAT===k?'on':''}" data-a="acat" data-c="${k}">${n}</button>`).join('')}</div>
 <div class="alist"><button class="addcard" data-a="new"><span class="pl">${icon('plus')}</span>Добавить устройство</button>
 ${list.map(p=>`<div class="ac ${p.hidden?'hid':''}">${card(p,'div').replace('class="cm"',`class="cm" data-a="edit" data-id="${p.id}"`)}
  <div class="row"><label class="mini-tgl"><input type="checkbox" data-stock="${p.id}" ${p.inStock?'checked':''}><span class="sw"></span>В наличии</label>
  <div class="acts"><button class="ib" data-a="edit" data-id="${p.id}" title="Редактировать">${icon('edit')}</button><button class="ib" data-a="dup" data-id="${p.id}" title="Копия">${icon('copy')}</button><button class="ib" data-a="hide" data-id="${p.id}" title="${p.hidden?'Показать на сайте':'Скрыть с сайта'}">${icon(p.hidden?'eyeoff':'eye')}</button><button class="ib dng" data-a="del" data-id="${p.id}" title="Удалить">${icon('trash')}</button></div></div></div>`).join('')}</div>`;
}

/* ---- product editor ---- */
function newProduct(){return {id:uid(),cat:'iPhone',model:'',cond:'new',battery:null,grade:'',desc:'',mems:[],cols:[],prices:{},media:[],featured:false,hidden:false,inStock:true,created:Date.now(),_new:true,_custom:false,_old:{}}}
function setModel(name){
 const pr=preset(ED.cat,name);ED.model=name;ED._custom=false;
 ED.mems=pr&&pr.mem.length?[pr.mem[0]]:[];
 ED.cols=pr&&pr.col.length?[{...pr.col[0]}]:[];
 const keep=ED.prices;ED.prices={};memsOf(ED).forEach(m=>ED.prices[m]=keep[m]||{price:'',old:''});
}
function editorHTML(){
 const e=ED,pr=preset(e.cat,e.model);
 const allMems=[...new Set([...(pr?pr.mem:[]),...e.mems])];
 const allCols=[...(pr?pr.col:[])];e.cols.forEach(c=>{if(!allCols.some(x=>x.name===c.name))allCols.push(c)});
 const memRows=allMems.length?allMems:[''];
 const lbl=optLabel(e.cat);
 const bat=e.battery||100;
 return `<div class="mh"><div><h1>${e._new?'Новое устройство':'Редактирование'}</h1><p>Заполните по шагам — справа сразу видно, как карточка будет выглядеть на сайте</p></div><button class="btn btn-g btn-sm" data-a="cancel">${icon('left')} Все устройства</button></div>
 <div class="ed"><div>

 <div class="step"><h3><span class="n">1</span>Что продаём?</h3>
  <div class="cattabs">${CATS.slice(1).map(([k,n])=>{const im=catIcon(k);return `<button class="cattab ${e.cat===k?'on':''}" data-a="ecat" data-v="${k}">${im?`<img src="${im}" alt="">`:icon('plug')}${n}</button>`}).join('')}</div>
 </div>

 <div class="step"><h3><span class="n">2</span>Модель<small>${e.model?esc(e.model):'не выбрана'}</small></h3>
  <div class="search" style="margin-bottom:10px">${icon('search')}<input class="inp" id="msq" placeholder="Быстрый поиск модели, например 15 pro"></div>
  <div class="models">${(MODELS[e.cat]||[]).map(x=>{const im=(x.col.find(c=>c.img)||{}).img;return `<button class="mb ${!e._custom&&x.m===e.model?'on':''}" data-a="emodel" data-v="${esc(x.m)}" data-s="${esc(x.m.toLowerCase())}">${im?`<img src="${im}" alt="" loading="lazy">`:''}<span>${esc(x.m)}</span></button>`}).join('')}
   <button class="mb ${e._custom?'on':''}" data-a="ecustom" data-s="">${icon('edit')}<span>Другая модель</span></button></div>
  ${e._custom?`<input class="inp" style="margin-top:10px" data-e="model" value="${esc(e.model)}" placeholder="Название, например: iPhone 15 Pro (eSIM)">`:''}
 </div>

 <div class="step"><h3><span class="n">3</span>Состояние</h3>
  <div class="big2"><button class="bigopt ${e.cond==='new'?'on':''}" data-a="cond" data-v="new"><b>Новый</b><span>Запечатан, не активирован</span></button><button class="bigopt ${e.cond==='used'?'on':''}" data-a="cond" data-v="used"><b>Б/у</b><span>Укажем аккумулятор и состояние</span></button></div>
  ${e.cond==='used'?`<div class="used">
   <div><div class="lab">Ёмкость аккумулятора</div><div class="bat"><div class="batv"><span class="icb"><i id="bati" style="width:${bat}%"></i></span><b id="batn">${bat}%</b></div><input type="range" min="70" max="100" value="${bat}" data-e="battery"></div>
   <div class="chips" style="margin-top:10px">${[100,95,90,85,80].map(v=>`<button class="ch g ${bat===v?'on':''}" data-a="bat" data-v="${v}">${v}%</button>`).join('')}</div></div>
   <div><div class="lab">Внешний вид</div><div class="chips">${GRADES.map(g=>`<button class="ch g ${e.grade===g?'on':''}" data-a="grade" data-v="${g}">${g}</button>`).join('')}</div></div>
  </div>`:''}
 </div>

 <div class="step"><h3><span class="n">4</span>Цвет<small>можно несколько</small></h3>
  ${allCols.length?`<div class="colors">${allCols.map(c=>{const on=e.cols.some(x=>x.name===c.name);return `<button class="cb2 ${on?'on':''}" data-a="ecol" data-v="${esc(c.name)}"><span class="ck">${icon('check')}</span>${c.img?`<img src="${c.img}" alt="" loading="lazy">`:`<span class="sw2" style="background:${c.hex}"></span>`}${esc(c.name)}</button>`}).join('')}</div>`:'<p class="hint" style="color:var(--mut);font-size:13px">Выберите модель — цвета появятся здесь</p>'}
  <div class="addrow" style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap"><input type="color" id="ncolh" value="#2f7bff" style="width:44px;height:40px;border-radius:10px;border:1px solid var(--line2);background:#070c18;padding:3px"><input class="inp" id="ncol" placeholder="Свой цвет" style="height:40px;max-width:200px"><button class="btn btn-g btn-sm" data-a="addcol">${icon('plus')} Добавить</button></div>
 </div>

 <div class="step"><h3><span class="n">5</span>${allMems.length?lbl+' и цена':'Цена'}</h3>
  <div class="prows">${memRows.map(m=>{const on=m===''||e.mems.includes(m);const x=e.prices[m]||{};const showOld=!!x.old||e._old[m];const d=discPct(x);
   return `<div class="prow2 ${on?'on':'off'}">${m?`<button class="mm" data-a="emem" data-v="${esc(m)}">${on?icon('check'):''}${esc(m)}</button>`:'<div class="mm">Цена</div>'}
   ${on?`<div class="pin"><div class="money"><input type="text" inputmode="numeric" placeholder="Цена" value="${x.price?fmt(x.price).replace(' ₸',''):''}" data-price="${esc(m)}"></div>
    ${showOld?`<div class="money old"><input type="text" inputmode="numeric" placeholder="Цена без скидки" value="${x.old?fmt(x.old).replace(' ₸',''):''}" data-old="${esc(m)}"></div><span id="sp-${esc(m).replace(/\W/g,'_')}">${d?`<span class="sale-pill">${icon('fire')}−${d}% · выгода ${fmt(x.old-x.price)}</span>`:''}</span><button class="x2" data-a="noold" data-v="${esc(m)}" title="Убрать скидку">${icon('x')}</button>`:`<button class="oldbtn" data-a="addold" data-v="${esc(m)}">${icon('tag')} + Цена без скидки</button>`}
   </div>`:`<div style="align-self:center;color:var(--mut);font-size:13px">Нажмите, чтобы добавить</div>`}</div>`}).join('')}</div>
  ${allMems.length?`<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap"><input class="inp" id="nmem" placeholder="${e.cat==='Watch'?'Свой размер, напр. 45 мм':'Своя память, напр. 256 ГБ'}" style="height:40px;max-width:240px"><button class="btn btn-g btn-sm" data-a="addmem">${icon('plus')} Добавить</button></div>`:''}
 </div>

 <div class="step"><h3><span class="n">6</span>Описание</h3>
  <textarea class="inp" data-e="desc" rows="5" placeholder="Например: без ремонта, полный комплект…">${esc(e.desc)}</textarea>
  <div class="qchips">${QUICK[e.cond].map(q=>`<button data-a="quick" data-v="${esc(q)}">+ ${esc(q)}</button>`).join('')}</div>
 </div>

 <div class="step"><h3><span class="n">7</span>Свои фото и видео<small>необязательно</small></h3>
  <p style="color:var(--mut);font-size:13px;margin:-6px 0 14px">Без своих фото на сайте показываются официальные фото выбранных цветов. Свои фото покажутся первыми.</p>
  <div class="mg">${e.media.map((m,i)=>`<div class="mi">${MEDIA[m.id]?(m.type==='video'?`<video src="${MEDIA[m.id]}" muted loop autoplay playsinline></video>`:`<img src="${MEDIA[m.id]}" alt="">`):''}${i===0?'<span class="cov">Обложка</span>':''}<div class="ma"><button data-a="mleft" data-i="${i}" title="Левее">${icon('left')}</button><button data-a="mcover" data-i="${i}" title="Сделать обложкой">${icon('star')}</button><button data-a="mdel" data-i="${i}" title="Удалить">${icon('trash')}</button></div></div>`).join('')}
  <div class="drop" data-a="upload" data-for="product">${icon('upload')}Фото или видео</div></div>
 </div>

 <div class="step"><h3><span class="n">8</span>Показ на сайте</h3>
  <div class="toggles"><label class="tgl"><input type="checkbox" data-e="inStock" ${e.inStock?'checked':''}><span class="sw"></span>В наличии</label><label class="tgl"><input type="checkbox" data-e="featured" ${e.featured?'checked':''}><span class="sw"></span>Хит продаж</label><label class="tgl"><input type="checkbox" data-e="hidden" ${e.hidden?'checked':''}><span class="sw"></span>Скрыть с сайта</label></div>
 </div>

 </div>
 <aside class="aside"><div class="pvh">Так увидит покупатель</div><div id="pv">${card(e,'div')}</div><div class="hint2">Карточка обновляется сразу, пока вы заполняете форму.</div></aside>
 </div>`;
}
function renderSbar(){$('#sbar').innerHTML=`<div class="sbar"><div class="wrap"><span class="st">${ED&&ED.model?esc(ED.model):'Выберите модель'}</span><button class="btn btn-g" data-a="cancel">Отмена</button><button class="btn btn-p" data-a="save">${icon('check')} Сохранить</button></div></div>`}
function rerenderEditor(){const y=window.scrollY;$('#am').innerHTML=editorHTML();renderSbar();window.scrollTo(0,y)}
const updPreview=()=>{const pv=$('#pv');if(pv)pv.innerHTML=card(ED,'div')};
async function openEditor(p){ED=p?{...clone(p),_new:false,_custom:!preset(p.cat,p.model),_old:{}}:newProduct();ED_ORIG=p?p.media.map(m=>m.id):[];await loadMedia(ED.media.map(m=>m.id));renderTab()}
async function cancelEditor(render=true){const e=ED;ED=null;if(e)for(const m of e.media)if(!ED_ORIG.includes(m.id)){await DB.mdel(m.id);delete MEDIA[m.id]}if(render)renderTab()}
async function saveEditor(){
 const e=ED;if(!e.model.trim()){toast('Выберите модель',1);window.scrollTo({top:0,behavior:'smooth'});return}
 const pm=memsOf(e);const prices={};pm.forEach(m=>{const x=e.prices[m]||{};prices[m]={price:+x.price||0,old:+x.old>+x.price?+x.old:''}});
 if(!pm.some(m=>prices[m].price>0)){toast('Укажите цену',1);return}
 const out={...e,prices,battery:e.cond==='used'?(+e.battery||100):null,grade:e.cond==='used'?e.grade:''};delete out._new;delete out._custom;delete out._old;
 const i=S.data.products.findIndex(p=>p.id===e.id);
 if(i>=0)S.data.products[i]=out;else S.data.products.unshift(out);
 for(const id of ED_ORIG)if(!e.media.some(m=>m.id===id)){await DB.mdel(id);delete MEDIA[id]}
 await persist();toast(e._new?'Устройство добавлено на сайт':'Изменения сохранены');ED=null;renderTab();
}
const parseMoney=v=>+String(v).replace(/\D/g,'')||'';
function updSale(m){const x=ED.prices[m]||{};const el=$('#sp-'+m.replace(/\W/g,'_'));const d=discPct(x);if(el)el.innerHTML=d?`<span class="sale-pill">${icon('fire')}−${d}% · выгода ${fmt(x.old-x.price)}</span>`:''}

/* ---- uploads ---- */
async function compressImage(file){
 if(/gif|svg/.test(file.type))return file;
 try{const bmp=await createImageBitmap(file);const k=Math.min(1,1800/Math.max(bmp.width,bmp.height));const c=document.createElement('canvas');c.width=Math.round(bmp.width*k);c.height=Math.round(bmp.height*k);c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);const b=await new Promise(r=>c.toBlob(r,'image/webp',.86));return b&&b.size<file.size?b:file}catch{return file}
}
let UPLOAD_FOR='product';
async function handleFiles(files){
 const list=[...files];if(!list.length)return;
 toast(`Загрузка: ${list.length} файл(ов)…`);
 for(const f of list){
  const isV=f.type.startsWith('video');if(!isV&&!f.type.startsWith('image')){toast(`${f.name}: неподдерживаемый формат`,1);continue}
  if(isV&&f.size>150*1024*1024){toast(`${f.name}: видео больше 150 МБ`,1);continue}
  const blob=isV?f:await compressImage(f);const id=uid();
  try{await DB.mput(id,blob)}catch(err){toast('Недостаточно места в браузере',1);break}
  MEDIA[id]=URL.createObjectURL(blob);
  if(UPLOAD_FOR==='promo'&&PE){if(isV){toast('Для акции — только фото',1);await DB.mdel(id);continue}if(PE.img&&PE.img!==PE_ORIG)await DB.mdel(PE.img);PE.img=id}
  else if(ED)ED.media.push({id,type:isV?'video':'image'});
 }
 if(UPLOAD_FOR==='promo'&&PE)renderPromoEditor();else if(ED)rerenderEditor();
 toast('Готово');
}

/* ---- promos ---- */
function promosHTML(){
 return `<div class="mh"><div><h1>Акции</h1><p>Карточки в блоке «Выгодно сейчас» на главной. Порядок — как здесь</p></div><button class="btn btn-p" data-a="pnew">${icon('plus')} Новая акция</button></div>
 <div class="ptl">${S.data.promos.map((p,i)=>`<div class="pwrap ${promoLive(p)?'':'off'}">${promoCard(p,true)}<div class="pctl"><span class="bdg" style="margin-right:auto;align-self:center">${!p.active?'Выключена':promoLive(p)?'Активна':'Срок истёк'}</span><button class="ib" data-a="pup" data-i="${i}" title="Выше">${icon('up')}</button><button class="ib" data-a="pdown" data-i="${i}" title="Ниже">${icon('down')}</button><button class="ib" data-a="ptog" data-i="${i}" title="Вкл/выкл">${icon(p.active?'eye':'eyeoff')}</button><button class="ib" data-a="pedit" data-i="${i}" title="Редактировать">${icon('edit')}</button><button class="ib dng" data-a="pdel" data-i="${i}" title="Удалить">${icon('trash')}</button></div></div>`).join('')||'<div class="empty">Акций пока нет</div>'}</div>`;
}
function openPromo(i){
 PE=i==null?{id:uid(),title:'',text:'',badge:'Акция',until:'',theme:'blue',btn:'Подробнее',link:'wa',url:'',img:null,active:true,_i:null}:{...clone(S.data.promos[i]),_i:i};
 PE_ORIG=PE.img;
 $('#modal').innerHTML=`<div class="ov" data-a="pclose"><div class="sheet sm" id="pesheet"></div></div>`;document.body.classList.add('lock');renderPromoEditor();
}
function renderPromoEditor(){
 const p=PE;
 $('#pesheet').innerHTML=`<button class="x" data-a="pclose">${icon('x')}</button><div style="padding:26px">
 <h2 style="font-size:24px;font-weight:800;margin-bottom:18px">${p._i==null?'Новая акция':'Редактирование акции'}</h2>
 <div id="ppv" style="margin-bottom:18px">${promoCard(p,true)}</div>
 <div style="display:flex;flex-direction:column;gap:14px">
  <div class="fld"><label>Заголовок</label><input class="inp" data-p="title" value="${esc(p.title)}" placeholder="Например: −10% на AirPods"></div>
  <div class="fld"><label>Текст</label><textarea class="inp" data-p="text" rows="3">${esc(p.text)}</textarea></div>
  <div class="fr"><div class="fld"><label>Бейдж</label><input class="inp" data-p="badge" value="${esc(p.badge)}"></div><div class="fld"><label>Действует до (необязательно)</label><input class="inp" type="date" data-p="until" value="${esc(p.until)}"></div></div>
  <div class="fld"><label>Картинка акции</label><div class="pics">
   <button class="pic up ${p.img?'on':''}" data-a="upload" data-for="promo" ${p.img&&MEDIA[p.img]?`style="background-image:url('${MEDIA[p.img]}')"`:''}><span>${icon('upload')} ${p.img?'Заменить своё фото':'Загрузить своё фото'}</span></button>
   ${Object.entries(THEMES).filter(([k,t])=>t.photo).map(([k,t])=>`<button class="pic ${p.theme===k&&!p.img?'on':''}" style="background-image:${t.bg}" data-a="ptheme" data-v="${k}"><span>${t.name}</span></button>`).join('')}
  </div>${p.img?`<button class="btn btn-d btn-sm" style="align-self:flex-start;margin-top:8px" data-a="pimgdel">Убрать своё фото</button>`:''}</div>
  <div class="fld"><label>Или цветной фон</label><div class="themes">${Object.entries(THEMES).filter(([k,t])=>!t.photo).map(([k,t])=>`<button class="th ${p.theme===k&&!p.img?'on':''}" style="background:${t.bg}" data-a="ptheme" data-v="${k}"></button>`).join('')}</div></div>
  <div class="fr"><div class="fld"><label>Текст кнопки</label><input class="inp" data-p="btn" value="${esc(p.btn)}"></div>
  <div class="fld"><label>Кнопка ведёт</label><select class="inp" data-p="link" style="width:100%"><option value="wa" ${p.link==='wa'?'selected':''}>В WhatsApp</option><option value="ig" ${p.link==='ig'?'selected':''}>В Instagram</option><option value="catalog" ${p.link==='catalog'?'selected':''}>В каталог</option><option value="url" ${p.link==='url'?'selected':''}>На ссылку</option></select></div></div>
  ${p.link==='url'?`<div class="fld"><label>Ссылка</label><input class="inp" data-p="url" value="${esc(p.url)}" placeholder="https://"></div>`:''}
  <label class="tgl"><input type="checkbox" data-p="active" ${p.active?'checked':''}><span class="sw"></span>Показывать на сайте</label>
  <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:6px"><button class="btn btn-g" data-a="pclose">Отмена</button><button class="btn btn-p" data-a="psave">${icon('check')} Сохранить</button></div>
 </div></div>`;
}
async function closePromo(save){
 if(!PE){closeModal();return}
 if(save){if(!PE.title.trim()){toast('Введите заголовок',1);return}
  if(PE_ORIG&&PE_ORIG!==PE.img){await DB.mdel(PE_ORIG);delete MEDIA[PE_ORIG]}
  const i=PE._i,o={...PE};delete o._i;if(i==null)S.data.promos.unshift(o);else S.data.promos[i]=o;await persist();toast('Акция сохранена')}
 else if(PE.img&&PE.img!==PE_ORIG){await DB.mdel(PE.img);delete MEDIA[PE.img]}
 closeModal();renderTab();
}

/* ---- site settings ---- */
const SITE_FIELDS=[
 ['Главный экран',[['brand','Название бренда'],['sub','Подпись под логотипом'],['heroKicker','Надпись над заголовком'],['heroTitle','Заголовок (белая часть)'],['heroAccent','Заголовок (голубая часть)'],['heroText','Подзаголовок','ta'],['ticker','Бегущая строка','ta']]],
 ['Каталог',[['catalogTitle','Заголовок каталога'],['catalogText','Описание каталога','ta']]],
 ['Контакты',[['address','Адрес'],['hours','Режим работы'],['phone','Телефон (как показывать)'],['whatsapp','WhatsApp — номер цифрами (77XXXXXXXXX)'],['instagram','Instagram (логин без @)'],['telegram','Telegram (логин или ссылка, пусто — скрыть)'],['mapQuery','Запрос для карты']]]
];
function siteHTML(){
 const s=S.data.settings;
 return `<div class="mh"><div><h1>Сайт и контакты</h1><p>Тексты, контакты, цифры на главной и услуги</p></div></div>
 ${SITE_FIELDS.map(([t,fs])=>`<div class="panel"><h3>${t}</h3><div class="fr" style="margin-top:14px">${fs.map(([k,l,ty])=>`<div class="fld" ${ty?'style="grid-column:1/-1"':''}><label>${l}</label>${ty?`<textarea class="inp" rows="2" data-s="${k}">${esc(s[k])}</textarea>`:`<input class="inp" data-s="${k}" value="${esc(s[k])}">`}</div>`).join('')}</div></div>`).join('')}
 <div class="panel"><h3>Цифры на главной</h3><div class="hint">Три показателя под заголовком</div>${(s.stats||[]).map((x,i)=>`<div class="fr" style="margin-bottom:10px"><div class="fld"><label>Значение</label><input class="inp" data-st="${i}" data-k="b" value="${esc(x.b)}"></div><div class="fld"><label>Подпись</label><input class="inp" data-st="${i}" data-k="t" value="${esc(x.t)}"></div></div>`).join('')}</div>
 <div class="panel"><h3>Услуги</h3><div class="hint">Блок «Услуги магазина»</div>
  ${S.data.services.map((x,i)=>`<div class="sv"><div class="fld"><label>Иконка</label><select class="inp" data-sv="${i}" data-k="icon" style="width:100%">${SVC_ICONS.map(n=>`<option ${x.icon===n?'selected':''}>${n}</option>`).join('')}</select></div><div class="fld"><label>Название</label><input class="inp" data-sv="${i}" data-k="t" value="${esc(x.t)}"></div><div class="fld"><label>Описание</label><input class="inp" data-sv="${i}" data-k="d" value="${esc(x.d)}"></div><button class="ib dng" data-a="svdel" data-i="${i}">${icon('trash')}</button></div>`).join('')}
  <button class="btn btn-g btn-sm" data-a="svadd">${icon('plus')} Добавить услугу</button></div>`;
}
function dataHTML(){
 return `<div class="mh"><div><h1>Данные</h1><p>Резервная копия и сброс демо-версии</p></div></div>
 <div class="panel"><h3>${icon('db')} Резервная копия</h3><div class="hint">Скачайте файл со всеми устройствами, акциями, фото и настройками — или загрузите его обратно</div>
  <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn btn-p" data-a="export">${icon('down')} Скачать копию</button><button class="btn btn-g" data-a="import">${icon('upload')} Загрузить копию</button></div></div>
 <div class="panel"><h3>Сброс</h3><div class="hint">Вернуть демонстрационные товары и акции. Все изменения и загруженные фото будут удалены</div><button class="btn btn-d" data-a="reset">${icon('trash')} Сбросить к демо-данным</button></div>
 <div class="note"><b>Как это работает в демо-версии.</b> Сейчас данные хранятся в этом браузере — так можно полностью попробовать панель без сервера. Для рабочего сайта панель подключается к серверу и базе данных, и изменения сотрудников сразу видят все покупатели.</div>`;
}

/* =========================================================
   EVENTS
   ========================================================= */
const ACT={
 top:()=>window.scrollTo({top:0,behavior:'smooth'}),
 go:el=>{closeModal();const t=document.getElementById(el.dataset.t);t&&t.scrollIntoView({behavior:'smooth'})},
 cat:el=>{S.cat=el.dataset.c;renderCats();renderGrid()},
 open:el=>openProduct(el.dataset.id),
 heroOpen:el=>{const p=S.data.products.find(x=>x.model===el.dataset.m&&!x.hidden);if(p)openProduct(p.id);else ACT.go({dataset:{t:'catalog'}})},
 close:(el,e)=>{if(e.target===el||el.classList.contains('x'))closeModal()},
 pm:el=>{PD.mem=el.dataset.v;renderPD()},
 pc:el=>{PD.col=el.dataset.v;const i=gallery(PD.p).findIndex(x=>x.col===PD.col);if(i>=0)PD.mi=i;renderPD()},
 mi:el=>{PD.mi=+el.dataset.i;const g=gallery(PD.p)[PD.mi];if(g&&g.col)PD.col=g.col;renderPD()},
 // admin
 tab:el=>{if(ED&&!confirm('Выйти без сохранения?'))return;if(ED)cancelEditor(false);TAB=el.dataset.t;renderTab()},
 logout:()=>{sessionStorage.removeItem('caspian-admin');ED=null;renderAdmin()},
 acat:el=>{ACAT=el.dataset.c;$('#am').innerHTML=productsHTML()},
 new:()=>openEditor(null),
 edit:el=>openEditor(S.data.products.find(p=>p.id===el.dataset.id)),
 dup:async el=>{const p=S.data.products.find(x=>x.id===el.dataset.id);const c=clone(p);c.id=uid();c.created=Date.now();c.media=[];for(const m of p.media){const b=await DB.mget(m.id);if(b){const id=uid();await DB.mput(id,b);MEDIA[id]=URL.createObjectURL(b);c.media.push({id,type:m.type})}}S.data.products.unshift(c);await persist();toast('Копия создана — можно поменять цвет или цену');openEditor(c)},
 hide:async el=>{const p=S.data.products.find(x=>x.id===el.dataset.id);p.hidden=!p.hidden;await persist();toast(p.hidden?'Скрыто с сайта':'Показано на сайте');renderTab()},
 del:async el=>{const p=S.data.products.find(x=>x.id===el.dataset.id);if(!confirm(`Удалить «${p.model}»? Это действие нельзя отменить.`))return;for(const m of p.media)await DB.mdel(m.id);S.data.products=S.data.products.filter(x=>x!==p);await persist();toast('Удалено');renderTab()},
 cancel:()=>cancelEditor(),
 save:()=>saveEditor(),
 ecat:el=>{if(ED.cat===el.dataset.v)return;ED.cat=el.dataset.v;ED.model='';ED._custom=false;ED.mems=[];ED.cols=[];ED.prices={};rerenderEditor()},
 emodel:el=>{setModel(el.dataset.v);rerenderEditor()},
 ecustom:()=>{ED._custom=true;ED.model='';ED.mems=[];ED.cols=[];ED.prices={'':{price:'',old:''}};rerenderEditor();setTimeout(()=>$('[data-e=model]')?.focus(),50)},
 cond:el=>{ED.cond=el.dataset.v;if(ED.cond==='used'&&!ED.battery)ED.battery=100;rerenderEditor()},
 bat:el=>{ED.battery=+el.dataset.v;rerenderEditor()},
 grade:el=>{ED.grade=ED.grade===el.dataset.v?'':el.dataset.v;rerenderEditor()},
 ecol:el=>{const v=el.dataset.v,pr=preset(ED.cat,ED.model);if(ED.cols.some(c=>c.name===v)){ED.cols=ED.cols.filter(c=>c.name!==v)}else{const c=(pr&&pr.col.find(x=>x.name===v))||{name:v,hex:'#888',img:null};ED.cols.push({...c});const order=pr?pr.col.map(x=>x.name):[];const ix=n=>{const i=order.indexOf(n);return i<0?999:i};ED.cols.sort((a,b)=>ix(a.name)-ix(b.name))}rerenderEditor()},
 addcol:()=>{const v=$('#ncol').value.trim();if(!v){toast('Введите название цвета',1);return}if(!ED.cols.some(c=>c.name===v))ED.cols.push({name:v,hex:$('#ncolh').value,img:null});rerenderEditor()},
 emem:el=>{const v=el.dataset.v,pr=preset(ED.cat,ED.model);if(ED.mems.includes(v))ED.mems=ED.mems.filter(x=>x!==v);else{ED.mems.push(v);const order=[...new Set([...(pr?pr.mem:[]),...ED.mems])];ED.mems.sort((a,b)=>order.indexOf(a)-order.indexOf(b));if(!ED.prices[v])ED.prices[v]={price:'',old:''}}rerenderEditor()},
 addmem:()=>{const v=$('#nmem').value.trim();if(!v)return;if(!ED.mems.includes(v))ED.mems.push(v);ED.prices[v]=ED.prices[v]||{price:'',old:''};rerenderEditor()},
 addold:el=>{const m=el.dataset.v;ED._old[m]=1;rerenderEditor();setTimeout(()=>$(`[data-old="${CSS.escape(m)}"]`)?.focus(),30)},
 noold:el=>{const m=el.dataset.v;delete ED._old[m];if(ED.prices[m])ED.prices[m].old='';rerenderEditor()},
 quick:el=>{const t='• '+el.dataset.v;ED.desc=(ED.desc.trim()?ED.desc.trim()+'\n':'')+t;rerenderEditor()},
 upload:el=>{UPLOAD_FOR=el.dataset.for;const f=$('#filePick');f.accept=UPLOAD_FOR==='promo'?'image/*':'image/*,video/*';f.value='';f.click()},
 mleft:el=>{const i=+el.dataset.i;if(i>0){[ED.media[i-1],ED.media[i]]=[ED.media[i],ED.media[i-1]];rerenderEditor()}},
 mcover:el=>{const i=+el.dataset.i;ED.media.unshift(ED.media.splice(i,1)[0]);rerenderEditor()},
 mdel:async el=>{const i=+el.dataset.i;const m=ED.media.splice(i,1)[0];if(!ED_ORIG.includes(m.id)){await DB.mdel(m.id);delete MEDIA[m.id]}rerenderEditor()},
 pnew:()=>openPromo(null),
 pedit:el=>openPromo(+el.dataset.i),
 pclose:(el,e)=>{if(e.target===el||el.tagName==='BUTTON')closePromo(false)},
 psave:()=>closePromo(true),
 ptheme:async el=>{PE.theme=el.dataset.v;if(PE.img){if(PE.img!==PE_ORIG){await DB.mdel(PE.img);delete MEDIA[PE.img]}PE.img=null}renderPromoEditor()},
 pimgdel:async()=>{if(PE.img&&PE.img!==PE_ORIG){await DB.mdel(PE.img);delete MEDIA[PE.img]}PE.img=null;renderPromoEditor()},
 pup:async el=>{const i=+el.dataset.i,a=S.data.promos;if(i>0){[a[i-1],a[i]]=[a[i],a[i-1]];await persist();renderTab()}},
 pdown:async el=>{const i=+el.dataset.i,a=S.data.promos;if(i<a.length-1){[a[i+1],a[i]]=[a[i],a[i+1]];await persist();renderTab()}},
 ptog:async el=>{const p=S.data.promos[+el.dataset.i];p.active=!p.active;await persist();renderTab()},
 pdel:async el=>{const i=+el.dataset.i,p=S.data.promos[i];if(!confirm(`Удалить акцию «${p.title}»?`))return;if(p.img)await DB.mdel(p.img);S.data.promos.splice(i,1);await persist();toast('Акция удалена');renderTab()},
 svadd:()=>{collectSite();S.data.services.push({icon:'star',t:'Новая услуга',d:''});renderTab()},
 svdel:el=>{collectSite();S.data.services.splice(+el.dataset.i,1);renderTab()},
 sitesave:async()=>{collectSite();await persist();toast('Сохранено — сайт обновлён')},
 export:async()=>{toast('Готовлю файл…');const media={};for(const id of allMediaIds()){const b=await DB.mget(id);if(b)media[id]=await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(b)})}const blob=new Blob([JSON.stringify({data:S.data,media})],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`caspian-backup-${new Date().toISOString().slice(0,10)}.json`;a.click()},
 import:()=>{const f=document.createElement('input');f.type='file';f.accept='.json,application/json';f.onchange=async()=>{try{const j=JSON.parse(await f.files[0].text());if(!j.data||!j.data.products)throw 0;if(!confirm('Заменить все текущие данные данными из файла?'))return;await DB.mclear();for(const k in MEDIA)delete MEDIA[k];for(const[id,url]of Object.entries(j.media||{})){const b=await (await fetch(url)).blob();await DB.mput(id,b)}S.data=j.data;await loadMedia(allMediaIds());await persist();toast('Данные загружены');renderAdmin()}catch{toast('Не удалось прочитать файл',1)}};f.click()},
 reset:async()=>{if(!confirm('Сбросить всё к демо-данным? Все изменения и фото будут удалены.'))return;await DB.mclear();for(const k in MEDIA)delete MEDIA[k];S.data=seed();await persist();toast('Демо-данные восстановлены');renderAdmin()}
};
function collectSite(){
 $$('[data-s]').forEach(i=>S.data.settings[i.dataset.s]=i.value.trim());
 $$('[data-st]').forEach(i=>S.data.settings.stats[+i.dataset.st][i.dataset.k]=i.value.trim());
 $$('[data-sv]').forEach(i=>{const s=S.data.services[+i.dataset.sv];if(s)s[i.dataset.k]=i.value.trim()});
}
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el)return;const fn=ACT[el.dataset.a];if(!fn)return;if(el.tagName==='BUTTON')e.preventDefault();fn(el,e)});
document.addEventListener('input',e=>{
 const t=e.target;
 if(t.id==='q'){S.q=t.value.trim();renderGrid();return}
 if(t.id==='aq'){AQ=t.value;const pos=t.selectionStart;$('#am').innerHTML=productsHTML();const n=$('#aq');n.focus();n.setSelectionRange(pos,pos);return}
 if(t.id==='msq'){const q=t.value.toLowerCase().replace(/\s+/g,' ').trim();$$('.models .mb').forEach(b=>b.style.display=!q||!b.dataset.s||b.dataset.s.includes(q)?'':'none');return}
 if(ED){
  if(t.dataset.price!=null||t.dataset.old!=null){
   const m=t.dataset.price!=null?t.dataset.price:t.dataset.old,k=t.dataset.price!=null?'price':'old';
   const raw=parseMoney(t.value);ED.prices[m]=ED.prices[m]||{price:'',old:''};ED.prices[m][k]=raw;
   const pos=t.value.length-t.selectionStart;t.value=raw?fmt(raw).replace(' ₸',''):'';const np=Math.max(0,t.value.length-pos);t.setSelectionRange(np,np);
   updSale(m);updPreview();return;
  }
  const k=t.dataset.e;
  if(k==='desc'){ED.desc=t.value;updPreview()}
  else if(k==='model'){ED.model=t.value;updPreview()}
  else if(k==='battery'){ED.battery=+t.value;$('#batn').textContent=t.value+'%';$('#bati').style.width=t.value+'%';$$('[data-a=bat]').forEach(b=>b.classList.toggle('on',+b.dataset.v===+t.value));updPreview()}
 }
 if(PE&&t.dataset.p&&t.type!=='checkbox'&&t.tagName!=='SELECT'){PE[t.dataset.p]=t.value;$('#ppv').innerHTML=promoCard(PE,true)}
});
document.addEventListener('change',async e=>{
 const t=e.target;
 if(t.id==='fcond'){S.cond=t.value;renderGrid()}
 else if(t.id==='fsort'){S.sort=t.value;renderGrid()}
 else if(t.id==='fstock'){S.stock=t.checked;renderGrid()}
 else if(t.id==='filePick'){handleFiles(t.files)}
 else if(t.dataset.stock){const p=S.data.products.find(x=>x.id===t.dataset.stock);p.inStock=t.checked;await persist();toast(t.checked?'Отмечено: в наличии':'Отмечено: нет в наличии');$('#am').innerHTML=productsHTML()}
 else if(ED&&t.dataset.e&&t.type==='checkbox'){ED[t.dataset.e]=t.checked;updPreview()}
 else if(PE&&t.dataset.p){if(t.type==='checkbox')PE[t.dataset.p]=t.checked;else{PE[t.dataset.p]=t.value;renderPromoEditor()}}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#modal').innerHTML){PE?closePromo(false):closeModal()}});

/* ---------------- INIT ---------------- */
bc&&(bc.onmessage=async()=>{S.data=await DB.get(DATA_KEY);await loadMedia(allMediaIds());if(PAGE==='store'&&!PD)renderStore()});
(async()=>{
 try{await DB.open();S.data=await DB.get(DATA_KEY);if(!S.data){S.data=seed();await DB.set(DATA_KEY,S.data)}else if(!S.data.v3){S.data.promos.forEach(p=>{if(/розыгрыш/i.test(p.badge+p.title)&&p.theme==='photo-orange')p.theme='photo-giveaway';if(/trade/i.test(p.badge+p.title)&&p.theme==='photo-blue')p.theme='photo-tradein'});S.data.v3=1;await DB.set(DATA_KEY,S.data)}await loadMedia(allMediaIds())}
 catch(err){console.warn('IndexedDB недоступна, работаем в памяти',err);S.data=seed();DB.set=DB.mput=DB.mdel=async()=>{};DB.mget=async()=>null}
 PAGE==='admin'?renderAdmin():renderStore();
})();
