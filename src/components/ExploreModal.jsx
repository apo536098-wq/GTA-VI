import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { asset } from '../utils/asset';

const HIGHLIGHTS = [
  {
    id: 'keys',
    label: 'Leonida Keys',
    heading: 'Sun, Saltwater & Shadows',
    description:
      'A tropical archipelago where turquoise channels, laid-back island bars, and fast boats hide some of the most dangerous waters in all of Leonida.',
    image: asset('/images/hero-bg.webp'),
    tag: 'Island Chain',
    cta: 'Watch Keys Reel',
    clipIndex: 2,
  },
  {
    id: 'vice-city',
    label: 'Vice City',
    heading: 'Neon Nights & Endless Hustle',
    description:
      'From pastel oceanfront boulevards to rooftop skylines, Vice City glows brighter than ever — and every corner holds a bigger score or a steeper price.',
    image: asset('/images/photo1.webp'),
    tag: 'Metropolis',
    cta: 'Watch Opening Reel',
    clipIndex: 0,
  },
  {
    id: 'jason',
    label: 'Jason Duval',
    heading: 'Trying To Keep It Simple',
    description:
      'Raised around grifters and crooks, Jason left the Army hoping for a quieter path in the Keys — until meeting Lucia pulled him toward something much bigger.',
    image: asset('/images/jason-1.webp'),
    tag: 'Protagonist',
    cta: 'Watch Character Reel',
    clipIndex: 0,
  },
  {
    id: 'lucia',
    label: 'Lucia Caminos',
    heading: 'Only Smart Moves From Here',
    description:
      'Fresh out of Leonida Penitentiary, Lucia is done waiting on luck. She is ready to claim the life her family dreamed of — on her own terms.',
    image: asset('/images/lucia-1.webp'),
    tag: 'Protagonist',
    cta: 'Watch Lucia Reel',
    clipIndex: 1,
  },
];

const ExploreModal = ({ isOpen, onClose, onWatchClip }) => {
  const [selectedId, setSelectedId] = useState(HIGHLIGHTS[0].id);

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

  if (!isOpen) return null;

  const active =
    HIGHLIGHTS.find((item) => item.id === selectedId) ?? HIGHLIGHTS[0];

  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Explore Leonida Keys"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl rounded-2xl border border-white/15 bg-[#161420] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] max-h-[52vh] w-full overflow-hidden bg-black">
          <img
            src={active.image}
            alt={active.label}
            className="size-full object-cover transition duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#161420] via-[#161420]/25 to-transparent" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close explore modal"
            className="absolute top-4 right-4 size-10 rounded-full bg-black/60 border border-white/25 text-white hover:bg-white hover:text-black transition cursor-pointer flex-center text-xl leading-none"
          >
            &times;
          </button>

          <div className="absolute bottom-4 left-5 right-5 md:bottom-6 md:left-8">
            <span className="inline-block text-xs uppercase tracking-[0.22em] text-yellow bg-black/45 border border-yellow/35 px-3 py-1 rounded-full mb-2">
              {active.tag}
            </span>
            <h2 className="font-long uppercase text-4xl md:text-6xl text-yellow leading-none">
              {active.label}
            </h2>
          </div>
        </div>

        <div className="p-5 md:p-8 space-y-6">
          <div className="flex flex-wrap gap-2">
            {HIGHLIGHTS.map((item) => {
              const isSelected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`px-4 py-2 rounded-full text-sm font-round-bold transition cursor-pointer border ${
                    isSelected
                      ? 'bg-yellow text-black border-yellow'
                      : 'bg-white/5 text-white/80 border-white/15 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="space-y-2">
            <h3 className="text-xl md:text-2xl text-pink font-round-bold">
              {active.heading}
            </h3>
            <p className="text-white/85 text-base md:text-lg leading-relaxed">
              {active.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                onClose();
                onWatchClip(active.clipIndex);
              }}
              className="rounded-full bg-white text-black px-6 py-3 text-sm md:text-base font-round-bold hover:bg-yellow transition cursor-pointer"
            >
              {active.cta}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="text-sm text-white/70 hover:text-white transition cursor-pointer px-2 py-1"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ExploreModal;
