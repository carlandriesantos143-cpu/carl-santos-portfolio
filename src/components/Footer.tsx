import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { CopyEmailButton } from './CopyEmailButton';

export function Footer() {
  const { pathname } = useLocation();
  const isContactPage = pathname === '/contact';
  return (
    <footer className="border-t border-[#E2E8F0] bg-[#F8FAFC]">
      <div className="mx-auto max-w-[1152px] px-5 py-12 md:px-8 md:py-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="space-y-3">
            <p className="text-base font-semibold text-[#0F172A]">{siteConfig.name}</p>
            <p className="text-sm text-[#475569]">{siteConfig.location}</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-1">
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex min-h-[44px] items-center font-mono text-sm text-[#0F172A] underline decoration-[#E2E8F0] underline-offset-4 transition-colors duration-150 hover:text-[#2563EB] hover:decoration-[#2563EB] md:min-h-[36px]"
              >
                {siteConfig.email}
              </a>
              <CopyEmailButton variant="inline" label="Copy email" />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm font-medium">
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1 text-[#0F172A] transition-colors duration-150 hover:text-[#2563EB] md:min-h-[36px]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
            </a>
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1 text-[#0F172A] transition-colors duration-150 hover:text-[#2563EB] md:min-h-[36px]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
            </a>
            {!isContactPage && (
              <Link
                to="/contact"
                className="inline-flex min-h-[44px] items-center text-[#0F172A] transition-colors duration-150 hover:text-[#2563EB] md:min-h-[36px]"
              >
                Contact
              </Link>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
