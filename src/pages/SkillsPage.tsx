import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Eye } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import {
  academicAwards,
  certificationCategories,
  certifications,
  type CertCategory,
} from '../data/certifications';
import { CertificateModal, type CertificatePreviewData } from '../components/CertificateModal';

export function SkillsPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | CertCategory>('All');
  const [previewItem, setPreviewItem] = useState<CertificatePreviewData | null>(null);

  const filteredCerts =
    selectedCategory === 'All'
      ? certifications
      : certifications.filter((cert) => cert.category === selectedCategory);

  const countForCategory = (category: 'All' | CertCategory) =>
    category === 'All'
      ? certifications.length
      : certifications.filter((cert) => cert.category === category).length;

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#E2E8F0] bg-[#FFFFFF] py-12 md:py-16">
        <div className="mx-auto max-w-[1152px] px-5 md:px-8">
          <h1 className="font-display text-[#0F172A]">Skills and certifications</h1>
          <p className="mt-4 max-w-[60ch] text-base leading-[1.65] text-[#475569]">
            Core languages, frameworks, cloud infrastructure, verified industry credentials, and academic honors.
          </p>
        </div>
      </section>

      {/* Open 2-Column Technical Stack Index (Read mode) */}
      <section className="border-b border-[#E2E8F0] bg-[#FFFFFF] py-14 md:py-20">
        <div className="mx-auto max-w-[1152px] px-5 md:px-8">
          <h2 className="font-section mb-8 text-[#0F172A]">Technical stack</h2>

          <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
            {siteConfig.technicalStack.map((group) => (
              <div
                key={group.label}
                className="grid grid-cols-1 gap-2 py-6 md:grid-cols-[240px_1fr] md:gap-10"
              >
                <h3 className="text-sm font-semibold text-[#0F172A]">{group.label}</h3>
                <p className="max-w-[68ch] text-[15px] leading-[1.7] text-[#475569]">
                  {group.items.join(', ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filterable Certifications Index (Operate mode) */}
      <section className="border-b border-[#E2E8F0] bg-[#FFFFFF] py-14 md:py-20">
        <div className="mx-auto max-w-[1152px] px-5 md:px-8">
          <div className="flex flex-col gap-5 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="font-section text-[#0F172A]">Certifications</h2>
              <p className="mt-2 text-sm text-[#475569]">
                Filter by track. Verified credentials link directly to their issuing registry.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter certifications">
              {certificationCategories.map((category) => {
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
                    <span className={`font-mono text-xs ${active ? 'text-[#FFFFFF]' : 'text-[#64748B]'}`}>
                      {countForCategory(category)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="sr-only" role="status" aria-live="polite">
            Showing {filteredCerts.length} {filteredCerts.length === 1 ? 'certification' : 'certifications'} in{' '}
            {selectedCategory}.
          </p>

          <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
            <div className="hidden grid-cols-[1.5fr_1.1fr_130px_160px] gap-6 py-3 text-xs font-medium text-[#64748B] md:grid">
              <span>Credential</span>
              <span>Issuer</span>
              <span>Date</span>
              <span className="text-right">Verification</span>
            </div>

            {filteredCerts.map((cert) => (
              <div
                key={cert.id}
                className="grid grid-cols-1 gap-2 py-5 md:grid-cols-[1.5fr_1.1fr_130px_160px] md:items-baseline md:gap-6"
              >
                <div className="space-y-1">
                  <h3 className="text-[15px] font-semibold text-[#0F172A]">
                    {cert.title}
                    {cert.scope && (
                      <span className="ml-2 font-normal text-sm text-[#64748B]">({cert.scope})</span>
                    )}
                  </h3>
                  {cert.credentialId && (
                    <p className="font-mono text-xs text-[#64748B]">ID: {cert.credentialId}</p>
                  )}
                </div>

                <p className="text-sm text-[#475569]">{cert.issuer}</p>
                <p className="font-mono text-xs text-[#64748B]">{cert.date}</p>

                <div className="flex flex-wrap items-center gap-4 md:justify-end">
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1 text-sm font-medium text-[#2563EB] transition-colors duration-150 hover:text-[#0F172A] md:min-h-[36px]"
                    >
                      <span>Verify</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {cert.imagePath && (
                    <button
                      type="button"
                      onClick={() =>
                        setPreviewItem({
                          title: cert.title,
                          subtitle: cert.issuer,
                          date: cert.date,
                          imagePath: cert.imagePath,
                          imageAlt: `${cert.title} certificate from ${cert.issuer}`,
                          credentialId: cert.credentialId || undefined,
                          verifyUrl: cert.verifyUrl || undefined,
                        })
                      }
                      className="inline-flex min-h-[44px] items-center gap-1 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:text-[#2563EB] md:min-h-[36px]"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Preview</span>
                    </button>
                  )}
                  {!cert.verifyUrl && !cert.imagePath && (
                    <span className="text-xs text-[#64748B]">
                      {cert.verificationNote || 'Available on request'}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Awards (#F8FAFC subtle band) */}
      <section className="bg-[#F8FAFC] py-14 md:py-20">
        <div className="mx-auto max-w-[1152px] px-5 md:px-8">
          <h2 className="font-section mb-8 text-[#0F172A]">CCS Research Exhibit 2026 honors</h2>

          <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
            {academicAwards.map((award) => (
              <div
                key={award.id}
                className="grid grid-cols-1 gap-3 py-6 md:grid-cols-[1.4fr_1.2fr_120px_180px] md:items-center md:gap-6"
              >
                <div className="space-y-1">
                  <span className="inline-flex items-center border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 py-0.5 text-xs font-medium text-[#2563EB]">
                    {award.event}
                  </span>
                  <h3 className="text-base font-semibold text-[#0F172A]">{award.title}</h3>
                </div>

                <div className="space-y-1 text-sm text-[#475569]">
                  <p>{award.institution}</p>
                  <Link
                    to={`/work/${award.projectSlug}`}
                    className="inline-flex min-h-[44px] items-center gap-1 text-xs font-medium text-[#2563EB] hover:text-[#0F172A] md:min-h-0"
                  >
                    <span>{award.projectName}</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>

                <p className="font-mono text-xs text-[#64748B]">{award.date}</p>

                <div className="md:text-right">
                  <button
                    type="button"
                    onClick={() =>
                      setPreviewItem({
                        title: award.title,
                        subtitle: `${award.event}, ${award.institution}`,
                        date: award.date,
                        imagePath: award.imagePath,
                        imageAlt: `${award.title} certificate from ${award.event}`,
                      })
                    }
                    className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#64748B] bg-[#FFFFFF] px-3.5 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:border-[#0F172A]"
                  >
                    <Eye className="h-4 w-4 text-[#475569]" aria-hidden="true" />
                    <span>View certificate</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CertificateModal item={previewItem} onClose={() => setPreviewItem(null)} />
    </div>
  );
}
