export type MotionStyle =
  | 'kinetic-type'
  | 'wireframe-3d'
  | 'sonic-waves'
  | 'aero-particles'
  | 'luxury-monolith'
  | 'hud-telemetry';

export type DisciplineCategory =
  | 'All'
  | '3D & CGI'
  | 'Kinetic Type'
  | 'Title Design'
  | 'HUD & UI Motion';

export interface ProjectChapter {
  timecode: string;
  title: string;
  detail: string;
}

export interface MotionProject {
  id: string;
  brandId: string;
  brandName: string;
  title: string;
  subtitle: string;
  year: string;
  duration: string;
  durationSeconds: number;
  resolution: string;
  role: string;
  category: Exclude<DisciplineCategory, 'All'>;
  style: MotionStyle;
  accentColor: string;
  secondaryColor: string;
  bgTone: string;
  story: string;
  challenge: string;
  outcome: string;
  tools: string[];
  deliverables: string[];
  credits: { label: string; value: string }[];
  chapters: ProjectChapter[];
  thumbnailAspect?: '16:9' | '3:4';
  videoAspect?: '16:9' | '9:16';
  thumbnailUrl?: string;
  clientName?: string;
  featured?: boolean;
  tagLabel?: string;
}

export interface BrandRowData {
  id: string;
  brandName: string;
  rowTitle: string;
  rowSubtitle: string;
  accentColor?: string;
  thumbnailAspect?: '16:9' | '3:4';
  subClients?: string[];
  projects: MotionProject[];
}

export const PORTFOLIO_BRANDS: BrandRowData[] = [
  {
    id: 'dermatix',
    brandName: 'Dermatix',
    rowTitle: 'Dermatix',
    rowSubtitle: '',
    accentColor: '#10B981',
    thumbnailAspect: '3:4',
    projects: [
      {
        id: 'dermatix-ultra-barrier',
        brandId: 'dermatix',
        brandName: 'Dermatix',
        title: '1000 Untold Stories: Phase 2',
        subtitle: 'Vertical social reel visualizing protective CPX silicone film',
        year: '2026',
        duration: '00:30',
        durationSeconds: 30,
        resolution: '1080×1920 · 60fps',
        role: 'Lead Motion & 3D Designer',
        category: '3D & CGI',
        style: 'aero-particles',
        accentColor: '#10B981',
        secondaryColor: '#34D399',
        bgTone: '#0A1512',
        thumbnailAspect: '3:4',
        videoAspect: '9:16',
        thumbnailUrl: 'https://pub-8e2d170bf11a43538877fbdb341720c9.r2.dev/thumbnail_phase2.jpeg',
        story:
          'Created motion for Phase 2 of 1000 Untold Stories campaign by Dermatix',
        challenge:
          'Parallax was heavily used so using 3d and scripts was a huge challenge.',
        outcome:
          'Rolled out across Instagram Reels and TikTok healthcare creator campaigns across Southeast Asia.',
        tools: ['After Effects', 'Premiere Pro', 'Google Flow'],
        deliverables: ['30s 9:16 Hero Reel', '3:4 Feed Cutdowns'],
        credits: [
          { label: 'Client', value: 'Dermatix' },
          { label: 'Role', value: 'Lead Motion & 3D Designer' },
          { label: 'Format', value: '9:16 Vertical Video' },
          { label: 'Thumbnails', value: '3:4 Portrait Grid' },
        ],
        chapters: [
          { timecode: '00:00', title: 'Surface Application', detail: 'Translucent gel sweep across micro-textured plane.' },
          { timecode: '00:12', title: 'Moisture Seal', detail: 'Breathable barrier lattice locking hydration inside.' },
          { timecode: '00:22', title: 'Hero Tube Lockup', detail: 'Clean studio rim-lit packshot reveal.' },
        ],
      },
      {
        id: 'dermatix-acne-spot-care',
        brandId: 'dermatix',
        brandName: 'Dermatix',
        title: 'Acne Spot Care: Clear in Motion',
        subtitle: 'Snappy 9:16 kinetic typography & daily recovery timeline',
        year: '2026',
        duration: '00:24',
        durationSeconds: 24,
        resolution: '1080×1920 · 60fps',
        role: 'Motion Graphics Designer',
        category: 'Kinetic Type',
        style: 'kinetic-type',
        accentColor: '#38BDF8',
        secondaryColor: '#FFFFFF',
        bgTone: '#0B131A',
        thumbnailAspect: '3:4',
        videoAspect: '9:16',
        story:
          'High-retention vertical motion ad built around punchy 2-beat kinetic typography and rapid day-by-day recovery markers tailored for Gen-Z skincare audiences.',
        challenge:
          'Keeping compliance-approved skincare claims crisp, readable, and energetic inside safe mobile UI zones.',
        outcome:
          'Delivered 6 localized 9:16 cutdowns with modular editable After Effects text rigs.',
        tools: ['After Effects', 'Illustrator', 'MOGRT'],
        deliverables: ['24s 9:16 Reel', '6 Localized Cutdowns'],
        credits: [
          { label: 'Client', value: 'Dermatix Acne Care' },
          { label: 'Role', value: 'Motion Graphics Designer' },
          { label: 'Format', value: '9:16 Vertical' },
          { label: 'Runtime', value: '00:24 · 60fps' },
        ],
        chapters: [
          { timecode: '00:00', title: 'Hook Beat', detail: 'Bold typographic slam synced to 128 BPM track.' },
          { timecode: '00:11', title: 'Dark Mark Fade', detail: 'Split-wipe progression showing tone clarity.' },
        ],
      },
      {
        id: 'dermatix-cpx-vitamin-c',
        brandId: 'dermatix',
        brandName: 'Dermatix',
        title: 'CPX & Vitamin C Ester Breakdown',
        subtitle: 'Clinical ingredient HUD & molecular motion infographic',
        year: '2025',
        duration: '00:35',
        durationSeconds: 35,
        resolution: '1080×1920 · 60fps',
        role: 'FUI & Motion Designer',
        category: 'HUD & UI Motion',
        style: 'hud-telemetry',
        accentColor: '#F59E0B',
        secondaryColor: '#10B981',
        bgTone: '#13120D',
        thumbnailAspect: '3:4',
        videoAspect: '9:16',
        story:
          'Designed an educational vertical explainer breaking down dual-action CPX silicone technology and Vitamin C Ester photoprotection using clean laboratory reticles and tabular callouts.',
        challenge:
          'Making pharmaceutical active-ingredient data feel light, modern, and effortless to digest on a phone screen.',
        outcome:
          'Used by dermatology clinic digital displays and paid social retargeting.',
        tools: ['After Effects', 'Cavalry', 'Cinema 4D'],
        deliverables: ['35s Clinical Explainer', 'Clinic Display Loop'],
        credits: [
          { label: 'Client', value: 'Dermatix Clinical' },
          { label: 'Role', value: 'FUI & Motion Designer' },
          { label: 'Format', value: '9:16 Vertical' },
          { label: 'Focus', value: 'Ingredient Education' },
        ],
        chapters: [
          { timecode: '00:00', title: 'Dual Active Scan', detail: 'Circular HUD locking onto skin cross-section.' },
          { timecode: '00:18', title: 'UV & Tone Shield', detail: 'Vitamin C Ester vector shield animation.' },
        ],
      },
      {
        id: 'dermatix-scar-ritual',
        brandId: 'dermatix',
        brandName: 'Dermatix',
        title: 'Scar Recovery Daily Ritual',
        subtitle: 'Soft organic wave transitions & AM/PM routine loop',
        year: '2025',
        duration: '00:28',
        durationSeconds: 28,
        resolution: '1080×1920 · 60fps',
        role: 'Motion & Lighting Artist',
        category: '3D & CGI',
        style: 'sonic-waves',
        accentColor: '#2DD4BF',
        secondaryColor: '#A7F3D0',
        bgTone: '#0B1615',
        thumbnailAspect: '3:4',
        videoAspect: '9:16',
        story:
          'A calm, tactile vertical film guiding post-procedure patients through a twice-daily 8-week consistency ritual using rhythmic harmonic waves and soft morning-to-evening lighting shifts.',
        challenge:
          'Conveying patience and steady healing progress without clinical coldness.',
        outcome:
          'Embedded inside post-care QR guides and digital pharmacy campaigns.',
        tools: ['Blender', 'After Effects', 'DaVinci Resolve'],
        deliverables: ['28s 9:16 Loop', '3:4 Thumbnail Set'],
        credits: [
          { label: 'Client', value: 'Dermatix' },
          { label: 'Role', value: 'Motion & Lighting Artist' },
          { label: 'Format', value: '9:16 Vertical' },
          { label: 'Cadence', value: 'AM / PM Routine' },
        ],
        chapters: [
          { timecode: '00:00', title: 'Morning Pulse', detail: 'Warm daylight gradient & smooth pea-size dose cue.' },
          { timecode: '00:14', title: 'Evening Calm', detail: 'Cool dusk transition & 8-week consistency marker.' },
        ],
      },
      {
        id: 'dermatix-gentle-kids',
        brandId: 'dermatix',
        brandName: 'Dermatix',
        title: 'Gentle Care: Active Play Edition',
        subtitle: 'Playful modular motion cards & 3D shield study',
        year: '2025',
        duration: '00:20',
        durationSeconds: 20,
        resolution: '1080×1920 · 60fps',
        role: 'Motion Designer',
        category: '3D & CGI',
        style: 'wireframe-3d',
        accentColor: '#FB923C',
        secondaryColor: '#38BDF8',
        bgTone: '#15110E',
        thumbnailAspect: '3:4',
        videoAspect: '9:16',
        story:
          'Short-form vertical reel aimed at parents, using buoyant 3D wireframe rings and friendly motion pacing to highlight quick-dry, non-greasy application before playtime.',
        challenge:
          'Communicating fast-drying comfort within the first 3 seconds of a vertical feed impression.',
        outcome:
          'Achieved strong 3-second thumb-stop rates across family lifestyle channels.',
        tools: ['Cinema 4D', 'After Effects'],
        deliverables: ['20s Vertical Spot', 'Social Cutdowns'],
        credits: [
          { label: 'Client', value: 'Dermatix Family' },
          { label: 'Role', value: 'Motion Designer' },
          { label: 'Format', value: '9:16 Vertical' },
          { label: 'Duration', value: '00:20' },
        ],
        chapters: [
          { timecode: '00:00', title: 'Fast-Dry Hook', detail: 'Instant bounce ring animation in frame 1.' },
          { timecode: '00:10', title: 'All-Day Shield', detail: 'Protective wireframe dome wrapping product.' },
        ],
      },
    ],
  },
  {
    id: 'the-longest-wait',
    brandName: 'The Longest Wait',
    rowTitle: 'The Longest Wait',
    rowSubtitle: '',
    accentColor: '#EF4444',
    thumbnailAspect: '3:4',
    projects: [
      {
        id: 'tlw-main-teaser',
        brandId: 'the-longest-wait',
        brandName: 'The Longest Wait',
        title: 'The Longest Wait: Official Teaser',
        subtitle: '9:16 vertical motion poster & kinetic title reveal',
        year: '2026',
        duration: '00:45',
        durationSeconds: 45,
        resolution: '1080×1920 · 60fps',
        role: 'Lead Motion Director',
        category: 'Title Design',
        style: 'wireframe-3d',
        accentColor: '#E50914',
        secondaryColor: '#F59E0B',
        bgTone: '#111113',
        thumbnailAspect: '3:4',
        videoAspect: '9:16',
        featured: true,
        tagLabel: 'Featured Film',
        story:
          'Directed the vertical launch teaser and animated title identity for The Longest Wait—blending atmospheric 3D light shifts, slow countdown typography, and subtle film grain tailored for mobile premiere feeds.',
        challenge:
          'Building cinematic tension and emotional pacing within a tall 9:16 social frame without relying on wide-angle landscapes.',
        outcome:
          'Served as the centerpiece pre-launch reel across Instagram Reels and TikTok, driving high anticipation ahead of premiere week.',
        tools: ['Cinema 4D', 'Redshift', 'After Effects'],
        deliverables: ['45s 9:16 Vertical Teaser', 'Animated Title Lockups'],
        credits: [
          { label: 'Project', value: 'The Longest Wait' },
          { label: 'Role', value: 'Lead Motion Director' },
          { label: 'Format', value: '9:16 Vertical Video' },
          { label: 'Thumbnails', value: '3:4 Portrait Grid' },
        ],
        chapters: [
          { timecode: '00:00', title: 'Opening Silence', detail: 'Subtle orbital wireframe emerging from dark grain.' },
          { timecode: '00:18', title: 'Title Reveal', detail: 'Stacked editorial typography locking into center frame.' },
        ],
      },
      {
        id: 'tlw-countdown-stings',
        brandId: 'the-longest-wait',
        brandName: 'The Longest Wait',
        title: 'Countdown Stings Series',
        subtitle: 'Kinetic day-by-day release reminders in 9:16',
        year: '2026',
        duration: '00:22',
        durationSeconds: 22,
        resolution: '1080×1920 · 60fps',
        role: 'Motion Designer',
        category: 'Kinetic Type',
        style: 'kinetic-type',
        accentColor: '#F59E0B',
        secondaryColor: '#FFFFFF',
        bgTone: '#141210',
        thumbnailAspect: '3:4',
        videoAspect: '9:16',
        story:
          'Crafted a 5-part vertical countdown series leading up to launch day, pairing bold ticking numerals with rhythmic typographic wipes synced to a metronome pulse.',
        challenge:
          'Keeping each daily cut distinct while maintaining one unified visual signature.',
        outcome:
          'Published daily across creator and partner channels throughout premiere week.',
        tools: ['After Effects', 'Cavalry'],
        deliverables: ['5 Vertical Countdown Cuts', 'Editable Type Rig'],
        credits: [
          { label: 'Project', value: 'The Longest Wait' },
          { label: 'Role', value: 'Motion Designer' },
          { label: 'Format', value: '9:16 Vertical' },
          { label: 'Count', value: '5 Daily Reels' },
        ],
        chapters: [
          { timecode: '00:00', title: 'Numeral Drop', detail: 'Heavy serif countdown snapping to beat.' },
        ],
      },
      {
        id: 'tlw-character-cards',
        brandId: 'the-longest-wait',
        brandName: 'The Longest Wait',
        title: 'Character Motion Posters',
        subtitle: 'Parallax portrait cards & lower-third credits',
        year: '2026',
        duration: '00:30',
        durationSeconds: 30,
        resolution: '1080×1920 · 60fps',
        role: '3D & Compositing Artist',
        category: '3D & CGI',
        style: 'luxury-monolith',
        accentColor: '#E4E4E7',
        secondaryColor: '#E50914',
        bgTone: '#101012',
        thumbnailAspect: '3:4',
        videoAspect: '9:16',
        story:
          'Transformed static portrait photography into living 3D depth-map cards with drifting volumetric dust and subtle kinetic character quotes.',
        challenge:
          'Clean edge separation on hair and silhouettes during virtual camera dolly moves.',
        outcome:
          'Used across cast announcement carousels and vertical story takeovers.',
        tools: ['After Effects', 'Cinema 4D', 'Nuke'],
        deliverables: ['4 Character Motion Posters', 'Depth-Map Comps'],
        credits: [
          { label: 'Project', value: 'The Longest Wait' },
          { label: 'Role', value: '3D & Compositing Artist' },
          { label: 'Format', value: '9:16 Vertical' },
          { label: 'Year', value: '2026' },
        ],
        chapters: [
          { timecode: '00:00', title: 'Depth Parallax', detail: '2.5D projection push-in with light sweep.' },
        ],
      },
      {
        id: 'tlw-soundtrack-reel',
        brandId: 'the-longest-wait',
        brandName: 'The Longest Wait',
        title: 'Score & Soundscape Visualizer',
        subtitle: 'Audio-reactive waveform vertical promo',
        year: '2025',
        duration: '00:34',
        durationSeconds: 34,
        resolution: '1080×1920 · 60fps',
        role: 'Motion Artist',
        category: 'HUD & UI Motion',
        style: 'sonic-waves',
        accentColor: '#F43F5E',
        secondaryColor: '#FB923C',
        bgTone: '#160F11',
        thumbnailAspect: '3:4',
        videoAspect: '9:16',
        story:
          'Designed an audio-driven vertical visualizer spotlighting the original score, translating cello swells and percussive hits into glowing frequency ribbons.',
        challenge:
          'Translating subtle acoustic dynamics smoothly without harsh frame-to-frame spikes.',
        outcome:
          'Featured on streaming soundtrack announcements and artist pages.',
        tools: ['After Effects', 'Trapcode Sound Keys'],
        deliverables: ['34s Score Reel', 'Looping Canvas Cut'],
        credits: [
          { label: 'Project', value: 'The Longest Wait' },
          { label: 'Role', value: 'Motion Artist' },
          { label: 'Format', value: '9:16 Vertical' },
          { label: 'Sync', value: 'Audio Spectrum Driven' },
        ],
        chapters: [
          { timecode: '00:00', title: 'Cello Swell', detail: 'Harmonic wave expansion synced to score.' },
        ],
      },
      {
        id: 'tlw-end-credits-cut',
        brandId: 'the-longest-wait',
        brandName: 'The Longest Wait',
        title: 'Festival Laurels & Epilogue',
        subtitle: 'Minimalist vertical awards & screening dates reel',
        year: '2025',
        duration: '00:26',
        durationSeconds: 26,
        resolution: '1080×1920 · 60fps',
        role: 'Title Designer',
        category: 'Title Design',
        style: 'hud-telemetry',
        accentColor: '#FBBF24',
        secondaryColor: '#F5F5F5',
        bgTone: '#14130E',
        thumbnailAspect: '3:4',
        videoAspect: '9:16',
        story:
          'Clean vertical awards bumper announcing screening dates and official festival selections with refined editorial spacing and subtle gold reticle accents.',
        challenge:
          'Displaying multiple city screening dates clearly on small mobile viewports.',
        outcome:
          'Deployed across ticketing promo stories and press kits.',
        tools: ['After Effects', 'Illustrator'],
        deliverables: ['26s Vertical Awards Reel'],
        credits: [
          { label: 'Project', value: 'The Longest Wait' },
          { label: 'Role', value: 'Title Designer' },
          { label: 'Format', value: '9:16 Vertical' },
          { label: 'Year', value: '2025' },
        ],
        chapters: [
          { timecode: '00:00', title: 'Laurel Lockup', detail: 'Animated selection badge and city schedule.' },
        ],
      },
    ],
  },
  {
    id: 'ovaltine',
    brandName: 'Ovaltine',
    rowTitle: 'Ovaltine',
    rowSubtitle: '',
    accentColor: '#F97316',
    projects: [
      {
        id: 'ovaltine-malt-energy-tvc',
        brandId: 'ovaltine',
        brandName: 'Ovaltine',
        title: 'Malt & Chocolate Splash TVC',
        subtitle: '3D liquid chocolate swirl & packshot hero animation',
        year: '2026',
        duration: '00:30',
        durationSeconds: 30,
        resolution: '4K · 60fps',
        role: 'Lead 3D Motion Designer',
        category: '3D & CGI',
        style: 'aero-particles',
        accentColor: '#F97316',
        secondaryColor: '#FACC15',
        bgTone: '#19110B',
        story:
          'Crafted the end-tag CGI liquid chocolate and crunchy malt swirl sequence for Ovaltine’s broadcast campaign—highlighting rich cocoa viscosity and golden energy sparks wrapping around the hero jar.',
        challenge:
          'Making thick malt chocolate fluid simulations look appetizing and glossy at 60fps.',
        outcome:
          'Aired across national TVC spots and digital pre-roll placements.',
        tools: ['Cinema 4D', 'Houdini', 'Redshift', 'After Effects'],
        deliverables: ['30s Broadcast Master', '15s Bumper'],
        credits: [
          { label: 'Client', value: 'Ovaltine' },
          { label: 'Role', value: 'Lead 3D Motion Designer' },
          { label: 'Format', value: '16:9 Broadcast' },
          { label: 'Frame Rate', value: '60 fps' },
        ],
        chapters: [
          { timecode: '00:00', title: 'Malt Swirl', detail: 'High-viscosity chocolate ribbon simulation.' },
        ],
      },
      {
        id: 'ovaltine-crunchy-pop',
        brandId: 'ovaltine',
        brandName: 'Ovaltine',
        title: 'Crunchy Malt Kinetic Campaign',
        subtitle: 'High-energy supers, burst transitions & pack lockups',
        year: '2025',
        duration: '00:25',
        durationSeconds: 25,
        resolution: '1080p · 60fps',
        role: 'Motion Graphics Designer',
        category: 'Kinetic Type',
        style: 'kinetic-type',
        accentColor: '#EA580C',
        secondaryColor: '#FDE047',
        bgTone: '#17100B',
        story:
          'Built snappy, playful kinetic supers and burst frame transitions for Ovaltine Crunchy Pop—syncing crunchy sound effects with bold bouncy typography.',
        challenge:
          'Translating a tactile crunch sensation into unmistakable 2D/3D motion curves.',
        outcome:
          'Rolled out across YouTube bumper ads and retail digital screens.',
        tools: ['After Effects', 'Illustrator'],
        deliverables: ['25s Motion Film', 'MOGRT Supers Pack'],
        credits: [
          { label: 'Client', value: 'Ovaltine' },
          { label: 'Role', value: 'Motion Graphics Designer' },
          { label: 'Format', value: '16:9 Digital' },
          { label: 'Year', value: '2025' },
        ],
        chapters: [
          { timecode: '00:00', title: 'Crunch Supers', detail: 'Elastic pop-in typography synced to audio.' },
        ],
      },
      {
        id: 'ovaltine-morning-boost',
        brandId: 'ovaltine',
        brandName: 'Ovaltine',
        title: 'Morning Nutrition Breakdown',
        subtitle: 'Playful vitamin & mineral motion infographic',
        year: '2025',
        duration: '00:38',
        durationSeconds: 38,
        resolution: '4K · 60fps',
        role: 'Motion Designer',
        category: 'HUD & UI Motion',
        style: 'hud-telemetry',
        accentColor: '#F59E0B',
        secondaryColor: '#FB923C',
        bgTone: '#15120D',
        story:
          'Designed an approachable nutritional breakdown sequence illustrating calcium, iron, and B-vitamins with clean circular meter animations.',
        challenge:
          'Making nutrition metrics feel warm and family-friendly rather than overly technical.',
        outcome:
          'Featured across Ovaltine brand landing pages and parent campaigns.',
        tools: ['After Effects', 'Cavalry'],
        deliverables: ['38s Explainer', 'Icon Loop Set'],
        credits: [
          { label: 'Client', value: 'Ovaltine' },
          { label: 'Role', value: 'Motion Designer' },
          { label: 'Format', value: '16:9 Widescreen' },
          { label: 'Year', value: '2025' },
        ],
        chapters: [
          { timecode: '00:00', title: 'Vitamin Rings', detail: 'Circular meter sweeps around hero mug.' },
        ],
      },
      {
        id: 'ovaltine-choco-wave',
        brandId: 'ovaltine',
        brandName: 'Ovaltine',
        title: 'UHT Ready-to-Drink Pack Loop',
        subtitle: '3D carton turntable & studio lighting reel',
        year: '2024',
        duration: '00:20',
        durationSeconds: 20,
        resolution: '4K · 60fps',
        role: '3D Generalist',
        category: '3D & CGI',
        style: 'sonic-waves',
        accentColor: '#D97706',
        secondaryColor: '#FBBF24',
        bgTone: '#140F0B',
        story:
          'Seamless 3D product loop showcasing the Ovaltine UHT lineup with warm golden rim lights and rhythmic wave transitions.',
        challenge:
          'Accurate foil-straw specularity and subtle paperboard micro-texture under bright studio lights.',
        outcome:
          'Deployed across supermarket digital aisle displays.',
        tools: ['Cinema 4D', 'Octane Render'],
        deliverables: ['20s Seamless Loop'],
        credits: [
          { label: 'Client', value: 'Ovaltine' },
          { label: 'Role', value: '3D Generalist' },
          { label: 'Format', value: '16:9 Display' },
          { label: 'Year', value: '2024' },
        ],
        chapters: [
          { timecode: '00:00', title: 'Carton Sweep', detail: 'Hero pack turntable with golden highlights.' },
        ],
      },
    ],
  },
  {
    id: 'marugame-udon',
    brandName: 'Marugame Udon',
    rowTitle: 'Marugame Udon',
    rowSubtitle: '',
    accentColor: '#F59E0B',
    thumbnailAspect: '3:4',
    projects: [
      {
        id: 'marugame-niku-udon-reel',
        brandId: 'marugame-udon',
        brandName: 'Marugame Udon',
        title: 'Niku Udon: Steam & Broth Motion',
        subtitle: '9:16 appetizing menu highlight & kinetic Japanese supers',
        year: '2026',
        duration: '00:24',
        durationSeconds: 24,
        resolution: '1080×1920 · 60fps',
        role: 'Motion Graphics Designer',
        category: 'Kinetic Type',
        style: 'kinetic-type',
        accentColor: '#E50914',
        secondaryColor: '#FDE047',
        bgTone: '#17100E',
        thumbnailAspect: '3:4',
        videoAspect: '9:16',
        story:
          'Created an energetic vertical menu reel for Niku Udon—layering brushed brush-stroke type animations and bold price/promo callouts over rich broth and steam visuals.',
        challenge:
          'Balancing bold promotional readability with authentic Japanese culinary craft.',
        outcome:
          'Drove high store-visit engagement across Instagram Reels and TikTok promos.',
        tools: ['After Effects', 'Premiere Pro', 'Illustrator'],
        deliverables: ['24s 9:16 Menu Reel', 'In-Store Vertical Loop'],
        credits: [
          { label: 'Client', value: 'Marugame Udon' },
          { label: 'Role', value: 'Motion Graphics Designer' },
          { label: 'Format', value: '9:16 Vertical' },
          { label: 'Thumbnails', value: '3:4 Portrait' },
        ],
        chapters: [
          { timecode: '00:00', title: 'Broth Pour', detail: 'Brush-stroke title reveal over slow-motion pour.' },
        ],
      },
      {
        id: 'marugame-tempura-crunch',
        brandId: 'marugame-udon',
        brandName: 'Marugame Udon',
        title: 'Ebi Tempura Crisp Loop',
        subtitle: 'Snappy 9:16 sound-synced garnish & crunch motion',
        year: '2026',
        duration: '00:18',
        durationSeconds: 18,
        resolution: '1080×1920 · 60fps',
        role: 'Motion Designer',
        category: '3D & CGI',
        style: 'aero-particles',
        accentColor: '#F59E0B',
        secondaryColor: '#EF4444',
        bgTone: '#16120B',
        thumbnailAspect: '3:4',
        videoAspect: '9:16',
        story:
          'Fast-paced vertical promo spotlighting freshly fried Ebi Tempura with dynamic particle crumbs and punchy callout stamps.',
        challenge:
          'Capturing crisp texture and warmth inside a snappy 18-second vertical cut.',
        outcome:
          'Used across seasonal side-dish bundle promotions.',
        tools: ['After Effects', 'Cinema 4D'],
        deliverables: ['18s 9:16 Reel'],
        credits: [
          { label: 'Client', value: 'Marugame Udon' },
          { label: 'Role', value: 'Motion Designer' },
          { label: 'Format', value: '9:16 Vertical' },
          { label: 'Year', value: '2026' },
        ],
        chapters: [
          { timecode: '00:00', title: 'Golden Batter', detail: 'Particle burst synced to crunch hit.' },
        ],
      },
      {
        id: 'marugame-kake-dashi',
        brandId: 'marugame-udon',
        brandName: 'Marugame Udon',
        title: 'Freshly Pulled Udon Craft',
        subtitle: 'Editorial title cards & kitchen craft vertical story',
        year: '2025',
        duration: '00:32',
        durationSeconds: 32,
        resolution: '1080×1920 · 24fps',
        role: 'Title & Motion Designer',
        category: 'Title Design',
        style: 'luxury-monolith',
        accentColor: '#D4D4D8',
        secondaryColor: '#E50914',
        bgTone: '#131110',
        thumbnailAspect: '3:4',
        videoAspect: '9:16',
        story:
          'An atmospheric vertical story highlighting hand-cut Sanuki udon dough and simmering dashi—framed with minimalist vertical Japanese-inspired title locks.',
        challenge:
          'Letting the craft breathe while keeping vertical scroll retention high.',
        outcome:
          'Featured across brand heritage highlights and flagship store screens.',
        tools: ['After Effects', 'DaVinci Resolve'],
        deliverables: ['32s Brand Craft Reel'],
        credits: [
          { label: 'Client', value: 'Marugame Udon' },
          { label: 'Role', value: 'Title & Motion Designer' },
          { label: 'Format', value: '9:16 Vertical' },
          { label: 'Year', value: '2025' },
        ],
        chapters: [
          { timecode: '00:00', title: 'Sanuki Craft', detail: 'Vertical title lockup and gentle steam drift.' },
        ],
      },
      {
        id: 'marugame-spicy-tori',
        brandId: 'marugame-udon',
        brandName: 'Marugame Udon',
        title: 'Spicy Tori Baitang Launch',
        subtitle: 'Fiery gradient waves & heat-level HUD graphics',
        year: '2025',
        duration: '00:22',
        durationSeconds: 22,
        resolution: '1080×1920 · 60fps',
        role: 'Motion Designer',
        category: 'HUD & UI Motion',
        style: 'hud-telemetry',
        accentColor: '#EF4444',
        secondaryColor: '#FB923C',
        bgTone: '#180E0C',
        thumbnailAspect: '3:4',
        videoAspect: '9:16',
        story:
          'Introduced a limited-time spicy menu drop using an animated heat-meter reticle and bold chili-red motion wipes.',
        challenge:
          'Making spice intensity immediately obvious on muted autoplay mobile feeds.',
        outcome:
          'Generated strong engagement across launch week paid social ads.',
        tools: ['After Effects', 'Illustrator'],
        deliverables: ['22s Vertical Launch Ad'],
        credits: [
          { label: 'Client', value: 'Marugame Udon' },
          { label: 'Role', value: 'Motion Designer' },
          { label: 'Format', value: '9:16 Vertical' },
          { label: 'Year', value: '2025' },
        ],
        chapters: [
          { timecode: '00:00', title: 'Heat Gauge', detail: 'Animated thermometer reticle rising to max.' },
        ],
      },
    ],
  },
  {
    id: 'iqoo',
    brandName: 'iQOO',
    rowTitle: 'iQOO',
    rowSubtitle: '',
    accentColor: '#FACC15',
    thumbnailAspect: '3:4',
    projects: [
      {
        id: 'iqoo-flagship-chipset',
        brandId: 'iqoo',
        brandName: 'iQOO',
        title: 'Flagship Q-Chip 3D Reveal',
        subtitle: '9:16 precision silicon CGI & cooling vapor chamber motion',
        year: '2026',
        duration: '00:35',
        durationSeconds: 35,
        resolution: '1080×1920 · 60fps',
        role: 'Lead 3D Motion Designer',
        category: '3D & CGI',
        style: 'wireframe-3d',
        accentColor: '#F59E0B',
        secondaryColor: '#38BDF8',
        bgTone: '#0D1016',
        thumbnailAspect: '3:4',
        videoAspect: '9:16',
        story:
          'Directed a vertical product reveal showcasing iQOO’s dual-chip architecture and ultra-wide vapor chamber—using wireframe exploded passes and electric rim lighting.',
        challenge:
          'Explaining multi-layer thermal engineering cleanly inside a rapid 35-second vertical reel.',
        outcome:
          'Featured in regional smartphone launch livestreams and social countdown teasers.',
        tools: ['Cinema 4D', 'Redshift', 'After Effects'],
        deliverables: ['35s 9:16 CGI Reveal', 'Keynote Stills'],
        credits: [
          { label: 'Client', value: 'iQOO' },
          { label: 'Role', value: 'Lead 3D Motion Designer' },
          { label: 'Format', value: '9:16 Vertical' },
          { label: 'Frame Rate', value: '60 fps' },
        ],
        chapters: [
          { timecode: '00:00', title: 'Silicon Wireframe', detail: 'Camera fly-through of exploded chassis layers.' },
        ],
      },
      {
        id: 'iqoo-120w-flashcharge',
        brandId: 'iqoo',
        brandName: 'iQOO',
        title: '120W FlashCharge Telemetry',
        subtitle: 'High-speed charging HUD & percentage velocity motion',
        year: '2026',
        duration: '00:20',
        durationSeconds: 20,
        resolution: '1080×1920 · 60fps',
        role: 'FUI & Motion Designer',
        category: 'HUD & UI Motion',
        style: 'hud-telemetry',
        accentColor: '#38BDF8',
        secondaryColor: '#FACC15',
        bgTone: '#0A1118',
        thumbnailAspect: '3:4',
        videoAspect: '9:16',
        story:
          'Designed an ultra-crisp vertical UI motion sequence demonstrating 1% to 100% rapid charging speed with racing-inspired speedometer gauges and tabular counters.',
        challenge:
          'Conveying raw speed visually without overwhelming the screen with UI clutter.',
        outcome:
          'Used across retail demo units and social launch reels.',
        tools: ['After Effects', 'Cavalry'],
        deliverables: ['20s Vertical HUD Spot'],
        credits: [
          { label: 'Client', value: 'iQOO' },
          { label: 'Role', value: 'FUI & Motion Designer' },
          { label: 'Format', value: '9:16 Vertical' },
          { label: 'Year', value: '2026' },
        ],
        chapters: [
          { timecode: '00:00', title: 'Charge Surge', detail: 'High-speed percentage counter & radial arc.' },
        ],
      },
      {
        id: 'iqoo-esports-144hz',
        brandId: 'iqoo',
        brandName: 'iQOO',
        title: '144Hz Esports Frame Study',
        subtitle: 'Kinetic typography & frame-pacing comparison reel',
        year: '2025',
        duration: '00:26',
        durationSeconds: 26,
        resolution: '1080×1920 · 60fps',
        role: 'Motion Designer',
        category: 'Kinetic Type',
        style: 'kinetic-type',
        accentColor: '#FACC15',
        secondaryColor: '#FFFFFF',
        bgTone: '#121214',
        thumbnailAspect: '3:4',
        videoAspect: '9:16',
        story:
          'High-impact vertical kinetic typography promo built for mobile esports tournaments, contrasting ultra-smooth 144Hz responsiveness with razor-sharp typographic cuts.',
        challenge:
          'Maintaining crisp motion clarity on compressed social media video feeds.',
        outcome:
          'Aired during collegiate esports broadcast intervals.',
        tools: ['After Effects', 'Premiere Pro'],
        deliverables: ['26s Esports Reel'],
        credits: [
          { label: 'Client', value: 'iQOO Esports' },
          { label: 'Role', value: 'Motion Designer' },
          { label: 'Format', value: '9:16 Vertical' },
          { label: 'Year', value: '2025' },
        ],
        chapters: [
          { timecode: '00:00', title: 'Frame Lock', detail: 'Split-screen frame cadence comparison.' },
        ],
      },
      {
        id: 'iqoo-bmw-m-edition',
        brandId: 'iqoo',
        brandName: 'iQOO',
        title: 'Motorsport Legend Edition',
        subtitle: 'Tri-stripe aerodynamic particle trail & backplate macro',
        year: '2025',
        duration: '00:30',
        durationSeconds: 30,
        resolution: '1080×1920 · 60fps',
        role: '3D Lookdev Artist',
        category: '3D & CGI',
        style: 'aero-particles',
        accentColor: '#EF4444',
        secondaryColor: '#3B82F6',
        bgTone: '#0D0E14',
        thumbnailAspect: '3:4',
        videoAspect: '9:16',
        story:
          'Created sweeping aerodynamic light ribbons tracing the iconic motorsport tri-stripe texture across the curved matte backplate.',
        challenge:
          'Realistic carbon/vegan-leather micro-displacement at macro camera distances.',
        outcome:
          'Centerpiece vertical teaser for the flagship Legend Edition drop.',
        tools: ['Cinema 4D', 'Octane Render', 'After Effects'],
        deliverables: ['30s Vertical CGI Film'],
        credits: [
          { label: 'Client', value: 'iQOO' },
          { label: 'Role', value: '3D Lookdev Artist' },
          { label: 'Format', value: '9:16 Vertical' },
          { label: 'Year', value: '2025' },
        ],
        chapters: [
          { timecode: '00:00', title: 'Tri-Stripe Sweep', detail: 'Velocity particles curving over camera bump.' },
        ],
      },
    ],
  },
  {
    id: 'bpjs-ketenagakerjaan',
    brandName: 'BPJS Ketenagakerjaan',
    rowTitle: 'BPJS Ketenagakerjaan',
    rowSubtitle: '',
    accentColor: '#22C55E',
    thumbnailAspect: '3:4',
    projects: [
      {
        id: 'bpjs-jmo-app-motion',
        brandId: 'bpjs-ketenagakerjaan',
        brandName: 'BPJS Ketenagakerjaan',
        title: 'JMO App Digital Claim Guide',
        subtitle: '9:16 UI motion walkthrough for instant mobile claims',
        year: '2026',
        duration: '00:40',
        durationSeconds: 40,
        resolution: '1080×1920 · 60fps',
        role: 'Lead UI Motion Designer',
        category: 'HUD & UI Motion',
        style: 'hud-telemetry',
        accentColor: '#10B981',
        secondaryColor: '#38BDF8',
        bgTone: '#0A1512',
        thumbnailAspect: '3:4',
        videoAspect: '9:16',
        story:
          'Designed a clear, step-by-step vertical UI motion guide walking workers through checking balances and submitting JHT claims directly inside the JMO mobile app.',
        challenge:
          'Making multi-step regulatory instructions effortless to follow for millions of diverse smartphone users.',
        outcome:
          'Shared across official public education channels to boost self-service JMO adoption.',
        tools: ['After Effects', 'Figma', 'Illustrator'],
        deliverables: ['40s 9:16 App Walkthrough', 'Social Cutdowns'],
        credits: [
          { label: 'Client', value: 'BPJS Ketenagakerjaan' },
          { label: 'Role', value: 'Lead UI Motion Designer' },
          { label: 'Format', value: '9:16 Vertical' },
          { label: 'Thumbnails', value: '3:4 Portrait' },
        ],
        chapters: [
          { timecode: '00:00', title: 'JMO Onboarding', detail: 'Clean tap-cursor highlights through app flow.' },
        ],
      },
      {
        id: 'bpjs-bpu-worker-shield',
        brandId: 'bpjs-ketenagakerjaan',
        brandName: 'BPJS Ketenagakerjaan',
        title: 'BPU Informal Worker Protection',
        subtitle: 'Kinetic typography & everyday profession icons in 9:16',
        year: '2025',
        duration: '00:32',
        durationSeconds: 32,
        resolution: '1080×1920 · 60fps',
        role: 'Motion Graphics Designer',
        category: 'Kinetic Type',
        style: 'kinetic-type',
        accentColor: '#22C55E',
        secondaryColor: '#FACC15',
        bgTone: '#0B160E',
        thumbnailAspect: '3:4',
        videoAspect: '9:16',
        story:
          'Produced an upbeat vertical motion reel celebrating drivers, freelancers, and small-business owners—pairing expressive kinetic type with clean vector morph transitions.',
        challenge:
          'Communicating JKK and JKM protection benefits warmly within 30 seconds.',
        outcome:
          'Achieved strong completion rates across community outreach reels.',
        tools: ['After Effects', 'Illustrator'],
        deliverables: ['32s Vertical Campaign Reel'],
        credits: [
          { label: 'Client', value: 'BPJS Ketenagakerjaan' },
          { label: 'Role', value: 'Motion Graphics Designer' },
          { label: 'Format', value: '9:16 Vertical' },
          { label: 'Year', value: '2025' },
        ],
        chapters: [
          { timecode: '00:00', title: 'Profession Morph', detail: 'Seamless icon morphs between daily jobs.' },
        ],
      },
      {
        id: 'bpjs-kerja-keras-bebas-cemas',
        brandId: 'bpjs-ketenagakerjaan',
        brandName: 'BPJS Ketenagakerjaan',
        title: 'Kerja Keras Bebas Cemas',
        subtitle: 'Campaign title cards & rhythmic wave transitions',
        year: '2025',
        duration: '00:30',
        durationSeconds: 30,
        resolution: '1080×1920 · 60fps',
        role: 'Motion Designer',
        category: 'Title Design',
        style: 'sonic-waves',
        accentColor: '#16A34A',
        secondaryColor: '#38BDF8',
        bgTone: '#0A1412',
        thumbnailAspect: '3:4',
        videoAspect: '9:16',
        story:
          'Crafted the vertical title package and harmonic transition system for the national Kerja Keras Bebas Cemas campaign series.',
        challenge:
          'Adapting broad campaign guidelines into cohesive vertical story templates.',
        outcome:
          'Adopted across regional branch social media feeds.',
        tools: ['After Effects', 'MOGRT'],
        deliverables: ['30s Title Package', 'MOGRT Toolkit'],
        credits: [
          { label: 'Client', value: 'BPJS Ketenagakerjaan' },
          { label: 'Role', value: 'Motion Designer' },
          { label: 'Format', value: '9:16 Vertical' },
          { label: 'Year', value: '2025' },
        ],
        chapters: [
          { timecode: '00:00', title: 'Campaign Lockup', detail: 'Wave wipe revealing headline typography.' },
        ],
      },
      {
        id: 'bpjs-annual-impact-numbers',
        brandId: 'bpjs-ketenagakerjaan',
        brandName: 'BPJS Ketenagakerjaan',
        title: 'National Coverage Milestones',
        subtitle: '9:16 data-driven kinetic numbers & chart reveals',
        year: '2024',
        duration: '00:28',
        durationSeconds: 28,
        resolution: '1080×1920 · 60fps',
        role: 'Data Motion Designer',
        category: 'HUD & UI Motion',
        style: 'aero-particles',
        accentColor: '#34D399',
        secondaryColor: '#FBBF24',
        bgTone: '#0B1410',
        thumbnailAspect: '3:4',
        videoAspect: '9:16',
        story:
          'Turned annual worker coverage and benefit disbursement figures into clean, animated vertical milestone cards with synchronized particle trails.',
        challenge:
          'Keeping large numeric statistics crisp and legible in fast-scrolling portrait feeds.',
        outcome:
          'Presented in year-end digital annual recap reels.',
        tools: ['After Effects', 'Cavalry'],
        deliverables: ['28s Data Recap Reel'],
        credits: [
          { label: 'Client', value: 'BPJS Ketenagakerjaan' },
          { label: 'Role', value: 'Data Motion Designer' },
          { label: 'Format', value: '9:16 Vertical' },
          { label: 'Year', value: '2024' },
        ],
        chapters: [
          { timecode: '00:00', title: 'Coverage Counter', detail: 'Tabular count-up animation with bar reveal.' },
        ],
      },
    ],
  },
  {
    id: 'bsi',
    brandName: 'BSI',
    rowTitle: 'BSI',
    rowSubtitle: '',
    accentColor: '#14B8A6',
    projects: [
      {
        id: 'bsi-byond-launch',
        brandId: 'bsi',
        brandName: 'BSI',
        title: 'BYOND by BSI Launch Film',
        subtitle: 'Architectural 3D prism & super-app UI choreography',
        year: '2026',
        duration: '00:48',
        durationSeconds: 48,
        resolution: '4K · 60fps',
        role: 'Lead Motion Director',
        category: '3D & CGI',
        style: 'luxury-monolith',
        accentColor: '#10B981',
        secondaryColor: '#F59E0B',
        bgTone: '#0A1411',
        story:
          'Directed the flagship motion language for BYOND by BSI—combining emerald-and-gold architectural monoliths with crisp 60fps mobile banking UI choreography.',
        challenge:
          'Unifying high-craft 3D brand elegance with practical everyday banking feature demos.',
        outcome:
          'Screened at the national launch keynote and across digital banking channels.',
        tools: ['Cinema 4D', 'Redshift', 'After Effects'],
        deliverables: ['48s Keynote Film', 'UI Feature Loops'],
        credits: [
          { label: 'Client', value: 'Bank Syariah Indonesia (BSI)' },
          { label: 'Role', value: 'Lead Motion Director' },
          { label: 'Format', value: '16:9 Widescreen' },
          { label: 'Frame Rate', value: '60 fps' },
        ],
        chapters: [
          { timecode: '00:00', title: 'Emerald Monolith', detail: 'Architectural glass panels refracting gold light.' },
        ],
      },
      {
        id: 'bsi-gold-savings-3d',
        brandId: 'bsi',
        brandName: 'BSI',
        title: 'Cicil Emas & Tabungan Emas 3D',
        subtitle: 'Metallic bullion lookdev & smooth light sweep',
        year: '2025',
        duration: '00:35',
        durationSeconds: 35,
        resolution: '4K · 60fps',
        role: '3D Lookdev & Motion Artist',
        category: '3D & CGI',
        style: 'wireframe-3d',
        accentColor: '#F59E0B',
        secondaryColor: '#10B981',
        bgTone: '#13110B',
        story:
          'Crafted a serene 3D material study spotlighting BSI gold investment products—pairing wireframe precision transitions with realistic brushed gold reflections.',
        challenge:
          'Achieving rich warm metallic highlights without harsh specular clipping.',
        outcome:
          'Displayed across flagship branch lobby walls and digital investment campaigns.',
        tools: ['Cinema 4D', 'Octane Render', 'After Effects'],
        deliverables: ['35s Product Film', 'Lobby LED Loop'],
        credits: [
          { label: 'Client', value: 'BSI' },
          { label: 'Role', value: '3D Lookdev & Motion' },
          { label: 'Format', value: '16:9 Widescreen' },
          { label: 'Year', value: '2025' },
        ],
        chapters: [
          { timecode: '00:00', title: 'Bullion Reveal', detail: 'Studio rim light gliding across gold edge.' },
        ],
      },
      {
        id: 'bsi-ramadan-ident',
        brandId: 'bsi',
        brandName: 'BSI',
        title: 'Ramadan Broadcast Ident Package',
        subtitle: 'Geometric ornament waves & serene title cards',
        year: '2025',
        duration: '00:40',
        durationSeconds: 40,
        resolution: '4K · 24fps',
        role: 'Title & Motion Designer',
        category: 'Title Design',
        style: 'sonic-waves',
        accentColor: '#14B8A6',
        secondaryColor: '#FBBF24',
        bgTone: '#0B1413',
        story:
          'Developed a seasonal broadcast bumper and lower-third toolkit inspired by subtle geometric tessellations and warm twilight gradients.',
        challenge:
          'Modernizing traditional geometric motifs into clean, restrained contemporary motion.',
        outcome:
          'Broadcast across sponsored television programs and digital Ramadan greeting spots.',
        tools: ['After Effects', 'Illustrator', 'DaVinci Resolve'],
        deliverables: ['Broadcast Ident Pack', 'Lower Thirds System'],
        credits: [
          { label: 'Client', value: 'BSI' },
          { label: 'Role', value: 'Title & Motion Designer' },
          { label: 'Format', value: '16:9 Broadcast' },
          { label: 'Year', value: '2025' },
        ],
        chapters: [
          { timecode: '00:00', title: 'Twilight Tessellation', detail: 'Layered geometric lines settling into mark.' },
        ],
      },
      {
        id: 'bsi-qris-seamless-ui',
        brandId: 'bsi',
        brandName: 'BSI',
        title: 'QRIS Cross-Border Payment UI',
        subtitle: 'Real-time scan reticle & transaction confirmation motion',
        year: '2024',
        duration: '00:30',
        durationSeconds: 30,
        resolution: '4K · 60fps',
        role: 'UI Motion Designer',
        category: 'HUD & UI Motion',
        style: 'hud-telemetry',
        accentColor: '#2DD4BF',
        secondaryColor: '#FFFFFF',
        bgTone: '#0A1314',
        story:
          'Designed the instant scan-to-confirm UI animation demonstrating cross-border QRIS travel payments with crisp reticle lock and currency conversion readouts.',
        challenge:
          'Showing instantaneous currency conversion clearly inside a quick 30-second demo.',
        outcome:
          'Featured in travel-payment campaigns across airport digital screens.',
        tools: ['After Effects', 'Rive', 'Figma'],
        deliverables: ['30s UI Explainer'],
        credits: [
          { label: 'Client', value: 'BSI Digital' },
          { label: 'Role', value: 'UI Motion Designer' },
          { label: 'Format', value: '16:9 Display' },
          { label: 'Year', value: '2024' },
        ],
        chapters: [
          { timecode: '00:00', title: 'QR Lock', detail: 'Reticle snap and instant currency tally.' },
        ],
      },
    ],
  },
];

export const FREELANCE_BRANDS: BrandRowData[] = [
  {
    id: 'ogilvy-agency',
    brandName: 'Ogilvy Agency',
    rowTitle: 'Ogilvy Agency',
    rowSubtitle: '',
    accentColor: '#E50914',
    subClients: ['Taro', 'Supermi', 'SUN'],
    projects: [
      {
        id: 'ogilvy-taro-crunch',
        brandId: 'ogilvy-agency',
        brandName: 'Ogilvy Agency',
        clientName: 'Taro',
        title: 'Taro: Crunch Adventure Launch',
        subtitle: 'Bold 3D snack pack reveal & kinetic supers campaign',
        year: '2026',
        duration: '00:30',
        durationSeconds: 30,
        resolution: '4K · 60fps',
        role: 'Motion Designer',
        category: 'Kinetic Type',
        style: 'kinetic-type',
        accentColor: '#16A34A',
        secondaryColor: '#FACC15',
        bgTone: '#0B180E',
        story:
          'Created high-energy kinetic typography and pack-shot motion graphics for Taro under Ogilvy Agency, balancing playful crunch transitions with crisp Auster display supers.',
        challenge:
          'Keeping supers crisp and legible across fast adventure cuts while maintaining strict brand stroke guidelines.',
        outcome:
          'Delivered across TVC cutdowns and digital hero placements.',
        tools: ['After Effects', 'Premiere Pro', 'Illustrator'],
        deliverables: ['30s Campaign Reel'],
        credits: [{ label: 'Format', value: '16:9 Widescreen' }],
        chapters: [
          { timecode: '00:00', title: 'Crunch Intro', detail: 'Rapid snack pack kinetic opener.' },
        ],
      },
      {
        id: 'ogilvy-taro-brownies',
        brandId: 'ogilvy-agency',
        brandName: 'Ogilvy Agency',
        clientName: 'Taro',
        title: 'Taro Brownies: Choco Indulgence',
        subtitle: 'Warm parallax product frames & animated lower-third toolkit',
        year: '2026',
        duration: '00:25',
        durationSeconds: 25,
        resolution: '4K · 60fps',
        role: 'Motion Designer',
        category: '3D & CGI',
        style: 'luxury-monolith',
        accentColor: '#D97706',
        secondaryColor: '#FCD34D',
        bgTone: '#19110A',
        story:
          'Animated rich chocolate texture reveals and clean supers for the Taro Brownies line in collaboration with Ogilvy’s creative studio.',
        challenge:
          'Separating warm cocoa color tones cleanly from golden stroke accents on mobile screens.',
        outcome:
          'Rolled out across social launch formats and retail screen loops.',
        tools: ['After Effects', 'Premiere Pro', 'Figma'],
        deliverables: ['25s Product Spot'],
        credits: [{ label: 'Format', value: '16:9 Widescreen' }],
        chapters: [
          { timecode: '00:00', title: 'Pack Reveal', detail: 'Warm rim-lit chocolate pack animation.' },
        ],
      },
      {
        id: 'ogilvy-supermi-sizzle',
        brandId: 'ogilvy-agency',
        brandName: 'Ogilvy Agency',
        clientName: 'Supermi',
        title: 'Supermi: Flavor Blast Sizzle',
        subtitle: 'High-tempo appetite appeal & kinetic price-drop endcards',
        year: '2025',
        duration: '00:30',
        durationSeconds: 30,
        resolution: '4K · 60fps',
        role: 'Motion Designer',
        category: 'Kinetic Type',
        style: 'aero-particles',
        accentColor: '#E50914',
        secondaryColor: '#F59E0B',
        bgTone: '#1A0B0B',
        story:
          'Produced dynamic motion graphics and match-cut transitions for Supermi’s flavor campaign at Ogilvy Agency, blending steam particle sweeps with bold headline typography.',
        challenge:
          'Synchronizing rapid noodle-lift footage with punchy animated price & variant lockups.',
        outcome:
          'Aired across national digital video and social cutdowns.',
        tools: ['After Effects', 'Premiere Pro', 'Cinema 4D'],
        deliverables: ['30s Flavor Reel'],
        credits: [{ label: 'Format', value: '16:9 Widescreen' }],
        chapters: [
          { timecode: '00:00', title: 'Flavor Burst', detail: 'High-impact crimson and amber opener.' },
        ],
      },
      {
        id: 'ogilvy-supermi-social',
        brandId: 'ogilvy-agency',
        brandName: 'Ogilvy Agency',
        clientName: 'Supermi',
        title: 'Supermi: Hangout Motion Toolkit',
        subtitle: 'Modular MOGRT end-cards & rhythmic social bumper suite',
        year: '2025',
        duration: '00:20',
        durationSeconds: 20,
        resolution: '1080p · 60fps',
        role: 'Motion Designer',
        category: 'HUD & UI Motion',
        style: 'hud-telemetry',
        accentColor: '#EA580C',
        secondaryColor: '#FACC15',
        bgTone: '#19100B',
        story:
          'Built a reusable Premiere Pro MOGRT package for Ogilvy’s Supermi social content stream, accelerating turnaround for weekly meme and creator edits.',
        challenge:
          'Keeping responsive text boxes balanced across multi-line Indonesian copy variations.',
        outcome:
          'Adopted by the agency editing team for fast weekly campaign drops.',
        tools: ['After Effects', 'Premiere Pro', 'MOGRT'],
        deliverables: ['MOGRT Social Kit'],
        credits: [{ label: 'Format', value: '16:9 Widescreen' }],
        chapters: [
          { timecode: '00:00', title: 'Toolkit Demo', detail: 'Responsive end-card and bumper rig.' },
        ],
      },
      {
        id: 'ogilvy-sun-nutrition',
        brandId: 'ogilvy-agency',
        brandName: 'Ogilvy Agency',
        clientName: 'SUN',
        title: 'SUN: Morning Growth Story',
        subtitle: 'Gentle storybook parallax & warm nutrition callout motion',
        year: '2025',
        duration: '00:35',
        durationSeconds: 35,
        resolution: '4K · 60fps',
        role: 'Motion Designer',
        category: '3D & CGI',
        style: 'sonic-waves',
        accentColor: '#F59E0B',
        secondaryColor: '#38BDF8',
        bgTone: '#16130B',
        story:
          'Crafted soft layered parallax motion and nutrition icon animations for SUN under Ogilvy Agency, bringing illustrated morning routines smoothly to life.',
        challenge:
          'Achieving a warm, gentle motion curve that felt organic rather than mechanically snappy.',
        outcome:
          'Published across digital family channels and brand YouTube playlists.',
        tools: ['After Effects', 'Premiere Pro', 'Illustrator'],
        deliverables: ['35s Brand Film'],
        credits: [{ label: 'Format', value: '16:9 Widescreen' }],
        chapters: [
          { timecode: '00:00', title: 'Sunrise Parallax', detail: 'Soft multi-plane horizon reveal.' },
        ],
      },
      {
        id: 'ogilvy-sun-toolkit',
        brandId: 'ogilvy-agency',
        brandName: 'Ogilvy Agency',
        clientName: 'SUN',
        title: 'SUN: Parenting Tips Series',
        subtitle: 'Clean infographic motion system for nutritional guides',
        year: '2025',
        duration: '00:28',
        durationSeconds: 28,
        resolution: '1080p · 60fps',
        role: 'Motion Designer',
        category: 'HUD & UI Motion',
        style: 'wireframe-3d',
        accentColor: '#FBBF24',
        secondaryColor: '#FFFFFF',
        bgTone: '#14120B',
        story:
          'Designed clear animated infographic cards and milestone counters for SUN’s educational parenting series with Ogilvy’s content unit.',
        challenge:
          'Presenting nutritional facts clearly within fast-paced social viewing windows.',
        outcome:
          'Standardized visual pacing across the multi-episode series.',
        tools: ['After Effects', 'Figma', 'Premiere Pro'],
        deliverables: ['Infographic Motion Pack'],
        credits: [{ label: 'Format', value: '16:9 Widescreen' }],
        chapters: [
          { timecode: '00:00', title: 'Nutrition Cards', detail: 'Clean modular milestone callouts.' },
        ],
      },
    ],
  },
  {
    id: 'btn',
    brandName: 'BTN (Bank Tabungan Negara)',
    rowTitle: 'BTN (Bank Tabungan Negara)',
    rowSubtitle: '',
    accentColor: '#38BDF8',
    projects: [
      {
        id: 'btn-mobile-launch',
        brandId: 'btn',
        brandName: 'BTN (Bank Tabungan Negara)',
        title: 'BTN Mobile Digital Banking Motion',
        subtitle: 'Clean 3D phone choreography & super-app UI showcase',
        year: '2026',
        duration: '00:42',
        durationSeconds: 42,
        resolution: '4K · 60fps',
        role: 'Motion Designer',
        category: 'HUD & UI Motion',
        style: 'hud-telemetry',
        accentColor: '#38BDF8',
        secondaryColor: '#FACC15',
        bgTone: '#0B131C',
        story:
          'Freelanced on the UI motion showcase for BTN Mobile—animating seamless mortgage tracking, instant transfers, and QRIS payment flows emerging from sleek 3D device frames.',
        challenge:
          'Highlighting key financial dashboard screens cleanly without slowing down the upbeat commercial pacing.',
        outcome:
          'Deployed across digital banking onboarding pages and branch waiting-area screens.',
        tools: ['After Effects', 'Cinema 4D', 'Figma'],
        deliverables: ['42s UI Film'],
        credits: [{ label: 'Format', value: '16:9 Widescreen' }],
        chapters: [
          { timecode: '00:00', title: 'App Ecosystem', detail: 'Layered UI cards fanning out in 3D space.' },
        ],
      },
      {
        id: 'btn-kpr-3d-explainer',
        brandId: 'btn',
        brandName: 'BTN (Bank Tabungan Negara)',
        title: 'KPR Easy Home 3D Explainer',
        subtitle: 'Isometric architectural build-up & mortgage flow graphics',
        year: '2025',
        duration: '00:36',
        durationSeconds: 36,
        resolution: '4K · 60fps',
        role: 'Motion Designer',
        category: '3D & CGI',
        style: 'wireframe-3d',
        accentColor: '#0EA5E9',
        secondaryColor: '#F59E0B',
        bgTone: '#0D141D',
        story:
          'Created an isometric 3D wireframe-to-rendered home transition explaining BTN’s streamlined KPR mortgage approval milestones for first-time homebuyers.',
        challenge:
          'Simplifying multi-stage home financing steps into warm, clear visual chapters.',
        outcome:
          'Used at national housing expos and digital property portal campaigns.',
        tools: ['Cinema 4D', 'Octane Render', 'After Effects'],
        deliverables: ['36s Explainer'],
        credits: [{ label: 'Format', value: '16:9 Widescreen' }],
        chapters: [
          { timecode: '00:00', title: 'Blueprint Rise', detail: 'Wireframe home extruding into sunlit model.' },
        ],
      },
      {
        id: 'btn-anniversary-film',
        brandId: 'btn',
        brandName: 'BTN (Bank Tabungan Negara)',
        title: 'Anniversary Corporate Motion Package',
        subtitle: 'Broadcast keynote opener & milestone timeline graphics',
        year: '2025',
        duration: '00:45',
        durationSeconds: 45,
        resolution: '4K · 60fps',
        role: 'Motion Designer',
        category: 'Title Design',
        style: 'kinetic-type',
        accentColor: '#FACC15',
        secondaryColor: '#3B82F6',
        bgTone: '#10141C',
        story:
          'Designed the wide-screen keynote opener and animated historical milestone timeline for BTN’s corporate anniversary gathering.',
        challenge:
          'Adapting graphics for an ultra-wide stage LED backdrop while preserving crisp readability.',
        outcome:
          'Opened the annual townhall and stakeholder showcase in Jakarta.',
        tools: ['After Effects', 'Illustrator', 'DaVinci Resolve'],
        deliverables: ['45s Keynote Opener'],
        credits: [{ label: 'Format', value: '16:9 Widescreen' }],
        chapters: [
          { timecode: '00:00', title: 'Decade Sweep', detail: 'Year markers gliding across deep cobalt canvas.' },
        ],
      },
    ],
  },
  {
    id: 'wonderful-indonesia',
    brandName: 'Wonderful Indonesia',
    rowTitle: 'Wonderful Indonesia',
    rowSubtitle: '',
    accentColor: '#EC4899',
    projects: [
      {
        id: 'wi-archipelago-titles',
        brandId: 'wonderful-indonesia',
        brandName: 'Wonderful Indonesia',
        title: 'Archipelago Horizon Main Titles',
        subtitle: 'Cinematic tourism opener & topographic line animations',
        year: '2026',
        duration: '00:48',
        durationSeconds: 48,
        resolution: '4K · 24fps',
        role: 'Motion Designer',
        category: 'Title Design',
        style: 'aero-particles',
        accentColor: '#2DD4BF',
        secondaryColor: '#F59E0B',
        bgTone: '#0B1616',
        story:
          'Crafted sweeping topographic contour animations and luminous title lockups for a Wonderful Indonesia destination film spotlighting Raja Ampat, Komodo, and Lake Toba.',
        challenge:
          'Blending subtle vector map trajectories organically over sweeping aerial drone cinematography.',
        outcome:
          'Featured in international tourism roadshow screenings and travel fair pavilions.',
        tools: ['After Effects', 'Cinema 4D', 'DaVinci Resolve'],
        deliverables: ['48s Title Sequence'],
        credits: [{ label: 'Format', value: '16:9 Widescreen' }],
        chapters: [
          { timecode: '00:00', title: 'Island Contours', detail: 'Glowing elevation lines tracing volcanic peaks.' },
        ],
      },
      {
        id: 'wi-cultural-wave',
        brandId: 'wonderful-indonesia',
        brandName: 'Wonderful Indonesia',
        title: 'Cultural Heritage Sound & Motion',
        subtitle: 'Harmonic gamelan wave visuals & motif transitions',
        year: '2025',
        duration: '00:35',
        durationSeconds: 35,
        resolution: '4K · 60fps',
        role: 'Motion Designer',
        category: '3D & CGI',
        style: 'sonic-waves',
        accentColor: '#F59E0B',
        secondaryColor: '#10B981',
        bgTone: '#13120D',
        story:
          'Translated traditional Indonesian musical cadence and textile wave motifs into contemporary 3D harmonic ribbons and radiant transition wipes.',
        challenge:
          'Honoring heritage aesthetics with a sleek, modern international hospitality tone.',
        outcome:
          'Displayed on international arrival terminal digital banners and exhibition booths.',
        tools: ['Cinema 4D', 'Redshift', 'After Effects'],
        deliverables: ['35s Cultural Loop'],
        credits: [{ label: 'Format', value: '16:9 Widescreen' }],
        chapters: [
          { timecode: '00:00', title: 'Harmonic Loom', detail: 'Golden wave patterns weaving across frame.' },
        ],
      },
      {
        id: 'wi-expo-led-wall',
        brandId: 'wonderful-indonesia',
        brandName: 'Wonderful Indonesia',
        title: 'Global Travel Fair Pavilion Loop',
        subtitle: 'Seamless ambient motion graphics for exhibition LED wall',
        year: '2025',
        duration: '00:40',
        durationSeconds: 40,
        resolution: '4K · 60fps',
        role: 'Motion Designer',
        category: 'Kinetic Type',
        style: 'kinetic-type',
        accentColor: '#38BDF8',
        secondaryColor: '#34D399',
        bgTone: '#0B1318',
        story:
          'Designed an atmospheric, seamless 40-second typographic destination loop inviting global travelers to explore sustainable eco-tourism circuits across the archipelago.',
        challenge:
          'Maintaining smooth legibility across curved multi-panel trade-show LED walls.',
        outcome:
          'Looped continuously at the Wonderful Indonesia pavilion during international tourism expos.',
        tools: ['After Effects', 'Illustrator'],
        deliverables: ['40s Pavilion Loop'],
        credits: [{ label: 'Format', value: '16:9 Widescreen' }],
        chapters: [
          { timecode: '00:00', title: 'Destination Callouts', detail: 'Clean editorial coordinates & island titles.' },
        ],
      },
    ],
  },
];

export const ALL_PROJECTS: MotionProject[] = [
  ...PORTFOLIO_BRANDS.flatMap((b) => b.projects),
  ...FREELANCE_BRANDS.flatMap((b) => b.projects),
];

export const FEATURED_PROJECT: MotionProject =
  ALL_PROJECTS.find((p) => p.featured) || ALL_PROJECTS[0];

const NOTABLE_IDS = [
  'dermatix-ultra-barrier',
  'ogilvy-taro-crunch',
  'tlw-main-teaser',
  'ogilvy-supermi-sizzle',
  'iqoo-flagship-chipset',
  'btn-mobile-launch',
];

export const NOTABLE_WORKS: MotionProject[] = NOTABLE_IDS.map((id) =>
  ALL_PROJECTS.find((p) => p.id === id)
).filter((p): p is MotionProject => Boolean(p));
