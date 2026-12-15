import { useEffect, useState } from 'react';
import { Home } from 'lucide-react';

export type NavSection = 'Home' | 'CV' | 'Freelance';

interface TopNavProps {
  activePage: NavSection;
  onSelectPage: (page: NavSection) => void;
}

export default function TopNav({ activePage, onSelectPage }: TopNavProps) {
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
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-center">
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-7 sm:gap-10"
        >
          <button
            type="button"
            onClick={() => onSelectPage('Home')}
            className={`relative py-1 inline-flex items-center gap-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
              activePage === 'Home' ? 'text-white font-semibold' : 'text-zinc-300 hover:text-white'
            }`}
          >
            <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Home</span>
            {activePage === 'Home' && (
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#E50914]"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => onSelectPage('CV')}
            className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
              activePage === 'CV' ? 'text-white font-semibold' : 'text-zinc-300 hover:text-white'
            }`}
          >
            CV
            {activePage === 'CV' && (
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#E50914]"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => onSelectPage('Freelance')}
            className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
              activePage === 'Freelance'
                ? 'text-white font-semibold'
                : 'text-zinc-300 hover:text-white'
            }`}
          >
            Freelance
            {activePage === 'Freelance' && (
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#E50914]"
              />
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
