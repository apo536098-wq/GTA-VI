import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { asset } from '../utils/asset';

const TRAILER_CLIPS = [
  {
    id: 'clip-1',
    title: 'Vice City — Opening',
    subtitle: 'Part I',
    src: asset('/videos/output1.mp4'),
  },
  {
    id: 'clip-2',
    title: 'Lucia & Jason',
    subtitle: 'Part II',
    src: asset('/videos/output2.mp4'),
  },
  {
    id: 'clip-3',
    title: 'Leonida Keys',
    subtitle: 'Postcard',
    src: asset('/videos/postcard-vd.mp4'),
  },
  {
    id: 'clip-4',
    title: 'Final Look',
    subtitle: 'Part III',
    src: asset('/videos/output3.mp4'),
  },
];

const TrailerModal = ({ isOpen, onClose, initialClipIndex = 0 }) => {
  const [activeIndex, setActiveIndex] = useState(initialClipIndex);
  const videoRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setActiveIndex(initialClipIndex);
    }
  }, [isOpen, initialClipIndex]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || !videoRef.current) return;
    videoRef.current.currentTime = 0;
    const playPromise = videoRef.current.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  }, [isOpen, activeIndex]);

  if (!isOpen) return null;

  const activeClip = TRAILER_CLIPS[activeIndex] ?? TRAILER_CLIPS[0];

  const handleEnded = () => {
    setActiveIndex((prev) => (prev + 1) % TRAILER_CLIPS.length);
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="GTA VI Trailer Player"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl rounded-2xl border border-white/15 bg-[#121118] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={asset('/images/nav-logo.svg')}
              alt="VI"
              className="h-5 w-auto shrink-0"
            />
            <div className="truncate">
              <p className="text-xs uppercase tracking-[0.2em] text-pink">
                {activeClip.subtitle}
              </p>
              <h2 className="text-base md:text-lg font-round-bold text-white truncate">
                {activeClip.title}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close trailer modal"
            className="size-10 rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition cursor-pointer flex-center shrink-0 text-xl leading-none"
          >
            &times;
          </button>
        </div>

        <div className="relative aspect-video bg-black">
          <video
            key={activeClip.src}
            ref={videoRef}
            src={activeClip.src}
            controls
            autoPlay
            playsInline
            onEnded={handleEnded}
            className="size-full object-contain"
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 p-3 md:p-4 bg-[#0d0c12] border-t border-white/10">
          {TRAILER_CLIPS.map((clip, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={clip.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`text-left px-3 py-2.5 rounded-lg border transition cursor-pointer ${
                  isActive
                    ? 'border-pink/70 bg-pink/15 text-yellow'
                    : 'border-white/10 bg-white/5 text-white/75 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="block text-[11px] uppercase tracking-widest opacity-80">
                  {clip.subtitle}
                </span>
                <span className="block text-sm font-round-bold truncate mt-0.5">
                  {clip.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default TrailerModal;
