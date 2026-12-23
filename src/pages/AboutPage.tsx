import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export function AboutPage() {
  return (
    <div>
      {/* 2-Column Bio and Portrait (Experience + Read mode) */}
      <section className="border-b border-[#E2E8F0] bg-[#FFFFFF] py-14 md:py-20">
        <div className="mx-auto max-w-[1152px] px-5 md:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1fr_300px] lg:gap-16">
            <div className="max-w-[64ch] space-y-5">
              <h1 className="font-display text-[#0F172A]">About</h1>
              <p className="text-base leading-[1.7] text-[#475569]">
                I am {siteConfig.name}, a fourth-year Bachelor of Science in Information Technology student at Our Lady
                of Fatima University Valenzuela. My work focuses on React and TypeScript frontend architecture, Figma
                product design, and practical cloud and IoT deployments.
              </p>
              <p className="text-base leading-[1.7] text-[#475569]">
                For our 4-member capstone project, SAFE: Smart Earthquake Response System, I served as Programmer I,
                writing the ESP32 FreeRTOS sensing firmware, the Node.js and SQLite backend deployed on an Azure Ubuntu
                VM behind Cloudflare Tunnel, the 8-page Web Admin Dashboard, and the 10-page SAFE Alert occupant PWA.
              </p>
              <p className="text-base leading-[1.7] text-[#475569]">
                Across web and desktop builds like TALA and Smart Study Desk, I prioritize clear visual hierarchy,
                offline resilience for low-connectivity environments, and privacy-by-design data handling aligned with
                RA 10173.
              </p>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <Link
                  to="/work"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#2563EB] transition-colors duration-150 hover:text-[#0F172A]"
                >
                  <span>Browse selected work</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:text-[#2563EB]"
                >
                  <span>Get in touch</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="w-full max-w-[300px] lg:justify-self-end">
              <div className="h-[340px] w-full overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC]">
                <img
                  src={siteConfig.portraitPath}
                  alt="Portrait of Carl Andrie M. Santos"
                  width={1024}
                  height={1024}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-contain object-bottom pt-10 mix-blend-multiply"
                />
              </div>
              <p className="mt-3 text-xs text-[#64748B]">{siteConfig.location}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Education and Coursework (#F8FAFC subtle band) */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-14 md:py-20">
        <div className="mx-auto max-w-[1152px] px-5 md:px-8">
          <h2 className="font-section mb-8 text-[#0F172A]">Education</h2>

          <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
            <div className="grid grid-cols-1 gap-2 py-5 md:grid-cols-[240px_1fr] md:gap-10">
              <h3 className="text-sm font-semibold text-[#0F172A]">Degree</h3>
              <p className="text-[15px] font-medium text-[#0F172A]">{siteConfig.education.degree}</p>
            </div>

            <div className="grid grid-cols-1 gap-2 py-5 md:grid-cols-[240px_1fr] md:gap-10">
              <h3 className="text-sm font-semibold text-[#0F172A]">Institution</h3>
              <p className="text-[15px] text-[#475569]">
                {siteConfig.education.institution}, {siteConfig.education.location}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2 py-5 md:grid-cols-[240px_1fr] md:gap-10">
              <h3 className="text-sm font-semibold text-[#0F172A]">Timeline</h3>
              <p className="font-mono text-sm text-[#0F172A]">{siteConfig.education.timeline}</p>
            </div>

            <div className="grid grid-cols-1 gap-2 py-5 md:grid-cols-[240px_1fr] md:gap-10">
              <h3 className="text-sm font-semibold text-[#0F172A]">Relevant coursework</h3>
              <p className="max-w-[66ch] text-[15px] leading-[1.7] text-[#475569]">
                {siteConfig.education.coursework.join(', ')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Working Method (Chronological 3-Step Sequence) */}
      <section className="bg-[#FFFFFF] py-14 md:py-20">
        <div className="mx-auto max-w-[1152px] px-5 md:px-8">
          <h2 className="font-section mb-8 text-[#0F172A]">Working method</h2>

          <ol className="grid grid-cols-1 gap-10 border-t border-[#E2E8F0] pt-8 md:grid-cols-3 md:gap-10">
            {siteConfig.workingMethod.map((item) => (
              <li key={item.title} className="space-y-2.5">
                <p className="text-xs font-medium text-[#64748B]">{item.step}</p>
                <h3 className="font-subhead text-[#0F172A]">{item.title}</h3>
                <p className="text-[15px] leading-[1.65] text-[#475569]">{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
