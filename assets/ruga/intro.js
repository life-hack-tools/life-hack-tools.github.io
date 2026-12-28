(() => {
  const video = document.querySelector('.ruga-intro video');
  if (!video || matchMedia('(prefers-reduced-motion: reduce)').matches ||
      navigator.connection?.saveData || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio < 0.6) return;
    observer.disconnect();
    if (video.paused && !video.currentTime) {
      video.muted = true;
      video.play().catch(() => { /* Native controls remain available. */ });
    }
  }, { threshold: 0.6 });
  observer.observe(video);
})();
