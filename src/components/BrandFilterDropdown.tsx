import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { BrandRowData } from '../data/portfolioData';

interface BrandFilterDropdownProps {
  brands: BrandRowData[];
  selectedBrandId: string;
  onSelectBrand: (brandId: string) => void;
  label: string;
}

export default function BrandFilterDropdown({
  brands,
  selectedBrandId,
  onSelectBrand,
  label,
}: BrandFilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const selectedBrand = brands.find((b) => b.id === selectedBrandId);
  const activeLabel = selectedBrand ? selectedBrand.brandName : 'All Brands';

  useEffect(() => {
    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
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
  }, []);

  const handleChoose = (brandId: string) => {
    onSelectBrand(brandId);
    setIsOpen(false);
  };

  return (
    <div className="p-4 sm:p-5 rounded-xl bg-[#1E1E24]/95 border border-white/15 shadow-xl backdrop-blur-md">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-6">
        <div className="flex items-center justify-between sm:justify-start gap-3">
          <span className="font-display text-sm sm:text-base font-bold text-white tracking-tight">
            {label}
          </span>
          {selectedBrandId !== 'all' && (
            <button
              type="button"
              onClick={() => handleChoose('all')}
              className="text-xs font-semibold text-[#E50914] hover:text-white transition-colors cursor-pointer"
            >
              Show All
            </button>
          )}
        </div>

        {/* Sleek Animated Dropdown */}
        <div ref={containerRef} className="relative w-full sm:w-80">
          <button
            type="button"
            aria-haspopup="listbox"
            aria-expanded={isOpen}
            aria-label={`Filter by brand, currently ${activeLabel}`}
            onClick={() => setIsOpen((prev) => !prev)}
            className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
              isOpen
                ? 'bg-[#121216] border border-[#E50914]/80 ring-2 ring-[#E50914]/25 text-white shadow-lg'
                : 'bg-[#141418] hover:bg-[#191920] border border-white/20 hover:border-white/35 text-white'
            }`}
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <span
                aria-hidden="true"
                className={`w-2 h-2 rounded-full shrink-0 transition-colors duration-200 ${
                  selectedBrandId !== 'all' ? 'bg-[#E50914]' : 'bg-white/60'
                }`}
              />
              <span className="text-sm font-semibold truncate">{activeLabel}</span>
            </span>

            <ChevronDown
              className={`w-4 h-4 text-zinc-300 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isOpen ? 'rotate-180 text-white' : 'rotate-0'
              }`}
              aria-hidden="true"
            />
          </button>

          {/* Animated Menu Panel */}
          <div
            role="listbox"
            aria-label="Select a brand"
            aria-hidden={!isOpen}
            className={`absolute left-0 right-0 mt-2 z-40 rounded-xl bg-[#16161B]/98 backdrop-blur-xl border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.75)] overflow-hidden origin-top transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isOpen
                ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
                : 'opacity-0 -translate-y-2 scale-[0.97] pointer-events-none'
            }`}
          >
            <div className="p-1.5 max-h-72 overflow-y-auto no-scrollbar divide-y divide-white/[0.04]">
              <button
                type="button"
                role="option"
                aria-selected={selectedBrandId === 'all'}
                tabIndex={isOpen ? 0 : -1}
                onClick={() => handleChoose('all')}
                className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-all duration-150 cursor-pointer ${
                  selectedBrandId === 'all'
                    ? 'bg-[#E50914]/15 text-white font-semibold'
                    : 'text-zinc-300 hover:bg-white/[0.07] hover:text-white hover:pl-4'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className={`w-4 h-4 flex items-center justify-center transition-opacity ${
                      selectedBrandId === 'all' ? 'opacity-100 text-[#E50914]' : 'opacity-0'
                    }`}
                  >
                    <Check className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span>All Brands</span>
                </span>
              </button>

              {brands.map((brand) => {
                const isSelected = selectedBrandId === brand.id;
                return (
                  <button
                    key={brand.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    tabIndex={isOpen ? 0 : -1}
                    onClick={() => handleChoose(brand.id)}
                    className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-all duration-150 cursor-pointer ${
                      isSelected
                        ? 'bg-[#E50914]/15 text-white font-semibold'
                        : 'text-zinc-300 hover:bg-white/[0.07] hover:text-white hover:pl-4'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-4 h-4 flex items-center justify-center shrink-0 transition-opacity ${
                          isSelected ? 'opacity-100 text-[#E50914]' : 'opacity-0'
                        }`}
                      >
                        <Check className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span className="truncate">{brand.brandName}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
