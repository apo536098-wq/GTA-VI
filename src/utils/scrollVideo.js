import { ScrollTrigger } from 'gsap/all';

/**
 * Attaches a scroll-scrubbed currentTime tween to a video element safely,
 * handling both already-loaded metadata (cache/HMR/StrictMode) and pending loads.
 * Returns a cleanup function to remove the metadata listener if still pending.
 */
export function attachVideoScrub(video, timeline, position = '<', duration = 3) {
  if (!video || !timeline) return () => {};

  let attached = false;

  const setup = () => {
    if (attached) return;
    if (!Number.isFinite(video.duration) || video.duration <= 0) return;
    attached = true;

    timeline.to(
      video,
      {
        currentTime: video.duration,
        duration,
        ease: 'power1.inOut',
      },
      position
    );

    ScrollTrigger.refresh();
  };

  if (video.readyState >= 1) {
    setup();
    return () => {};
  }

  video.addEventListener('loadedmetadata', setup, { once: true });

  return () => {
    video.removeEventListener('loadedmetadata', setup);
  };
}
