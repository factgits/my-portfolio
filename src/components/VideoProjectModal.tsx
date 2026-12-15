import { useEffect, useRef, useState } from 'react';
import { ArrowDown, X } from 'lucide-react';
import { MotionProject } from '../data/portfolioData';
import ToolLogo from './ToolLogo';

const VIDEO_URL = 'https://pub-8e2d170bf11a43538877fbdb341720c9.r2.dev/test.mp4';

interface VideoProjectModalProps {
  project: MotionProject;
  onClose: () => void;
}

export default function VideoProjectModal({
  project,
  onClose,
}: VideoProjectModalProps) {
  const [videoError, setVideoError] = useState(false);
  const [showScrollHint, setShowScrollHint] = useState(true);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const modalBodyRef = useRef<HTMLDivElement | null>(null);
  const descriptionRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    setVideoError(false);
    setShowScrollHint(true);
    if (backdropRef.current) {
      backdropRef.current.scrollTo({ top: 0 });
    }
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, [project]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const handleModalScroll = () => {
    const el = backdropRef.current;
    if (!el) return;
    setShowScrollHint(el.scrollTop <= 24);
  };

  const isVerticalVideo = project.videoAspect === '9:16';
  const isPortraitThumb = project.thumbnailAspect === '3:4';

  return (
    <div
      ref={backdropRef}
      onScroll={handleModalScroll}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} video player and case study`}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div className="min-h-full w-full flex items-center justify-center px-3 py-6 sm:p-6 lg:p-10">
        <div
          ref={modalBodyRef}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-5xl bg-[#18181B] rounded-xl border border-white/10 shadow-2xl"
        >
          {/* Sticky Top-Right Close Button */}
          <div className="sticky top-0 z-30 h-0 flex justify-end pointer-events-none">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video modal"
              className="pointer-events-auto mt-3.5 mr-3.5 w-10 h-10 rounded-full bg-black/80 hover:bg-black text-white border border-white/20 shadow-lg backdrop-blur-sm flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Clean HTML5 Video Player Stage (16:9 or 9:16) */}
          <div
            className={
              isVerticalVideo
                ? 'w-full bg-[#09090B] rounded-t-xl overflow-hidden flex flex-col items-center justify-center pt-5 pb-4 sm:pt-7 sm:pb-5 px-4 border-b border-white/10'
                : 'w-full bg-black rounded-t-xl overflow-hidden flex flex-col items-center'
            }
          >
          <div
            className={`relative bg-black overflow-hidden ${
              isVerticalVideo
                ? 'w-full max-w-[320px] sm:max-w-[360px] aspect-[9/16] rounded-lg border border-white/15 shadow-2xl'
                : 'aspect-video w-full'
            }`}
          >
            {!videoError ? (
              <video
                ref={videoRef}
                src={VIDEO_URL}
                poster={project.thumbnailUrl}
                controls
                playsInline
                preload="metadata"
                onError={() => setVideoError(true)}
                aria-label={`${project.title} video`}
                className="w-full h-full object-contain bg-black"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-zinc-400 text-sm">
                <p>Unable to load video stream.</p>
                <button
                  type="button"
                  onClick={() => setVideoError(false)}
                  className="mt-3 px-4 py-2 rounded-md bg-white/10 hover:bg-white/20 text-white text-xs font-semibold cursor-pointer"
                >
                  Retry Video
                </button>
              </div>
            )}
          </div>

          {isPortraitThumb && (
            <button
              type="button"
              onClick={() =>
                descriptionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
              aria-label="Scroll for description"
              className={`mt-4 inline-flex items-center gap-2.5 py-1.5 px-3 text-sm sm:text-base font-semibold tracking-wide text-white hover:text-zinc-200 transition-all duration-300 cursor-pointer ${
                showScrollHint
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-1 pointer-events-none'
              }`}
            >
              <ArrowDown className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-[#E50914] animate-arrow-bob" aria-hidden="true" />
              <span>Scroll for Description</span>
              <ArrowDown className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-[#E50914] animate-arrow-bob" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Project Description, Role & Story Section Below Video */}
        <div ref={descriptionRef} className="p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Left Main Narrative */}
            <div className="lg:col-span-8">
              <div className="text-xs sm:text-sm text-zinc-400 font-mono tabular-nums">
                <span>{project.year}</span>
              </div>

              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {project.title}
              </h2>

              {/* Story */}
              <div className="mt-6 space-y-4 text-sm sm:text-[15px] text-zinc-300 leading-relaxed">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
                    Project Story
                  </h3>
                  <p>{project.story}</p>
                </div>

                <div className="pt-3 border-t border-white/10">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1">
                      Creative Challenge
                    </h4>
                    <p className="text-zinc-300 text-sm leading-relaxed">{project.challenge}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Role, Format, Tools & Pipeline */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="space-y-4 text-sm">
                <div>
                  <span className="text-zinc-400 block text-xs">Role</span>
                  <span className="text-white font-medium">Motion Designer</span>
                </div>

                <div>
                  <span className="text-zinc-400 block text-xs">Format</span>
                  <span className="text-zinc-200 font-medium">
                    {isVerticalVideo ? '9:16 Vertical' : '16:9 Widescreen'}
                  </span>
                </div>

                <div>
                  <span className="text-zinc-400 block text-xs mb-2">Tools & Pipeline</span>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.tools.map((tool) => (
                      <ToolLogo key={tool} tool={tool} />
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  </div>
  );
}
