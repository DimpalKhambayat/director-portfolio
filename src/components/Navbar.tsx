import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
}

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'vision', label: 'Vision' },
  { id: 'journey', label: 'Journey' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'expertise', label: 'Expertise' },
] as const;

const MOBILE_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'vision', label: 'Leadership Vision' },
  { id: 'journey', label: 'Professional Journey' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'contact', label: 'Contact' },
] as const;

export function Navbar({ activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  const isLightHeader = scrolled || menuOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        isLightHeader
          ? 'bg-[#FAF8F3]/95 backdrop-blur-md border-b border-[#E5DDD0]'
          : 'bg-[#0B192C]/92 backdrop-blur-sm border-b border-[#FAF8F3]/10'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#home"
          onClick={handleNavClick}
          className={`font-serif text-xl sm:text-2xl font-semibold tracking-tight whitespace-nowrap shrink-0 transition-colors ${
            isLightHeader ? 'text-[#0B192C]' : 'text-[#FAF8F3]'
          }`}
        >
          Dr. Arjun Malhotra
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-8"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`group relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isLightHeader
                    ? isActive
                      ? 'text-[#0B192C]'
                      : 'text-[#425265] hover:text-[#0B192C]'
                    : isActive
                      ? 'text-[#DFC896]'
                      : 'text-[#CFD8E3] hover:text-[#FAF8F3]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`nav-underline absolute left-0 right-0 -bottom-0.5 h-px ${
                    isLightHeader ? 'bg-[#A8874A]' : 'bg-[#DFC896]'
                  } ${isActive ? 'nav-underline-active' : ''}`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className={`btn-executive hidden md:inline-flex items-center justify-center px-5 py-2 text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 ${
              isLightHeader
                ? 'bg-[#0B192C] text-[#FAF8F3] hover:bg-[#132844]'
                : 'bg-[#C5A467] text-[#0B192C] hover:bg-[#DFC896]'
            }`}
          >
            Contact
          </a>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`md:hidden inline-flex h-11 w-11 items-center justify-center transition-colors ${
              isLightHeader
                ? 'text-[#0B192C] hover:bg-[#F2ECE1]'
                : 'text-[#FAF8F3] hover:bg-[#FAF8F3]/10'
            }`}
          >
            {menuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="panel-enter md:hidden border-b border-[#E5DDD0] bg-[#FAF8F3] px-6 py-4"
        >
          <ul className="flex flex-col divide-y divide-[#E5DDD0]">
            {MOBILE_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={handleNavClick}
                    className={`flex min-h-[44px] items-center justify-between py-2.5 text-base font-medium transition-colors ${
                      isActive ? 'text-[#87682E]' : 'text-[#0B192C] hover:text-[#87682E]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="text-xs text-[#87682E]" aria-hidden="true">
                        Current
                      </span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
