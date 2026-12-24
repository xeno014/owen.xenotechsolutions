/* Preview videos: a Play button that does not cover the captions. Without JavaScript the normal controls stay. */
document.querySelectorAll('video').forEach((v) => {
  const box = document.createElement('div');
  const play = document.createElement('button');
  box.className = 'film';
  play.type = 'button';
  play.className = 'play';
  play.textContent = `Play ${v.dataset.time}`;
  play.setAttribute('aria-label', `Play ${v.getAttribute('aria-label').replace('Animated ', 'the ').split(' with ')[0]}, with music`);
  v.replaceWith(box);
  box.append(v, play);
  v.controls = false;
  play.addEventListener('click', () => { play.remove(); v.controls = true; v.focus(); v.play(); });
});
/* They have music, so only one plays at a time */
document.addEventListener('play', (e) => document.querySelectorAll('video').forEach((v) => v !== e.target && v.pause()), true);
