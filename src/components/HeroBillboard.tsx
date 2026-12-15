import { useState } from 'react';
import { Play } from 'lucide-react';
import { MotionProject } from '../data/portfolioData';
import ProceduralMotionCanvas from './ProceduralMotionCanvas';

const HERO_HEADER_IMAGE = '/assets/aistudio/WhatsApp_Image_2026-11-23_at_13.05.56_3440b6da.jpeg';

interface HeroBillboardProps {
  project: MotionProject;
  onPlay: (project: MotionProject) => void;
}

export default function HeroBillboard({ project, onPlay }: HeroBillboardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="relative w-full min-h-[520px] sm:min-h-[580px] lg:min-h-[640px] flex items-end overflow-hidden bg-[#141414]">
      {/* Hero Header Backdrop */}
      <div className="absolute inset-0">
        {!imgFailed ? (
          <img
            src={HERO_HEADER_IMAGE}
            alt="Motion designer hero backdrop"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <ProceduralMotionCanvas
            project={project}
            isPlaying={true}
            progress={0.15}
            speed={0.65}
            ambientMode={true}
          />
        )}
      </div>

      {/* Measured contrast scrims */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/75 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/40 to-black/35"
      />

      {/* Foreground Bio Content */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pb-14 sm:pb-20 pt-28">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-semibold tracking-wide uppercase text-[#E50914] mb-3">
            Motion Designer · Jakarta, Indonesia
          </p>

          <h1
            className="font-display text-3xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-white leading-[1.06]"
            style={{ textWrap: 'balance' }}
          >
            Crafting Kinetic Stories for Brands & Screens
          </h1>

          <p className="mt-4 text-sm sm:text-base text-zinc-200/95 leading-relaxed max-w-xl">
            I’m an independent motion designer focused on kinetic typography, 3D product animation,
            and vertical social campaigns across consumer brands, fintech, and entertainment.
            Browse the shelves below to watch each reel and explore the story behind every project.
          </p>

          {/* Primary Action */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onPlay(project)}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-md bg-white text-[#141414] font-semibold text-sm sm:text-base hover:bg-zinc-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              <span>Watch Showreel</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
