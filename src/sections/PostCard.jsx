import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';
import { attachVideoScrub } from '../utils/scrollVideo';
import { asset } from '../utils/asset';

const PostCard = ({ onExplore }) => {
  const videoRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.post-card',
        start: 'top center',
        end: 'bottom center',
        scrub: true,
      },
    });

    return attachVideoScrub(videoRef.current, tl, '<', 3);
  }, []);

  return (
    <section id="leonida-keys" className="post-card">
      <div className="animated-gradient-bg" />

      <div className="post-card-wrapper group hover:rotate-1 hover:scale-[1.02] transition duration-700">
        <img
          src={asset('/images/overlay.webp')}
          alt="Visit Leonida Keys postcard frame"
        />

        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          src={asset('/videos/postcard-vd.mp4')}
        />

        <button
          type="button"
          onClick={onExplore}
          className="group-hover:bg-yellow transition duration-700 hover:scale-105"
        >
          Explore Leonida Keys
        </button>
      </div>
    </section>
  );
};

export default PostCard;
