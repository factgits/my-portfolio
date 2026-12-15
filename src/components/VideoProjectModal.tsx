import { useEffect, useRef, useState } from 'react';
import {
  X,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { MotionProject } from '../data/portfolioData';
import ProceduralMotionCanvas from './ProceduralMotionCanvas';
import ToolLogo from './ToolLogo';

interface VideoProjectModalProps {
  project: MotionProject;
  onClose: () => void;
}

function formatSeconds(sec: number): string {
  const whole = Math.max(0, Math.floor(sec));
  const m = Math.floor(whole / 60);
  const s = whole % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function VideoProjectModal({
  project,
  onClose,
}: VideoProjectModalProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [speed, setSpeed] = useState<number>(1);
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const playerWrapperRef = useRef<HTMLDivElement | null>(null);
  const modalBodyRef = useRef<HTMLDivElement | null>(null);

  // Reset player state when switching projects
  useEffect(() => {
    setProgress(0);
    setIsPlaying(true);
    setSpeed(1);
    if (modalBodyRef.current) {
      modalBodyRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [project]);

  // Close on Escape and spacebar play/pause
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === ' ' && document.activeElement?.tagName !== 'BUTTON') {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const toggleFullscreen = async () => {
    if (!playerWrapperRef.current) return;
    if (!document.fullscreenElement) {
      try {
        await playerWrapperRef.current.requestFullscreen();
        setIsFullscreen(true);
      } catch {
        setIsFullscreen(false);
      }
    } else {
      await document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const currentSeconds = progress * project.durationSeconds;
  const isVerticalVideo = project.videoAspect === '9:16';

  const cycleSpeed = () => {
    setSpeed((prev) => (prev === 1 ? 0.5 : prev === 0.5 ? 1.5 : 1));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} video player and case study`}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/85 backdrop-blur-sm overflow-y-auto p-0 sm:p-6 lg:p-10"
      onClick={onClose}
    >
      <div
        ref={modalBodyRef}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl bg-[#18181B] sm:rounded-xl overflow-hidden border border-white/10 shadow-2xl my-auto"
      >
        {/* Top Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close video modal"
          className="absolute top-3.5 right-3.5 z-30 w-10 h-10 rounded-full bg-black/75 hover:bg-black text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Mockup Interactive Video Player Stage (16:9 or 9:16) */}
        <div
          className={
            isVerticalVideo
              ? 'w-full bg-[#09090B] flex items-center justify-center py-5 sm:py-7 px-4 border-b border-white/10'
              : 'w-full bg-black'
          }
        >
          <div
            ref={playerWrapperRef}
            className={`relative bg-black select-none group overflow-hidden ${
              isVerticalVideo
                ? 'w-full max-w-[300px] sm:max-w-[330px] aspect-[9/16] rounded-lg border border-white/15 shadow-2xl'
                : 'aspect-video w-full'
            }`}
          >
            <ProceduralMotionCanvas
              project={project}
              isPlaying={isPlaying}
              progress={progress}
              speed={speed}
              onTick={setProgress}
            />

            {/* Click canvas center to toggle play/pause */}
            <button
              type="button"
              aria-label={isPlaying ? 'Pause reel' : 'Play reel'}
              onClick={() => setIsPlaying((p) => !p)}
              className="absolute inset-0 z-10 flex items-center justify-center cursor-pointer"
            >
              {!isPlaying && (
                <span className="w-16 h-16 rounded-full bg-white/95 text-[#141414] flex items-center justify-center shadow-xl">
                  <Play className="w-7 h-7 fill-current ml-0.5" aria-hidden="true" />
                </span>
              )}
            </button>

          {/* Bottom Player Controls Scrim */}
          <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/95 via-black/65 to-transparent pt-10 pb-3.5 px-4 sm:px-6">
            {/* Interactive Scrubbing Timeline */}
            <div className="relative flex items-center mb-3">
              <input
                type="range"
                min={0}
                max={1}
                step={0.001}
                value={progress}
                aria-label="Seek video timeline"
                onChange={(e) => setProgress(parseFloat(e.target.value))}
                className="w-full h-1.5 accent-[#E50914] bg-white/25 rounded-lg cursor-pointer"
              />
            </div>

            {/* Control Row */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                  className="w-9 h-9 rounded-md hover:bg-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setProgress(0);
                    setIsPlaying(true);
                  }}
                  aria-label="Restart video"
                  className="w-9 h-9 rounded-md hover:bg-white/15 text-zinc-200 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setIsMuted((m) => !m)}
                  aria-label={isMuted ? 'Unmute audio preview' : 'Mute audio'}
                  className="w-9 h-9 rounded-md hover:bg-white/15 text-zinc-200 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>

                <span className="font-mono text-xs sm:text-sm tabular-nums text-zinc-200 ml-1">
                  {formatSeconds(currentSeconds)}{' '}
                  <span className="text-zinc-500">/ {project.duration}</span>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={cycleSpeed}
                  aria-label="Change playback speed"
                  className="px-2.5 py-1 rounded text-xs font-mono tabular-nums text-zinc-200 hover:text-white bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
                >
                  {speed}x
                </button>

                <button
                  type="button"
                  onClick={toggleFullscreen}
                  aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                  className="w-9 h-9 rounded-md hover:bg-white/15 text-zinc-200 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  {isFullscreen ? (
                    <Minimize2 className="w-4 h-4" />
                  ) : (
                    <Maximize2 className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>
          </div>
        </div>

        {/* Project Description, Role & Story Section Below Video */}
        <div className="p-6 sm:p-8 lg:p-10">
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-white/10">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1">
                      Creative Challenge
                    </h4>
                    <p className="text-zinc-300 text-sm leading-relaxed">{project.challenge}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1">
                      Outcome & Impact
                    </h4>
                    <p className="text-zinc-300 text-sm leading-relaxed">{project.outcome}</p>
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
  );
}
