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
                I build practical software that stays dependable when conditions are not ideal: slow campus Wi-Fi,
                power outages, or high-stress emergencies. Whether starting from a Figma wireframe or debugging
                hardware telemetry, I care most about interfaces people can understand in seconds.
              </p>
              <p className="text-base leading-[1.7] text-[#475569]">
                Working across both UI design and full-stack engineering helps me balance clean typography with real
                constraints like offline storage, database security rules, and accessible keyboard navigation. Shipping
                SAFE with a four-member capstone team and independently rebuilding TALA taught me how to take a system
                from prototype to deployment.
              </p>
              <p className="text-base leading-[1.7] text-[#475569]">
                For my upcoming internship, I want to contribute to a team building production React and TypeScript
                interfaces, design systems, or cloud-backed IT tools while picking up stronger code review and
                operations habits.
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

      {/* Target OJT Scope and Readiness (2-Column Hairline Index) */}
      <section className="bg-[#FFFFFF] py-14 md:py-20">
        <div className="mx-auto max-w-[1152px] px-5 md:px-8">
          <h2 className="font-section mb-8 text-[#0F172A]">Target OJT scope and readiness</h2>

          <dl className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
            {siteConfig.ojtReadiness.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-1 gap-2 py-5 md:grid-cols-[240px_1fr] md:gap-10"
              >
                <dt className="text-sm font-semibold text-[#0F172A]">{row.label}</dt>
                <dd className="text-[15px] leading-[1.65] text-[#475569]">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}
