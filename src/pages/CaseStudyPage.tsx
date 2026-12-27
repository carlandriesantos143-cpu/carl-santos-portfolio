import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, Github } from 'lucide-react';
import { getProjectBySlug, isConfiguredUrl, projects } from '../data/projects';
import { MediaFrame } from '../components/MediaFrame';
import { CertificateModal, type CertificatePreviewData } from '../components/CertificateModal';

const designSystemSwatches = [
  { name: 'Page canvas', hex: '#FFFFFF', usage: 'Primary open surface across all routes' },
  { name: 'Subtle band', hex: '#F8FAFC', usage: 'Alternating editorial sections and media frames' },
  { name: 'Hairline border', hex: '#E2E8F0', usage: 'Single 1px horizontal dividers and frame outlines' },
  { name: 'Primary ink', hex: '#0F172A', usage: 'Display headings, primary buttons, strong labels' },
  { name: 'Secondary ink', hex: '#475569', usage: 'Readable body copy and project descriptions' },
  { name: 'Muted metadata', hex: '#64748B', usage: 'Dates, technical metadata, captions (WCAG AA)' },
  { name: 'Focal accent', hex: '#2563EB', usage: 'Active navigation, links, and verified honors' },
  { name: 'Availability dot', hex: '#16A34A', usage: 'Single availability status indicator in the hero' },
];

export function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const [previewItem, setPreviewItem] = useState<CertificatePreviewData | null>(null);

  if (!project) {
    return (
      <section className="bg-[#FFFFFF] py-20 md:py-28">
        <div className="mx-auto max-w-[1152px] px-5 md:px-8">
          <h1 className="font-display text-[#0F172A]">Project not found</h1>
          <p className="mt-4 max-w-[54ch] text-base text-[#475569]">
            No case study exists at <span className="font-mono text-sm text-[#0F172A]">/work/{slug}</span>. Select a
            project from the work index.
          </p>
          <div className="mt-8">
            <Link
              to="/work"
              className="inline-flex min-h-[44px] items-center gap-2 bg-[#0F172A] px-5 text-sm font-medium text-[#FFFFFF] hover:bg-[#2563EB]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return to work</span>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const hasLiveUrl = isConfiguredUrl(project.liveUrl);
  const hasSandboxUrl = isConfiguredUrl(project.sandboxUrl);
  const hasGithubUrl = isConfiguredUrl(project.githubUrl);
  const showHeaderActionBar = Boolean(hasGithubUrl || hasSandboxUrl || (project.collapsibleArchitecture && hasLiveUrl));

  return (
    <div>
      {/* Case Study Header (Experience mode) */}
      <section className="border-b border-[#E2E8F0] bg-[#FFFFFF] pb-12 pt-10 md:pb-16 md:pt-14">
        <div className="mx-auto max-w-[1152px] px-5 md:px-8">
          <Link
            to="/work"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#475569] transition-colors duration-150 hover:text-[#0F172A]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to work</span>
          </Link>

          <div className="mt-6 space-y-5">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#64748B]">
              <span>{project.category}</span>
              <span className="font-mono">{project.timeline}</span>
              {!showHeaderActionBar && project.liveUrlLabel && hasLiveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1 font-mono text-[#2563EB] hover:text-[#0F172A] md:min-h-0"
                >
                  <span>{project.liveUrlLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            {project.awards && project.awards.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {project.awards.map((award) => (
                  <span
                    key={award}
                    className="inline-flex items-center border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 text-xs font-medium text-[#2563EB]"
                  >
                    {award}
                  </span>
                ))}
              </div>
            )}

            <h1 className="font-display max-w-[24ch] text-[#0F172A]">{project.title}</h1>
            <p className="max-w-[66ch] text-lg leading-[1.6] text-[#475569]">{project.subtitle}</p>

            {showHeaderActionBar && (
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {hasLiveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 bg-[#0F172A] px-5 text-sm font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#2563EB]"
                  >
                    <span>{project.liveUrlLabel || 'Open Live App'}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}

                {hasSandboxUrl && (
                  <a
                    href={project.sandboxUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 border border-[#2563EB] bg-[#EFF6FF] px-4 text-sm font-medium text-[#2563EB] transition-colors duration-150 hover:bg-[#2563EB] hover:text-[#FFFFFF]"
                  >
                    <span>{project.sandboxUrlLabel || 'Open Recruiter Sandbox'}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}

                {hasGithubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 border border-[#64748B] bg-[#FFFFFF] px-4 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:border-[#0F172A]"
                  >
                    <Github className="h-4 w-4 text-[#475569]" aria-hidden="true" />
                    <span>{project.githubUrlLabel || 'GitHub Repo'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>

          <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-[#E2E8F0] pt-6 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <dt className="text-xs font-medium text-[#64748B]">Role</dt>
              <dd className="mt-1 text-sm font-medium text-[#0F172A]">{project.role}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[#64748B]">Timeline</dt>
              <dd className="mt-1 font-mono text-sm text-[#0F172A]">{project.timeline}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[#64748B]">Attribution</dt>
              <dd className="mt-1 text-sm text-[#475569]">{project.attribution}</dd>
            </div>
          </dl>

          {project.statusNote && (
            <div className="mt-6 border-t border-[#E2E8F0] pt-5">
              <p className="max-w-[68ch] text-sm leading-[1.65] text-[#475569]">
                <span className="font-semibold text-[#0F172A]">Project status:</span> {project.statusNote}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Primary Visual */}
      {!project.showLiveTokenSpecimen && project.coverImage && (
        <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-12 md:py-16">
          <div className="mx-auto max-w-[1152px] px-5 md:px-8">
            <figure className="space-y-3">
              <MediaFrame
                src={project.coverImage.src}
                alt={project.coverImage.alt}
                aspectClass="aspect-[16/9]"
                fit={project.coverImage.fit || 'cover'}
                surface={project.slug === 'tala' ? 'subtle' : 'white'}
                paddingClass={project.slug === 'tala' ? 'p-0' : ''}
                priority
              />
              {project.coverImage.caption && (
                <figcaption className="text-sm text-[#64748B]">{project.coverImage.caption}</figcaption>
              )}
            </figure>
          </div>
        </section>
      )}

      {/* Overview, Verified Metrics, and Architecture Breakdown */}
      {project.collapsibleArchitecture ? (
        <>
          <section className="border-b border-[#E2E8F0] bg-[#FFFFFF] py-14 md:py-20">
            <div className="mx-auto max-w-[1152px] px-5 md:px-8">
              {project.overviewBlocks && project.overviewBlocks.length > 0 ? (
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
                  {project.overviewBlocks.map((block) => (
                    <div key={block.label} className="space-y-2">
                      <h2 className="font-subhead text-[#0F172A]">{block.label}</h2>
                      <p className="max-w-[60ch] text-base leading-[1.65] text-[#475569]">{block.text}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-[240px_1fr] md:gap-10">
                  <h2 className="font-subhead text-[#0F172A]">Overview</h2>
                  <p className="max-w-[68ch] text-base leading-[1.7] text-[#475569]">{project.overview}</p>
                </div>
              )}

              {project.validationSummary && project.validationSummary.length > 0 && (
                <div className="mt-14">
                  <h2 className="font-subhead text-[#0F172A]">
                    {project.validationHeading || 'Validation results'}
                  </h2>
                  {project.validationNarrative && (
                    <p className="mt-4 max-w-[68ch] text-base leading-[1.68] text-[#475569]">
                      {project.validationNarrative}
                    </p>
                  )}

                  <dl className="mt-6 divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
                    {project.validationSummary.map((item) => (
                      <div
                        key={item.label}
                        className="grid grid-cols-1 gap-2 py-5 md:grid-cols-[240px_180px_1fr] md:items-baseline md:gap-8"
                      >
                        <dt className="text-sm font-semibold text-[#0F172A]">{item.label}</dt>
                        <dd className="font-mono text-sm font-medium text-[#2563EB]">{item.value}</dd>
                        <dd className="text-sm leading-[1.6] text-[#475569]">{item.detail}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>
          </section>

          {project.gallery.length > 0 && (
            <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-14 md:py-20">
              <div className="mx-auto max-w-[1152px] px-5 md:px-8">
                <h2 className="font-section mb-8 text-[#0F172A]">
                  {project.galleryHeading || 'Interface, hardware, and field artifacts'}
                </h2>

                <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
                  {project.gallery.map((item) => (
                    <figure key={item.src} className="space-y-3">
                      <MediaFrame
                        src={item.src}
                        alt={item.alt}
                        aspectClass="aspect-[16/10]"
                        fit={item.fit || 'cover'}
                        surface="white"
                        onClick={() =>
                          setPreviewItem({
                            title: project.shortTitle,
                            subtitle: item.caption,
                            date: project.timeline,
                            imagePath: item.src,
                            imageAlt: item.alt,
                          })
                        }
                        actionLabel={`Inspect full image: ${item.caption}`}
                      />
                      <figcaption className="text-sm leading-[1.55] text-[#475569]">{item.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </section>
          )}

          {project.architectureLayers && project.architectureLayers.length > 0 && (
            <section className="bg-[#FFFFFF] pt-4">
              <div className="mx-auto max-w-[1152px] px-5 md:px-8">
                <details className="group border-b border-[#E2E8F0]">
                  <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-semibold text-[#0F172A] transition-colors duration-150 hover:text-[#2563EB] [&::-webkit-details-marker]:hidden">
                    <span>View technical architecture and stack</span>
                    <ChevronDown
                      className="h-5 w-5 shrink-0 text-[#64748B] transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>

                  <div className="divide-y divide-[#E2E8F0] border-t border-[#E2E8F0]">
                    {project.architectureLayers.map((layer) => (
                      <div
                        key={layer.title}
                        className="grid grid-cols-1 gap-6 py-8 md:grid-cols-[240px_1fr] md:gap-10"
                      >
                        <h3 className="text-base font-semibold leading-[1.4] text-[#0F172A]">{layer.title}</h3>
                        <div className="space-y-5">
                          <p className="max-w-[68ch] text-base leading-[1.7] text-[#475569]">{layer.summary}</p>
                          <ul className="divide-y divide-[#E2E8F0] border-t border-[#E2E8F0] font-mono text-xs text-[#0F172A]">
                            {layer.specs.map((spec) => (
                              <li key={spec} className="py-2.5">
                                {spec}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}

                    <div className="grid grid-cols-1 gap-4 py-7 md:grid-cols-[240px_1fr] md:gap-10">
                      <h3 className="text-sm font-semibold text-[#0F172A]">Technical stack</h3>
                      <p className="max-w-[68ch] text-sm leading-[1.7] text-[#475569]">{project.stackText}</p>
                    </div>

                    {project.teamCreditsText && (
                      <div className="grid grid-cols-1 gap-4 py-7 md:grid-cols-[240px_1fr] md:gap-10">
                        <h3 className="text-sm font-semibold text-[#0F172A]">Team credits</h3>
                        <p className="max-w-[68ch] text-sm leading-[1.7] text-[#475569]">{project.teamCreditsText}</p>
                      </div>
                    )}
                  </div>
                </details>
              </div>
            </section>
          )}
        </>
      ) : (
        <>
          {/* Validation Summary Row (plain hairline rows, NO boxed KPI wall) */}
          {project.validationSummary && project.validationSummary.length > 0 && (
            <section className="border-b border-[#E2E8F0] bg-[#FFFFFF] py-14 md:py-20">
              <div className="mx-auto max-w-[1152px] px-5 md:px-8">
                <h2 className="font-section text-[#0F172A]">
                  {project.validationHeading || 'Validation results'}
                </h2>
                {project.validationNarrative && (
                  <p className="mt-4 max-w-[68ch] text-base leading-[1.68] text-[#475569]">
                    {project.validationNarrative}
                  </p>
                )}

                <dl className="mt-8 divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
                  {project.validationSummary.map((item) => (
                    <div
                      key={item.label}
                      className="grid grid-cols-1 gap-2 py-5 md:grid-cols-[240px_260px_1fr] md:items-baseline md:gap-8"
                    >
                      <dt className="text-sm font-semibold text-[#0F172A]">{item.label}</dt>
                      <dd className="font-mono text-sm font-medium text-[#2563EB]">{item.value}</dd>
                      <dd className="text-sm leading-[1.6] text-[#475569]">{item.detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>
          )}

          {/* Overview & Two-Layer Architecture Breakdown (Read mode, max 68ch prose) */}
          <section className="border-b border-[#E2E8F0] bg-[#FFFFFF] py-14 md:py-20">
            <div className="mx-auto max-w-[1152px] px-5 md:px-8">
              <div className="space-y-12">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-[240px_1fr] md:gap-10">
                  <h2 className="font-subhead text-[#0F172A]">Overview</h2>
                  <div className="max-w-[68ch] space-y-4 text-base leading-[1.7] text-[#475569]">
                    <p>{project.overview}</p>
                    {project.keyDesignDetail && (
                      <p>
                        <span className="font-semibold text-[#0F172A]">Key architectural decision:</span>{' '}
                        {project.keyDesignDetail}
                      </p>
                    )}
                  </div>
                </div>

                {project.architectureLayers && project.architectureLayers.length > 0 && (
                  <div className="space-y-10 border-t border-[#E2E8F0] pt-12">
                    <h2 className="font-section text-[#0F172A]">System architecture</h2>

                    <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
                      {project.architectureLayers.map((layer) => (
                        <div
                          key={layer.title}
                          className="grid grid-cols-1 gap-6 py-8 md:grid-cols-[240px_1fr] md:gap-10"
                        >
                          <h3 className="text-base font-semibold leading-[1.4] text-[#0F172A]">{layer.title}</h3>
                          <div className="space-y-5">
                            <p className="max-w-[68ch] text-base leading-[1.7] text-[#475569]">{layer.summary}</p>
                            <ul className="divide-y divide-[#E2E8F0] border-t border-[#E2E8F0] font-mono text-xs text-[#0F172A]">
                              {layer.specs.map((spec) => (
                                <li key={spec} className="py-2.5">
                                  {spec}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 border-t border-[#E2E8F0] pt-8 md:grid-cols-[240px_1fr] md:gap-10">
                  <h2 className="text-sm font-semibold text-[#0F172A]">Technical stack</h2>
                  <p className="max-w-[68ch] text-sm leading-[1.7] text-[#475569]">{project.stackText}</p>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Live Token & Type Specimen (Design System Case Study) */}
      {project.showLiveTokenSpecimen && (
        <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-14 md:py-20">
          <div className="mx-auto max-w-[1152px] px-5 md:px-8">
            <h2 className="font-section text-[#0F172A]">Live token and type specimen</h2>
            <p className="mt-3 max-w-[64ch] text-sm text-[#475569]">
              Every route on this portfolio compiles directly from these 8 Minimalist Light color tokens and 2 type
              families.
            </p>

            <div className="mt-8 divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0] bg-[#FFFFFF]">
              {designSystemSwatches.map((swatch) => (
                <div
                  key={swatch.hex}
                  className="grid grid-cols-[44px_1fr] items-center gap-4 px-4 py-4 sm:grid-cols-[44px_180px_120px_1fr]"
                >
                  <span
                    className="h-8 w-8 border border-[#E2E8F0]"
                    style={{ backgroundColor: swatch.hex }}
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium text-[#0F172A]">{swatch.name}</span>
                  <span className="col-start-2 font-mono text-xs text-[#64748B] sm:col-start-auto">
                    {swatch.hex}
                  </span>
                  <span className="col-start-2 text-sm text-[#475569] sm:col-start-auto">{swatch.usage}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
              <div className="grid grid-cols-1 gap-2 py-5 md:grid-cols-[240px_1fr]">
                <span className="font-mono text-xs text-[#64748B]">Inter Bold / Display H1</span>
                <p className="font-display text-[#0F172A]">Minimalist Light Systems</p>
              </div>
              <div className="grid grid-cols-1 gap-2 py-5 md:grid-cols-[240px_1fr]">
                <span className="font-mono text-xs text-[#64748B]">Inter Regular / 16px Body</span>
                <p className="max-w-[66ch] text-base leading-[1.65] text-[#475569]">
                  Readable technical prose locked between 60ch and 68ch line length on open #FFFFFF and #F8FAFC
                  surfaces.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-2 py-5 md:grid-cols-[240px_1fr]">
                <span className="font-mono text-xs text-[#64748B]">JetBrains Mono / Data Only</span>
                <p className="font-mono text-sm text-[#0F172A]">
                  100 Hz I2C GPIO21/22 | 5.01 to 5.03s | MOPE5EQBF2RC | May 2026 to Dec 2026
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Hardware, UI, and Field Gallery (for non-collapsible layout) */}
      {!project.collapsibleArchitecture && project.gallery.length > 0 && (
        <section className="border-b border-[#E2E8F0] bg-[#FFFFFF] py-14 md:py-20">
          <div className="mx-auto max-w-[1152px] px-5 md:px-8">
            <h2 className="font-section mb-8 text-[#0F172A]">
              {project.galleryHeading || 'Interface, hardware, and field artifacts'}
            </h2>

            <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
              {project.gallery.map((item) => (
                <figure key={item.src} className="space-y-3">
                  <MediaFrame
                    src={item.src}
                    alt={item.alt}
                    aspectClass="aspect-[16/10]"
                    fit={item.fit || 'cover'}
                    surface="subtle"
                    onClick={() =>
                      setPreviewItem({
                        title: project.shortTitle,
                        subtitle: item.caption,
                        date: project.timeline,
                        imagePath: item.src,
                        imageAlt: item.alt,
                      })
                    }
                    actionLabel={`Inspect full image: ${item.caption}`}
                  />
                  <figcaption className="text-sm leading-[1.55] text-[#475569]">{item.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Next Project Navigation */}
      <section className="bg-[#FFFFFF] py-12 md:py-16">
        <div className="mx-auto flex max-w-[1152px] flex-col justify-between gap-4 px-5 sm:flex-row sm:items-center md:px-8">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#64748B]">Next case study</p>
            <Link
              to={`/work/${nextProject.slug}`}
              className="inline-flex min-h-[44px] items-center gap-2 text-lg font-semibold text-[#0F172A] transition-colors duration-150 hover:text-[#2563EB]"
            >
              <span>{nextProject.title}</span>
              <ArrowRight className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
            </Link>
          </div>

          <Link
            to="/work"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#475569] transition-colors duration-150 hover:text-[#0F172A]"
          >
            <span>All work</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <CertificateModal item={previewItem} onClose={() => setPreviewItem(null)} />
    </div>
  );
}
