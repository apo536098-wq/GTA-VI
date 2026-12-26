import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

import ComingSoon from './ComingSoon';
import { useMaskSettings } from '../../constants';
import { asset } from '../utils/asset';

const Hero = ({ onPlayTrailer }) => {
  const { initialMaskPos, initialMaskSize, maskPos, maskSize } =
    useMaskSettings();

  useGSAP(
    () => {
      gsap.set('.mask-wrapper', {
        maskPosition: initialMaskPos,
        maskSize: initialMaskSize,
      });

      gsap.set('.mask-logo', {
        marginTop: '-100vh',
        opacity: 0,
      });
      gsap.set('.entrance-message', {
        marginTop: '0vh',
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          scrub: 2.5,
          end: '+=200%',
          pin: true,
        },
      });

      tl.to('.fade-out', {
        opacity: 0,
        ease: 'power1.inOut',
      })
        .to('.scale-out', {
          scale: 1,
          ease: 'power1.inOut',
        })
        .to(
          '.mask-wrapper',
          {
            maskPosition: maskPos,
            maskSize,
            ease: 'power1.inOut',
          },
          '<'
        )
        .to('.mask-wrapper', {
          opacity: 0,
        })
        .to(
          '.overlay-logo',
          {
            opacity: 1,
            duration: 0.4,
            ease: 'power1.inOut',
          },
          '<'
        )
        .to('.overlay-logo', {
          opacity: 0,
          duration: 0.4,
          ease: 'power1.inOut',
        })
        .to(
          '.entrance-message',
          {
            duration: 1,
            ease: 'power1.inOut',
            maskImage:
              'radial-gradient(circle at 50% 45%, black 65%, transparent 100%)',
          },
          '<'
        );
    },
    {
      dependencies: [initialMaskPos, initialMaskSize, maskPos, maskSize],
      revertOnUpdate: true,
    }
  );

  return (
    <section id="hero" className="hero-section">
      <div className="size-full mask-wrapper">
        <img
          src={asset('/images/hero-bg.webp')}
          alt="Jason and Lucia in Vice City"
          className="scale-out"
        />
        <img
          src={asset('/images/hero-text.webp')}
          alt="Grand Theft Auto title"
          className="title-logo fade-out"
        />
        <button
          type="button"
          onClick={() => onPlayTrailer(0)}
          aria-label="Watch Trailer 2"
          className="trailer-logo fade-out"
        >
          <img
            src={asset('/images/watch-trailer.png')}
            alt="Watch Trailer 2"
            className="w-full h-auto pointer-events-none"
          />
        </button>

        <button
          type="button"
          onClick={() => onPlayTrailer(0)}
          aria-label="Play GTA VI trailer"
          className="play-img fade-out"
        >
          <img
            src={asset('/images/play.png')}
            alt=""
            className="w-6 md:w-7 ml-1 pointer-events-none"
          />
        </button>
      </div>

      <div className="pointer-events-none">
        <img
          src={asset('/images/big-hero-text.svg')}
          alt=""
          className="size-full object-cover mask-logo"
        />
      </div>

      <div className="fake-logo-wrapper">
        <img
          src={asset('/images/big-hero-text.svg')}
          alt=""
          className="overlay-logo"
        />
      </div>

      <ComingSoon />
    </section>
  );
};
export default Hero;
