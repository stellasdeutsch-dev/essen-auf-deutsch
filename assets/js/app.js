/* ================= ОЗВУЧКА ================= */
const TTS = (() => {
  const synth = window.speechSynthesis;
  let voice = null, warned = false;

  function pick() {
    if (!synth) return;
    const vs = synth.getVoices().filter(v => /^de/i.test(v.lang));
    if (!vs.length) return;
    voice =
      vs.find(v => /Anna|Petra|Markus|Yannick|Helena|Google/i.test(v.name)) ||
      vs.find(v => v.localService) ||
      vs[0];
  }
  if (synth) { pick(); synth.onvoiceschanged = pick; }

  function speak(text, btn) {
    if (!synth) { toast('Браузер не умеет озвучку'); return; }
    synth.cancel();
    if (!voice) pick();
    if (!voice && !warned) { warned = true; toast('Немецкий голос не найден — добавьте его в настройках системы'); }

    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'de-DE';
    u.rate = 0.86;
    u.pitch = 1;
    if (voice) u.voice = voice;

    if (btn) {
      document.querySelectorAll('.speak.on').forEach(b => b.classList.remove('on'));
      btn.classList.add('on');
      u.onend = u.onerror = () => btn.classList.remove('on');
    }
    synth.speak(u);
  }
  return { speak };
})();

/* «das Brot» → чистый текст для синтезатора */
function sayable(item) {
  if (!item.art) return item.w;
  return `${item.art} ${item.w}`;
}

/* ================= TOAST ================= */
let toastT;
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => el.classList.remove('show'), 3200);
}

/* ================= SVG ИКОНКА ================= */
const SPK = `<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z"/></svg>`;

/* ================= СЛОВАРЬ ================= */
const grid = document.getElementById('grid');
const emptyEl = document.getElementById('empty');
const counter = document.getElementById('counter');
const catsEl = document.getElementById('cats');

let state = { cat: 'all', art: 'all', q: '' };

CATEGORIES.forEach((c, i) => {
  const b = document.createElement('button');
  b.textContent = `${c.emoji} ${c.label}`;
  b.dataset.cat = c.id;
  if (i === 0) b.classList.add('on');
  b.onclick = () => {
    state.cat = c.id;
    catsEl.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    render();
  };
  catsEl.appendChild(b);
});

document.getElementById('artfilter').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  state.art = b.dataset.art;
  b.parentElement.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
  render();
});

let searchT;
document.getElementById('search').addEventListener('input', e => {
  clearTimeout(searchT);
  searchT = setTimeout(() => { state.q = e.target.value.trim().toLowerCase(); render(); }, 160);
});

function plural(n) {
  const a = n % 10, b = n % 100;
  if (a === 1 && b !== 11) return 'слово';
  if (a >= 2 && a <= 4 && (b < 10 || b >= 20)) return 'слова';
  return 'слов';
}

function render() {
  const list = VOCAB.filter(v => {
    if (state.cat !== 'all' && v.cat !== state.cat) return false;
    if (state.art !== 'all' && v.art !== state.art) return false;
    if (state.q) {
      const hay = `${v.w} ${v.ru} ${v.art || ''} ${v.ex ? v.ex.join(' ') : ''}`.toLowerCase();
      if (!hay.includes(state.q)) return false;
    }
    return true;
  });

  counter.textContent = `${list.length} ${plural(list.length)}`;
  emptyEl.hidden = list.length > 0;

  grid.innerHTML = list.map((v, i) => {
    const wide = v.cat === 'phrase' || v.w.length > 13;
    return `
    <div class="card ${wide ? 'card--wide' : ''}" data-art="${v.art || 'none'}" style="--i:${Math.min(i, 40)}" data-i="${VOCAB.indexOf(v)}">
      <div class="card__in">
        <div class="face">
          <div>
            ${v.art ? `<div class="card__art">${v.art}</div>` : ''}
            <div class="card__w">${v.w}</div>
            <div class="card__ru">${v.ru}</div>
          </div>
          ${v.pl && v.pl !== '' ? `<div class="card__pl">${v.pl}</div>` : '<div></div>'}
          <button class="speak" aria-label="Произнести ${v.w}">${SPK}</button>
        </div>
        <div class="face face--back">
          <div class="card__ex">${v.ex[0]}<i>${v.ex[1]}</i></div>
          <div class="card__flipnote">нажми, чтобы вернуть</div>
          <button class="speak" aria-label="Произнести пример">${SPK}</button>
        </div>
      </div>
    </div>`;
  }).join('');
}

grid.addEventListener('click', e => {
  const card = e.target.closest('.card');
  if (!card) return;
  const item = VOCAB[+card.dataset.i];
  const spk = e.target.closest('.speak');
  if (spk) {
    e.stopPropagation();
    TTS.speak(card.classList.contains('flip') ? item.ex[0] : sayable(item), spk);
    return;
  }
  card.classList.toggle('flip');
});

render();

/* ================= ДИАЛОГ ================= */
const DIALOG = [
  ['them', 'Кельнер', 'Haben Sie schon gewählt?', 'Вы уже выбрали?'],
  ['me', 'Вы', 'Die Speisekarte, bitte.', 'Меню, пожалуйста.'],
  ['them', 'Кельнер', 'Was möchten Sie trinken?', 'Что будете пить?'],
  ['me', 'Вы', 'Ein Bier, bitte. Groß.', 'Пиво, пожалуйста. Большое.'],
  ['them', 'Кельнер', 'Und zu essen?', 'А поесть?'],
  ['me', 'Вы', 'Ich hätte gern das Schnitzel.', 'Я бы хотел шницель.'],
  ['them', 'Кельнер', 'Hat es geschmeckt?', 'Вам понравилось?'],
  ['me', 'Вы', 'Sehr gut, danke. Zahlen, bitte.', 'Очень вкусно, спасибо. Счёт, пожалуйста.']
];

document.getElementById('dialog-list').innerHTML = DIALOG.map(([who, name, de, ru], i) => `
  <div class="line line--${who}" style="--i:${i}" data-say="${de}">
    <div class="line__who">${name}</div>
    <div class="line__de">${de}</div>
    <div class="line__ru">${ru}</div>
    <button class="speak" aria-label="Произнести">${SPK}</button>
  </div>`).join('');

document.getElementById('dialog-list').addEventListener('click', e => {
  const line = e.target.closest('.line');
  if (!line) return;
  TTS.speak(line.dataset.say, line.querySelector('.speak'));
});

/* ================= ЛОВУШКИ ================= */
document.getElementById('traps').innerHTML = TRAPS.map((t, i) => `
  <div class="trap reveal" style="--i:${i}">
    <div class="trap__de">${t.de}</div>
    <div class="trap__row">
      <span class="pill pill--no">${t.wrong}</span>
      <span class="pill pill--yes">${t.right}</span>
    </div>
    <p>${t.text}</p>
    <button class="speak" data-say="${t.de}" aria-label="Произнести">${SPK}</button>
  </div>`).join('');

/* ================= ОБЩИЙ ОБРАБОТЧИК КНОПОК ОЗВУЧКИ ================= */
document.addEventListener('click', e => {
  const b = e.target.closest('.speak[data-say]');
  if (!b) return;
  e.stopPropagation();
  TTS.speak(b.dataset.say, b);
});

/* ================= КВИЗ ================= */
let qi = 0, score = 0, locked = false;
const qEls = {
  q: document.getElementById('quizQ'),
  opts: document.getElementById('quizOpts'),
  num: document.getElementById('quizNum'),
  bar: document.getElementById('quizBar'),
  hint: document.getElementById('quizHint'),
  box: document.getElementById('quiz'),
  res: document.getElementById('result')
};

function drawQ() {
  const item = QUIZ[qi];
  locked = false;
  qEls.num.textContent = `${qi + 1} / ${QUIZ.length}`;
  qEls.bar.style.width = ((qi) / QUIZ.length * 100) + '%';
  qEls.q.textContent = item.q;
  qEls.hint.classList.remove('show');
  qEls.hint.textContent = item.hint;
  qEls.opts.innerHTML = item.opts.map((o, i) => `<button data-i="${i}">${o}</button>`).join('');
}

qEls.opts.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b || locked) return;
  locked = true;
  const item = QUIZ[qi];
  const chosen = +b.dataset.i;
  const right = chosen === item.a;
  if (right) { score++; b.classList.add('ok'); }
  else {
    b.classList.add('no');
    qEls.opts.children[item.a].classList.add('ok');
  }
  if (/^(der|die|das)$/.test(item.opts[item.a]) && item.q.includes('___')) {
    TTS.speak(item.q.replace('___', item.opts[item.a]));
  }
  qEls.hint.classList.add('show');

  setTimeout(() => {
    qi++;
    if (qi < QUIZ.length) drawQ();
    else finish();
  }, right ? 1100 : 2000);
});

function finish() {
  qEls.bar.style.width = '100%';
  qEls.box.hidden = true;
  qEls.res.hidden = false;
  document.getElementById('scoreN').textContent = score;
  const txt =
    score === QUIZ.length ? 'Идеально. Идите в пекарню, вам там больше нечего бояться.' :
    score >= 8 ? 'Хорошо. С таким результатом уже можно заказывать вслух.' :
    score >= 5 ? 'Нормально. Пролистайте словарь ещё раз — артикли добьют вас позже.' :
    'Пока хреново. Но я тоже начинал с показывания пальцем в витрину.';
  document.getElementById('scoreTxt').textContent = txt;
}

document.getElementById('again').onclick = () => {
  qi = 0; score = 0;
  qEls.res.hidden = true;
  qEls.box.hidden = false;
  drawQ();
};
drawQ();

/* ================= REVEAL ================= */
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ================= СЧЁТЧИКИ ================= */
const cio = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, to = +el.dataset.count;
    let n = 0;
    const step = Math.max(1, Math.round(to / 28));
    const t = setInterval(() => {
      n += step;
      if (n >= to) { n = to; clearInterval(t); }
      el.textContent = n;
    }, 26);
    cio.unobserve(el);
  });
}, { threshold: .6 });
document.querySelectorAll('[data-count]').forEach(el => cio.observe(el));

/* ================= ПРОГРЕСС + ПАРАЛЛАКС + НАВИГАЦИЯ ================= */
const bar = document.querySelector('#progress i');
const floats = [...document.querySelectorAll('.float')];
const navLinks = [...document.querySelectorAll('.nav a')];
const sections = navLinks.map(a => document.querySelector(a.getAttribute('href')));

let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const y = window.scrollY;
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? (y / h * 100) : 0) + '%';

    if (y < innerHeight * 1.4) {
      floats.forEach(f => { f.style.translate = `0 ${y * +f.dataset.par * -1}px`; });
    }

    let active = -1;
    sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * 0.4) active = i; });
    navLinks.forEach((a, i) => a.classList.toggle('on', i === active));

    ticking = false;
  });
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();
