import { useState } from 'react';
import { MotionProject } from '../data/portfolioData';

interface ThumbnailArtProps {
  project: MotionProject;
}

export default function ThumbnailArt({ project }: ThumbnailArtProps) {
  const { style, accentColor, secondaryColor, bgTone, title, brandName, thumbnailAspect, thumbnailUrl } = project;
  const isPortrait = thumbnailAspect === '3:4';
  const [imgError, setImgError] = useState(false);

  const showCustomImage = Boolean(thumbnailUrl && !imgError);

  return (
    <div
      className="relative w-full h-full overflow-hidden select-none"
      style={{ backgroundColor: bgTone }}
    >
      {showCustomImage ? (
        <img
          src={thumbnailUrl}
          alt={title}
          onError={() => setImgError(true)}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      ) : (
        <>
          {/* Radial ambient glow */}
          <div
            className="absolute inset-0 opacity-55 transition-opacity duration-300 group-hover:opacity-80"
            style={{
              background: isPortrait
                ? `radial-gradient(circle at 50% 38%, ${accentColor}44 0%, ${secondaryColor}18 45%, transparent 78%)`
                : `radial-gradient(circle at 68% 36%, ${accentColor}44 0%, ${secondaryColor}18 45%, transparent 78%)`,
            }}
          />

          {/* Bespoke Motion Style Artwork */}
          {style === 'wireframe-3d' && (
        <svg
          viewBox="0 0 320 180"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full opacity-90 transition-transform duration-500 ease-out group-hover:scale-105"
          aria-hidden="true"
        >
          <g transform={isPortrait ? 'translate(160, 82)' : 'translate(210, 92)'}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <ellipse
                key={i}
                cx="0"
                cy="0"
                rx={36 + i * 13}
                ry={18 + i * 7}
                transform={`rotate(${i * 18 - 25})`}
                fill="none"
                stroke={i % 2 === 0 ? accentColor : '#FFFFFF'}
                strokeOpacity={i % 2 === 0 ? 0.75 : 0.25}
                strokeWidth={i === 2 ? 1.8 : 0.9}
              />
            ))}
            <circle cx="0" cy="0" r="4" fill={accentColor} />
          </g>
          <line x1="20" y1="145" x2="155" y2="145" stroke="white" strokeOpacity="0.2" strokeWidth="1" />
        </svg>
      )}

      {style === 'aero-particles' && (
        <svg
          viewBox="0 0 320 180"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full opacity-90 transition-transform duration-500 ease-out group-hover:scale-105"
          aria-hidden="true"
        >
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const y = 32 + i * 16;
            return (
              <path
                key={i}
                d={`M -10 ${y} Q 110 ${y - 26 + i * 5}, 185 ${90 + (i - 3.5) * 6} T 330 ${y}`}
                fill="none"
                stroke={i % 3 === 0 ? secondaryColor : accentColor}
                strokeOpacity={0.35 + (i % 3) * 0.22}
                strokeWidth={i === 3 || i === 4 ? 2 : 1.1}
              />
            );
          })}
        </svg>
      )}

      {style === 'sonic-waves' && (
        <svg
          viewBox="0 0 320 180"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full opacity-90 transition-transform duration-500 ease-out group-hover:scale-105"
          aria-hidden="true"
        >
          <g transform={isPortrait ? 'translate(-55, -8)' : undefined}>
            <circle
              cx="215"
              cy="88"
              r="52"
              fill="none"
              stroke={accentColor}
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            <circle
              cx="215"
              cy="88"
              r="34"
              fill="none"
              stroke={secondaryColor}
              strokeOpacity="0.65"
              strokeWidth="1.5"
            />
            {Array.from({ length: 22 }).map((_, i) => {
              const h = 18 + Math.abs(Math.sin(i * 0.65)) * 58;
              return (
                <rect
                  key={i}
                  x={128 + i * 8}
                  y={88 - h / 2}
                  width="3.5"
                  height={h}
                  rx="1.5"
                  fill={i % 2 === 0 ? accentColor : secondaryColor}
                  fillOpacity="0.78"
                />
              );
            })}
          </g>
        </svg>
      )}

      {style === 'kinetic-type' && (
        <div
          className="absolute inset-0 flex flex-col justify-center gap-1 -rotate-6 scale-110 opacity-30 transition-transform duration-500 group-hover:scale-115"
          aria-hidden="true"
        >
          {[0, 1, 2].map((row) => (
            <div
              key={row}
              className="font-display font-extrabold text-2xl tracking-tight whitespace-nowrap leading-none"
              style={{ color: row === 1 ? accentColor : '#FFFFFF' }}
            >
              {brandName.toUpperCase()} · {title.toUpperCase()} · {brandName.toUpperCase()}
            </div>
          ))}
        </div>
      )}

      {style === 'luxury-monolith' && (
        <svg
          viewBox="0 0 320 180"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full opacity-90 transition-transform duration-500 ease-out group-hover:scale-105"
          aria-hidden="true"
        >
          {[0, 1, 2, 3, 4].map((i) => {
            const x = (isPortrait ? 94 : 148) + i * 28;
            const h = 68 + (i % 2 === 0 ? 30 : -10);
            const y = 90 - h / 2 + (i - 2) * 5;
            return (
              <rect
                key={i}
                x={x}
                y={y}
                width="20"
                height={h}
                fill={i === 2 ? accentColor : '#FFFFFF'}
                fillOpacity={i === 2 ? 0.28 : 0.1}
                stroke="#FFFFFF"
                strokeOpacity="0.28"
                strokeWidth="0.8"
              />
            );
          })}
        </svg>
      )}

      {style === 'hud-telemetry' && (
        <svg
          viewBox="0 0 320 180"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full opacity-90 transition-transform duration-500 ease-out group-hover:scale-105"
          aria-hidden="true"
        >
          <g transform={isPortrait ? 'translate(160, 82)' : 'translate(215, 88)'}>
            <circle
              cx="0"
              cy="0"
              r="52"
              fill="none"
              stroke={accentColor}
              strokeOpacity="0.7"
              strokeWidth="1.5"
              strokeDasharray="8 6"
            />
            <circle
              cx="0"
              cy="0"
              r="34"
              fill="none"
              stroke={secondaryColor}
              strokeOpacity="0.6"
              strokeWidth="1.2"
            />
            <line x1="-64" y1="0" x2="-42" y2="0" stroke="#FFFFFF" strokeOpacity="0.45" />
            <line x1="42" y1="0" x2="64" y2="0" stroke="#FFFFFF" strokeOpacity="0.45" />
            <line x1="0" y1="-64" x2="0" y2="-42" stroke="#FFFFFF" strokeOpacity="0.45" />
            <line x1="0" y1="42" x2="0" y2="64" stroke="#FFFFFF" strokeOpacity="0.45" />
          </g>
        </svg>
      )}
        </>
      )}

      {/* Subtle architectural frame lines */}
      <div
        className={
          showCustomImage
            ? 'absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent'
            : 'absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/15'
        }
      />

      {/* Bottom Title Lockup */}
      <div className="absolute bottom-3 left-3 right-3">
        <h3 className="font-display text-sm sm:text-[15px] font-bold leading-snug text-white line-clamp-1">
          {project.title}
        </h3>
      </div>
    </div>
  );
}
