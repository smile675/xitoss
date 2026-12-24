/**
 * Runs a decorative animation only while it is on screen: CSS animations inside `root` are
 * paused with the `anim-paused` class (global.css) and SVG SMIL animations with
 * pauseAnimations(). Saves CPU and battery, and keeps the page responsive while it loads.
 * `afterLoad` waits for the page to finish loading (and the browser to be idle) before the
 * first start, for animations in the first screen.
 */
export function playWhenVisible(root: HTMLElement, { afterLoad = false } = {}): void {
  const svgs = [...root.querySelectorAll('svg')];
  const set = (playing: boolean) => {
    root.classList.toggle('anim-paused', !playing);
    for (const svg of svgs) {
      if (playing) svg.unpauseAnimations();
      else svg.pauseAnimations();
    }
  };
  set(false);

  const watch = () => {
    new IntersectionObserver(([entry]) => set(entry.isIntersecting), {
      rootMargin: '100px',
    }).observe(root);
  };
  if (!afterLoad) return watch();
  const idle = () =>
    'requestIdleCallback' in window
      ? requestIdleCallback(watch, { timeout: 2000 })
      : setTimeout(watch, 300);
  if (document.readyState === 'complete') idle();
  else addEventListener('load', idle, { once: true });
}
