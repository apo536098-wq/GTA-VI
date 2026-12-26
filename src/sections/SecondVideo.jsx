import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';
import { attachVideoScrub } from '../utils/scrollVideo';
import { asset } from '../utils/asset';

const SecondVideo = () => {
  const videoRef = useRef(null);

  useGSAP(() => {
    gsap.set('.lucia', { marginTop: '-60vh', opacity: 0 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.lucia',
        start: 'top top',
        end: 'bottom top',
        scrub: 2,
        pin: true,
      },
    });

    tl.to('.lucia', { opacity: 1, duration: 1, ease: 'power1.inOut' });

    return attachVideoScrub(videoRef.current, tl, '<', 3);
  }, []);

  return (
    <section className="lucia">
      <div className="h-dvh">
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          src={asset('/videos/output2.mp4')}
          className="size-full object-cover second-vd"
          style={{
            objectPosition: '15% 0%',
          }}
        />
      </div>
    </section>
  );
};

export default SecondVideo;
