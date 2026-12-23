import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ResumeModal } from './ResumeModal';

export function Layout() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const mobileMenuToggleRef = useRef<HTMLButtonElement>(null);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFFFF] text-[#0F172A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#0F172A] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#FFFFFF]"
      >
        Skip to main content
      </a>

      <Navbar
        onOpenResume={() => setResumeOpen(true)}
        mobileMenuToggleRef={mobileMenuToggleRef}
      />

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <Footer />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
        fallbackFocusRef={mobileMenuToggleRef}
      />
    </div>
  );
}
