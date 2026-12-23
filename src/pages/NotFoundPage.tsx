import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export function NotFoundPage() {
  const { pathname } = useLocation();

  return (
    <section className="bg-[#FFFFFF] py-20 md:py-28">
      <div className="mx-auto max-w-[1152px] px-5 md:px-8">
        <p className="font-mono text-xs text-[#64748B]">404</p>
        <h1 className="font-display mt-3 text-[#0F172A]">Page not found</h1>
        <p className="mt-4 max-w-[56ch] text-base leading-[1.65] text-[#475569]">
          No page exists at <span className="font-mono text-sm text-[#0F172A]">{pathname}</span>. Return to the home
          page or browse the project archive.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-2 bg-[#0F172A] px-5 text-sm font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#2563EB]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return home</span>
          </Link>
          <Link
            to="/work"
            className="inline-flex min-h-[44px] items-center gap-2 border border-[#64748B] bg-[#FFFFFF] px-4 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:border-[#0F172A]"
          >
            <span>Browse all work</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
