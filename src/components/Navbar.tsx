import { useEffect, useRef, useState, type RefObject } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FileText, Menu, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface NavbarProps {
  onOpenResume: () => void;
  mobileMenuToggleRef?: RefObject<HTMLButtonElement | null>;
}

const navItems = [
  { to: '/work', label: 'Work' },
  { to: '/skills', label: 'Skills & Certs' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar({ onOpenResume, mobileMenuToggleRef }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const internalToggleRef = useRef<HTMLButtonElement>(null);
  const menuToggleRef = mobileMenuToggleRef ?? internalToggleRef;

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuToggleRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen, menuToggleRef]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-[#FFFFFF]">
      <div className="mx-auto flex h-[72px] max-w-[1152px] items-center justify-between px-5 md:px-8">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center text-[15px] font-semibold tracking-[-0.015em] text-[#0F172A] transition-colors duration-150 hover:text-[#2563EB]"
        >
          {siteConfig.shortName}
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative inline-flex h-[72px] items-center text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'text-[#2563EB] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#2563EB]'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex min-h-[40px] items-center gap-2 border border-[#64748B] bg-[#FFFFFF] px-3.5 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:border-[#0F172A]"
          >
            <FileText className="h-4 w-4 text-[#475569]" aria-hidden="true" />
            <span>Resume (PDF)</span>
          </button>
        </nav>

        <button
          ref={menuToggleRef}
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center border border-[#64748B] bg-[#FFFFFF] text-[#0F172A] transition-colors duration-150 hover:border-[#0F172A] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => {
              setMobileOpen(false);
              menuToggleRef.current?.focus();
            }}
            className="fixed inset-0 top-[72px] z-30 bg-[#0F172A]/25 md:hidden"
          />
          <div
            id="mobile-nav-drawer"
            className="relative z-40 border-t border-[#E2E8F0] bg-[#FFFFFF] px-5 py-4 md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#E2E8F0]">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex min-h-[48px] items-center text-base font-medium ${
                      isActive ? 'text-[#2563EB]' : 'text-[#0F172A]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-[#64748B] bg-[#F8FAFC] px-4 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:border-[#0F172A]"
                >
                  <FileText className="h-4 w-4 text-[#475569]" aria-hidden="true" />
                  <span>Resume (PDF)</span>
                </button>
              </div>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
