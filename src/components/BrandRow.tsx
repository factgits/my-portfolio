import { useRef } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { BrandRowData, MotionProject } from '../data/portfolioData';
import ThumbnailArt from './ThumbnailArt';

interface BrandRowProps {
  row: BrandRowData;
  onSelectProject: (project: MotionProject) => void;
}

export default function BrandRow({ row, onSelectProject }: BrandRowProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const scrollByAmount = (direction: 'left' | 'right') => {
    const el = scrollerRef.current;
    if (!el) return;
    const distance = Math.max(320, el.clientWidth * 0.78);
    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  return (
    <section aria-label={row.rowTitle} className="relative group/row py-4 sm:py-5">
      {/* Row Header */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 mb-3 flex items-baseline justify-between gap-4">
        <div className="min-w-0">
          <h2 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight truncate">
            {row.rowTitle}
          </h2>
        </div>
        <span className="text-xs font-mono tabular-nums text-zinc-500 shrink-0">
          {row.projects.length} {row.projects.length === 1 ? 'reel' : 'reels'}
        </span>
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
          {row.projects.map((project) => {
            const isPortrait =
              project.thumbnailAspect === '3:4' || row.thumbnailAspect === '3:4';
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
                  onClick={() => onSelectProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  className={`relative w-full rounded-md overflow-hidden bg-[#1D1D20] border border-white/10 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] group-hover:border-white/30 group-focus-visible:scale-[1.04] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    isPortrait ? 'aspect-[3/4]' : 'aspect-video'
                  }`}
                >
                  <ThumbnailArt project={project} />

                  {/* Hover Action Overlay */}
                  <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-3">
                    <span className="w-11 h-11 rounded-full bg-white text-[#141414] flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-105">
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
