import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { asset } from '../utils/asset';

const NAV_ITEMS = [
  { label: 'Vice City', id: 'hero' },
  { label: 'Jason Duval', id: 'jason' },
  { label: 'Lucia Caminos', id: 'lucia' },
  { label: 'Leonida Keys', id: 'leonida-keys' },
  { label: 'Coming Soon', id: 'outro' },
];

const Navbar = ({ onPlayTrailer }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const scrollToSection = (id) => {
    setMenuOpen(false);
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="navbar-root">
      <nav aria-label="Primary Navigation">
        <button
          type="button"
          onClick={() => scrollToSection('hero')}
          aria-label="Back to top"
          className="transition-transform duration-300 hover:scale-105"
        >
          <img
            src={asset('/images/nav-logo.svg')}
            alt="GTA VI"
            className="scale-90 drop-shadow-md"
          />
        </button>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          className="size-11 rounded-full flex-center transition-colors duration-300 hover:bg-white/15"
        >
          {menuOpen ? (
            <span className="text-white text-3xl leading-none font-light">
              &times;
            </span>
          ) : (
            <img src={asset('/images/menu.svg')} alt="" className="w-9 md:w-10" />
          )}
        </button>
      </nav>

      {menuOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Site Menu"
            className="fixed inset-0 z-[95] bg-[#14121d]/95 backdrop-blur-xl flex flex-col justify-between p-8 md:p-16 pt-28 md:pt-36"
          >
            <div className="max-w-3xl space-y-3 md:space-y-4">
              <p className="text-xs uppercase tracking-[0.3em] text-pink mb-4">
                Explore Leonida
              </p>
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="block text-left font-long uppercase text-5xl sm:text-6xl md:text-7xl text-white hover:text-yellow hover:translate-x-3 transition-all duration-300 cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-6">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onPlayTrailer(0);
                }}
                className="rounded-full bg-white text-black font-round-bold px-7 py-3.5 text-base hover:bg-yellow transition cursor-pointer"
              >
                Watch Trailer Reel
              </button>

              <div className="flex items-center gap-6 opacity-80">
                <img
                  src={asset('/images/ps-logo.svg')}
                  alt="PlayStation 5"
                  className="w-20 md:w-24"
                />
                <img
                  src={asset('/images/x-logo.svg')}
                  alt="Xbox Series X|S"
                  className="w-32 md:w-36"
                />
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export default Navbar;
