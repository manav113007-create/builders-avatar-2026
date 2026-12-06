/* CODE MAP (js/main.js)
   1 SPLASH  2 HELPERS  3 BUILD SECTIONS  4 NAVBAR  5 TRACKS  6 COUNTDOWN  7 PAGE SWITCHING
   8 REGISTER PAGE  9 MOTION (reveal, count-up, spotlight, magnet, hero)  10 CHAIN OF EVENTS
*/

/* ===== 1. SPLASH =====
   Short, real intro: it waits for the hero art and a minimum beat, then lifts away.
   Shown once per browser session; skipped on the register page and for reduced motion. */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer:fine)').matches;
const goQ = [];
function onGo(f) { document.body.classList.contains('go') ? f() : goQ.push(f); }
(function splash() {
  const L = document.getElementById('loader'); let done = false;
  const go = () => { document.body.classList.add('go'); setTimeout(() => goQ.splice(0).forEach(f => f()), 500); };
  const finish = () => {
    if (done) return; done = true;
    if (L) { L.classList.add('out'); setTimeout(() => L.remove(), 1300); }
    try { sessionStorage.setItem('bc_splash', '1'); } catch (e) {}
    go();
  };
  let seen = false; try { seen = !!sessionStorage.getItem('bc_splash'); } catch (e) {}
  if (!L) return go();
  if (seen || calm || location.hash === '#register') { L.remove(); done = true; return go(); }
  const img = new Image(), loaded = new Promise(r => { img.onload = img.onerror = r; img.src = 'assets/art.jpg'; });
  const beat = new Promise(r => setTimeout(r, 2000));
  Promise.all([beat, loaded]).then(finish);
  setTimeout(finish, 4500); /* safety net */
  document.getElementById('lskip').addEventListener('click', finish);
})();

/* ===== 2. HELPERS ===== */
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const store = {
  get: (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
const ready = /^https?:\/\//.test(CONFIG.loophouseUrl);
const raf = (fn) => { let q = false; return (...a) => { if (q) return; q = true; requestAnimationFrame(() => { q = false; fn(...a); }); }; };
function sparks(x, y, n = 14) { /* tiny confirmation burst, used only after the person does something */
  if (calm) return; const box = $('#sparks');
  for (let i = 0; i < n; i++) {
    const s = document.createElement('i'), a = Math.random() * 6.283, d = 36 + Math.random() * 64;
    s.className = 'sp'; s.style.cssText = `left:${x}px;top:${y}px;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d}px;${i % 3 ? '' : 'background:var(--blue)'}`;
    box.appendChild(s); setTimeout(() => s.remove(), 950);
  }
}
function splitWords(h) { /* heading words rise into place */
  const t = h.textContent.trim(); h.setAttribute('aria-label', t);
  h.innerHTML = t.split(/\s+/).map((w, i) => `<span class="w" aria-hidden="true"><span style="--i:${i}">${w}</span></span>`).join(' ');
}
function accordion(root, single) { /* smooth open/close for <details> */
  root.querySelectorAll('details').forEach(d => {
    const s = d.querySelector('summary'), a = d.querySelector('.ans');
    const close = (el) => {
      const an = el.querySelector('.ans'); if (!el.open) return;
      if (calm) { el.open = false; return; }
      const h = an.offsetHeight, k = an.animate({ height: [h + 'px', '0px'], opacity: [1, 0] }, { duration: 260, easing: 'ease' });
      k.onfinish = () => { el.open = false; };
    };
    s.addEventListener('click', e => {
      e.preventDefault();
      if (d.open) return close(d);
      if (single) root.querySelectorAll('details[open]').forEach(o => o !== d && close(o));
      d.open = true;
      if (!calm) { const h = a.offsetHeight; a.animate({ height: ['0px', h + 'px'], opacity: [0, 1] }, { duration: 320, easing: 'cubic-bezier(.22,.8,.24,1)' }); }
    });
  });
}
const faqHTML = (arr, cls = '') => arr.map((f, i) => `<details class="${cls}" style="--i:${i % 4}"><summary>${f[0]}</summary><div class="ans"><p>${f[1]}</p></div></details>`).join('');

/* ===== 3. BUILD SECTIONS ===== */
$$('[data-cfg]').forEach(e => e.textContent = CONFIG[e.dataset.cfg]);
$$('[data-sec]').forEach(e => { const s = CONFIG.sections[e.dataset.sec]; e.children[0].textContent = s[0]; e.children[1].textContent = s[1]; e.children[2].textContent = s[2]; splitWords(e.children[1]); });
$('#heroWords').innerHTML = (CONFIG.heroWords || ['Ideas', 'Code', 'Impact']).map(w => `<span>${w}</span>`).join('<em>/</em>');
$('#badges').innerHTML = CONFIG.heroBadges.map(b => `<li>${b}</li>`).join('');
$('#stats').innerHTML = CONFIG.stats.map(s => `<div class="hs"><svg aria-hidden="true"><use href="#${s[0]}"/></svg><div><b data-n="${s[1]}">${s[1]}</b><span>${s[2]}</span></div></div>`).join('');
$('#topics').innerHTML = CONFIG.ticker.map(t => `<span>${t.toLowerCase().replace(/\b\w/g, c => c.toUpperCase())}</span>`).join('');
$('#aboutText').innerHTML = CONFIG.aboutText.map(p => `<p>${p}</p>`).join('');
$('#flow').innerHTML = CONFIG.flow.map((f, i) => `<div class="fc spot rv" style="--i:${i}"><b>${f[0]}</b><div><h3>${f[1]}</h3><p>${f[2]}</p></div></div>`).join('');
$('#whyGrid').innerHTML = CONFIG.why.map((w, i) => `<div class="wy spot rv" style="--i:${i}"><span class="n">0${i + 1}</span><h3>${w[0]}</h3><p>${w[1]}</p></div>`).join('');
$('#tlList').innerHTML = CONFIG.timeline.map((t, i) => `<li class="rv" style="--i:${i % 2}"><div class="tc spot"><h3>${t[0]}</h3><small>${t[1]}</small><p>${t[2]}</p></div></li>`).join('');
const cmax = Math.max(...CONFIG.criteria.map(c => c[1]));
$('#crit').innerHTML = CONFIG.criteria.map((c, i) => `<div class="cr"><label><span>${c[0]}</span><b>${c[1]}%</b></label><div class="bar2"><i style="--i:${i}" data-w="${(c[1] / cmax * 100).toFixed(1)}"></i></div></div>`).join('');
$('#podium').innerHTML = CONFIG.podium.map((p, i) => `<div class="pod spot rv" style="--i:${i}"><b>${p[0]}</b><h3>${p[1]}</h3><p>${p[2]}</p></div>`).join('');
$('#perks').innerHTML = CONFIG.perks.map((p, i) => `<div class="pk spot rv" style="--i:${i}"><h3>${p[0]}</h3><p>${p[1]}</p></div>`).join('');
$('#resGrid').innerHTML = CONFIG.resources.map(r => `<div class="row spot rv"><b>${r[0]}</b> <span>${r[1]}</span></div>`).join('');
$('#faqList').innerHTML = faqHTML(CONFIG.faq, 'rv'); accordion($('#faqList'), true);
['#mailLink', '#mailLink2', '#mailLink3'].forEach(s => { const a = $(s); a.href = 'mailto:' + CONFIG.email; a.textContent = CONFIG.email; });
const soc = CONFIG.socials.map(s => `<a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a>`).join('');
$('#soc').innerHTML = soc; $('#soc2').innerHTML = soc;

/* ===== 4. NAVBAR ===== */
const NAV = [['Home', 'home'], ['About', 'about'], ['Tracks', 'tracks'], ['Timeline', 'timeline'], ['Prizes', 'prizes'], ['Resources', 'resources'], ['FAQ', 'faq']];
const FOOT = [['Home', 'home'], ['About', 'about'], ['Tracks', 'tracks'], ['Timeline', 'timeline'], ['Judging', 'judging'], ['Prizes', 'prizes'], ['Resources', 'resources'], ['FAQ', 'faq'], ['Register', 'register']];
const nav = $('#nav'), pill = document.createElement('span'); pill.className = 'pill';
nav.innerHTML = NAV.map((n, i) => `<a href="#${n[1]}" style="--i:${i}">${n[0]}</a>`).join(''); nav.insertAdjacentHTML('beforeend', `<a class="mreg" href="#register" style="--i:${NAV.length}">Register now</a>`); nav.appendChild(pill);
$('#fLinks').innerHTML = FOOT.map(n => `<a href="#${n[1]}">${n[0]}</a>`).join('');
let activeLink = null;
function movePill(a) {
  if (!a || innerWidth <= 1180) { pill.classList.remove('show'); return; }
  if (!pill.classList.contains('show')) { pill.style.transition = 'none'; }
  pill.style.width = a.offsetWidth + 'px'; pill.style.transform = `translateX(${a.offsetLeft}px)`;
  if (pill.style.transition === 'none') { pill.offsetWidth; pill.style.transition = ''; }
  pill.classList.add('show');
}
function setActive(id) {
  activeLink = null;
  $$('#nav a').forEach(a => { const on = a.getAttribute('href') === '#' + id; a.classList.toggle('on', on); a.toggleAttribute('aria-current', on); if (on) activeLink = a; });
  movePill(activeLink);
}
nav.addEventListener('pointerover', e => { const a = e.target.closest('a'); if (a) movePill(a); });
nav.addEventListener('pointerleave', () => movePill(activeLink));
nav.addEventListener('focusin', e => { const a = e.target.closest('a'); if (a) movePill(a); });
nav.addEventListener('focusout', () => movePill(activeLink));
const burger = $('#burger'), header = $('header');
function menu(open) {
  nav.classList.toggle('open', open); header.classList.toggle('menu', open); document.body.classList.toggle('lock', open);
  burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
burger.addEventListener('click', () => menu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) menu(false); });
const SPY = { judging: 'timeline', past: 'prizes' };
const spyIds = ['about', 'tracks', 'timeline', 'judging', 'prizes', 'resources', 'past', 'faq'];
const onScroll = raf(() => {
  const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  header.classList.toggle('sc', scrollY > 24);
  header.style.setProperty('--p', Math.min(1, scrollY / max));
  $('#prog').style.setProperty('--p', Math.min(1, scrollY / max));
  $('#toTop').classList.toggle('show', scrollY > 700);
  if (!$('#home').hidden) { /* depth gauge + mobile CTA */
    const pr = Math.min(1, scrollY / max), z = $$('[data-zone]').filter(e => e.getBoundingClientRect().top <= innerHeight * .5).pop();
    $('#gm').textContent = Math.round(pr * 950) + ' m'; $('#gz').textContent = z ? z.dataset.zone : 'Surface'; $('#gf').style.setProperty('--p', pr);
    $('#mcta').classList.toggle('show', scrollY > innerHeight * .6);
  }
  if (!$('#home').hidden) {
    let cur = 'home';
    spyIds.forEach(id => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= innerHeight * .38) cur = id; });
    setActive(SPY[cur] || cur);
    if (!calm && scrollY < innerHeight * 1.4) $('#art').style.setProperty('--py', (scrollY * .1) + 'px');
  }
});
addEventListener('scroll', onScroll, { passive: true });
$('#toTop').addEventListener('click', () => scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }));

/* ===== 5. TRACKS ===== */
let cat = 'All';
$('#tabs').innerHTML = '<i class="slider"></i>' + CONFIG.categories.map(c => `<button class="tab" role="tab" aria-selected="${c === cat}" data-c="${c}">${c}</button>`).join('');
function moveSlider() {
  const b = $('#tabs .tab[aria-selected=true]'), s = $('#tabs .slider'); if (!b || !b.offsetWidth) return;
  s.style.width = b.offsetWidth + 'px'; s.style.transform = `translateX(${b.offsetLeft}px)`;
}
function drawTracks() {
  let n = 0;
  $('#trackGrid').innerHTML = CONFIG.tracks.map((t, i) => (cat === 'All' || t[2] === cat) ? `<button class="tcard spot" style="--i:${n++}" data-i="${i}"><span class="top"><b>${t[0]}</b><em>${t[2]}</em></span><h3>${t[1]}</h3><p>${t[3]}</p><span class="go">Explore <svg class="ar"><use href="#arrow"/></svg></span></button>` : '').join('');
}
drawTracks();
$('#tabs').addEventListener('click', e => {
  const b = e.target.closest('.tab'); if (!b || b.dataset.c === cat) return; cat = b.dataset.c;
  $$('#tabs .tab').forEach(t => t.setAttribute('aria-selected', t === b)); moveSlider(); drawTracks();
});
const dlg = $('#trackDlg');
$('#trackGrid').addEventListener('click', e => {
  const c = e.target.closest('.tcard'); if (!c) return; const t = CONFIG.tracks[c.dataset.i];
  $('#dlgBody').innerHTML = `<span class="depth">Track ${t[0]} · ${t[2]}</span><h3>${t[1]}</h3><p>${t[4]}</p><h4>Idea starters</h4><ul>${t[5].map(x => `<li>${x}</li>`).join('')}</ul><div class="glowbox"><button class="btn solid" id="pick" type="button"><span>Choose this track</span><svg class="ar"><use href="#arrow"/></svg></button><button class="btn ghost" id="closeD" type="button"><span>Keep exploring</span></button></div>`;
  $('#pick').onclick = () => { store.set('bc_track', t[1]); dlg.close(); location.hash = 'register'; };
  $('#closeD').onclick = () => dlg.close();
  dlg.showModal();
});
$('#dlgX').addEventListener('click', () => dlg.close());
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

/* ===== 6. COUNTDOWN ===== */
function tick() {
  const d = Date.parse(CONFIG.deadline), box = [$('#cd'), $('#cd2')];
  if (isNaN(d)) { box.forEach(b => b.innerHTML = `<div class="cdn">${CONFIG.noDate}</div>`); return false; }
  let s = Math.max(0, Math.floor((d - Date.now()) / 1000));
  const v = [['Days', Math.floor(s / 86400)], ['Hours', Math.floor(s % 86400 / 3600)], ['Mins', Math.floor(s % 3600 / 60)], ['Secs', s % 60]];
  box.forEach(b => b.innerHTML = v.map(x => `<div class="cdb"><b>${String(x[1]).padStart(2, '0')}</b><span>${x[0]}</span></div>`).join(''));
  return true;
}
if (tick()) setInterval(tick, 1000);

/* ===== 7. PAGE SWITCHING ===== */
function route() {
  const h = location.hash.slice(1) || 'home', reg = h === 'register';
  $('#home').hidden = reg; $('#register').hidden = !reg; $('#gauge').hidden = reg; if (reg) $('#mcta').classList.remove('show');
  header.classList.toggle('sc', scrollY > 24);
  const el = document.getElementById(h);
  if (reg) { window.scrollTo(0, 0); setActive(''); }
  else if (el && h !== 'home') el.scrollIntoView(); else window.scrollTo(0, 0);
  if (reg) { showDone(store.get('bc_done', false)); paintKit(); positionSegs(); }
  else { moveSlider(); onScroll(); }
  reveal();
}
addEventListener('hashchange', route);

/* ===== 8. REGISTER PAGE ===== */
$$('a.lh').forEach(a => { if (ready) a.href = CONFIG.loophouseUrl; else a.classList.add('off'); });
$('#lhNote').hidden = ready; $('#copyBtn').hidden = !ready;
$('#elig').innerHTML = CONFIG.eligibility.map(x => `<li>${x}</li>`).join('');
$('#rules').innerHTML = (CONFIG.ChallengeRules || CONFIG.teamRules || []).map(x => `<li>${x}</li>`).join('');
$('#stepper').innerHTML = CONFIG.regSteps.map(s => `<li><b>${s[0]}</b><span>${s[1]}</span></li>`).join('');
$('#regFaq').innerHTML = faqHTML(CONFIG.faq.slice(3, 6)); accordion($('#regFaq'), true);
$('#nextSteps').innerHTML = CONFIG.nextSteps.map(n => `<li class="rv"><b>${n[0]}</b><span>${n[1]}</span></li>`).join('');
let on = store.get('bc_checks', []);
$('#checks').innerHTML = CONFIG.ready.map((r, i) => `<li tabindex="0" role="checkbox" data-i="${i}" aria-checked="false"><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/></svg></i><div><b>${r[0]}</b><span>${r[1]}</span></div></li>`).join('');
function paintPhase(n, tot, done) {
  const cur = done ? 3 : (n === tot ? 1 : 0);
  $$('#phase li').forEach((li, i) => { li.classList.toggle('done', i < cur); li.classList.toggle('on', i === cur); });
}
function paintChecks(user) {
  $$('#checks li').forEach(li => { const o = on.includes(+li.dataset.i); li.classList.toggle('on', o); li.setAttribute('aria-checked', o); });
  const n = on.length, tot = CONFIG.ready.length, full = n === tot, was = paintChecks.full;
  $('#ringTxt').textContent = n + '/' + tot; $('#ringFg').style.strokeDashoffset = 213.6 * (1 - n / tot);
  const lh = $('.rside .lh'); if (lh) lh.classList.toggle('pulse', full && ready);
  if (user && full && !was) { const r = $('.ring').getBoundingClientRect(); sparks(r.left + r.width / 2, r.top + r.height / 2, 16); }
  paintChecks.full = full; paintPhase(n, tot, store.get('bc_done', false));
}
$$('#checks li').forEach(li => {
  const t = () => { const i = +li.dataset.i; on = on.includes(i) ? on.filter(x => x !== i) : on.concat(i); store.set('bc_checks', on); paintChecks(true); };
  li.addEventListener('click', t); li.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); t(); } });
});
/* optional details: stored on this device only, they just personalise the page */
const TEAM = ['1st', '2nd', '3rd', '4th', 'Other'];
$('#teamSeg').innerHTML = '<i class="slider"></i>' + TEAM.map((t, i) => `<button type="button" role="radio" aria-checked="false" data-v="${t}">${t}</button>`).join('');
$('#trackPick').innerHTML = CONFIG.tracks.map(t => `<button type="button" class="chip" aria-pressed="false" data-t="${t[1]}"><small>${t[0]}</small>${t[1]}</button>`).join('');
const fName = $('#fName'); fName.value = store.get('bc_name', '');
function positionSegs() {
  const s = $('#teamSeg .slider'), b = $('#teamSeg [aria-checked=true]');
  if (!b || !b.offsetWidth) { s.style.opacity = 0; return; }
  s.style.opacity = 1; s.style.width = b.offsetWidth + 'px'; s.style.transform = `translateX(${b.offsetLeft}px)`;
}
function paintKit() {
  const name = store.get('bc_name', ''), college = store.get('bc_college', ''), team = store.get('bc_team', ''), t = store.get('bc_track', '');
  $$('#teamSeg button').forEach(b => b.setAttribute('aria-checked', b.dataset.v === team)); positionSegs();
  $$('#trackPick .chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.t === t));
  $('#kit').innerHTML = [name, college, team && (team === 'Other' ? 'Other' : team + ' year'), t].filter(Boolean).map(x => `<li>${x.replace(/[<>&]/g, '')}</li>`).join('');
  $('#trackNote').textContent = t ? 'Your chosen track: ' + t : 'Tick the checklist as you get ready.';
  $('#thxTrack').textContent = t ? 'Your track: ' + t : '';
  $('#thxName').textContent = name ? 'Welcome aboard, ' + name.replace(/[<>&]/g, '') + '.' : '';
}
fName.addEventListener('input', () => { store.set('bc_name', fName.value.trim()); paintKit(); });
const fCol = $('#fCollege'); fCol.value = store.get('bc_college', ''); fCol.addEventListener('input', () => { store.set('bc_college', fCol.value.trim()); paintKit(); });
$('#copyDet').addEventListener('click', async () => { const s2 = $('#copyDet span'), y = store.get('bc_team', ''); const txt = ['Name: ' + store.get('bc_name', ''), 'College: ' + store.get('bc_college', ''), 'Year: ' + y, 'Track: ' + store.get('bc_track', '')].join('\n'); try { await navigator.clipboard.writeText(txt); s2.textContent = 'Copied!'; } catch (e) { s2.textContent = 'Copy failed'; } setTimeout(() => s2.textContent = 'Copy my details', 1800); });
$('#teamSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; store.set('bc_team', store.get('bc_team', '') === b.dataset.v ? '' : b.dataset.v); paintKit(); });
$('#trackPick').addEventListener('click', e => { const c = e.target.closest('.chip'); if (!c) return; store.set('bc_track', store.get('bc_track', '') === c.dataset.t ? '' : c.dataset.t); paintKit(); });
paintChecks(); paintKit();
$('#copyBtn').addEventListener('click', async () => {
  const s = $('#copyBtn span'); try { await navigator.clipboard.writeText(CONFIG.loophouseUrl); s.textContent = 'Copied!'; } catch (e) { s.textContent = 'Copy failed'; }
  setTimeout(() => s.textContent = 'Copy registration link', 1800);
});
function showDone(d, user) {
  $('#thanks').hidden = !d; $('#regFlow').hidden = d;
  const w = $('#waShare'), c = $('#commBtn');
  w.href = 'https://wa.me/?text=' + encodeURIComponent(CONFIG.shareText + ' ' + location.href.split('#')[0]);
  c.hidden = !/^https?:\/\//.test(CONFIG.communityUrl); c.href = CONFIG.communityUrl;
  paintPhase(on.length, CONFIG.ready.length, d); paintKit();
  if (d) { window.scrollTo(0, 0); if (user) sparks(innerWidth / 2, innerHeight * .42, 22); }
}
$('#doneBtn').addEventListener('click', () => { if (!store.get('bc_name', '')) { fName.focus(); fName.scrollIntoView({ block: 'center', behavior: 'smooth' }); $('#trackNote').textContent = 'Add your name above first, then confirm.'; return; } store.set('bc_done', true); showDone(true, true); reveal(); });
$('#undo').addEventListener('click', e => { e.preventDefault(); store.set('bc_done', false); showDone(false); });

/* ===== 9. MOTION ===== */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; io.unobserve(e.target); const t = e.target;
  if (t.matches('.rv')) { t.style.transitionDelay = ((+t.style.getPropertyValue('--i') || 0) * 80) + 'ms'; setTimeout(() => t.style.transitionDelay = '', 1400); }
  t.classList.add('in');
  if (t.dataset.n) onGo(() => countUp(t));
  if (t.matches('.crit')) t.querySelectorAll('i[data-w]').forEach(i => i.style.width = i.dataset.w + '%');
}), { threshold: .15, rootMargin: '0px 0px -5% 0px' });
function reveal() { $$('.rv,.hs b,.crit').forEach(el => { if (!el.classList.contains('in')) io.observe(el); }); }
function countUp(el) {
  const m = el.dataset.n.match(/^([\d,]+)(.*)$/); if (!m || calm) return;
  const end = +m[1].replace(/,/g, ''), t0 = performance.now();
  (function f(t) { const p = Math.min(1, (t - t0) / 1600), v = Math.round(end * (1 - Math.pow(1 - p, 4))); el.textContent = v.toLocaleString('en-US') + m[2]; if (p < 1) requestAnimationFrame(f); })(t0);
}
$$('.sh').forEach(s => { const o = new IntersectionObserver(es => { if (es[0].isIntersecting) { s.classList.add('seen'); o.disconnect(); } }, { threshold: .3 }); o.observe(s); });
if (fine && !calm) {
  let mb = null;
  document.addEventListener('pointermove', e => {
    const c = e.target.closest && e.target.closest('.spot,.blk,.rcard');
    if (c) { const r = c.getBoundingClientRect(); c.style.setProperty('--sx', e.clientX - r.left + 'px'); c.style.setProperty('--sy', e.clientY - r.top + 'px'); }
    const b = e.target.closest && e.target.closest('.btn:not(.off):not(:disabled)');
    if (mb && mb !== b) { mb.style.removeProperty('--tx'); mb.style.removeProperty('--ty'); }
    mb = b; if (!b) return;
    const r = b.getBoundingClientRect();
    b.style.setProperty('--tx', (e.clientX - r.left - r.width / 2) * .08 + 'px'); b.style.setProperty('--ty', (e.clientY - r.top - r.height / 2) * .16 + 'px');
  });
  const art = $('#art'), hero = $('.hero');
  addEventListener('pointermove', raf(e => { /* gentle depth in the hero art */
    if (scrollY > hero.offsetHeight) return;
    art.style.setProperty('--mx', (e.clientX / innerWidth - .5).toFixed(3)); art.style.setProperty('--my', (e.clientY / innerHeight - .5).toFixed(3));
  }));
}
/* drifting plankton in the hero (soft particles, paused when off screen) */
(function () {
  const cv = $('#plank'); if (!cv || calm) return;
  const cx = cv.getContext('2d'), dpr = Math.min(devicePixelRatio || 1, 2); let W, H, P = [], vis = true;
  const dot = document.createElement('canvas'); dot.width = dot.height = 32; const dc = dot.getContext('2d'), g = dc.createRadialGradient(16, 16, 0, 16, 16, 16);
  g.addColorStop(0, 'rgba(200,250,255,1)'); g.addColorStop(.35, 'rgba(120,225,255,.45)'); g.addColorStop(1, 'rgba(45,226,255,0)'); dc.fillStyle = g; dc.fillRect(0, 0, 32, 32);
  const size = () => { W = cv.offsetWidth; H = cv.offsetHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); P = Array.from({ length: innerWidth < 700 ? 22 : 44 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 3 + Math.random() * 7, v: .08 + Math.random() * .22, p: Math.random() * 6.28, a: .25 + Math.random() * .5 })); };
  size(); addEventListener('resize', raf(size));
  new IntersectionObserver(e => vis = e[0].isIntersecting).observe(cv);
  (function loop() {
    requestAnimationFrame(loop); if (!vis || document.hidden) return;
    cx.clearRect(0, 0, W, H);
    P.forEach(q => { q.y -= q.v; q.p += .011; if (q.y < -12) { q.y = H + 12; q.x = Math.random() * W; } cx.globalAlpha = q.a * (.55 + .45 * Math.sin(q.p * 2)); const s = q.r * 2; cx.drawImage(dot, q.x + Math.sin(q.p) * 14 - q.r, q.y - q.r, s, s); });
  })();
})();
addEventListener('resize', raf(() => { movePill(activeLink); moveSlider(); positionSegs(); if (innerWidth > 1180 && nav.classList.contains('open')) menu(false); }));
document.fonts && document.fonts.ready.then(() => { movePill(activeLink); moveSlider(); positionSegs(); });
route(); onScroll();

/* ===== 10. CHAIN OF EVENTS ===== */
try {
  (function () {
    const chain = $('#chain');
    if (!chain || !window.crypto || !crypto.subtle) return;
    const sha = s => crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(b => Array.from(new Uint8Array(b), x => x.toString(16).padStart(2, '0')).join(''));
    const blocks = chain.querySelectorAll('.blk'); let prev = '0', i = 0;
    function mine() {
      if (i >= blocks.length) return;
      const b = blocks[i];
      sha(prev + b.querySelector('h3').textContent + i).then(h => {
        b.querySelector('.hash').textContent = '0x' + h.slice(0, 40) + '…';
        b.classList.add('mined'); prev = h; i++; setTimeout(mine, 400);
      });
    }
    new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { mine(); o.disconnect(); } }, { threshold: .3 }).observe(chain);
    const inp = $('#minerIn'), btn = $('#minerBtn'), out = $('#minerOut'), stat = $('#minerStat');
    btn.onclick = () => {
      let n = 0; btn.disabled = true; out.classList.remove('ok');
      (function next() {
        sha(inp.value + n).then(h => {
          out.textContent = h;
          if (h.indexOf('00') === 0) { out.classList.add('ok'); stat.textContent = 'Done. It took ' + (n + 1) + ' tries (nonce ' + n + ').'; btn.disabled = false; }
          else if (n++ > 20000) { stat.textContent = 'No luck after 20,000 tries. Press Mine to try again.'; btn.disabled = false; }
          else { stat.textContent = 'Tried ' + n + ' so far...'; next(); }
        });
      })();
    };
  })();
} catch (e) { console.warn('Chain skipped:', e); }

/* ===== 11. LOGO: drop your logo at assets/logo.png and it replaces the blue star mark everywhere ===== */
(function () {
  const im = new Image();
  im.onload = () => $$('.logo svg,.ls-mark').forEach(v => { const i = im.cloneNode(); i.className = 'brandimg'; i.alt = ''; i.width = i.height = +v.getAttribute('width') || 78; v.replaceWith(i); });
  im.src = 'assets/logo.png';
})();
