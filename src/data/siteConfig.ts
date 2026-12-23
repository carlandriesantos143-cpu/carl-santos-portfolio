export interface StackCategory {
  label: string;
  items: string[];
  summary: string;
}

export interface WorkingStep {
  step: string;
  title: string;
  description: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  location: string;
  email: string;
  phone: string;
  phoneHref: string;
  githubUrl: string;
  githubHandle: string;
  linkedinUrl: string;
  linkedinHandle: string;
  availabilityLabel: string;
  resumePath: string;
  portraitPath: string;
  heroHeadline: string;
  heroIntro: string;
  education: {
    degree: string;
    institution: string;
    location: string;
    timeline: string;
    coursework: string[];
  };
  technicalStack: StackCategory[];
  workingMethod: WorkingStep[];
}

export const siteConfig: SiteConfig = {
  name: 'Carl Andrie M. Santos',
  shortName: 'Carl Santos',
  location: 'Valenzuela City, PH',
  email: 'carlandriesantos3@gmail.com',
  phone: '+63 992 526 8339',
  phoneHref: 'tel:+639925268339',
  githubUrl: 'https://github.com/carlandriesantos143-cpu',
  githubHandle: 'github.com/carlandriesantos143-cpu',
  linkedinUrl: 'https://linkedin.com/in/carl-andrie-santos-1b2240329',
  linkedinHandle: 'linkedin.com/in/carl-andrie-santos-1b2240329',
  availabilityLabel: 'Available for OJT / Internship (Jan 2027)',
  resumePath: '/resume/Carl_Andrie_Santos_Resume.pdf',
  portraitPath: '/images/Profile.jpg',
  heroHeadline: 'Building clean interfaces and resilient web systems.',
  heroIntro:
    'Fourth-year BS Information Technology student at Our Lady of Fatima University Valenzuela seeking a 500-hour Frontend, UI/UX, or IT/Cloud internship for the 2nd Semester of SY 2026-2027. I design in Figma and build offline-capable React, TypeScript, and Microsoft Azure web systems.',
  education: {
    degree: 'Bachelor of Science in Information Technology',
    institution: 'Our Lady of Fatima University',
    location: 'Valenzuela City, Philippines',
    timeline: 'Aug 2023 to Aug 2027 (Expected)',
    coursework: [
      'Web Systems and Technologies',
      'Human-Computer Interaction and UI/UX Prototyping',
      'Database Management Systems (SQL)',
      'Networking Fundamentals (Cisco NetAcad)',
      'Information Assurance and Security',
      'Systems Integration and Capstone Project',
    ],
  },
  technicalStack: [
    {
      label: 'Languages',
      items: ['TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Python', 'SQL', 'Arduino C++', 'MicroPython'],
      summary: 'TypeScript, JavaScript (ES6+), HTML5, CSS3, Python, SQL, Arduino C++, MicroPython',
    },
    {
      label: 'Frontend and UI/UX',
      items: [
        'React',
        'React Router',
        'Vite',
        'Tailwind CSS',
        'Progressive Web Apps (PWA)',
        'Workbox',
        'IndexedDB (Dexie.js)',
        'Figma',
        'Wireframing',
        'Prototyping',
        'Responsive Design',
      ],
      summary:
        'React, React Router, Vite, Tailwind CSS, Progressive Web Apps (Workbox, Dexie.js / IndexedDB), Figma wireframing, prototyping, and responsive design systems',
    },
    {
      label: 'Backend, cloud, and IoT',
      items: [
        'Node.js',
        'REST APIs',
        'Supabase (PostgreSQL, RLS, Auth)',
        'Firebase Cloud Messaging (FCM)',
        'MySQL',
        'SQLite (WAL)',
        'Microsoft Azure (Ubuntu VM)',
        'Cloudflare Tunnel',
        'PM2',
        'HiveMQ Cloud (MQTT over TLS)',
        'ESP32 (FreeRTOS)',
        'Raspberry Pi Pico W 2',
      ],
      summary:
        'Node.js REST APIs, SQLite (WAL), PostgreSQL, MySQL, Supabase (RLS, Auth), Firebase Cloud Messaging, Microsoft Azure Ubuntu VM, Cloudflare Tunnel, PM2, HiveMQ MQTT, ESP32, and Raspberry Pi Pico W 2',
    },
    {
      label: 'Tools',
      items: ['Git', 'GitHub', 'Chrome DevTools', 'Linux basics', 'PlatformIO', 'PyCharm', 'VS Code'],
      summary: 'Git, GitHub, Chrome DevTools, Linux basics, PlatformIO, PyCharm, VS Code',
    },
  ],
  workingMethod: [
    {
      step: 'Step 1',
      title: 'Design first',
      description:
        'Map real content, navigation flows, and responsive layouts in Figma before writing component code so visual hierarchy stays deliberate.',
    },
    {
      step: 'Step 2',
      title: 'Build resilient',
      description:
        'Write typed React and backend code with offline storage, payload validation, and clean error states so systems stay usable under poor connectivity.',
    },
    {
      step: 'Step 3',
      title: 'Validate and ship',
      description:
        'Test hardware and web flows against real environmental constraints, audit accessibility across desktop and mobile viewports, and deploy cleanly.',
    },
  ],
};
