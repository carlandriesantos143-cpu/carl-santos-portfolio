import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, LayoutGrid, List } from 'lucide-react';
import { projectCategories, projects, type ProjectCategory } from '../data/projects';
import { MediaFrame } from '../components/MediaFrame';

const previewTokens = [
  { hex: '#FFFFFF', label: 'Canvas' },
  { hex: '#F8FAFC', label: 'Subtle' },
  { hex: '#E2E8F0', label: 'Hairline' },
  { hex: '#0F172A', label: 'Primary' },
  { hex: '#475569', label: 'Secondary' },
  { hex: '#64748B', label: 'Muted' },
  { hex: '#2563EB', label: 'Accent' },
  { hex: '#16A34A', label: 'Status' },
];

function DesignSystemSpecimenPreview() {
  return (
    <div
      aria-label="Live Minimalist Light token and typography specimen preview"
      className="flex aspect-[16/10] w-full flex-col justify-between overflow-hidden border border-[#E2E8F0] bg-[#FFFFFF] p-5 sm:p-6"
    >
      <div className="flex items-baseline justify-between gap-4 border-b border-[#E2E8F0] pb-3">
        <span className="text-base font-bold tracking-[-0.02em] text-[#0F172A] sm:text-lg">
          Minimalist Light
        </span>
        <span className="font-mono text-[11px] text-[#64748B]">90 / 8 / 2 tokens</span>
      </div>

      <div className="grid grid-cols-4 gap-x-3 gap-y-3 py-3">
        {previewTokens.map((token) => (
          <div key={token.hex} className="space-y-1">
            <div
              className="h-7 w-full border border-[#E2E8F0] sm:h-8"
              style={{ backgroundColor: token.hex }}
              aria-hidden="true"
            />
            <p className="truncate font-mono text-[10px] text-[#64748B]">{token.hex}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-[#E2E8F0] pt-3 text-xs text-[#475569]">
        <span className="font-medium text-[#0F172A]">Inter UI & Display</span>
        <span className="font-mono text-[11px] text-[#64748B]">JetBrains Mono data</span>
      </div>
    </div>
  );
}

export function WorkPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  const countForCategory = (category: 'All' | ProjectCategory) =>
    category === 'All' ? projects.length : projects.filter((project) => project.category === category).length;

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#E2E8F0] bg-[#FFFFFF] py-12 md:py-16">
        <div className="mx-auto max-w-[1152px] px-5 md:px-8">
          <h1 className="font-display text-[#0F172A]">Work</h1>
          <p className="mt-4 max-w-[60ch] text-base leading-[1.65] text-[#475569]">
            Selected web systems, embedded IoT prototypes, and Figma design work built at Our Lady of Fatima
            University Valenzuela and independently.
          </p>
        </div>
      </section>

      {/* Operate Toolbar */}
      <section aria-label="Filter and view controls" className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
        <div className="mx-auto flex max-w-[1152px] flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between md:px-8">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by category">
            {projectCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex min-h-[44px] items-center gap-2 border px-3.5 text-sm font-medium transition-colors duration-150 ${
                    active
                      ? 'border-[#0F172A] bg-[#0F172A] text-[#FFFFFF]'
                      : 'border-[#64748B] bg-[#FFFFFF] text-[#475569] hover:border-[#0F172A] hover:text-[#0F172A]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-mono text-xs ${active ? 'text-[#FFFFFF]' : 'text-[#64748B]'}`}
                  >
                    {countForCategory(category)}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="inline-flex self-start border border-[#64748B] bg-[#FFFFFF] sm:self-auto"
            role="group"
            aria-label="Layout view"
          >
            <button
              type="button"
              aria-pressed={viewMode === 'grid'}
              onClick={() => setViewMode('grid')}
              className={`inline-flex min-h-[44px] items-center gap-1.5 px-3.5 text-sm font-medium transition-colors duration-150 ${
                viewMode === 'grid'
                  ? 'bg-[#0F172A] text-[#FFFFFF]'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
              <span>Grid</span>
            </button>
            <button
              type="button"
              aria-pressed={viewMode === 'list'}
              onClick={() => setViewMode('list')}
              className={`inline-flex min-h-[44px] items-center gap-1.5 border-l border-[#64748B] px-3.5 text-sm font-medium transition-colors duration-150 ${
                viewMode === 'list'
                  ? 'bg-[#0F172A] text-[#FFFFFF]'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              <List className="h-4 w-4" aria-hidden="true" />
              <span>List</span>
            </button>
          </div>
        </div>
      </section>

      {/* Project Listing */}
      <section className="bg-[#FFFFFF] py-12 md:py-16">
        <div className="mx-auto max-w-[1152px] px-5 md:px-8">
          <p className="sr-only" role="status" aria-live="polite">
            Showing {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'} in{' '}
            {selectedCategory} ({viewMode} view).
          </p>

          {filteredProjects.length === 0 ? (
            <div className="border-t border-b border-[#E2E8F0] py-12">
              <p className="text-base text-[#475569]">No projects match the selected category.</p>
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="mt-4 inline-flex min-h-[44px] items-center border border-[#64748B] px-4 text-sm font-medium text-[#0F172A] hover:border-[#0F172A]"
              >
                Show all projects
              </button>
            </div>
          ) : viewMode === 'grid' && filteredProjects.length === 1 ? (
            (() => {
              const project = filteredProjects[0];
              return (
                <article className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start md:gap-10">
                  <div className="md:col-span-7">
                    <Link to={`/work/${project.slug}`} className="block">
                      {project.showLiveTokenSpecimen ? (
                        <DesignSystemSpecimenPreview />
                      ) : (
                        <MediaFrame
                          src={project.coverImage.src}
                          alt={project.coverImage.alt}
                          aspectClass="aspect-[16/10]"
                          fit={project.coverImage.fit || 'cover'}
                          surface="subtle"
                          paddingClass={project.slug === 'tala' ? 'p-0' : ''}
                          priority
                        />
                      )}
                    </Link>
                  </div>

                  <div className="flex flex-col justify-between space-y-5 md:col-span-5">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#64748B]">
                        <span>{project.category}</span>
                        <span className="font-mono">{project.timeline}</span>
                      </div>

                      {project.awards && project.awards.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-0.5">
                          {project.awards.map((award) => (
                            <span
                              key={award}
                              className="inline-flex items-center border border-[#BFDBFE] bg-[#EFF6FF] px-2 py-0.5 text-xs font-medium text-[#2563EB]"
                            >
                              {award}
                            </span>
                          ))}
                        </div>
                      )}

                      <h2 className="font-subhead text-[#0F172A]">
                        <Link
                          to={`/work/${project.slug}`}
                          className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[#2563EB] md:min-h-0"
                        >
                          {project.title}
                        </Link>
                      </h2>

                      <p className="text-[15px] leading-[1.65] text-[#475569]">{project.subtitle}</p>
                      <p className="text-sm text-[#64748B]">{project.role}</p>
                    </div>

                    <div className="border-t border-[#E2E8F0] pt-4">
                      <Link
                        to={`/work/${project.slug}`}
                        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#2563EB] transition-colors duration-150 hover:text-[#0F172A]"
                      >
                        <span>Read {project.shortTitle} case study</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })()
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2">
              {filteredProjects.map((project, index) => (
                <article key={project.slug} className="flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    <Link to={`/work/${project.slug}`} className="block">
                      {project.showLiveTokenSpecimen ? (
                        <DesignSystemSpecimenPreview />
                      ) : (
                        <MediaFrame
                          src={project.coverImage.src}
                          alt={project.coverImage.alt}
                          aspectClass="aspect-[16/10]"
                          fit={project.coverImage.fit || 'cover'}
                          surface="subtle"
                          paddingClass={project.slug === 'tala' ? 'p-0' : ''}
                          priority={index < 2}
                        />
                      )}
                    </Link>

                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#64748B]">
                        <span>{project.category}</span>
                        <span className="font-mono">{project.timeline}</span>
                      </div>

                      {project.awards && project.awards.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-0.5">
                          {project.awards.map((award) => (
                            <span
                              key={award}
                              className="inline-flex items-center border border-[#BFDBFE] bg-[#EFF6FF] px-2 py-0.5 text-xs font-medium text-[#2563EB]"
                            >
                              {award}
                            </span>
                          ))}
                        </div>
                      )}

                      <h2 className="font-subhead text-[#0F172A]">
                        <Link
                          to={`/work/${project.slug}`}
                          className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[#2563EB] md:min-h-0"
                        >
                          {project.title}
                        </Link>
                      </h2>

                      <p className="text-[15px] leading-[1.65] text-[#475569]">{project.subtitle}</p>
                      <p className="text-sm text-[#64748B]">{project.role}</p>
                    </div>
                  </div>

                  <div className="border-t border-[#E2E8F0] pt-4">
                    <Link
                      to={`/work/${project.slug}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#2563EB] transition-colors duration-150 hover:text-[#0F172A]"
                    >
                      <span>Read {project.shortTitle} case study</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
              <div className="hidden grid-cols-[1.6fr_0.9fr_1.1fr_140px_110px] gap-6 py-3 text-xs font-medium text-[#64748B] md:grid">
                <span>Project</span>
                <span>Category</span>
                <span>Role</span>
                <span>Timeline</span>
                <span className="text-right">Action</span>
              </div>

              {filteredProjects.map((project) => (
                <article
                  key={project.slug}
                  className="grid grid-cols-1 gap-3 py-6 md:grid-cols-[1.6fr_0.9fr_1.1fr_140px_110px] md:items-baseline md:gap-6"
                >
                  <div className="space-y-1">
                    <h2 className="text-base font-semibold text-[#0F172A]">
                      <Link
                        to={`/work/${project.slug}`}
                        className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[#2563EB] md:min-h-0"
                      >
                        {project.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-[#475569]">{project.subtitle}</p>
                  </div>

                  <p className="text-xs text-[#64748B]">{project.category}</p>
                  <p className="text-sm text-[#475569]">{project.role}</p>
                  <p className="font-mono text-xs text-[#64748B]">{project.timeline}</p>

                  <div className="md:text-right">
                    <Link
                      to={`/work/${project.slug}`}
                      className="inline-flex min-h-[44px] items-center gap-1 text-sm font-medium text-[#2563EB] transition-colors duration-150 hover:text-[#0F172A] md:min-h-[36px]"
                    >
                      <span>Open</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
