const calm = matchMedia('(prefers-reduced-motion: reduce)');
const $ = (q, el = document) => el.querySelector(q);
const $$ = (q, el = document) => [...el.querySelectorAll(q)];

/* 1. Patch board: one cable moves between four events and one result */
const CASES = {
  coin: { color: '--orange', name: 'Xeno PisoNet Manager', steps: ['The coin board counts the coin', 'The time goes to the player', 'The chosen PC unlocks'], link: ['#pisonet', 'Read about PisoNet'] },
  wifi: { color: '--blue', name: 'XenoWiFi Vendo OS', steps: ['The vendo counts the coin', "The guest's phone gets its time", 'The phone goes online at a set speed'], link: ['#wifi', 'Read about XenoWiFi'] },
  down: { color: '--green', name: 'XenoTech IP Monitor', steps: ['Three pings get no answer', 'A card goes to Discord', 'I see it on my phone'], link: ['#homelab', 'Read about my homelab'] },
  form: { color: '--brown', name: 'An automation for you', steps: ['The answers go into your sheet', 'Your team gets a message', 'The customer gets a reply'], link: ['#automation', 'See more examples'] }
};
const board = $('#board'), cable = $('#cable'), jacks = $$('.jack', board), inlet = $('.hole-in', board);
let from = null, frame = 0, moving = false, timers = [];

const spot = (el) => {
  const b = board.getBoundingClientRect(), r = el.getBoundingClientRect();
  return { x: r.left - b.left + r.width / 2, y: r.top - b.top + r.height / 2 };
};
function draw(a) {
  const b = spot(inlet), stacked = innerWidth <= 640, K = 0.74, reach = 22, side = stacked ? 1 : -1;
  const ax = a.x + reach, bx = b.x + side * reach;
  const far = Math.max(ax, bx) + 12;
  const d = stacked ? `M${ax} ${a.y}L${far} ${a.y}L${far} ${b.y}L${bx} ${b.y}` : `M${ax} ${a.y}L${(ax + bx) / 2} ${a.y}L${(ax + bx) / 2} ${b.y}L${bx} ${b.y}`;
  $$('path[class^=c-]', cable).forEach((p) => p.setAttribute('d', d));
  $('.plug-a', cable).setAttribute('transform', `translate(${a.x} ${a.y}) scale(${K})`);
  $('.plug-b', cable).setAttribute('transform', `translate(${b.x} ${b.y}) scale(${side * K} ${K})`);
}
function light(quick) {
  const items = $$('#case-steps li');
  timers.forEach(clearTimeout); timers = [];
  if (quick) { items.forEach((li) => li.classList.add('lit')); return; }
  const pulse = $('.c-pulse', cable), len = pulse.getTotalLength();
  pulse.animate([{ strokeDashoffset: 26, opacity: 1 }, { strokeDashoffset: -len, opacity: 1 }], { duration: 620, easing: 'ease-in-out' });
  items.forEach((li, i) => timers.push(setTimeout(() => li.classList.add('lit'), 560 + i * 380)));
}
function plug(btn, quick) {
  const c = CASES[btn.dataset.case], hole = $('.hole', btn);
  jacks.forEach((j) => j.setAttribute('aria-pressed', j === btn));
  board.style.setProperty('--cable', `var(${c.color})`);
  $('#case-name').textContent = c.name;
  $('#case-steps').replaceChildren(...c.steps.map((s) => Object.assign(document.createElement('li'), { textContent: s })));
  const link = $('#case-link'); link.href = c.link[0]; link.textContent = c.link[1];
  cancelAnimationFrame(frame); timers.forEach(clearTimeout);
  if (quick || calm.matches || !from) { from = spot(hole); draw(from); light(quick || calm.matches); return; }
  const start = { ...from }, t0 = performance.now();
  moving = true;
  const tick = (t) => {
    const to = spot(hole), k = Math.min(1, Math.max(0, (t - t0) / 380)), e = 1 - Math.pow(1 - k, 3), out = Math.sin(Math.PI * k) * 18;
    from = { x: start.x + (to.x - start.x) * e + out, y: start.y + (to.y - start.y) * e };
    draw(from);
    if (k < 1) frame = requestAnimationFrame(tick); else { from = to; moving = false; light(false); }
  };
  frame = requestAnimationFrame(tick);
}
jacks.forEach((j) => j.addEventListener('click', () => plug(j)));
const refit = () => { if (moving) return; from = spot($('.hole', $('.jack[aria-pressed=true]'))); draw(from); };
plug(jacks[0], true);
new ResizeObserver(refit).observe(board);
if (document.fonts) document.fonts.ready.then(refit);

/* Opening: plays on every visit and reload. CSS ends it by itself. A click or key skips it. */
const intro = $('#intro');
if (intro && !calm.matches && document.documentElement.classList.contains('intro-on')) {
  $$('#case-steps li').forEach((li) => li.classList.remove('lit'));
  let done = false;
  const end = () => {
    if (done) return; done = true;
    document.documentElement.classList.remove('intro-on');
    ['pointerdown', 'keydown'].forEach((e) => removeEventListener(e, end));
    if (!moving) light(false);
  };
  intro.addEventListener('animationend', (e) => { if (e.target === intro) end(); });
  ['pointerdown', 'keydown'].forEach((e) => addEventListener(e, end));
  setTimeout(end, 3200);
} else document.documentElement.classList.remove('intro-on');

/* 2. The cables that follow the scroll are in lan.js */

/* 3. PisoNet demo, sample rate only: 5 minutes for each peso */
const left = [84, 0, 45, 20, 0, 132, 60, 15];
let seat = 3;
const clock = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
const pcs = left.map((_, i) => {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'pc'; b.innerHTML = '<span></span><strong></strong>';
  b.addEventListener('click', () => { seat = i; shop(); });
  $('.pcs').append(b); return b;
});
function shop() {
  pcs.forEach((b, i) => {
    b.classList.toggle('live', left[i] > 0); b.setAttribute('aria-pressed', i === seat);
    b.firstChild.textContent = `PC ${i + 1}`; b.lastChild.textContent = left[i] ? clock(left[i]) : 'Free';
  });
  $('#pc-time').textContent = clock(left[seat]); $('#pc-name').textContent = `left on PC ${seat + 1}`;
}
$$('[data-coin]').forEach((b) => b.addEventListener('click', () => { left[seat] = Math.min(599, left[seat] + b.dataset.coin * 5); shop(); }));
shop();

/* 4. XenoWiFi checks: one square for each check */
$$('#checks dd').forEach((dd) => {
  const n = +dd.dataset.n, dots = document.createElement('span'), num = document.createElement('span');
  dots.className = 'dots'; dots.setAttribute('aria-hidden', 'true'); dots.innerHTML = '<i></i>'.repeat(n);
  num.className = 'num'; num.textContent = n; dd.replaceChildren(num, dots);
});

/* 5. Network monitor demo */
const chat = $('#chat');
$$('.devs button').forEach((b) => b.addEventListener('click', () => {
  const up = b.getAttribute('aria-pressed') !== 'true', li = document.createElement('li');
  b.setAttribute('aria-pressed', up); $('.led', b).classList.toggle('on', up);
  $('em', b).textContent = up ? 'Online' : 'Offline';
  li.className = up ? 'up' : ''; li.textContent = up ? `${b.dataset.dev} is back online.` : `${b.dataset.dev} missed 3 pings and is offline.`;
  $('.quiet', chat)?.remove(); chat.prepend(li);
  while (chat.children.length > 3) chat.lastChild.remove();
}));

/* 6. Contact: a starting message for each goal */
const START = {
  hire: 'Hi Owen,\n\nWe have an opening for: \nThe work is: \nLocation or remote: \n\nCan we set a time to talk?',
  partner: 'Hi Owen,\n\nI would like to work with XenoTech Solutions on: \nMy shop or business is: \n\nCan we set a time to talk?',
  automate: 'Hi Owen,\n\nThe task I repeat is: \nI do it this often: \nThe tools I use now are: \n\nCan this be automated?',
  consult: 'Hi Owen,\n\nI would like to book a consultation.\nSoftware, hardware or both: \nThe problem or plan is: \nMy budget is about: \nGood days and times for me: '
};
const SUBJECT = { hire: 'Job opening', partner: 'Partnership with XenoTech', automate: 'A task to automate', consult: 'IT consultation' };
const box = $('#msg'), said = $('#said'), mail = $('#send-email'), fb = $('#open-facebook'), info = window.CONTACT || {};
const goal = () => $('input[name=why]:checked').value;
const sync = () => { if (info.email) mail.href = `mailto:${info.email}?subject=${encodeURIComponent(SUBJECT[goal()])}&body=${encodeURIComponent(box.value)}`; };
const begin = () => { if (!box.value.trim() || Object.values(START).includes(box.value)) box.value = START[goal()]; said.textContent = ''; sync(); };
mail.hidden = !info.email;
if (info.facebook) { fb.hidden = false; fb.href = info.facebook; }
$$('input[name=why]').forEach((r) => r.addEventListener('change', begin));
box.addEventListener('input', sync);
$('#note').addEventListener('submit', (e) => e.preventDefault());
$$('[data-pick]').forEach((a) => a.addEventListener('click', () => { $(`input[value=${a.dataset.pick}]`).checked = true; begin(); }));
$('#copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(box.value); said.textContent = 'Message copied.'; }
  catch { box.focus(); box.select(); said.textContent = 'Copy did not work here. The text is selected, so you can copy it yourself.'; }
});
begin();
