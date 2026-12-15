import { useEffect, useState } from 'react';
import { Play } from 'lucide-react';

export type NavSection = 'Home' | 'Freelance';

interface TopNavProps {
  activePage: NavSection;
  onSelectHome: () => void;
  onPlayShowreel: () => void;
}

export default function TopNav({ activePage, onSelectHome, onPlayShowreel }: TopNavProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#141414]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-black/85 via-black/45 to-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={onSelectHome}
          className="font-display text-2xl font-extrabold tracking-tight text-[#E50914] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          REELFLIX
        </button>

        {/* Zone 2: Single clean Home link (all categorization removed) */}
        <nav aria-label="Primary library navigation" className="flex items-center gap-6">
          <button
            type="button"
            onClick={onSelectHome}
            className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
              activePage === 'Home' ? 'text-white font-semibold' : 'text-zinc-300 hover:text-white'
            }`}
          >
            Home
            {activePage === 'Home' && (
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#E50914]"
              />
            )}
          </button>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onPlayShowreel}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#E50914] hover:bg-[#f40612] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
            <span>Watch Showreel</span>
          </button>
        </div>
      </div>
    </header>
  );
}
