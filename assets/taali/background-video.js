(() => {
  const video = document.querySelector('.hero-background');
  const button = document.querySelector('.hero-media-controls button');
  const narrow = matchMedia('(max-width: 650px)').matches;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function syncControl() {
    button.textContent = video.ended ? 'もう一度見る'
      : video.paused ? '背景動画を再生' : '背景動画を一時停止';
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

  video.poster = narrow ? '/assets/taali/background-poster.jpg' : video.poster;
  video.src = narrow ? '/assets/taali/background-hero-portrait.mp4'
    : '/assets/taali/background-hero-wide.mp4';
  button.hidden = false;
  if (!reducedMotion.matches) play();
})();
