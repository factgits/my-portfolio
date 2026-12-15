import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import {
  BrandRowData,
  FEATURED_PROJECT,
  FREELANCE_BRANDS,
  MotionProject,
  PORTFOLIO_BRANDS,
} from './data/portfolioData';
import TopNav, { NavSection } from './components/TopNav';
import HeroBillboard from './components/HeroBillboard';
import BrandRow from './components/BrandRow';
import VideoProjectModal from './components/VideoProjectModal';
import AboutModal from './components/AboutModal';

export default function App() {
  const [activePage, setActivePage] = useState<NavSection>(() =>
    typeof window !== 'undefined' && window.location.hash === '#freelance'
      ? 'Freelance'
      : 'Home'
  );
  const [selectedBrandFilter, setSelectedBrandFilter] = useState<string>('all');
  const [activeProject, setActiveProject] = useState<MotionProject | null>(null);
  const [showAbout, setShowAbout] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(window.location.hash === '#freelance' ? 'Freelance' : 'Home');
      setSelectedBrandFilter('all');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (page: NavSection) => {
    setActivePage(page);
    setSelectedBrandFilter('all');
    if (page === 'Freelance') {
      window.location.hash = 'freelance';
    } else if (window.location.hash) {
      history.pushState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeSourceBrands = activePage === 'Freelance' ? FREELANCE_BRANDS : PORTFOLIO_BRANDS;

  const filteredBrandRows: BrandRowData[] = useMemo(() => {
    return activeSourceBrands.filter((brand) =>
      selectedBrandFilter === 'all' ? true : brand.id === selectedBrandFilter
    );
  }, [activeSourceBrands, selectedBrandFilter]);

  const showHero = activePage === 'Home' && selectedBrandFilter === 'all';

  return (
    <div className="min-h-screen bg-[#141414] text-[#F5F5F5] flex flex-col">
      <TopNav
        activePage={activePage}
        onSelectHome={() => navigateTo('Home')}
        onPlayShowreel={() => setActiveProject(FEATURED_PROJECT)}
      />

      <main className="flex-1">
        {activePage === 'Home' ? (
          showHero ? (
            <HeroBillboard
              project={FEATURED_PROJECT}
              onPlay={(proj) => setActiveProject(proj)}
            />
          ) : (
            <div className="pt-24 pb-4 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Browse by Brand
              </h1>
            </div>
          )
        ) : (
          <section
            aria-label="Freelance works header"
            className="pt-24 pb-6 border-b border-white/10 bg-gradient-to-b from-[#1A1A20] to-[#141414]"
          >
            <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
              <button
                type="button"
                onClick={() => navigateTo('Home')}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-zinc-400 hover:text-white transition-colors mb-4 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to Main Portfolio</span>
              </button>

              <p className="text-xs sm:text-sm font-semibold tracking-wide uppercase text-[#E50914] mb-2">
                Independent Commissions & Agency Projects
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                Freelance Works
              </h1>
              <p className="mt-3 text-sm sm:text-base text-zinc-300 max-w-2xl leading-relaxed">
                Selected freelance motion design collaborations produced for advertising agencies,
                national banking initiatives, and tourism campaigns.
              </p>
            </div>
          </section>
        )}

        {/* Prominent Brand Filter Bar */}
        <section
          aria-label="Filter by brand"
          className={`max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 ${
            showHero ? 'mt-3 md:-mt-7 relative z-20 mb-5' : 'mt-5 mb-5'
          }`}
        >
          <div className="p-4 sm:p-5 rounded-xl bg-[#1E1E24]/95 border border-white/15 shadow-xl backdrop-blur-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
              <span className="font-display text-sm sm:text-base font-bold text-white tracking-tight">
                {activePage === 'Freelance' ? 'Browse Freelance Clients' : 'Browse by Brand'}
              </span>
              {selectedBrandFilter !== 'all' && (
                <button
                  type="button"
                  onClick={() => setSelectedBrandFilter('all')}
                  className="text-xs font-semibold text-[#E50914] hover:text-white transition-colors self-start sm:self-auto cursor-pointer"
                >
                  Show All
                </button>
              )}
            </div>

            <div
              role="tablist"
              aria-label="Select a brand"
              className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
            >
              <button
                role="tab"
                aria-selected={selectedBrandFilter === 'all'}
                type="button"
                onClick={() => setSelectedBrandFilter('all')}
                className={`px-4 py-2 rounded-md text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  selectedBrandFilter === 'all'
                    ? 'bg-[#E50914] text-white shadow-sm'
                    : 'bg-white/10 text-zinc-200 hover:bg-white/20 hover:text-white'
                }`}
              >
                All Brands
              </button>
              {activeSourceBrands.map((brand) => {
                const isActive = selectedBrandFilter === brand.id;
                return (
                  <button
                    key={brand.id}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setSelectedBrandFilter(brand.id)}
                    className={`px-4 py-2 rounded-md text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#E50914] text-white shadow-sm'
                        : 'bg-white/10 text-zinc-200 hover:bg-white/20 hover:text-white'
                    }`}
                  >
                    {brand.brandName}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Brand Content Rows */}
        <div className="pb-16 space-y-2">
          {filteredBrandRows.map((row) => (
            <BrandRow
              key={row.id}
              row={row}
              onSelectProject={(proj) => setActiveProject(proj)}
            />
          ))}
        </div>
      </main>

      {/* Clean Minimal Footer with Freelance Works showcase link */}
      <footer className="border-t border-white/10 bg-[#101012]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-zinc-400">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-display font-bold text-white">REELFLIX</span>
            <span aria-hidden="true">·</span>
            <span>Motion Graphics Portfolio</span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => navigateTo(activePage === 'Freelance' ? 'Home' : 'Freelance')}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#E50914] transition-colors cursor-pointer"
            >
              <span>{activePage === 'Freelance' ? 'Main Portfolio' : 'Freelance Works'}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setShowAbout(true)}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Studio Bio & Contact
            </button>
          </div>
        </div>
      </footer>

      {/* Video Player & Case Study Popup Modal */}
      {activeProject && (
        <VideoProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}

      {/* Studio Bio Modal */}
      {showAbout && <AboutModal onClose={() => setShowAbout(false)} />}
    </div>
  );
}
