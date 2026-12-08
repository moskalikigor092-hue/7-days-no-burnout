// «7 дней без выгорания» — задания челленджа и логика дневника.
// Прогресс хранится в браузере (localStorage), регистрация не нужна.

// Ссылка на Google-форму обратной связи. Вставьте сюда адрес формы, например 'https://forms.gle/...'
const FEEDBACK_FORM_URL = '';

const DAYS = [
  {
    n: 1, icon: '🌙', theme: 'Сон', title: 'Перезагрузка сна',
    why: 'Во сне мозг закрепляет выученное за день и восстанавливает внимание. Взрослым 18–25 лет рекомендуют спать 7–9 часов. Хронический недосып снижает память и концентрацию сильнее, чем кажется самому человеку, — поэтому ночная зубрёжка часто даёт обратный эффект.',
    tasks: [
      'Определи время, во сколько тебе нужно лечь, чтобы поспать 7–8 часов, и поставь на него напоминание.',
      'За 30–60 минут до сна убери телефон и ноутбук: почитай бумажную книгу, прими душ, подготовь вещи на завтра.',
      'Утром запиши в дневник, во сколько ты лёг, во сколько встал и как себя чувствуешь.'
    ],
    tip: 'Не пей кофе и энергетики после 15–16 часов: кофеин действует несколько часов и мешает заснуть, даже если кажется, что «на меня не влияет».'
  },
  {
    n: 2, icon: '💧', theme: 'Вода', title: 'Водный баланс',
    why: 'Даже небольшое обезвоживание вызывает усталость, головную боль и ухудшает концентрацию. Жажду легко спутать с голодом или «просто усталостью». Хороший ориентир — пить по жажде и следить, чтобы в течение дня набиралось примерно 6–8 стаканов жидкости; в жару и при нагрузке — больше.',
    tasks: [
      'Выпей стакан воды сразу после пробуждения — до кофе и телефона.',
      'Возьми с собой бутылку воды на пары и отмечай в дневнике каждый выпитый стакан.',
      'Замени хотя бы один энергетик или сладкую газировку за день на воду, чай или морс.'
    ],
    tip: 'Поставь стакан воды рядом с ноутбуком: когда вода на виду, её пьют заметно чаще.'
  },
  {
    n: 3, icon: '🏃', theme: 'Движение', title: 'Встань и пройдись',
    why: 'Физическая активность — один из самых надёжных способов снизить стресс: она улучшает настроение, сон и кровоснабжение мозга. Всемирная организация здравоохранения рекомендует взрослым 150–300 минут умеренной активности в неделю — это всего 20–40 минут в день.',
    tasks: [
      'Пройди пешком минимум 20 минут: до универа, вокруг общежития или просто по парку.',
      'Во время учёбы каждые 60–90 минут делай 5-минутную разминку: потянись, сделай 10 приседаний, покрути плечами и шеей.',
      'Выбери лестницу вместо лифта хотя бы один раз за день.'
    ],
    tip: 'Совмещай: слушай лекцию или повторяй материал вслух во время прогулки.'
  },
  {
    n: 4, icon: '🌬️', theme: 'Стресс', title: 'Дыши и замедляйся',
    why: 'Когда мы нервничаем, дыхание становится частым и поверхностным, и тело остаётся в режиме тревоги. Медленное дыхание с удлинённым выдохом помогает нервной системе переключиться в режим восстановления. Это простой навык, который работает перед экзаменом и в любой напряжённой ситуации.',
    tasks: [
      'Сделай «квадратное дыхание» 3 раза за день: вдох на 4 счёта — задержка на 4 — выдох на 4 — задержка на 4, по 4–5 кругов.',
      'Когда почувствуешь тревогу, попробуй технику заземления «5-4-3-2-1»: назови 5 вещей, которые видишь, 4 — которые слышишь, 3 — которые можешь потрогать, 2 запаха и 1 вкус.',
      'Выпиши на бумагу всё, что тревожит, а рядом с каждым пунктом — один маленький шаг, который можно сделать.'
    ],
    tip: 'Если дыхательные упражнения вызывают головокружение, делай счёт короче (3 вместо 4) и не задерживай дыхание надолго.'
  },
  {
    n: 5, icon: '📵', theme: 'Фокус', title: 'Цифровой детокс и тайм-менеджмент',
    why: 'Постоянные уведомления дробят внимание: после каждого отвлечения мозгу нужно время, чтобы снова сосредоточиться. Короткие сессии полного фокуса с перерывами помогают сделать больше за меньшее время и меньше устать.',
    tasks: [
      'Утром выпиши 3 главных дела на сегодня — не больше. Начни с самого важного.',
      'Поработай по технике «Помодоро»: 25 минут учёбы без телефона, 5 минут отдыха; сделай минимум 4 таких цикла.',
      'Проведи один час без соцсетей и мессенджеров — например, вечером перед сном.'
    ],
    tip: 'Убери телефон в другую комнату или в сумку на время «Помодоро»: даже лежащий рядом экраном вниз телефон отвлекает.'
  },
  {
    n: 6, icon: '🍎', theme: 'Питание', title: 'Энергия из тарелки',
    why: 'Пропущенный завтрак и перекусы на бегу — шоколадка и кофе — дают резкий подъём энергии и такой же резкий спад. Регулярное питание с белком, овощами и сложными углеводами помогает держать ровный уровень сил и концентрации в течение дня.',
    tasks: [
      'Позавтракай: каша, яйца, творог или бутерброд с цельнозерновым хлебом — что-то, кроме одного кофе.',
      'Подготовь полезный перекус на день: фрукт, орехи, йогурт или хлебцы.',
      'Съешь хотя бы один приём пищи спокойно, без телефона и ноутбука, обращая внимание на вкус.'
    ],
    tip: 'Голод и усталость похожи. Если в середине дня «нет сил», сначала поешь и выпей воды, а потом решай, нужен ли кофе.'
  },
  {
    n: 7, icon: '💜', theme: 'Поддержка', title: 'Благодарность и люди рядом',
    why: 'Поддержка близких — один из главных защитных факторов против выгорания. Практика благодарности помогает замечать хорошее, которое в стрессе легко пропустить. Последний день — время подвести итоги и решить, какие привычки ты оставишь себе.',
    tasks: [
      'Запиши 3 вещи, за которые ты благодарен сегодня, — даже маленькие.',
      'Позвони или напиши близкому человеку просто так, не по делу.',
      'Перечитай свой дневник за неделю и выбери 1–2 привычки, которые хочешь сохранить дальше.'
    ],
    tip: 'Похвали себя за прошедшую неделю: забота о себе — это тоже работа, и ты её сделал.'
  }
];

// Фото для каждого дня (Unsplash, бесплатная лицензия)
const PHOTOS = {
  1: 'photo-1531353826977-0941b4779a1c',
  2: 'photo-1624948465027-6f9b51067557',
  3: 'photo-1476722817135-8d33bf111a0c',
  4: 'photo-1506126613408-eca07ce68773',
  5: 'photo-1515378960530-7c0da6231fb1',
  6: 'photo-1467453678174-768ec283a940',
  7: 'photo-1582298538104-fe2e74c27f59'
};
const img = (id, w) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;
// srcset: обычный и двойной размер для ретины; высоту не задаём, чтобы фото не обрезалось сервером
const pic = (id, w, alt = '') => `<img src="${img(id, w)}" srcset="${img(id, w)} 1x, ${img(id, w * 2)} 2x" alt="${alt}" loading="lazy">`;

const MOODS = [
  { v: 1, e: '😞', t: 'Очень плохо' },
  { v: 2, e: '😕', t: 'Так себе' },
  { v: 3, e: '😐', t: 'Нормально' },
  { v: 4, e: '🙂', t: 'Хорошо' },
  { v: 5, e: '😄', t: 'Отлично' }
];
const WATER_MAX = 10;
const KEY = 'nb7-diary-v1';

function blankDay() { return { tasks: [false, false, false], mood: null, energy: null, sleep: '', water: 0, note: '' }; }
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && s.days) return s;
  } catch (e) {}
  const days = {}; DAYS.forEach(d => days[d.n] = blankDay());
  return { current: 1, days };
}
let state = load();
function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

const $ = s => document.querySelector(s);
const isDone = n => state.days[n].tasks.every(Boolean);
const tasksDone = n => state.days[n].tasks.filter(Boolean).length;

function renderProgress() {
  const doneDays = DAYS.filter(d => isDone(d.n)).length;
  const doneTasks = DAYS.reduce((a, d) => a + tasksDone(d.n), 0);
  const pct = Math.round(doneTasks / 21 * 100);
  let streak = 0; for (const d of DAYS) { if (isDone(d.n)) streak++; else break; }
  document.querySelectorAll('.js-days-done').forEach(el => el.textContent = doneDays);
  document.querySelectorAll('.js-tasks-done').forEach(el => el.textContent = doneTasks);
  document.querySelectorAll('.js-pct').forEach(el => el.textContent = pct + '%');
  document.querySelectorAll('.js-streak').forEach(el => el.textContent = streak);
  document.querySelectorAll('.js-bar').forEach(el => el.style.width = pct + '%');
  document.querySelectorAll('.ring-fg').forEach(c => { const L = 2 * Math.PI * 52; c.style.strokeDasharray = L; c.style.strokeDashoffset = L * (1 - pct / 100); });
  const fin = $('#finish'); if (fin) fin.hidden = doneDays < 7;
}

function renderTabs() {
  $('#dayTabs').innerHTML = DAYS.map(d => {
    const st = isDone(d.n) ? 'done' : tasksDone(d.n) > 0 ? 'partial' : '';
    return `<button class="day-tab ${st} ${state.current === d.n ? 'active' : ''}" data-n="${d.n}" aria-label="День ${d.n}">
      <span class="dt-n">${isDone(d.n) ? '✓' : d.n}</span><span class="dt-t">${d.theme}</span></button>`;
  }).join('');
  document.querySelectorAll('.day-tab').forEach(b => b.onclick = () => { state.current = +b.dataset.n; save(); renderAll(); document.getElementById('challenge').scrollIntoView({ behavior: 'smooth' }); });
}

let lastDay = null;
function renderDay() {
  const d = DAYS[state.current - 1], s = state.days[d.n];
  const glasses = Array.from({ length: WATER_MAX }, (_, i) => `<button class="glass ${i < s.water ? 'full' : ''}" data-i="${i}" aria-label="Стакан ${i + 1}">💧</button>`).join('');
  const swapped = lastDay !== d.n; lastDay = d.n;
  $('#dayPanel').innerHTML = `
    <div class="dp-side">
    <div class="dp-media">
      ${pic(PHOTOS[d.n], 720)}
      <div class="dp-media-in">
        <div class="dp-kicker">День ${d.n} из 7 · ${d.theme}</div>
        <h3>${d.icon} ${d.title}</h3>
        ${isDone(d.n) ? '<span class="dp-badge">День выполнен ✓</span>' : `<span class="dp-count">${tasksDone(d.n)} / 3 задания</span>`}
      </div>
    </div>
    <div class="dp-why"><b>Почему это важно.</b> ${d.why}</div>
    <div class="dp-tip"><span class="tip-k">Совет</span> ${d.tip}</div>
    </div>
    <div class="dp-body">
    <h4>Задания дня</h4>
    <ul class="tasks">${d.tasks.map((t, i) => `<li><label class="task ${s.tasks[i] ? 'checked' : ''}"><input type="checkbox" data-i="${i}" ${s.tasks[i] ? 'checked' : ''}><span class="box"></span><span class="tt">${t}</span></label></li>`).join('')}</ul>
    <h4>Дневник дня</h4>
    <div class="diary">
      <div class="field"><label>Настроение</label><div class="moods">${MOODS.map(m => `<button class="mood ${s.mood === m.v ? 'sel' : ''}" data-v="${m.v}" title="${m.t}">${m.e}</button>`).join('')}</div></div>
      <div class="field"><label>Уровень энергии: <b class="js-en">${s.energy ?? '—'}</b> / 10</label><input type="range" min="1" max="10" value="${s.energy ?? 5}" class="energy"></div>
      <div class="field"><label>Сон прошлой ночью, часов</label><input type="number" min="0" max="16" step="0.5" class="sleep" value="${s.sleep}" placeholder="например, 7.5"></div>
      <div class="field"><label>Вода: <b>${s.water}</b> стак.</label><div class="glasses">${glasses}</div></div>
      <div class="field wide"><label>Заметки: что получилось, что было трудно</label><textarea class="note" rows="3" placeholder="Пара предложений о сегодняшнем дне">${s.note}</textarea></div>
    </div>
    <div class="dp-nav">
      ${d.n > 1 ? `<button class="btn btn-ghost" data-go="${d.n - 1}">← День ${d.n - 1}</button>` : '<span></span>'}
      ${d.n < 7 ? `<button class="btn btn-primary" data-go="${d.n + 1}">День ${d.n + 1} →</button>` : `<a class="btn btn-primary" href="#progress">Мои итоги →</a>`}
    </div>
    </div>`;
  const P0 = $('#dayPanel');
  if (swapped) { P0.classList.remove('swap'); void P0.offsetWidth; P0.classList.add('swap'); }
  const P = $('#dayPanel');
  P.querySelectorAll('.tasks input').forEach(c => c.onchange = () => { const was = isDone(d.n); s.tasks[+c.dataset.i] = c.checked; save(); renderAll(); if (!was && isDone(d.n)) confetti(); });
  P.querySelectorAll('.mood').forEach(b => b.onclick = () => { s.mood = +b.dataset.v; save(); renderDay(); renderResults(); });
  const en = P.querySelector('.energy'); en.oninput = () => { s.energy = +en.value; P.querySelector('.js-en').textContent = en.value; save(); renderResults(); };
  const sl = P.querySelector('.sleep'); sl.oninput = () => { s.sleep = sl.value; save(); renderResults(); };
  P.querySelectorAll('.glass').forEach(g => g.onclick = () => { const i = +g.dataset.i; s.water = s.water === i + 1 ? i : i + 1; save(); renderDay(); renderResults(); });
  const nt = P.querySelector('.note'); nt.oninput = () => { s.note = nt.value; save(); };
  P.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { state.current = +b.dataset.go; save(); renderAll(); document.getElementById('challenge').scrollIntoView({ behavior: 'smooth' }); });
}

function renderResults() {
  const rows = DAYS.map(d => {
    const s = state.days[d.n], m = MOODS.find(x => x.v === s.mood);
    return `<tr><td>${d.icon} День ${d.n}</td><td>${tasksDone(d.n)}/3</td><td>${m ? m.e : '—'}</td><td>${s.energy ?? '—'}</td><td>${s.sleep || '—'}</td><td>${s.water || '—'}</td></tr>`;
  }).join('');
  $('#resultsBody').innerHTML = rows;
  const vals = k => DAYS.map(d => state.days[d.n][k]).filter(v => v !== null && v !== '' && v !== 0).map(Number);
  const avg = a => a.length ? (a.reduce((x, y) => x + y, 0) / a.length).toFixed(1) : '—';
  $('#avgMood').textContent = avg(vals('mood'));
  $('#avgEnergy').textContent = avg(vals('energy'));
  $('#avgSleep').textContent = avg(vals('sleep'));
  $('#sumWater').textContent = vals('water').reduce((x, y) => x + y, 0) || '—';
  // мини-график настроения и энергии
  const chart = $('#chart');
  if (!chart.children.length) chart.innerHTML = DAYS.map(d => `<div class="col"><div class="bars"><span class="b mood-b" title="Настроение"></span><span class="b en-b" title="Энергия"></span></div><small>Д${d.n}</small></div>`).join('');
  DAYS.forEach((d, i) => {
    const s = state.days[d.n], col = chart.children[i];
    col.querySelector('.mood-b').style.height = (s.mood ? s.mood * 20 : 0) + '%';
    col.querySelector('.en-b').style.height = (s.energy ? s.energy * 10 : 0) + '%';
  });
}

// Карточки «7 тем недели»
const OBJ = { 1: 'clock', 2: 'bottle', 3: 'sneaker', 4: 'headphones', 5: 'phone', 6: 'apple', 7: 'plant' };
function renderThemes() {
  const box = $('#themesGrid'); if (!box) return;
  box.innerHTML = DAYS.map(d => `<a href="#challenge" class="theme t${d.n}" data-open="${d.n}">
      <img class="th-obj" src="img/obj/${OBJ[d.n]}.webp?v=5" alt="" loading="lazy" width="500" height="500">
      <span class="th-num">0${d.n}</span>
      <span class="th-in"><span class="th-k">${d.theme}</span><span class="th-t">${d.title}</span></span>
      <span class="th-go" aria-hidden="true">→</span></a>`).join('') +
    `<a href="#challenge" class="theme-promo" data-open="1"><span class="tp-num">21</span><span class="tp-txt">задание на неделю — по 10–15 минут в день</span><span class="tp-go">Начать с первого дня <span class="arr">→</span></span></a>`;
  box.querySelectorAll('[data-open]').forEach(a => a.onclick = () => { state.current = +a.dataset.open; save(); renderAll(); });
}

// Конфетти, когда день выполнен
function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const colors = ['#6a3df0', '#ffb27d', '#d7f75b', '#1d1430', '#b9a2ff'];
  const layer = document.createElement('div'); layer.className = 'confetti'; document.body.appendChild(layer);
  for (let i = 0; i < 90; i++) {
    const p = document.createElement('i');
    p.style.left = 50 + (Math.random() - .5) * 30 + 'vw';
    p.style.background = colors[i % colors.length];
    p.style.setProperty('--x', (Math.random() - .5) * 90 + 'vw');
    p.style.setProperty('--y', 40 + Math.random() * 70 + 'vh');
    p.style.setProperty('--r', (Math.random() * 900 - 450) + 'deg');
    p.style.animationDelay = Math.random() * .15 + 's';
    layer.appendChild(p);
  }
  setTimeout(() => layer.remove(), 2200);
}

function renderAll() { renderTabs(); renderDay(); renderProgress(); renderResults(); }

document.addEventListener('DOMContentLoaded', () => {
  renderAll(); renderThemes();
  $('#resetBtn').onclick = () => {
    if (!$('#resetBtn').dataset.confirm) { $('#resetBtn').dataset.confirm = 1; $('#resetBtn').textContent = 'Точно сбросить? Нажми ещё раз'; return; }
    try { localStorage.removeItem(KEY); } catch (e) {}
    state = load(); delete $('#resetBtn').dataset.confirm; $('#resetBtn').textContent = 'Начать заново'; renderAll();
  };
  const fb = $('#feedbackBtn');
  if (FEEDBACK_FORM_URL) { fb.href = FEEDBACK_FORM_URL; fb.target = '_blank'; }
  else { fb.onclick = e => { e.preventDefault(); $('#fbNote').hidden = false; }; }
});
