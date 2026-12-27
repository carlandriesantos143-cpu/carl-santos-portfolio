import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, Github, Play, ZoomIn } from 'lucide-react';
import { getProjectBySlug, isConfiguredUrl, projects, type RecruiterCaseStudy } from '../data/projects';
import { MediaFrame } from '../components/MediaFrame';
import { CertificateModal, type CertificatePreviewData } from '../components/CertificateModal';

function WalkthroughVideo({ video }: { video: RecruiterCaseStudy['video'] }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [posterError, setPosterError] = useState(false);

  return (
    <figure className="space-y-3">
      {isPlaying ? (
        <div className="aspect-video w-full overflow-hidden border border-[#E2E8F0] bg-[#0F172A]">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="h-full w-full border-0"
          />
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          aria-label="Play SAFE system walkthrough video"
          className="group relative block aspect-video w-full overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC] text-left"
        >
          {!posterError && (
            <img
              src={video.poster}
              alt="SAFE Command Center dashboard and mobile alert preview"
              width={1280}
              height={720}
              loading="eager"
              decoding="async"
              onError={() => setPosterError(true)}
              className="h-full w-full bg-[#FFFFFF] object-contain"
            />
          )}
          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center bg-[#0F172A]/10 p-4 transition-colors duration-150 group-hover:bg-[#0F172A]/20"
          >
            <span className="inline-flex min-h-[44px] items-center gap-2 bg-[#0F172A] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors duration-150 group-hover:bg-[#2563EB]">
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>Play system walkthrough</span>
            </span>
          </span>
        </button>
      )}

      <figcaption className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <span className="text-sm text-[#475569]">{video.caption}</span>
        <a
          href={video.watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-sm font-medium text-[#2563EB] transition-colors duration-150 hover:text-[#0F172A] md:min-h-[36px]"
        >
          <span>Watch on YouTube</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </figcaption>
    </figure>
  );
}

export function SafeCaseStudyPage() {
  const project = getProjectBySlug('safe');
  const [previewItem, setPreviewItem] = useState<CertificatePreviewData | null>(null);

  if (!project || !project.caseStudy) return null;
  const cs = project.caseStudy;
  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const hasLiveUrl = isConfiguredUrl(project.liveUrl);
  const hasGithubUrl = isConfiguredUrl(project.githubUrl);

  return (
    <div>
      {/* 1. Compact header */}
      <section className="bg-[#FFFFFF] pb-10 pt-8 md:pb-14 md:pt-12">
        <div className="mx-auto max-w-[1152px] px-5 md:px-8">
          <Link
            to="/work"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#475569] transition-colors duration-150 hover:text-[#0F172A]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to work</span>
          </Link>

          <h1 className="font-display mt-6 max-w-[22ch] text-[#0F172A]">{project.title}</h1>
          <p className="mt-4 max-w-[62ch] text-lg leading-[1.6] text-[#475569]">{cs.subtitle}</p>

          {project.awards && project.awards.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {project.awards.map((award) => (
                <span
                  key={award}
                  className="inline-flex items-center border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 py-1 text-xs font-medium text-[#2563EB]"
                >
                  {award}
                </span>
              ))}
              <span className="text-xs text-[#64748B]">{cs.awardsContext}</span>
            </div>
          )}

          {(hasLiveUrl || hasGithubUrl) && (
            <div className="mt-6 space-y-2.5">
              <div className="flex flex-wrap items-center gap-3">
                {hasLiveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 bg-[#0F172A] px-5 text-sm font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#2563EB]"
                  >
                    <span>{project.liveUrlLabel || 'Open Live Dashboard'}</span>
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
              <p className="text-xs text-[#64748B]">
                Campus prototype hosted on an Azure Ubuntu VM; live vibration telemetry streams when the St. Benedict
                Hall hardware node is powered on.
              </p>
            </div>
          )}

          <dl className="mt-8 flex flex-col gap-3 border-t border-[#E2E8F0] pt-5 sm:flex-row sm:flex-wrap sm:gap-x-12">
            {cs.meta.map((item) => (
              <div key={item.label} className="flex items-baseline gap-2 sm:block">
                <dt className="text-xs font-medium text-[#64748B]">{item.label}</dt>
                <dd className="text-sm font-medium text-[#0F172A] sm:mt-0.5">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 2. Single main demo video */}
      <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-12 md:py-16">
        <div className="mx-auto max-w-[1152px] px-5 md:px-8">
          <WalkthroughVideo video={cs.video} />
        </div>
      </section>

      {/* 3. Overview and key results */}
      <section className="border-t border-[#E2E8F0] bg-[#FFFFFF] py-14 md:py-20">
        <div className="mx-auto max-w-[1152px] px-5 md:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
            {cs.overview.map((block) => (
              <div key={block.label} className="space-y-2">
                <h2 className="font-subhead text-[#0F172A]">{block.label}</h2>
                <p className="max-w-[60ch] text-base leading-[1.65] text-[#475569]">{block.text}</p>
              </div>
            ))}
          </div>

          <h2 className="font-subhead mt-14 text-[#0F172A]">Key results</h2>
          <dl className="mt-4 divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
            {cs.results.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-1 gap-1 py-4 md:grid-cols-[240px_160px_1fr] md:items-baseline md:gap-8"
              >
                <dt className="text-sm font-medium text-[#0F172A]">{row.label}</dt>
                <dd className="font-mono text-sm font-medium text-[#2563EB]">{row.value}</dd>
                <dd className="text-sm leading-[1.6] text-[#475569]">{row.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 4. Balanced 2x2 visual showcase */}
      <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-14 md:py-20">
        <div className="mx-auto max-w-[1152px] px-5 md:px-8">
          <h2 className="font-section mb-8 text-[#0F172A]">What it looks like</h2>
          <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2">
            {cs.showcase.map((item) => (
              <figure key={item.src} className="space-y-3">
                <MediaFrame
                  src={item.src}
                  alt={item.alt}
                  aspectClass="aspect-[16/10]"
                  fit={item.fit || 'contain'}
                  surface="white"
                  paddingClass={item.fit === 'cover' ? '' : 'p-4 md:p-6'}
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
                <figcaption className="flex items-start justify-between gap-2 text-sm leading-[1.55] text-[#475569]">
                  <span>{item.caption}</span>
                  <ZoomIn className="mt-1 h-3.5 w-3.5 shrink-0 text-[#64748B]" aria-hidden="true" />
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Recognition and proof row */}
      <section className="border-t border-[#E2E8F0] bg-[#FFFFFF] py-14 md:py-20">
        <div className="mx-auto max-w-[1152px] px-5 md:px-8">
          <h2 className="font-section text-[#0F172A]">Recognition and proof</h2>
          <p className="mt-2 text-sm text-[#475569]">Select a document to view it full size.</p>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
            {cs.proof.map((doc) => (
              <figure key={doc.src} className="space-y-3">
                <MediaFrame
                  src={doc.src}
                  alt={doc.alt}
                  aspectClass="aspect-[4/3]"
                  fit="contain"
                  surface="subtle"
                  paddingClass="p-3"
                  onClick={() =>
                    setPreviewItem({
                      title: doc.title,
                      subtitle: doc.note ? `${doc.context} (${doc.note})` : doc.context,
                      date: doc.date,
                      imagePath: doc.src,
                      imageAlt: doc.alt,
                    })
                  }
                  actionLabel={`View full size: ${doc.title}`}
                />
                <figcaption className="space-y-1">
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-[#0F172A]">
                    <span>{doc.title}</span>
                    <ZoomIn className="h-3.5 w-3.5 shrink-0 text-[#64748B]" aria-hidden="true" />
                  </p>
                  <p className="text-xs leading-[1.5] text-[#475569]">
                    {doc.context} (<span className="font-mono text-[#64748B]">{doc.date}</span>
                    {doc.note ? `; ${doc.note}` : ''})
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Collapsible technical specs and team credits */}
      <section className="border-t border-[#E2E8F0] bg-[#FFFFFF] pb-16 md:pb-20">
        <div className="mx-auto max-w-[1152px] px-5 md:px-8">
          <details className="group border-b border-[#E2E8F0]">
            <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-semibold text-[#0F172A] transition-colors duration-150 hover:text-[#2563EB] [&::-webkit-details-marker]:hidden">
              <span>View technical architecture and stack</span>
              <ChevronDown
                className="h-5 w-5 shrink-0 text-[#64748B] transition-transform duration-200 group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>

            <dl className="divide-y divide-[#E2E8F0] border-t border-[#E2E8F0] pb-2">
              {cs.techSpecs.map((group) => (
                <div
                  key={group.label}
                  className="grid grid-cols-1 gap-2 py-5 md:grid-cols-[240px_1fr] md:gap-10"
                >
                  <dt className="text-sm font-semibold text-[#0F172A]">{group.label}</dt>
                  <dd>
                    <ul className="space-y-1.5 font-mono text-xs leading-[1.6] text-[#0F172A]">
                      {group.items.map((spec) => (
                        <li key={spec}>{spec}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </details>

          <p className="mt-6 text-sm leading-[1.6] text-[#64748B]">
            <span className="font-medium text-[#475569]">Team credits:</span>{' '}
            {cs.credits.map((member) => `${member.name} (${member.role})`).join(', ')}.
          </p>
        </div>
      </section>

      {/* 7. Next case study navigation */}
      <section className="border-t border-[#E2E8F0] bg-[#FFFFFF] py-12 md:py-16">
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
