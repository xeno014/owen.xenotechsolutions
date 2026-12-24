/* Patch panels between sections. Cables zigzag down from port to port while the visitor scrolls,
   and pull back out on the way up.
   <div class="zig" data-cables="orange,blue,green" data-from="left"></div>  one color for each cable */
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const NS = 'http://www.w3.org/2000/svg';
  const make = (tag, attrs = {}, parent) => { const e = document.createElementNS(NS, tag); Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v)); if (parent) parent.append(e); return e; };
  const clamp = (n) => Math.min(1, Math.max(0, n));
  const PORT = '<rect x="-22" y="-18" width="44" height="36" rx="4" fill="#0e1f1a" stroke="#6d8179" stroke-width="1.500"/><path d="M-15 -12h30v19h-7v5H-8v-5h-7z" fill="#2b3f38"/><path d="M-10 -12v7M-7 -12v7M-4 -12v7M-1 -12v7M2 -12v7M5 -12v7M8 -12v7M11 -12v7" stroke="#d9b45b" stroke-width="1.400"/>';
  const PLUG = '<rect class="zig-boot" x="-38" y="-9" width="18" height="18" rx="4"/><rect x="-23" y="-10" width="28" height="20" rx="3" fill="#f7faf9" stroke="#8fa39b"/><path d="M-9 -6h11M-9 -2h11M-9 2h11M-9 6h11" stroke="#c79a3a" stroke-width="1.500"/>';

  const panels = [...document.querySelectorAll('.zig')].map((el) => {
    const colors = el.dataset.cables.split(','), n = colors.length, svg = make('svg', { 'aria-hidden': 'true' }, el);
    const tiles = make('g', {}, svg), ports = make('g', {}, svg), wires = make('g', {}, svg);
    const port = () => { const g = make('g', { class: 'zig-port' }, ports), inner = make('g', {}, g); inner.innerHTML = PORT; const led = make('rect', { class: 'zig-led', width: 16, height: 6, rx: 2, y: -28 }, g); return { g, led }; };
    const cables = colors.map((c) => {
      const a = port(), b = port(), g = make('g', { class: 'zig-cable', style: `--cable:var(--${c})` }, wires);
      const paths = ['zig-edge', 'zig-body', 'zig-shine'].map((k) => make('path', { class: k }, g));
      const tail = make('g', {}, g), head = make('g', {}, g); tail.innerHTML = PLUG; head.innerHTML = PLUG;
      return { a, b, g, paths, tail, head, len: 0 };
    });
    const boxes = Array.from({ length: n + 1 }, (_, i) => make('rect', { class: i === 0 ? 'zig-tab-top' : i === n ? 'zig-tab-end' : 'zig-box', rx: 8 }, tiles));
    return { el, svg, cables, boxes, n, next: el.nextElementSibling, now: 0 };
  });
  panels.forEach((p) => p.next && p.next.classList.add('lan-host'));

  function lay(p) {
    const W = p.el.clientWidth, H = p.el.clientHeight, small = W < 700, gut = Math.min(48, Math.max(20, W * 0.04));
    const edge = p.el.classList.contains('zig-open') ? (small ? 30 : 40) : Math.max(gut, (W - 1280) / 2 + gut) + (small ? 34 : 60);
    const X = { left: edge, right: W - edge }, flip = { left: 'right', right: 'left' }, half = 26;
    let side = p.el.dataset.from || 'left';
    p.svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const top = 42, end = H - 30, drop = (end - top - (p.n - 1) * half * 2) / p.n, step = drop + half * 2; /* every cable falls by the same amount */
    p.cables.forEach((c, i) => {
      const s = side === 'left' ? 1 : -1, x1 = X[side], x2 = X[flip[side]];
      const y1 = top + step * i, y2 = y1 + drop, mid = W / 2; /* across, down the middle, across */
      const d = `M${x1 + s * 30} ${y1}L${mid} ${y1}L${mid} ${y2}L${x2 - s * 4} ${y2}`;
      c.paths.forEach((q) => q.setAttribute('d', d));
      c.len = c.paths[0].getTotalLength(); c.s = s;
      c.paths.forEach((q) => { q.style.strokeDasharray = `${c.len} ${c.len + 60}`; });
      c.a.g.setAttribute('transform', `translate(${x1} ${y1})`); c.b.g.setAttribute('transform', `translate(${x2} ${y2})`);
      c.a.led.setAttribute('x', s > 0 ? -19 : 3); c.b.led.setAttribute('x', s > 0 ? 3 : -19);
      c.tail.setAttribute('transform', `translate(${x1} ${y1}) scale(${-s} 1)`);
      const box = p.boxes[i]; box.setAttribute('x', x1 - 34); box.setAttribute('width', 68);
      if (i === 0) { box.setAttribute('y', -12); box.setAttribute('height', top + 40); } else { box.setAttribute('y', y1 - half * 2 - 38); box.setAttribute('height', half * 2 + 66); }
      if (i === p.n - 1) { const last = p.boxes[p.n]; last.setAttribute('x', x2 - 34); last.setAttribute('width', 68); last.setAttribute('y', end - 40); last.setAttribute('height', 84); }
      side = flip[side];
    });
  }
  function show(p) {
    let last = 0;
    p.cables.forEach((c, i) => {
      const k = clamp(p.now * p.n - i), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2, at = c.len * e;
      c.g.style.visibility = k > 0.004 ? 'visible' : 'hidden';
      c.paths.forEach((q) => { q.style.strokeDashoffset = c.len - Math.max(0, at - 24); });
      const h = c.paths[0].getPointAtLength(at), g = c.paths[0].getPointAtLength(Math.max(0, at - 22));
      const turn = at < 24 ? (c.s > 0 ? 0 : 180) : Math.atan2(h.y - g.y, h.x - g.x) * 180 / Math.PI;
      c.head.setAttribute('transform', `translate(${h.x} ${h.y}) rotate(${turn})`);
      const on = k >= 0.995; c.b.g.classList.toggle('on', on); c.a.g.classList.toggle('on', i === 0 ? k > 0.004 : p.now * p.n - i > -0.005 && k >= 0);
      if (i > 0) c.a.g.classList.toggle('on', clamp(p.now * p.n - i + 1) >= 0.995);
      last = k;
    });
    if (p.next) p.next.classList.toggle('linked', last >= 0.995);
  }
  const aim = (p) => {
    if (still.matches) return 1;
    const vh = innerHeight, r = p.el.getBoundingClientRect(), rest = Math.max(0, document.documentElement.scrollHeight - vh - scrollY);
    const end = Math.max(vh * 0.84 - r.height, r.top - rest), start = Math.max(vh * 0.9, end + 200);
    return clamp((start - r.top) / (start - end));
  };
  const trunks = [...document.querySelectorAll('[data-trunk]')];
  const side = () => {
    const vh = innerHeight, rest = Math.max(0, document.documentElement.scrollHeight - vh - scrollY), line = vh * (0.62 + 0.38 * clamp(1 - rest / (vh * 0.5)));
    trunks.forEach((t) => {
      const r = t.getBoundingClientRect(), y = still.matches ? r.height : line - r.top;
      t.querySelector('.trunk i').style.transform = `scaleY(${clamp(y / r.height)})`;
      t.querySelectorAll(t.dataset.trunk).forEach((s) => s.classList.toggle('tapped', s.getBoundingClientRect().top - r.top + 26 < y));
    });
  };
  /* The cable eases toward the scroll position, so quick scrolling still looks smooth */
  let frame = 0;
  const run = () => {
    frame = 0; let more = false;
    panels.forEach((p) => { const to = aim(p), d = to - p.now; if (Math.abs(d) < 0.0008) { if (d) { p.now = to; show(p); } return; } p.now += still.matches ? d : d * 0.17; show(p); more = true; });
    side(); if (more) ask();
  };
  const ask = () => { if (!frame) frame = requestAnimationFrame(run); };
  const fit = () => { panels.forEach((p) => { lay(p); show(p); }); ask(); };
  document.documentElement.classList.add('lan-on');
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', fit); addEventListener('load', fit);
  new ResizeObserver(ask).observe(document.body);
  document.addEventListener('change', ask);
  fit();
})();
