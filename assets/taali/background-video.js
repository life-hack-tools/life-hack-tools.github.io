(() => {
  const video = document.querySelector('.hero-background');
  const button = document.querySelector('.hero-media-controls button');
  const narrow = matchMedia('(max-width: 650px)').matches;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  const playLabel = button.textContent;
  const assetPrefix = video.poster.replace(/-poster-wide\.jpg$/, '');

  function syncControl() {
    button.textContent = video.ended ? button.dataset.replay
      : video.paused ? playLabel : button.dataset.pause;
  }

  function play() {
    video.play().catch(syncControl);
  }

  for (const event of ['play', 'pause', 'ended']) {
    video.addEventListener(event, syncControl);
  }
  button.addEventListener('click', () => {
    if (video.paused) play();
    else video.pause();
  });
  reducedMotion.addEventListener('change', ({ matches }) => {
    if (matches) video.pause();
  });

  video.poster = narrow ? `${assetPrefix}-poster.jpg` : video.poster;
  video.src = narrow ? `${assetPrefix}-hero-portrait.mp4`
    : `${assetPrefix}-hero-wide.mp4`;
  button.hidden = false;
  if (!reducedMotion.matches) play();
})();
