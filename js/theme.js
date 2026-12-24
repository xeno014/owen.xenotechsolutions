/* Light and dark mode. Loads before the page is drawn, so the wrong mode never flashes.
   A first visit follows the device. After that, the visitor's choice is kept in this browser. */
(() => {
  const root = document.documentElement, device = matchMedia('(prefers-color-scheme: dark)');
  const saved = () => { try { return localStorage.getItem('mode'); } catch { return null; } };
  const show = () => {
    const mode = saved() || root.dataset.pick || (device.matches ? 'dark' : 'light');
    root.dataset.mode = mode;
    document.querySelector('.mode')?.setAttribute('aria-checked', mode === 'dark');
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', mode === 'dark' ? '#0a3025' : '#0b3d2f');
  };
  show();
  addEventListener('DOMContentLoaded', show);
  addEventListener('pageshow', show);
  addEventListener('storage', show);
  device.addEventListener('change', show);
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.mode')) return;
    const mode = root.dataset.mode === 'dark' ? 'light' : 'dark';
    root.dataset.pick = mode;
    try { localStorage.setItem('mode', mode); } catch {}
    show();
  });
})();
