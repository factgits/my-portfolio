import { useEffect, useMemo, useState } from 'react';
import {
  BrandRowData,
  FEATURED_PROJECT,
  FREELANCE_BRANDS,
  MotionProject,
  NOTABLE_WORKS,
  PORTFOLIO_BRANDS,
} from './data/portfolioData';
import TopNav, { NavSection } from './components/TopNav';
import HeroBillboard from './components/HeroBillboard';
import NotableWorksCarousel from './components/NotableWorksCarousel';
import BrandRow from './components/BrandRow';
import BrandFilterDropdown from './components/BrandFilterDropdown';
import VideoProjectModal from './components/VideoProjectModal';
import AboutModal from './components/AboutModal';
import CvPage from './components/CvPage';

function getPageFromHash(): NavSection {
  if (typeof window === 'undefined') return 'Home';
  if (window.location.hash === '#freelance') return 'Freelance';
  if (window.location.hash === '#cv') return 'CV';
  return 'Home';
}

export default function App() {
  const [activePage, setActivePage] = useState<NavSection>(getPageFromHash);
  const [selectedBrandFilter, setSelectedBrandFilter] = useState<string>('all');
  const [activeProject, setActiveProject] = useState<MotionProject | null>(null);
  const [showAbout, setShowAbout] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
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
    } else if (page === 'CV') {
      window.location.hash = 'cv';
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
        onSelectPage={(page) => navigateTo(page)}
      />

      <main className="flex-1">
        {activePage === 'CV' ? (
          <CvPage />
        ) : (
          <>
        {activePage === 'Home' ? (
          showHero ? (
            <HeroBillboard project={FEATURED_PROJECT} />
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

        {/* Notable Works Showcase Carousel (Mixed 9:16 & 16:9) */}
        {showHero && (
          <div className="mt-2 md:-mt-8 relative z-20">
            <NotableWorksCarousel
              projects={NOTABLE_WORKS}
              onSelectProject={(proj) => setActiveProject(proj)}
            />
          </div>
        )}

        {/* Prominent Brand Filter Dropdown */}
        <section
          aria-label="Filter by brand"
          className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 relative z-30 mt-3 mb-5"
        >
          <BrandFilterDropdown
            brands={activeSourceBrands}
            selectedBrandId={selectedBrandFilter}
            onSelectBrand={(id) => setSelectedBrandFilter(id)}
            label={activePage === 'Freelance' ? 'Browse Freelance Clients' : 'Browse by Brand'}
          />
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
          </>
        )}
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-white/10 bg-[#101012]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-8 flex items-center justify-center text-xs sm:text-sm text-zinc-400">
          <button
            type="button"
            onClick={() => setShowAbout(true)}
            className="font-medium hover:text-white transition-colors cursor-pointer"
          >
            Contact
          </button>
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
