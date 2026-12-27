import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { isConfiguredUrl, projects, safeShowcaseViews } from '../data/projects';
import { certifications, highlightCredentials } from '../data/certifications';
import { MediaFrame } from '../components/MediaFrame';
import { CopyEmailButton } from '../components/CopyEmailButton';

export function HomePage() {
  const safeProject = projects.find((project) => project.slug === 'safe')!;
  const pairedProjects = projects.filter((project) => project.featuredTier === 'pair');

  const [activeSafeView, setActiveSafeView] = useState(safeShowcaseViews[0].id);
  const currentSafeView =
    safeShowcaseViews.find((view) => view.id === activeSafeView) ?? safeShowcaseViews[0];

  return (
    <div>
      {/* Hero Section (Experience mode, open #FFFFFF canvas) */}
      <section className="bg-[#FFFFFF] pb-10 pt-8 md:py-24">
        <div className="mx-auto max-w-[1152px] px-5 md:px-8">
          <div className="grid grid-cols-1 items-center gap-6 md:gap-10 lg:grid-cols-[1fr_320px] lg:gap-16">
            <div>
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-medium text-[#475569] md:mb-4">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#16A34A]" aria-hidden="true" />
                <span>{siteConfig.availabilityLabel}</span>
              </p>

              <h1 className="font-display max-w-[21ch] text-[#0F172A]">
                {siteConfig.heroHeadline}
              </h1>
              <p className="mt-4 max-w-[56ch] text-[15px] leading-[1.6] text-[#475569] md:mt-6 md:text-base md:leading-[1.65]">
                {siteConfig.heroIntro}
              </p>

              <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6 md:mt-8">
                <a
                  href="#selected-work"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#0F172A] px-5 text-sm font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#2563EB] sm:w-auto"
                >
                  <span>View selected work</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
                  <a
                    href={siteConfig.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1 text-sm font-medium text-[#475569] transition-colors duration-150 hover:text-[#2563EB]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                  </a>

                  <CopyEmailButton
                    variant="inline"
                    label="Copy email"
                    className="min-h-[44px] text-[#475569]"
                  />
                </div>
              </div>
            </div>

            <div className="mx-auto w-full max-w-[216px] sm:max-w-[260px] lg:mx-0 lg:max-w-[320px] lg:justify-self-end">
              <div className="h-[228px] w-full overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC] sm:h-[280px] lg:h-[360px]">
                <img
                  src={siteConfig.portraitPath}
                  alt="Portrait of Carl Andrie M. Santos"
                  width={1024}
                  height={1024}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-contain object-bottom pt-3 mix-blend-multiply sm:pt-5 lg:pt-10"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work Section (#F8FAFC subtle band with 2-tier scale variation) */}
      <section
        id="selected-work"
        className="scroll-mt-[72px] border-t border-[#E2E8F0] bg-[#F8FAFC] py-16 md:py-24"
      >
        <div className="mx-auto max-w-[1152px] px-5 md:px-8">
          <div className="flex flex-col gap-3 pb-10 sm:flex-row sm:items-end sm:justify-between md:pb-12">
            <h2 className="font-section text-[#0F172A]">Selected work</h2>
            <Link
              to="/work"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#2563EB] transition-colors duration-150 hover:text-[#0F172A] md:min-h-[36px]"
            >
              <span>View all work &amp; filters ({projects.length})</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Tier 1: Full-width 2-column Featured Showcase (SAFE) */}
          <article className="grid grid-cols-1 gap-8 border-b border-[#E2E8F0] pb-14 lg:grid-cols-12 lg:items-start lg:gap-12 md:pb-16">
            <div className="space-y-3 lg:col-span-7">
              <MediaFrame
                src={currentSafeView.src}
                alt={currentSafeView.alt}
                aspectClass="aspect-[16/10]"
                fit={currentSafeView.fit}
                surface="white"
                priority
                paddingClass={currentSafeView.padding}
              />

              <div
                role="group"
                aria-label="SAFE system preview selector"
                className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-1"
              >
                {safeShowcaseViews.map((view) => {
                  const selected = view.id === currentSafeView.id;
                  return (
                    <button
                      key={view.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setActiveSafeView(view.id)}
                      className={`inline-flex min-h-[44px] items-center border-b-2 px-1 text-xs font-medium transition-colors duration-150 md:min-h-[36px] ${
                        selected
                          ? 'border-[#2563EB] text-[#0F172A]'
                          : 'border-transparent text-[#64748B] hover:text-[#0F172A]'
                      }`}
                    >
                      {view.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-5 lg:col-span-5">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#64748B]">
                <span>{safeProject.category}</span>
                <span className="font-mono">{safeProject.timeline}</span>
              </div>

              {safeProject.awards && safeProject.awards.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {safeProject.awards.map((award) => (
                    <span
                      key={award}
                      className="inline-flex items-center border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 py-1 text-xs font-medium text-[#2563EB]"
                    >
                      {award}
                    </span>
                  ))}
                </div>
              )}

              <div className="space-y-2.5">
                <h3 className="text-2xl font-bold tracking-[-0.02em] leading-[1.2] text-[#0F172A]">
                  <Link
                    to={`/work/${safeProject.slug}`}
                    className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[#2563EB] md:min-h-0"
                  >
                    {safeProject.title}
                  </Link>
                </h3>
                <p className="text-[15px] leading-[1.65] text-[#475569]">{safeProject.subtitle}</p>
              </div>

              <dl className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0] text-sm">
                <div className="flex flex-col gap-0.5 py-3 sm:flex-row sm:justify-between sm:gap-4">
                  <dt className="text-[#64748B]">DOST-PHIVOLCS</dt>
                  <dd className="font-mono text-xs text-[#0F172A] sm:text-right">
                    100% pass (3/3 trials), 5.01 to 5.03s
                  </dd>
                </div>
                <div className="flex flex-col gap-0.5 py-3 sm:flex-row sm:justify-between sm:gap-4">
                  <dt className="text-[#64748B]">Campus evaluation</dt>
                  <dd className="text-[#0F172A] sm:text-right">
                    Rated 4.69 / 5.00 by 101 campus testers
                  </dd>
                </div>
                <div className="flex flex-col gap-0.5 py-3 sm:flex-row sm:justify-between sm:gap-4">
                  <dt className="text-[#64748B]">Role</dt>
                  <dd className="text-[#0F172A] sm:text-right">{safeProject.role}</dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-1 pt-1">
                <Link
                  to={`/work/${safeProject.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#2563EB] transition-colors duration-150 hover:text-[#0F172A]"
                >
                  <span>Read SAFE case study</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                {isConfiguredUrl(safeProject.githubUrl) && (
                  <a
                    href={safeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:text-[#2563EB]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </article>

          {/* Tier 2: Paired 2-Column Project Row (TALA + Smart Study Desk) */}
          <div className="grid grid-cols-1 gap-12 pt-14 md:grid-cols-2 md:gap-10 md:pt-16 lg:gap-12">
            {pairedProjects.map((project) => (
              <article key={project.slug} className="flex flex-col justify-between space-y-5">
                <div className="space-y-5">
                  {project.coverImage && (
                    <Link to={`/work/${project.slug}`} className="block">
                      <MediaFrame
                        src={project.coverImage.src}
                        alt={project.coverImage.alt}
                        aspectClass="aspect-[16/10]"
                        fit={project.coverImage.fit || 'cover'}
                        surface="subtle"
                        paddingClass={project.slug === 'tala' ? 'p-0' : ''}
                        priority
                      />
                    </Link>
                  )}

                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#64748B]">
                      <span>{project.category}</span>
                      <span className="font-mono">{project.timeline}</span>
                    </div>

                    <h3 className="font-subhead text-[#0F172A]">
                      <Link
                        to={`/work/${project.slug}`}
                        className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[#2563EB] md:min-h-0"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    <p className="text-[15px] leading-[1.65] text-[#475569]">{project.subtitle}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
                  <Link
                    to={`/work/${project.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#2563EB] transition-colors duration-150 hover:text-[#0F172A]"
                  >
                    <span>Read {project.shortTitle} case study</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  {isConfiguredUrl(project.sandboxUrl) && (
                    <a
                      href={project.sandboxUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:text-[#2563EB]"
                    >
                      <span>Recruiter Sandbox</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities & Credentials Preview (Curated 3-row core stack + top 3 credentials) */}
      <section className="border-t border-[#E2E8F0] bg-[#FFFFFF] py-16 md:py-24">
        <div className="mx-auto max-w-[1152px] px-5 md:px-8">
          <div className="flex flex-col gap-3 pb-10 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-section text-[#0F172A]">Capabilities and credentials</h2>
            <Link
              to="/skills"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#2563EB] transition-colors duration-150 hover:text-[#0F172A] md:min-h-[36px]"
            >
              <span>View all {certifications.length} certifications</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
            {siteConfig.homeCoreStack.map((group) => (
              <div
                key={group.label}
                className="grid grid-cols-1 gap-2 py-5 md:grid-cols-[240px_1fr] md:gap-10 md:py-6"
              >
                <h3 className="text-sm font-semibold text-[#0F172A]">{group.label}</h3>
                <p className="text-[15px] leading-[1.65] text-[#475569]">{group.summary}</p>
              </div>
            ))}

            <div className="grid grid-cols-1 gap-2 py-5 md:grid-cols-[240px_1fr] md:gap-10 md:py-6">
              <h3 className="text-sm font-semibold text-[#0F172A]">Top credentials</h3>
              <ul className="space-y-1.5 text-[15px] leading-[1.65] text-[#475569]">
                {highlightCredentials.map((cert) => (
                  <li key={cert.id} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                    <span>
                      <span className="font-medium text-[#0F172A]">{cert.label}</span>, {cert.issuer}
                    </span>
                    <span className="font-mono text-xs text-[#64748B]">{cert.date}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Closing OJT Conversion Band */}
      <section className="border-t border-[#E2E8F0] bg-[#FFFFFF] py-14 md:py-20">
        <div className="mx-auto flex max-w-[1152px] flex-col justify-between gap-6 px-5 md:flex-row md:items-center md:px-8">
          <h2 className="max-w-[34ch] text-xl font-bold tracking-[-0.02em] leading-[1.3] text-[#0F172A] md:text-2xl">
            Available Jan 2027 for a 500-hour Frontend, UI/UX, or IT/Cloud OJT
          </h2>

          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6">
            <Link
              to="/contact"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#0F172A] px-5 text-sm font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#2563EB] sm:w-auto"
            >
              <span>Get in touch</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <CopyEmailButton
              variant="inline"
              label="Copy email"
              className="min-h-[44px] text-[#475569]"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
