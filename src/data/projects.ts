export type ProjectCategory = 'Web & Cloud' | 'IoT & Desktop' | 'UI/UX & Figma';

export interface ProjectMediaItem {
  src: string;
  alt: string;
  caption: string;
  fit?: 'cover' | 'contain';
  frameLabel?: string;
}

export interface ProjectValidationMetric {
  label: string;
  value: string;
  detail: string;
}

export interface ArchitectureLayer {
  title: string;
  summary: string;
  specs: string[];
}

export interface SafeShowcaseView {
  id: string;
  label: string;
  src: string;
  alt: string;
  fit: 'cover' | 'contain';
  padding: string;
}

export interface ProofDocument {
  title: string;
  context: string;
  date: string;
  note?: string;
  src: string;
  alt: string;
}

export interface RecruiterCaseStudy {
  subtitle: string;
  awardsContext: string;
  meta: Array<{ label: string; value: string }>;
  video: { youtubeId: string; watchUrl: string; title: string; poster: string; caption: string };
  overview: Array<{ label: string; text: string }>;
  results: ProjectValidationMetric[];
  showcase: ProjectMediaItem[];
  proof: ProofDocument[];
  techSpecs: Array<{ label: string; items: string[] }>;
  credits: Array<{ name: string; role: string }>;
}

export interface Project {
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: ProjectCategory;
  featured: boolean;
  featuredTier: 'hero' | 'pair' | 'compact';
  timeline: string;
  role: string;
  attribution: string;
  statusNote?: string;
  liveUrlLabel?: string;
  liveUrl?: string;
  sandboxUrlLabel?: string;
  sandboxUrl?: string;
  githubUrlLabel?: string;
  githubUrl?: string;
  validationHeading?: string;
  galleryHeading?: string;
  collapsibleArchitecture?: boolean;
  overviewBlocks?: Array<{ label: string; text: string }>;
  teamCreditsText?: string;
  awards?: string[];
  stack: string[];
  stackText: string;
  overview: string;
  keyDesignDetail?: string;
  validationSummary?: ProjectValidationMetric[];
  validationNarrative?: string;
  architectureLayers?: ArchitectureLayer[];
  coverImage: ProjectMediaItem;
  secondaryPreviewImage?: ProjectMediaItem;
  gallery: ProjectMediaItem[];
  showLiveTokenSpecimen?: boolean;
  caseStudy?: RecruiterCaseStudy;
}

export const safeShowcaseViews: SafeShowcaseView[] = [
  {
    id: 'pwa',
    label: 'Alert PWA',
    src: '/images/safe/mobile-pwa-screens.png',
    alt: 'Three mobile screens of the SAFE Alert Occupant PWA showing All Clear status, Earthquake Detected take-cover instructions, and offline 5th floor evacuation map.',
    fit: 'contain',
    padding: 'p-5 md:p-7',
  },
  {
    id: 'hardware',
    label: 'Hardware unit',
    src: '/images/safe/hardware-unit.png',
    alt: 'Isolated SAFE green hardware enclosure with power switch, Drill Mode button, Calibration button, 16x2 LCD display, 12V siren, and red strobe beacon.',
    fit: 'contain',
    padding: 'p-4 md:p-6',
  },
  {
    id: 'exhibit',
    label: 'Exhibit booth',
    src: '/images/safe/IMG_20261210_075645_155.jpg',
    alt: 'CCS Research Exhibit 2026 booth with SAFE hardware, dashboard telemetry, and research poster.',
    fit: 'cover',
    padding: '',
  },
];

export const projectCategories: Array<'All' | ProjectCategory> = [
  'All',
  'Web & Cloud',
  'IoT & Desktop',
  'UI/UX & Figma',
];

export const projects: Project[] = [
  {
    slug: 'safe',
    title: 'SAFE: Smart Earthquake Response System',
    shortTitle: 'SAFE',
    subtitle:
      'Autonomous seismic alerting, encrypted cloud telemetry, and occupant check-in PWA for St. Benedict Hall, OLFU Valenzuela.',
    category: 'Web & Cloud',
    featured: true,
    featuredTier: 'hero',
    timeline: 'May 2026 to Dec 2026',
    role: 'Programmer I (Lead Full-Stack and Embedded Dev)',
    attribution:
      '4-member capstone team: Rajella Joy D. Iglesias (PM/Doc I), Carl Andrie M. Santos (Programmer I), Francine O. Aclaracion (Programmer II), Jeffrey B. Gonzales (Doc II).',
    liveUrlLabel: 'Open Live Dashboard',
    liveUrl: 'https://safe-system.site/dashboard',
    githubUrlLabel: 'GitHub Repo',
    githubUrl: 'https://github.com/carlandriesantos143-cpu/SAFE-System',
    awards: ['Best in Embedded Programming', '5th Place, IT Capstone Category'],
    stack: [
      'ESP32 (FreeRTOS)',
      'ADXL345 (100 Hz I2C)',
      'HiveMQ Cloud (MQTT TLS)',
      'Node.js REST API',
      'SQLite (WAL)',
      'Azure Ubuntu 24.04 LTS',
      'Cloudflare Tunnel',
      'PM2',
      'Firebase Cloud Messaging (HTTP v1)',
      'PWA',
    ],
    stackText:
      'ESP32 FreeRTOS (Arduino C++), ADXL345, HiveMQ Cloud MQTT over TLS, native Node.js HTTP server, SQLite (WAL), PM2, Azure Ubuntu 24.04 LTS VM, Cloudflare Tunnel, Firebase Cloud Messaging HTTP v1, Web Admin Dashboard (3-tier RBAC), and SAFE Alert Occupant PWA.',
    overview:
      'SAFE is a two-layer earthquake detection and campus response platform built for the five-story St. Benedict Hall at Our Lady of Fatima University Valenzuela. The sensing node detects sustained seismic shaking autonomously and drives local sirens and strobe beacons without waiting for internet access, while streaming encrypted telemetry to an Azure-hosted web dashboard and occupant check-in PWA.',
    caseStudy: {
      subtitle:
        'An automated earthquake alarm, live monitoring dashboard, and mobile safety check-in app built for a 5-story university building.',
      awardsContext: 'CCS Research Exhibit 2026',
      meta: [
        { label: 'Role', value: 'Lead Full-Stack and Embedded Dev' },
        { label: 'Timeline', value: 'May 2026 to Dec 2026' },
        { label: 'Team', value: '4-member capstone team' },
      ],
      video: {
        youtubeId: 'nyQJ9LBnItI',
        watchUrl: 'https://youtu.be/nyQJ9LBnItI',
        title: 'SAFE: Smart Earthquake Response System — Full System Walkthrough',
        poster: '/images/safe/walkthrough-poster.jpg',
        caption: 'Full system walkthrough: hardware detection, Web Admin Dashboard, and SAFE Alert mobile app.',
      },
      overview: [
        {
          label: 'The problem',
          text: 'The building had no automated earthquake alarm and relied on manual fire alarms, delaying warnings and leaving staff with no way to track who was safe.',
        },
        {
          label: 'What we built',
          text: 'A battery-backed wall sensor that triggers a siren and strobe automatically even without power or internet, connected to a web dashboard and mobile web app for push alerts, exit maps, and safety check-ins.',
        },
      ],
      results: [
        {
          label: 'DOST-PHIVOLCS simulator',
          value: '3 of 3 passed',
          detail: 'Triggered in 5.01 to 5.03 seconds on an official shake table.',
        },
        {
          label: 'User & expert evaluation',
          value: '4.69 / 5.00',
          detail: 'Rated Highly Acceptable under ISO/IEC 25010 across 96 occupants and 5 IT professionals.',
        },
        {
          label: 'CCS Research Exhibit 2026',
          value: '2 awards',
          detail: 'Best in Embedded Programming and 5th Place in the IT Capstone Category.',
        },
      ],
      showcase: [
        {
          src: '/images/safe/dashboard-overview.png',
          alt: 'SAFE Command Center web dashboard on a laptop next to a phone showing the Earthquake Detected take-cover alert.',
          caption: 'SAFE Command Center dashboard and mobile emergency alert screen.',
          fit: 'contain',
        },
        {
          src: '/images/safe/mobile-pwa-screens.png',
          alt: 'Three phone screens of the SAFE Alert app: All Clear notice, Take Cover instructions, and a 5th floor exit map.',
          caption: 'Browser-based SAFE Alert app showing All Clear, Take Cover instructions, and offline floor exit maps.',
          fit: 'contain',
        },
        {
          src: '/images/safe/hardware-unit.png',
          alt: 'Green SAFE sensing enclosure with power switch, Drill Mode and Calibration buttons, status display, 12V siren, and red strobe beacon.',
          caption: 'Battery-backed sensing enclosure with Drill Mode, Calibration controls, 12V siren, and strobe beacon.',
          fit: 'contain',
        },
        {
          src: '/images/safe/phivolcs-simulator-photo.jpg',
          alt: 'The SAFE prototype being tested inside the DOST-PHIVOLCS Earthquake Simulator in Quezon City.',
          caption: 'Testing the live SAFE prototype inside the DOST-PHIVOLCS Earthquake Simulator in Quezon City.',
          fit: 'contain',
        },
      ],
      proof: [
        {
          title: 'Best in Embedded Programming',
          context: 'CCS Research Exhibit 2026, OLFU Valenzuela',
          date: 'Dec 10, 2026',
          src: '/images/safe/award-best-embedded.jpg',
          alt: 'Certificate of Recognition for Best in Embedded Programming at the CCS Research Exhibit 2026.',
        },
        {
          title: '5th Place, IT Capstone Category',
          context: 'CCS Research Exhibit 2026, OLFU Valenzuela',
          date: 'Dec 10, 2026',
          src: '/images/safe/award-5th-place.jpg',
          alt: 'Certificate of Recognition for 5th Place in the IT Capstone Category at the CCS Research Exhibit 2026.',
        },
        {
          title: 'Certificate of Appearance, DOST-PHIVOLCS',
          context: 'Proof of official earthquake simulator testing visit',
          date: 'Oct 13, 2026',
          note: 'not a product certification',
          src: '/images/safe/phivolcs-certificate-of-appearance.jpg',
          alt: 'DOST-PHIVOLCS Certificate of Appearance confirming the team tested a prototype device on the earthquake simulator on 13 October 2026.',
        },
      ],
      techSpecs: [
        {
          label: 'Sensing hardware',
          items: [
            'ESP32 dual-core FreeRTOS firmware (PlatformIO / Arduino C++)',
            'ADXL345 digital accelerometer at 100 Hz (I2C GPIO21/22)',
            '100-sample baseline calibration, 16x2 I2C LCD',
            '2-channel relay (GPIO26/27) driving a 12V siren and red strobe beacon',
            'Drill Mode and Calibration buttons (GPIO14/12), 5s auto-shutoff',
            '3S Li-ion battery backup with BMS',
          ],
        },
        {
          label: 'Detection rule',
          items: ['Sustained shake of +/-0.90 m/s^2 for 5s with 0.5s dip tolerance, evaluated on-device with no network needed'],
        },
        {
          label: 'Messaging',
          items: [
            'HiveMQ Cloud MQTTS over TLS (port 8883) with strict payload bounds validation',
            'Firebase Cloud Messaging (FCM HTTP v1 API, server-minted OAuth JWTs)',
          ],
        },
        {
          label: 'Backend and hosting',
          items: [
            'Native Node.js HTTP server (~40 REST endpoints)',
            'SQLite (safe_data.db in WAL mode)',
            'Azure Ubuntu 24.04 LTS VM managed by PM2',
            'Exposed through an outbound Cloudflare Tunnel',
          ],
        },
        {
          label: 'Apps and security',
          items: [
            '8-page Web Admin Dashboard with 3-tier RBAC',
            '10-page SAFE Alert occupant PWA with offline floor plans',
            'RA 10173 (Data Privacy Act) privacy controls',
          ],
        },
      ],
      credits: [
        { name: 'Rajella Joy D. Iglesias', role: 'PM/Doc I' },
        { name: 'Carl Andrie M. Santos', role: 'Programmer I' },
        { name: 'Francine O. Aclaracion', role: 'Programmer II' },
        { name: 'Jeffrey B. Gonzales', role: 'Doc II' },
      ],
    },
    coverImage: {
      src: '/images/safe/mobile-pwa-screens.png',
      alt: 'Three mobile screens of the SAFE Alert Occupant PWA showing All Clear status, Earthquake Detected take-cover instructions, and offline 5th floor evacuation map.',
      caption: 'SAFE Alert Occupant PWA mobile views: All Clear notice, emergency alert prompt, and offline St. Benedict Hall 5th floor exit map.',
      fit: 'contain',
      frameLabel: 'SAFE Alert Occupant PWA',
    },
    secondaryPreviewImage: {
      src: '/images/safe/hardware-unit.png',
      alt: 'Isolated SAFE green hardware enclosure with power switch, Drill Mode button, Calibration button, 16x2 LCD display, 12V siren, and red strobe beacon.',
      caption: 'Autonomous ESP32 hardware unit with 16x2 I2C LCD, Drill Mode and Calibration controls, 12V siren, and red strobe beacon.',
      fit: 'contain',
    },
    gallery: [],
  },
  {
    slug: 'tala',
    title: 'TALA: Philippine Offline Health Guide',
    shortTitle: 'TALA',
    subtitle:
      'A barangay-neutral Philippine health guide PWA that works offline during typhoons and brownouts, with 1-tap Filipino and English triage, nationwide emergency hotlines, and a 1-click Recruiter Sandbox.',
    category: 'Web & Cloud',
    featured: true,
    featuredTier: 'pair',
    timeline: 'Mar 2026 to Dec 2026',
    role: 'Lead Full-Stack Developer and Product Designer',
    attribution:
      'Independently rebuilt and shipped as a nationwide civic-tech PWA (originally prototyped for Capstone 1 with a 4-member OLFU team).',
    liveUrlLabel: 'Open Live App',
    liveUrl: 'https://tala-system-sigma.vercel.app',
    sandboxUrlLabel: 'Open Recruiter Sandbox',
    sandboxUrl: 'https://tala-system-sigma.vercel.app/?sandbox=1',
    githubUrlLabel: 'GitHub Repo',
    githubUrl: 'https://github.com/carlandriesantos143-cpu/tala-system',
    validationHeading: 'Key outcomes',
    galleryHeading: 'Interface previews',
    collapsibleArchitecture: true,
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'React Router',
      'Tailwind CSS',
      'Lucide React',
      'vite-plugin-pwa (Workbox)',
      'Dexie.js (IndexedDB)',
      'Persistent Storage API',
      'Supabase (PostgreSQL, RLS, Auth, Edge Functions)',
      'Vitest',
    ],
    stackText:
      'React, TypeScript, Vite, React Router, Tailwind CSS, Lucide React, React.lazy code-splitting, vite-plugin-pwa (Workbox), Dexie.js (IndexedDB), Persistent Storage API, Supabase (PostgreSQL, Row Level Security, Auth, Edge Functions, database triggers), and Vitest.',
    overview:
      'TALA is a general-purpose, barangay-neutral Philippine Offline Health Guide PWA built for families on entry-level phones during typhoons, flooding, and brownouts. Originally prototyped for Capstone 1 before our team pivoted Capstone 2 to SAFE when local health office protocol clearance was unavailable for academic deployment, I independently rebuilt and shipped TALA as a reusable nationwide civic-tech web app.',
    overviewBlocks: [
      {
        label: 'The problem',
        text: 'During typhoons, flooding, and brownouts, families lose mobile data just when they need reliable triage guidance, first-aid steps, and emergency hotlines. Static PDFs and login-gated portals fail on entry-level phones under poor connectivity.',
      },
      {
        label: 'What I built',
        text: 'Originally prototyped for Capstone 1 before our team pivoted Capstone 2 to SAFE due to local health office protocol clearance constraints, I independently rebuilt and shipped TALA as a barangay-neutral Philippine Offline Health Guide. Residents get offline triage, a 1-tap FIL | EN switch, verified nationwide hotlines, and device-only My Local Contacts, while reviewers can test Health Staff and Super Admin views via an isolated ?sandbox=1 preview.',
      },
    ],
    keyDesignDetail:
      'Offline FIL | EN triage, nationwide PH hotlines, 1-click ?sandbox=1 recruiter preview, 106 / 106 passing Vitest tests, and WCAG 2.1 AA compliance.',
    validationSummary: [
      {
        label: 'Offline bilingual care',
        value: '1-tap FIL | EN',
        detail:
          'Works offline during typhoons and brownouts with step-by-step triage care cards, real nationwide PH hotlines (911, Red Cross 143, NDRRMC, DOH, BFP, NCMH 1553, Coast Guard, UP-PGH Poison Control), and device-only My Local Contacts saved in local IndexedDB (never uploaded to any server).',
      },
      {
        label: 'Live 3-tier access & sandbox',
        value: '?sandbox=1 preview',
        detail:
          'Live Supabase-backed 3-tier Role-Based Access Control (Zero-Login Resident, Health Staff, Super Admin) with an isolated recruiter preview mode so hiring managers can test every role without credentials or modifying live data.',
      },
      {
        label: 'Automated & WCAG checks',
        value: '106 / 106 passing',
        detail:
          'Verified across 17 Vitest test suites and hardened to WCAG 2.1 AA accessibility and ISO/IEC 25010 product quality standards.',
      },
    ],
    architectureLayers: [
      {
        title: 'Bundle Optimization and Offline-First PWA',
        summary:
          'Strict React.lazy code-splitting isolates admin and Recharts charting bundles from the resident entry chunk and Service Worker precache. Dexie.js over IndexedDB powers the Day-0 fallback seed, device-only My Local Contacts (never uploaded to any server), and an interactive Offline Preview outbox sync queue.',
        specs: [
          'Entry bundle reduction: 1,264 kB to 179.8 kB (-85.8%) via strict React.lazy splitting',
          'Workbox precache reduction: 1,740 KiB to 814.8 KiB (-53.2%) with 0 admin or Recharts chunks in sw.js',
          'Dexie.js (IndexedDB) Day-0 fallback seed + outbox sync queue + Persistent Storage API',
          'Device-only My Local Contacts saved locally in IndexedDB with zero server upload',
        ],
      },
      {
        title: 'Supabase 3-Tier RBAC, Edge Functions, and Audit Integrity',
        summary:
          'Backed by Supabase PostgreSQL with Row Level Security separating zero-login resident reads from authenticated Health Staff and Super Admin operations. Staff accounts are provisioned via Supabase Edge Functions, deactivated accounts fail closed at the database layer, triggers append tamper-proof records to audit_logs, and ?sandbox=1 isolates reviewer sessions from live records.',
        specs: [
          '3-tier RBAC: Zero-Login Resident, Health Staff, Super Admin',
          'Supabase PostgreSQL RLS policies + Edge Function staff provisioning',
          'Fail-closed account deactivation + tamper-proof trigger-backed audit_logs',
          'Isolated ?sandbox=1 Recruiter Demo Sandbox (Health Staff and Super Admin roles)',
        ],
      },
      {
        title: 'Privacy-by-Design, Accessibility, and Automated Verification',
        summary:
          'Built around RA 10173 (Data Privacy Act) zero-PII boundaries: residents never create accounts or upload personal medical data, and clinician handoffs use an Anonymous Health Summary. Verified across 17 Vitest test suites and audited to WCAG 2.1 AA and ISO/IEC 25010 standards.',
        specs: [
          'RA 10173 zero-PII boundaries + Anonymous Health Summary handoff card',
          '106 / 106 passing Vitest tests across 17 suites',
          'WCAG 2.1 AA accessibility and ISO/IEC 25010 quality verification',
          'Nationwide PH hotlines: 911, Red Cross 143, NDRRMC, DOH, BFP, NCMH 1553, Coast Guard, UP-PGH Poison Control',
        ],
      },
    ],
    teamCreditsText:
      'Original Capstone 1 prototype team (OLFU Valenzuela): Rajella Joy D. Iglesias (PM/Doc I), Carl Andrie M. Santos (Programmer I), Francine O. Aclaracion (Programmer II), Jeffrey B. Gonzales (Doc II). Independently rebuilt and shipped as a nationwide civic-tech PWA by Carl Andrie M. Santos.',
    coverImage: {
      src: '/images/tala/cover.png',
      alt: 'TALA Philippine Offline Health Guide showing the resident home screen with FIL and EN switcher, Start Health Triage, Health Guides, Hotlines and Contacts, and Emergency SOS next to the mobile Step 5 Care Card.',
      caption:
        'Resident Offline Health Guide home (1-tap FIL | EN switcher, Offline Preview, Emergency SOS) paired with the mobile triage care card.',
      fit: 'contain',
    },
    gallery: [
      {
        src: '/images/tala/triage-mobile.png',
        alt: 'TALA mobile symptom triage Step 5 of 5 Care Card showing Visit Community Health Station within 4 hours, Offline Preview toggle, and Anonymous Health Summary for clinician handoff.',
        caption:
          'Mobile triage Care Card (Step 5 of 5) with urgent next steps, Offline Preview status, and zero-PII Anonymous Health Summary.',
        fit: 'contain',
      },
      {
        src: '/images/tala/admin-portal.png',
        alt: 'TALA Recruiter Demo Sandbox Super Admin Dashboard showing Demo Sandbox Mode banner, Switch to Health Staff control, content inventory counts, symptom category bar chart, triage result donut chart, and Recent Activity.',
        caption:
          'Isolated ?sandbox=1 Recruiter Demo Sandbox (Super Admin view with Switch to Health Staff, live analytics charts, and audit controls).',
        fit: 'contain',
      },
    ],
  },
  {
    slug: 'smart-study-desk',
    title: 'Smart Study Desk: Productivity Monitor',
    shortTitle: 'Smart Study Desk',
    subtitle:
      'School project translating a 6-screen Figma prototype into reusable Python Tkinter UI components backed by Raspberry Pi Pico W 2 sensors and MySQL.',
    category: 'IoT & Desktop',
    featured: true,
    featuredTier: 'pair',
    timeline: 'Apr 2026 to Jun 2026',
    role: 'UI/UX Designer and Python / Embedded Developer',
    attribution: 'School project at Our Lady of Fatima University Valenzuela.',
    collapsibleArchitecture: true,
    galleryHeading: 'Hardware and desk setup',
    stack: ['Figma', 'Python', 'Tkinter', 'MySQL', 'MicroPython', 'Raspberry Pi Pico W 2'],
    stackText:
      'Figma (6-screen prototype), Python, Tkinter (reusable desktop UI components), Raspberry Pi Pico W 2 (MicroPython), USB serial telemetry, and MySQL.',
    overview:
      'Smart Study Desk pairs a desktop productivity monitor written in Python Tkinter with a custom Raspberry Pi Pico W 2 sensor unit. Starting from a 6-screen Figma design, the interface was translated into modular Tkinter components displaying a Pomodoro timer ring, ambient light, noise level, desk presence, screen distance, touch input status, and a real-time session activity chart stored in MySQL.',
    architectureLayers: [
      {
        title: 'Desktop UI Component System (Figma to Python Tkinter)',
        summary:
          'Translated a 6-screen Figma prototype into reusable Python Tkinter modules (sidebar, topbar, timer card, sensor cards, graph strip, session panel, settings panel, and toast notifications) wired to a background serial reader and an auto-initializing MySQL database.',
        specs: [
          '6-screen Figma prototype translated to Tkinter',
          'Modular ui/ components: timer_card, sensor_cards, graph_strip, toast',
          'Threaded USB serial reader + MySQL persistence',
        ],
      },
      {
        title: 'Raspberry Pi Pico W 2 Sensor Enclosure',
        summary:
          'Compact desk enclosure running MicroPython on a Raspberry Pi Pico W 2 with PIR presence detection, ultrasonic screen-distance sensing, ambient light and sound sensing, capacitive touch trigger, and a local OLED status display.',
        specs: [
          'Raspberry Pi Pico W 2 (MicroPython)',
          'HY-SRF05 ultrasonic distance + PIR presence sensors',
          'Ambient light, sound, and capacitive touch inputs',
          'On-unit OLED readout for session and desk status',
        ],
      },
    ],
    coverImage: {
      src: '/images/study-desk/IMG_20260427_202932_532.jpg',
      alt: 'Smart Study Desk Python Tkinter desktop app displaying live light, noise, presence, distance, and session activity readings alongside modular Python code.',
      caption: 'Python Tkinter monitor running live sensor cards, toast alert, and session activity chart alongside modular source files.',
      fit: 'cover',
    },
    gallery: [
      {
        src: '/images/study-desk/IMG_20260427_190455_931.jpg',
        alt: 'Full desk setup showing the Smart Study Desk desktop UI above the clear hardware sensor enclosure.',
        caption: 'Desk setup pairing the Tkinter productivity monitor with the clear sensor enclosure below the screen.',
        fit: 'cover',
      },
      {
        src: '/images/study-desk/IMG_20260427_203040_568.jpg',
        alt: 'Close-up of the clear Smart Study Desk sensor unit showing ultrasonic sensor, PIR dome, wiring, and OLED display.',
        caption: 'Raspberry Pi Pico W 2 sensor enclosure showing ultrasonic distance, PIR presence, touch trigger, and OLED readout.',
        fit: 'cover',
      },
      {
        src: '/images/study-desk/IMG_20260428_115110_179.jpg',
        alt: 'Hardware unit held in front of the live Tkinter app showing synced readings over COM6 serial.',
        caption: 'Hardware unit streaming real-time distance, light, and presence readings over serial into the desktop app.',
        fit: 'cover',
      },
    ],
  },
  {
    slug: 'portfolio-design-system',
    title: 'Portfolio Minimalist Light Design System',
    shortTitle: 'Minimalist Light Design System',
    subtitle:
      'Editorial light token system, responsive layouts, and reusable Figma components created for this portfolio.',
    category: 'UI/UX & Figma',
    featured: true,
    featuredTier: 'compact',
    timeline: '2026',
    role: 'Product Designer and Frontend Engineer',
    attribution: 'Independent Figma system and React + Tailwind CSS implementation.',
    stack: ['Figma', 'Tailwind CSS 4', 'CSS Custom Properties', 'Inter', 'JetBrains Mono', 'Lucide React', 'WCAG AA'],
    stackText:
      'Figma component library, 6-token Minimalist Light color palette, Inter and JetBrains Mono type scale, responsive 1152px editorial grid, and React + Tailwind CSS implementation.',
    overview:
      'Built to bring visual restraint and fast scannability to my engineering portfolio. Instead of repeating uniform cards across every route, the system uses open #FFFFFF canvases, subtle #F8FAFC bands, 1px #E2E8F0 horizontal hairlines, and three surface modes (Experience, Operate, Read) tuned to each page job.',
    architectureLayers: [
      {
        title: 'Strict 90 / 8 / 2 Surface and Token Discipline',
        summary:
          '90% open white and cool-gray surfaces (#FFFFFF, #F8FAFC), 8% structural ink and 1px hairlines (#0F172A, #475569, #64748B, #E2E8F0), and 2% focal blue accent (#2563EB) reserved for active states, key links, and verified honors. Zero gradients, zero drop shadows, and zero decorative boxes.',
        specs: [
          'Canvas: #FFFFFF and #F8FAFC bands',
          'Dividers: 1px solid #E2E8F0 hairlines',
          'Ink: #0F172A, #475569, #64748B (WCAG AA)',
          'Accent: #2563EB (single focal blue)',
          'Status dot: #16A34A (availability indicator only)',
        ],
      },
      {
        title: 'Typography and Surface Modes',
        summary:
          'Pairs Inter (clamp display scale down to 16px readable body copy at 60ch to 68ch measure) with JetBrains Mono restricted strictly to factual technical metadata such as dates, credential IDs, hardware specs, URLs, and validation measurements.',
        specs: [
          'Display H1: clamp(2.25rem, 4vw, 3.25rem) Inter Bold',
          'Monospace data only: JetBrains Mono',
          'Max container: 1152px, responsive down to 390px',
          'Keyboard-first modals with Escape & focus return',
        ],
      },
    ],
    coverImage: {
      src: '/images/design-system/figma-tokens.png',
      alt: 'Figma component sheet and Minimalist Light token documentation for Carl Santos portfolio.',
      caption: 'Figma token sheet and component documentation.',
      fit: 'contain',
    },
    gallery: [],
    showLiveTokenSpecimen: true,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function isConfiguredUrl(url?: string): url is string {
  return Boolean(url && /^https?:\/\//i.test(url.trim()));
}
