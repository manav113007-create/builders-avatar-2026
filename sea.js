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
