export type CertCategory = 'Google' | 'Cisco and Security' | 'Certiport / IT' | 'AI and Leadership';

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  scope?: string;
  category: CertCategory;
  credentialId: string;
  verifyUrl: string;
  verificationNote?: string;
  imagePath: string;
}

export interface AcademicAward {
  id: string;
  title: string;
  event: string;
  institution: string;
  date: string;
  projectSlug: string;
  projectName: string;
  imagePath: string;
}

export const certificationCategories: Array<'All' | CertCategory> = [
  'All',
  'Google',
  'Cisco and Security',
  'Certiport / IT',
  'AI and Leadership',
];

export const certifications: Certification[] = [
  {
    id: 'google-ux-design',
    title: 'Google UX Design Professional Certificate',
    issuer: 'Google / Coursera',
    date: 'Aug 21, 2026',
    scope: '8 courses',
    category: 'Google',
    credentialId: 'M1AEBSFE2YYE',
    verifyUrl: 'https://coursera.org/verify/professional-cert/M1AEBSFE2YYE',
    imagePath: '',
  },
  {
    id: 'google-data-analysis-python',
    title: 'Google Data Analysis with Python Specialization',
    issuer: 'Google / Coursera',
    date: 'Sep 14, 2026',
    category: 'Google',
    credentialId: 'BV4WP3LW12GV',
    verifyUrl: 'https://coursera.org/verify/specialization/BV4WP3LW12GV',
    imagePath: '',
  },
  {
    id: 'google-prompting-essentials',
    title: 'Google Prompting Essentials',
    issuer: 'Google / Coursera',
    date: 'Aug 24, 2026',
    scope: '4 courses',
    category: 'Google',
    credentialId: 'MOPE5EQBF2RC',
    verifyUrl: 'https://coursera.org/verify/specialization/MOPE5EQBF2RC',
    imagePath: '',
  },
  {
    id: 'google-agile-essentials',
    title: 'Google Agile Essentials',
    issuer: 'Google / Coursera',
    date: 'Aug 15, 2026',
    category: 'Google',
    credentialId: 'HZSOJR6Y462V',
    verifyUrl: 'https://coursera.org/verify/specialization/HZSOJR6Y462V',
    imagePath: '',
  },
  {
    id: 'google-ai-professional',
    title: 'Google AI Professional Certificate',
    issuer: 'Google / Coursera',
    date: '2026',
    category: 'Google',
    credentialId: '',
    verifyUrl: '',
    verificationNote: 'Available on request',
    imagePath: '',
  },
  {
    id: 'cisco-ccst-cybersecurity',
    title: 'Cisco Certified Support Technician (CCST): Cybersecurity',
    issuer: 'Cisco Systems',
    date: 'Jul 25, 2026',
    category: 'Cisco and Security',
    credentialId: 'nyNB-uTHV',
    verifyUrl: 'https://verify.certiport.com',
    imagePath: '',
  },
  {
    id: 'ccna-intro-networks',
    title: 'CCNA: Introduction to Networks',
    issuer: 'Cisco Networking Academy / OLFU Valenzuela',
    date: 'Dec 17, 2025',
    category: 'Cisco and Security',
    credentialId: '',
    verifyUrl: '',
    verificationNote: 'Completion certificate',
    imagePath: '',
  },
  {
    id: 'cisco-python-essentials-1',
    title: 'Python Essentials 1',
    issuer: 'Cisco Networking Academy / OLFU Valenzuela',
    date: 'Dec 03, 2025',
    category: 'Cisco and Security',
    credentialId: '',
    verifyUrl: '',
    verificationNote: 'Completion certificate',
    imagePath: '',
  },
  {
    id: 'certiport-it-specialist-python',
    title: 'IT Specialist: Python',
    issuer: 'Certiport',
    date: 'Jul 18, 2026',
    category: 'Certiport / IT',
    credentialId: 'MCGA-s4NA',
    verifyUrl: 'https://verify.certiport.com',
    imagePath: '',
  },
  {
    id: 'certiport-it-specialist-networking',
    title: 'IT Specialist: Networking',
    issuer: 'Certiport',
    date: '2026',
    category: 'Certiport / IT',
    credentialId: '',
    verifyUrl: '',
    verificationNote: 'Available on request',
    imagePath: '',
  },
  {
    id: 'asean-ahead-ai',
    title: 'ASEAN Ahead: AI Career Readiness',
    issuer: 'ASEAN Foundation and LinkedIn',
    date: 'Aug 21, 2026',
    category: 'AI and Leadership',
    credentialId: '',
    verifyUrl: 'https://ada.aseanfoundation.org',
    imagePath: '',
  },
];

export const academicAwards: AcademicAward[] = [
  {
    id: 'ccs-best-embedded-2026',
    title: 'Best in Embedded Programming',
    event: 'CCS Research Exhibit 2026',
    institution: 'Our Lady of Fatima University Valenzuela',
    date: 'Dec 10, 2026',
    projectSlug: 'safe',
    projectName: 'SAFE: Smart Earthquake Response System',
    imagePath: '/images/safe/award-best-embedded.jpg',
  },
  {
    id: 'ccs-fifth-place-capstone-2026',
    title: '5th Place, IT Capstone Category',
    event: 'CCS Research Exhibit 2026',
    institution: 'Our Lady of Fatima University Valenzuela',
    date: 'Dec 10, 2026',
    projectSlug: 'safe',
    projectName: 'SAFE: Smart Earthquake Response System',
    imagePath: '/images/safe/award-5th-place.jpg',
  },
];

export interface CertificationIssuerGroup {
  issuerLabel: string;
  titles: string[];
}

export function getCertificationIssuerGroups(): CertificationIssuerGroup[] {
  const specs: Array<{ issuerLabel: string; match: (cert: Certification) => boolean }> = [
    { issuerLabel: 'Google', match: (cert) => cert.category === 'Google' },
    { issuerLabel: 'Cisco', match: (cert) => cert.category === 'Cisco and Security' },
    { issuerLabel: 'Certiport', match: (cert) => cert.category === 'Certiport / IT' },
    { issuerLabel: 'ASEAN', match: (cert) => cert.category === 'AI and Leadership' },
  ];

  return specs
    .map((group) => ({
      issuerLabel: group.issuerLabel,
      titles: certifications
        .filter(group.match)
        .map((cert) => cert.title.replace(/^Google\s+/i, '').replace(/^Cisco Certified Support Technician \(CCST\):/i, 'CCST')),
    }))
    .filter((group) => group.titles.length > 0);
}
