import { useEffect, useState, type RefObject } from 'react';
import { Download, ExternalLink, FileText } from 'lucide-react';
import { AccessibleModal } from './AccessibleModal';
import { siteConfig } from '../data/siteConfig';
import { academicAwards } from '../data/certifications';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  fallbackFocusRef?: RefObject<HTMLElement | null>;
}

function useIsDesktopViewport() {
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const handleChange = (event: MediaQueryListEvent) => setIsDesktop(event.matches);
    setIsDesktop(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return isDesktop;
}

export function ResumeModal({ isOpen, onClose, fallbackFocusRef }: ResumeModalProps) {
  const [pdfStatus, setPdfStatus] = useState<'checking' | 'ready' | 'missing'>('checking');
  const isDesktop = useIsDesktopViewport();
  const isDev = import.meta.env.DEV;

  useEffect(() => {
    if (!isOpen) return;

    let active = true;
    setPdfStatus('checking');

    const verifyPdf = async () => {
      try {
        const response = await fetch(siteConfig.resumePath, { method: 'HEAD' });
        const contentType = (response.headers.get('content-type') || '').toLowerCase();
        if (active) {
          setPdfStatus(response.ok && contentType.includes('application/pdf') ? 'ready' : 'missing');
        }
      } catch {
        if (active) {
          setPdfStatus('missing');
        }
      }
    };

    verifyPdf();
    return () => {
      active = false;
    };
  }, [isOpen]);

  const headerActions =
    pdfStatus === 'ready' ? (
      <>
        <a
          href={siteConfig.resumePath}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open resume PDF in new tab"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 border border-[#64748B] bg-[#FFFFFF] px-3.5 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:border-[#0F172A]"
        >
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only sm:not-sr-only">Open PDF</span>
        </a>
        <a
          href={siteConfig.resumePath}
          download="Carl_Andrie_Santos_Resume.pdf"
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 bg-[#0F172A] px-4 text-sm font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#2563EB] sm:flex-none"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Download resume (PDF)</span>
        </a>
      </>
    ) : null;

  return (
    <AccessibleModal
      isOpen={isOpen}
      onClose={onClose}
      title={`${siteConfig.name}: Resume (PDF)`}
      titleId="resume-modal-title"
      headerActions={headerActions}
      maxWidthClass="max-w-[920px]"
      fallbackFocusRef={fallbackFocusRef}
    >
      {pdfStatus === 'checking' && (
        <div className="flex min-h-[280px] items-center justify-center p-8 text-sm text-[#475569]">
          Loading resume preview...
        </div>
      )}

      {pdfStatus === 'ready' && isDesktop && (
        <div className="flex h-[74vh] flex-col bg-[#F8FAFC]">
          <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-6 py-2.5 text-xs text-[#475569]">
            Embedded PDF preview. If your browser blocks inline PDFs, use Open PDF or Download resume (PDF) above.
          </div>
          <div className="flex-1 bg-[#F8FAFC] p-3">
            <iframe
              src={`${siteConfig.resumePath}#view=FitH`}
              title="Carl Andrie Santos Resume PDF"
              className="h-full w-full border border-[#E2E8F0] bg-[#FFFFFF]"
            />
          </div>
        </div>
      )}

      {pdfStatus === 'ready' && !isDesktop && (
        <div className="divide-y divide-[#E2E8F0] bg-[#FFFFFF] p-5">
          <div className="space-y-2.5 pb-5">
            <div className="flex items-center gap-2 text-xs font-medium text-[#0F172A]">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#16A34A]" aria-hidden="true" />
              <span>{siteConfig.availabilityLabel}</span>
            </div>
            <div>
              <p className="text-base font-semibold text-[#0F172A]">{siteConfig.name}</p>
              <p className="mt-1 text-sm leading-[1.6] text-[#475569]">
                Seeking a 500-hour Frontend, UI/UX, or IT/Cloud internship (2nd Semester, SY 2026-2027).
              </p>
              <p className="mt-1.5 font-mono text-xs text-[#64748B]">
                {siteConfig.email} | {siteConfig.phone}
              </p>
            </div>
          </div>

          <div className="space-y-1.5 py-5">
            <h3 className="text-sm font-semibold text-[#0F172A]">Education</h3>
            <p className="text-sm font-medium text-[#0F172A]">{siteConfig.education.degree}</p>
            <p className="text-sm text-[#475569]">
              {siteConfig.education.institution}, {siteConfig.education.location}
            </p>
            <p className="font-mono text-xs text-[#64748B]">{siteConfig.education.timeline}</p>
          </div>

          <div className="space-y-3 py-5">
            <h3 className="text-sm font-semibold text-[#0F172A]">Selected project highlights</h3>
            <div className="space-y-1">
              <p className="text-sm font-medium text-[#0F172A]">SAFE: Smart Earthquake Response System</p>
              <p className="text-sm leading-[1.6] text-[#475569]">
                Programmer I (4-member capstone). Autonomous ESP32 seismic unit, Azure Ubuntu VM backend, Web Admin
                Dashboard, and Occupant PWA. Passed 3/3 DOST-PHIVOLCS simulator trials; rated 4.69/5.00 under ISO/IEC
                25010; won 2 CCS Research Exhibit 2026 awards.
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-[#0F172A]">TALA: Philippine Offline Health Guide</p>
              <p className="text-sm leading-[1.6] text-[#475569]">
                Nationwide civic-tech PWA with offline FIL | EN triage, verified PH emergency hotlines, Supabase 3-tier
                RBAC (?sandbox=1 recruiter preview), 106 / 106 passing Vitest tests, and WCAG 2.1 AA compliance.
              </p>
            </div>
          </div>

          <div className="space-y-2 py-5">
            <h3 className="text-sm font-semibold text-[#0F172A]">Core stack</h3>
            {siteConfig.technicalStack.map((group) => (
              <p key={group.label} className="text-sm leading-[1.6] text-[#475569]">
                <span className="font-medium text-[#0F172A]">{group.label}:</span> {group.summary}
              </p>
            ))}
          </div>

          <div className="space-y-1.5 py-5">
            <h3 className="text-sm font-semibold text-[#0F172A]">Academic honors</h3>
            <ul className="space-y-1.5 text-sm text-[#475569]">
              {academicAwards.map((award) => (
                <li key={award.id}>
                  <span className="font-medium text-[#0F172A]">{award.title}</span>, {award.event} (
                  <span className="font-mono text-xs text-[#64748B]">{award.date}</span>)
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-2.5 pt-5">
            <a
              href={siteConfig.resumePath}
              download="Carl_Andrie_Santos_Resume.pdf"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#0F172A] px-4 text-sm font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#2563EB]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
            <a
              href={siteConfig.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-[#64748B] bg-[#FFFFFF] px-4 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:border-[#0F172A]"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>Open PDF in browser</span>
            </a>
          </div>
        </div>
      )}

      {pdfStatus === 'missing' && (
        <div className="divide-y divide-[#E2E8F0] p-6 md:p-8">
          <div className="flex flex-col gap-3 pb-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-3">
              <FileText className="mt-0.5 h-5 w-5 shrink-0 text-[#64748B]" aria-hidden="true" />
              <div className="space-y-1">
                {isDev ? (
                  <>
                    <p className="text-sm font-medium text-[#0F172A]">
                      Resume PDF not found at <span className="font-mono text-xs">{siteConfig.resumePath}</span>
                    </p>
                    <p className="max-w-[60ch] text-sm text-[#475569]">
                      Add <span className="font-mono text-xs text-[#0F172A]">Carl_Andrie_Santos_Resume.pdf</span> to{' '}
                      <span className="font-mono text-xs text-[#0F172A]">public/resume/</span> to enable inline PDF
                      viewing and download here.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-sm font-medium text-[#0F172A]">Resume summary</p>
                    <p className="max-w-[60ch] text-sm text-[#475569]">
                      The downloadable PDF is temporarily unavailable. Review key details below or request a copy by
                      email.
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-[180px_1fr]">
            <p className="text-sm font-medium text-[#0F172A]">Contact</p>
            <div className="space-y-1 text-sm text-[#475569]">
              <p className="font-medium text-[#0F172A]">{siteConfig.name}</p>
              <p>{siteConfig.location}</p>
              <p className="font-mono text-xs text-[#0F172A]">
                {siteConfig.email} / {siteConfig.phone}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-[180px_1fr]">
            <p className="text-sm font-medium text-[#0F172A]">Education</p>
            <div className="space-y-1 text-sm text-[#475569]">
              <p className="font-medium text-[#0F172A]">{siteConfig.education.degree}</p>
              <p>
                {siteConfig.education.institution}, {siteConfig.education.location}
              </p>
              <p className="font-mono text-xs text-[#64748B]">{siteConfig.education.timeline}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-[180px_1fr]">
            <p className="text-sm font-medium text-[#0F172A]">Core Stack</p>
            <div className="space-y-2 text-sm text-[#475569]">
              {siteConfig.technicalStack.map((group) => (
                <p key={group.label}>
                  <span className="font-medium text-[#0F172A]">{group.label}:</span> {group.summary}
                </p>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 pt-6 sm:grid-cols-[180px_1fr]">
            <p className="text-sm font-medium text-[#0F172A]">Awards</p>
            <ul className="space-y-1.5 text-sm text-[#475569]">
              {academicAwards.map((award) => (
                <li key={award.id}>
                  <span className="font-medium text-[#0F172A]">{award.title}</span>, {award.event} (
                  <span className="font-mono text-xs text-[#64748B]">{award.date}</span>)
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </AccessibleModal>
  );
}
