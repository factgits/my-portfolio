import { useEffect } from 'react';
import { X, Mail, ArrowUpRight } from 'lucide-react';

interface AboutModalProps {
  onClose: () => void;
}

export default function AboutModal({ onClose }: AboutModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Motion designer studio bio and contact"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl rounded-xl bg-[#18181B] border border-white/10 p-6 sm:p-8 shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close studio bio"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <p className="text-xs font-semibold uppercase tracking-wider text-[#E50914]">
          Motion Design Portfolio
        </p>
        <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-white">
          Studio & Creative Direction
        </h2>

        <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
          Independent motion graphics director specializing in brand launch films, 3D CGI lookdev,
          kinetic typography systems, and main title sequences. Every row in this streaming library
          represents a client partnership—click any reel to watch the motion sequence and read the
          creative story behind the frames.
        </p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-5 pt-5 border-t border-white/10 text-sm">
          <div>
            <span className="text-xs text-zinc-400 block">Disciplines</span>
            <span className="text-white font-medium">3D Motion · Title Design · FUI</span>
          </div>
          <div>
            <span className="text-xs text-zinc-400 block">Primary Stack</span>
            <span className="text-white font-medium">Cinema 4D · Houdini · After Effects</span>
          </div>
          <div>
            <span className="text-xs text-zinc-400 block">Availability</span>
            <span className="text-white font-medium">Q1 / Q2 Bookings Open</span>
          </div>
        </div>

        <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <a
            href="mailto:hello@reelflix-motion.studio"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-white text-[#141414] font-semibold text-sm hover:bg-zinc-200 transition-colors"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>hello@reelflix-motion.studio</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm text-zinc-300 hover:text-white transition-colors cursor-pointer"
          >
            Back to Library
          </button>
        </div>
      </div>
    </div>
  );
}
