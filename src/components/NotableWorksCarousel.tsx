import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { MotionProject } from '../data/portfolioData';
import ThumbnailArt from './ThumbnailArt';

interface NotableWorksCarouselProps {
  projects: MotionProject[];
  onSelectProject: (project: MotionProject) => void;
}

export default function NotableWorksCarousel({
  projects,
  onSelectProject,
}: NotableWorksCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const clickTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const mouseDragRef = useRef<{
    active: boolean;
    startX: number;
    startScrollLeft: number;
    didDrag: boolean;
  }>({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    didDrag: false,
  });

  const [scrollLeft, setScrollLeft] = useState(0);
  const [stageWidth, setStageWidth] = useState(1024);
  const [pressedProjectId, setPressedProjectId] = useState<string | null>(null);

  const syncMetrics = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setStageWidth(el.clientWidth);
    setScrollLeft(el.scrollLeft);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    syncMetrics();
    const observer = new ResizeObserver(syncMetrics);
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
      if (clickTimerRef.current !== null) {
        window.clearTimeout(clickTimerRef.current);
      }
    };
  }, [syncMetrics]);

  const handleScroll = () => {
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      if (scrollerRef.current) {
        setScrollLeft(scrollerRef.current.scrollLeft);
      }
    });
  };

  const isCompact = stageWidth < 640;
  const gap = isCompact ? 16 : 28;

  const cardLayouts = useMemo(() => {
    const items = projects.map((project) => {
      const isVertical = project.videoAspect === '9:16';
      if (isCompact) {
        if (isVertical) {
          return { width: 196, height: 348 };
        }
        const w = Math.min(316, Math.max(240, stageWidth - 76));
        return { width: w, height: Math.round((w * 9) / 16) };
      }

      if (isVertical) {
        return { width: 218, height: 388 };
      }
      const w = Math.min(540, Math.max(360, Math.round(stageWidth * 0.46)));
      return { width: w, height: Math.round((w * 9) / 16) };
    });

    const firstWidth = items[0]?.width ?? 220;
    const lastWidth = items[items.length - 1]?.width ?? 220;
    const leftSpacer = Math.max(16, Math.round(stageWidth / 2 - firstWidth / 2));
    const rightSpacer = Math.max(16, Math.round(stageWidth / 2 - lastWidth / 2));

    let cursor = leftSpacer;
    const centers = items.map((item) => {
      const center = cursor + item.width / 2;
      cursor += item.width + gap;
      return center;
    });

    return { items, centers, leftSpacer, rightSpacer };
  }, [projects, stageWidth, isCompact, gap]);

  const viewportCenter = scrollLeft + stageWidth / 2;

  // Determine nearest centered card for controls, dots, and ambient tint
  const nearestIndex = useMemo(() => {
    if (cardLayouts.centers.length === 0) return 0;
    let bestIdx = 0;
    let bestDist = Infinity;
    cardLayouts.centers.forEach((center, idx) => {
      const dist = Math.abs(center - viewportCenter);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    return bestIdx;
  }, [cardLayouts.centers, viewportCenter]);

  const scrollToIndex = (index: number) => {
    const el = scrollerRef.current;
    const clamped = Math.max(0, Math.min(projects.length - 1, index));
    const center = cardLayouts.centers[clamped];
    if (!el || center === undefined) return;
    el.scrollTo({
      left: Math.max(0, center - stageWidth / 2),
      behavior: 'smooth',
    });
  };

  // Optional mouse click-and-drag on desktop while keeping touch & trackpad 100% native
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = scrollerRef.current;
    if (!el) return;
    mouseDragRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      didDrag: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const state = mouseDragRef.current;
    const el = scrollerRef.current;
    if (!state.active || !el) return;
    const deltaX = e.clientX - state.startX;
    if (Math.abs(deltaX) > 6) {
      state.didDrag = true;
    }
    el.scrollLeft = state.startScrollLeft - deltaX;
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    mouseDragRef.current.active = false;
    window.setTimeout(() => {
      mouseDragRef.current.didDrag = false;
    }, 0);
  };

  const handleCardActivate = (project: MotionProject, index: number) => {
    if (mouseDragRef.current.didDrag) return;

    const cardCenter = cardLayouts.centers[index] ?? 0;
    const distanceFromCenter = Math.abs(cardCenter - viewportCenter);

    // Clicking an off-center card smoothly centers it first
    if (index !== nearestIndex || distanceFromCenter > 42) {
      scrollToIndex(index);
      return;
    }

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

  if (projects.length === 0) return null;

  const canGoPrev = nearestIndex > 0;
  const canGoNext = nearestIndex < projects.length - 1;
  const activeProject = projects[nearestIndex];
  const falloffDistance = isCompact ? 260 : 380;

  return (
    <section
      aria-label="Notable Works"
      className="relative z-20 pt-2 pb-6 sm:pb-8 select-none"
    >
      {/* Seamless soft radial ambient glow behind center card (never clipped at top/bottom) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 w-[640px] max-w-[95vw] h-[440px] transition-all duration-700"
        style={{
          background: `radial-gradient(closest-side, ${activeProject.accentColor}28 0%, ${activeProject.accentColor}0D 52%, transparent 100%)`,
        }}
      />

      {/* Section Header */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 mb-3 flex items-end justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="w-1 h-5 rounded-full bg-[#E50914] shrink-0" />
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
              Notable Works
            </h2>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-zinc-400 pl-3.5">
            Selected high-complexity 9:16 &amp; 16:9 productions
          </p>
        </div>

        <span className="font-mono text-xs tabular-nums text-zinc-400 shrink-0">
          {String(nearestIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
        </span>
      </div>

      {/* Native Seamless Scroll Track (supports trackpad 2-finger scroll, mobile free swipe, & arrow clicks) */}
      <div className="relative max-w-[1440px] mx-auto">
        <div
          ref={scrollerRef}
          onScroll={handleScroll}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onPointerLeave={handlePointerEnd}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') scrollToIndex(nearestIndex + 1);
            if (e.key === 'ArrowLeft') scrollToIndex(nearestIndex - 1);
          }}
          className="flex items-center overflow-x-auto no-scrollbar py-4 sm:py-5 cursor-grab active:cursor-grabbing"
          style={{ gap: `${gap}px` }}
        >
          {/* Left centering spacer so first video sits dead-center on load */}
          <div
            aria-hidden="true"
            className="shrink-0"
            style={{ width: `${Math.max(0, cardLayouts.leftSpacer - gap)}px`, height: '1px' }}
          />

          {projects.map((project, index) => {
            const { width, height } = cardLayouts.items[index];
            const cardCenter = cardLayouts.centers[index] ?? 0;
            const normDist = Math.min(2, Math.abs(cardCenter - viewportCenter) / falloffDistance);

            // Continuous scale & opacity interpolation synced to scroll position
            const baseScale =
              normDist <= 1
                ? 1 - 0.2 * normDist
                : 0.8 - 0.1 * (normDist - 1);
            const opacity =
              normDist <= 1
                ? 1 - 0.56 * normDist
                : Math.max(0.2, 0.44 - 0.24 * (normDist - 1));

            const isCenter = index === nearestIndex && normDist < 0.25;
            const isVertical = project.videoAspect === '9:16';
            const isPressed = pressedProjectId === project.id;
            const scale = isPressed ? baseScale * 0.95 : baseScale;
            const displayBrand = project.clientName
              ? `${project.brandName} · ${project.clientName}`
              : project.brandName;

            return (
              <div
                key={project.id}
                className="shrink-0 flex items-center justify-center"
                style={{
                  width: `${width}px`,
                  height: `${isCompact ? 356 : 396}px`,
                  zIndex: Math.max(1, 30 - Math.round(normDist * 10)),
                }}
              >
                <div
                  role="button"
                  tabIndex={0}
                  aria-label={isCenter ? `Watch ${project.title}` : `Center ${project.title}`}
                  onClick={() => handleCardActivate(project, index)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCardActivate(project, index);
                    }
                  }}
                  style={{
                    width: `${width}px`,
                    height: `${height}px`,
                    opacity,
                    transform: `scale(${scale})`,
                  }}
                  className={`group relative rounded-xl overflow-hidden bg-[#18181D] border transition-[border-color,box-shadow] duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    isCenter
                      ? isPressed
                        ? 'border-white/90 ring-2 ring-white/50 shadow-[0_20px_50px_rgba(0,0,0,0.85)]'
                        : 'border-white/30 hover:border-white/55 shadow-[0_20px_50px_rgba(0,0,0,0.75)]'
                      : 'border-white/10 hover:border-white/30 shadow-xl'
                  }`}
                >
                  <ThumbnailArt project={project} />

                  {/* Subtle Top Scrim */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/70 via-black/30 to-transparent pointer-events-none"
                  />

                  {/* Top Brand & Aspect Format Readout */}
                  <div className="absolute top-3 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-white/90 truncate drop-shadow">
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: project.accentColor }}
                      />
                      <span className="truncate">{displayBrand}</span>
                    </span>
                    <span className="font-mono text-[10px] tracking-wider text-zinc-300/90 shrink-0 drop-shadow">
                      {isVertical ? '9:16' : '16:9'}
                    </span>
                  </div>

                  {/* Play Button Overlay on Centered Card */}
                  {isCenter && (
                    <div
                      className={`absolute inset-0 transition-opacity duration-200 flex items-center justify-center ${
                        isPressed
                          ? 'bg-black/40 opacity-100'
                          : 'bg-black/20 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100'
                      }`}
                    >
                      <span
                        className={`w-13 h-13 rounded-full bg-white text-[#141414] flex items-center justify-center shadow-2xl transition-transform duration-200 ${
                          isPressed ? 'scale-110 ring-4 ring-white/40' : 'group-hover:scale-105'
                        }`}
                      >
                        <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* Right centering spacer so last video can scroll dead-center */}
          <div
            aria-hidden="true"
            className="shrink-0"
            style={{ width: `${Math.max(0, cardLayouts.rightSpacer - gap)}px`, height: '1px' }}
          />
        </div>

        {/* Previous Arrow Button */}
        <button
          type="button"
          onClick={() => scrollToIndex(nearestIndex - 1)}
          disabled={!canGoPrev}
          aria-label="Previous notable work"
          className={`absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full border backdrop-blur-md flex items-center justify-center transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
            canGoPrev
              ? 'bg-black/75 hover:bg-white text-white hover:text-[#141414] border-white/25 shadow-xl cursor-pointer'
              : 'bg-black/30 text-zinc-600 border-white/10 opacity-40 cursor-default'
          }`}
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Next Arrow Button (">") */}
        <button
          type="button"
          onClick={() => scrollToIndex(nearestIndex + 1)}
          disabled={!canGoNext}
          aria-label="Next notable work"
          className={`absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full border backdrop-blur-md flex items-center justify-center transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
            canGoNext
              ? 'bg-black/75 hover:bg-white text-white hover:text-[#141414] border-white/25 shadow-xl cursor-pointer'
              : 'bg-black/30 text-zinc-600 border-white/10 opacity-40 cursor-default'
          }`}
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Sleek Pagination Indicators */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 mt-1 flex items-center justify-center gap-2">
        {projects.map((project, index) => {
          const isActive = index === nearestIndex;
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => scrollToIndex(index)}
              aria-label={`Show ${project.title}`}
              aria-current={isActive ? 'true' : undefined}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                isActive ? 'w-7 bg-[#E50914]' : 'w-2 bg-white/25 hover:bg-white/50'
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
