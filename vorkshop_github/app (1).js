{
const W = window.WORKSHOP || {};
const LAW_URL = W.LAW_URL;
const N = 34;
const PAGE = document.body.dataset.page; // "part" | "pres" | "sum"
const DIL = ["Доброчесна поведінка","Потрібна додаткова інформація","Є ознаки порушення"];
const TEAMS = [
 {n:1,t:"Авторство і джерела",law:"стаття 8",task:"Розробіть п’ять правил використання текстів, зображень, презентацій та інших матеріалів у професійній діяльності педагога."},
 {n:2,t:"Самостійність навчання",law:"статті 7, 13, 31",task:"Розробіть коротку універсальну інструкцію для учня щодо виконання самостійної роботи в Google Classroom."},
 {n:3,t:"Штучний інтелект",law:"статті 8, 29",task:"Сформулюйте п’ять правил доброчесного використання ШІ педагогами та учнями."},
 {n:4,t:"Справедливе оцінювання",law:"статті 9, 30",task:"Розробіть п’ять принципів доброчесного оцінювання в умовах дистанційного навчання."},
 {n:5,t:"Культура доброчесності",law:"статті 12, 13, 19–21, 37–38",task:"Запропонуйте п’ять кроків, які має здійснити заклад освіти для забезпечення академічної доброчесності та належного реагування на порушення."}];
const TF = [
 {k:"law",l:"Закон говорить",h:"Номер статті. Ключова правова норма."},
 {k:"und",l:"Ми розуміємо",h:"Пояснення норми простою мовою."},
 {k:"app",l:"Ми застосовуємо",h:"Конкретні правила та професійні дії (ваші 5 правил / кроків / принципів)."},
 {k:"q",l:"Потребує уточнення",h:"Питання, які виникли в команди."}];
const S = {
 2:{type:"one",title:"Оберіть своє місце",q:"З яким відчуттям ви сьогодні прийшли на воркшоп?",opts:["Цікаво — хочу дізнатися нове","Є запитання — не все однозначно","Упевненість — добре знаю тему","Сумніви — законів і так багато","Натхнення — готовий(-а) до змін","Потрібна кава — але я з вами"]},
 4:{type:"scale",title:"Доброчесність у відсотках",q:"Наскільки добре ви орієнтуєтеся в положеннях нового Закону? (анонімно)",left:"Поки не ознайомився(-лась)",right:"Добре орієнтуюся"},
 6:{type:"link",title:"Знайомтеся: новий Закон",q:"Офіційний текст Закону України «Про академічну доброчесність» № 4742-IX"},
 7:{type:"points",title:"Аукціон цінностей",q:"Розподіліть 100 балів між цінностями, які стануть фундаментом вашого закладу.",opts:["Довіра","Справедливість","Повага","Чесність","Відповідальність","Мужність"]},
 8:{type:"text",title:"Дві сторони одного правила",q:"Доповніть колонку одним правилом.",fields:[{k:"role",l:"Колонка",sel:["Учень","Педагог"]},{k:"txt",l:"Ваше правило"}],group:"role"},
 11:{type:"one",title:"Де проходить межа? 1/6",q:"Учитель завантажив презентацію колеги, замінив титульний слайд і розмістив її на освітній платформі під власним іменем.",opts:DIL,dil:1},
 12:{type:"one",title:"Де проходить межа? 2/6",q:"Учень скористався інтернетом під час виконання домашнього завдання.",opts:DIL,dil:1},
 13:{type:"one",title:"Де проходить межа? 3/6",q:"Учитель дозволив учневі повторно виконати роботу після тривалого відключення електроенергії за прозорими правилами.",opts:DIL,dil:1},
 14:{type:"one",title:"Де проходить межа? 4/6",q:"Педагог опублікував результати моніторингу, яких насправді не отримував.",opts:DIL,dil:1},
 15:{type:"one",title:"Де проходить межа? 5/6",q:"Мама допомогла дитині виконати навчальне завдання.",opts:DIL,dil:1},
 16:{type:"one",title:"Де проходить межа? 6/6",q:"Учень зазначив авторів використаних текстів, але решту роботи створив самостійно відповідно до умов завдання.",opts:DIL,dil:1},
 17:{type:"one",title:"Одне рішення — різні наслідки",q:"Учень подав роботу, яку виконав не самостійно. Що він втрачає найбільше?",opts:["Реальні знання й уміння","Довіру вчителя та однокласників","Можливості для розвитку й кращих результатів","Власну відповідальність і впевненість у собі"]},
 18:{type:"grid",title:"Хто це створив?",q:"Визначте, який текст написала людина, а який — штучний інтелект.",rows:["А: «Довіра в освіті починається з чесного ставлення до власної роботи та поваги до досягнень інших.»","Б: «Для мене доброчесність — це коли дитина може сказати: „Я не знаю“, і не боїться, що її за це засудять.»","В: «Академічна доброчесність формує середовище, у якому результат навчання має справжню цінність.»"],short:["Текст А","Текст Б","Текст В"],cols:["Людина","Штучний інтелект"]},
 20:{type:"grid",title:"Дозволити. Обмежити. Заборонити",q:"Сформуйте власну модель використання ШІ для різних навчальних ситуацій.",rows:["Пошук ідей для творчого проєкту","Виконання самостійної діагностувальної роботи","Перевірка орфографії після написання власного тексту","Створення повного тексту учнівського есе","Пояснення складної математичної задачі","Генерування ілюстрацій до власної презентації"],cols:["Дозволити","Обмежити","Заборонити"]},
 21:{type:"text",title:"Правила мають бути відомі ДО, а не ПІСЛЯ",q:"Оберіть одне завдання зі свого предмета і вкажіть, який рівень використання ШІ ви встановили б для нього.",fields:[{k:"task",l:"Завдання (предмет, клас, коротко)"},{k:"lvl",l:"Рівень ШІ",sel:["Рівень 0 — працюю самостійно","Рівень 1 — ШІ допомагає зрозуміти","Рівень 2 — ШІ допомагає створювати","Рівень 3 — досліджую ШІ"]}],group:"lvl"},
 22:{type:"many",title:"Один день із життя педагога",q:"На яких етапах робочого дня педагог стикається з питаннями академічної доброчесності? (можна кілька)",opts:["08:00 Готуюся до уроку","09:00 Проводжу онлайн-урок","11:00 Проводжу діагностувальну роботу","13:00 Перевіряю роботи в Classroom","15:00 Спілкуюся з батьками","17:00 Створюю методичну розробку"]},
 23:{type:"one",title:"Чи створюємо ми спокусу списувати?",q:"Яке завдання створює більше можливостей для самостійної діяльності учня?",opts:["Варіант А: повідомлення про Лесю Українку на дві сторінки","Варіант Б: три факти, пояснення вибору, джерела, запитання"]},
 24:{type:"text",title:"Перезавантаження завдання",q:"Оберіть одне типове завдання зі своєї практики та переформулюйте його так, щоб зменшити можливість механічного копіювання.",fields:[{k:"was",l:"Було"},{k:"now",l:"Спробуйте змінити — стало"}]},
 25:{type:"one",title:"Ваша перша реакція?",q:"Під час перевірки робіт у Google Classroom ви помітили, що тексти трьох учнів практично однакові. Ваші дії?",opts:["Виставлю найнижчі оцінки","Напишу в загальному чаті класу","З’ясую обставини та умови виконання роботи","Одразу повідомлю батьків про встановлене порушення","Не реагуватиму"]},
 27:{type:"many",title:"Чи готовий наш заклад?",q:"Позначте, що вже є у вашому закладі освіти.",opts:["Маємо актуальні внутрішні правила академічної доброчесності","Ознайомили педагогів та учнів із відповідними правилами","Визначили порядок реагування на можливі порушення","Визначили повноваження осіб та органів щодо розгляду повідомлень","Передбачили правила використання ШІ під час навчання","Систематично навчаємо учнів доброчесної поведінки","Маємо зрозумілі правила дистанційного оцінювання","Інформуємо батьків про вимоги академічної доброчесності"],check:1},
 28:{type:"teams",title:"Працюємо разом: оберіть команду"},
 29:{type:"teams",title:"П’ять команд — п’ять практичних рішень"},
 30:{type:"teams",title:"Наш робочий простір"},
 32:{type:"teams",title:"Наш робочий простір"},
 33:{type:"pitch",title:"Професійний пітч: 30 секунд на команду"},
 34:{type:"teams",title:"Підсумки командної роботи"}
};
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt = ms => { ms = Math.max(0, ms); const s = Math.ceil(ms/1000); return Math.floor(s/60) + ":" + String(s%60).padStart(2,"0"); };
const fmtS = s => Math.floor(s/60) + " хв " + String(s%60).padStart(2,"0") + " с";
const num = (x, d = 0) => (typeof x === "number" && isFinite(x)) ? x : d;
const ls = { get(k){ try { return JSON.parse(localStorage.getItem(k)); } catch(e){ return null; } }, set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} } };

let state = {slide:1, timer:null, pitch:null, reset:{}, all:0, teamsReset:0};
let manual = {};
let votes = {};          // pid -> doc
let teams = {};          // n -> {law,und,app,q,editor,members:{},done,doneAfter}
let myDoc = {a:{}};
let mode = null;
let clockOff = 0;        // presenter clock - my clock

/* ---------------- MQTT ---------------- */
const params = new URLSearchParams(location.search);
const ROOM = (params.get("room") || W.ROOM || "dobro").replace(/[^a-z0-9_-]/gi, "");
const T = "dobrochesnist/" + ROOM + "/";
let cli = null, online = false, brokerIdx = Math.min(Math.max(parseInt(params.get("b") || "0", 10) || 0, 0), (W.BROKERS || []).length - 1);
const pid = (() => { let p = ls.get("dw_pid"); if(!p){ p = Math.random().toString(36).slice(2, 12); ls.set("dw_pid", p); } return p; })();

function connect(){
  if(!window.mqtt){ setTimeout(connect, 500); return; }
  const url = W.BROKERS[brokerIdx];
  let ok = false;
  const c = mqtt.connect(url, {clientId: "dw_" + pid + "_" + Math.random().toString(36).slice(2, 6), clean: true, connectTimeout: 8000, reconnectPeriod: 3000, keepalive: 30});
  cli = c;
  c.on("connect", () => {
    ok = true; online = true;
    c.subscribe([T + "state", T + "manual", T + "team/#"], {qos: 1});
    if(PAGE !== "part") c.subscribe(T + "a/+", {qos: 1});
    if(PAGE === "part") flushMine();
    rerender();
  });
  c.on("close", () => { online = false; rerender(); });
  c.on("offline", () => { online = false; rerender(); });
  c.on("message", onMsg);
  // Ведучий: якщо сервер не відповідає — пробуємо наступний (учасники підуть за QR на той самий).
  if(PAGE !== "part") setTimeout(() => { if(!ok){ try{ c.end(true); }catch(e){} brokerIdx = (brokerIdx + 1) % W.BROKERS.length; connect(); } }, 9000);
}
function pub(topic, obj){
  if(!cli) return;
  try { cli.publish(T + topic, JSON.stringify(obj), {qos: 1, retain: true}); } catch(e){ console.warn(e); }
}
function onMsg(topic, payload, packet){
  if(!topic.startsWith(T)) return;
  const k = topic.slice(T.length);
  let d = null; try { const txt = typeof payload === "string" ? payload : new TextDecoder().decode(payload); d = txt ? JSON.parse(txt) : null; } catch(e){ return; }
  if(k === "state"){
    if(!d || typeof d !== "object") return;
    if(PAGE === "pres" && stateLocal) return;              // ведучий — джерело істини
    state = Object.assign({slide:1, reset:{}, all:0, teamsReset:0}, d);
    state.slide = Math.min(N, Math.max(1, num(state.slide, 1)));
    if(!packet.retain && num(d.now)) clockOff = d.now - Date.now();
    if(PAGE === "pres"){ stateLocal = true; }
    rerender();
  } else if(k === "manual"){
    if(d && typeof d.m === "object") manual = d.m; rerender();
  } else if(k.startsWith("a/")){
    const id = k.slice(2); if(d && typeof d === "object") votes[id] = d; else delete votes[id]; rerender();
  } else if(k.startsWith("team/")){
    const parts = k.split("/"); const n = parseInt(parts[1], 10); if(!(n >= 1 && n <= 5)) return;
    const t = teams[n] = teams[n] || {members:{}};
    if(parts[2] === "m" && parts[3]){ if(d && num(d.t)) t.members[parts[3]] = d.t; }
    else if(parts[2] === "done"){ t.done = d ? num(d.t) : 0; t.doneAfter = d ? num(d.after) : 0; }
    else if(["law","und","app","q","editor"].includes(parts[2])){ t[parts[2]] = d && typeof d.v === "string" ? d.v : ""; t["_t_" + parts[2]] = d ? num(d.t) : 0; }
    rerender();
  }
}
function teamView(n){
  const t = teams[n] || {members:{}}, r = state.teamsReset || 0, o = {members:{}};
  ["law","und","app","q","editor"].forEach(k => { o[k] = (t["_t_" + k] || 0) > r ? (t[k] || "") : ""; });
  Object.entries(t.members || {}).forEach(([k, v]) => { if(v > r) o.members[k] = v; });
  o.done = (t.done || 0) > r ? t.done : 0; o.doneAfter = o.done ? t.doneAfter : 0;
  return o;
}
let stateLocal = false;
function setState(patch){
  state = Object.assign({}, state, patch); stateLocal = true;
  rerender();
  pub("state", Object.assign({}, state, {now: Date.now()}));
}
function setManual(){ rerender(); pub("manual", {m: manual}); }
function now(){ return Date.now() + clockOff; }

/* ---------------- aggregation ---------------- */
function since(s){ return Math.max(state.all || 0, (state.reset || {})[s] || 0); }
function answers(s){
  const t0 = since(s), out = [];
  for(const id in votes){ const v = votes[id]; const a = v && v.a && v.a[s]; if(a && num(a.t) > t0) out.push(a.v); }
  return out;
}
function participants(){ const t0 = state.all || 0; return Object.values(votes).filter(v => v && num(v.seen) > t0).length; }
function plural(n){ return n + " " + (n % 10 === 1 && n % 100 !== 11 ? "учасник" : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? "учасники" : "учасників")); }
const COLORS = ["#2f5d9a","#5fae6a","#e8b923","#d9534f","#8a63c8","#3aa6b9","#c46a2f","#6b7a8f"];
const R = {
  one(c, s){
    const a = answers(s), m = manual[s] || {}, cnt = c.opts.map((_, i) => a.filter(x => x === i).length + (m[i] || 0)), tot = cnt.reduce((x, y) => x + y, 0);
    const cls = c.dil ? ["g","y","r"] : [];
    return `<p class="q">${esc(c.q)}</p><p class="meta">Відповідей: <b>${tot}</b>${Object.keys(m).length ? " (з них вручну: " + Object.values(m).reduce((x,y)=>x+y,0) + ")" : ""} · кнопки ＋/－ — ручний підрахунок із чату Zoom</p>` +
      c.opts.map((o, i) => `<div class="bar"><div class="lab"><span>${esc(o)}</span><span>${cnt[i]} · ${tot ? Math.round(cnt[i]/tot*100) : 0}%<span class="man"><button data-m="${i}:-1" aria-label="мінус">－</button><button data-m="${i}:1" aria-label="плюс">＋</button></span></span></div><div class="track"><div class="fill ${cls[i]||""}" style="width:${tot ? cnt[i]/tot*100 : 0}%"></div></div></div>`).join("");
  },
  scale(c, s){
    const a = answers(s).filter(x => typeof x === "number"), avg = a.length ? Math.round(a.reduce((x, y) => x + y, 0)/a.length) : 0;
    const bins = Array(11).fill(0); a.forEach(x => bins[Math.round(x/10)]++); const mx = Math.max(1, ...bins);
    return `<p class="q">${esc(c.q)}</p><div class="big">${a.length ? avg + "%" : "—"}</div><p class="meta" style="text-align:center">середнє значення · відповідей: <b>${a.length}</b></p>
      <div class="hist">${bins.map(b => `<div style="height:${b/mx*100}%"><b>${b || ""}</b></div>`).join("")}</div><div class="hax">${bins.map((_, i) => `<span>${i*10}</span>`).join("")}</div>
      <div class="hax" style="margin-top:6px"><span style="text-align:left">${esc(c.left)}</span><span style="text-align:right">${esc(c.right)}</span></div>`;
  },
  link(c){ return `<p class="q">${esc(c.q)}</p><p><a href="${esc(LAW_URL)}" target="_blank" rel="noopener" style="display:inline-block;background:var(--bd);color:#fff;padding:12px 18px;border-radius:12px;font-weight:800;text-decoration:none">Відкрити офіційний текст на zakon.rada.gov.ua</a></p><p class="url">${esc(LAW_URL)}</p><p class="meta">Посилання також з’явилося на пристроях учасників.</p>`; },
  points(c, s){
    const a = answers(s).filter(Array.isArray), sum = c.opts.map((_, i) => a.reduce((x, v) => x + (+v[i] || 0), 0));
    const avg = sum.map(x => a.length ? Math.round(x/a.length) : 0), order = c.opts.map((_, i) => i).sort((x, y) => sum[y] - sum[x]), mx = Math.max(1, ...avg);
    return `<p class="q">${esc(c.q)}</p><p class="meta">Учасників аукціону: <b>${a.length}</b> · середня кількість балів на цінність</p>` +
      order.map((i, k) => `<div class="bar"><div class="lab"><span>${k + 1}. ${esc(c.opts[i])}</span><span>${avg[i]} б. (разом ${sum[i]})</span></div><div class="track"><div class="fill" style="width:${avg[i]/mx*100}%;background:${COLORS[i]}"></div></div></div>`).join("");
  },
  many(c, s){
    const a = answers(s).filter(Array.isArray), cnt = c.opts.map((_, i) => a.filter(v => v.includes(i)).length);
    let extra = ""; if(c.check && a.length){ const av = a.reduce((x, v) => x + v.length, 0)/a.length; extra = `<div class="big">${av.toFixed(1).replace(".", ",")} <span style="font-size:.4em">із ${c.opts.length}</span></div><p class="meta" style="text-align:center">середній результат самодіагностики</p>`; }
    return `<p class="q">${esc(c.q)}</p>${extra}<p class="meta">Відповіли: <b>${a.length}</b> · частка тих, хто обрав пункт</p>` +
      c.opts.map((o, i) => `<div class="bar"><div class="lab"><span>${esc(o)}</span><span>${cnt[i]} · ${a.length ? Math.round(cnt[i]/a.length*100) : 0}%</span></div><div class="track"><div class="fill ${c.check ? "g" : ""}" style="width:${a.length ? cnt[i]/a.length*100 : 0}%"></div></div></div>`).join("");
  },
  grid(c, s){
    const a = answers(s).filter(Array.isArray), cols = c.cols.length === 3 ? ["#5fae6a","#e8b923","#d9534f"] : ["#2f5d9a","#8a63c8"];
    return `<p class="q">${esc(c.q)}</p><p class="meta">Відповіли: <b>${a.length}</b></p><div class="legend">${c.cols.map((x, i) => `<span><i style="background:${cols[i]}"></i>${esc(x)}</span>`).join("")}</div>` +
      c.rows.map((r, ri) => { const cnt = c.cols.map((_, ci) => a.filter(v => v[ri] === ci).length), t = cnt.reduce((x, y) => x + y, 0);
        return `<div style="margin-bottom:12px"><b style="font-size:clamp(14px,1.05vw,18px)">${esc(c.short ? c.short[ri] : (ri + 1) + ". " + r)}</b><div class="stack">${cnt.map((n, ci) => n ? `<div style="width:${n/t*100}%;background:${cols[ci]}">${n} · ${Math.round(n/t*100)}%</div>` : "").join("") || '<div style="width:100%;color:#5b6573">ще немає відповідей</div>'}</div></div>`; }).join("");
  },
  text(c, s){
    const items = []; answers(s).forEach(v => Array.isArray(v) && v.forEach(e => e && items.push(e)));
    const head = `<p class="q">${esc(c.q)}</p><p class="meta">Надіслано: <b>${items.length}</b></p>`;
    if(!items.length) return head + '<p class="empty">Поки що порожньо — відповіді з’являться тут автоматично.</p>';
    if(s === 8){ const col = r => items.filter(e => e.role === r).map(e => `<div class="note ${r === "Педагог" ? "b" : ""}">${esc(e.txt)}</div>`).join("") || '<p class="empty">—</p>';
      return head + `<div class="cols2"><div><h3>Учень</h3><div style="display:grid;gap:8px">${col("Учень")}</div></div><div><h3>Педагог</h3><div style="display:grid;gap:8px">${col("Педагог")}</div></div></div>`; }
    if(s === 21){ const lv = c.fields[1].sel; const cnt = lv.map(l => items.filter(e => e.lvl === l).length);
      return head + `<div class="row3">${lv.map((l, i) => `<div class="note"><small>${esc(l)}</small><b style="font-size:24px">${cnt[i]}</b></div>`).join("")}</div><div class="wall">${items.map(e => `<div class="note"><span class="tag">${esc((e.lvl || "").split(" — ")[0])}</span><br>${esc(e.task)}</div>`).join("")}</div>`; }
    if(s === 24) return head + `<div class="wall">${items.map(e => `<div class="note"><small>Було</small>${esc(e.was)}<small style="margin-top:8px">Стало</small><b>${esc(e.now)}</b></div>`).join("")}</div>`;
    return head + `<div class="wall">${items.map(e => `<div class="note">${esc(Object.values(e).join(" · "))}</div>`).join("")}</div>`;
  },
  teams(c, s){ return timerCtrl() + teamBoard(); },
  pitch(c, s){
    if(state.pitch && state.pitch.team){ const t = TEAMS[state.pitch.team - 1], d = teamView(t.n);
      return `<div class="ctrl"><button data-back="1">← Усі команди</button>${TEAMS.map(x => `<button data-pitch="${x.n}" class="${x.n === t.n ? "pri" : ""}">▶ Команда ${x.n} · 30 с</button>`).join("")}</div>
      <div class="pitch"><h3>Команда ${t.n}: ${esc(t.t)} <span class="meta">(${esc(t.law)})${d.editor ? " · редактор: " + esc(d.editor) : ""}${d.doneAfter ? " · виконано за " + fmtS(d.doneAfter) : ""}</span></h3>
      ${TF.map(f => `<div class="note ${f.k === "app" ? "b" : ""}"><small>${esc(f.l)}</small>${esc(d[f.k]) || '<span class="empty">—</span>'}</div>`).join("")}</div>`; }
    return `<p class="meta">Формула виступу: «Ми опрацювали статтю… Зрозуміли, що… Пропонуємо у своїй практиці…». Натисніть «▶ Пітч», щоб показати роботу команди й запустити 30 секунд.</p>` + teamBoard(true);
  }
};
function timerCtrl(){
  return `<div class="ctrl"><b style="color:var(--bd)">Розподіл часу:</b><button data-tm="Інструктаж|2">2 хв інструктаж</button><button data-tm="Робота в командах|7" class="pri">7 хв робота в командах</button><button data-tm="Представлення результатів|3">3 хв представлення</button></div>`;
}
function teamBoard(pitch){
  const t0 = state.teamsReset || 0;
  return `<div class="teams">${TEAMS.map(t => { const d = teamView(t.n), mem = Object.keys(d.members).length, filled = TF.map(f => (d[f.k] || "").trim().length > 0);
    return `<div class="tcard tc${t.n}"><h4>Команда ${t.n}<br>${esc(t.t)}</h4><div class="st">👥 ${mem} · ${esc(t.law)}</div><div class="prog">${filled.map(x => `<i class="${x ? "f" : ""}"></i>`).join("")}</div>
      ${d.done > t0 && d.done ? `<span class="done">✓ Готово${d.doneAfter ? " за " + fmtS(d.doneAfter) : ""}</span>` : `<span class="st">${filled.filter(Boolean).length} з 4 блоків заповнено</span>`}
      ${d.app ? `<div class="note" style="font-size:13px;max-height:120px;overflow:hidden">${esc(d.app)}</div>` : ""}
      <button data-show="${t.n}">Показати</button>${pitch ? `<button data-pitch="${t.n}" style="background:var(--bd);color:#fff">▶ Пітч 30 с</button>` : ""}</div>`; }).join("")}</div>`;
}
/* show a team from board on any teams slide */
const _teams = R.teams; R.teams = (c, s) => state.pitch && state.pitch.team ? R.pitch(c, s) : _teams(c, s);


/* ---------------- PRESENTER ---------------- */
let panelOpen = false, idleT;
function startPres(){
  mode = "pres";
  $("prev").onclick = () => go(-1); $("next").onclick = () => go(1);
  $("stage").onclick = e => { if(e.target.id === "slideImg"){ const r = e.target.getBoundingClientRect(); go(e.clientX < r.left + r.width*0.25 ? -1 : 1); } };
  $("bRes").onclick = () => { panelOpen = !panelOpen; renderPres(); };
  $("pclose").onclick = () => { panelOpen = false; renderPres(); };
  $("bQR").onclick = showQR; $("bLink").onclick = showLink; $("qrClose").onclick = () => $("qr").classList.add("hide");
  $("copyJ").onclick = async () => { try{ await navigator.clipboard.writeText(joinUrl()); $("copyJ").textContent = "Скопійовано ✓"; }catch(e){ $("copyJ").textContent = "Виділіть і скопіюйте вручну"; } };
  $("bFs").onclick = () => { try{ document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); }catch(e){} };
  $("bTimer").onclick = () => { buildTimerMenu(); $("tmenu").classList.toggle("hide"); };
  $("bAll").onclick = () => { buildJumpMenu(); $("tmenu").classList.toggle("hide"); };
  $("bSum").onclick = () => { window.open(new URL("pidsumky.html", location.href).href + location.search, "_blank"); };
  document.addEventListener("keydown", e => {
    if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if(["ArrowRight","PageDown"," ","Enter"].includes(e.key)){ e.preventDefault(); go(1); }
    else if(["ArrowLeft","PageUp","Backspace"].includes(e.key)){ e.preventDefault(); go(-1); }
    else if(e.key === "r" || e.key === "к"){ panelOpen = !panelOpen; renderPres(); }
    else if(e.key === "f" || e.key === "а"){ $("bFs").click(); }
    else if(e.key === "l" || e.key === "д"){ showLink(); }
    else if(e.key === "Escape"){ panelOpen = false; $("tmenu").classList.add("hide"); $("qr").classList.add("hide"); renderPres(); }
  });
  // Панель кнопок ховається сама; з'являється, коли миша внизу екрана або над панеллю. H — сховати/показати.
  let hidden = false;
  const pres = $("pres"), tb = $("tb");
  const hideTb = () => { if(!tb.matches(":hover") && $("tmenu").classList.contains("hide")) pres.classList.add("idle"); };
  const showTb = () => { if(hidden) return; pres.classList.remove("idle"); clearTimeout(idleT); idleT = setTimeout(hideTb, 2000); };
  pres.classList.add("idle");
  document.addEventListener("mousemove", e => { if(e.clientY > window.innerHeight - 130) showTb(); });
  tb.addEventListener("mouseenter", showTb);
  tb.addEventListener("mouseleave", () => { clearTimeout(idleT); idleT = setTimeout(hideTb, 1200); });
  document.addEventListener("keydown", e => { if((e.key === "h" || e.key === "р") && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){ hidden = !hidden; hidden ? pres.classList.add("idle") : showTb(); } });
  for(let i = 1; i <= N; i++){ const im = new Image(); im.src = "img/" + i + ".jpg"; }
  // відновити стан після перезавантаження сторінки
  const saved = ls.get("dw_state_" + ROOM); if(saved && typeof saved === "object"){ state = Object.assign(state, saved); }
  const sm = ls.get("dw_manual_" + ROOM); if(sm && typeof sm === "object") manual = sm;
  setTimeout(() => { if(!stateLocal){ stateLocal = true; } }, 4000); // якщо на сервері нічого нема — працюємо з локальним
  renderPres(); tick();
}
function go(d){
  const s = Math.min(N, Math.max(1, state.slide + d)); if(s === state.slide) return;
  panelOpen = panelOpen && !!S[s];
  $("tmenu").classList.add("hide");
  setState({slide: s});
}
function joinUrl(){
  const u = new URL("./", location.href); const q = [];
  if(brokerIdx) q.push("b=" + brokerIdx);
  if(params.get("room")) q.push("room=" + encodeURIComponent(ROOM));
  u.search = q.length ? "?" + q.join("&") : ""; u.hash = "";
  return u.href;
}
function showLink(){ const b = $("linkBar"); b.classList.toggle("hide"); $("bLink").classList.toggle("on", !b.classList.contains("hide")); $("linkTxt").textContent = joinUrl().replace(/^https?:\/\//, ""); }
function showQR(){
  $("qr").classList.remove("hide"); $("joinUrl").textContent = joinUrl(); $("qrbox").innerHTML = "";
  try{ new QRCode($("qrbox"), {text: joinUrl(), width: 280, height: 280, correctLevel: QRCode.CorrectLevel.M}); }catch(e){ $("qrbox").textContent = "QR недоступний — покажіть посилання"; }
}
function buildTimerMenu(){
  const m = $("tmenu");
  const pres = [["Інструктаж",2],["Робота в командах",7],["Представлення результатів",3],["Хвилинка",1],["Пітч команди",0.5],["Обговорення",5]];
  m.innerHTML = '<div class="lbl">Запустити таймер (бачать усі учасники)</div>' + pres.map((p,i) => `<button data-i="${i}">${esc(p[0])} · ${p[1] < 1 ? "30 с" : p[1] + " хв"}</button>`).join("") +
    '<button data-x="plus">+1 хв</button><button data-x="stop">Зупинити</button>';
  m.querySelectorAll("button").forEach(b => b.onclick = () => {
    if(b.dataset.x === "stop") setState({timer: null});
    else if(b.dataset.x === "plus"){ if(state.timer) setState({timer: Object.assign({}, state.timer, {end: state.timer.end + 60000, dur: state.timer.dur + 60000})}); }
    else { const p = pres[+b.dataset.i]; const t = Date.now(); setState({timer: {label: p[0], start: t, end: t + p[1]*60000, dur: p[1]*60000}}); }
    m.classList.add("hide");
  });
}
let raArmed = 0;
function buildJumpMenu(){
  const m = $("tmenu");
  m.innerHTML = '<div class="lbl">Перейти до слайда з інтерактивом</div>' + Object.keys(S).map(k => `<button data-s="${k}">${k}. ${esc(S[k].title)}</button>`).join("") +
   '<div class="lbl" style="margin-top:8px">Обслуговування</div><button data-x="rs">Очистити відповіді цього слайда</button><button data-x="ra">Почати воркшоп з нуля (очистити все)</button>';
  m.querySelectorAll("button").forEach(b => b.onclick = () => {
    if(b.dataset.s){ m.classList.add("hide"); setState({slide: +b.dataset.s}); return; }
    if(b.dataset.x === "rs"){ m.classList.add("hide"); const r = Object.assign({}, state.reset); r[state.slide] = Date.now(); delete manual[state.slide]; setManual(); setState({reset: r}); }
    if(b.dataset.x === "ra"){
      if(Date.now() - raArmed > 5000){ raArmed = Date.now(); b.textContent = "Натисніть ще раз, щоб підтвердити"; return; }
      raArmed = 0; m.classList.add("hide"); manual = {}; setManual(); const t = Date.now();
      setState({all: t, reset: {}, timer: null, pitch: null, teamsReset: t});
    }
  });
}
function renderPres(){
  if(mode !== "pres") return;
  ls.set("dw_state_" + ROOM, state); ls.set("dw_manual_" + ROOM, manual);
  const s = state.slide, c = S[s];
  const img = $("slideImg"); const src = "img/" + s + ".jpg"; if(!img.src.endsWith(src)) img.src = src;
  $("num").textContent = s + " / " + N;
  $("bRes").classList.toggle("hide", !c); $("bRes").classList.toggle("on", panelOpen && !!c);
  $("bRes").textContent = c && ["teams","pitch"].includes(c.type) ? "👥 Команди" : (c && c.type === "link" ? "🔗 Закон" : "📊 Результати");
  $("cnt").textContent = plural(participants());
  $("dbDot").classList.toggle("ok", online);
  if($("linkTxt")) $("linkTxt").textContent = joinUrl().replace(/^https?:\/\//, "");
  $("dbDot").title = online ? "Зв’язок із сервером є" : "Немає зв’язку — працює ручний підрахунок";
  renderPanel();
}
function bindPanel(body, s){
  body.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { const [i, d] = b.dataset.m.split(":").map(Number); manual[s] = manual[s] || {}; manual[s][i] = Math.max(0, (manual[s][i] || 0) + d); setManual(); });
  body.querySelectorAll("[data-pitch]").forEach(b => b.onclick = () => { const t = +b.dataset.pitch, n0 = Date.now(); setState({pitch: {team: t, end: n0 + 30000}, timer: {label: "Пітч: команда " + t, start: n0, end: n0 + 30000, dur: 30000}}); });
  body.querySelectorAll("[data-tm]").forEach(b => b.onclick = () => { const [l, m] = b.dataset.tm.split("|"); const n0 = Date.now(); setState({timer: {label: l, start: n0, end: n0 + (+m)*60000, dur: (+m)*60000}}); });
  body.querySelectorAll("[data-show]").forEach(b => b.onclick = () => { setState({pitch: {team: +b.dataset.show, end: 0}}); });
  const back = body.querySelector("[data-back]"); if(back) back.onclick = () => setState({pitch: null});
}
function renderPanel(){
  if(mode !== "pres") return;
  const s = state.slide, c = S[s], p = $("panel");
  if(!c || !panelOpen){ p.classList.add("hide"); return; }
  p.classList.remove("hide"); p.classList.toggle("wide", ["teams","pitch","text"].includes(c.type));
  $("ptitle").textContent = c.title;
  const body = $("pbody"), f = R[c.type];
  const keep = body.scrollTop; body.innerHTML = f ? f(c, s) : ""; body.scrollTop = keep;
  bindPanel(body, s);
}

function tick(){
  const t = state.timer;
  if(mode === "pres"){
    const chip = $("timerChip");
    if(t && t.end){ const left = t.end - Date.now(); chip.classList.toggle("hide", left < -60000); $("tVal").textContent = left > 0 ? fmt(left) : "Час!"; $("tLab").textContent = t.label || ""; chip.classList.toggle("end", left <= 0); }
    else chip.classList.add("hide");
  } else if(mode === "part"){
    const el = $("pTimer");
    if(t && t.end && t.end - now() > -60000){ const left = t.end - now(); el.classList.remove("hide"); el.textContent = "⏱ " + (t.label ? t.label + " " : "") + (left > 0 ? fmt(left) : "Час!"); el.classList.toggle("end", left <= 0); }
    else el.classList.add("hide");
  }
  setTimeout(tick, 250);
}

/* ---------------- PARTICIPANT ---------------- */
let tab = "now", lastKey = "", draft = {}, saveT = {}, pick = 0;
function startPart(){
  mode = "part";
  const saved = ls.get("dw_my_" + ROOM); if(saved && typeof saved === "object"){ myDoc = saved; myDoc.a = myDoc.a || {}; }
  myDoc.seen = now(); saveMine();
  $("tabNow").onclick = () => { tab = "now"; renderPart(true); };
  $("tabTeam").onclick = () => { tab = "team"; renderPart(true); };
  $("tabAll").onclick = () => { tab = "all"; pick = 0; renderPart(true); };
  renderPart(true); tick();
}
function saveMine(){ ls.set("dw_my_" + ROOM, myDoc); pub("a/" + pid, myDoc); }
function flushMine(){ if(mode === "part"){ myDoc.seen = Math.max(myDoc.seen || 0, now()); pub("a/" + pid, myDoc); } }
function myAns(s){ const a = myDoc.a && myDoc.a[s]; return a && (a.t || 0) > since(s) ? a.v : undefined; }
function saveAns(s, v){ myDoc.a = Object.assign({}, myDoc.a, {[s]: {v, t: now()}}); saveMine(); }
function netNote(){ return online ? "" : '<div class="warn">Немає зв’язку з сервером. Відповідь збережено на пристрої й буде надіслано, щойно з’явиться інтернет.</div>'; }
function renderPart(force){
  if(mode !== "part") return;
  $("tabNow").classList.toggle("on", tab === "now"); $("tabTeam").classList.toggle("on", tab === "team"); $("tabAll").classList.toggle("on", tab === "all");
  $("net").classList.toggle("ok", online);
  const w = $("pwrap");
  if(tab === "team"){ if(force || !w.querySelector("textarea")) renderTeam(w); else updateTeamLive(); return; }
  if(tab === "all" && !pick){
    if(!force) return;
    const list = Object.keys(S).filter(k => !["teams","pitch"].includes(S[k].type));
    w.innerHTML = netNote() + '<p class="q">Усі опитування та завдання</p><p class="meta">Оберіть будь-яке — відповідь одразу з’явиться на екрані ведучого. ✓ — ви вже відповіли.</p>' +
      list.map(k => `<button class="tpick" data-p="${k}" style="border-left-color:${myAns(+k) !== undefined ? "#5fae6a" : "#2f5d9a"}"><b>${myAns(+k) !== undefined ? "✓ " : ""}Слайд ${k}. ${esc(S[k].title)}</b><span>${esc(S[k].q || "")}</span></button>`).join("");
    w.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { pick = +b.dataset.p; renderPart(true); window.scrollTo(0, 0); });
    return;
  }
  const s = tab === "all" ? pick : state.slide, c = S[s], key = s + "|" + since(s) + "|" + online;
  if(tab === "all" && !force) return;
  if(!force && key === lastKey) return;
  lastKey = tab === "all" ? "" : key;
  let h = netNote() + (tab === "all" ? '<button id="backAll" style="background:#fff;border:2px solid var(--line);color:var(--bd);margin-bottom:10px">← До списку опитувань</button>' : "") + `<img class="thumb" src="img/${s}.jpg" alt="Слайд ${s}">`;
  setTimeout(() => { const bb = $("backAll"); if(bb) bb.onclick = () => { pick = 0; renderPart(true); }; }, 0);
  if(!c){ w.innerHTML = h + '<div class="info">Слідкуйте за екраном ведучого. Коли буде голосування чи завдання, воно з’явиться тут автоматично.</div>'; return; }
  if(c.type === "teams" || c.type === "pitch"){ w.innerHTML = h + '<div class="info">Час командної роботи! Перейдіть на вкладку «Моя команда».</div><button class="send" id="goTeam">Перейти до моєї команди</button>'; $("goTeam").onclick = () => { tab = "team"; renderPart(true); }; return; }
  h += `<p class="q">${esc(c.q)}</p>`;
  const cur = myAns(s);
  if(c.type === "link"){ w.innerHTML = h + `<a class="send" style="display:block;text-align:center;padding:12px;border-radius:12px;text-decoration:none" href="${esc(LAW_URL)}" target="_blank" rel="noopener">Відкрити офіційний текст Закону</a>`; return; }
  if(c.type === "one"){
    w.innerHTML = h + c.opts.map((o, i) => `<button class="opt ${cur === i ? "sel" : ""}" data-i="${i}">${esc(o)}</button>`).join("") + (cur !== undefined ? '<div class="ok">Ваш голос враховано. Можна змінити вибір.</div>' : "");
    w.querySelectorAll(".opt").forEach(b => b.onclick = () => { saveAns(s, +b.dataset.i); renderPart(true); });
  }
  else if(c.type === "scale"){
    const v = typeof cur === "number" ? cur : 50;
    w.innerHTML = h + `<div class="big" id="scv">${v}%</div><input type="range" min="0" max="100" step="10" value="${v}" id="sc" aria-label="Відсоток"><div class="hax"><span style="text-align:left">${esc(c.left)}</span><span style="text-align:right">${esc(c.right)}</span></div><button class="send" id="scs">${cur !== undefined ? "Оновити відповідь" : "Надіслати анонімно"}</button>${cur !== undefined ? '<div class="ok">Відповідь надіслано.</div>' : ""}`;
    $("sc").oninput = e => $("scv").textContent = e.target.value + "%";
    $("scs").onclick = () => { saveAns(s, +$("sc").value); renderPart(true); };
  }
  else if(c.type === "points"){
    const v = draft[s] || (Array.isArray(cur) ? cur.slice() : c.opts.map(() => 0)); draft[s] = v;
    const draw = () => { const left = 100 - v.reduce((x, y) => x + y, 0);
      w.innerHTML = h + `<p class="meta">Залишилось балів: <b style="font-size:20px;color:var(--bd)">${left}</b></p>` + c.opts.map((o, i) => `<div class="pt"><span>${esc(o)}</span><button data-d="${i}:-10" aria-label="мінус 10">−10</button><b>${v[i]}</b><button data-d="${i}:10" aria-label="плюс 10">+10</button></div>`).join("") +
        `<button class="send" id="pts" ${left !== 0 ? "disabled" : ""}>${left !== 0 ? "Розподіліть усі 100 балів" : (cur !== undefined ? "Оновити ставки" : "Зробити ставки")}</button>${cur !== undefined ? '<div class="ok">Ваші ставки враховано.</div>' : ""}`;
      w.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { const [i, d] = b.dataset.d.split(":").map(Number); const left2 = 100 - v.reduce((x, y) => x + y, 0); if(d > 0 && left2 <= 0) return; v[i] = Math.max(0, v[i] + d); draw(); });
      $("pts").onclick = () => { saveAns(s, v.slice()); delete draft[s]; renderPart(true); }; };
    draw();
  }
  else if(c.type === "many"){
    const v = new Set(Array.isArray(cur) ? cur : []);
    const draw = () => { w.innerHTML = h + c.opts.map((o, i) => `<button class="opt ${v.has(i) ? "sel" : ""}" data-i="${i}">${esc(o)}</button>`).join("") + `<button class="send" id="mn">${cur !== undefined ? "Оновити відповідь" : "Надіслати"}${c.check ? " (" + v.size + " із " + c.opts.length + ")" : ""}</button>${cur !== undefined ? '<div class="ok">Відповідь надіслано.</div>' : ""}`;
      w.querySelectorAll(".opt").forEach(b => b.onclick = () => { const i = +b.dataset.i; v.has(i) ? v.delete(i) : v.add(i); draw(); });
      $("mn").onclick = () => { saveAns(s, [...v].sort((a, b) => a - b)); renderPart(true); }; };
    draw();
  }
  else if(c.type === "grid"){
    const v = Array.isArray(cur) ? cur.slice() : c.rows.map(() => null);
    const draw = () => { w.innerHTML = h + c.rows.map((r, ri) => `<div class="grow"><p>${esc(r)}</p><div class="gb">${c.cols.map((cl, ci) => `<button class="${v[ri] === ci ? "sel" : ""}" data-g="${ri}:${ci}">${esc(cl)}</button>`).join("")}</div></div>`).join("") +
        `<button class="send" id="gs">${cur !== undefined ? "Оновити відповідь" : "Надіслати"}</button>${cur !== undefined ? '<div class="ok">Відповідь надіслано.</div>' : ""}`;
      w.querySelectorAll("[data-g]").forEach(b => b.onclick = () => { const [ri, ci] = b.dataset.g.split(":").map(Number); v[ri] = ci; draw(); });
      $("gs").onclick = () => { saveAns(s, v.slice()); renderPart(true); }; };
    draw();
  }
  else if(c.type === "text"){
    const list = Array.isArray(cur) ? cur.slice() : [];
    w.innerHTML = h + c.fields.map(f => `<label class="f" for="f_${f.k}">${esc(f.l)}</label>` + (f.sel ? `<select id="f_${f.k}">${f.sel.map(o => `<option>${esc(o)}</option>`).join("")}</select>` : `<textarea id="f_${f.k}" maxlength="600"></textarea>`)).join("") +
      `<button class="send" id="ta">Надіслати на екран</button><div class="mine">${list.length ? "<b>Ваші відповіді:</b>" : ""}${list.map((e, i) => `<div class="note"><div>${esc(Object.values(e).join(" — "))}</div><button data-del="${i}">Видалити</button></div>`).join("")}</div>`;
    $("ta").onclick = () => { const e = {}; let ok = true; c.fields.forEach(f => { e[f.k] = $("f_" + f.k).value.trim(); if(!f.sel && !e[f.k]) ok = false; }); if(!ok) return; list.push(e); saveAns(s, list.slice(-10)); renderPart(true); };
    w.querySelectorAll("[data-del]").forEach(b => b.onclick = () => { list.splice(+b.dataset.del, 1); saveAns(s, list.slice()); renderPart(true); });
  }
}
function myTeam(){ const t = myDoc.team; return t && (myDoc.teamT || 0) > (state.teamsReset || 0) ? t : 0; }
const FIELDS = ["editor","law","und","app","q"];
function renderTeam(w){
  const tn = myTeam();
  if(!tn){
    w.innerHTML = netNote() + '<p class="q">Оберіть свою команду</p>' + TEAMS.map(t => { const d = teamView(t.n), mem = Object.keys(d.members).length;
      return `<button class="tpick" style="border-left-color:${COLORS[[0,1,4,2,3][t.n - 1]]}" data-t="${t.n}"><b>Команда ${t.n}: ${esc(t.t)} · 👥 ${mem}</b><span>Правовий орієнтир: ${esc(t.law)}. ${esc(t.task)}</span></button>`; }).join("");
    w.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { const n = +b.dataset.t; myDoc.team = n; myDoc.teamT = now(); saveMine(); pub("team/" + n + "/m/" + pid, {t: now()}); renderPart(true); });
    return;
  }
  const t = TEAMS[tn - 1], d = teamView(tn);
  w.innerHTML = netNote() + `<p class="q">Команда ${tn}: ${esc(t.t)}</p><p class="meta">Правовий орієнтир: <b>${esc(t.law)}</b> · 👥 ${Object.keys(d.members).length}</p><div class="info" style="color:var(--ink)"><b>Завдання:</b> ${esc(t.task)}</div>
    <label class="f" for="tf_editor">Редактор команди<small>Хто презентує результат</small></label><input type="text" id="tf_editor" maxlength="80">` +
    TF.map(f => `<label class="f" for="tf_${f.k}">${esc(f.l)}<small>${esc(f.h)}</small></label><textarea id="tf_${f.k}" maxlength="3000" ${f.k === "app" ? 'style="min-height:160px"' : ""}></textarea>`).join("") +
    `<div class="saved" id="svd"></div><button class="send" id="tdone">✓ Ми готові</button><div id="tdinfo"></div><p style="margin-top:20px"><button id="tchg" style="background:#fff;border:2px solid var(--line);color:var(--bd)">Змінити команду</button></p>
    <p class="meta">Усі учасники команди редагують ці поля разом — зміни видно за секунду. Формула пітчу: «Ми опрацювали статтю… Зрозуміли, що… Пропонуємо у своїй практиці…»</p>`;
  FIELDS.forEach(k => { const el = $("tf_" + k); el.value = d[k] || "";
    el.oninput = () => { $("svd").textContent = "Зберігаю…"; saveT[k + "_p"] = true; clearTimeout(saveT[k]);
      saveT[k] = setTimeout(() => { pub("team/" + tn + "/" + k, {v: el.value, t: now()}); saveT[k + "_p"] = false; $("svd") && ($("svd").textContent = online ? "Збережено ✓" : "Немає зв’язку — надішлемо, щойно з’явиться"); }, 600); }; });
  $("tdone").onclick = () => {
    const tm = state.timer, n0 = now(); const after = tm && /Робота/.test(tm.label || "") ? Math.max(0, Math.round((n0 - tm.start)/1000)) : 0;
    FIELDS.forEach(k => { clearTimeout(saveT[k]); saveT[k + "_p"] = false; pub("team/" + tn + "/" + k, {v: $("tf_" + k).value, t: n0}); });
    pub("team/" + tn + "/done", {t: n0, after});
  };
  $("tchg").onclick = () => { myDoc.team = 0; myDoc.teamT = now(); saveMine(); renderPart(true); };
  updateTeamLive();
}
function updateTeamLive(){
  const tn = myTeam(); if(!tn) return; const d = teamView(tn);
  FIELDS.forEach(k => { const el = $("tf_" + k); if(el && document.activeElement !== el && !saveT[k + "_p"] && el.value !== (d[k] || "")) el.value = d[k] || ""; });
  const i = $("tdinfo"); if(i) i.innerHTML = d.done ? `<div class="ok">Команду позначено як готову${d.doneAfter ? " — робота тривала " + fmtS(d.doneAfter) : ""}. Можна ще редагувати.</div>` : "";
}

/* ---------------- SUMMARY PAGE ---------------- */
function startSum(){
  mode = "sum";
  $("bPrint").onclick = () => window.print();
  $("bCsv").onclick = downloadCsv;
  renderSum();
}
let sumT = 0;
function renderSum(){
  if(mode !== "sum") return;
  clearTimeout(sumT); sumT = setTimeout(() => {
    $("sumNet").classList.toggle("ok", online);
    $("sumCnt").textContent = plural(participants());
    const blocks = Object.keys(S).filter(k => !["teams","pitch","link"].includes(S[k].type)).map(k => { const c = S[k];
      return `<section class="sblock"><h2>Слайд ${k}. ${esc(c.title)}</h2>${R[c.type](c, +k).replace(/<span class="man">[\s\S]*?<\/span><\/span>/g, "</span>").replace(" · кнопки ＋/－ — ручний підрахунок із чату Zoom", "")}</section>`; });
    const savePitch = state.pitch; state.pitch = null;
    const teamsHtml = `<section class="sblock wide"><h2>Командна робота</h2>${TEAMS.map(t => { const d = teamView(t.n);
      return `<div class="steam"><h3>Команда ${t.n}: ${esc(t.t)} <span class="meta">(${esc(t.law)})${d.editor ? " · редактор: " + esc(d.editor) : ""} · 👥 ${Object.keys(d.members).length}${d.done ? " · ✓ готово" + (d.doneAfter ? " за " + fmtS(d.doneAfter) : "") : ""}</span></h3>
        <div class="pitch">${TF.map(f => `<div class="note ${f.k === "app" ? "b" : ""}"><small>${esc(f.l)}</small>${esc(d[f.k]) || '<span class="empty">—</span>'}</div>`).join("")}</div></div>`; }).join("")}</section>`;
    state.pitch = savePitch;
    $("sumBody").innerHTML = blocks.join("") + teamsHtml;
  }, 150);
}
function downloadCsv(){
  const rows = [["Слайд","Питання","Варіант / текст","Кількість"]];
  Object.keys(S).forEach(k => { const c = S[k], s = +k, a = answers(s), m = manual[s] || {};
    if(c.type === "one") c.opts.forEach((o, i) => rows.push([k, c.q, o, a.filter(x => x === i).length + (m[i] || 0)]));
    else if(c.type === "many") c.opts.forEach((o, i) => rows.push([k, c.q, o, a.filter(v => Array.isArray(v) && v.includes(i)).length]));
    else if(c.type === "points") c.opts.forEach((o, i) => rows.push([k, c.q, o + " (сума балів)", a.filter(Array.isArray).reduce((x, v) => x + num(v[i]), 0)]));
    else if(c.type === "scale"){ const v = a.filter(x => typeof x === "number"); rows.push([k, c.q, "середнє, %", v.length ? Math.round(v.reduce((x, y) => x + y, 0)/v.length) : ""]); rows.push([k, c.q, "відповідей", v.length]); }
    else if(c.type === "grid") c.rows.forEach((r, ri) => c.cols.forEach((cl, ci) => rows.push([k, c.q, (c.short ? c.short[ri] : r) + " → " + cl, a.filter(v => Array.isArray(v) && v[ri] === ci).length])));
    else if(c.type === "text") a.forEach(v => Array.isArray(v) && v.forEach(e => e && rows.push([k, c.q, Object.values(e).join(" | "), 1])));
  });
  TEAMS.forEach(t => { const d = teamView(t.n); [["editor","Редактор"]].concat(TF.map(f => [f.k, f.l])).forEach(([k, l]) => rows.push(["Команда " + t.n, t.t, l + ": " + (d[k] || ""), ""])); if(d.done) rows.push(["Команда " + t.n, t.t, "Готово за, с", d.doneAfter]); });
  const csv = "﻿" + rows.map(r => r.map(x => '"' + String(x ?? "").replace(/"/g, '""') + '"').join(";")).join("\r\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], {type: "text/csv;charset=utf-8"})); a.download = "pidsumky_vorkshopu.csv"; document.body.appendChild(a); a.click(); a.remove();
}

/* ---------------- boot ---------------- */
function rerender(){ if(mode === "pres") renderPres(); else if(mode === "part"){ $("net").classList.toggle("ok", online); renderPart(false); } else if(mode === "sum") renderSum(); }
if(PAGE === "pres") startPres(); else if(PAGE === "sum") startSum(); else startPart();
connect();
}
