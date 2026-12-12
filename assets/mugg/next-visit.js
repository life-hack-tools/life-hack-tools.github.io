(() => {
  const video = document.querySelector('#intro-video video');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!video || motion.matches || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio < 0.5) return;
    observer.disconnect();
    if (!motion.matches && !video.ended && video.currentTime === 0) {
      video.play().catch(() => {
        // Native controls remain available when the browser blocks autoplay.
      });
    }
  }, { threshold: 0.5 });
  observer.observe(video);
})();
