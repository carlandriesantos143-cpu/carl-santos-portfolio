export interface StackCategory {
  label: string;
  items: string[];
  summary: string;
}

export interface OjtReadinessRow {
  label: string;
  value: string;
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
  homeCoreStack: Array<{ label: string; summary: string }>;
  technicalStack: StackCategory[];
  ojtReadiness: OjtReadinessRow[];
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
  availabilityLabel: 'Available Jan 2027 for 500-hour OJT',
  resumePath: '/resume/Carl_Andrie_Santos_Resume.pdf',
  portraitPath: '/images/Profile.jpg',
  heroHeadline: 'Frontend, UI/UX, and cloud web systems built to hold up offline.',
  heroIntro:
    "I'm Carl Andrie Santos, a BSIT senior at OLFU Valenzuela. I design in Figma and build React, TypeScript, and Azure systems, including a DOST-PHIVOLCS tested earthquake alert platform.",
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
  homeCoreStack: [
    {
      label: 'Frontend & UI/UX',
      summary: 'React, TypeScript, Tailwind CSS, Vite, Figma, Progressive Web Apps (PWA)',
    },
    {
      label: 'Backend & Cloud',
      summary: 'Node.js, REST APIs, Supabase (PostgreSQL, RLS), SQLite, Microsoft Azure, Cloudflare Tunnel',
    },
    {
      label: 'Embedded & Tools',
      summary: 'ESP32 (FreeRTOS), Python, Git, GitHub, Linux basics, Chrome DevTools',
    },
  ],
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
  ojtReadiness: [
    {
      label: 'Preferred roles',
      value: 'Frontend, UI/UX, or IT/Cloud internship',
    },
    {
      label: 'Availability',
      value: 'Jan 2027, 500-hour OJT',
    },
    {
      label: 'Location',
      value: 'Valenzuela City, PH (Onsite or Hybrid)',
    },
    {
      label: 'Day-1 stack',
      value: 'Figma, React, TypeScript, Tailwind CSS, Azure and Linux basics',
    },
  ],
};
