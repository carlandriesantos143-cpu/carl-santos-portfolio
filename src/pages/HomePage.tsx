import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { isConfiguredUrl, projects, safeShowcaseViews } from '../data/projects';
import { academicAwards, certifications, getCertificationIssuerGroups } from '../data/certifications';
import { MediaFrame } from '../components/MediaFrame';
import { CopyEmailButton } from '../components/CopyEmailButton';

export function HomePage() {
  const safeProject = projects.find((project) => project.slug === 'safe')!;
  const pairedProjects = projects.filter((project) => project.featuredTier === 'pair');
  const designSystemProject = projects.find((project) => project.slug === 'portfolio-design-system')!;
  const certificationIssuerGroups = getCertificationIssuerGroups();

  const [activeSafeView, setActiveSafeView] = useState(safeShowcaseViews[0].id);
  const currentSafeView =
    safeShowcaseViews.find((view) => view.id === activeSafeView) ?? safeShowcaseViews[0];

  return (
    <div>
      {/* Hero Section (Experience mode, open #FFFFFF canvas) */}
      <section className="bg-[#FFFFFF] py-14 md:py-24">
        <div className="mx-auto max-w-[1152px] px-5 md:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_320px] lg:gap-16">
            <div>
              <h1 className="font-display max-w-[18ch] text-[#0F172A]">
                {siteConfig.heroHeadline}
              </h1>
              <p className="mt-6 max-w-[56ch] text-base leading-[1.65] text-[#475569]">
                {siteConfig.heroIntro}
              </p>

              <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
                <a
                  href="#selected-work"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#0F172A] px-5 text-sm font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#2563EB] sm:w-auto"
                >
                  <span>View selected work</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  <a
                    href={siteConfig.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:text-[#2563EB]"
                  >
                    <Github className="h-4 w-4 text-[#475569]" aria-hidden="true" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                  </a>

                  <a
                    href={siteConfig.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:text-[#2563EB]"
                  >
                    <Linkedin className="h-4 w-4 text-[#475569]" aria-hidden="true" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                  </a>

                  <CopyEmailButton
                    variant="inline"
                    label="Copy email"
                    className="min-h-[44px] text-[#0F172A]"
                  />
                </div>
              </div>
            </div>

            <div className="w-full max-w-[320px] lg:justify-self-end">
              <div className="relative h-[360px] w-full overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC]">
                <img
                  src={siteConfig.portraitPath}
                  alt="Portrait of Carl Andrie M. Santos"
                  width={1024}
                  height={1024}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-contain object-bottom pt-10 mix-blend-multiply"
                />
                <div className="absolute inset-x-3 bottom-3 flex justify-center">
                  <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#0F172A]">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[#16A34A]" aria-hidden="true" />
                    <span className="truncate">{siteConfig.availabilityLabel}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work Section (#F8FAFC subtle band with 3-tier scale variation) */}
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
              <span>Browse all work</span>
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
                  <dd className="text-[#0F172A] sm:text-right">Programmer I, 4-member capstone</dd>
                </div>
              </dl>

              <div className="pt-1">
                <Link
                  to={`/work/${safeProject.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#2563EB] transition-colors duration-150 hover:text-[#0F172A]"
                >
                  <span>Read SAFE case study</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>

          {/* Tier 2: Paired 2-Column Project Row (TALA + Smart Study Desk) */}
          <div className="grid grid-cols-1 gap-12 border-b border-[#E2E8F0] py-14 md:grid-cols-2 md:gap-10 lg:gap-12 md:py-16">
            {pairedProjects.map((project) => (
              <article key={project.slug} className="flex flex-col justify-between space-y-5">
                <div className="space-y-5">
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

                    {project.keyDesignDetail && (
                      <p className="text-sm leading-[1.6] text-[#64748B]">{project.keyDesignDetail}</p>
                    )}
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

                  {isConfiguredUrl(project.liveUrl) && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:text-[#2563EB]"
                    >
                      <span>{project.liveUrlLabel || 'Open Live App'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                    </a>
                  )}

                  {isConfiguredUrl(project.sandboxUrl) && (
                    <a
                      href={project.sandboxUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1 text-sm font-medium text-[#2563EB] transition-colors duration-150 hover:text-[#0F172A]"
                    >
                      <span>Recruiter Sandbox</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  {isConfiguredUrl(project.githubUrl) && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1 text-sm font-medium text-[#475569] transition-colors duration-150 hover:text-[#0F172A]"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Tier 3: Quiet Horizontal Row (Design System + Work Archive) */}
          <div className="flex flex-col justify-between gap-4 pt-10 md:flex-row md:items-center">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#64748B]">
                <span>{designSystemProject.category}</span>
                <span className="font-mono">{designSystemProject.timeline}</span>
              </div>
              <h3 className="font-subhead text-[#0F172A]">
                <Link
                  to={`/work/${designSystemProject.slug}`}
                  className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[#2563EB] md:min-h-0"
                >
                  {designSystemProject.title}
                </Link>
              </h3>
              <p className="max-w-[66ch] text-sm text-[#475569]">{designSystemProject.subtitle}</p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-6">
              <Link
                to={`/work/${designSystemProject.slug}`}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#2563EB] transition-colors duration-150 hover:text-[#0F172A]"
              >
                <span>Inspect design system</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities & Credentials Preview (Read.cv-style open 2-column hairline index) */}
      <section className="border-t border-[#E2E8F0] bg-[#FFFFFF] py-16 md:py-24">
        <div className="mx-auto max-w-[1152px] px-5 md:px-8">
          <div className="flex flex-col gap-3 pb-10 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-section text-[#0F172A]">Capabilities and credentials</h2>
            <Link
              to="/skills"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#2563EB] transition-colors duration-150 hover:text-[#0F172A] md:min-h-[36px]"
            >
              <span>View full skills and certifications</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
            {siteConfig.technicalStack.slice(0, 3).map((group) => (
              <div
                key={group.label}
                className="grid grid-cols-1 gap-2 py-6 md:grid-cols-[240px_1fr] md:gap-10"
              >
                <h3 className="text-sm font-semibold text-[#0F172A]">{group.label}</h3>
                <p className="text-[15px] leading-[1.65] text-[#475569]">{group.summary}</p>
              </div>
            ))}

            <div className="grid grid-cols-1 gap-2 py-6 md:grid-cols-[240px_1fr] md:gap-10">
              <h3 className="text-sm font-semibold text-[#0F172A]">
                Certifications{' '}
                <span className="font-mono text-xs font-normal text-[#64748B]">({certifications.length})</span>
              </h3>
              <div className="space-y-1.5 text-[15px] leading-[1.65] text-[#475569]">
                {certificationIssuerGroups.map((group) => (
                  <p key={group.issuerLabel}>
                    <span className="font-medium text-[#0F172A]">{group.issuerLabel}:</span> {group.titles.join(', ')}
                  </p>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 py-6 md:grid-cols-[240px_1fr] md:gap-10">
              <h3 className="text-sm font-semibold text-[#0F172A]">Academic honors</h3>
              <div className="space-y-1.5 text-[15px] leading-[1.65] text-[#475569]">
                {academicAwards.map((award) => (
                  <p key={award.id}>
                    <span className="font-medium text-[#0F172A]">{award.title}</span>, {award.event} (
                    <span className="font-mono text-xs text-[#64748B]">{award.date}</span>, {award.institution})
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
