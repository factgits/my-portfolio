import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { MotionProject } from '../data/portfolioData';
import ProceduralMotionCanvas from './ProceduralMotionCanvas';
import heroBackdropImg from '../assets/images/hero_motion_backdrop_1797350640228.jpg';

interface HeroBillboardProps {
  project: MotionProject;
}

export default function HeroBillboard({ project }: HeroBillboardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="relative w-full min-h-[520px] sm:min-h-[580px] lg:min-h-[640px] flex items-end overflow-hidden bg-[#141414]">
      {/* Hero Header Backdrop */}
      <div className="absolute inset-0">
        {!imgFailed ? (
          <img
            src={heroBackdropImg}
            alt="Abstract kinetic 3D motion ribbons hero backdrop"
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
          <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold tracking-wide uppercase text-[#E50914] mb-3">
            <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
            <span>Yogyakarta, Indonesia</span>
          </p>

          <h1
            className="font-display text-3xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-white leading-[1.06]"
            style={{ textWrap: 'balance' }}
          >
            Safir Aksel Wandowo
          </h1>

          <p className="mt-4 text-sm sm:text-base text-zinc-200/95 leading-relaxed max-w-xl">
            I&apos;m a motion graphic designer while currently studying Film at Indonesian Institute
            of Arts.
          </p>

          {/* Small Role Boxes */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <div className="px-3 py-1.5 rounded-md bg-white/10 border border-white/20 text-xs font-semibold text-zinc-100 select-none">
              Motion Designer
            </div>
            <div className="px-3 py-1.5 rounded-md bg-white/10 border border-white/20 text-xs font-semibold text-zinc-100 select-none">
              Editor
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
