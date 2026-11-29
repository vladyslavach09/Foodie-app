'use strict';
const KEY = 'kbzhu-data-v1';
const MEALS = [['breakfast','Сніданок'],['lunch','Обід'],['dinner','Вечеря'],['snack','Перекуси']];
const HABITS = [['collagen','Колаген'],['water','Вода'],['creatine','Креатин'],['workout','Тренування']];
const WEEKDAYS = ['Пн','Вт','Ср','Чт','Пт','Сб','Нд'];

const PRESET_VERSION = 1;
const PRESET = [
  // ['Назва', ккал, білки, жири, вуглеводи],  (на 100 г)
  ['Цукор', 399, 0, 0, 99.8],
  ['Борошно пшеничне', 340, 10.5, 1.2, 72],
  ['Крохмаль картопляний/кукурудзяний', 340, 0.1, 0, 83],
  ['Сіль', 0, 0, 0, 0],
  ['Олія соняшникова', 899, 0, 99.9, 0],
  ['Олія оливкова', 898, 0, 99.8, 0],
  ['Вершкове масло 82%', 748, 0.5, 82, 0.8],
  ['Мед', 304, 0.3, 0, 82.4],
  ['Сочевиця суха', 352, 24.6, 1.1, 63],
  ['Молоко 1,5%', 46, 3.3, 1.5, 4.8],
  ['Молоко 3,5%', 64, 3.3, 3.5, 4.8],
  ['Сода', 0, 0, 0, 0],
  ['Оцет', 18, 0, 0, 0.6],
  ['Груша зелена', 57, 0.4, 0.1, 15],
  ['Яблуко червоне', 52, 0.3, 0.2, 14],
  ['Чай чорний листовий', 0, 0, 0, 0],
  ['Ванільний цукор', 390, 0, 0, 97],
  ['Ванілін', 0, 0, 0, 0],
  ['Картопля варена', 87, 1.9, 0.1, 20],
  ['Яйце варене', 155, 12.6, 10.6, 1.1],
  ['Яйце смажене без олії', 196, 13.6, 14.8, 0.8],
  ['Яйце сире для випічки', 143, 12.6, 9.5, 0.7],
  ['Тісто листове заморожене', 480, 5.5, 24.7, 51.7],
  ['Морква', 41, 0.9, 0.2, 9.6],
  ['Цибуля жовта', 40, 1.1, 0.1, 9.3],
  ['Цибуля червона', 42, 1.1, 0.1, 10],
  ['Чеснок', 149, 6.4, 0.5, 33],
  ['Капуста біла', 25, 1.3, 0.1, 5.8],
  ['Капуста пекінська', 16, 1.2, 0.2, 3.2],
  ['Червоний перець солодкий', 31, 1, 0.3, 6],
  ['Червоний перець kapia', 31, 1, 0.3, 6],
  ['Помідори san mario', 18, 0.9, 0.2, 3.9],
  ['Помідори бичиє серце', 18, 0.9, 0.2, 3.9],
  ['Помідори strapcove', 18, 0.9, 0.2, 3.9],
  ['Баклажан', 25, 1, 0.2, 5.9],
  ['Огірок великий', 15, 0.7, 0.1, 3.6],
  ['Редиска', 16, 0.7, 0.1, 3.4],
  ['Стевіа', 0, 0, 0, 0],
  ['Грудка куряча варена', 165, 31, 3.6, 0],
  ['Грудка куряча запечена', 165, 31, 3.6, 0],
  ['Картопля запечена', 93, 2.5, 0.1, 21],
  ['Буряк варений', 44, 1.7, 0.2, 10],
  ['Філе трески', 82, 17.8, 0.7, 0],
  ['Філе лосося атлантичного', 208, 20.4, 13.4, 0],
  ['Фарш говяжий', 215, 18.6, 15, 0],
  ['Фарш свінний', 263, 16.9, 21.2, 0],
  ['Фарш мікс', 240, 17.5, 18, 0],
  ['Фарш індички', 148, 19.7, 7.7, 0],
  ['Філе індички', 114, 24, 1.5, 0],
  ['Печінка куряча', 119, 17, 4.8, 0.7],
  ['Свинина', 259, 16, 21.6, 0],
  ['Говядина', 187, 18.9, 12.4, 0],
  ['Сир твердий', 356, 25, 27, 2],
  ['Ківі', 61, 1.1, 0.5, 15],
  ['Ананас свіжий', 50, 0.5, 0.1, 13],
  ['Ананас консервований', 60, 0.5, 0.1, 16],
  ['Горошек консервований', 69, 4.4, 0.4, 12],
  ['Кукурудзва консервована', 81, 2.5, 1.2, 18],
  ['Оливки чорні', 115, 0.8, 10.7, 6.3],
  ['Оливки зелені', 145, 1, 15.3, 3.8],
  ['Квашені огірки', 11, 0.3, 0.2, 2.3],
  ['Квашена капуста', 19, 0.9, 0.1, 4.3],
  ['Апельсин', 47, 0.9, 0.1, 11.8],
  ['Мандарини', 53, 0.8, 0.3, 13.3],
  ['Авокадо', 160, 2, 14.7, 8.5],
  ['Горіхи грецькі', 654, 15.2, 65.2, 13.7],
  ['Миндаль', 579, 21.2, 49.9, 21.6],
  ['Арахіс', 567, 25.8, 49.2, 16.1],
  ['Фініки', 282, 2.5, 0.4, 75],
  ['Чорнослив', 240, 2.2, 0.4, 64],
  ['Курага', 241, 3.4, 0.5, 63],
  ['Кріп', 43, 3.5, 1.1, 7],
  ['Петрушка', 36, 3, 0.8, 6.3],
  ['Семена чіа', 486, 16.5, 30.7, 42.1],
  ['Кунжун', 573, 17.7, 49.7, 23.4],
  ['Згущене молоко', 321, 7.9, 8.7, 54.4],
  ['Згущенне молоко варене', 320, 7.2, 8.5, 56],
  ['Рис Basmati Kaufland', 353, 8.2, 0.5, 78],
  ['Макарони Lumache Billa', 357, 14, 1.5, 70],
  ['Макарони Vollkorn Penne', 350, 12, 2.2, 67],
  ['Йогур білий Zvolensky Grecky Light', 71, 5.4, 2.4, 6.8],
  ['Gym Beam protein croissant pistachio filling', 336, 15, 11, 6],
  ['Gym Beam protein croissant berry filling', 336, 15, 23, 6],
  ['Snickers', 490, 8, 25, 58],
  ['Milky Way', 452, 3, 15, 72],
];

const $ = s => document.querySelector(s);

let data = load();
let tab = 'today';
let date = fmt(new Date());
let draft = {meal: null, product: null};
let editingId = null;
let fromAdd = false;
let dishDraft = null, dishEditId = null, dishFromAdd = false;

function load(){
  try{
    const d = JSON.parse(localStorage.getItem(KEY));
    if(d && d.products && d.log && d.goals){
      d.habits = d.habits || {};
      return d;
    }
  }catch(e){}
  return {products: [], log: [], goals: {kcal: 2000, protein: 100, fat: 70, carbs: 250}, habits: {}};
}
function save(){ localStorage.setItem(KEY, JSON.stringify(data)); }
const BK = 'kbzhu-lastbackup';
function lastBackup(){ return localStorage.getItem(BK) || ''; }
function markBackup(){ localStorage.setItem(BK, fmt(new Date())); }
function backupDue(){
  if(!data.products.length && !data.log.length) return false;
  return lastBackup() !== fmt(new Date());
}
function uid(){ return Date.now().toString(36) + Math.random().toString(36).slice(2,6); }
function fmt(d){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function shiftDate(n){
  const [y,m,d] = date.split('-').map(Number);
  date = fmt(new Date(y, m-1, d+n));
}
function dateLabel(){
  if(date === fmt(new Date())) return 'Сьогодні';
  const [y,m,d] = date.split('-').map(Number);
  return new Date(y, m-1, d).toLocaleDateString('uk-UA', {weekday:'short', day:'numeric', month:'long'});
}
function weekDates(ds){
  const [y,m,d] = ds.split('-').map(Number);
  const dow = (new Date(y, m-1, d).getDay() + 6) % 7;
  const out = [];
  for(let i = 0; i < 7; i++) out.push(fmt(new Date(y, m-1, d - dow + i)));
  return out;
}
function esc(s){
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function num(v){
  const n = parseFloat(String(v).replace(',', '.'));
  return isNaN(n) || n < 0 ? 0 : n;
}
const r0 = n => Math.round(n);
const r1 = n => Math.round(n*10)/10;

function macros(e){
  const k = e.grams / 100;
  return {kcal: e.kcal100*k, p: e.p100*k, f: e.f100*k, c: e.c100*k};
}
function totals(list){
  return list.reduce((t,e) => {
    const m = macros(e);
    t.kcal += m.kcal; t.p += m.p; t.f += m.f; t.c += m.c;
    return t;
  }, {kcal:0, p:0, f:0, c:0});
}

/* ---------- Екрани ---------- */
function render(){
  document.querySelectorAll('.tab').forEach(b => b.classList.toggle('active', b.dataset.id === tab));
  const main = $('#main');
  if(tab === 'today') main.innerHTML = viewToday();
  else if(tab === 'products') main.innerHTML = viewProducts();
  else main.innerHTML = viewSettings();
}

function bar(label, val, goal, unit){
  const pct = goal > 0 ? Math.min(100, val/goal*100) : 0;
  const over = goal > 0 && val > goal;
  return `<div class="bar"><div class="barhead"><span>${label}</span><span>${r1(val)} / ${r1(goal)} ${unit}</span></div><div class="track"><div class="fill ${over?'over':''}" style="width:${pct}%"></div></div></div>`;
}

function viewHabits(){
  const days = weekDates(date);
  let h = `<section class="card"><h3>Звички</h3><div class="wk">`;
  days.forEach((ds, i) => {
    const d = Number(ds.slice(8));
    h += `<div class="wkday ${ds === date ? 'sel' : ''}"><span>${WEEKDAYS[i]}</span><b>${d}</b></div>`;
  });
  h += `</div>`;
  HABITS.forEach(([key, name]) => {
    h += `<div class="habit"><div class="hname">${name}</div><div class="wk">`;
    days.forEach(ds => {
      const on = (data.habits[ds] || []).includes(key);
      h += `<button class="circ ${on ? 'on' : ''} ${ds === date ? 'sel' : ''}" data-a="habit" data-id="${key}|${ds}" aria-label="${name} ${ds}"></button>`;
    });
    h += `</div></div>`;
  });
  h += `</section>`;
  return h;
}

function viewToday(){
  const day = data.log.filter(e => e.date === date);
  const t = totals(day), g = data.goals;
  const left = g.kcal - t.kcal;
  let h = '';
  if(backupDue()){
    h += `<section class="card"><strong>Копія на сьогодні не збережена</strong><div class="muted">Дані є лише на цьому телефоні</div><button class="primary" data-a="export">Зберегти копію</button></section>`;
  }
  h += `<div class="datenav"><button data-a="prev">‹</button><strong>${dateLabel()}</strong><button data-a="next">›</button></div>`;
  h += `<section class="card"><div class="big">${r0(t.kcal)}<small> / ${r0(g.kcal)} ккал</small></div>`;
  h += `<div class="muted">${left >= 0 ? 'Залишилось '+r0(left)+' ккал' : 'Перебір '+r0(-left)+' ккал'}</div>`;
  h += bar('Білки', t.p, g.protein, 'г') + bar('Жири', t.f, g.fat, 'г') + bar('Вуглеводи', t.c, g.carbs, 'г');
  h += `</section>`;
  MEALS.forEach(([key, name]) => {
    const items = day.filter(e => e.meal === key);
    const mt = totals(items);
    h += `<section class="card"><div class="mealhead"><strong>${name}</strong><span class="muted">${r0(mt.kcal)} ккал</span></div>`;
    items.forEach(e => {
      const m = macros(e);
      h += `<div class="row"><div><div>${esc(e.name)}</div><div class="muted">${r1(e.grams)} г · Б ${r1(m.p)} Ж ${r1(m.f)} В ${r1(m.c)}</div></div><div class="rowright">${r0(m.kcal)}<button class="x" data-a="delEntry" data-id="${e.id}">✕</button></div></div>`;
    });
    h += `<button class="add" data-a="addFood" data-id="${key}">+ Додати</button></section>`;
  });
  h += viewHabits();
  return h;
}

function recentRank(){
  const last = {};
  data.log.forEach((e, i) => {
    if(e.pid) last[e.pid] = i;
    last['n:' + e.name] = i;
  });
  return p => Math.max(last[p.id] ?? -1, last['n:' + p.name] ?? -1);
}

function productList(q, action, noDish, recent){
  const s = q.trim().toLowerCase();
  const rank = recent ? recentRank() : null;
  const list = data.products
    .filter(p => p.name.toLowerCase().includes(s) && !(noDish && p.dish))
    .sort((a,b) => {
      if(rank){
        const d = rank(b) - rank(a);
        if(d) return d;
      }
      return a.name.localeCompare(b.name, 'uk');
    });
  if(!list.length) return `<p class="muted">${data.products.length ? 'Нічого не знайдено.' : 'Список порожній. Додай перший продукт.'}</p>`;
  return list.map(p => `<button class="item" data-a="${action}" data-id="${p.id}"><span>${p.dish ? '🍽 ' : ''}${esc(p.name)}</span><span class="muted">${r0(p.kcal100)} ккал · Б ${r1(p.p100)} Ж ${r1(p.f100)} В ${r1(p.c100)} (на 100 г)</span></button>`).join('');
}

function viewProducts(){
  return `<h1>Продукти</h1>
  <input id="pq" class="input" placeholder="Пошук" autocomplete="off">
  <button class="primary" data-a="newProduct">+ Новий продукт</button>
  <button class="ghost" data-a="newDish">+ Нова страва</button>
  <div id="plist" style="margin-top:16px">${productList('', 'editProduct')}</div>`;
}

function viewSettings(){
  const g = data.goals;
  return `<h1>Налаштування</h1>
  <section class="card"><h3>Денна ціль</h3>
    <label>Ккал<input id="g_kcal" class="input" inputmode="decimal" value="${g.kcal}"></label>
    <label>Білки, г<input id="g_p" class="input" inputmode="decimal" value="${g.protein}"></label>
    <label>Жири, г<input id="g_f" class="input" inputmode="decimal" value="${g.fat}"></label>
    <label>Вуглеводи, г<input id="g_c" class="input" inputmode="decimal" value="${g.carbs}"></label>
    <button class="primary" data-a="saveGoals">Зберегти ціль</button>
  </section>
  <section class="card"><h3>Резервна копія</h3>
    <p class="muted">Дані зберігаються лише на цьому телефоні. Остання копія: ${lastBackup() || 'ще не було'}.</p>
    <button class="primary" data-a="export">Експорт у файл</button>
    <button class="ghost" data-a="import">Імпорт з файлу</button>
    <input type="file" id="file" accept=".json,application/json" hidden>
  </section>`;
}

/* ---------- Нижнє вікно ---------- */
function openSheet(html){
  const s = $('#sheet');
  s.innerHTML = `<div class="sheetbox">${html}</div>`;
  s.hidden = false;
}
function closeSheet(){
  const s = $('#sheet');
  s.hidden = true;
  s.innerHTML = '';
}

function openAdd(meal){
  draft = {meal, product: null};
  const name = MEALS.find(m => m[0] === meal)[1];
  openSheet(`<h2>${name}</h2>
    <input id="aq" class="input" placeholder="Пошук продукту" autocomplete="off">
    <div id="alist">${productList('', 'pick', false, true)}</div>
    <button class="primary" data-a="newProduct" data-id="fromAdd">+ Новий продукт</button>
    <button class="ghost" data-a="newDish" data-id="fromAdd">+ Нова страва</button>
    <button class="ghost" data-a="close">Скасувати</button>`);
}

function pickProduct(id){
  const p = data.products.find(x => x.id === id);
  if(!p) return;
  draft.product = p;
  openSheet(`<h2>${esc(p.name)}</h2>
    <div class="muted">На 100 г: ${r0(p.kcal100)} ккал · Б ${r1(p.p100)} Ж ${r1(p.f100)} В ${r1(p.c100)}</div>
    <label>Грами<input id="grams" class="input" inputmode="decimal" value="${p.dish ? p.total : 100}"></label>
    <div id="preview" class="card"></div>
    <button class="primary" data-a="confirmAdd">Додати</button>
    <button class="ghost" data-a="back">Назад</button>`);
  updatePreview();
  const gi = $('#grams'); gi.focus(); gi.select();
}

function updatePreview(){
  const p = draft.product;
  const g = num($('#grams').value);
  const m = macros({grams: g, kcal100: p.kcal100, p100: p.p100, f100: p.f100, c100: p.c100});
  $('#preview').innerHTML = `<strong>${r0(m.kcal)} ккал</strong><div class="muted">Б ${r1(m.p)} · Ж ${r1(m.f)} · В ${r1(m.c)}</div>`;
}

function openProductForm(id, returnToAdd){
  editingId = id || null;
  fromAdd = !!returnToAdd;
  const p = id ? data.products.find(x => x.id === id) : {name:'', kcal100:'', p100:'', f100:'', c100:''};
  openSheet(`<h2>${id ? 'Редагувати продукт' : 'Новий продукт'}</h2>
    <p class="muted">Усі значення на 100 г</p>
    <label>Назва<input id="f_name" class="input" value="${esc(p.name)}"></label>
    <label>Ккал<input id="f_kcal" class="input" inputmode="decimal" value="${p.kcal100}"></label>
    <label>Білки, г<input id="f_p" class="input" inputmode="decimal" value="${p.p100}"></label>
    <label>Жири, г<input id="f_f" class="input" inputmode="decimal" value="${p.f100}"></label>
    <label>Вуглеводи, г<input id="f_c" class="input" inputmode="decimal" value="${p.c100}"></label>
    <button class="primary" data-a="saveProduct">Зберегти</button>
    ${id ? '<button class="danger" data-a="delProduct">Видалити</button>' : ''}
    <button class="ghost" data-a="close">Скасувати</button>`);
}

function saveProduct(){
  const name = $('#f_name').value.trim();
  if(!name){ alert('Введи назву'); return; }
  const obj = {
    name,
    kcal100: num($('#f_kcal').value),
    p100: num($('#f_p').value),
    f100: num($('#f_f').value),
    c100: num($('#f_c').value)
  };
  if(editingId){
    Object.assign(data.products.find(x => x.id === editingId), obj);
  }else{
    data.products.push(Object.assign({id: uid()}, obj));
  }
  save();
  if(fromAdd){ openAdd(draft.meal); }
  else{ closeSheet(); render(); }
}

/* ---------- Страви ---------- */
function dishCalc(items){
  return {w: items.reduce((s,i) => s + i.grams, 0), t: totals(items)};
}

function openDishForm(id, returnToAdd){
  dishEditId = id || null;
  dishFromAdd = !!returnToAdd;
  if(id){
    const p = data.products.find(x => x.id === id);
    dishDraft = {name: p.name, items: p.items.map(i => Object.assign({}, i))};
  }else{
    dishDraft = {name: '', items: []};
  }
  renderDishForm();
}

function renderDishForm(){
  const rows = dishDraft.items.map((it, i) =>
    `<div class="row"><div style="flex:1;padding-right:8px">${esc(it.name)}</div><div style="display:flex;align-items:center;gap:6px"><input class="input small" data-gi="${i}" inputmode="decimal" value="${it.grams}"><span class="muted">г</span><button class="x" data-a="dishDel" data-id="${i}">✕</button></div></div>`
  ).join('');
  openSheet(`<h2>${dishEditId ? 'Редагувати страву' : 'Нова страва'}</h2>
    <label>Назва<input id="d_name" class="input" value="${esc(dishDraft.name)}"></label>
    <div>${rows}</div>
    <button class="ghost" data-a="dishAdd">+ Додати продукт</button>
    <div id="dpreview" class="card" style="margin-top:12px"></div>
    <button class="primary" data-a="saveDish">Зберегти страву</button>
    ${dishEditId ? '<button class="danger" data-a="delDish">Видалити</button>' : ''}
    <button class="ghost" data-a="${dishFromAdd ? 'back' : 'close'}">Скасувати</button>`);
  updateDishPreview();
}

function updateDishPreview(){
  const el = $('#dpreview');
  if(!el) return;
  const {w, t} = dishCalc(dishDraft.items);
  el.innerHTML = w > 0
    ? `<strong>${r0(t.kcal)} ккал</strong> · ${r0(w)} г<div class="muted">Б ${r1(t.p)} · Ж ${r1(t.f)} · В ${r1(t.c)}</div>`
    : '<span class="muted">Додай інгредієнти</span>';
}

function openDishPicker(){
  openSheet(`<h2>Інгредієнт</h2>
    <input id="dq" class="input" placeholder="Пошук продукту" autocomplete="off">
    <div id="dlist">${productList('', 'dishPick', true, true)}</div>
    <button class="ghost" data-a="dishBack">Назад</button>`);
}

function saveDish(){
  const name = dishDraft.name.trim();
  if(!name){ alert('Введи назву'); return; }
  const {w, t} = dishCalc(dishDraft.items);
  if(w <= 0){ alert('Додай інгредієнти з вагою'); return; }
  const obj = {
    name, dish: true, items: dishDraft.items, total: r1(w),
    kcal100: t.kcal * 100 / w, p100: t.p * 100 / w, f100: t.f * 100 / w, c100: t.c * 100 / w
  };
  if(dishEditId) Object.assign(data.products.find(x => x.id === dishEditId), obj);
  else data.products.push(Object.assign({id: uid()}, obj));
  save();
  if(dishFromAdd){ openAdd(draft.meal); }
  else{ closeSheet(); render(); }
}

/* ---------- Вбудований перелік продуктів ---------- */
function addPreset(){
  if(data.presetDone === PRESET_VERSION) return;
  const names = new Set(data.products.map(p => p.name.trim().toLowerCase()));
  PRESET.forEach(([name, k, p, f, c]) => {
    const key = name.trim().toLowerCase();
    if(names.has(key)) return;
    names.add(key);
    data.products.push({id: uid(), name, kcal100: k, p100: p, f100: f, c100: c});
  });
  data.presetDone = PRESET_VERSION;
  save();
}

/* ---------- Резервна копія ---------- */
async function exportData(){
  const json = JSON.stringify(data, null, 2);
  const name = 'kbzhu-' + fmt(new Date()) + '.json';
  const file = new File([json], name, {type: 'application/json'});
  if(navigator.canShare && navigator.canShare({files: [file]})){
    try{
      await navigator.share({files: [file]});
      markBackup(); render();
      return;
    }
    catch(e){ if(e.name === 'AbortError') return; }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(file);
  a.download = name;
  a.click();
  markBackup(); render();
}

/* ---------- Дії ---------- */
const actions = {
  tab: id => { tab = id; render(); window.scrollTo(0,0); },
  prev: () => { shiftDate(-1); render(); },
  next: () => { shiftDate(1); render(); },
  habit: id => {
    const [key, ds] = id.split('|');
    const list = data.habits[ds] || [];
    const next = list.includes(key) ? list.filter(k => k !== key) : list.concat(key);
    if(next.length) data.habits[ds] = next; else delete data.habits[ds];
    save(); render();
  },
  addFood: id => openAdd(id),
  pick: id => pickProduct(id),
  back: () => openAdd(draft.meal),
  confirmAdd: () => {
    const g = num($('#grams').value);
    if(g <= 0){ alert('Введи кількість грамів'); return; }
    const p = draft.product;
    data.log.push({id: uid(), date, meal: draft.meal, pid: p.id, name: p.name, grams: g,
      kcal100: p.kcal100, p100: p.p100, f100: p.f100, c100: p.c100});
    save(); closeSheet(); render();
  },
  delEntry: id => {
    if(confirm('Видалити запис?')){
      data.log = data.log.filter(e => e.id !== id);
      save(); render();
    }
  },
  newProduct: id => openProductForm(null, id === 'fromAdd'),
  editProduct: id => {
    const p = data.products.find(x => x.id === id);
    if(p && p.dish) openDishForm(id, false); else openProductForm(id, false);
  },
  saveProduct: () => saveProduct(),
  delProduct: () => {
    if(confirm('Видалити продукт? Старі записи в щоденнику залишаться.')){
      data.products = data.products.filter(p => p.id !== editingId);
      save(); closeSheet(); render();
    }
  },
  newDish: id => openDishForm(null, id === 'fromAdd'),
  dishAdd: () => openDishPicker(),
  dishBack: () => renderDishForm(),
  dishPick: id => {
    const p = data.products.find(x => x.id === id);
    if(!p) return;
    dishDraft.items.push({name: p.name, grams: 100, kcal100: p.kcal100, p100: p.p100, f100: p.f100, c100: p.c100});
    renderDishForm();
  },
  dishDel: i => { dishDraft.items.splice(+i, 1); renderDishForm(); },
  saveDish: () => saveDish(),
  delDish: () => {
    if(confirm('Видалити страву? Старі записи в щоденнику залишаться.')){
      data.products = data.products.filter(p => p.id !== dishEditId);
      save(); closeSheet(); render();
    }
  },
  close: () => closeSheet(),
  saveGoals: () => {
    data.goals = {
      kcal: num($('#g_kcal').value),
      protein: num($('#g_p').value),
      fat: num($('#g_f').value),
      carbs: num($('#g_c').value)
    };
    save(); alert('Збережено');
  },
  export: () => exportData(),
  import: () => $('#file').click()
};

document.addEventListener('click', e => {
  if(e.target.id === 'sheet'){ closeSheet(); return; }
  const el = e.target.closest('[data-a]');
  if(!el) return;
  const fn = actions[el.dataset.a];
  if(fn) fn(el.dataset.id, el);
});

document.addEventListener('input', e => {
  const id = e.target.id;
  if(id === 'pq') $('#plist').innerHTML = productList(e.target.value, 'editProduct');
  else if(id === 'aq') $('#alist').innerHTML = productList(e.target.value, 'pick', false, true);
  else if(id === 'dq') $('#dlist').innerHTML = productList(e.target.value, 'dishPick', true, true);
  else if(id === 'd_name') dishDraft.name = e.target.value;
  else if(id === 'grams') updatePreview();
  else if(e.target.dataset.gi !== undefined){
    dishDraft.items[+e.target.dataset.gi].grams = num(e.target.value);
    updateDishPreview();
  }
});

document.addEventListener('change', e => {
  if(e.target.id !== 'file') return;
  const f = e.target.files[0];
  if(!f) return;
  const r = new FileReader();
  r.onload = () => {
    try{
      const d = JSON.parse(r.result);
      if(!d.products || !d.log || !d.goals) throw new Error('bad');
      if(confirm('Замінити поточні дані даними з файлу?')){
        d.habits = d.habits || {};
        data = d; save(); render(); alert('Готово');
      }
    }catch(err){ alert('Цей файл не підходить'); }
  };
  r.readAsText(f);
});

if(navigator.storage && navigator.storage.persist) navigator.storage.persist();
if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
addPreset();
render();
