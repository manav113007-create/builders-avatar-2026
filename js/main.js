/* CODE MAP (js/main.js)
   1 HELPERS   2 BUILD SECTIONS   3 TRACKS (tabs + popup)   4 COUNTDOWN   5 PAGE SWITCHING
   6 REGISTER PAGE   7 ANIMATION (reveal, count-up, bubbles, fish, plankton, depth gauge)
*/
/* ===== 1. HELPERS ===== */
setTimeout(() => { const l = document.getElementById('loader'); if (l) l.classList.add('out'); }, 3000);
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const store = {
  get: (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
const ready = /^https?:\/\//.test(CONFIG.loophouseUrl);
const initials = (n) => n.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();

/* ===== 2. BUILD SECTIONS ===== */
$$('[data-cfg]').forEach(e => e.textContent = CONFIG[e.dataset.cfg]);
$$('[data-sec]').forEach(e => { const s = CONFIG.sections[e.dataset.sec]; e.children[0].textContent = s[0]; e.children[1].textContent = s[1]; e.children[2].textContent = s[2]; });
$('#badges').innerHTML = CONFIG.heroBadges.map(b => `<li>${b}</li>`).join('');
$('#stats').innerHTML = CONFIG.stats.map(s => `<div class="hs"><svg><use href="#${s[0]}"/></svg><div><b data-n="${s[1]}">${s[1]}</b><span>${s[2]}</span></div></div>`).join('');
const tk = CONFIG.ticker.map(t => `<span>${t}</span>`).join(''); $('#tick').innerHTML = tk + tk;
$('#aboutText').innerHTML = CONFIG.aboutText.map(p => `<p>${p}</p>`).join('');
$('#flow').innerHTML = CONFIG.flow.map(f => `<div class="fc rv"><b>${f[0]}</b><div><h3>${f[1]}</h3><p>${f[2]}</p></div></div>`).join('');
$('#whyGrid').innerHTML = CONFIG.why.map(w => `<div class="wy rv"><h3>${w[0]}</h3><p>${w[1]}</p></div>`).join('');
$('#tlList').innerHTML = CONFIG.timeline.map(t => `<li class="rv"><div class="tc"><h3>${t[0]}</h3><small>${t[1]}</small><p>${t[2]}</p></div></li>`).join('');
$('#crit').innerHTML = CONFIG.criteria.map(c => `<div class="cr"><label><span>${c[0]}</span><b>${c[1]}%</b></label><div class="bar2"><i data-w="${c[1] * 3}"></i></div></div>`).join('');
$('#podium').innerHTML = CONFIG.podium.map(p => `<div class="pod rv"><b>${p[0]}</b><h3>${p[1]}</h3><p>${p[2]}</p></div>`).join('');
$('#perks').innerHTML = CONFIG.perks.map(p => `<div class="pk rv"><h3>${p[0]}</h3><p>${p[1]}</p></div>`).join('');
$('#resGrid').innerHTML = CONFIG.resources.map(r => `<div class="row rv"><b>${r[0]}</b> <span>${r[1]}</span></div>`).join('');
$('#faqList').innerHTML = CONFIG.faq.map(f => `<details class="rv"><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('');
const mail = `<a href="mailto:${CONFIG.email}">${CONFIG.email}</a>`;
['#mailLink', '#mailLink2', '#mailLink3'].forEach(s => { const a = $(s); a.href = 'mailto:' + CONFIG.email; a.textContent = CONFIG.email; });
const soc = CONFIG.socials.map(s => `<a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a>`).join('');
$('#soc').innerHTML = soc; $('#soc2').innerHTML = soc;
const NAV = [['Home','home'],['About','about'],['Tracks','tracks'],['Timeline','timeline'],['Judging','judging'],['Prizes','prizes'],['Resources','resources'],['FAQ','faq']];
$('#nav').innerHTML = NAV.map(n => `<a href="#${n[1]}">${n[0]}</a>`).join('');
$('#fLinks').innerHTML = NAV.concat([['Register','register']]).map(n => `<a href="#${n[1]}">${n[0]}</a>`).join('');
$('#burger').addEventListener('click', () => { const o = $('#nav').classList.toggle('open'); $('#burger').setAttribute('aria-expanded', o); });
$('#nav').addEventListener('click', () => $('#nav').classList.remove('open'));

/* ===== 3. TRACKS ===== */
let cat = 'All';
function drawTracks() {
  $('#tabs').innerHTML = CONFIG.categories.map(c => `<button class="tab" role="tab" aria-selected="${c === cat}" data-c="${c}">${c}</button>`).join('');
  $('#trackGrid').innerHTML = CONFIG.tracks.map((t, i) => (cat === 'All' || t[2] === cat) ? `<button class="tcard" data-i="${i}"><b>${t[0]}</b><h3>${t[1]}</h3><p>${t[3]}</p><em>${t[2]}</em></button>` : '').join('');
}
drawTracks();
$('#tabs').addEventListener('click', e => { const b = e.target.closest('.tab'); if (b) { cat = b.dataset.c; drawTracks(); } });
const dlg = $('#trackDlg');
$('#trackGrid').addEventListener('click', e => {
  const c = e.target.closest('.tcard'); if (!c) return; const t = CONFIG.tracks[c.dataset.i];
  $('#dlgBody').innerHTML = `<span class="depth">Track ${t[0]} · ${t[2]}</span><h3>${t[1]}</h3><p>${t[4]}</p><h4>Idea starters</h4><ul>${t[5].map(x => `<li>${x}</li>`).join('')}</ul><div class="glowbox"><button class="btn" id="pick">Choose this track ↗</button><button class="btn ghost" id="closeD">Keep exploring</button></div>`;
  $('#pick').onclick = () => { store.set('bc_track', t[1]); dlg.close(); location.hash = 'register'; };
  $('#closeD').onclick = () => dlg.close();
  dlg.showModal();
});
$('#dlgX').addEventListener('click', () => dlg.close());
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

/* ===== 4. COUNTDOWN ===== */
function tick() {
  const d = Date.parse(CONFIG.deadline), box = [$('#cd'), $('#cd2')];
  if (isNaN(d)) { box.forEach(b => b.innerHTML = `<div class="cdn">${CONFIG.noDate}</div>`); return false; }
  let s = Math.max(0, Math.floor((d - Date.now()) / 1000));
  const v = [['Days', Math.floor(s / 86400)], ['Hours', Math.floor(s % 86400 / 3600)], ['Mins', Math.floor(s % 3600 / 60)], ['Secs', s % 60]];
  box.forEach(b => b.innerHTML = v.map(x => `<div class="cdb"><b>${String(x[1]).padStart(2, '0')}</b><span>${x[0]}</span></div>`).join(''));
  return true;
}
if (tick()) setInterval(tick, 1000);

/* ===== 5. PAGE SWITCHING ===== */
function route() {
  const h = location.hash.slice(1) || 'home', reg = h === 'register';
  $('#home').hidden = reg; $('#register').hidden = !reg;
  $$('nav a').forEach(a => a.classList.toggle('on', !reg && a.getAttribute('href') === '#' + h));
  const el = document.getElementById(h);
  if (!reg && el && h !== 'home') el.scrollIntoView(); else window.scrollTo(0, 0);
  if (reg) { showDone(store.get('bc_done', false)); const t = store.get('bc_track', ''); $('#trackNote').textContent = t ? 'Your chosen track: ' + t : 'Tick the checklist as you get ready.'; $('#thxTrack').textContent = t ? 'Your track: ' + t : ''; }
  reveal();
}
addEventListener('hashchange', route);

/* ===== 6. REGISTER PAGE ===== */
$$('a.lh').forEach(a => { if (ready) a.href = CONFIG.loophouseUrl; else a.classList.add('off'); });
$('#lhNote').hidden = ready; $('#copyBtn').hidden = !ready;
$('#elig').innerHTML = CONFIG.eligibility.map(x => `<li>${x}</li>`).join('');
$('#rules').innerHTML = CONFIG.teamRules.map(x => `<li>${x}</li>`).join('');
$('#stepper').innerHTML = CONFIG.regSteps.map(s => `<li><b>${s[0]}</b><span>${s[1]}</span></li>`).join('');
$('#regFaq').innerHTML = CONFIG.faq.slice(3, 6).map(f => `<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('');
$('#nextSteps').innerHTML = CONFIG.nextSteps.map(n => `<li><b>${n[0]}</b><span>${n[1]}</span></li>`).join('');
let on = store.get('bc_checks', []);
$('#checks').innerHTML = CONFIG.ready.map((r, i) => `<li tabindex="0" role="checkbox" data-i="${i}" aria-checked="false"><i></i><div><b>${r[0]}</b><span>${r[1]}</span></div></li>`).join('');
function paintChecks() {
  $$('#checks li').forEach(li => { const o = on.includes(+li.dataset.i); li.classList.toggle('on', o); li.setAttribute('aria-checked', o); });
  const n = on.length, tot = CONFIG.ready.length;
  $('#ringTxt').textContent = n + '/' + tot; $('#ringFg').style.strokeDashoffset = 213.6 * (1 - n / tot);
}
$$('#checks li').forEach(li => {
  const t = () => { const i = +li.dataset.i; on = on.includes(i) ? on.filter(x => x !== i) : on.concat(i); store.set('bc_checks', on); paintChecks(); };
  li.addEventListener('click', t); li.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); t(); } });
});
paintChecks();
$('#copyBtn').addEventListener('click', async () => {
  const b = $('#copyBtn'); try { await navigator.clipboard.writeText(CONFIG.loophouseUrl); b.textContent = 'Copied!'; } catch (e) { b.textContent = 'Copy failed'; }
  setTimeout(() => b.textContent = 'Copy registration link', 1800);
});
function showDone(d) {
  $('#thanks').hidden = !d; $('#regFlow').hidden = d;
  const w = $('#waShare'), c = $('#commBtn');
  w.href = 'https://wa.me/?text=' + encodeURIComponent(CONFIG.shareText + ' ' + location.href.split('#')[0]);
  c.hidden = !/^https?:\/\//.test(CONFIG.communityUrl); c.href = CONFIG.communityUrl;
  if (d) { burst(innerWidth / 2, innerHeight * .6, 22); window.scrollTo(0, 0); }
}
$('#doneBtn').addEventListener('click', () => { store.set('bc_done', true); showDone(true); });
$('#undo').addEventListener('click', e => { e.preventDefault(); store.set('bc_done', false); showDone(false); });

/* ===== 7. ANIMATION ===== */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, amb = $('#ambient');
function bubble(x, y) {
  const b = document.createElement('i'), s = 6 + Math.random() * 14;
  b.className = 'bub'; b.style.cssText = `left:${x}px;bottom:${y === undefined ? -20 : innerHeight - y}px;width:${s}px;height:${s}px;--t:${4 + Math.random() * 5}s;--dx:${Math.random() * 60 - 30}px`;
  amb.appendChild(b); setTimeout(() => b.remove(), 9500);
}
function burst(x, y, n) { for (let i = 0; i < n; i++) setTimeout(() => bubble(x + Math.random() * 60 - 30, y), i * 55); }
// Scroll reveal + count-up + criteria bars
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; io.unobserve(e.target); e.target.classList.add('in');
  if (e.target.dataset.n) countUp(e.target);
  if (e.target.matches('.crit,.cr')) e.target.querySelectorAll('i[data-w]').forEach(i => i.style.width = (i.dataset.w / 3) + '%');
}), { threshold: .15 });
function reveal() { $$('.rv,.hs b,.crit').forEach(el => { if (!el.classList.contains('in')) io.observe(el); }); }
function countUp(el) {
  const m = el.dataset.n.match(/^([\d,]+)(.*)$/); if (!m || calm) return;
  const end = +m[1].replace(/,/g, ''), t0 = performance.now();
  (function f(t) { const p = Math.min(1, (t - t0) / 1400), v = Math.round(end * (1 - Math.pow(1 - p, 3))); el.textContent = v.toLocaleString('en-US') + m[2]; if (p < 1) requestAnimationFrame(f); })(t0);
}
if (!calm) {
  setInterval(() => bubble(Math.random() * innerWidth), 800);
  document.addEventListener('click', e => burst(e.clientX, e.clientY, 6));
  for (let i = 0; i < 12; i++) {
    const f = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    f.setAttribute('class', 'fish'); f.setAttribute('viewBox', '0 0 22 10');
    f.style.cssText = `top:${15 + Math.random() * 75}%;--s:${14 + Math.random() * 16}px;--t:${24 + Math.random() * 30}s;--dl:-${Math.random() * 40}s`;
    f.innerHTML = '<use href="#fish"/>'; amb.appendChild(f);
  }
  addEventListener('mousemove', e => { const s = $('#art').style; s.setProperty('--mx', e.clientX / innerWidth - .5); s.setProperty('--my', e.clientY / innerHeight - .5); });
  // Plankton: tiny glowing specks drifting up in the hero
  const cv = $('#plank'), cx = cv.getContext('2d'); let P = [];
  const size = () => { cv.width = cv.offsetWidth; cv.height = cv.offsetHeight; P = Array.from({ length: 70 }, () => ({ x: Math.random() * cv.width, y: Math.random() * cv.height, r: 1 + Math.random() * 2, v: .15 + Math.random() * .4, p: Math.random() * 6 })); };
  size(); addEventListener('resize', size);
  (function loop() {
    cx.clearRect(0, 0, cv.width, cv.height);
    if (scrollY < cv.height) P.forEach(q => { q.y -= q.v; q.p += .02; if (q.y < -4) q.y = cv.height + 4; cx.fillStyle = `rgba(190,245,255,${.25 + .35 * Math.sin(q.p) ** 2})`; cx.fillRect(Math.round(q.x + Math.sin(q.p) * 8), Math.round(q.y), q.r * 2, q.r * 2); });
    requestAnimationFrame(loop);
  })();
}
// Depth gauge
const g = $('#gauge'), zones = $$('[data-zone]');
function gauge() {
  const p = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight), mid = scrollY + innerHeight / 2;
  let name = 'Surface'; zones.forEach(z => { if (z.offsetTop <= mid) name = z.dataset.zone; });
  g.firstChild.style.top = (p * 166) + 'px'; g.lastChild.style.top = (p * 166 - 2) + 'px'; g.lastChild.textContent = name + ' · ' + Math.round(p * 1000) + ' m';
  const ids = NAV.map(n => n[1]).filter(i => i !== 'home' && document.getElementById(i)); let cur = 'home';
  if (!$('#home').hidden) { ids.forEach(i => { if (document.getElementById(i).offsetTop - 140 <= scrollY) cur = i; }); $$('nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + cur)); }
}
addEventListener('scroll', gauge, { passive: true });
route(); gauge();
setTimeout(() => $('#loader').classList.add('out'), 1250);


/* Chain of Events */
try {
  (function () {
    var chain = document.getElementById('chain');
    if (!chain) return;

    function sha(s) {
      return crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(function (b) {
        return Array.from(new Uint8Array(b), function (x) { return x.toString(16).padStart(2, '0'); }).join('');
      });
    }

    /* blocks light up one by one, each hash built from the previous */
       var chain = document.getElementById('chain');
    if (!chain || !window.crypto || !crypto.subtle) return;
    function mine() {
      if (i >= blocks.length) return;
      var b = blocks[i];
      sha(prev + b.querySelector('h3').textContent + i).then(function (h) {
        b.querySelector('.hash').textContent = '0x' + h.slice(0, 40) + '…';
        b.classList.add('mined');
        prev = h; i++;
        setTimeout(mine, 400);
      });
    }
    new IntersectionObserver(function (es, o) {
      if (es[0].isIntersecting) { mine(); o.disconnect(); }
    }, { threshold: 0.3 }).observe(chain);

    /* mining demo: find a number so the hash starts with 00 */
    var inp = document.getElementById('minerIn'), btn = document.getElementById('minerBtn'),
        out = document.getElementById('minerOut'), stat = document.getElementById('minerStat');
    btn.onclick = function () {
      var n = 0;
      btn.disabled = true;
      out.classList.remove('ok');
      (function tryNext() {
        sha(inp.value + n).then(function (h) {
          out.textContent = h;
          if (h.indexOf('00') === 0) {
            out.classList.add('ok');
            stat.textContent = 'Done. It took ' + (n + 1) + ' tries (nonce ' + n + ').';
            btn.disabled = false;
          } else if (n++ > 20000) {
            stat.textContent = 'No luck after 20,000 tries. Press Mine to try again.';
            btn.disabled = false;
          } else {
            stat.textContent = 'Tried ' + n + ' so far...';
            tryNext();
          }
        });
      })();
    };
  })();
} catch (e) { console.warn('Chain skipped:', e); }

/* Sonar typing */
try {
  (function () {
    const log = $('#sonarLog'); if (!log) return;
    const msgs = ['Scanning deep waters...', 'Signal detected: Mentors', 'Signal detected: Judges', 'Identifying experts...', 'Contact imminent. Stand by.'];
    let m = 0, c = 0;
    (function type() {
      const t = msgs[m];
      log.textContent = t.slice(0, c++);
      if (c <= t.length) setTimeout(type, 55);
      else setTimeout(() => { c = 0; m = (m + 1) % msgs.length; type(); }, 1600);
    })();
  })();
} catch (e) { console.warn('Sonar skipped:', e); }