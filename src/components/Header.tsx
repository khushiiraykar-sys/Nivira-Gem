import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'rudraksha', label: 'Rudraksha' },
  { id: 'precious', label: 'Gemstones' },
  { id: 'journal', label: 'Journal' },
  { id: 'consultations', label: 'Consultations' },
  { id: 'authenticity', label: 'Authenticity' },
];

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <div className="h-1 w-full bg-antique-champagne" aria-hidden="true" />
      <header className="sticky top-0 z-30 border-b border-antique-champagne bg-light-surface/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('top');
            }}
            className="whitespace-nowrap shrink-0 font-display text-[26px] leading-none font-semibold tracking-[0.06em] text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-antique-champagne"
          >
            NIVIRA GEMS
          </a>

          {/* Zone 2: Five concise single-line nav links */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`relative whitespace-nowrap shrink-0 font-body text-[15px] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-antique-champagne ${
                    isActive
                      ? 'text-light-primary font-bold'
                      : 'text-light-on-surface hover:text-light-secondary'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-antique-champagne transition-all duration-200 ${
                      isActive ? 'w-full' : 'w-0'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action (+ mobile menu toggle) */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#enquiry"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('enquiry');
              }}
              className="hidden sm:inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded-sm border border-antique-champagne bg-light-surface-container-low px-5 py-2.5 font-label text-[12px] font-bold uppercase tracking-[1.2px] text-light-primary transition-colors duration-200 hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-antique-champagne"
            >
              Private Enquiry
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-sm border border-light-outline-variant bg-light-surface-container-low text-light-primary transition-colors duration-200 hover:border-antique-champagne focus-visible:outline focus-visible:outline-2 focus-visible:outline-antique-champagne"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-low px-6 py-4"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className="py-3 border-b border-light-outline-variant/60 font-body text-[16px] text-light-on-surface hover:text-light-secondary transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#enquiry"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('enquiry');
                }}
                className="mt-3 inline-flex items-center justify-center rounded-sm border border-antique-champagne bg-light-primary px-5 py-3 font-label text-[12px] font-bold uppercase tracking-[1.2px] text-light-on-primary transition-colors hover:bg-obsidian-brown"
              >
                Private Enquiry
              </a>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
