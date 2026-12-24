/* Branch comments: a cable leaves the panel above, reaches a bubble and runs around it as its outline.
   It follows the scroll position, like the cables in lan.js. */
(() => {
  const box = document.getElementById('voices'); if (!box) return;
  const panel = box.previousElementSibling, still = matchMedia('(prefers-reduced-motion: reduce)');
  const NS = 'http://www.w3.org/2000/svg';
  const make = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); Object.entries(attrs || {}).forEach(([k, v]) => e.setAttribute(k, v)); parent.append(e); return e; };
  const PORT = '<rect x="-22" y="-18" width="44" height="36" rx="4" fill="#0e1f1a" stroke="#6d8179" stroke-width="1.500"/><path d="M-15 -12h30v19h-7v5H-8v-5h-7z" fill="#2b3f38"/><path d="M-10 -12v7M-7 -12v7M-4 -12v7M-1 -12v7M2 -12v7M5 -12v7M8 -12v7M11 -12v7" stroke="#d9b45b" stroke-width="1.400"/>';
  const PLUG = '<rect class="v-boot" x="-38" y="-9" width="18" height="18" rx="4"/><rect x="-23" y="-10" width="28" height="20" rx="3" fill="#f7faf9" stroke="#8fa39b"/><path d="M-9 -6h11M-9 -2h11M-9 2h11M-9 6h11" stroke="#c79a3a" stroke-width="1.500"/>';
  const svg = make('svg', { 'aria-hidden': 'true' }, box);
  const fills = make('g', {}, svg), wires = make('g', {}, svg), ports = make('g', {}, svg), plugs = make('g', {}, svg);
  const hub = make('rect', { rx: 8, fill: '#0b3d2f' }, fills);
  const port = () => { const g = make('g', {}, ports); g.innerHTML = PORT; return { g, led: make('rect', { class: 'v-led', width: 16, height: 6, rx: 2, x: -8, y: -28 }, g) }; };
  const items = [...box.querySelectorAll('.bubble')].map((el) => {
    const style = `--cable:var(--${el.dataset.cable})`, g = make('g', { style }, wires);
    const it = { el, now: 0, len: 1, fill: make('path', { class: 'v-fill' }, fills), paths: ['v-edge', 'v-body', 'v-shine'].map((k) => make('path', { class: k }, g)), from: port(), to: port(), tail: make('g', { style }, plugs), head: make('g', { style }, plugs) };
    it.tail.innerHTML = PLUG; it.head.innerHTML = PLUG; return it;
  });
  box.classList.add('wired');

  function lay() {
    const B = box.getBoundingClientRect(), W = B.width, H = B.height, top = panel.getBoundingClientRect().bottom - B.top, small = innerWidth <= 900;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    [['--w1', small ? 9 : 14], ['--w2', small ? 7 : 11], ['--w3', small ? 1.5 : 2.5]].forEach(([k, v]) => svg.style.setProperty(k, `${v}px`));
    const lanes = small ? [44, 32, 20, 8] : [-63, 63, -21, 21].map((n) => W / 2 + n); /* the nearest bubble gets the outside lane, so cables never cross */
    const size = small ? 0.68 : 0.84;
    hub.setAttribute('x', small ? -4 : W / 2 - 92); hub.setAttribute('width', small ? 60 : 184); hub.setAttribute('y', top - 10); hub.setAttribute('height', small ? 20 : 52);
    items.forEach((it, i) => {
      const r = it.el.getBoundingClientRect(), x = r.left - B.left, y = r.top - B.top, w = r.width, h = r.height, R = 18;
      const left = !small && i % 2 === 0, inner = left ? x + w : x, dir = left ? -1 : 1, X = (u) => inner + dir * u, yb = y + h, enter = y + Math.min(h - 40, 74), start = small ? top + 8 : top + 26;
      const tail = `L${X(w - 96)} ${yb}L${X(w - 58)} ${yb + 24}L${X(w - 54)} ${yb}`;
      const around = `L${X(0)} ${yb - R}Q${X(0)} ${yb} ${X(R)} ${yb}${tail}L${X(w - R)} ${yb}Q${X(w)} ${yb} ${X(w)} ${yb - R}L${X(w)} ${y + R}Q${X(w)} ${y} ${X(w - R)} ${y}`;
      const d = `M${lanes[i]} ${start}L${lanes[i]} ${enter}L${X(0)} ${enter}${around}L${X(small ? 34 : 40)} ${y}`;
      it.paths.forEach((p) => p.setAttribute('d', d)); it.len = it.paths[0].getTotalLength();
      it.paths.forEach((p) => { p.style.strokeDasharray = `${it.len} ${it.len + 40}`; });
      it.fill.setAttribute('d', `M${X(0)} ${y}${around}Z`);
      it.from.g.setAttribute('transform', small ? 'scale(0)' : `translate(${lanes[i]} ${top + 18}) scale(.84)`); it.from.led.setAttribute('y', 21);
      it.from.led.setAttribute('visibility', 'hidden');
      it.tail.setAttribute('transform', small ? 'scale(0)' : `translate(${lanes[i]} ${top + 20}) rotate(-90) scale(.84)`);
      it.to.g.setAttribute('transform', `translate(${X(small ? 16 : 20)} ${y}) scale(${size})`);
      it.size = size;
    });
    items.forEach(show);
  }
  function show(it) {
    const k = it.now, at = it.len * (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2), out = k > 0.004;
    it.paths.forEach((p) => { p.style.strokeDashoffset = it.len - Math.max(0, at - 14); p.style.visibility = out ? 'visible' : 'hidden'; });
    const a = it.paths[0].getPointAtLength(at), b = it.paths[0].getPointAtLength(Math.max(0, at - 14));
    it.head.setAttribute('transform', `translate(${a.x} ${a.y}) rotate(${at < 14 ? 90 : Math.atan2(a.y - b.y, a.x - b.x) * 180 / Math.PI}) scale(${it.size})`);
    it.head.style.visibility = it.tail.style.visibility = out ? 'visible' : 'hidden';
    const on = k >= 0.995; [it.el, it.fill, it.to.g].forEach((e) => e.classList.toggle('on', on));
  }
  const aim = (it) => {
    if (still.matches) return 1;
    const y = it.el.getBoundingClientRect().top, vh = innerHeight;
    return Math.min(1, Math.max(0, (vh * 0.98 - y) / (vh * 0.26)));
  };
  let frame = 0;
  const run = () => {
    frame = 0; let more = false;
    items.forEach((it) => { const d = aim(it) - it.now; if (!d) return; it.now += Math.abs(d) < 0.002 || still.matches ? d : d * 0.13; show(it); more = true; });
    if (more) ask();
  };
  const ask = () => { if (!frame) frame = requestAnimationFrame(run); };
  addEventListener('scroll', ask, { passive: true }); addEventListener('load', () => { lay(); ask(); });
  new ResizeObserver(() => { lay(); ask(); }).observe(box); document.fonts?.ready.then(() => { lay(); ask(); });
  lay(); ask();
})();
