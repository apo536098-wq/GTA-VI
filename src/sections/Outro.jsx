import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { asset } from '../utils/asset';

const Outro = ({ onPlayTrailer }) => {
  useGSAP(() => {
    gsap.set('.final-message', {
      marginTop: '-100vh',
      opacity: 0,
      pointerEvents: 'none',
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.final-message',
        start: 'top 30%',
        end: 'top 10%',
        scrub: true,
      },
    });

    tl.to('.final-content', { opacity: 0, duration: 1, ease: 'power1.inOut' });
    tl.to('.final-message', {
      opacity: 1,
      pointerEvents: 'auto',
      duration: 1,
      ease: 'power1.inOut',
    });
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="outro" className="final-message">
      <div className="h-full col-center gap-8 md:gap-10 px-6">
        <img
          src={asset('/images/logo.webp')}
          alt="Grand Theft Auto VI logo"
          className="md:w-72 w-52"
        />

        <div>
          <h3 className="gradient-title">
            Coming <br /> May 26th <br /> 2026
          </h3>
        </div>

        <div className="flex-center gap-10">
          <img
            src={asset('/images/ps-logo.svg')}
            alt="PlayStation 5"
            className="md:w-32 w-20"
          />
          <img
            src={asset('/images/x-logo.svg')}
            alt="Xbox Series X|S"
            className="md:w-52 w-40"
          />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => onPlayTrailer(3)}
            className="rounded-full bg-white text-black font-round-bold px-7 py-3 text-sm md:text-base hover:bg-yellow transition cursor-pointer"
          >
            Watch Trailer Reel
          </button>
          <button
            type="button"
            onClick={handleBackToTop}
            className="rounded-full border border-white/30 text-white px-7 py-3 text-sm md:text-base hover:bg-white/10 transition cursor-pointer"
          >
            Back to Top
          </button>
        </div>
      </div>
    </section>
  );
};

export default Outro;
