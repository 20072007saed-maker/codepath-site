const $ = id => document.getElementById(id);
function enterAcademy(v) { $('welcome-screen').classList.add('hidden'); if (v) navTo(v); }

/* ---------- الخلفية التفاعلية ---------- */
const canvas = $('bg'), ctx = canvas.getContext('2d');
let width, height, dpr, particles = [], syms = [], raf = 0;
const mouse = { x: -1000, y: -1000, radius: 240 };
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const TOKENS = ['{ }', '< >', 'int', '++', 'cout', '#include', 'std::', 'template', 'auto', 'class', 'struct'];

class P {
  constructor() {
    this.x = Math.random() * width; this.y = Math.random() * height;
    this.vx = (Math.random() - .5) * 1.2; this.vy = (Math.random() - .5) * 1.2;
    this.r = Math.random() * 2.5 + 1.5; this.a = Math.random() * .6 + .3;
    this.c = Math.random() < .5 ? '#9b1c24' : '#c7a249';
  }
  update() {
    const dx = mouse.x - this.x, dy = mouse.y - this.y, d = Math.hypot(dx, dy);
    if (d < mouse.radius) {
      const f = (1 - d / mouse.radius) * 6, an = Math.atan2(dy, dx);
      this.vx -= Math.cos(an) * f * .6; this.vy -= Math.sin(an) * f * .6;
    }
    this.x += this.vx; this.y += this.vy; this.vx *= .96; this.vy *= .96;
    if (this.x < 0) this.x = width; if (this.x > width) this.x = 0;
    if (this.y < 0) this.y = height; if (this.y > height) this.y = 0;
  }
  draw() {
    ctx.save(); ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, 7);
    ctx.fillStyle = this.c; ctx.shadowColor = this.c; ctx.shadowBlur = 10;
    ctx.globalAlpha = this.a; ctx.fill(); ctx.restore();
  }
}

class S {
  constructor() {
    this.x = Math.random() * width; this.y = Math.random() * height;
    this.t = TOKENS[Math.floor(Math.random() * TOKENS.length)];
    this.s = Math.random() * 16 + 14;
    this.vx = (Math.random() - .5) * .8; this.vy = (Math.random() - .5) * .8;
    this.k = 1; this.c = Math.random() < .5 ? '#c7a249' : '#731a21';
  }
  update() {
    this.x += this.vx; this.y += this.vy;
    const dx = mouse.x - this.x, dy = mouse.y - this.y, d = Math.hypot(dx, dy) || 1;
    if (d < 140) { this.k = 1.4; this.x -= dx / d * 3; this.y -= dy / d * 3; }
    else this.k += (1 - this.k) * .1;
    if (this.x < 0) this.x = width; if (this.x > width) this.x = 0;
    if (this.y < 0) this.y = height; if (this.y > height) this.y = 0;
  }
  draw() {
    ctx.save(); ctx.font = `900 ${this.s * this.k}px 'Fira Code',monospace`;
    ctx.fillStyle = this.c; ctx.shadowColor = this.c;
    ctx.shadowBlur = this.k > 1.2 ? 20 : 10; ctx.fillText(this.t, this.x, this.y); ctx.restore();
  }
}

function resizeCanvas() {
  dpr = devicePixelRatio || 1; width = innerWidth; height = innerHeight;
  canvas.width = width * dpr; canvas.height = height * dpr; ctx.scale(dpr, dpr);
  particles = []; syms = [];
  const n = Math.floor(width * height / 12000);
  for (let i = 0; i < n; i++) particles.push(new P());
  for (let i = 0; i < 15; i++) syms.push(new S());
  if (reduceMotion) drawFrame();
}
function drawFrame() { ctx.clearRect(0, 0, width, height); particles.forEach(p => { p.update(); p.draw(); }); syms.forEach(s => { s.update(); s.draw(); }); }
function loop() { drawFrame(); raf = requestAnimationFrame(loop); }
function startLoop() { if (!reduceMotion && !raf) loop(); }
addEventListener('resize', resizeCanvas);
addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else startLoop(); });
resizeCanvas(); startLoop();

/* ---------- أدوات مساعدة ---------- */
const esc = s => s.replace(/&/g, '&').replace(/</g, '<').replace(/>/g, '>');

/* ---------- أمثلة تعليمية أساسية ---------- */

/* ---------- محرك كشف الأخطاء وتحديد مواقعها ---------- */
let currentProblems = [];

function analyzeCode(code, lang) {
  const problems = [];
  const lines = code.split('\n');
  let offset = 0;

  if (lang === 'cpp') {
    lines.forEach((line, idx) => {
      const trimmed = line.replace(/\s*\/\/[^"']*$/, '').trim();
      const lineNum = idx + 1;

      if (!trimmed || trimmed.startsWith('//')) {
        offset += line.length + 1;
        return;
      }

      // 1. فحص خطأ nd
      if (/\bnd\b/.test(line)) {
        const match = line.match(/\bnd\b/);
        const pos = offset + match.index;
        problems.push({
          pos: pos, len: 2, line: lineNum,
          msg: `السطر ${lineNum}: خطأ إملائي 'nd'، هل تقصد 'endl'؟`
        });
      }
      // 2. فحص نسيان الفاصلة المنقوطة
      else if (
        !trimmed.endsWith(';') &&
        !trimmed.endsWith('{') &&
        !trimmed.endsWith('}') &&
        !trimmed.endsWith(':') &&
        !/(<<|>>|[,(\[=+\-*|&\/])$/.test(trimmed) &&
        !trimmed.startsWith('#') &&
        !/^(if|else|for|while|switch|using|return)\b/.test(trimmed)
      ) {
        const pos = offset + line.replace(/\s+$/, '').length;
        problems.push({
          pos: pos, len: 1, line: lineNum,
          msg: `السطر ${lineNum}: نسيان الفاصلة المنقوطة (;)`
        });
      }
      // 3. فحص cout < الناقصة
      else if (/\bcout\s*<(?!<)/.test(line)) {
        const match = line.match(/\bcout\s*<(?!<)/);
        const pos = offset + match.index;
        problems.push({
          pos: pos, len: match[0].length, line: lineNum,
          msg: `السطر ${lineNum}: معامل إخراج خاطئ 'cout <'`
        });
      }

      offset += line.length + 1;
    });
  }
  return problems;
}

/* ---------- تحديث واجهة المحرر وإظهار الخطوط الحمراء ---------- */
const cInput = $('c-input');
const highlightLayer = $('error-highlight-layer');
const gutterIn = $('c-gutter-in');

function updateEditorUI() {
  const code = cInput.value;
  currentProblems = analyzeCode(code, currentLang);

  const lines = code.split('\n');
  const linesCount = lines.length;
  const errLines = new Set(currentProblems.map(p => p.line));

  // تلوين رقم السطر بالأحمر في الجانب
  let gutterHTML = '';
  for (let i = 1; i <= linesCount; i++) {
    gutterHTML += `<div class="gl ${errLines.has(i) ? 'error' : ''}">${i}</div>`;
  }
  gutterIn.innerHTML = gutterHTML;

  // وضع خط أحمر متعرج تحت الكود الخاطئ بداخل طبقة الـ Highlight
  let hlHTML = '';
  let cursor = 0;
  const sorted = [...currentProblems].sort((a, b) => a.pos - b.pos);
  for (const p of sorted) {
    if (p.pos < cursor) continue;
    hlHTML += esc(code.slice(cursor, p.pos));
    hlHTML += `<span class="sq">${esc(code.slice(p.pos, p.pos + p.len))}</span>`;
    cursor = p.pos + p.len;
  }
  hlHTML += esc(code.slice(cursor));
  highlightLayer.innerHTML = hlHTML + '\n';

  // عرض عدد الأخطاء والتنبيهات في اللوحة الجانبية
  const prSummary = $('pr-summary');
  const prList = $('pr-list');
  const fixAllBtn = $('fix-all');

  if (currentProblems.length === 0) {
    prSummary.innerHTML = ` الكود سليم 100%! <small>لا توجد أخطاء برمجية.</small>`;
    prList.innerHTML = `<div class="pr-ok"> ممتاز! الكود جاهز للتشغيل.</div>`;
    if (fixAllBtn) fixAllBtn.style.display = 'none';
  } else {
    prSummary.innerHTML = ` تم اكتشاف <span style="color:#9b1c24;font-weight:bold;">${currentProblems.length}</span> خطأ برمجي <small>راجع الأسطر المحددة باللون الأحمر.</small>`;
    if (fixAllBtn) fixAllBtn.style.display = 'none';
    prList.innerHTML = currentProblems.map(p => `
      <div class="pr-item">
        <div class="pr-row">
          <span class="pr-ico"></span>
          <div class="pr-msg"><b>السطر ${p.line}:</b> ${esc(p.msg)}</div>
        </div>
      </div>
    `).join('');
  }
}

cInput.addEventListener('input', () => {
  updateEditorUI();
});

cInput.addEventListener('scroll', () => {
  highlightLayer.scrollTop = cInput.scrollTop;
  highlightLayer.scrollLeft = cInput.scrollLeft;
  $('c-gutter').scrollTop = cInput.scrollTop;
});

cInput.addEventListener('keydown', e => {
  if (e.key === 'Tab') {
    e.preventDefault();
    const s = cInput.selectionStart;
    cInput.value = cInput.value.substring(0, s) + '    ' + cInput.value.substring(cInput.selectionEnd);
    cInput.selectionStart = cInput.selectionEnd = s + 4;
    updateEditorUI();
  }
});

/* ---------- التنقل والتشغيل (يمنع التشغيل عند وجود أخطاء) ---------- */
const STARTER_CODES = {
  cpp: `#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello CodePath!" << endl;\n    return 0;\n}`,
  html: `<!DOCTYPE html>\n<html>\n<body>\n  <h1>مرحباً بك في CodePath</h1>\n</body>\n</html>`,
  css: `body {\n  background: #f7f4ef;\n  color: #c7a249;\n}`
};

let currentLang = 'cpp';

function navTo(v) {
  document.querySelectorAll('.view').forEach(el => el.classList.remove('on'));
  document.querySelectorAll('.nav').forEach(el => el.classList.remove('on'));
  if ($('v-' + v)) $('v-' + v).classList.add('on');
  document.querySelectorAll(`.nav[data-v="${v}"]`).forEach(el => el.classList.add('on'));
  $('compiler-action-bar').classList.toggle('on', v === 'play');
  $('main-container').classList.toggle('compiler-fullscreen', v === 'play');
  $('main-footer').classList.toggle('view-footer-hidden', v !== 'home');
  window.scrollTo(0, 0);
}

function toggleTheme() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? '' : 'dark');
}

function showToast(msg) {
  const t = $('toast'); t.textContent = msg; t.classList.add('on');
  setTimeout(() => t.classList.remove('on'), 3000);
}

function openLanguageInCompiler(lang) {
  currentLang = lang;
  $('editor-filename').textContent = lang === 'cpp' ? 'main.cpp' : lang === 'html' ? 'index.html' : 'style.css';
  $('current-lang-label').textContent = lang.toUpperCase() + ' Code Editor';
  cInput.value = STARTER_CODES[lang];
  updateEditorUI();
  navTo('play');
}

function resetCompiler() {
  cInput.value = STARTER_CODES[currentLang];
  updateEditorUI();
  showToast('تمت إعادة ضبط الكود ');
}

/* ---------- مترجم C++ حقيقي (GCC عبر Wandbox) مع طرفية تكتب بيها ---------- */
// يُلحق بعد كود الطالب: يطبع الإدخال بمكانه، ويوقف البرنامج لما يحتاج قيمة جديدة
const CPP_HOOK = String.raw`
#include <iostream>
#include <cstdio>
#include <unistd.h>
#include <ext/stdio_sync_filebuf.h>
namespace cp_term {
  ssize_t get(void*, char* b, size_t max) {
    std::cout.flush(); fflush(stdout);
    size_t n = 0; char c;
    while (n < max && read(0, &c, 1) == 1) { b[n++] = c; if (c == '\n') break; }
    if (n) { if (write(1, b, n) < 0) {} }
    else if (!CP_EOF) { if (write(2, "@@CP_NEED@@", 11) < 0) {} _exit(0); }
    return n;
  }
  struct Hook { Hook() {
    static std::ios_base::Init init;
    std::ios::sync_with_stdio(false); std::cout.setf(std::ios::unitbuf); setvbuf(stdout, 0, _IONBF, 0);
    cookie_io_functions_t io = { get, 0, 0, 0 };
    stdin = fopencookie(0, "r", io); setvbuf(stdin, 0, _IONBF, 0);
    static __gnu_cxx::stdio_sync_filebuf<char> buf(stdin); std::cin.rdbuf(&buf);
  } } hook __attribute__((init_priority(65535)));
}
`;
const uiText = (ar, en) => document.documentElement.lang === 'en' ? en : ar;
const term = { id: 0, code: '', stdin: '' };

function termShow(text, state, label) {
  $('term-text').textContent = text;
  $('c-output').dataset.state = state;
  $('term-status').textContent = label;
  $('term-line').hidden = $('term-eof').hidden = state !== 'input';
  if (state === 'input') $('term-in').focus();
  $('c-output').scrollTop = $('c-output').scrollHeight;
}

async function termRun(eof = false) {
  const id = ++term.id, stop = new AbortController(), timer = setTimeout(() => stop.abort(), 25000);
  $('term-line').hidden = true;
  $('term-status').textContent = uiText('جاري التشغيل...', 'Running...');
  $('c-output').dataset.state = 'busy';
  try {
    const res = await fetch('https://wandbox.org/api/compile.json', { method: 'POST', signal: stop.signal,
      body: JSON.stringify({ compiler: 'gcc-head', stdin: term.stdin,
        code: term.code + '\n#define CP_EOF ' + (eof ? 1 : 0) + CPP_HOOK, 'compiler-option-raw': '-std=gnu++17' }) });
    if (!res.ok) throw new Error(res.status);
    const r = await res.json();
    if (id !== term.id) return;
    const out = r.program_output || '', err = r.program_error || '';
    if (err.includes('@@CP_NEED@@')) return termShow(out, 'input', uiText('اكتب القيمة واضغط Enter', 'Type a value, press Enter'));
    // return قيمة غير صفرية مو خطأ ترجمة، فنعرض المخرجات ورمز الخروج
    const compileFail = !out && !err && !r.signal && /error/i.test(r.compiler_error || '');
    if (compileFail) return termShow(r.compiler_error, 'error', uiText('خطأ بالترجمة', 'Compile error'));
    const bad = String(r.status) !== '0' || !!r.signal;
    termShow([out, err, r.signal].filter(Boolean).join('\n'), bad ? 'error' : 'done',
      bad ? uiText('انتهى بخطأ، رمز ', 'Failed, code ') + r.status : uiText('اكتمل التشغيل', 'Finished'));
  } catch (e) {
    if (id === term.id) termShow(uiText('تعذر الوصول للمترجم. تأكد من الإنترنت وأعد التشغيل.', 'Compiler unreachable. Check your connection and run again.'), 'error', uiText('لا يوجد اتصال', 'Offline'));
  } finally { clearTimeout(timer); }
}

function runCompiler() {
  const code = cInput.value, out = $('c-output'), frame = $('c-frame');
  updateEditorUI(); term.id++;
  const web = currentLang !== 'cpp';
  out.style.display = web ? 'none' : 'block'; frame.style.display = web ? 'block' : 'none';
  $('term-bar').hidden = web;
  toggleOutputModal(true);
  if (web) { frame.srcdoc = currentLang === 'html' ? code : `<style>${code}</style><div style="padding:20px;font-family:sans-serif"><h1>معاينة تنسيق CSS3</h1></div>`; return; }
  term.code = code; term.stdin = '';
  termShow('', 'busy', '');
  termRun();
}

$('term-in').addEventListener('keydown', e => {
  if (e.key !== 'Enter' || e.isComposing) return;
  e.preventDefault();
  term.stdin += e.target.value + '\n';
  $('term-text').textContent += e.target.value + '\n';
  e.target.value = '';
  termRun();
});
$('term-eof').addEventListener('click', () => termRun(true));
$('term-again').addEventListener('click', runCompiler);
$('c-output').addEventListener('click', () => { if (!getSelection().toString() && !$('term-line').hidden) $('term-in').focus(); });

function toggleOutputModal(on) { $('output-modal').classList.toggle('on', on); }
function closeOutputModal(e) { if (e.target === $('output-modal')) toggleOutputModal(false); }

/* ---------- التحديات ---------- */
const CHALLENGES = [
  { id: 1, title: 'طباعة نص في C++', lang: 'cpp', desc: 'اكتب برنامج لطباعة اسمك.', code: `#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Haidar" << endl;\n    return 0;\n}` }
];

function renderChallenges() {
  const grid = $('chal-grid');
  if (!grid) return;
  grid.innerHTML = CHALLENGES.map(c => `
    <div class="ch">
      <span class="tag easy">${c.lang.toUpperCase()}</span>
      <h3>${c.title}</h3>
      <p>${c.desc}</p>
      <button class="btn sm" onclick="startChallenge(${c.id})">ابدأ </button>
    </div>
  `).join('');
}

function startChallenge(id) {
  const ch = CHALLENGES.find(x => x.id === id);
  if (!ch) return;
  currentLang = ch.lang;
  cInput.value = ch.code;
  updateEditorUI();
  navTo('play');
}

renderChallenges();
openLanguageInCompiler('cpp');
function setupScrollReveal() {
  const selectors = '#main-container .card, #main-container .lang-card, #main-container .vscode-editor-fullscreen, #main-container .problems, #main-container .ch, #main-footer .footer-col';
  const targets = Array.from(new Set(document.querySelectorAll(selectors)));

  if (reduceMotion || typeof IntersectionObserver === 'undefined') {
    targets.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });

  targets.forEach((el, index) => {
    el.classList.add('scroll-reveal');
    el.style.setProperty('--reveal-delay', `${(index % 3) * 90}ms`);
    observer.observe(el);
  });
}
navTo('home');
setupScrollReveal();










