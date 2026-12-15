import { Briefcase, GraduationCap, Mail, Sparkles } from 'lucide-react';
import ToolLogo from './ToolLogo';

const CORE_TOOLS = [
  'After Effects',
  'Premiere Pro',
  'Google Flow',
  'Cinema 4D',
  'DaVinci Resolve',
  'Figma',
];

const EXPERIENCE_ITEMS = [
  {
    period: '2024 — Present',
    role: 'Freelance Motion Graphic Designer & Video Editor',
    organization: 'Independent / Agency Collaborations',
    summary:
      'Delivering 9:16 vertical campaigns, kinetic typography reels, and parallax-heavy 2.5D/3D motion sequences using After Effects scripting, Premiere Pro editing, and AI-assisted motion workflows.',
    clients: 'Dermatix · Ogilvy Agency · BTN · Wonderful Indonesia',
  },
  {
    period: '2023 — Present',
    role: 'Commercial & Brand Motion Designer',
    organization: 'Brand & Digital Campaigns',
    summary:
      'Designed and animated multi-format product launches, social countdowns, financial explainers, and high-energy launch reels tailored for consumer brands and national institutions.',
    clients: 'The Longest Wait · Ovaltine · Marugame Udon · iQOO · BPJS Ketenagakerjaan · BSI',
  },
];

const CAPABILITIES = [
  {
    title: 'Motion Graphics & Parallax',
    detail: '2.5D camera rigs, multi-layer parallax compositing, and expression-driven After Effects scripts.',
  },
  {
    title: 'Video Editing & Pacing',
    detail: 'Narrative cuts, sound-synced rhythm edits, and social cutdowns in Premiere Pro.',
  },
  {
    title: 'Multi-Aspect Delivery',
    detail: 'Native 9:16 vertical social reels, 3:4 feed formats, and 16:9 widescreen deliverables.',
  },
  {
    title: 'Film Craft Foundation',
    detail: 'Cinematography, framing, visual storytelling, and editorial structure from film studies.',
  },
];

export default function CvPage() {
  return (
    <>
      {/* Top CV Header — matches Freelance Works header structure */}
      <section
        aria-label="Curriculum Vitae Header"
        className="pt-24 pb-6 border-b border-white/10 bg-gradient-to-b from-[#1A1A20] to-[#141414]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Safir Aksel Wandowo
          </h1>

          <p className="mt-3 text-sm sm:text-base text-zinc-300 max-w-2xl leading-relaxed">
            I&apos;m a motion graphic designer while currently studying Film at Indonesian Institute
            of Arts. Focused on expressive parallax compositing, scripted motion systems, and
            narrative-driven editing for brands, agencies, and digital campaigns.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs sm:text-sm">
            <a
              href="mailto:safirakselw@gmail.com"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white text-[#141414] font-semibold hover:bg-zinc-200 transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>safirakselw@gmail.com</span>
            </a>
          </div>
        </div>
      </section>

      {/* Main CV Body */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 mt-6 pb-16 space-y-8">
        {/* Experience & Education Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Experience Column */}
          <section aria-label="Experience" className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-2.5 pb-2 border-b border-white/10">
              <Briefcase className="w-4 h-4 text-[#E50914]" aria-hidden="true" />
              <h2 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight">
                Experience
              </h2>
            </div>

            <div className="space-y-6">
              {EXPERIENCE_ITEMS.map((item) => (
                <article
                  key={item.role}
                  className="p-5 rounded-xl bg-[#18181D] border border-white/10 space-y-2"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-base sm:text-lg font-bold text-white">
                      {item.role}
                    </h3>
                    <span className="font-mono text-xs tabular-nums text-zinc-400">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-[#E50914]">
                    {item.organization}
                  </p>
                  <p className="text-sm text-zinc-300 leading-relaxed">{item.summary}</p>
                  <p className="pt-2 text-xs text-zinc-400 border-t border-white/10">
                    <span className="text-zinc-500 uppercase tracking-wider font-semibold mr-2">
                      Selected Clients:
                    </span>
                    {item.clients}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* Education & Tools Column */}
          <div className="lg:col-span-5 space-y-8">
            <section aria-label="Education" className="space-y-4">
              <div className="flex items-center gap-2.5 pb-2 border-b border-white/10">
                <GraduationCap className="w-4 h-4 text-[#E50914]" aria-hidden="true" />
                <h2 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight">
                  Education
                </h2>
              </div>

              <div className="p-5 rounded-xl bg-[#18181D] border border-white/10 space-y-1.5">
                <span className="font-mono text-xs tabular-nums text-zinc-400 block">
                  Current Studies
                </span>
                <h3 className="font-display text-base sm:text-lg font-bold text-white">
                  Indonesian Institute of Arts (ISI Yogyakarta)
                </h3>
                <p className="text-sm text-zinc-300">Film Studies</p>
                <p className="text-xs text-zinc-400 leading-relaxed pt-1">
                  Exploring narrative cinema, directing, visual rhythm, and post-production workflows.
                </p>
              </div>
            </section>

            <section aria-label="Tools and Pipeline" className="space-y-4">
              <div className="flex items-center gap-2.5 pb-2 border-b border-white/10">
                <Sparkles className="w-4 h-4 text-[#E50914]" aria-hidden="true" />
                <h2 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight">
                  Tools &amp; Pipeline
                </h2>
              </div>

              <div className="p-5 rounded-xl bg-[#18181D] border border-white/10 grid grid-cols-2 gap-3.5">
                {CORE_TOOLS.map((tool) => (
                  <div key={tool} className="flex items-center gap-3 min-w-0">
                    <ToolLogo tool={tool} />
                    <span className="text-xs sm:text-sm font-medium text-zinc-200 truncate">
                      {tool}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Core Capabilities */}
        <section aria-label="Capabilities" className="space-y-4">
          <div className="pb-2 border-b border-white/10">
            <h2 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight">
              Core Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.title}
                className="p-4 sm:p-5 rounded-xl bg-[#18181D] border border-white/10"
              >
                <h3 className="font-display text-sm sm:text-base font-bold text-white">
                  {cap.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {cap.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
