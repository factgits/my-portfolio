interface ToolLogoProps {
  tool: string;
}

export default function ToolLogo({ tool }: ToolLogoProps) {
  const key = tool.toLowerCase();

  if (key.includes('after effects')) {
    return (
      <div
        title={tool}
        aria-label={tool}
        className="w-9 h-9 rounded-lg bg-[#00005B] border border-[#9999FF]/50 flex items-center justify-center shrink-0"
      >
        <span className="font-sans font-bold text-[13px] tracking-tight text-[#9999FF]">
          Ae
        </span>
      </div>
    );
  }

  if (key.includes('premiere')) {
    return (
      <div
        title={tool}
        aria-label={tool}
        className="w-9 h-9 rounded-lg bg-[#00005B] border border-[#EA77FF]/50 flex items-center justify-center shrink-0"
      >
        <span className="font-sans font-bold text-[13px] tracking-tight text-[#EA77FF]">
          Pr
        </span>
      </div>
    );
  }

  if (key.includes('illustrator')) {
    return (
      <div
        title={tool}
        aria-label={tool}
        className="w-9 h-9 rounded-lg bg-[#330000] border border-[#FF9A00]/50 flex items-center justify-center shrink-0"
      >
        <span className="font-sans font-bold text-[13px] tracking-tight text-[#FF9A00]">
          Ai
        </span>
      </div>
    );
  }

  if (key.includes('cinema 4d')) {
    return (
      <div
        title={tool}
        aria-label={tool}
        className="w-9 h-9 rounded-lg bg-[#0B1E5B] border border-[#60A5FA]/40 flex items-center justify-center shrink-0"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" fill="none" stroke="#93C5FD" strokeWidth="2" />
          <path d="M15.5 8.5a5 5 0 1 0 0 7" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (key.includes('houdini')) {
    return (
      <div
        title={tool}
        aria-label={tool}
        className="w-9 h-9 rounded-lg bg-[#2A1008] border border-[#FF4713]/50 flex items-center justify-center shrink-0"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <path
            d="M12 4a8 8 0 1 1-6.5 3.3A5.5 5.5 0 1 0 15.5 13a3 3 0 1 1-4.5-2.6"
            fill="none"
            stroke="#FF5C28"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  if (key.includes('redshift')) {
    return (
      <div
        title={tool}
        aria-label={tool}
        className="w-9 h-9 rounded-lg bg-[#2B0912] border border-[#F43F5E]/50 flex items-center justify-center shrink-0"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <circle cx="12" cy="12" r="7.5" fill="#E11D48" />
          <path d="M9 7.5a6.5 6.5 0 0 1 7.5 9.5A5.5 5.5 0 0 0 9 7.5z" fill="#18181B" />
        </svg>
      </div>
    );
  }

  if (key.includes('octane')) {
    return (
      <div
        title={tool}
        aria-label={tool}
        className="w-9 h-9 rounded-lg bg-[#111827] border border-[#38BDF8]/45 flex items-center justify-center shrink-0"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <circle cx="12" cy="12" r="7.5" fill="none" stroke="#38BDF8" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="2.8" fill="#FFFFFF" />
        </svg>
      </div>
    );
  }

  if (key.includes('blender')) {
    return (
      <div
        title={tool}
        aria-label={tool}
        className="w-9 h-9 rounded-lg bg-[#241408] border border-[#EA7600]/50 flex items-center justify-center shrink-0"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <circle cx="13" cy="13" r="5" fill="none" stroke="#FB923C" strokeWidth="2.2" />
          <circle cx="13" cy="13" r="2" fill="#38BDF8" />
          <path d="M5 10l6 1M7 6l5 4" stroke="#FB923C" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (key.includes('davinci')) {
    return (
      <div
        title={tool}
        aria-label={tool}
        className="w-9 h-9 rounded-lg bg-[#18181B] border border-white/25 flex items-center justify-center shrink-0"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <circle cx="12" cy="7.5" r="3" fill="#EF4444" />
          <circle cx="8" cy="14.5" r="3" fill="#22C55E" />
          <circle cx="16" cy="14.5" r="3" fill="#3B82F6" />
        </svg>
      </div>
    );
  }

  if (key.includes('nuke')) {
    return (
      <div
        title={tool}
        aria-label={tool}
        className="w-9 h-9 rounded-lg bg-[#221E07] border border-[#FACC15]/50 flex items-center justify-center shrink-0"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="#FACC15" />
          <path d="M12 4.5l3 5h-6l3-5zM5.5 16.5l3-5 3 5h-6zM12.5 16.5l3-5 3 5h-6z" fill="#FACC15" fillOpacity="0.85" />
        </svg>
      </div>
    );
  }

  if (key.includes('cavalry')) {
    return (
      <div
        title={tool}
        aria-label={tool}
        className="w-9 h-9 rounded-lg bg-[#0D1B3E] border border-[#3B82F6]/50 flex items-center justify-center shrink-0"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <path
            d="M15.5 6.5a6.5 6.5 0 1 0 0 11"
            fill="none"
            stroke="#60A5FA"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="15.5" cy="12" r="2" fill="#FFFFFF" />
        </svg>
      </div>
    );
  }

  if (key.includes('figma')) {
    return (
      <div
        title={tool}
        aria-label={tool}
        className="w-9 h-9 rounded-lg bg-[#1E1E24] border border-white/20 flex items-center justify-center shrink-0"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <rect x="7" y="4" width="5" height="5" rx="2.5" fill="#F24E1E" />
          <rect x="12" y="4" width="5" height="5" rx="2.5" fill="#FF7262" />
          <rect x="7" y="9" width="5" height="5" rx="2.5" fill="#A259FF" />
          <circle cx="14.5" cy="11.5" r="2.5" fill="#1ABCFE" />
          <rect x="7" y="14" width="5" height="5" rx="2.5" fill="#0ACF83" />
        </svg>
      </div>
    );
  }

  if (key.includes('rive')) {
    return (
      <div
        title={tool}
        aria-label={tool}
        className="w-9 h-9 rounded-lg bg-[#1F1224] border border-[#EC4899]/50 flex items-center justify-center shrink-0"
      >
        <span className="font-display font-extrabold text-[13px] text-[#F472B6]">
          Rv
        </span>
      </div>
    );
  }

  if (key.includes('mogrt')) {
    return (
      <div
        title={tool}
        aria-label={tool}
        className="w-9 h-9 rounded-lg bg-[#1E1B4B] border border-[#A78BFA]/50 flex items-center justify-center shrink-0"
      >
        <span className="font-mono font-bold text-[11px] text-[#C4B5FD]">
          MG
        </span>
      </div>
    );
  }

  if (key.includes('google flow') || key === 'flow') {
    return (
      <div
        title={tool}
        aria-label={tool}
        className="w-9 h-9 rounded-lg bg-[#0F172A] border border-[#60A5FA]/45 flex items-center justify-center shrink-0"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <path
            d="M4.5 14.5c2-4.5 5-6.5 7.5-2.5s5.5 2 7.5-2.5"
            fill="none"
            stroke="#4285F4"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M4.5 9.5c2 4.5 5 6.5 7.5 2.5s5.5-2 7.5 2.5"
            fill="none"
            stroke="#34A853"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeOpacity="0.85"
          />
          <circle cx="5.5" cy="14" r="1.6" fill="#FBBC05" />
          <circle cx="18.5" cy="10" r="1.6" fill="#EA4335" />
        </svg>
      </div>
    );
  }

  return (
    <div
      title={tool}
      aria-label={tool}
      className="w-9 h-9 rounded-lg bg-zinc-800 border border-white/20 flex items-center justify-center shrink-0"
    >
      <span className="font-sans font-bold text-[11px] text-zinc-200">
        {tool.slice(0, 2).toUpperCase()}
      </span>
    </div>
  );
}
