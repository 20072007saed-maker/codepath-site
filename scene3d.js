/* CodePath: cubes assemble around a chrome star, chains wrap it, tile wipes between pages */
(() => {
'use strict';
const doc = document, body = doc.body, root = doc.documentElement, home = doc.getElementById('v-home');
const opening = doc.getElementById('opening');
if (!window.THREE || !home || matchMedia('(prefers-reduced-motion: reduce)').matches) { opening?.remove(); return; }
const T = THREE, canvas = doc.createElement('canvas');
canvas.id = 'scene3d'; canvas.setAttribute('aria-hidden', 'true');
let R;
try { R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch (e) { opening?.remove(); return; }
body.prepend(canvas); body.classList.add('has3d'); body.dataset.view = 'home';
try { window.startLoop = function () {}; cancelAnimationFrame(raf); raf = 0; } catch (e) {}
doc.getElementById('welcome-screen')?.classList.add('hidden');

const t = (a, e) => `<span class="a">${a}</span><span class="e">${e}</span>`;
const add = (where, cls, html) => { const s = doc.createElement('section'); s.className = 'stage ' + cls; s.innerHTML = html; home[where](s); return s; };
const list = home.querySelector(':scope > .card');
const intro = add('prepend', 'intro', `<div class="scroll-cue">${t('اسحب للأسفل لاكتشاف المسار', 'Scroll to explore')}<span aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6"/></svg></span></div>`);
list?.classList.add('legacy-language-list');
intro.insertAdjacentHTML('afterbegin', `<div class="hero"><p class="hero-credit">${t('تم تصميم الموقع من جهود طلاب هندسة المعلومات والاتصالات', 'Built by students of Information and Communication Engineering')}</p><h1>${t('نعلّمك البرمجة بطريقة تحسّ بيها.', 'We teach code you can feel.')}</h1><div class="hero-btns"><button class="toggle-btn" data-go="path"><b>${t('ابدأ المسار', 'Start the path')}</b><i></i></button><button class="ghost-btn" data-go="play">${t('جرّب المحرر', 'Try the editor')}</button></div><p class="hero-note">${t('C++ وHTML وCSS بأمثلة تشغّلها بنفسك وتشوف النتيجة مباشرة.', 'C++, HTML and CSS with live examples you run yourself.')}</p></div>`);
body.insertAdjacentHTML('afterbegin', '<div class="word" aria-hidden="true">CODEPATH</div>');
const symbols = {
  home:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5V21H3zM9.5 21v-6.5h5V21"/></svg>',
  code:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4.5h18v15H3zM7 9.5l3 2.5-3 2.5M12.5 14.5H17"/></svg>',
  challenge:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4M5 4h13l-2.5 4.5L18 13H5"/></svg>',
  html:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 7 3 12l5 5M16 7l5 5-5 5M13.5 5l-3 14"/></svg>',
  css:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4H7.5A1.5 1.5 0 0 0 6 5.5V10a2 2 0 0 1-2 2 2 2 0 0 1 2 2v4.5A1.5 1.5 0 0 0 7.5 20H9M15 4h1.5A1.5 1.5 0 0 1 18 5.5V10a2 2 0 0 0 2 2 2 2 0 0 0-2 2v4.5a1.5 1.5 0 0 1-1.5 1.5H15"/></svg>',
  youtube:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.5h18v13H3z"/><path class="play-mark" d="M10 9v6l5-3z"/></svg>',
  path:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 19h5v-5h5V9h5V4h3"/></svg>'
};
const chainItems = [
  {go:'home',label:['الرئيسية','Home'],icon:symbols.home},
  {go:'play',label:['كتابة الأكواد','Write code'],icon:symbols.code},
  {go:'chal',label:['التحديات','Challenges'],icon:symbols.challenge},
  {go:'cpp',label:['لغة C++','C++ language'],icon:'<b class="tile-cpp-mark">C<span>++</span></b>'},
  {go:'html',label:['HTML','HTML'],icon:symbols.html},
  {go:'css',label:['CSS','CSS'],icon:symbols.css},
  {go:'youtube',label:['فيديوهات الشرح','Tutorial videos'],icon:symbols.youtube},
  {go:'path',label:['مسار التعلم','Learning path'],icon:symbols.path}
];
const gal = add('append', 'gallery', `<h2>${t('تنقّل وتعلّم', 'Navigate and learn')}</h2><div class="row">${chainItems.map((x,i) => `<button class="tile tile-${x.go}" data-go="${x.go}" aria-label="${x.label[0]} / ${x.label[1]}"><span class="tile-symbol">${x.icon}</span><small>${t(x.label[0],x.label[1])}</small></button>`).join('')}</div>`);
const out = add('append', 'outro', `<h2>${t('يلا نكتب أول برنامج', 'Let’s write your first program')}</h2><button class="pill" data-go="cpp">${t('افتح المحرر', 'Open the editor')}</button>`);
home.addEventListener('click', e => {
  const go = e.target.closest('[data-go]')?.dataset.go; if (!go) return;
  if (go === 'youtube') window.openVideoLibrary();
  else if (go === 'play' || go === 'path' || go === 'home' || go === 'chal') window.navTo(go);
  else window.openLanguageInCompiler(go);
});
let chainReturnY = 0, restoreChainPosition = false;
const chainReturn = doc.createElement('button');
chainReturn.type = 'button'; chainReturn.className = 'chain-return'; chainReturn.hidden = true;
chainReturn.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 5-7 7 7 7M8 12h12"/></svg><span>${t('رجوع للسلسلة','Back to chain')}</span>`;
body.append(chainReturn);
chainReturn.addEventListener('click', () => { restoreChainPosition = true; window.navTo('home'); });
/* page transition: a single panel sweeps up, names the destination, then exits upward */
const wipe = doc.createElement('div'); wipe.id = 'wipe'; wipe.setAttribute('aria-hidden', 'true');
const wipeLabel = doc.createElement('span'); wipe.append(wipeLabel); body.append(wipe);
const pageNames = { home:['الرئيسية','Home'], play:['كتابة الأكواد','Write code'], chal:['التحديات','Challenges'], path:['مسار التعلم','Learning path'] };
wipe.addEventListener('animationend', e => { if (e.animationName === 'wipe-out') wipe.className = ''; });
const nav = window.navTo; let timer;
window.navTo = function (v) {
  if (v !== 'home' && body.dataset.view === 'home') chainReturnY = window.scrollY;
  const swap = () => {
    nav(v); body.dataset.view = v; chainReturn.hidden = v === 'home'; onScroll();
    if (v === 'home' && restoreChainPosition) {
      restoreChainPosition = false;
      requestAnimationFrame(() => { window.scrollTo(0, chainReturnY); onScroll(); });
    }
  };
  if (v === body.dataset.view) return swap();
  if (wipe.className) return;
  const name = pageNames[v];
  wipeLabel.innerHTML = name ? t(name[0], name[1]) : '';
  body.dataset.view = v; wipe.className = 'in'; clearTimeout(timer);
  timer = setTimeout(() => { swap(); wipe.className = 'out'; }, 480);
};

/* 3D */
const scene = new T.Scene(), cam = new T.PerspectiveCamera(40, 1, .1, 100); cam.position.z = 14;
scene.add(new T.AmbientLight(0xffffff, .5));
const cv = doc.createElement('canvas'); cv.width = 1024; cv.height = 512; const g2 = cv.getContext('2d');
const bg = g2.createLinearGradient(0, 0, 0, 512); bg.addColorStop(0, '#f4f5f7'); bg.addColorStop(.55, '#c9ccd2'); bg.addColorStop(1, '#3a3d44');
g2.fillStyle = bg; g2.fillRect(0, 0, 1024, 512);
[['#ffffff',90,60,260,120],['#ffffff',620,40,300,90],['#ffffff',440,210,60,200],['#ffe9e4',820,150,120,170],['#d3101f',300,250,110,80],['#0a0a0c',0,400,1024,112],['#ffffff',700,330,200,26]].forEach(([c,...r]) => { g2.fillStyle = c; g2.fillRect(...r); });
const env = new T.CanvasTexture(cv); env.mapping = T.EquirectangularReflectionMapping;
scene.environment = new T.PMREMGenerator(R).fromEquirectangular(env).texture;
R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.15;
[[0xffffff, 1.6, 4, 6, 8], [0xffd9d2, .7, -8, -2, 4], [0xffffff, .5, 8, -4, -2]].forEach(([c, i, x, y, z]) => { const l = new T.DirectionalLight(c, i); l.position.set(x, y, z); scene.add(l); });
const mat = (color, metalness = .6, roughness = .25, coat = 0) => new T.MeshPhysicalMaterial({ color, metalness, roughness, clearcoat: coat, clearcoatRoughness: .04, envMapIntensity: 1.5 });
const ball = new T.Group(), chrome = mat(0xd6dade, 1, .12), star = new T.Group(); scene.add(ball); ball.add(star);
const sh = new T.Shape(); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, r = i % 2 ? .3 : 2.15; i ? sh.lineTo(Math.sin(a) * r, Math.cos(a) * r) : sh.moveTo(Math.sin(a) * r, Math.cos(a) * r); }
const sg = new T.ExtrudeGeometry(sh, { depth: .32, bevelEnabled: true, bevelThickness: .16, bevelSize: .1, bevelSegments: 4 }); sg.center();
star.add(new T.Mesh(sg, mat(0x16171a, 1, .1, 1)));
const box = new T.BoxGeometry(.6, .6, .6, 5, 5, 5), bp = box.attributes.position, bn = box.attributes.normal, vv = new T.Vector3(), ci = new T.Vector3();
for (let i = 0; i < bp.count; i++) { vv.fromBufferAttribute(bp, i); ci.set(Math.max(-.2, Math.min(.2, vv.x)), Math.max(-.2, Math.min(.2, vv.y)), Math.max(-.2, Math.min(.2, vv.z))); vv.sub(ci).normalize(); bn.setXYZ(i, vv.x, vv.y, vv.z); bp.setXYZ(i, ci.x + vv.x * .1, ci.y + vv.y * .1, ci.z + vv.z * .1); }
const black = mat(0x08080a, .6, .1, 1), red = mat(0xc50d14, .35, .16, 1), white = mat(0xf2f2f0, .1, .2, 1), cubes = [], spots = [];
const rings = 9; for (let r = 0; r < rings; r++) { const lat = (r + .5) / rings * Math.PI - Math.PI / 2, n = Math.max(5, Math.round(15 * Math.cos(lat))); for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2 + (r % 2) * Math.PI / n; spots.push(new T.Vector3(Math.cos(a) * Math.cos(lat), Math.sin(lat), Math.sin(a) * Math.cos(lat)).multiplyScalar(2.9)); } }
const N = spots.length;
const faces = ['C++', '</>', '{ }'].map(txt => { const c = doc.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  x.fillStyle = '#f2f2f0'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#c50d14'; x.fillRect(0, 0, 128, 10); x.fillStyle = '#0a0a0c'; x.font = '900 36px monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, 64, 68);
  return new T.MeshPhysicalMaterial({ map: new T.CanvasTexture(c), metalness: .1, roughness: .18, clearcoat: 1, envMapIntensity: 1.2 }); });
spots.forEach((to, i) => { const m = new T.Mesh(box, black), a = i * 2.4;
  m.userData = { to, i, kind: i % 5, from: new T.Vector3(Math.cos(a) * 9, Math.sin(a * 1.3) * 6, Math.sin(a) * 6 - 2).multiplyScalar(.7 + (i % 7) * .18) };
  ball.add(m); cubes.push(m); });
const link = new T.TorusGeometry(.3, .09, 16, 36), steel = mat(0x2a2c31, 1, .16, .6);
const chains = [[.45, 0], [-.3, -.8]].map(([tilt, y]) => {
  const g = new T.Group(); g.position.set(0, y, 3); g.rotation.z = tilt; scene.add(g);
  for (let i = 0; i < 44; i++) { const m = new T.Mesh(link, steel); m.scale.x = 1.45; m.position.x = (i - 22) * .62; m.rotation.x = i % 2 ? Math.PI / 2 : 0; g.add(m); }
  return g;
});
/* Two interlocked orbital chains assemble around the metal core on entry. */
const orbitTracks = [{ rx:3.65, ry:3.1, tilt:.52 }, { rx:4.05, ry:2.75, tilt:-.67 }].map((spec, track) => {
  const g = new T.Group(); g.userData.tilt = spec.tilt; scene.add(g);
  const count = 52;
  for (let i = 0; i < count; i++) {
    const a = i * Math.PI * 2 / count, m = new T.Mesh(link, steel);
    m.position.set(Math.cos(a) * spec.rx, Math.sin(a) * spec.ry, 0);
    m.rotation.z = a + Math.PI / 2; m.rotation.x = i % 2 ? Math.PI / 2 : .18;
    m.scale.set(1.18, .84, 1); m.userData.index = i; m.userData.track = track; g.add(m);
  }
  g.rotation.set(spec.tilt, track ? .28 : -.2, 0);
  return g;
});

let p = 0, stage = 0, target = innerWidth;
function onScroll() {
  const on = body.dataset.view === 'home', mid = innerHeight * .5;
  p = scrollY / innerHeight;
  stage = !on ? 0 : out.getBoundingClientRect().top < mid ? 3 : gal.getBoundingClientRect().top < mid ? 2 : 0;
  [1, 2, 3].forEach(n => root.classList.toggle('s' + n, stage === n));
  const g = gal.getBoundingClientRect(), k = Math.min(1, Math.max(0, -g.top / (g.height - innerHeight)));
  const r = gal.querySelector('.row'), end = r.lastElementChild;
  if (end) target = innerWidth * .7 - k * (innerWidth * .7 + end.offsetLeft + end.offsetWidth / 2 - innerWidth / 2);
}
function size() { R.setPixelRatio(Math.min(devicePixelRatio, 1.5)); R.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); onScroll(); }
addEventListener('resize', size); let queued; addEventListener('scroll', () => { queued ||= requestAnimationFrame(() => { queued = 0; onScroll(); }); }, { passive: true }); size();
let mx = 0, mxt = 0; addEventListener('pointermove', e => { mxt = e.clientX / innerWidth - .5; });

const row = gal.querySelector('.row'), tiles = [...row.children]; let shown = innerWidth;
const V = new T.Vector3(); let sp = 0, last = 0;
const ease = x => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
let start, openTimer;
const openUp = () => { clearTimeout(openTimer); if (body.classList.contains('opened')) return; body.classList.add('opened'); setTimeout(() => opening?.remove(), 1100); };
openTimer = setTimeout(openUp, 2000);
opening?.addEventListener('click', openUp);
doc.addEventListener('keydown', e => { if (['Enter', ' ', 'Escape'].includes(e.key)) openUp(); });
R.setAnimationLoop(now => {
  if (!body.classList.contains('opened') || body.dataset.view !== 'home' || doc.hidden) return;
  start ??= now - 500; const f = 1 - Math.exp(-Math.min(50, now - last) / 55); last = now; sp += (p - sp) * f; const s = (now - start) / 1000; mx += (mxt - mx) * .06;
  body.classList.toggle('ready', s > 2.2); body.classList.toggle('booted', s > .9);
  const soft = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
  cubes.forEach((m, i) => {
    const k = soft((s - 1.3 - i * .006) / 1.3), u = m.userData;
    V.copy(u.from).applyAxisAngle(cam.up, s * .5 + (1 - k) * 2.2);
    m.position.lerpVectors(V, u.to, k);
    if (k < 1) m.rotation.set((1 - k) * (i + s * 2), (1 - k) * (i + s * 1.4), 0); else m.lookAt(ball.localToWorld(V.set(0, 0, 0)));
    m.getWorldPosition(V);
    const front = k === 1 && V.z > 1.4 && Math.hypot(V.x, V.y - ball.position.y) < 1.7;
    u.size = (u.size ?? 1) + ((front && s > 3 ? 0 : 1) - (u.size ?? 1)) * f;
    m.scale.setScalar(u.size * soft((s - .3 - i * .005) / .5));
    const turn = s > 2.9 + (i % 9) * .08, kd = u.kind;
    m.material = kd === 3 && s > 2.4 ? faces[i % 3] : turn && kd !== 1 ? (kd === 0 ? white : red) : black;
  });
  star.scale.setScalar(soft(s / .8));
  const wide = cam.aspect > 1, fit = wide ? 1 : .6;
  ball.visible = !stage; ball.scale.setScalar(fit); ball.position.y = wide ? .6 : 0;
  ball.rotation.y = Math.sin(s * .4) * .35 + mx * .6;
  star.rotation.set(0, -ball.rotation.y, s * .35);
  const unit = 2 * 14 * Math.tan(Math.PI / 9) / innerHeight; // world units per screen pixel
  shown += (target - shown) * f;
  row.style.transform = `translateX(${shown}px)`;
  const wave = x => Math.sin(x * .35) * .45;
  chains.forEach((c, n) => {
    const g = stage === 2;
    c.visible = n === 0 || stage === 0;
    const run = g ? shown * unit : sp * (n ? -3 : 3) + s * .25;
    c.position.x = (run % 1.24) + (1 - ease((s - 2.1) / 1)) * (n ? -45 : 45);
    c.rotation.z += ((stage ? 0 : n ? -.3 : .45) - c.rotation.z) * f;
    c.position.y += ((g ? 1.2 : stage ? 2.6 : -n * .8) - c.position.y) * f;
    c.position.z += ((g ? 0 : 3) - c.position.z) * f;
    c.children.forEach(m => { m.position.y = stage ? wave(m.position.x + c.position.x - run) : 0; });
  });
  orbitTracks.forEach((c, n) => {
    const assemble = soft((s - .38 - n * .16) / .85), leave = 1 - ease((sp - .26) / .34);
    c.scale.setScalar(stage ? 0 : assemble * leave);
    c.position.set(0, ball.position.y, 0);
    c.rotation.x = c.userData.tilt + Math.sin(s * .58 + n) * .16;
    c.rotation.y = (n ? -.92 : .78) * s + mx * .14;
    c.rotation.z = Math.sin(s * .42 + n * 1.7) * .12;
    c.children.forEach((m, i) => {
      const linkIn = soft((s - .35 - i * .009 - n * .14) / .42);
      m.scale.set(1.18 * linkIn, .84 * linkIn, linkIn);
      m.material = i % 9 === 0 ? red : steel;
    });
  });
  if (stage === 2) tiles.map(el => [el, el.offsetLeft, el.offsetWidth]).forEach(([el, off, w]) => {
    const left = off + shown, x = (left + w / 2 - innerWidth / 2) * unit;
    el.style.top = (innerHeight / 2 - (chains[0].position.y + wave(x - shown * unit)) / unit + 24) + 'px';
    el.classList.toggle('show', left < innerWidth * .85);
  });
  R.render(scene, cam);
});
})();
