import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { BrandRowData, MotionProject } from '../data/portfolioData';
import ThumbnailArt from './ThumbnailArt';

interface BrandRowProps {
  row: BrandRowData;
  onSelectProject: (project: MotionProject) => void;
}

export default function BrandRow({ row, onSelectProject }: BrandRowProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const clickTimerRef = useRef<number | null>(null);
  const [pressedProjectId, setPressedProjectId] = useState<string | null>(null);
  const [selectedClient, setSelectedClient] = useState<string>('all');
  const [isClientMenuOpen, setIsClientMenuOpen] = useState(false);

  const subClients = row.subClients ?? [];
  const hasSubClients = subClients.length > 0;

  useEffect(() => {
    setSelectedClient('all');
    setIsClientMenuOpen(false);
  }, [row.id]);

  useEffect(() => {
    return () => {
      if (clickTimerRef.current !== null) {
        window.clearTimeout(clickTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!hasSubClients) return;

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsClientMenuOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsClientMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [hasSubClients]);

  const handleSelectClient = (client: string) => {
    setSelectedClient(client);
    setIsClientMenuOpen(false);
    scrollerRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
  };

  const displayedProjects =
    hasSubClients && selectedClient !== 'all'
      ? row.projects.filter((project) => project.clientName === selectedClient)
      : row.projects;

  const handleCardActivate = (project: MotionProject) => {
    const isMobileViewport =
      window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;

    if (!isMobileViewport) {
      onSelectProject(project);
      return;
    }

    if (clickTimerRef.current !== null) {
      window.clearTimeout(clickTimerRef.current);
    }

    setPressedProjectId(project.id);
    clickTimerRef.current = window.setTimeout(() => {
      setPressedProjectId(null);
      clickTimerRef.current = null;
      onSelectProject(project);
    }, 165);
  };

  const scrollByAmount = (direction: 'left' | 'right') => {
    const el = scrollerRef.current;
    if (!el) return;
    const distance = Math.max(320, el.clientWidth * 0.78);
    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  const brandAccentColor =
    row.accentColor ?? row.projects[0]?.accentColor ?? '#E50914';

  return (
    <section
      aria-label={row.rowTitle}
      className={`relative group/row py-4 sm:py-5 ${isClientMenuOpen ? 'z-30' : 'z-10'}`}
    >
      {/* Row Header */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 mb-3 flex items-center gap-3 sm:gap-4 flex-wrap">
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            aria-hidden="true"
            className="w-1 h-5 rounded-full shrink-0"
            style={{ backgroundColor: brandAccentColor }}
          />
          <h2 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight">
            {row.rowTitle}
          </h2>
        </div>

        {hasSubClients && (
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-haspopup="listbox"
              aria-expanded={isClientMenuOpen}
              aria-label={`Select ${row.rowTitle} client`}
              onClick={() => setIsClientMenuOpen((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                isClientMenuOpen
                  ? 'bg-[#121216] border border-[#E50914]/80 ring-2 ring-[#E50914]/20 text-white shadow-md'
                  : 'bg-[#1D1D23] hover:bg-[#25252D] border border-white/15 hover:border-white/30 text-zinc-200 hover:text-white'
              }`}
            >
              <span
                aria-hidden="true"
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  selectedClient !== 'all' ? 'bg-[#E50914]' : 'bg-zinc-400'
                }`}
              />
              <span>{selectedClient === 'all' ? 'All Clients' : selectedClient}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-zinc-400 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isClientMenuOpen ? 'rotate-180 text-white' : 'rotate-0'
                }`}
                aria-hidden="true"
              />
            </button>

            <div
              role="listbox"
              aria-label={`${row.rowTitle} clients`}
              aria-hidden={!isClientMenuOpen}
              className={`absolute left-0 mt-2 w-48 z-40 rounded-xl bg-[#16161B]/98 backdrop-blur-xl border border-white/15 shadow-[0_18px_40px_rgba(0,0,0,0.75)] overflow-hidden origin-top-left transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isClientMenuOpen
                  ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
                  : 'opacity-0 -translate-y-2 scale-[0.97] pointer-events-none'
              }`}
            >
              <div className="p-1.5 divide-y divide-white/[0.04]">
                <button
                  type="button"
                  role="option"
                  aria-selected={selectedClient === 'all'}
                  tabIndex={isClientMenuOpen ? 0 : -1}
                  onClick={() => handleSelectClient('all')}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs sm:text-sm transition-all duration-150 cursor-pointer ${
                    selectedClient === 'all'
                      ? 'bg-[#E50914]/15 text-white font-semibold'
                      : 'text-zinc-300 hover:bg-white/[0.07] hover:text-white hover:pl-3.5'
                  }`}
                >
                  <span>All Clients</span>
                  {selectedClient === 'all' && (
                    <Check className="w-3.5 h-3.5 text-[#E50914]" aria-hidden="true" />
                  )}
                </button>

                {subClients.map((client) => {
                  const isSelected = selectedClient === client;
                  return (
                    <button
                      key={client}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      tabIndex={isClientMenuOpen ? 0 : -1}
                      onClick={() => handleSelectClient(client)}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs sm:text-sm transition-all duration-150 cursor-pointer ${
                        isSelected
                          ? 'bg-[#E50914]/15 text-white font-semibold'
                          : 'text-zinc-300 hover:bg-white/[0.07] hover:text-white hover:pl-3.5'
                      }`}
                    >
                      <span>{client}</span>
                      {isSelected && (
                        <Check className="w-3.5 h-3.5 text-[#E50914]" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Horizontal Carousel Wrapper */}
      <div className="relative max-w-[1440px] mx-auto">
        {/* Left Scroll Button */}
        <button
          type="button"
          onClick={() => scrollByAmount('left')}
          aria-label={`Scroll ${row.brandName} left`}
          className="hidden md:flex items-center justify-center absolute left-2 top-1/2 -translate-y-1/2 z-20 w-10 h-28 rounded-md bg-black/75 hover:bg-black/95 text-white opacity-0 group-hover/row:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 cursor-pointer border border-white/10"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Scrollable Cards */}
        <div
          ref={scrollerRef}
          className="flex gap-3 sm:gap-4 overflow-x-auto no-scrollbar px-4 sm:px-8 lg:px-12 py-2 scroll-smooth"
        >
          {displayedProjects.map((project) => {
            const isPortrait =
              project.thumbnailAspect === '3:4' || row.thumbnailAspect === '3:4';
            const isPressed = pressedProjectId === project.id;
            return (
              <div
                key={project.id}
                className={`group relative shrink-0 ${
                  isPortrait
                    ? 'w-[175px] sm:w-[195px] lg:w-[215px]'
                    : 'w-[250px] sm:w-[285px] lg:w-[310px]'
                }`}
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => handleCardActivate(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCardActivate(project);
                    }
                  }}
                  className={`relative w-full rounded-md overflow-hidden bg-[#1D1D20] border transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.94] md:active:scale-[0.98] active:brightness-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    isPressed
                      ? 'scale-[0.94] border-white/80 ring-2 ring-white/50 shadow-[0_0_24px_rgba(255,255,255,0.22)]'
                      : 'border-white/10 group-hover:scale-[1.04] group-hover:border-white/30 group-focus-visible:scale-[1.04]'
                  } ${isPortrait ? 'aspect-[3/4]' : 'aspect-video'}`}
                >
                  <ThumbnailArt project={project} />

                  {/* Hover / Mobile Tap Action Overlay */}
                  <div
                    className={`absolute inset-0 transition-opacity duration-150 flex items-center justify-center gap-3 ${
                      isPressed
                        ? 'bg-black/45 opacity-100'
                        : 'bg-black/35 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100'
                    }`}
                  >
                    <span
                      className={`w-11 h-11 rounded-full bg-white text-[#141414] flex items-center justify-center shadow-lg transition-transform duration-150 ${
                        isPressed ? 'scale-110 ring-4 ring-white/40' : 'group-hover:scale-105'
                      }`}
                    >
                      <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Scroll Button */}
        <button
          type="button"
          onClick={() => scrollByAmount('right')}
          aria-label={`Scroll ${row.brandName} right`}
          className="hidden md:flex items-center justify-center absolute right-2 top-1/2 -translate-y-1/2 z-20 w-10 h-28 rounded-md bg-black/75 hover:bg-black/95 text-white opacity-0 group-hover/row:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 cursor-pointer border border-white/10"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </section>
  );
}
