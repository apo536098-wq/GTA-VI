import { useCallback, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import Hero from './sections/Hero';
import Navbar from './sections/Navbar';
import FirstVideo from './sections/FirstVideo';
import Jason from './sections/Jason';
import SecondVideo from './sections/SecondVideo';
import Lucia from './sections/Lucia';
import PostCard from './sections/PostCard';
import Final from './sections/Final';
import Outro from './sections/Outro';
import TrailerModal from './components/TrailerModal';
import ExploreModal from './components/ExploreModal';

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  const [trailerState, setTrailerState] = useState({
    isOpen: false,
    clipIndex: 0,
  });
  const [exploreOpen, setExploreOpen] = useState(false);

  const openTrailer = useCallback((clipIndex = 0) => {
    setTrailerState({ isOpen: true, clipIndex });
  }, []);

  const closeTrailer = useCallback(() => {
    setTrailerState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const openExplore = useCallback(() => setExploreOpen(true), []);
  const closeExplore = useCallback(() => setExploreOpen(false), []);

  return (
    <main>
      <Navbar onPlayTrailer={openTrailer} />

      <Hero onPlayTrailer={openTrailer} />

      <FirstVideo />
      <Jason />

      <SecondVideo />
      <Lucia />

      <PostCard onExplore={openExplore} />

      <Final />

      <Outro onPlayTrailer={openTrailer} />

      <TrailerModal
        isOpen={trailerState.isOpen}
        initialClipIndex={trailerState.clipIndex}
        onClose={closeTrailer}
      />

      <ExploreModal
        isOpen={exploreOpen}
        onClose={closeExplore}
        onWatchClip={openTrailer}
      />
    </main>
  );
};
export default App;
