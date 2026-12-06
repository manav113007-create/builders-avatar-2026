/* SEA: bubbles, swimming fish and a cursor-following fish crew. One canvas, one loop.
   Edit counts below. Skipped for reduced motion. */
(function () {
  const cv = document.getElementById('sea');
  if (!cv || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cx = cv.getContext('2d'), small = innerWidth < 700, dpr = Math.min(devicePixelRatio || 1, small ? 1.5 : 2);
  const R = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const PAL = [['#2de2ff', '#4d7bff'], ['#ffb23e', '#ff6fb5'], ['#ff6fb5', '#8a5cff'], ['#d6f6ff', '#6fd4ff'], ['#5affd0', '#2de2ff']];
  let W, H, t = 0, lastY = scrollY; const P = { x: 0, y: 0, on: false, idle: 0 };
  const size = () => { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  size(); addEventListener('resize', size);

  /* glowing spores (bioluminescence) */
  const spo = Array.from({ length: small ? 16 : 34 }, () => ({ x: R(0, W), y: R(0, H), r: R(1.2, 3.2), p: R(0, 6.3), v: R(.08, .3), c: Math.random() < .6 ? '45,226,255' : '170,120,255' }));

  /* bubbles */
  const mkB = init => ({ x: R(0, W), y: init ? R(0, H) : H + 20, r: R(2, 7), v: R(.25, .9), p: R(0, 6.3), w: R(.2, .7) });
  const bub = Array.from({ length: small ? 14 : 30 }, () => mkB(true));
  const pop = (x, y, n) => { for (let i = 0; i < n; i++) bub.push({ x: x + R(-8, 8), y: y + R(-8, 8), r: R(1.5, 5), v: R(.6, 1.6), p: R(0, 6), w: .5, tmp: 1 }); };

  /* fish */
  const mkF = o => { const d = Math.random() < .5 ? 1 : -1, z = R(.45, 1), y = R(70, H - 70);
    return Object.assign({ x: R(0, W), y, base: y, vx: d * R(.5, 1.4) * z, dir: d, size: R(9, 17) * z, z, ph: R(0, 6.3), pal: PAL[(Math.random() * PAL.length) | 0], a: .5 + .4 * z, tilt: 0, amp: R(8, 28), fr: R(.006, .014) }, o || {}); };
  const fish = Array.from({ length: small ? 4 : 8 }, () => mkF());
  for (let s = 0; s < (small ? 1 : 2); s++) { /* small schools: followers hold formation behind a leader */
    const L = mkF({ size: 9, z: .7, a: .8 }); fish.push(L);
    for (let i = 1; i < 6; i++) fish.push({ lead: L, ox: -i * 20, oy: R(-16, 16), x: L.x, y: L.y, dir: L.dir, size: 7 + R(0, 2), a: .75, ph: R(0, 6), pal: L.pal, tilt: 0 });
  }
  const pilot = mkF({ x: W / 2, y: H / 2, vx: 0, vy: 0, size: 19, a: 1, pal: PAL[1], z: 1 });
  const crew = [0, 1, 2].map(i => mkF({ x: W / 2, y: H / 2, vx: 0, size: 11 - i * 1.5, a: .95, pal: PAL[i % 2 ? 0 : 3] }));

  function drawFish(f) {
    const s = f.size, w = Math.sin(f.ph) * .4;
    cx.save(); cx.translate(f.x, f.y); cx.rotate(f.tilt); cx.scale(f.dir, 1); cx.globalAlpha = f.a;
    const g = cx.createLinearGradient(0, -s * .5, 0, s * .5); g.addColorStop(0, f.pal[0]); g.addColorStop(1, f.pal[1]); cx.fillStyle = g;
    cx.beginPath(); cx.moveTo(-s * .5, 0); cx.lineTo(-s * 1.1, -s * .4 + w * s * .5); cx.quadraticCurveTo(-s * .85, w * s * .5, -s * 1.1, s * .4 + w * s * .5); cx.closePath(); cx.fill(); /* tail */
    cx.beginPath(); cx.moveTo(.95 * s, 0); cx.bezierCurveTo(.5 * s, -.58 * s, -.3 * s, -.5 * s, -.55 * s, -.05 * s); cx.bezierCurveTo(-.3 * s, .5 * s, .5 * s, .58 * s, .95 * s, 0); cx.fill(); /* body */
    cx.beginPath(); cx.moveTo(.2 * s, -.45 * s); cx.lineTo(-.25 * s, -.8 * s - w * s * .15); cx.lineTo(-.35 * s, -.38 * s); cx.fill(); /* fin */
    cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(.55 * s, -.12 * s, Math.max(1.2, s * .13), 0, 6.3); cx.fill();
    cx.fillStyle = '#021433'; cx.beginPath(); cx.arc(.58 * s, -.12 * s, Math.max(.7, s * .06), 0, 6.3); cx.fill();
    cx.restore();
  }
  function swim(f) {
    if (f.lead) { const l = f.lead; f.x += (l.x + f.ox * l.dir - f.x) * .08; f.y += (l.y + f.oy - f.y) * .08; f.dir = l.dir; f.tilt = l.tilt; f.ph += .22; return; }
    const y0 = f.y; f.x += f.vx; f.ph += .12 + Math.abs(f.vx) * .05;
    if (P.on) { const dx = f.x - P.x, dy = f.y - P.y, d = Math.hypot(dx, dy); if (d < 120 && d > 1) f.base = clamp(f.base + dy / d * 1.6, 40, H - 40); } /* scatter from the cursor */
    f.y = f.base + Math.sin(f.x * f.fr) * f.amp; f.tilt = clamp(Math.atan2((f.y - y0) * f.dir, Math.abs(f.vx) + .01), -.6, .6);
    if ((f.dir > 0 && f.x > W + 90) || (f.dir < 0 && f.x < -90)) { f.x = f.dir > 0 ? -80 : W + 80; f.base = R(70, H - 70); }
  }
  function swimPilot() {
    let tx = P.x, ty = P.y;
    if (!P.on || P.idle > 420) { tx = W / 2 + Math.sin(t * .004) * W * .36; ty = H * .5 + Math.sin(t * .0063) * H * .28; }
    const dx = tx - pilot.x, dy = ty - pilot.y, d = Math.hypot(dx, dy) || 1, sp = Math.min(5.5, d * .06);
    pilot.vx += (dx / d * sp - pilot.vx) * .06; pilot.vy = (pilot.vy || 0) + (dy / d * sp - (pilot.vy || 0)) * .06;
    pilot.x += pilot.vx; pilot.y += pilot.vy; if (Math.abs(pilot.vx) > .3) pilot.dir = pilot.vx > 0 ? 1 : -1;
    pilot.tilt = clamp(Math.atan2(pilot.vy * pilot.dir, Math.abs(pilot.vx) + .6), -.7, .7); pilot.ph += .12 + Math.hypot(pilot.vx, pilot.vy) * .08;
    if (Math.random() < .03) pop(pilot.x + pilot.dir * 18, pilot.y - 4, 1);
    let L = pilot; crew.forEach(f => { const gx = L.x - L.dir * 28, gy = L.y + 6, vx = (gx - f.x) * .07; f.x += vx; f.y += (gy - f.y) * .07; if (Math.abs(vx) > .2) f.dir = vx > 0 ? 1 : -1; f.tilt = clamp(((gy - f.y) * .07) * f.dir * .2, -.5, .5); f.ph += .2; L = f; });
  }

  /* input: mouse follows, touch darts to the tap */
  addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; P.x = e.clientX; P.y = e.clientY; P.on = true; P.idle = 0; }, { passive: true });
  addEventListener('pointerdown', e => { P.x = e.clientX; P.y = e.clientY; P.on = true; P.idle = 0; pop(e.clientX, e.clientY, small ? 5 : 8); }, { passive: true });
  document.addEventListener('mouseleave', () => P.on = false);

  (function loop() {
    requestAnimationFrame(loop); if (document.hidden) return; t++; P.idle++;
    const dy = scrollY - lastY; lastY = scrollY;
    cx.clearRect(0, 0, W, H);
    spo.forEach(o => { o.p += .012; o.y -= o.v + dy * .12; o.x += Math.sin(o.p) * .3; if (o.y < -10) o.y = H + 10; if (o.y > H + 10) o.y = -10; const a = .35 + .35 * Math.sin(o.p * 2);
      cx.fillStyle = 'rgba(' + o.c + ',' + a * .16 + ')'; cx.beginPath(); cx.arc(o.x, o.y, o.r * 4, 0, 6.3); cx.fill(); cx.fillStyle = 'rgba(' + o.c + ',' + a + ')'; cx.beginPath(); cx.arc(o.x, o.y, o.r, 0, 6.3); cx.fill(); });
    for (let i = bub.length - 1; i >= 0; i--) { /* bubbles drift up and slide with the scroll */
      const b = bub[i]; b.y -= b.v + dy * .3; b.p += .03; b.x += Math.sin(b.p) * b.w;
      if (b.y < -20 || b.y > H + 60) { if (b.tmp) { bub.splice(i, 1); continue; } Object.assign(b, mkB(false)); if (dy < 0) b.y = -10; }
      cx.beginPath(); cx.arc(b.x, b.y, b.r, 0, 6.3); cx.fillStyle = 'rgba(120,225,255,.08)'; cx.fill(); cx.strokeStyle = 'rgba(190,243,255,.45)'; cx.lineWidth = 1; cx.stroke();
      cx.beginPath(); cx.arc(b.x - b.r * .35, b.y - b.r * .35, b.r * .25, 0, 6.3); cx.fillStyle = 'rgba(255,255,255,.6)'; cx.fill();
    }
    fish.forEach(swim); fish.forEach(drawFish);
    swimPilot();
    const g = cx.createRadialGradient(pilot.x, pilot.y, 0, pilot.x, pilot.y, 46); g.addColorStop(0, 'rgba(255,200,110,.22)'); g.addColorStop(1, 'rgba(255,200,110,0)'); cx.fillStyle = g; cx.fillRect(pilot.x - 46, pilot.y - 46, 92, 92);
    crew.slice().reverse().forEach(drawFish); drawFish(pilot);
  })();
})();
