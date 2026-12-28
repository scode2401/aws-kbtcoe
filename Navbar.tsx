import { useEffect, useState } from 'react';
import { Menu, X, FolderGit2, ArrowRight } from 'lucide-react';
import type { ClubMeta } from '../types.ts';

interface NavbarProps {
  club: ClubMeta;
  onOpenProjects: () => void;
  activeSection: string;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'events', label: 'Events', href: '#events' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'team', label: 'Team', href: '#team' },
  { id: 'resources', label: 'Resources', href: '#resources' },
];

export function Navbar({ club, onOpenProjects, activeSection }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    if (id === 'projects') {
      onOpenProjects();
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#051723]/95 backdrop-blur-md border-b border-[#163c56] shadow-[0_8px_30px_rgba(4,17,26,0.45)]'
          : 'bg-[#051723]/88 backdrop-blur-sm border-b border-[#163c56]/60'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo inside seamless deep navy container */}
        <a
          href="#home"
          className="group flex items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#19F8B9]"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#051723] ring-1 ring-[#19F8B9]/35 transition group-hover:ring-[#19F8B9]">
            <img
              src={club.logoUrl || '/assets/images/logo.png'}
              alt={`${club.name} — ${club.collegeShort}`}
              className="h-full w-full object-contain p-0.5"
            />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-1.5 font-display text-sm font-bold tracking-tight text-white sm:text-base">
              <span>AWS</span>
              <span className="text-[#19F8B9]">SBG</span>
            </div>
            <div className="text-[11px] font-medium tracking-wide text-[#9CB3C5]">
              {club.collegeShort}
            </div>
          </div>
        </a>

        {/* Desktop Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            if (link.id === 'projects') {
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium text-[#CBDCE8] transition hover:bg-[#0c293c] hover:text-[#19F8B9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#19F8B9]"
                >
                  <FolderGit2 className="h-3.5 w-3.5 text-[#19F8B9]" />
                  {link.label}
                </button>
              );
            }
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#19F8B9] ${
                  isActive
                    ? 'text-[#19F8B9] bg-[#19F8B9]/10'
                    : 'text-[#CBDCE8] hover:bg-[#0c293c] hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#join"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF9900] px-4 py-2 text-sm font-semibold text-[#051723] shadow-[0_6px_20px_-6px_rgba(255,153,0,0.55)] transition hover:bg-[#FFB038] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9900] focus-visible:ring-offset-2 focus-visible:ring-offset-[#051723]"
          >
            Join Us
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#163c56] bg-[#081e2d] text-white transition hover:border-[#19F8B9]/60 hover:text-[#19F8B9] md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="border-t border-[#163c56] bg-[#051723] px-4 pb-5 pt-3 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) =>
              link.id === 'projects' ? (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className="flex items-center gap-2 rounded-lg px-3.5 py-2.5 text-left text-sm font-medium text-[#CBDCE8] transition hover:bg-[#0c293c] hover:text-[#19F8B9]"
                >
                  <FolderGit2 className="h-4 w-4 text-[#19F8B9]" />
                  {link.label}
                </button>
              ) : (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-lg px-3.5 py-2.5 text-sm font-medium transition ${
                    activeSection === link.id
                      ? 'bg-[#19F8B9]/10 text-[#19F8B9]'
                      : 'text-[#CBDCE8] hover:bg-[#0c293c] hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              )
            )}
            <a
              href="#join"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF9900] px-4 py-2.5 text-sm font-semibold text-[#051723] transition hover:bg-[#FFB038]"
            >
              Join Us
              <ArrowRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
