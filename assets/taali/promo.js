(() => {
  const video = document.querySelector('#intro-video video');
  const replay = document.querySelector('#intro-video button');
  video.addEventListener('ended', () => { replay.hidden = false; });
  video.addEventListener('play', () => { replay.hidden = true; });
  replay.addEventListener('click', () => {
    video.focus({ preventScroll: true });
    video.play().catch(() => { replay.hidden = false; });
  });

  // Give the viewer the start of the demo, even if it begins below the fold.
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches || navigator.connection?.saveData || !window.IntersectionObserver) return;
  let started = false;
  const observer = new IntersectionObserver(entries => {
    const visible = entries[entries.length - 1].intersectionRatio;
    if (started) {
      if (visible < 0.5) video.pause();
      return;
    }
    if (visible >= 0.98 && !motion.matches && video.paused) {
      started = true;
      video.play().catch(() => observer.disconnect());
    }
  }, { rootMargin: '-68px 0px 0px', threshold: [0.5, 0.98] });

  // After any pause or manual start, only the viewer can restart playback.
  video.addEventListener('play', () => {
    if (!started) observer.disconnect();
  }, { once: true });
  video.addEventListener('pause', () => observer.disconnect(), { once: true });
  observer.observe(video);
})();
